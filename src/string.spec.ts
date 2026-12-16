import { describe, expectTypeOf, it } from 'vitest';
import type { Join } from './index.js';

// These specs check types only. A wrong type fails the typecheck target, not the test run.
describe('Join', () => {
  it('joins known parts', () => {
    expectTypeOf<Join<['a', 'b', 'c'], '/'>>().toEqualTypeOf<'a/b/c'>();
    expectTypeOf<Join<['a', 'b']>>().toEqualTypeOf<'ab'>();
    expectTypeOf<Join<['a'], '/'>>().toEqualTypeOf<'a'>();
    expectTypeOf<Join<[], '/'>>().toEqualTypeOf<''>();
  });

  it('keeps empty parts', () => {
    expectTypeOf<Join<['a', ''], '/'>>().toEqualTypeOf<'a/'>();
    expectTypeOf<Join<['a', '', 'b'], '/'>>().toEqualTypeOf<'a//b'>();
    expectTypeOf<Join<['', 'a'], '/'>>().toEqualTypeOf<'/a'>();
  });

  it('combines unions', () => {
    expectTypeOf<Join<['a' | 'b', 'c'], '_'>>().toEqualTypeOf<'a_c' | 'b_c'>();
  });

  it('accepts readonly parts', () => {
    expectTypeOf<Join<readonly ['a', 'b'], '/'>>().toEqualTypeOf<'a/b'>();
  });

  it('is a string if the parts are not known', () => {
    expectTypeOf<Join<string[], '/'>>().toEqualTypeOf<string>();
  });
});
