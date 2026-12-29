import '@angular/compiler';
import assert from 'node:assert/strict';
import test from 'node:test';
import { signal, computed } from '@angular/core';
import { FormArray, FormControl, FormRecord, Validators } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { HttpParams } from '@angular/common/http';
import {
  EMPTY,
  first,
  take,
  ReplaySubject,
  AsyncSubject,
  of,
  distinctUntilChanged,
  forkJoin,
  zip,
  switchMap,
} from 'rxjs';
import { TestScheduler } from 'rxjs/testing';

test('Q116: DatePipe uses the requested timezone across midnight', () => {
  const pipe = new DatePipe('en-US');
  const timestamp = Date.UTC(2026, 0, 1, 0, 30);
  assert.equal(pipe.transform(timestamp, 'yyyy-MM-dd', 'UTC'), '2026-01-01');
  assert.equal(pipe.transform(timestamp, 'yyyy-MM-dd', '-0500'), '2025-12-31');
});
test('Q128: totals follow signal dependencies', () => {
  const price = signal(99),
    quantity = signal(2),
    total = computed(() => price() * quantity());
  quantity.set(3);
  assert.equal(total(), 297);
});
test('Q129: conditional signal dependencies are tracked dynamically', () => {
  const show = signal(false),
    name = signal('Mohit');
  let calls = 0;
  const label = computed(() => {
    calls++;
    return show() ? name() : 'Hidden';
  });
  assert.equal(label(), 'Hidden');
  name.set('Asha');
  assert.equal(label(), 'Hidden');
  assert.equal(calls, 1);
  show.set(true);
  assert.equal(label(), 'Asha');
  name.set('Raj');
  assert.equal(label(), 'Raj');
});
test('Q207: replay buffer gives only last two values', () => {
  const history = new ReplaySubject<number>(2),
    values: number[] = [];
  history.next(1);
  history.next(2);
  history.next(3);
  history.subscribe((v) => values.push(v));
  assert.deepEqual(values, [2, 3]);
});
test('Q208: AsyncSubject emits final value on completion', () => {
  const result = new AsyncSubject<number>(),
    seen: number[] = [];
  result.subscribe((v) => seen.push(v));
  result.next(1);
  result.next(2);
  assert.deepEqual(seen, []);
  result.complete();
  assert.deepEqual(seen, [2]);
});
test('Q212: empty take completes, first errors', () => {
  let done = false,
    errorName = '';
  EMPTY.pipe(take(1)).subscribe({
    complete: () => {
      done = true;
    },
  });
  EMPTY.pipe(first()).subscribe({
    error: (e) => {
      errorName = e.name;
    },
  });
  assert.equal(done, true);
  assert.equal(errorName, 'EmptyError');
});
test('Q213: distinctUntilChanged keeps nonconsecutive duplicates', () => {
  const seen: number[] = [];
  of(1, 1, 2, 2, 1)
    .pipe(distinctUntilChanged())
    .subscribe((n) => seen.push(n));
  assert.deepEqual(seen, [1, 2, 1]);
});
test('Q231/Q232: forkJoin gets final values, zip pairs by index', () => {
  forkJoin({ user: of('Asha'), count: of(1, 2) }).subscribe((v) =>
    assert.deepEqual(v, { user: 'Asha', count: 2 }),
  );
  const seen: Array<[number, string]> = [];
  zip(of(1, 2), of('a', 'b', 'c')).subscribe((v) => seen.push(v));
  assert.deepEqual(seen, [
    [1, 'a'],
    [2, 'b'],
  ]);
});
test('Q247: cancellation marble', () => {
  new TestScheduler((actual, expected) => assert.deepEqual(actual, expected)).run(
    ({ hot, cold, expectObservable }) => {
      const source = hot('a-b----|'),
        inner = cold('---x|');
      expectObservable(source.pipe(switchMap(() => inner))).toBe('-----x-|');
    },
  );
});
test('Q255/Q256/Q270: typed dynamic controls and requiredTrue', () => {
  const phones = new FormArray([new FormControl('123')]);
  phones.push(new FormControl('456'));
  assert.deepEqual(phones.value, ['123', '456']);
  const flags = new FormRecord<FormControl<boolean>>({});
  flags.addControl('email', new FormControl(true, { nonNullable: true }));
  assert.deepEqual(flags.value, { email: true });
  const accepted = new FormControl(false, Validators.requiredTrue);
  assert.equal(accepted.invalid, true);
});
test('Q330: repeated HTTP parameters', () => {
  assert.equal(
    new HttpParams().append('tag', 'angular').append('tag', 'rxjs').toString(),
    'tag=angular&tag=rxjs',
  );
});
