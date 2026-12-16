/** A JSON value that contains no other values. */
export type JsonPrimitive = string | number | boolean | null;

/** A JSON array. */
export type JsonArray = JsonValue[];

/**
 * A JSON object.
 *
 * Properties may be `undefined`, so that interfaces with optional fields can extend this type.
 * `JSON.stringify` leaves them out.
 */
export interface JsonObject {
  [key: string]: JsonValue | undefined;
}

/** Any value that can be written as JSON. */
export type JsonValue = JsonPrimitive | JsonArray | JsonObject;
