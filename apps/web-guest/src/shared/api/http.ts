import type { z } from 'zod';

import { getServerEnv, PUBLIC_ENV } from '@/shared/config';

import { buildApiError, buildUnexpectedResponseError } from './api-error';
import { getIdToken } from './id-token';
import { isServer } from './is-server';
import { NetworkError } from './network-error';
import { createRequestSignal, raceSignal } from './request-signal';

type HttpMethod = 'get' | 'post' | 'put' | 'patch' | 'delete';
type InputValues = Record<string, unknown>;
type RequestFormat = 'json' | 'form-data';

export type Endpoint<
  TInput extends z.ZodType = z.ZodType,
  TResponse extends z.ZodType = z.ZodType,
> = {
  method: HttpMethod;
  path: string;
  requestFormat: RequestFormat;
  queryParams: readonly string[];
  input: TInput;
  response: TResponse;
};

export type RequestOptions = {
  signal?: AbortSignal;
  timeoutMs?: number;
  revalidateSeconds?: number;
};

export type EndpointInput<TEndpoint extends Endpoint> = z.input<TEndpoint['input']>;

export type EndpointInputArgs<TEndpoint extends Endpoint> =
  Record<string, never> extends EndpointInput<TEndpoint>
    ? [input?: EndpointInput<TEndpoint>]
    : [input: EndpointInput<TEndpoint>];

export type EndpointArgs<TEndpoint extends Endpoint> = [
  ...EndpointInputArgs<TEndpoint>,
  options?: RequestOptions,
];

const NO_CONTENT_STATUS = 204;
const JSON_CONTENT_TYPE = 'application/json';
const FORM_DATA_FORMAT = 'form-data';
const BODY_KEY = 'body';
const INVALID_BODY = Symbol('invalid body');
const PATH_PARAM_PATTERN = /:([A-Za-z0-9_]+)/g;
const TRAILING_SLASH_PATTERN = /\/+$/;

const isRecord = (value: unknown): value is InputValues =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const resolveBaseUrl = (): string =>
  (isServer() ? getServerEnv().apiInternalUrl : PUBLIC_ENV.apiUrl).replace(
    TRAILING_SLASH_PATTERN,
    '',
  );

const buildPath = (path: string, values: InputValues): string =>
  path.replace(PATH_PARAM_PATTERN, (_match, name: string) =>
    encodeURIComponent(String(values[name])),
  );

const appendQueryValue = (search: URLSearchParams, name: string, value: unknown): void => {
  if (value === undefined || value === null) return;
  const items: unknown[] = Array.isArray(value) ? value : [value];
  for (const item of items) search.append(name, String(item));
};

const buildQuery = (names: readonly string[], values: InputValues): string => {
  const search = new URLSearchParams();
  for (const name of names) appendQueryValue(search, name, values[name]);
  const query = search.toString();
  return query ? `?${query}` : '';
};

const buildUrl = (endpoint: Endpoint, values: InputValues): string =>
  `${resolveBaseUrl()}${buildPath(endpoint.path, values)}${buildQuery(endpoint.queryParams, values)}`;

const resolveHeaders = async (sendsJson: boolean, signal: AbortSignal): Promise<Headers> => {
  const headers = new Headers({ accept: JSON_CONTENT_TYPE });
  if (sendsJson) headers.set('content-type', JSON_CONTENT_TYPE);
  const token = isServer() ? undefined : await raceSignal(getIdToken(), signal);
  if (token) headers.set('authorization', `Bearer ${token}`);
  return headers;
};

const buildFormData = (body: unknown): FormData => {
  const formData = new FormData();
  if (!isRecord(body)) return formData;
  for (const [name, value] of Object.entries(body)) {
    if (value === undefined || value === null) continue;
    if (value instanceof Blob) formData.append(name, value);
    else formData.append(name, String(value));
  }
  return formData;
};

const encodeBody = (endpoint: Endpoint, body: unknown): FormData | string =>
  endpoint.requestFormat === FORM_DATA_FORMAT ? buildFormData(body) : JSON.stringify(body);

const resolveInit = async (
  endpoint: Endpoint,
  values: InputValues,
  signal: AbortSignal,
): Promise<RequestInit> => {
  const body = values[BODY_KEY];
  const hasBody = body !== undefined;
  const sendsJson = hasBody && endpoint.requestFormat !== FORM_DATA_FORMAT;
  return {
    method: endpoint.method.toUpperCase(),
    headers: await resolveHeaders(sendsJson, signal),
    body: hasBody ? encodeBody(endpoint, body) : undefined,
    signal,
  };
};

const withRevalidation = (init: RequestInit, revalidateSeconds?: number): RequestInit =>
  revalidateSeconds === undefined ? init : { ...init, next: { revalidate: revalidateSeconds } };

const parseInputValues = (endpoint: Endpoint, input: unknown): InputValues => {
  const values: unknown = endpoint.input.parse(input ?? {});
  return isRecord(values) ? values : {};
};

const sendRequest = async (
  url: string,
  init: RequestInit,
  signal: AbortSignal,
): Promise<Response> => {
  try {
    return await fetch(url, init);
  } catch (error) {
    throw signal.aborted ? signal.reason : new NetworkError(error);
  }
};

const readBody = async (response: Response, signal: AbortSignal): Promise<unknown> => {
  if (response.status === NO_CONTENT_STATUS) return undefined;
  try {
    return await response.json();
  } catch {
    if (signal.aborted) throw signal.reason;
    return INVALID_BODY;
  }
};

const parseResponse = async <TResponse extends z.ZodType>(
  schema: TResponse,
  response: Response,
  signal: AbortSignal,
): Promise<z.output<TResponse>> => {
  const parsed = schema.safeParse(await readBody(response, signal));
  if (!parsed.success) throw buildUnexpectedResponseError(response.status);
  return parsed.data;
};

export const callEndpoint = async <TInput extends z.ZodType, TResponse extends z.ZodType>(
  endpoint: Endpoint<TInput, TResponse>,
  input?: z.input<TInput>,
  options: RequestOptions = {},
): Promise<z.output<TResponse>> => {
  const values = parseInputValues(endpoint, input);
  const request = createRequestSignal(options.signal, options.timeoutMs);
  try {
    const init = withRevalidation(
      await resolveInit(endpoint, values, request.signal),
      options.revalidateSeconds,
    );
    const response = await sendRequest(buildUrl(endpoint, values), init, request.signal);
    if (!response.ok) throw await buildApiError(response, request.signal);
    return await parseResponse(endpoint.response, response, request.signal);
  } finally {
    request.release();
  }
};
