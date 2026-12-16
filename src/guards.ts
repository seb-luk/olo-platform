/**
 * Checks if a value is a plain object: an object literal or an object without a prototype.
 *
 * Arrays, dates, maps, class instances and other built-in objects are not plain objects.
 * The values of the object are not checked.
 */
export const isPlainObject = (value: unknown): value is Record<string, unknown> => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  // Comparing with Object.prototype would reject plain objects from another realm, such as an iframe.
  const prototype = Object.getPrototypeOf(value);
  return prototype === null || Object.getPrototypeOf(prototype) === null;
};

/**
 * Turns a type guard for one item into a type guard for an array of these items. An empty array passes.
 *
 * @example
 * const isString = (value: unknown): value is string => typeof value === 'string';
 * const isStringList = isListOf(isString);
 *
 * isStringList(['a', 'b']); // true
 * isStringList(['a', 1]); // false
 */
export const isListOf =
  <T>(guard: (value: unknown) => value is T) =>
  (value: unknown): value is T[] =>
    // The wrapper keeps the index that `every` passes away from optional parameters of the guard.
    Array.isArray(value) && value.every((item) => guard(item));
