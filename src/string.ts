/**
 * The type of `parts.join(separator)`. It is a string literal if the parts are known, and `string` if they are not.
 *
 * @example
 * type Path = Join<['users', 'admin'], '/'>; // 'users/admin'
 */
export type Join<Parts extends readonly string[], Separator extends string = ''> = Parts extends readonly []
  ? ''
  : Parts extends readonly [infer Only extends string]
    ? Only
    : Parts extends readonly [infer First extends string, ...infer Rest extends readonly string[]]
      ? `${First}${Separator}${Join<Rest, Separator>}`
      : string;
