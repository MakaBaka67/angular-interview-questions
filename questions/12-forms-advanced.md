# 12. Advanced forms, CVA and signal forms

[Return to index](../README.md) · 25 questions

Official reading: [form-validation](https://angular.dev/guide/forms/form-validation) · [ControlValueAccessor](https://angular.dev/api/forms/ControlValueAccessor) · [overview](https://angular.dev/guide/forms/signals/overview) · [releases](https://angular.dev/reference/releases)

<a name="q276"></a>

### 276. Where should a password-confirmation validator live?

**Intermediate**

Attach it to the group containing both controls so it can compare current values and report a mismatch error on the group. Avoid imperatively replacing child validation errors that belong to other rules.

<a name="q277"></a>

### 277. How can server errors be associated with fields?

**Intermediate**

Map documented server error keys to relevant controls and show a separate form-level fallback. Clear stale errors when the pertinent value changes and preserve independent client validation.

<a name="q278"></a>

### 278. How does setValidators affect existing rules?

**Intermediate**

It replaces synchronous validators for that control. To extend existing behavior use addValidators where appropriate, then updateValueAndValidity to recalculate status.

<a name="q279"></a>

### 279. Why is updateValueAndValidity important after dynamic validator changes?

**Intermediate**

Changing the rule set does not automatically guarantee immediate recalculation for every path. Invoke the public method with intentional propagation/emit settings so parent and visible status are refreshed.

<a name="q280"></a>

### 280. What is emitEvent: false used for?

**Intermediate**

It suppresses configured form change/status emissions during a programmatic update. Use it when synchronizing state to avoid feedback loops, and explicitly verify needed downstream derived state still updates.

<a name="q281"></a>

### 281. When would onlySelf: true be useful?

**Intermediate**

It limits propagation of a form update to the targeted control temporarily. If batching work, explicitly reconcile parent status/value afterward; otherwise visible aggregate state may be stale.

<a name="q282"></a>

### 282. What is ControlValueAccessor?

**Intermediate**

It bridges Angular form control APIs with a custom UI widget. The component implements value writes, change/touched registration and disabled handling, so the form can own state without knowing widget internals.

<a name="q283"></a>

### 283. What should writeValue do in a custom value accessor?

**Intermediate**

It updates the widget from the form model without reporting a fresh user-originated change. Calling registered onChange during writeValue can create feedback loops.

<a name="q284"></a>

### 284. When should a custom widget invoke registered onChange?

**Intermediate**

When the user commits a meaningful control value change according to interaction semantics. Do not invoke it on every external model write or before initialization has established a stable contract.

<a name="q285"></a>

### 285. When should a custom widget invoke onTouched?

**Intermediate**

When it has experienced the relevant interaction boundary, commonly blur. Complex multi-element widgets should report touched when focus truly leaves the control, not merely moves inside it.

<a name="q286"></a>

### 286. Why implement setDisabledState on a value accessor?

**Intermediate**

It propagates form-disabled status to every actionable widget control. Prevent focus/click interactions as appropriate, preserve accessible state and avoid treating disabled as backend security.

<a name="q287"></a>

### 287. How is an NG_VALUE_ACCESSOR provider registered?

**Intermediate**

Register the custom widget as a multi-provider for the token. Use a reference pattern compatible with class declaration timing and avoid creating a separate instance that is not the rendered control.

<a name="q288"></a>

### 288. A custom select displays a value but form validation sees null. What would you inspect?

**Scenario**

Check whether the widget registered and called the current change callback, whether its value accessor token points to the same instance, and whether the model value matches the option representation.

<a name="q289"></a>

### 289. A custom checkbox toggles twice after writing an initial value. What might have caused it?

**Scenario**

writeValue may be emitting a change or the host plus child click handlers both toggle. Separate external writes from user events and test click and keyboard paths.

<a name="q290"></a>

### 290. Why debounce an asynchronous availability validator?

**Intermediate**

A short debounce can avoid issuing requests for every character typed. Ensure the validator evaluates the intended committed value and old responses cannot overwrite newer validation states.

<a name="q291"></a>

### 291. An async validator hangs forever in pending. What should you test?

**Scenario**

Verify that the observable or promise yields a validation result and terminates according to the form contract. Mock offline or timeout cases and show an appropriate retry/error message.

<a name="q292"></a>

### 292. What are signal forms in modern Angular?

**Intermediate**

They offer a model-driven form approach based on signals and a field/schema model rather than traditional FormControl composition. Signal Forms are stable starting with Angular 22; use the exact installed version documentation when adopting or migrating them.

<a name="q293"></a>

### 293. How should you evaluate migration from reactive forms to signal forms?

**Advanced**

Start with a contained form, verify current compatibility and feature stability, map value/validation/interaction contracts and rerun tests. Keep existing reactive forms where integrations or migration cost outweigh benefits.

<a name="q294"></a>

### 294. What is a form schema useful for?

**Intermediate**

It centralizes declarative validation and relationships based on the model. In whichever forms approach is used, distinguish client UX validation from server authorization and enforce server business rules independently.

<a name="q295"></a>

### 295. A multi-step registration must keep values from hidden steps. How should state be owned?

**Scenario**

Keep durable form/model state in a parent or feature service and render step-specific views. Decide whether hidden controls validate immediately and ensure navigation preserves expected data and focus behavior.

<a name="q296"></a>

### 296. What strategy supports save-as-draft for incomplete forms?

**Scenario**

Create a separate draft representation and validation policy, including version and expiry. Do not use the final submission's strict validator to reject every draft; server still validates draft safety and permissions.

<a name="q297"></a>

### 297. How can a dynamic questionnaire maintain strict types?

**Advanced**

Use a discriminated schema for question variants, instantiate appropriate typed controls, and map validation and view components by variant. Validate schema received from a remote server before using it.

<a name="q298"></a>

### 298. A file upload field accepts a renamed executable as an image. Where must validation occur?

**Scenario**

Browser accept and MIME metadata are only hints. Validate upload size/content on the server, isolate storage and reject unauthorized files; expose useful client validation without treating it as a security boundary.

<a name="q299"></a>

### 299. A form's error message is not announced by screen readers. What should change?

**Scenario**

Connect relevant input and error text with labels and aria-describedby, mark invalid state when appropriate, and use restrained live announcements. Test actual keyboard focus and screen reader behavior.

<a name="q300"></a>

### 300. How do you prevent losing unsaved edits on accidental navigation?

**Advanced**

Track a meaningful saved-versus-current state and integrate a CanDeactivate confirmation where useful. Include browser-leave considerations and persist safe drafts where appropriate; do not rely on dirty alone for complex editing histories.
