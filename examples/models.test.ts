// Load Angular's JIT facade for library packages in this Node-only test harness.
import '@angular/compiler';
import assert from 'node:assert/strict';
import test from 'node:test';
import { computed, Injector, signal } from '@angular/core';
import { createCart } from './cart.js';
import { createRegistrationForm, createSkillForm } from './forms.js';
import { parseProduct, productQuery } from './domain.js';
import { API_DEPENDENCIES, API_ORIGIN, EndpointBuilder } from './providers.js';
import { InitialsPipe } from './components.js';

const line = { id: 'angular', title: 'Angular', unitPaise: 9900, quantity: 1 };
test('new cart total is zero', () => assert.equal(createCart().totalPaise(), 0));
test('cart adds one line', () => {
  const c = createCart();
  c.add(line);
  assert.equal(c.totalPaise(), 9900);
});
test('cart combines matching ids', () => {
  const c = createCart();
  c.add(line);
  c.add({ ...line, quantity: 2 });
  assert.equal(c.totalQuantity(), 3);
  assert.equal(c.rows().length, 1);
});
test('cart uses new references', () => {
  const c = createCart();
  const initial = c.rows();
  c.add(line);
  assert.notEqual(initial, c.rows());
  assert.equal(initial.length, 0);
});
test('cart rejects invalid quantity', () => {
  const c = createCart();
  assert.throws(() => c.add({ ...line, quantity: -1 }), RangeError);
});
test('cart rejects conflicting price', () => {
  const c = createCart();
  c.add(line);
  assert.throws(() => c.add({ ...line, unitPaise: 9901 }), /Conflicting/);
});
test('linked selection stays valid after removing selected row', () => {
  const c = createCart();
  c.add(line);
  c.add({ ...line, id: 'rxjs' });
  c.select('rxjs');
  assert.equal(c.selectedId(), 'rxjs');
  c.remove('rxjs');
  assert.equal(c.selectedId(), 'angular');
  c.remove('angular');
  assert.equal(c.selectedId(), null);
});
test('unknown cart selection rejected', () =>
  assert.throws(() => createCart().select('absent'), /Unknown/));
test('computed dependencies are dynamic', () => {
  const show = signal(false),
    cart = signal(4);
  let calls = 0;
  const result = computed(() => {
    calls++;
    return show() ? cart() : 0;
  });
  assert.equal(result(), 0);
  cart.set(9);
  assert.equal(result(), 0);
  assert.equal(calls, 1);
  show.set(true);
  assert.equal(result(), 9);
});
test('registration initially invalid', () =>
  assert.equal(createRegistrationForm().valid, false));
test('valid registration', () => {
  const f = createRegistrationForm();
  f.setValue({
    email: 'demo@example.invalid',
    password: 'valid-password',
    confirmation: 'valid-password',
    consent: true,
  });
  assert.equal(f.valid, true);
});
test('mismatched registration', () => {
  const f = createRegistrationForm();
  f.patchValue({ password: 'valid-password', confirmation: 'different' });
  assert.deepEqual(f.errors, { mismatch: true });
});
test('invalid email', () => {
  const f = createRegistrationForm();
  f.controls.email.setValue('wrong');
  assert.equal(f.controls.email.hasError('email'), true);
});
test('consent explicitly required', () =>
  assert.equal(
    createRegistrationForm().controls.consent.hasError('required'),
    true,
  ));
test('nonnullable form reset restores initial values', () => {
  const f = createRegistrationForm();
  f.controls.email.setValue('demo@example.invalid');
  f.reset();
  assert.equal(f.controls.email.value, '');
});
test('raw form value includes disabled field', () => {
  const f = createRegistrationForm();
  f.controls.email.disable();
  assert.equal('email' in f.value, false);
  assert.equal('email' in f.getRawValue(), true);
});
test('dynamic FormArray add/remove', () => {
  const f = createSkillForm();
  f.append('Angular');
  assert.equal(f.form.controls.skills.length, 2);
  f.remove(0);
  assert.deepEqual(f.form.value, { skills: ['Angular'] });
});
test('whitespace-only skill is invalid', () => {
  const f = createSkillForm();
  f.form.controls.skills.at(0).setValue('   ');
  assert.equal(f.form.valid, false);
});
test('parser accepts valid product', () =>
  assert.deepEqual(
    parseProduct({ id: '1', title: 'Book', pricePaise: 9900, extra: 'ignored' }),
    { id: '1', title: 'Book', pricePaise: 9900 },
  ));
test('parser refuses price strings and unsafe values', () => {
  for (const pricePaise of ['99', NaN, -1, Number.MAX_SAFE_INTEGER + 1])
    assert.throws(() => parseProduct({ id: '1', title: 'Book', pricePaise }));
});
test('parser refuses null and missing fields', () => {
  assert.throws(() => parseProduct(null));
  assert.throws(() => parseProduct({ id: '1' }));
});
test('query encodes literal delimiters', () =>
  assert.equal(new URLSearchParams(productQuery(' x&y ')).get('q'), 'x&y'));
test('dependency token is a runtime value', () => {
  const injector = Injector.create({ providers: API_DEPENDENCIES });
  assert.equal(injector.get(API_ORIGIN), 'https://api.example.invalid');
  assert.equal(
    injector.get(EndpointBuilder).product('a/b'),
    'https://api.example.invalid/api/products/a%2Fb',
  );
});
test('pure initials transform handles spaces', () =>
  assert.equal(new InitialsPipe().transform('  Mohit  Decodes  '), 'MD'));
test('empty initials', () =>
  assert.equal(new InitialsPipe().transform('  '), ''));

test('endpoint rejects identifiers normalized as navigation segments', () => {
  const injector = Injector.create({ providers: API_DEPENDENCIES });
  const endpoints = injector.get(EndpointBuilder);
  for (const id of ['', '  ', '.', '..'])
    assert.throws(() => endpoints.product(id), /Invalid product identifier/);
  assert.equal(
    endpoints.product('https://other.example.invalid/x'),
    'https://api.example.invalid/api/products/https%3A%2F%2Fother.example.invalid%2Fx',
  );
});
