# 12. Advanced forms, CVA and signal forms

[Return to index](../README.md) · 25 questions

Official reading: [form-validation](https://angular.dev/guide/forms/form-validation) · [ControlValueAccessor](https://angular.dev/api/forms/ControlValueAccessor) · [overview](https://angular.dev/guide/forms/signals/overview) · [releases](https://angular.dev/reference/releases)

<!-- VISUAL:START -->

## Visual architecture: Signal Forms & CVA Bridge

```mermaid
flowchart LR
  M["Writable Signal Model"] --> F["Signal Form Field State"]
  F --> UI["Native Input / Custom CVA"]
  UI -->|updates| M
```
<!-- VISUAL:END -->

<a name="q276"></a>

### 276. Where should a password-confirmation validator live?

**Intermediate**

**English:** Attach it to the group containing both controls so it can compare current values and report a mismatch error on the group. Avoid imperatively replacing child validation errors that belong to other rules.

<!-- DEPTH:EN:START -->

**In practice:** Cross-field rules belong on the nearest owning group so both controls are visible without reciprocal subscriptions. Keep the error on the correct group or display it next to the relevant field.

<!-- DEPTH:EN:END -->

**Practical example (exercise excerpt)**

```typescript
import { AbstractControl, ValidationErrors } from '@angular/forms';
export function matchPasswords(
  control: AbstractControl,
): ValidationErrors | null {
  const a = control.get('password')?.value;
  const b = control.get('confirmation')?.value;
  return typeof a === 'string' && a === b ? null : { mismatch: true };
}
```

**Expected behavior:** Register as a group validator; mismatch returns an error object on the group. See [compiled/tested registration form](../examples/forms.ts).

**Hinglish:** Password-confirmation ka validator dono controls ke common FormGroup par rakho. Mismatch group error return karo; child ke unrelated validation errors overwrite mat karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Password match group validator mein rakho; reciprocal field subscriptions ki need nahi.

<!-- DEPTH:HI:END -->

**Example samjho:** Group dono field values compare karta hai.

<a name="q277"></a>

### 277. How can server errors be associated with fields?

**Intermediate**

**English:** Map documented server error keys to relevant controls and show a separate form-level fallback. Clear stale errors when the pertinent value changes and preserve independent client validation.

<!-- DEPTH:EN:START -->

**In practice:** Map backend field errors to matching controls and ensure the next user edit or validation run clears stale errors appropriately. Do not overwrite unrelated synchronous errors blindly.

<!-- DEPTH:EN:END -->

**Hinglish:** Backend validation error keys ko matching controls mein map karo aur unknown issue form-level message mein rakho. Value change par stale server error clear karo, client errors preserve karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Backend error correct field par map karo; next edit par stale error clear aur existing rules preserve karo.

<!-- DEPTH:HI:END -->

<a name="q278"></a>

### 278. How does setValidators affect existing rules?

**Intermediate**

**English:** It replaces synchronous validators for that control. To extend existing behavior use addValidators where appropriate, then updateValueAndValidity to recalculate status.

<!-- DEPTH:EN:START -->

**In practice:** setValidators replaces current validators; addValidators/removeValidators are useful for incremental changes. Recalculate validity after changing the validator list.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
import { FormControl, Validators } from '@angular/forms';
const name = new FormControl('ab');
name.addValidators(Validators.minLength(3));
name.updateValueAndValidity();
console.log(name.hasError('minlength'));
```

**Expected behavior:** Output: true. [Deterministic behavior test](../examples/bilingual-snippets.test.ts).

**Hinglish:** setValidators existing synchronous rules replace karta hai. Naya rule add karna ho to addValidators aur uske baad updateValueAndValidity call karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** setValidators replace, addValidators append; updateValueAndValidity ke baad state correct.

<!-- DEPTH:HI:END -->

**Example samjho:** Naye validator ko recalculate karne ke baad status invalid hai.

<a name="q279"></a>

### 279. Why is updateValueAndValidity important after dynamic validator changes?

**Intermediate**

**English:** Changing the rule set does not automatically guarantee immediate recalculation for every path. Invoke the public method with intentional propagation/emit settings so parent and visible status are refreshed.

<!-- DEPTH:EN:START -->

**In practice:** Changing a validator rule does not by itself guarantee current error/status calculation has been rerun. Explicitly recalculate and decide whether related events should emit.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
control.addValidators(Validators.required);
control.updateValueAndValidity();
```

**Expected behavior:** The new validation rule is evaluated immediately.

**Hinglish:** Validator rules runtime par modify karne ke baad current value ka status immediately recalculate karna pad sakta hai. updateValueAndValidity se propagation/emit options consciously select karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Rule change ke baad updateValueAndValidity invoke karo aur emitEvent behavior decide karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Validator change ke baad validity recalculate karni hoti hai.

<a name="q280"></a>

### 280. What is emitEvent: false used for?

**Intermediate**

**English:** It suppresses configured form change/status emissions during a programmatic update. Use it when synchronizing state to avoid feedback loops, and explicitly verify needed downstream derived state still updates.

<!-- DEPTH:EN:START -->

**In practice:** Suppressing emissions is useful for synchronizing draft values without feedback loops. It does not mean the actual value or validity remains unchanged; document intentional silence.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
control.setValue('Draft', { emitEvent: false });
```

**Expected behavior:** The control value changes without emitting valueChanges/statusChanges for that update.

**Hinglish:** emitEvent:false programmatic update ke configured observables suppress karta hai. Synchronization loop avoid kar sakte ho, lekin dependent state ki required update miss na ho.

<!-- DEPTH:HI:START -->

**Aur samjho:** emitEvent false feedback loop avoid karta hai, internal value still update hoti hai.

<!-- DEPTH:HI:END -->

**Example samjho:** Silent update loop avoid karta hai, value phir bhi change hoti hai.

<a name="q281"></a>

### 281. When would onlySelf: true be useful?

**Intermediate**

**English:** It limits propagation of a form update to the targeted control temporarily. If batching work, explicitly reconcile parent status/value afterward; otherwise visible aggregate state may be stale.

<!-- DEPTH:EN:START -->

**In practice:** onlySelf limits immediate propagation to ancestors for controlled batch updates. Recompute the parent after the batch so its aggregate status is current.

<!-- DEPTH:EN:END -->

**Hinglish:** onlySelf:true current control par update limit karta hai. Batch changes ke baad parent aggregate value/status explicitly reconcile karo, warna old state dikh sakti hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** onlySelf ancestor update temporarily rokta hai; batch end pe parent recalc karo.

<!-- DEPTH:HI:END -->

<a name="q282"></a>

### 282. What is ControlValueAccessor?

**Intermediate**

**English:** It bridges Angular form control APIs with a custom UI widget. The component implements value writes, change/touched registration and disabled handling, so the form can own state without knowing widget internals.

<!-- DEPTH:EN:START -->

**In practice:** A ControlValueAccessor bridges a custom widget and Angular's form protocol. It must represent incoming values, user changes, touched state and disabled behavior without feedback loops.

<!-- DEPTH:EN:END -->

**Hinglish:** ControlValueAccessor custom widget ko Angular form contract se connect karta hai. writeValue, change/touched callbacks aur disabled state se form model real source of truth rehta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** CVA custom input ko form protocol se jodta hai; value/touch/disabled handle kare.

<!-- DEPTH:HI:END -->

<a name="q283"></a>

### 283. What should writeValue do in a custom value accessor?

**Intermediate**

**English:** It updates the widget from the form model without reporting a fresh user-originated change. Calling registered onChange during writeValue can create feedback loops.

<!-- DEPTH:EN:START -->

**In practice:** writeValue receives model-driven updates and should render the value without calling the registered change callback. Calling onChange here can echo writes back to the parent form.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
class ValueAccessorSketch {
  private changed: (value: number) => void = () => {};
  value = 0;
  writeValue(value: number) {
    this.value = value;
  }
  registerOnChange(fn: (value: number) => void) {
    this.changed = fn;
  }
  userSelect(value: number) {
    this.value = value;
    this.changed(value);
  }
}
```

**Expected behavior:** Model write does not invoke the callback; userSelect does. This is an illustrative subset, not a full CVA.

**Hinglish:** writeValue form model se widget ko synchronize karta hai. Usi write par onChange trigger karoge to programmatic value ko user edit samajhkar feedback loop ban sakta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** writeValue model se value render karta hai, onChange callback invoke mat karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Model write aur user event separate rakhe gaye.

<a name="q284"></a>

### 284. When should a custom widget invoke registered onChange?

**Intermediate**

**English:** When the user commits a meaningful control value change according to interaction semantics. Do not invoke it on every external model write or before initialization has established a stable contract.

<!-- DEPTH:EN:START -->

**In practice:** Call the registered onChange when the user makes a real widget value change, not during model-driven writes or unrelated UI changes. Pass the documented type.

<!-- DEPTH:EN:END -->

**Hinglish:** onChange tab invoke karo jab user meaningful value change kare. External model se write ya incomplete initialization par callback mat trigger karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** User value change par onChange invoke karo, writeValue/initialization par nahi.

<!-- DEPTH:HI:END -->

<a name="q285"></a>

### 285. When should a custom widget invoke onTouched?

**Intermediate**

**English:** When it has experienced the relevant interaction boundary, commonly blur. Complex multi-element widgets should report touched when focus truly leaves the control, not merely moves inside it.

<!-- DEPTH:EN:START -->

**In practice:** onTouched should reflect the widget's interaction boundary such as blur. Avoid marking touched merely because the parent sets a value programmatically.

<!-- DEPTH:EN:END -->

**Hinglish:** onTouched relevant interaction boundary par report karo, jaise blur. Multi-element widget mein andar focus switch hona whole field se bahar jaane ke barabar nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Touch user interaction/blur par mark karo, programmatic write se nahi.

<!-- DEPTH:HI:END -->

<a name="q286"></a>

### 286. Why implement setDisabledState on a value accessor?

**Intermediate**

**English:** It propagates form-disabled status to every actionable widget control. Prevent focus/click interactions as appropriate, preserve accessible state and avoid treating disabled as backend security.

<!-- DEPTH:EN:START -->

**In practice:** A disabled accessor should prevent user-originated changes and communicate disabled state accessibly. Keep its visual and actual interaction states synchronized.

<!-- DEPTH:EN:END -->

**Hinglish:** setDisabledState se custom widget ki sab actionable controls state match karti hai. Keyboard/pointer activation appropriately block aur accessible disabled state expose karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Disabled CVA input interaction block kare, visual/ARIA state bhi match ho.

<!-- DEPTH:HI:END -->

<a name="q287"></a>

### 287. How is an NG_VALUE_ACCESSOR provider registered?

**Intermediate**

**English:** Register the custom widget as a multi-provider for the token. Use a reference pattern compatible with class declaration timing and avoid creating a separate instance that is not the rendered control.

<!-- DEPTH:EN:START -->

**In practice:** Register the current component instance under NG_VALUE_ACCESSOR as a multi provider rather than constructing a second instance. Angular forms then invoke its CVA callbacks.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
// In custom CVA component metadata
providers: [
  {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => RatingComponent),
    multi: true,
  },
];
```

**Expected behavior:** The form discovers the existing component's value accessor.

**Hinglish:** NG_VALUE_ACCESSOR token par custom widget ko multi-provider register karo. useExisting jaisa identity-preserving provider rakho, rendered widget se alag instance create mat karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** NG_VALUE_ACCESSOR multi provider mein useExisting same component reference deta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** CVA ko multi token ke through form se connect karte hain.

<a name="q288"></a>

### 288. A custom select displays a value but form validation sees null. What would you inspect?

**Scenario**

**English:** Check whether the widget registered and called the current change callback, whether its value accessor token points to the same instance, and whether the model value matches the option representation.

<!-- DEPTH:EN:START -->

**In practice:** Verify the widget registers its accessor, the form passes a valid control name, and user interactions call onChange with the intended type. Visual value alone is not proof of model sync.

<!-- DEPTH:EN:END -->

**Hinglish:** Custom select ka displayed value model mein null hai to registered change callback aur provider instance check karo. Option/value representation bhi form model se match honi chahiye.

<!-- DEPTH:HI:START -->

**Aur samjho:** Visible select value sahi ho phir bhi form null ho sakta hai; CVA callback aur registration check karo.

<!-- DEPTH:HI:END -->

<a name="q289"></a>

### 289. A custom checkbox toggles twice after writing an initial value. What might have caused it?

**Scenario**

**English:** writeValue may be emitting a change or the host plus child click handlers both toggle. Separate external writes from user events and test click and keyboard paths.

<!-- DEPTH:EN:START -->

**In practice:** A custom checkbox can echo model updates if writeValue invokes onChange while also handling user events. Separate rendering from outbound changes.

<!-- DEPTH:EN:END -->

**Hinglish:** Initial write pe checkbox double-toggle ho raha hai to writeValue mein onChange ya duplicate host/child click handlers dekho. Model writes aur user events separate karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** writeValue mein onChange call se double toggle ho sakti hai; model/user paths separate rakho.

<!-- DEPTH:HI:END -->

<a name="q290"></a>

### 290. Why debounce an asynchronous availability validator?

**Intermediate**

**English:** A short debounce can avoid issuing requests for every character typed. Ensure the validator evaluates the intended committed value and old responses cannot overwrite newer validation states.

<!-- DEPTH:EN:START -->

**In practice:** Debouncing avoids sending availability checks for every keystroke; cancel or supersede stale responses. The backend still validates uniqueness at submission time.

<!-- DEPTH:EN:END -->

**Hinglish:** Availability check ko short debounce karne se har typing character par network request nahi hogi. Intended current value validate karo aur stale responses discard karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Async validation debounce se API calls kam; final backend uniqueness check zaroori.

<!-- DEPTH:HI:END -->

<a name="q291"></a>

### 291. An async validator hangs forever in pending. What should you test?

**Scenario**

**English:** Verify that the observable or promise yields a validation result and terminates according to the form contract. Mock offline or timeout cases and show an appropriate retry/error message.

<!-- DEPTH:EN:START -->

**In practice:** Check that every validation path resolves and completes, including network errors and cancellation. An Observable that never emits a result can leave pending state indefinitely.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
// Async validator excerpt
return api.checkName(control.value).pipe(
  take(1),
  map((taken) => (taken ? { taken: true } : null)),
);
```

