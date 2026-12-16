# olo-platform

Type guards, a string type and JSON types shared by the `olo-*` packages. It has no dependencies and runs in Node and the browser.

> [!NOTE]
> This repository is a public distribution mirror of `olo-platform`. Core development takes place in a private monorepo; commits here correspond to tagged releases and verified syncs.

## Installation

```sh
npm install olo-platform
```

The package is ESM only.

## Type guards

### `isPlainObject(value)`

Checks if a value is an object literal or an object without a prototype. The values of the object are not checked, so their type is `unknown`.

```ts
import { isPlainObject } from 'olo-platform';

isPlainObject({ a: 1 }); // true
isPlainObject([1, 2]); // false
isPlainObject(new Date()); // false
isPlainObject(new Map()); // false
```

Class instances are not plain objects either.

### `isListOf(guard)`

Turns a type guard for one item into a type guard for an array of these items. An empty array passes.

```ts
import { isListOf } from 'olo-platform';

const isString = (value: unknown): value is string => typeof value === 'string';
const isStringList = isListOf(isString);

isStringList(['a', 'b']); // true
isStringList(['a', 1]); // false
```

## Types

### `Join<Parts, Separator>`

The type of `parts.join(separator)`. The separator is empty by default.

```ts
import type { Join } from 'olo-platform';

type Path = Join<['users', 'admin'], '/'>; // 'users/admin'
type Unknown = Join<string[], '/'>; // string
```

### `JsonValue`, `JsonObject`, `JsonArray`, `JsonPrimitive`

Types for values that can be written as JSON. Object properties may be `undefined`, so an interface with optional fields can extend `JsonObject`:

```ts
import type { JsonObject } from 'olo-platform';

interface RequestLog extends JsonObject {
  method?: string;
  status?: number;
}
```

## Moving from 0.1 to 0.2

| 0.1 | 0.2 |
| --- | --- |
| `isMapObject` | `isPlainObject`, which also rejects class instances, `Map`, `Set` and other built-in objects |
| `MapObject<T>` | `Record<string, T>` |
| `GetListTypeGuard` | `isListOf` |
| `ConcatString` | `Join` |
| `SerializableObject` | `JsonObject`, which allows `null` and nested arrays, but not `undefined` in arrays |
| `JsData`, `JsMap`, `JsList`, `JsProperty` and their guards | Removed |
| `FileType` | Removed |
| `OloDataClass` | Removed |

## Development

```sh
npm install
npm test
npm run typecheck
npm run build
```
