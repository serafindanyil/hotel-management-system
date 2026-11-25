export type QueryLike = { data: unknown; isError: boolean; refetch: () => Promise<unknown> };

export type QueryStatus = { isLoading: boolean; hasFailed: boolean; retry: () => void };