**Expected behavior:** A response yields one validation result and completes; also handle network errors.

**Hinglish:** Pending forever ho to async validator actual validation result emit/resolve aur complete kar raha hai ya nahi test karo. Offline/timeout behavior bhi meaningful message de.

<!-- DEPTH:HI:START -->

**Aur samjho:** Async validator final result nahi emit kare to pending stuck; error/cancel paths test karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Async validator se final result aur completion dono chahiye.

<a name="q292"></a>

### 292. What are signal forms in modern Angular?

**Intermediate**

**English:** They offer a model-driven form approach based on signals and a field/schema model rather than traditional FormControl composition. Signal Forms are stable starting with Angular 22; use the exact installed version documentation when adopting or migrating them.

<!-- DEPTH:EN:START -->

**In practice:** Signal forms center data around writable signals and a typed field tree/schema. Consider integration compatibility and documented stable APIs before switching a mature reactive form.

<!-- DEPTH:EN:END -->

**Hinglish:** Signal Forms Angular 22 se stable model-driven approach hai, writable signal aur field/schema se form state model karti hai. Traditional FormControl tree se API alag hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Signal forms writable model + schema use karti hain; migrate se pehle existing integration check.

<!-- DEPTH:HI:END -->

<a name="q293"></a>

### 293. How should you evaluate migration from reactive forms to signal forms?

