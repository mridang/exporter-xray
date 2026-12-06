/**
 * Small helpers that normalise OpenTelemetry attribute values for AWS X-Ray.
 * @file
 */
import net from 'node:net';

/**
 * Converts a high-resolution time (HrTime) tuple into seconds.
 * @param timestamp - The high-resolution time tuple
 * [seconds, nanoseconds].
 * @returns The timestamp converted to seconds.
 * @example
 * ```ts
 * hrt([1_719_733_145, 500_000_000]); // Returns 1719733145.5.
 * ```
 */
export function hrt(timestamp: [number, number]): number | undefined {
  return timestamp[0] + timestamp[1] / 1e9;
}

/**
 * Converts an unknown object to its stringified version.
 * @param aValue - The object to convert to string.
 * @returns The object converted to string.
 * @example
 * ```ts
 * toText(42); // Returns '42'.
 * toText(undefined); // Returns undefined.
 * ```
 */
export function toText(aValue: unknown): string | undefined {
  // eslint-disable-next-line @typescript-eslint/no-base-to-string -- toText is exported as str and takes unknown, but its callers pass attribute values, which are primitives or arrays with their own string form
  return aValue ? aValue.toString() : undefined;
}

/**
 * Validates an IP address.
 * @param [address] - The IP address to validate.
 * @returns The validated IP address, or undefined
 * if invalid.
 * @example
 * ```ts
 * ip('10.0.0.1'); // Returns '10.0.0.1'.
 * ip('not-an-ip'); // Returns undefined.
 * ```
 */
export function ip(address?: string): string | undefined {
  return net.isIP(address || '') ? address : undefined;
}

/**
 * Returns the array if it contains elements, otherwise undefined.
 * @template T - The type of the array elements.
 * @param array - The array to check.
 * @returns The array if not empty, otherwise undefined.
 * @example
 * ```ts
 * undef([1, 2]); // Returns [1, 2].
 * undef([]); // Returns undefined.
 * ```
 */
export function undef<T>(array: T[]): T[] | undefined {
  return array.length > 0 ? array : undefined;
}

/**
 * Converts an unknown input to a number if possible, otherwise returns undefined.
 * @param value - The input to convert.
 * @returns The number if it is a valid number, otherwise undefined.
 * @example
 * ```ts
 * toNumber('12.5'); // Returns 12.5.
 * toNumber('abc'); // Returns undefined.
 * ```
 */
export function toNumber(value: unknown): undefined | number {
  if (!value) {
    return undefined;
  }
  const parsed = Number(value);
  return Number.isNaN(parsed) ? undefined : parsed;
}
