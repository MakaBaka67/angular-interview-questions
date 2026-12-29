# 06. Signals and reactive graph

[Return to index](../README.md) · 25 questions

Official reading: [signals](https://angular.dev/guide/signals) · [effect](https://angular.dev/guide/signals/effect) · [linked-signal](https://angular.dev/guide/signals/linked-signal) · [resource](https://angular.dev/guide/signals/resource)

<a name="q126"></a>

### 126. What is an Angular signal?

**Beginner**

**English:** It is a reactive container with a read function that can track consumers. When its value is changed through supported APIs affected consumers can be notified, allowing Angular to schedule targeted rendering work.

**Practical example (conceptual diagram)**

```text
writable signal → computed total → template consumer
                     ↑ changes are tracked
```

**Expected behavior:** Updating a tracked signal invalidates its dependent computation.

**Hinglish:** Signal reactive value container hai: read karne wale consumers track ho sakte hain. set/update se value badalne par affected consumers ko notification milti hai.

**Example samjho:** Signal update par dependent computed invalidate hota hai.

<a name="q127"></a>

### 127. How do you create and read a writable signal?

**Beginner**

**English:** Use signal(initialValue), read via count(), replace with count.set(newValue), or derive a replacement with count.update(old => old + 1). Calling the signal is a read, not an assignment.

**Practical example (exercise excerpt)**

```typescript
import { signal, computed } from '@angular/core';
const count = signal(2);
const doubled = computed(() => count() * 2);
console.log(doubled());
count.update((n) => n + 1);
console.log(doubled());
```

**Expected behavior:** Output: 4 then 6. See [actual signal tests](../examples/models.test.ts). [Deterministic behavior test](../examples/bilingual-snippets.test.ts).

**Hinglish:** signal(0) se counter banao, count() se padho, count.set(5) se replace karo ya count.update(n=>n+1) se purani value ke basis par update karo.

**Example samjho:** Source signal change par derived result automatic recalculate hota hai.

<a name="q128"></a>

### 128. What is a computed signal?

**Beginner**

**English:** It derives a value from tracked dependencies; Angular evaluates and caches it lazily and invalidates it when dependencies change. It is read-only, so do not set it directly.

**Practical example (illustrative excerpt)**

```typescript
const price = signal(99);
const quantity = signal(2);
const total = computed(() => price() * quantity());
quantity.set(3); // total() === 297
```

**Expected behavior:** The computed total is recalculated when read after the change.

**Hinglish:** computed signal tracked inputs se derived result banata hai. Lazily calculate aur cache hota hai, dependency badle tab invalidate hota hai; isko direct set nahi kar sakte.

**Example samjho:** Derived total manually store karne ki zarurat nahi.

<a name="q129"></a>

### 129. What is dynamic dependency tracking?

**Intermediate**

**English:** A computed or effect tracks only signals read during the most recent execution. If a condition prevents reading a signal, changes to that signal need not invalidate the derived result until the branch is active.

**Practical example (illustrative excerpt)**

```typescript
const show = signal(false),
  name = signal('Mohit');
const label = computed(() => (show() ? name() : 'Hidden'));
label(); // name is not tracked yet
```

**Expected behavior:** When show becomes true, name becomes a tracked dependency.

**Hinglish:** Computed/effect sirf latest execution mein actually read hue signals ko track karta hai. Inactive conditional branch ka signal change hone par unnecessary reevaluation nahi hoti.

**Example samjho:** Conditional read se dependencies runtime par change hoti hain.

<a name="q130"></a>

### 130. Why is a computed preferable to effect for derived state?

**Intermediate**

**English:** A computed declaratively represents the relationship and is cached until tracked dependencies change. Copying values via effect creates another source of truth and can introduce timing bugs or cycles.

**Hinglish:** Derived value ke liye computed direct relationship express karta hai. Effect se copy banane par do sources of truth aur possible timing/cycle bugs aa sakte hain.

<a name="q131"></a>

### 131. What is the normal default equality comparison for signal values?

**Intermediate**

**English:** Signals use referential equality through Object.is by default. Producing a new object or list when contents change is the common safe update pattern.

**Practical example (illustrative excerpt)**

```typescript
const state = signal({ count: 0 });
const original = state();
state.set(original);
```

**Expected behavior:** Object.is compares the same object reference as equal.

**Hinglish:** Signal default mein Object.is comparison use karta hai. Array/object ke contents badle hon to nayi reference se update karna aam taur par safe choice hai.

**Example samjho:** Same reference dobara set karne se signal invalidation nahi hota.

<a name="q132"></a>

### 132. When might a custom signal equality function be useful?

**Intermediate**

**English:** A value-equivalence comparison can suppress updates when separately created values are meaningfully equal. It adds comparison cost, can hide changes if incorrect, and should be used only when measurable benefit justifies it.

**Hinglish:** Custom equality logically equal objects ke notifications suppress kar sakti hai. Comparison cost aur missed updates ka risk hai; measurable benefit ho tabhi use karo.

<a name="q133"></a>

### 133. What is the purpose of a read-only signal?

**Intermediate**

**English:** It exposes reactive reads without exposing set/update methods to consumers, helping enforce ownership. This does not deep-freeze the contained object; use immutable value contracts when mutations matter.

**Practical example (illustrative excerpt)**

```typescript
const writable = signal(0);
const publicCount = writable.asReadonly();
writable.set(2); // publicCount() === 2
```

**Expected behavior:** Consumers cannot call set on publicCount.

**Hinglish:** asReadonly se consumer signal read kar sakta hai lekin set/update nahi. Andar ka object freeze nahi hota, isliye immutable value contract bhi zaroori hai.

**Example samjho:** Read-only signal update dekh sakta hai, khud set nahi kar sakta.

<a name="q134"></a>

### 134. What does an effect track?

**Intermediate**

**English:** It tracks signal reads performed in its synchronous reactive execution and reruns when relevant values change. Effects are suitable for imperative integration such as analytics or browser APIs, not replacing ordinary derived values.

**Hinglish:** Effect synchronous execution mein padhe signals track karta hai aur relevant change par rerun hota hai. Imperative APIs integrate karo, derived state copy karne ke liye effect mat use karo.

<a name="q135"></a>

### 135. How do component effects differ from root effects?

**Advanced**

**English:** In Angular 22 both run within change detection: root effects execute before component checks begin; view effects run before the owning view is checked. Older Angular documentation described root effects as independent microtasks. An effect is not a guarantee that the DOM has already been updated; use render callbacks when necessary.

**Hinglish:** Angular 22 mein root effects component checks shuru hone se pehle change detection mein run hote hain; view effect owning component check se pehle. DOM update complete maan kar read mat karo.

<a name="q136"></a>

### 136. What is effect cleanup used for?

**Intermediate**

**English:** Register the cleanup callback to cancel work before a rerun or destruction. An effect handling a timer or listener should remove the prior resource rather than accumulating a new one each run.

**Practical example (illustrative excerpt)**

```typescript
// Inside an injection context
effect((onCleanup) => {
  const id = setInterval(() => console.log('tick'), 1000);
  onCleanup(() => clearInterval(id));
});
```

**Expected behavior:** The timer stops before rerun or destruction.

**Hinglish:** Effect cleanup purana timer/listener ya request cancel karne ke liye hota hai. Rerun ya destroy se pehle resource release karo, warna duplicate work accumulate hoga.

**Example samjho:** Effect cleanup interval leak rokta hai.

<a name="q137"></a>

### 137. What does untracked() do?

**Intermediate**

**English:** It runs a read without making the active reactive computation depend on that read. Use it for incidental information such as diagnostic context, not to conceal true dependencies of a derived value.

**Practical example (illustrative excerpt)**

```typescript
effect(() => {
  console.log(userId(), untracked(theme));
});
```

**Expected behavior:** Theme is read without making the effect depend on it.

**Hinglish:** untracked() signal value padhne deta hai bina active computation ki dependency banaye. Logging jaise incidental read ke liye useful hai, actual derived dependency chhupane ke liye nahi.

**Example samjho:** untracked se theme change effect ko trigger nahi karega.

<a name="q138"></a>

### 138. How can a signal dependency cycle arise?

**Advanced**

**English:** A computation or effects may read and write related signals in a way that repeatedly invalidates each other. Remove unnecessary duplicated derived state and design clear directional ownership to eliminate feedback cycles.

**Hinglish:** Ek effect dusra signal update kare aur doosra pehle ko update kare to loop ban sakta hai. Duplicate derived state hatao aur data flow ka ownership clear rakho.

<a name="q139"></a>

### 139. What does linkedSignal provide?

**Intermediate**

**English:** It combines a writable state value with a reactive source-dependent reset or derivation. For example a selected ID can remain user-editable while adjusting when the available items change.

**Practical example (exercise excerpt)**

```typescript
import { linkedSignal, signal } from '@angular/core';
const options = signal(['Angular', 'RxJS']);
const selected = linkedSignal(() => options()[0]);
selected.set('RxJS');
options.set(['TypeScript', 'Angular']);
console.log(selected());
```

**Expected behavior:** Output: TypeScript, because the source change resets the simple linked default. See [tested advanced selection](../examples/cart.ts). [Deterministic behavior test](../examples/bilingual-snippets.test.ts).

**Hinglish:** linkedSignal writable selection banata hai jiska default source change par recalculate ho sakta hai. User item choose kar sake, list badle aur unavailable ID adjust bhi ho sake.

**Example samjho:** User selection writable hai, source badle to default adjust hota hai.

<a name="q140"></a>

### 140. When should linkedSignal rather than computed be selected?

**Intermediate**

**English:** Choose linkedSignal when the derived default must remain editable locally, possibly resetting in response to dependencies. Choose computed for a value that is fully determined by current state with no independent override.

**Hinglish:** Agar value completely dependencies se decide hoti hai to computed. Editable default ya user override bhi chahiye, jo dependency change par reset ho sake, to linkedSignal.

<a name="q141"></a>

### 141. How is a signal read inside an OnPush component template handled?

**Intermediate**

**English:** Angular tracks that dependency and can mark the view for update when it changes. This is distinct from mutating an ordinary class field without a notification.

**Hinglish:** OnPush template mein signal read hone par Angular us dependency ko track karta hai. Signal badalne par view update ke liye notified hota hai, ordinary field mutation se alag.

<a name="q142"></a>

### 142. Is an object kept in a signal deeply reactive?

**Intermediate**

**English:** Not automatically. Reading its nested properties does not install a separate proxy for every field; mutating the object in place without notifying the signal can leave observers stale.

**Practical example (illustrative excerpt)**

```typescript
const value = signal({ done: false });
value.update((v) => ({ ...v, done: true }));
```

**Expected behavior:** Replacing the object notifies consumers of the new reference.

**Hinglish:** Signal object ke har nested field ka automatic proxy nahi banata. Bina notification nested property mutate karne se consumers ka output stale reh sakta hai.

**Example samjho:** Object ke andar direct mutation tracked nahi; new object set karo.

<a name="q143"></a>

### 143. How should a signal resource encapsulate asynchronous data?

**Advanced**

**English:** Use the current documented resource API to express reactive request inputs, loading/error/value and cancellation. It is stable starting in Angular 22. Respect cancellation semantics; do not claim it substitutes for every RxJS workflow.

**Hinglish:** resource reactive request parameters ke saath value, loading, error aur cancellation model deta hai. Angular 22 mein stable hai; har RxJS workflow ka universal replacement nahi.

<a name="q144"></a>

### 144. What is the benefit of cancellation for a resource loader?

**Advanced**

**English:** When request parameters change, prior work may become irrelevant. Honor the supplied abort signal where supported so stale requests do not consume resources or overwrite the current logical state.

**Hinglish:** Query change hone par purana async result irrelevant ho sakta hai. Loader ko AbortSignal respect karna chahiye, taaki stale work resource waste na kare.

<a name="q145"></a>

### 145. How does toSignal connect RxJS to Angular signals?

**Intermediate**

**English:** It subscribes to an observable and exposes the latest value via a signal, optionally supplying an initial value or requiring synchronous emission. It typically needs an injection context for teardown; avoid repeatedly converting the same stream.

**Practical example (illustrative excerpt)**

```typescript
// Component member; import toSignal from @angular/core/rxjs-interop
count = toSignal(this.count$, { initialValue: 0 });
```

**Expected behavior:** The signal starts at zero and follows Observable emissions.

**Hinglish:** toSignal Observable subscribe karke latest value ko signal mein expose karta hai. Initial value/synchronous emission aur injection-context cleanup samjho; ek stream ko baar-baar convert mat karo.

**Example samjho:** Observable values signal se read kar sakte ho, initial value zero.

<a name="q146"></a>

### 146. How does toObservable publish signal changes?

**Intermediate**

**English:** It exposes the signal through an observable using an effect. Subsequent emitted values follow stabilization timing, so it may not emit every transient write made synchronously in the same turn.

**Practical example (illustrative excerpt)**

```typescript
// In an injection context
const updates$ = toObservable(count);
```

**Expected behavior:** Subscribers observe the signal value after stabilization; synchronous writes may coalesce.

**Hinglish:** toObservable signal updates ko effect ke through Observable banata hai. Ek synchronous turn ke multiple writes stabilize ho sakte hain, har intermediate value emit hona required nahi.

**Example samjho:** toObservable stabilized signal changes stream mein deta hai.

<a name="q147"></a>

### 147. A quantity computed from a cart does not update after push(). Why?

**Scenario**

**English:** The cart signal still holds the original array reference and push did not use its update API. Replace it with a new array through update, for example items.update(xs => [...xs, item]).

**Practical example (illustrative excerpt)**

```typescript
import { signal, computed } from '@angular/core';
const items = signal(['book']);
const size = computed(() => items().length);
console.log(size()); // 1
items.update((xs) => [...xs, 'course']);
console.log(size()); // 2
```

**Expected behavior:** A new array reference invalidates the computed size.

**Hinglish:** Array par push same reference mutate karta hai; signal update notify nahi hua. items.update(xs=>[...xs,item]) se nayi list do taaki derived quantity recompute ho.

**Example samjho:** push ki jagah nayi reference do.

<a name="q148"></a>

### 148. An effect subscribes to HTTP on every signal change and prior responses arrive late. What is a safer design?

**Scenario**

**English:** Cancel old work using cleanup or model the query with an observable and switchMap/resource. Keep loading/error tied to the current request generation; test out-of-order completions.

**Hinglish:** Effect ke har rerun par nayi HTTP subscription banane se stale response aa sakta hai. Cleanup se cancel karo ya switchMap/resource use karke current request ko identify karo.

<a name="q149"></a>

### 149. How can one test a computed without mounting a view?

**Advanced**

**English:** Create source signals and the computed within a plain test, read the initial value, change one dependency and assert the result. Effect scheduling and component rendering need different test boundaries.

**Practical example (illustrative excerpt)**

```typescript
const n = signal(2),
  doubled = computed(() => n() * 2);
n.set(5);
console.assert(doubled() === 10);
```

**Expected behavior:** The computed value updates without a mounted component.

**Hinglish:** Plain test mein source signal aur computed banao, initial result read karo, dependency update karke naya result assert karo. Render scheduling ka test alag rakho.

**Example samjho:** Computed ko plain test mein bhi check kar sakte ho.

<a name="q150"></a>

### 150. An engineer wants one global signal for all screens. What would you advise?

**Scenario**

**English:** Start with feature-scoped state and expose small read/write contracts; share only true cross-feature state. One giant state signal risks broad invalidation, tight coupling and difficult ownership.

**Hinglish:** Sab screens ka ek giant signal rakhne se ownership aur invalidation broad ho sakti hai. Feature-local state aur small shared contracts se start karo.
