import type { ValidationArguments, ValidationOptions } from 'class-validator';

import { registerDecorator } from 'class-validator';

const readServiceIds = (object: unknown): string[] => {
  const ids = (object as { serviceIds?: unknown }).serviceIds;
  return Array.isArray(ids) ? ids.filter((id): id is string => typeof id === 'string') : [];
};

const isQuotedForEachService = (value: unknown, args: ValidationArguments): boolean => {
  if (!Array.isArray(value)) return false;
  const quotedIds = value.map((entry: { serviceId?: unknown }) => entry?.serviceId);
  const serviceIds = readServiceIds(args.object);
  return (
    quotedIds.length === serviceIds.length &&
    new Set(quotedIds).size === quotedIds.length &&
    serviceIds.every((id) => quotedIds.includes(id))
  );
};

// Passes when the quoted prices name each requested service once, and no other.
export const IsQuotedForEachService =
  (options?: ValidationOptions) =>
  (target: object, propertyName: string): void => {
    registerDecorator({
      name: 'isQuotedForEachService',
      target: target.constructor,
      propertyName,
      options: {
        message: `${propertyName} must hold exactly one price for each of serviceIds.`,
        ...options,
      },
      validator: { validate: isQuotedForEachService },
    });
  };
