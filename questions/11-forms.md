# 11. Reactive and template-driven forms

[Return to index](../README.md) · 25 questions

Official reading: [forms](https://angular.dev/guide/forms) · [reactive-forms](https://angular.dev/guide/forms/reactive-forms) · [typed-forms](https://angular.dev/guide/forms/typed-forms) · [template-driven-forms](https://angular.dev/guide/forms/template-driven-forms)

<a name="q251"></a>

### 251. What is a reactive form?

**Beginner**

**English:** It models inputs and validation as explicit control objects in component/service code. The model provides state and change streams independently of template structure, supporting predictable testing.

**Practical example (illustrative excerpt)**

```typescript
const form = new FormGroup({ name: new FormControl('', { nonNullable: true }) });
form.controls.name.setValue('Asha');
```

**Expected behavior:** form.value contains the entered name.

**Hinglish:** Reactive form mein controls ke explicit objects class/code mein define karte hain. Value, status aur validation template se independent access kar sakte ho, testing predictable hoti hai.

**Example samjho:** Reactive form model TypeScript mein explicit define hota hai.

<a name="q252"></a>

### 252. What is a template-driven form?

**Beginner**

**English:** It builds form control behavior through template directives and two-way binding. It suits simple forms where little custom orchestration is needed; import FormsModule in the consuming scope.

**Practical example (illustrative excerpt)**

```html
<form #f="ngForm" (ngSubmit)="save(f.value)">
  <input name="email" [(ngModel)]="email" required />
</form>
```

**Expected behavior:** With FormsModule, the template creates and validates a named control.

**Hinglish:** Template-driven form template directives aur ngModel se control behavior define karti hai. Simple form ke liye convenient, consuming scope mein FormsModule import karna hoga.

**Example samjho:** Template-driven form mein directive controls register karti hai.

<a name="q253"></a>

### 253. What is FormControl?

**Beginner**

**English:** It represents an individual input value and related validation/status state. It provides changes, reset and update operations without requiring an actual DOM element in a unit test.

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

**Example samjho:** FormControl ek input ki state own karta hai.

<a name="q254"></a>

### 254. What is FormGroup?

**Beginner**

**English:** It aggregates named child controls into an object-shaped form and calculates their overall status. Group validators can express rules involving multiple fields.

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

**Example samjho:** FormGroup related fields ka object banata hai.

<a name="q255"></a>

### 255. What is FormArray?

**Beginner**

**English:** It represents an ordered dynamic collection of controls or groups, such as editable line items. Insert/remove through its supported methods rather than mutating the internal controls array.

**Practical example (illustrative excerpt)**

```typescript
const phones = new FormArray([new FormControl('123')]);
phones.push(new FormControl('456'));
```

**Expected behavior:** The array now contains two controls.

**Hinglish:** FormArray ordered dynamic list of controls/groups rakhta hai jaise order items. Direct controls array mutate mat karo, supported push/insert/remove methods use karo.

**Example samjho:** FormArray variable-length control list manage karta hai.

<a name="q256"></a>

### 256. What is FormRecord useful for?

**Intermediate**

**English:** It supports dynamically named controls of a consistent control type. It is appropriate when keys are unknown at compile time and fields share a type; FormGroup fits a fixed typed structure.

**Practical example (illustrative excerpt)**

```typescript
const flags = new FormRecord<FormControl<boolean>>({});
flags.addControl('email', new FormControl(true, { nonNullable: true }));
```

**Expected behavior:** A runtime key maps to a consistently typed boolean control.

**Hinglish:** FormRecord dynamic keys ke saath same control type sambhalta hai. Fixed known fields ke liye typed FormGroup better fit hai.

**Example samjho:** Dynamic keys ke same control type ke liye FormRecord useful hai.

<a name="q257"></a>

### 257. What is FormBuilder?

**Intermediate**

**English:** It provides shorthand methods for creating control structures. NonNullableFormBuilder is useful for intentional non-null control values, though disabled group fields can still be omitted from group values.

**Practical example (illustrative excerpt)**

```typescript
// Injected FormBuilder as fb
const form = this.fb.nonNullable.group({ name: '', age: 18 });
```

**Expected behavior:** The builder creates non-nullable typed controls.

**Hinglish:** FormBuilder control tree banane ka shorthand deta hai. NonNullableFormBuilder initial value restore karne mein help karta hai; disabled group fields phir bhi value se omit ho sakte hain.

**Example samjho:** FormBuilder concise group creation karta hai.

<a name="q258"></a>

### 258. How does typed reactive form inference handle null?

**Intermediate**

**English:** A normal control may reset to null, so its inferred type often includes null. Configure nonNullable when reset should restore the initial value and make that behavior explicit.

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

**Example samjho:** nonNullable reset original value restore karta hai.

<a name="q259"></a>

### 259. How do setValue and patchValue differ?

**Intermediate**

**English:** setValue expects an exact compatible structure; patchValue accepts partial compatible updates for groups/arrays. Use exact updates when loading complete documents and partial updates deliberately for independent fields.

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

**Example samjho:** Partial update mein other control preserve hota hai.

<a name="q260"></a>

### 260. How do pristine and dirty describe input state?

**Intermediate**

**English:** Pristine indicates the control has not been changed through the UI by normal interaction; dirty indicates a change. Programmatic value changes do not automatically imply the user edited a field.

**Hinglish:** Pristine ka matlab normal UI interaction se value edit nahi hui. User edit par dirty hota hai; programmatic setValue automatically dirty mark nahi karta.

<a name="q261"></a>

### 261. What does touched mean?

**Intermediate**

**English:** It commonly tracks whether the input has experienced blur/focus-leaving interaction. It is useful for showing errors after the user has visited a field; programmatic methods can mark it explicitly.

**Hinglish:** Touched usually input blur hone ko represent karta hai. User field visit kar chuka ho to validation message dikhana useful hai; manually mark bhi kar sakte ho.

<a name="q262"></a>

### 262. What is the difference between invalid and pending?

**Intermediate**

**English:** Invalid means validation produced errors, while pending indicates asynchronous validation is unresolved. Do not submit merely because invalid is false if a pending state also needs blocking.

**Hinglish:** Invalid validation error batata hai, pending asynchronous validation abhi unresolved hai. pending mein invalid false ho sakta hai, submit se pehle dono state check karo.

<a name="q263"></a>

### 263. How can updateOn affect validation?

**Intermediate**

**English:** The control can update according to change, blur or submit behavior. Choose based on UX and request cost, particularly for server-side validation; confirm when displayed errors become visible.

**Practical example (illustrative excerpt)**

```typescript
const email = new FormControl('', {
  updateOn: 'blur',
  validators: Validators.email,
});
```

**Expected behavior:** View-originated updates and validation wait for blur.

**Hinglish:** updateOn determine karta hai field kab change/blur/submit ke according update hogi. Remote validator ka request cost aur visible errors ki timing dono consider karo.

**Example samjho:** Input edit ke baad blur par validation update hoti hai.

<a name="q264"></a>

### 264. How does valueChanges differ from statusChanges?

**Intermediate**

**English:** valueChanges publishes control values after user or programmatic updates; enabling/disabling may also emit unless emitEvent is false. statusChanges reports status recalculation, not necessarily distinct statuses. Subscribe to the parent when reading aggregate values; manage the subscription lifetime.

**Practical example (illustrative excerpt)**

```typescript
name.valueChanges.subscribe((v) => console.log(v));
name.statusChanges.subscribe((s) => console.log(s));
```

**Expected behavior:** Listeners observe value and validity status updates separately.

**Hinglish:** valueChanges UI/programmatic updates aur enable/disable par emit ho sakta hai; statusChanges status recalculation par. Aggregate form value chahiye to parent subscription better hai.

**Example samjho:** Value aur status ki streams alag hain.

<a name="q265"></a>

### 265. What is getRawValue useful for?

**Intermediate**

**English:** It returns values including disabled child controls for relevant aggregate controls. Ordinary enabled-group value aggregation omits disabled children; do not implicitly treat omitted properties as null.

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

**Example samjho:** Disabled field hidden security boundary nahi.

<a name="q266"></a>

### 266. What happens when a control is disabled?

**Intermediate**

**English:** It is excluded from enabled parent value and validation calculations, and reports a disabled status. A disabled UI control is not an authorization mechanism; the server must independently validate.

**Hinglish:** Disabled field enabled parent ke value aur validation aggregate mein include nahi hoti. UI disable karne se backend authorization rule implement nahi ho jata.

<a name="q267"></a>

### 267. Why should form submissions use ngSubmit?

**Intermediate**

**English:** It observes the form submission interaction, including appropriate keyboard behavior, and integrates with Angular form handling. Avoid binding only a button click when Enter key submission should work too.

**Hinglish:** ngSubmit form submission interaction capture karta hai aur keyboard Enter ko proper handling mein include karta hai. Sirf button click par logic depend karoge to accessibility miss ho sakti hai.

<a name="q268"></a>

### 268. How is a synchronous validator shaped?

**Intermediate**

**English:** It examines a control and returns null for success or a ValidationErrors object with named keys describing problems. Keep it pure and avoid altering unrelated control values.

**Practical example (illustrative excerpt)**

```typescript
const positive: ValidatorFn = (control) =>
  control.value > 0 ? null : { positive: true };
```

**Expected behavior:** A valid number returns null; invalid input returns an error map.

**Hinglish:** Synchronous validator control inspect karke valid ho to null, invalid ho to ValidationErrors object return karta hai. Side effects se unrelated field ki value mat badlo.

**Example samjho:** Validator null success, object failure deta hai.

<a name="q269"></a>

### 269. What is an async validator?

**Intermediate**

**English:** It performs asynchronous validation and returns a suitable observable or promise of errors/null. Ensure it eventually resolves/completes appropriately and handles request errors intentionally.

**Hinglish:** Async validator Observable/Promise ke through errors ya null provide karta hai. Work complete/resolve hona chahiye; network failure ka intentional behavior define karo.

<a name="q270"></a>

### 270. How do built-in required and requiredTrue validators differ?

**Intermediate**

**English:** required checks that a value is present according to its semantics. requiredTrue specifically expects a boolean true, useful for a required agreement checkbox.

**Practical example (illustrative excerpt)**

```typescript
const accepted = new FormControl(false, Validators.requiredTrue);
console.assert(accepted.invalid);
```

**Expected behavior:** False is invalid for the requiredTrue checkbox validator.

**Hinglish:** required field mein present value check karta hai. requiredTrue exactly boolean true expect karta hai, jaise mandatory agreement checkbox.

**Example samjho:** Consent checkbox ko true hona padega.

<a name="q271"></a>

### 271. How do you compose field-level validators?

**Intermediate**

**English:** Supply an array of validators or a composition function; errors are collected by key. Keep keys distinct where needed to present specific messages rather than relying on error order.

**Practical example (illustrative excerpt)**

```typescript
const password = new FormControl('', [
  Validators.required,
  Validators.minLength(8),
]);
```

**Expected behavior:** Both required and minimum length constraints apply.

**Hinglish:** Field validators array ya composition se combine karo. Error object keys distinct rakho, taaki message correct rule ke against display ho.

**Example samjho:** Array mein validators combine hote hain.

<a name="q272"></a>

### 272. A reset button clears fields to null instead of initial values. How do you address it?

**Scenario**

**English:** Configure nonNullable controls when appropriate or pass explicit reset values. Reset is a deliberate state operation; define whether it restores a loaded record or a new-form default.

**Hinglish:** Reset field null kar raha hai to nonNullable option ya explicit reset value use karo. Decide karo initial blank form restore karna hai ya previously loaded record.

<a name="q273"></a>

### 273. A saved object misses a disabled field. How would you handle it?

**Scenario**

**English:** Determine whether the field should be persisted; if so use getRawValue or reconstruct the field from an authoritative model. Never rely on disabled controls to prevent malicious requests.

**Hinglish:** Saved payload mein disabled field missing hai to pehle check karo woh persist honi chahiye. getRawValue ya authoritative server/domain model se add karo; access control server par rakho.

<a name="q274"></a>

### 274. Why might changing FormArray controls by direct push not update the form correctly?

**Scenario**

**English:** The parent does not receive the expected registration and change lifecycle notifications. Use FormArray.push/insert/removeAt and test value/status propagation for dynamic rows.

**Practical example (illustrative excerpt)**

```typescript
// Prefer the public API
items.push(new FormControl('New'));
items.removeAt(0);
```

**Expected behavior:** FormArray APIs keep the control tree synchronized.

**Hinglish:** FormArray.controls ko directly push karne par parent registration aur change propagation miss ho sakti hai. push/insert/removeAt use karke aggregate value/status test karo.

**Example samjho:** controls array direct mutate mat karo; public methods use karo.

<a name="q275"></a>

### 275. How would you test a form with a cross-field and field-level validator?

**Advanced**

**English:** Create a typed form directly, vary individual and paired inputs, and assert errors at the owning control/group. Then use a view-level test to ensure meaningful messages, focus and submission behavior.

**Hinglish:** Typed form unit test mein valid/invalid individual aur paired values set karo. Group/field error ownership assert karo, phir browser form mein messages aur focus test karo.
