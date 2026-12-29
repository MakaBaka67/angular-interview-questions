import { of, Subject, throwError } from 'rxjs';
import { TestScheduler } from 'rxjs/testing';
import test from 'node:test';
import assert from 'node:assert/strict';
import { searchResults, SearchState } from './search.js';

const itemA = [{ id: 'a', title: 'Angular' }] as const;
const itemB = [{ id: 'b', title: 'RxJS' }] as const;
test('latest query wins, previous observable canceled', () => {
  const scheduler = new TestScheduler((actual, expected) =>
    assert.deepEqual(actual, expected),
  );
  scheduler.run(({ hot, cold, expectObservable }) => {
    const inputs = hot('a--b------|', { a: 'angular', b: 'rxjs' });
    const streams = {
      angular: cold('-----x|', { x: itemA }),
      rxjs: cold('--x|', { x: itemB }),
    };
    const result = searchResults(
      inputs,
      (q) => streams[q as keyof typeof streams],
      1,
      scheduler,
    );
    expectObservable(result).toBe('------s---|', {
      s: { kind: 'success', items: itemB },
    });
  });
});
test('recover after failed request', () => {
  const scheduler = new TestScheduler((actual, expected) =>
    assert.deepEqual(actual, expected),
  );
  scheduler.run(({ hot, cold, expectObservable }) => {
    const result = searchResults(
      hot('a---b----|', { a: 'bad', b: 'good' }),
      (q) => (q === 'bad' ? cold('-#') : cold('-x|', { x: itemA })),
      1,
      scheduler,
    );
    expectObservable(result).toBe('--f---s--|', {
      f: { kind: 'failure', reason: 'Search unavailable; try again' },
      s: { kind: 'success', items: itemA },
    });
  });
});
test('empty query emits empty state without request', () => {
  const scheduler = new TestScheduler((actual, expected) =>
    assert.deepEqual(actual, expected),
  );
  let calls = 0;
  scheduler.run(({ hot, expectObservable }) => {
    const source = hot('a----|', { a: '  ' });
    const result = searchResults(
      source,
      () => {
        calls++;
        return of(itemA);
      },
      1,
      scheduler,
    );
    expectObservable(result).toBe('-e---|', { e: { kind: 'empty' } });
  });
  assert.equal(calls, 0);
});
test('normalized duplicate queries suppressed', () => {
  const scheduler = new TestScheduler((actual, expected) =>
    assert.deepEqual(actual, expected),
  );
  let calls = 0;
  scheduler.run(({ hot, expectObservable }) => {
    const result = searchResults(
      hot('a--b-----|', { a: ' angular ', b: 'angular' }),
      () => {
        calls++;
        return of(itemA);
      },
      1,
      scheduler,
    );
    expectObservable(result).toBe('-s-------|', {
      s: { kind: 'success', items: itemA },
    });
  });
  assert.equal(calls, 1);
});

test('synchronous API factory failure does not terminate future searches', () => {
  const scheduler = new TestScheduler((actual, expected) =>
    assert.deepEqual(actual, expected),
  );
  scheduler.run(({ hot, cold, expectObservable }) => {
    const results = searchResults(
      hot('a---b----|', { a: 'bad', b: 'good' }),
      (query) => {
        if (query === 'bad') throw new Error('Synchronous factory failure');
        return cold('-x|', { x: itemB });
      },
      1,
      scheduler,
    );
    expectObservable(results).toBe('-f----s--|', {
      f: { kind: 'failure', reason: 'Search unavailable; try again' },
      s: { kind: 'success', items: itemB },
    });
  });
});
