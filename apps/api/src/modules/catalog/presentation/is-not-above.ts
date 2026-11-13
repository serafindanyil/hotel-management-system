import type { ValidationOptions } from 'class-validator';

import { registerDecorator } from 'class-validator';

// Passes when the decorated number is at most the number in `limitProperty`, or either is missing.
export const IsNotAbove =
  <T extends object>(limitProperty: keyof T & string, message: string, options?: ValidationOptions) =>
  (target: T, propertyName: string): void => {
    registerDecorator({
      name: 'isNotAbove',
      target: target.constructor,
      propertyName,
      constraints: [limitProperty],
      options: { message, ...options },
      validator: {
        validate: (value: unknown, args) => {
          const limit: unknown = args === undefined ? undefined : Reflect.get(args.object, limitProperty);
          return typeof value !== 'number' || typeof limit !== 'number' || value <= limit;
        },
      },
    });
  };