**Advanced**

**English:** Start with a contained form, verify current compatibility and feature stability, map value/validation/interaction contracts and rerun tests. Keep existing reactive forms where integrations or migration cost outweigh benefits.

<!-- DEPTH:EN:START -->

**In practice:** Migrate one representative feature including custom controls, async validators and submission handling. Compare actual complexity and existing test coverage before adopting it widely.

<!-- DEPTH:EN:END -->

**Hinglish:** Reactive Forms se Signal Forms migration ek contained form se start karo. Validation/interaction contracts map karo aur existing integration tests rerun karo; sab forms migrate karna mandatory nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Pehle representative form migrate karke custom controls/async validators test karo, phir wider adoption.

<!-- DEPTH:HI:END -->

<a name="q294"></a>

### 294. What is a form schema useful for?

**Intermediate**

**English:** It centralizes declarative validation and relationships based on the model. In whichever forms approach is used, distinguish client UX validation from server authorization and enforce server business rules independently.

<!-- DEPTH:EN:START -->

**In practice:** A schema centralizes validation and field rules, reducing repetitive per-template checks. Make user-facing error messages and conditional rules explicit instead of relying on hidden coupling.

<!-- DEPTH:EN:END -->

**Hinglish:** Schema model-based validation aur field relationships ek jagah define karta hai. Client validation UX improve karti hai, server business rule aur authorization ka replacement nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Schema validation rules centralize karta hai; conditional rule aur error messages explicit rakho.

