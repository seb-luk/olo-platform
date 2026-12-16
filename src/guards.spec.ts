import { runInNewContext } from 'node:vm';
import { describe, expect, expectTypeOf, it, vi } from 'vitest';
import { isListOf, isPlainObject } from './index.js';

class Example {
  value = 1;
}

describe('isPlainObject', () => {
  it.each([
    ['an empty object', {}],
    ['an object with values', { a: 'text', b: { c: true } }],
    ['an object without a prototype', Object.create(null)],
    ['an object from another realm', runInNewContext('({ a: 1 })')],
  ])('accepts %s', (_, value) => {
    expect(isPlainObject(value)).toBe(true);
  });

  it.each([
    ['null', null],
    ['undefined', undefined],
    ['a string', 'text'],
    ['a number', 1],
    ['a boolean', true],
    ['a symbol', Symbol('a')],
    ['a function', () => {}],
    ['an array', [1, 2]],
    ['an array from another realm', runInNewContext('[1]')],
    ['a date', new Date()],
    ['a map', new Map()],
    ['a set', new Set()],
    ['a regular expression', /a/],
    ['an error', new Error('failed')],
    ['a promise', Promise.resolve()],
    ['a class instance', new Example()],
  ])('rejects %s', (_, value) => {
    expect(isPlainObject(value)).toBe(false);
  });

  it('leaves the type of the values unknown', () => {
    expectTypeOf(isPlainObject).guards.toEqualTypeOf<Record<string, unknown>>();
  });
});

describe('isListOf', () => {
  const isString = (value: unknown): value is string => typeof value === 'string';
  const isStringList = isListOf(isString);

  it('accepts arrays in which every item passes the guard', () => {
    expect(isStringList(['a', 'b'])).toBe(true);
    expect(isStringList([])).toBe(true);
  });

  it('rejects arrays with an item that fails the guard', () => {
    expect(isStringList(['a', 1])).toBe(false);
    expect(isStringList([null])).toBe(false);
  });

  it.each([null, undefined, 'a', 1, {}, { 0: 'a', length: 1 }, new Set(['a'])])('rejects %s', (value) => {
    expect(isStringList(value)).toBe(false);
  });

  it('can be nested', () => {
    const isStringTable = isListOf(isStringList);

    expect(isStringTable([['a'], []])).toBe(true);
    expect(isStringTable([['a'], [1]])).toBe(false);
  });

  it('passes only the item to the guard', () => {
    const guard = vi.fn(() => true);
    isListOf(guard as unknown as typeof isString)(['a']);

    expect(guard.mock.calls).toEqual([['a']]);
  });

  it('narrows to an array of the guarded type', () => {
    expectTypeOf(isStringList).guards.toEqualTypeOf<string[]>();
  });
});
