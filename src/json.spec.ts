import { describe, expectTypeOf, it } from 'vitest';
import type { JsonArray, JsonObject, JsonValue } from './index.js';

// These specs check types only. A wrong type fails the typecheck target, not the test run.
describe('JSON types', () => {
  it('accept everything JSON can hold', () => {
    expectTypeOf<string | number | boolean | null>().toExtend<JsonValue>();
    expectTypeOf<{ a: null; b: [1, [true, { c: string }]] }>().toExtend<JsonValue>();
  });

  it('reject values that JSON cannot hold', () => {
    expectTypeOf<Date>().not.toExtend<JsonValue>();
    expectTypeOf<Map<string, string>>().not.toExtend<JsonValue>();
    expectTypeOf<() => void>().not.toExtend<JsonValue>();
    expectTypeOf<symbol>().not.toExtend<JsonValue>();
    expectTypeOf<bigint>().not.toExtend<JsonValue>();
    expectTypeOf<{ a: Date }>().not.toExtend<JsonObject>();
  });

  it('allow undefined in objects but not in arrays', () => {
    expectTypeOf<{ a: undefined }>().toExtend<JsonObject>();
    expectTypeOf<undefined[]>().not.toExtend<JsonArray>();
    expectTypeOf<undefined>().not.toExtend<JsonValue>();
  });

  it('can be extended by interfaces with optional fields', () => {
    interface RequestLog extends JsonObject {
      method?: string;
      client?: { port?: number };
    }

    expectTypeOf<RequestLog>().toExtend<JsonObject>();
    expectTypeOf<RequestLog['method']>().toEqualTypeOf<string | undefined>();
  });
});
