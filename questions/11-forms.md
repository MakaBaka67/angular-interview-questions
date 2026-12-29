# 11. Reactive and template-driven forms

[Return to index](../README.md) · 25 questions

Official reading: [forms](https://angular.dev/guide/forms) · [reactive-forms](https://angular.dev/guide/forms/reactive-forms) · [typed-forms](https://angular.dev/guide/forms/typed-forms) · [template-driven-forms](https://angular.dev/guide/forms/template-driven-forms)

<a name="q251"></a>

### 251. What is a reactive form?

**Beginner**

It models inputs and validation as explicit control objects in component/service code. The model provides state and change streams independently of template structure, supporting predictable testing.

<a name="q252"></a>

### 252. What is a template-driven form?

**Beginner**

It builds form control behavior through template directives and two-way binding. It suits simple forms where little custom orchestration is needed; import FormsModule in the consuming scope.

<a name="q253"></a>

### 253. What is FormControl?

**Beginner**

It represents an individual input value and related validation/status state. It provides changes, reset and update operations without requiring an actual DOM element in a unit test.

<a name="q254"></a>

### 254. What is FormGroup?

**Beginner**

It aggregates named child controls into an object-shaped form and calculates their overall status. Group validators can express rules involving multiple fields.

<a name="q255"></a>

### 255. What is FormArray?

**Beginner**

It represents an ordered dynamic collection of controls or groups, such as editable line items. Insert/remove through its supported methods rather than mutating the internal controls array.

<a name="q256"></a>

### 256. What is FormRecord useful for?

**Intermediate**

It supports dynamically named controls of a consistent control type. It is appropriate when keys are unknown at compile time and fields share a type; FormGroup fits a fixed typed structure.

<a name="q257"></a>

### 257. What is FormBuilder?

**Intermediate**

It provides shorthand methods for creating control structures. NonNullableFormBuilder is useful for intentional non-null control values, though disabled group fields can still be omitted from group values.

<a name="q258"></a>

### 258. How does typed reactive form inference handle null?

**Intermediate**

A normal control may reset to null, so its inferred type often includes null. Configure nonNullable when reset should restore the initial value and make that behavior explicit.

<a name="q259"></a>

### 259. How do setValue and patchValue differ?

**Intermediate**

setValue expects an exact compatible structure; patchValue accepts partial compatible updates for groups/arrays. Use exact updates when loading complete documents and partial updates deliberately for independent fields.

<a name="q260"></a>

### 260. How do pristine and dirty describe input state?

**Intermediate**

Pristine indicates the control has not been changed through the UI by normal interaction; dirty indicates a change. Programmatic value changes do not automatically imply the user edited a field.

<a name="q261"></a>

### 261. What does touched mean?

**Intermediate**

It commonly tracks whether the input has experienced blur/focus-leaving interaction. It is useful for showing errors after the user has visited a field; programmatic methods can mark it explicitly.

<a name="q262"></a>

### 262. What is the difference between invalid and pending?

**Intermediate**

Invalid means validation produced errors, while pending indicates asynchronous validation is unresolved. Do not submit merely because invalid is false if a pending state also needs blocking.

<a name="q263"></a>

### 263. How can updateOn affect validation?

**Intermediate**

The control can update according to change, blur or submit behavior. Choose based on UX and request cost, particularly for server-side validation; confirm when displayed errors become visible.

<a name="q264"></a>

### 264. How does valueChanges differ from statusChanges?

**Intermediate**

valueChanges publishes control values after user or programmatic updates; enabling/disabling may also emit unless emitEvent is false. statusChanges reports status recalculation, not necessarily distinct statuses. Subscribe to the parent when reading aggregate values; manage the subscription lifetime.

<a name="q265"></a>

### 265. What is getRawValue useful for?

**Intermediate**

It returns values including disabled child controls for relevant aggregate controls. Ordinary enabled-group value aggregation omits disabled children; do not implicitly treat omitted properties as null.

<a name="q266"></a>

### 266. What happens when a control is disabled?

**Intermediate**

It is excluded from enabled parent value and validation calculations, and reports a disabled status. A disabled UI control is not an authorization mechanism; the server must independently validate.

<a name="q267"></a>

### 267. Why should form submissions use ngSubmit?

**Intermediate**

It observes the form submission interaction, including appropriate keyboard behavior, and integrates with Angular form handling. Avoid binding only a button click when Enter key submission should work too.

<a name="q268"></a>

### 268. How is a synchronous validator shaped?

**Intermediate**

It examines a control and returns null for success or a ValidationErrors object with named keys describing problems. Keep it pure and avoid altering unrelated control values.

<a name="q269"></a>

### 269. What is an async validator?

**Intermediate**

It performs asynchronous validation and returns a suitable observable or promise of errors/null. Ensure it eventually resolves/completes appropriately and handles request errors intentionally.

<a name="q270"></a>

### 270. How do built-in required and requiredTrue validators differ?

**Intermediate**

required checks that a value is present according to its semantics. requiredTrue specifically expects a boolean true, useful for a required agreement checkbox.

<a name="q271"></a>

### 271. How do you compose field-level validators?

**Intermediate**

Supply an array of validators or a composition function; errors are collected by key. Keep keys distinct where needed to present specific messages rather than relying on error order.

<a name="q272"></a>

### 272. A reset button clears fields to null instead of initial values. How do you address it?

**Scenario**

Configure nonNullable controls when appropriate or pass explicit reset values. Reset is a deliberate state operation; define whether it restores a loaded record or a new-form default.

<a name="q273"></a>

### 273. A saved object misses a disabled field. How would you handle it?

**Scenario**

Determine whether the field should be persisted; if so use getRawValue or reconstruct the field from an authoritative model. Never rely on disabled controls to prevent malicious requests.

<a name="q274"></a>

### 274. Why might changing FormArray controls by direct push not update the form correctly?

**Scenario**

The parent does not receive the expected registration and change lifecycle notifications. Use FormArray.push/insert/removeAt and test value/status propagation for dynamic rows.

<a name="q275"></a>

### 275. How would you test a form with a cross-field and field-level validator?

**Advanced**

Create a typed form directly, vary individual and paired inputs, and assert errors at the owning control/group. Then use a view-level test to ensure meaningful messages, focus and submission behavior.
