# 11. Reactive and template-driven forms

[Return to index](../README.md) · 25 questions

Official reading: [forms](https://angular.dev/guide/forms) · [reactive-forms](https://angular.dev/guide/forms/reactive-forms) · [typed-forms](https://angular.dev/guide/forms/typed-forms) · [template-driven-forms](https://angular.dev/guide/forms/template-driven-forms)

<!-- VISUAL:START -->

## Visual architecture: Reactive Form Value & Validation

```mermaid
flowchart LR
  U["User Input"] --> C["FormControl"]
  C --> V["Sync Validators -> Async Validators"]
  V --> S["VALID / INVALID / PENDING"]
```

## Quick comparison cheat sheet

| Form Approach | Model Location | Scalability |
|---|---|---|
| Template-Driven | Inside HTML (`ngModel`) | Small simple forms |
| Reactive (`FormGroup`) | Explicit TS model | Complex dynamic validation |
| Signal Forms | Signal-backed typed state | Fine-grained Angular 22 forms |
<!-- VISUAL:END -->

<a name="q251"></a>

### 251. What is a reactive form?

**Beginner**

**English:** It models inputs and validation as explicit control objects in component/service code. The model provides state and change streams independently of template structure, supporting predictable testing.

<!-- DEPTH:EN:START -->

**In practice:** Reactive forms define the control tree explicitly in TypeScript, making complex data and validation easier to test. The template binds to this model instead of owning it.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const form = new FormGroup({ name: new FormControl('', { nonNullable: true }) });
form.controls.name.setValue('Asha');
```

**Expected behavior:** form.value contains the entered name.

**Hinglish:** Reactive form mein controls ke explicit objects class/code mein define karte hain. Value, status aur validation template se independent access kar sakte ho, testing predictable hoti hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Reactive form ka control tree TS mein explicit hota hai; complex validation test karne mein easy.

<!-- DEPTH:HI:END -->

**Example samjho:** Reactive form model TypeScript mein explicit define hota hai.

<a name="q252"></a>

### 252. What is a template-driven form?

**Beginner**

**English:** It builds form control behavior through template directives and two-way binding. It suits simple forms where little custom orchestration is needed; import FormsModule in the consuming scope.

<!-- DEPTH:EN:START -->

**In practice:** Template-driven forms let directives create controls from markup and suit simple forms, but large cross-field workflows often benefit from explicit reactive models.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<form #f="ngForm" (ngSubmit)="save(f.value)">
  <input name="email" [(ngModel)]="email" required />
</form>
```

**Expected behavior:** With FormsModule, the template creates and validates a named control.

**Hinglish:** Template-driven form template directives aur ngModel se control behavior define karti hai. Simple form ke liye convenient, consuming scope mein FormsModule import karna hoga.

<!-- DEPTH:HI:START -->

**Aur samjho:** Simple form ngModel se manageable hai; complex validation ke liye reactive form better.

<!-- DEPTH:HI:END -->

**Example samjho:** Template-driven form mein directive controls register karti hai.

<a name="q253"></a>

### 253. What is FormControl?

**Beginner**

**English:** It represents an individual input value and related validation/status state. It provides changes, reset and update operations without requiring an actual DOM element in a unit test.

<!-- DEPTH:EN:START -->

**In practice:** A control owns value, validation status and interaction flags. Use its documented APIs rather than directly modifying DOM values, which can bypass the form model.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const name = new FormControl('', {
  nonNullable: true,
  validators: Validators.required,
});
name.setValue('Asha'); // name.valid === true
```

**Expected behavior:** The control owns value, validity and interaction state.

**Hinglish:** FormControl ek field ki value, validation aur interaction state manage karta hai. Set/reset aur change streams ko DOM mount kiye bina test kar sakte ho.

<!-- DEPTH:HI:START -->

**Aur samjho:** FormControl value/status/state own karta hai; DOM direct edit se form sync break ho sakti hai.

<!-- DEPTH:HI:END -->

**Example samjho:** FormControl ek input ki state own karta hai.

<a name="q254"></a>

### 254. What is FormGroup?

**Beginner**

**English:** It aggregates named child controls into an object-shaped form and calculates their overall status. Group validators can express rules involving multiple fields.

<!-- DEPTH:EN:START -->

**In practice:** FormGroup combines named controls and supports cross-field validation, useful for addresses or registration. Its value can omit disabled controls unless raw value is read.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const address = new FormGroup({
  city: new FormControl('Delhi'),
  pin: new FormControl('110001'),
});
console.log(address.value.city);
```

**Expected behavior:** The group combines related control values.

**Hinglish:** FormGroup named child controls ko object-shaped form mein aggregate karta hai. Multiple fields ke beech relation check karne ke liye group validator use karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** FormGroup related fields combine karta hai; disabled values ke liye getRawValue samjho.

<!-- DEPTH:HI:END -->

**Example samjho:** FormGroup related fields ka object banata hai.

<a name="q255"></a>

### 255. What is FormArray?

**Beginner**

**English:** It represents an ordered dynamic collection of controls or groups, such as editable line items. Insert/remove through its supported methods rather than mutating the internal controls array.

<!-- DEPTH:EN:START -->

**In practice:** Use FormArray for runtime-length collections such as multiple addresses or order lines. Add/remove with documented methods to preserve validators and parent relationships.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const phones = new FormArray([new FormControl('123')]);
phones.push(new FormControl('456'));
```

**Expected behavior:** The array now contains two controls.

**Hinglish:** FormArray ordered dynamic list of controls/groups rakhta hai jaise order items. Direct controls array mutate mat karo, supported push/insert/remove methods use karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** FormArray dynamic list ke liye hai; push/removeAt API use karo, controls direct mutate mat karo.

<!-- DEPTH:HI:END -->

**Example samjho:** FormArray variable-length control list manage karta hai.

<a name="q256"></a>

### 256. What is FormRecord useful for?

**Intermediate**

**English:** It supports dynamically named controls of a consistent control type. It is appropriate when keys are unknown at compile time and fields share a type; FormGroup fits a fixed typed structure.

<!-- DEPTH:EN:START -->

**In practice:** FormRecord models controls with dynamic property names sharing a consistent control type, such as permission toggles. It is not an untyped replacement for every form.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const flags = new FormRecord<FormControl<boolean>>({});
flags.addControl('email', new FormControl(true, { nonNullable: true }));
```

**Expected behavior:** A runtime key maps to a consistently typed boolean control.

**Hinglish:** FormRecord dynamic keys ke saath same control type sambhalta hai. Fixed known fields ke liye typed FormGroup better fit hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Dynamic same-type keys FormRecord mein, known structure FormGroup mein.

<!-- DEPTH:HI:END -->

**Example samjho:** Dynamic keys ke same control type ke liye FormRecord useful hai.

<a name="q257"></a>

### 257. What is FormBuilder?

**Intermediate**

**English:** It provides shorthand methods for creating control structures. NonNullableFormBuilder is useful for intentional non-null control values, though disabled group fields can still be omitted from group values.

<!-- DEPTH:EN:START -->

**In practice:** FormBuilder removes repetitive constructor syntax and offers nonNullable group configuration. Check whether the reset behavior matches the form's intended defaults.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
// Injected FormBuilder as fb
const form = this.fb.nonNullable.group({ name: '', age: 18 });
```

**Expected behavior:** The builder creates non-nullable typed controls.

**Hinglish:** FormBuilder control tree banane ka shorthand deta hai. NonNullableFormBuilder initial value restore karne mein help karta hai; disabled group fields phir bhi value se omit ho sakte hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** FormBuilder concise controls banata hai; nonNullable reset behavior samjho.

<!-- DEPTH:HI:END -->

**Example samjho:** FormBuilder concise group creation karta hai.

<a name="q258"></a>

### 258. How does typed reactive form inference handle null?

**Intermediate**

**English:** A normal control may reset to null, so its inferred type often includes null. Configure nonNullable when reset should restore the initial value and make that behavior explicit.

<!-- DEPTH:EN:START -->

**In practice:** A FormControl inferred from a string normally allows null because reset can set null. Non-nullable controls restore their initial value when reset unless explicitly given another value.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
import { FormControl } from '@angular/forms';
const nullable = new FormControl('Angular');
const nonNullable = new FormControl('Angular', { nonNullable: true });
nullable.reset();
nonNullable.reset();
console.log(nullable.value, nonNullable.value);
```

**Expected behavior:** Output: null Angular. [Deterministic behavior test](../examples/bilingual-snippets.test.ts).

**Hinglish:** Default FormControl reset par null ho sakta hai, isliye inferred type mein null aata hai. nonNullable option se initial value restore karne ka contract define karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Default reset null ho sakta hai; nonNullable initial value restore karta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** nonNullable reset original value restore karta hai.

<a name="q259"></a>

### 259. How do setValue and patchValue differ?

**Intermediate**

**English:** setValue expects an exact compatible structure; patchValue accepts partial compatible updates for groups/arrays. Use exact updates when loading complete documents and partial updates deliberately for independent fields.

<!-- DEPTH:EN:START -->

**In practice:** setValue checks the full control shape, useful for complete replacement. patchValue permits partial updates but may silently ignore unexpected fields, so validate imported data separately.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
import { FormGroup, FormControl } from '@angular/forms';
const form = new FormGroup({
  name: new FormControl('', { nonNullable: true }),
  city: new FormControl('', { nonNullable: true }),
});
form.setValue({ name: 'Mohit', city: 'Delhi' });
form.patchValue({ city: 'Ghaziabad' });
console.log(form.value);
```

**Expected behavior:** The name stays Mohit and city becomes Ghaziabad. [Deterministic behavior test](../examples/bilingual-snippets.test.ts).

**Hinglish:** setValue poora matching form structure demand karta hai; patchValue partial updates allow karta hai. Complete record load karna ho to exact shape validate karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** setValue full shape enforce karta hai; patchValue partial update, imported data validate karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Partial update mein other control preserve hota hai.

<a name="q260"></a>

### 260. How do pristine and dirty describe input state?

**Intermediate**

**English:** Pristine indicates the control has not been changed through the UI by normal interaction; dirty indicates a change. Programmatic value changes do not automatically imply the user edited a field.

<!-- DEPTH:EN:START -->

**In practice:** Dirty means user-driven value change rather than simply a programmatic assignment. Use it with explicit state comparisons for save/discard decisions.

<!-- DEPTH:EN:END -->

**Hinglish:** Pristine ka matlab normal UI interaction se value edit nahi hui. User edit par dirty hota hai; programmatic setValue automatically dirty mark nahi karta.

<!-- DEPTH:HI:START -->

**Aur samjho:** Dirty user interaction indicate karta hai; programmatic change har baar dirty nahi banata.

<!-- DEPTH:HI:END -->

<a name="q261"></a>

### 261. What does touched mean?

**Intermediate**

**English:** It commonly tracks whether the input has experienced blur/focus-leaving interaction. It is useful for showing errors after the user has visited a field; programmatic methods can mark it explicitly.

<!-- DEPTH:EN:START -->

**In practice:** Touched normally reflects blur interaction, helping decide when to show errors. It does not guarantee the current value is valid.

<!-- DEPTH:EN:END -->

**Hinglish:** Touched usually input blur hone ko represent karta hai. User field visit kar chuka ho to validation message dikhana useful hai; manually mark bhi kar sakte ho.

<!-- DEPTH:HI:START -->

**Aur samjho:** Touched blur indicate karta hai; valid/invalid alag status hai.

<!-- DEPTH:HI:END -->

<a name="q262"></a>

### 262. What is the difference between invalid and pending?

**Intermediate**

**English:** Invalid means validation produced errors, while pending indicates asynchronous validation is unresolved. Do not submit merely because invalid is false if a pending state also needs blocking.

<!-- DEPTH:EN:START -->

**In practice:** Invalid represents failed validation; pending means async validation is unresolved. Disable or coordinate submission while pending to avoid racing the validation result.

<!-- DEPTH:EN:END -->

**Hinglish:** Invalid validation error batata hai, pending asynchronous validation abhi unresolved hai. pending mein invalid false ho sakta hai, submit se pehle dono state check karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Pending async validator wait, invalid failed check; pending submit avoid karo.

<!-- DEPTH:HI:END -->

<a name="q263"></a>

### 263. How can updateOn affect validation?

**Intermediate**

**English:** The control can update according to change, blur or submit behavior. Choose based on UX and request cost, particularly for server-side validation; confirm when displayed errors become visible.

<!-- DEPTH:EN:START -->

**In practice:** updateOn changes when control values and validation update from view input, such as blur or submit. Programmatic updates can still trigger validation immediately.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const email = new FormControl('', {
  updateOn: 'blur',
  validators: Validators.email,
});
```

**Expected behavior:** View-originated updates and validation wait for blur.

**Hinglish:** updateOn determine karta hai field kab change/blur/submit ke according update hogi. Remote validator ka request cost aur visible errors ki timing dono consider karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** updateOn view events ka timing change karta hai, setValue jaisi programmatic update alag.

<!-- DEPTH:HI:END -->

**Example samjho:** Input edit ke baad blur par validation update hoti hai.

<a name="q264"></a>

### 264. How does valueChanges differ from statusChanges?

**Intermediate**

**English:** valueChanges publishes control values after user or programmatic updates; enabling/disabling may also emit unless emitEvent is false. statusChanges reports status recalculation, not necessarily distinct statuses. Subscribe to the parent when reading aggregate values; manage the subscription lifetime.

<!-- DEPTH:EN:START -->

**In practice:** Subscribe to valueChanges for user/model value changes and statusChanges for validation transitions. Parent and child emissions may occur at different points in the update cycle.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
name.valueChanges.subscribe((v) => console.log(v));
name.statusChanges.subscribe((s) => console.log(s));
```

**Expected behavior:** Listeners observe value and validity status updates separately.

**Hinglish:** valueChanges UI/programmatic updates aur enable/disable par emit ho sakta hai; statusChanges status recalculation par. Aggregate form value chahiye to parent subscription better hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Value/status separate streams hain; parent value read karne ka timing bhi matter karta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** Value aur status ki streams alag hain.

<a name="q265"></a>

### 265. What is getRawValue useful for?

**Intermediate**

**English:** It returns values including disabled child controls for relevant aggregate controls. Ordinary enabled-group value aggregation omits disabled children; do not implicitly treat omitted properties as null.

<!-- DEPTH:EN:START -->

**In practice:** Disabled fields may be needed in an export or draft but should not be accepted blindly by backend authorization. getRawValue returns disabled values as well.

<!-- DEPTH:EN:END -->

**Practical example (exercise excerpt)**

```typescript
import { FormGroup, FormControl } from '@angular/forms';
const form = new FormGroup({
  name: new FormControl('Demo'),
  role: new FormControl('student'),
});
form.controls.role.disable();
console.log(form.value);
console.log(form.getRawValue());
```

**Expected behavior:** The enabled group value omits role; raw value includes it. See [tested raw-value behavior](../examples/models.test.ts).

**Hinglish:** getRawValue aggregate control mein disabled fields bhi return karta hai. Enabled FormGroup ki ordinary value disabled fields omit karti hai; omission ko null samajhna galat hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** getRawValue disabled fields include karta hai; backend trusted domain fields validate kare.

<!-- DEPTH:HI:END -->

**Example samjho:** Disabled field hidden security boundary nahi.

<a name="q266"></a>

### 266. What happens when a control is disabled?

**Intermediate**

**English:** It is excluded from enabled parent value and validation calculations, and reports a disabled status. A disabled UI control is not an authorization mechanism; the server must independently validate.

<!-- DEPTH:EN:START -->

**In practice:** Disabled controls are excluded from ordinary ancestor aggregation and validation, so a disabled mandatory field will not necessarily fail the group. Keep business requirements enforced separately.

<!-- DEPTH:EN:END -->

**Hinglish:** Disabled field enabled parent ke value aur validation aggregate mein include nahi hoti. UI disable karne se backend authorization rule implement nahi ho jata.

<!-- DEPTH:HI:START -->

**Aur samjho:** Disabled input normal form validation se exclude; server business validation zaroori.

<!-- DEPTH:HI:END -->

<a name="q267"></a>

### 267. Why should form submissions use ngSubmit?

**Intermediate**

**English:** It observes the form submission interaction, including appropriate keyboard behavior, and integrates with Angular form handling. Avoid binding only a button click when Enter key submission should work too.

<!-- DEPTH:EN:START -->

**In practice:** ngSubmit captures form submission semantics, including pressing Enter in a field. Coordinate a single handler and disable repeated consequential submissions.

<!-- DEPTH:EN:END -->

**Hinglish:** ngSubmit form submission interaction capture karta hai aur keyboard Enter ko proper handling mein include karta hai. Sirf button click par logic depend karoge to accessibility miss ho sakti hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** ngSubmit Enter/button dono form submission handle karta hai; duplicate submit guard lagao.

<!-- DEPTH:HI:END -->

<a name="q268"></a>

### 268. How is a synchronous validator shaped?

**Intermediate**

**English:** It examines a control and returns null for success or a ValidationErrors object with named keys describing problems. Keep it pure and avoid altering unrelated control values.

<!-- DEPTH:EN:START -->

**In practice:** A synchronous validator returns null for success or a structured error dictionary. Keep it pure so validation does not mutate unrelated controls or perform network operations.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const positive: ValidatorFn = (control) =>
  control.value > 0 ? null : { positive: true };
```

**Expected behavior:** A valid number returns null; invalid input returns an error map.

**Hinglish:** Synchronous validator control inspect karke valid ho to null, invalid ho to ValidationErrors object return karta hai. Side effects se unrelated field ki value mat badlo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Validator pure null/error map return kare; side effects avoid karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Validator null success, object failure deta hai.

<a name="q269"></a>

### 269. What is an async validator?

**Intermediate**

**English:** It performs asynchronous validation and returns a suitable observable or promise of errors/null. Ensure it eventually resolves/completes appropriately and handles request errors intentionally.

<!-- DEPTH:EN:START -->

**In practice:** An async validator resolves a validation result asynchronously, often for availability checks. Return a bounded observable or promise and handle network errors intentionally.

<!-- DEPTH:EN:END -->

**Hinglish:** Async validator Observable/Promise ke through errors ya null provide karta hai. Work complete/resolve hona chahiye; network failure ka intentional behavior define karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Async validator availability API check karta hai; final result/error completion handle karo.

<!-- DEPTH:HI:END -->

<a name="q270"></a>

### 270. How do built-in required and requiredTrue validators differ?

**Intermediate**

**English:** required checks that a value is present according to its semantics. requiredTrue specifically expects a boolean true, useful for a required agreement checkbox.

<!-- DEPTH:EN:START -->

**In practice:** required checks nonempty values while requiredTrue specifically enforces true for boolean consent. Do not treat a checked string as valid boolean consent.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const accepted = new FormControl(false, Validators.requiredTrue);
console.assert(accepted.invalid);
```

**Expected behavior:** False is invalid for the requiredTrue checkbox validator.

**Hinglish:** required field mein present value check karta hai. requiredTrue exactly boolean true expect karta hai, jaise mandatory agreement checkbox.

<!-- DEPTH:HI:START -->

**Aur samjho:** Consent checkbox ke liye requiredTrue, nonempty field ke liye required.

<!-- DEPTH:HI:END -->

**Example samjho:** Consent checkbox ko true hona padega.

<a name="q271"></a>

### 271. How do you compose field-level validators?

**Intermediate**

**English:** Supply an array of validators or a composition function; errors are collected by key. Keep keys distinct where needed to present specific messages rather than relying on error order.

<!-- DEPTH:EN:START -->

**In practice:** Compose independent validators as an array and keep their error keys stable. The template can display errors selectively based on touched or submission state.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const password = new FormControl('', [
  Validators.required,
  Validators.minLength(8),
]);
```

**Expected behavior:** Both required and minimum length constraints apply.

**Hinglish:** Field validators array ya composition se combine karo. Error object keys distinct rakho, taaki message correct rule ke against display ho.

<!-- DEPTH:HI:START -->

**Aur samjho:** Validators array combine karo; stable error keys se UI message select karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Array mein validators combine hote hain.

<a name="q272"></a>

### 272. A reset button clears fields to null instead of initial values. How do you address it?

**Scenario**

**English:** Configure nonNullable controls when appropriate or pass explicit reset values. Reset is a deliberate state operation; define whether it restores a loaded record or a new-form default.

<!-- DEPTH:EN:START -->

**In practice:** Configure nonNullable controls or explicitly supply desired reset values. Test the reset button across optional and disabled fields to preserve intended defaults.

<!-- DEPTH:EN:END -->

**Hinglish:** Reset field null kar raha hai to nonNullable option ya explicit reset value use karo. Decide karo initial blank form restore karna hai ya previously loaded record.

<!-- DEPTH:HI:START -->

**Aur samjho:** Reset initial value chahiye to nonNullable/explicit reset data use karo.

<!-- DEPTH:HI:END -->

<a name="q273"></a>

### 273. A saved object misses a disabled field. How would you handle it?

**Scenario**

**English:** Determine whether the field should be persisted; if so use getRawValue or reconstruct the field from an authoritative model. Never rely on disabled controls to prevent malicious requests.

<!-- DEPTH:EN:START -->

**In practice:** Use getRawValue when a disabled field intentionally belongs in export or save data, but validate whether that value should be editable or trusted by the server.

<!-- DEPTH:EN:END -->

**Hinglish:** Saved payload mein disabled field missing hai to pehle check karo woh persist honi chahiye. getRawValue ya authoritative server/domain model se add karo; access control server par rakho.

<!-- DEPTH:HI:START -->

**Aur samjho:** Disabled field export mein chahiye to raw value read karo, backend validation phir bhi important.

<!-- DEPTH:HI:END -->

<a name="q274"></a>

### 274. Why might changing FormArray controls by direct push not update the form correctly?

**Scenario**

**English:** The parent does not receive the expected registration and change lifecycle notifications. Use FormArray.push/insert/removeAt and test value/status propagation for dynamic rows.

<!-- DEPTH:EN:START -->

**In practice:** FormArray control methods update parent tracking and validation bookkeeping. Direct array push bypasses this coordination and can leave the form tree inconsistent.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
// Prefer the public API
items.push(new FormControl('New'));
items.removeAt(0);
```

**Expected behavior:** FormArray APIs keep the control tree synchronized.

**Hinglish:** FormArray.controls ko directly push karne par parent registration aur change propagation miss ho sakti hai. push/insert/removeAt use karke aggregate value/status test karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** controls array direct push se Angular bookkeeping miss ho sakti hai; FormArray.push use karo.

<!-- DEPTH:HI:END -->

**Example samjho:** controls array direct mutate mat karo; public methods use karo.

<a name="q275"></a>

### 275. How would you test a form with a cross-field and field-level validator?

**Advanced**

**English:** Create a typed form directly, vary individual and paired inputs, and assert errors at the owning control/group. Then use a view-level test to ensure meaningful messages, focus and submission behavior.

<!-- DEPTH:EN:START -->

**In practice:** Test individual valid/invalid fields and a group-level incompatible combination, including when one field changes to resolve the conflict. Assert both error keys and group validity.

<!-- DEPTH:EN:END -->

**Hinglish:** Typed form unit test mein valid/invalid individual aur paired values set karo. Group/field error ownership assert karo, phir browser form mein messages aur focus test karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Field aur cross-field test mein invalid combination aur correction dono assert karo.

<!-- DEPTH:HI:END -->
