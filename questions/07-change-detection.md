# 07. Change detection, zoneless and scheduling

[Return to index](../README.md) · 25 questions

Official reading: [skipping-subtrees](https://angular.dev/best-practices/skipping-subtrees) · [zoneless](https://angular.dev/guide/zoneless) · [ChangeDetectorRef](https://angular.dev/api/core/ChangeDetectorRef)

<a name="q151"></a>

### 151. What is change detection in Angular?

**Beginner**

It synchronizes view expressions and DOM with component/application state. Angular evaluates bindings as needed and updates outputs when values differ; the rendering process is not a wholesale recreation of every DOM element.

<a name="q152"></a>

### 152. How do Default and OnPush strategies differ?

**Beginner**

Eager checking (formerly Default) follows eligible traversals broadly, whereas OnPush can skip a subtree until a relevant notification makes it eligible. OnPush is the default starting in Angular 22; Default is a deprecated alias for Eager. Both use the template rendering mechanisms.

<a name="q153"></a>

### 153. What events can cause OnPush views to be checked?

**Intermediate**

Changed bound input references/values, events handled in appropriate views, signals read by templates, async-pipe emissions and explicit marking are common triggers. It is not limited to input changes.

<a name="q154"></a>

### 154. How can an event inside an OnPush child affect ancestors?

**Intermediate**

Angular must consider the event's view and ancestor path during checking, including OnPush ancestors when relevant. Unrelated OnPush subtrees can still be skipped.

<a name="q155"></a>

### 155. What is ChangeDetectorRef.markForCheck used for?

**Intermediate**

It marks a view as needing a future scheduled check. It does not immediately execute a local synchronous check; use it when integrating a source that Angular would otherwise not recognize.

<a name="q156"></a>

### 156. What is ChangeDetectorRef.detectChanges used for?

**Intermediate**

It checks a specific view and its descendants synchronously. Avoid calling it throughout ordinary components; prefer normal notifications and reserve manual checks for tightly controlled integrations.

<a name="q157"></a>

### 157. Why detach a change detector?

**Intermediate**

Detachment excludes a view from ordinary checks so specialized high-volume rendering can be driven manually. Reattach or explicitly check it when desired, and test lifecycle and accessibility freshness.

<a name="q158"></a>

### 158. What does zoneless change detection mean?

**Intermediate**

Zoneless Angular schedules rendering from recognized notifications, including tracked template signals, input updates, bound listeners and markForCheck, instead of relying on ZoneJS to patch asynchronous APIs. It became stable in v20.2 and is the default since v21; v20 apps must enable it explicitly.

<a name="q159"></a>

### 159. How should legacy zone-dependent code migrate?

**Intermediate**

Identify side effects that merely assume an async callback causes a check, then use signals, AsyncPipe or explicit notification. Run interaction and SSR tests before removing zone-related dependencies.

<a name="q160"></a>

### 160. What is NgZone.runOutsideAngular commonly used for in a zone-based app?

**Intermediate**

It prevents a high-frequency third-party activity from triggering Angular work for every raw event. Reenter or explicitly notify Angular for meaningful state changes; this optimization has a different role in zoneless apps.

<a name="q161"></a>

### 161. Why can changing an ordinary field in a native callback be invisible?

**Intermediate**

In zoneless apps an arbitrary async callback may not notify Angular. Updating a template-read signal or marking the view can schedule work. Programmatic reactive-form changes (such as setValue or FormArray.push) also do not themselves schedule rendering; bridge relevant form events into signals or mark the view when needed.

<a name="q162"></a>

### 162. How can Angular coalesce redundant rendering work?

**Advanced**

Its scheduling model may combine multiple notifications into fewer application synchronization passes. Do not rely on one pass per assignment; use rendering/stabilization APIs when ordering matters.

<a name="q163"></a>

### 163. Why does Angular sometimes throw ExpressionChangedAfterItHasBeenCheckedError in development?

**Intermediate**

During development consistency checks, a value read earlier changes before the cycle finishes. This commonly signals lifecycle timing or unstable derived state; initialize earlier or redesign state flow rather than merely hide the error.

<a name="q164"></a>

### 164. A chart refreshes visibly only when an unrelated button is clicked. How do you investigate?

**Scenario**

Find where chart data changes and how Angular is notified. External callbacks should update a tracked signal or notify the view; verify behavior without relying on the unrelated event.

<a name="q165"></a>

### 165. Why should component input updates usually replace rather than mutate objects?

**Intermediate**

Reference-aware checks and reactive consumers can recognize replacements. Mutation can hide state transitions or change data owned by another feature, making rendering and tests unpredictable.

<a name="q166"></a>

### 166. A huge table stutters when a search term changes. What do you measure?

**Scenario**

Profile script/render time, binding work and number of DOM rows. Track stable keys, derive filtered results only when inputs change, and consider virtualization or server paging before detaching detectors.

<a name="q167"></a>

### 167. What role does Angular DevTools have for rendering issues?

**Intermediate**

It helps inspect component trees and profile change-detection activity. Use it with browser performance traces to distinguish Angular binding work, JavaScript loops, layout and network bottlenecks.

<a name="q168"></a>

### 168. How does change detection differ from browser painting?

**Advanced**

Angular updates application-related DOM, after which the browser may perform style calculation, layout and paint. A fast Angular pass can still lead to expensive layout; measure both.

<a name="q169"></a>

### 169. How do DOM reads and writes affect performance?

**Intermediate**

Alternating geometry reads with style writes may force repeated synchronous layout. Batch reads and writes or use Angular's documented render callback phases where appropriate.

<a name="q170"></a>

### 170. What is the purpose of event delegation in browser rendering?

**Intermediate**

A parent listener can sometimes process events from many child targets, reducing listener setup. Angular template handlers remain appropriate for ordinary lists; only optimize listener count after measurement and preserve keyboard semantics.

<a name="q171"></a>

### 171. Why is manual ApplicationRef.tick risky as routine application logic?

**Advanced**

It synchronizes application views globally, expanding the performance impact of local state changes and obscuring normal lifecycle contracts. Prefer a targeted scheduling mechanism and use global ticks only for justified integrations.

<a name="q172"></a>

### 172. A third-party widget imports ZoneJS assumptions but the app is zoneless. What is your test plan?

**Scenario**

Run widget mounting, interactions and asynchronous callback cases in zoneless mode. Bridge state updates through signals/public notifications and ensure teardown. If unsupported, isolate or replace the widget rather than blindly patching global behavior.

<a name="q173"></a>

### 173. Why should tests not always call fixture.detectChanges after every assignment?

**Advanced**

That can conceal missing real-life notification paths. Tests simulating production interactions should await normal stabilization when relevant; explicit checks are useful for controlled unit scenarios, not proof of real scheduling.

<a name="q174"></a>

### 174. A component with OnPush has an observable updated in a service but stale DOM. How would you fix it?

**Scenario**

Bind its stream through AsyncPipe or convert to a lifecycle-managed signal, or explicitly mark when receiving manual subscriptions. Avoid passing a mutated object with the same input reference as the only notification.

<a name="q175"></a>

### 175. What criteria justify optimizing an individual view's change detection?

**Advanced**

Demonstrate repeated work or frame drops in a representative trace, identify measurable cause and compare before/after under equivalent load. Document state-consistency tradeoffs and regressions instead of treating OnPush as a guarantee of speed.