<!-- DEPTH:HI:END -->

<a name="q295"></a>

### 295. A multi-step registration must keep values from hidden steps. How should state be owned?

**Scenario**

**English:** Keep durable form/model state in a parent or feature service and render step-specific views. Decide whether hidden controls validate immediately and ensure navigation preserves expected data and focus behavior.

<!-- DEPTH:EN:START -->

**In practice:** Keep the full registration model above individual step views so removing a step's component does not erase its data. Validate step boundaries and the complete submission separately.

<!-- DEPTH:EN:END -->

**Hinglish:** Multi-step registration mein durable state parent/feature service mein rakho. Hidden steps ki validation policy define karo; navigation par field values aur focus preserve hone chahiye.

<!-- DEPTH:HI:START -->

**Aur samjho:** Multi-step form state parent/model mein rakho; hidden step destroy ho to values preserve hon.

<!-- DEPTH:HI:END -->

<a name="q296"></a>

### 296. What strategy supports save-as-draft for incomplete forms?

**Scenario**

**English:** Create a separate draft representation and validation policy, including version and expiry. Do not use the final submission's strict validator to reject every draft; server still validates draft safety and permissions.

<!-- DEPTH:EN:START -->

**In practice:** Save drafts with versioned schema and explicit consent, excluding secrets and sensitive fields that should not be stored locally. Restore and validate before continuing.

