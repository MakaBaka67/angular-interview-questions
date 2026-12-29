# 06. Signals and reactive graph

[Return to index](../README.md) · 25 questions

Official reading: [signals](https://angular.dev/guide/signals) · [effect](https://angular.dev/guide/signals/effect) · [linked-signal](https://angular.dev/guide/signals/linked-signal) · [resource](https://angular.dev/guide/signals/resource)

<a name="q126"></a>

### 126. What is an Angular signal?

**Beginner**

It is a reactive container with a read function that can track consumers. When its value is changed through supported APIs affected consumers can be notified, allowing Angular to schedule targeted rendering work.

<a name="q127"></a>

### 127. How do you create and read a writable signal?

**Beginner**

Use signal(initialValue), read via count(), replace with count.set(newValue), or derive a replacement with count.update(old => old + 1). Calling the signal is a read, not an assignment.

<a name="q128"></a>

### 128. What is a computed signal?

**Beginner**

It derives a value from tracked dependencies; Angular evaluates and caches it lazily and invalidates it when dependencies change. It is read-only, so do not set it directly.

<a name="q129"></a>

### 129. What is dynamic dependency tracking?

**Intermediate**

A computed or effect tracks only signals read during the most recent execution. If a condition prevents reading a signal, changes to that signal need not invalidate the derived result until the branch is active.

<a name="q130"></a>

### 130. Why is a computed preferable to effect for derived state?

**Intermediate**

A computed declaratively represents the relationship and is cached until tracked dependencies change. Copying values via effect creates another source of truth and can introduce timing bugs or cycles.

<a name="q131"></a>

### 131. What is the normal default equality comparison for signal values?

**Intermediate**

Signals use referential equality through Object.is by default. Producing a new object or list when contents change is the common safe update pattern.

<a name="q132"></a>

### 132. When might a custom signal equality function be useful?

**Intermediate**

A value-equivalence comparison can suppress updates when separately created values are meaningfully equal. It adds comparison cost, can hide changes if incorrect, and should be used only when measurable benefit justifies it.

<a name="q133"></a>

### 133. What is the purpose of a read-only signal?

**Intermediate**

It exposes reactive reads without exposing set/update methods to consumers, helping enforce ownership. This does not deep-freeze the contained object; use immutable value contracts when mutations matter.

<a name="q134"></a>

### 134. What does an effect track?

**Intermediate**

It tracks signal reads performed in its synchronous reactive execution and reruns when relevant values change. Effects are suitable for imperative integration such as analytics or browser APIs, not replacing ordinary derived values.

<a name="q135"></a>

### 135. How do component effects differ from root effects?

**Advanced**

In Angular 22 both run within change detection: root effects execute before component checks begin; view effects run before the owning view is checked. Older Angular documentation described root effects as independent microtasks. An effect is not a guarantee that the DOM has already been updated; use render callbacks when necessary.

<a name="q136"></a>

### 136. What is effect cleanup used for?

**Intermediate**

Register the cleanup callback to cancel work before a rerun or destruction. An effect handling a timer or listener should remove the prior resource rather than accumulating a new one each run.

<a name="q137"></a>

### 137. What does untracked() do?

**Intermediate**

It runs a read without making the active reactive computation depend on that read. Use it for incidental information such as diagnostic context, not to conceal true dependencies of a derived value.

<a name="q138"></a>

### 138. How can a signal dependency cycle arise?

**Advanced**

A computation or effects may read and write related signals in a way that repeatedly invalidates each other. Remove unnecessary duplicated derived state and design clear directional ownership to eliminate feedback cycles.

<a name="q139"></a>

### 139. What does linkedSignal provide?

**Intermediate**

It combines a writable state value with a reactive source-dependent reset or derivation. For example a selected ID can remain user-editable while adjusting when the available items change.

<a name="q140"></a>

### 140. When should linkedSignal rather than computed be selected?

**Intermediate**

Choose linkedSignal when the derived default must remain editable locally, possibly resetting in response to dependencies. Choose computed for a value that is fully determined by current state with no independent override.

<a name="q141"></a>

### 141. How is a signal read inside an OnPush component template handled?

**Intermediate**

Angular tracks that dependency and can mark the view for update when it changes. This is distinct from mutating an ordinary class field without a notification.

<a name="q142"></a>

### 142. Is an object kept in a signal deeply reactive?

**Intermediate**

Not automatically. Reading its nested properties does not install a separate proxy for every field; mutating the object in place without notifying the signal can leave observers stale.

<a name="q143"></a>

### 143. How should a signal resource encapsulate asynchronous data?

**Advanced**

Use the current documented resource API to express reactive request inputs, loading/error/value and cancellation. It is stable starting in Angular 22. Respect cancellation semantics; do not claim it substitutes for every RxJS workflow.

<a name="q144"></a>

### 144. What is the benefit of cancellation for a resource loader?

**Advanced**

When request parameters change, prior work may become irrelevant. Honor the supplied abort signal where supported so stale requests do not consume resources or overwrite the current logical state.

<a name="q145"></a>

### 145. How does toSignal connect RxJS to Angular signals?

**Intermediate**

It subscribes to an observable and exposes the latest value via a signal, optionally supplying an initial value or requiring synchronous emission. It typically needs an injection context for teardown; avoid repeatedly converting the same stream.

<a name="q146"></a>

### 146. How does toObservable publish signal changes?

**Intermediate**

It exposes the signal through an observable using an effect. Subsequent emitted values follow stabilization timing, so it may not emit every transient write made synchronously in the same turn.

<a name="q147"></a>

### 147. A quantity computed from a cart does not update after push(). Why?

**Scenario**

The cart signal still holds the original array reference and push did not use its update API. Replace it with a new array through update, for example items.update(xs => [...xs, item]).

<a name="q148"></a>

### 148. An effect subscribes to HTTP on every signal change and prior responses arrive late. What is a safer design?

**Scenario**

Cancel old work using cleanup or model the query with an observable and switchMap/resource. Keep loading/error tied to the current request generation; test out-of-order completions.

<a name="q149"></a>

### 149. How can one test a computed without mounting a view?

**Advanced**

Create source signals and the computed within a plain test, read the initial value, change one dependency and assert the result. Effect scheduling and component rendering need different test boundaries.

<a name="q150"></a>

### 150. An engineer wants one global signal for all screens. What would you advise?

**Scenario**

Start with feature-scoped state and expose small read/write contracts; share only true cross-feature state. One giant state signal risks broad invalidation, tight coupling and difficult ownership.
