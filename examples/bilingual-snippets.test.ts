import '@angular/compiler';
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computed,
  Injector,
  InjectionToken,
  linkedSignal,
  signal,
} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { HttpParams } from '@angular/common/http';
import {
  BehaviorSubject,
  combineLatest,
  defer,
  of,
  reduce,
  scan,
  Subject,
  switchMap,
  catchError,
} from 'rxjs';

test('Q127: computed updates after a signal write', () => {
  const count = signal(2),
    doubled = computed(() => count() * 2);
  assert.equal(doubled(), 4);
  count.update((n) => n + 1);
  assert.equal(doubled(), 6);
});
test('Q139: a linked default resets on source changes', () => {
  const options = signal(['Angular', 'RxJS']),
    selected = linkedSignal(() => options()[0]);
  selected.set('RxJS');
  options.set(['TypeScript', 'Angular']);
  assert.equal(selected(), 'TypeScript');
});
test('Q183: alias shares the object instance', () => {
  const original = new InjectionToken<object>('original'),
    alias = new InjectionToken<object>('alias');
  const injector = Injector.create({
    providers: [
      { provide: original, useValue: { theme: 'dark' } },
      { provide: alias, useExisting: original },
    ],
  });
  assert.equal(injector.get(original), injector.get(alias));
});
test('Q203: cold factory executes twice for two subscriptions', () => {
  let executions = 0;
  const cold = defer(() => {
    executions++;
    return of('value');
  });
  cold.subscribe();
  cold.subscribe();
  assert.equal(executions, 2);
});
test('Q206: BehaviorSubject replays current value', () => {
  const status = new BehaviorSubject('idle');
  status.next('ready');
  const values: string[] = [];
  const sub = status.subscribe((x) => values.push(x));
  sub.unsubscribe();
  assert.deepEqual(values, ['ready']);
});
test('Q214: scan emits intermediate values and reduce emits once', () => {
  const running: number[] = [],
    total: number[] = [];
  of(2, 3, 4)
    .pipe(scan((s, n) => s + n, 0))
    .subscribe((x) => running.push(x));
  of(2, 3, 4)
    .pipe(reduce((s, n) => s + n, 0))
    .subscribe((x) => total.push(x));
  assert.deepEqual(running, [2, 5, 9]);
  assert.deepEqual(total, [9]);
});
test('Q221: inner failure leaves the outer input stream available', () => {
  const input = new Subject<string>();
  const values: string[] = [];
  const sub = input
    .pipe(
      switchMap((q) =>
        defer(() => {
          if (q === 'bad') throw Error('failure');
          return of(q);
        }).pipe(catchError(() => of('try again'))),
      ),
    )
    .subscribe((x) => values.push(x));
  input.next('bad');
  input.next('Angular');
  sub.unsubscribe();
  assert.deepEqual(values, ['try again', 'Angular']);
});
test('Q230: latest tuple updates when page changes', () => {
  const term = new BehaviorSubject('angular'),
    page = new BehaviorSubject(1);
  const seen: Array<[string, number]> = [];
  const sub = combineLatest([term, page]).subscribe((x) => seen.push(x));
  page.next(2);
  sub.unsubscribe();
  assert.deepEqual(seen, [
    ['angular', 1],
    ['angular', 2],
  ]);
});
test('Q258: nullable and nonnullable reset contracts', () => {
  const nullable = new FormControl('Angular'),
    nonNullable = new FormControl('Angular', { nonNullable: true });
  nullable.reset();
  nonNullable.reset();
  assert.equal(nullable.value, null);
  assert.equal(nonNullable.value, 'Angular');
});
test('Q259: patchValue preserves omitted control', () => {
  const form = new FormGroup({
    name: new FormControl('', { nonNullable: true }),
    city: new FormControl('', { nonNullable: true }),
  });
  form.setValue({ name: 'Mohit', city: 'Delhi' });
  form.patchValue({ city: 'Ghaziabad' });
  assert.deepEqual(form.value, { name: 'Mohit', city: 'Ghaziabad' });
});
test('Q278: adding a validator requires status recalculation', () => {
  const name = new FormControl('ab');
  name.addValidators(Validators.minLength(3));
  name.updateValueAndValidity();
  assert.equal(name.hasError('minlength'), true);
});
test('Q329: HttpParams returns a new immutable instance', () => {
  let params = new HttpParams();
  params.set('page', '2');
  assert.equal(params.has('page'), false);
  params = params.set('page', '2');
  assert.equal(params.get('page'), '2');
});