<!-- DEPTH:EN:END -->

**Hinglish:** Draft incomplete record ho sakta hai, isliye final-submit validator same tarah apply mat karo. Version/expiry aur server-side safe draft permission policy separate banao.

<!-- DEPTH:HI:START -->

**Aur samjho:** Draft versioned data save karo, secrets/personal sensitive fields local na rakho; restore par validate karo.

<!-- DEPTH:HI:END -->

<a name="q297"></a>

### 297. How can a dynamic questionnaire maintain strict types?

**Advanced**

**English:** Use a discriminated schema for question variants, instantiate appropriate typed controls, and map validation and view components by variant. Validate schema received from a remote server before using it.

<!-- DEPTH:EN:START -->

**In practice:** Model known question kinds as tagged unions and validate dynamic field metadata from the server. Avoid treating the entire questionnaire as any, which defeats form safety.

<!-- DEPTH:EN:END -->

**Hinglish:** Dynamic questionnaire mein discriminated question schema se typed control aur widget select karo. Remote schema ko runtime validate karo, unchecked data se arbitrary UI behavior mat banao.

<!-- DEPTH:HI:START -->

**Aur samjho:** Dynamic questionnaire mein question type discriminated union aur metadata validation use karo.

<!-- DEPTH:HI:END -->

<a name="q298"></a>

### 298. A file upload field accepts a renamed executable as an image. Where must validation occur?

**Scenario**

**English:** Browser accept and MIME metadata are only hints. Validate upload size/content on the server, isolate storage and reject unauthorized files; expose useful client validation without treating it as a security boundary.

<!-- DEPTH:EN:START -->

**In practice:** Browser MIME and extension checks are convenience only. Server-side upload policy must inspect allowed content types, size and safe storage, with appropriate scanning.

<!-- DEPTH:EN:END -->

**Hinglish:** File picker accept aur MIME metadata security guarantee nahi. Server par actual content/size validate, storage isolate aur unauthorized upload reject karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Client file extension forge ho sakti hai; server content/size/security validation karna padega.

<!-- DEPTH:HI:END -->

<a name="q299"></a>

### 299. A form's error message is not announced by screen readers. What should change?

**Scenario**

**English:** Connect relevant input and error text with labels and aria-describedby, mark invalid state when appropriate, and use restrained live announcements. Test actual keyboard focus and screen reader behavior.

<!-- DEPTH:EN:START -->

**In practice:** Connect error text using aria-describedby and aria-invalid, and announce urgent validation changes appropriately. Keep focus on a meaningful field when submission fails.

<!-- DEPTH:EN:END -->

**Hinglish:** Screen reader validation announce nahi kar raha ho to label, aria-describedby, relevant aria-invalid aur concise live announcement configure karo. Keyboard focus bhi test karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Error message input se aria-describedby connect karo; failed submit par meaningful focus aur announcement.

<!-- DEPTH:HI:END -->

<a name="q300"></a>

### 300. How do you prevent losing unsaved edits on accidental navigation?

**Advanced**

**English:** Track a meaningful saved-versus-current state and integrate a CanDeactivate confirmation where useful. Include browser-leave considerations and persist safe drafts where appropriate; do not rely on dirty alone for complex editing histories.

<!-- DEPTH:EN:START -->

**In practice:** A CanDeactivate guard can ask before losing dirty form edits. Also consider browser refresh/closing and draft recovery, because router guards do not intercept every way users leave.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const canLeave: CanDeactivateFn<Editor> = (editor) =>
  !editor.form.dirty || editor.confirmDiscard();
```

**Expected behavior:** Navigation is allowed when the form is clean or the user confirms discarding.

**Hinglish:** Saved/current state comparison se unsaved edits identify karo aur CanDeactivate confirmation use kar sakte ho. Browser leave aur safe draft restore consider karo, dirty flag alone enough nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Router CanDeactivate navigation guard deta hai; reload/tab close ke liye draft/appropriate warning alag.

<!-- DEPTH:HI:END -->

**Example samjho:** Unsaved edits par user confirmation ke bina navigation rok sakte ho.
