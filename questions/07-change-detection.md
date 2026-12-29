# 07. Change detection, zoneless and scheduling

[Return to index](../README.md) · 25 questions

Official reading: [skipping-subtrees](https://angular.dev/best-practices/skipping-subtrees) · [zoneless](https://angular.dev/guide/zoneless) · [ChangeDetectorRef](https://angular.dev/api/core/ChangeDetectorRef)

<!-- VISUAL:START -->

## Visual architecture: Zoneless Change Detection

```mermaid
flowchart LR
  A["Signal Set / Async Pipe / Event"] --> B["Mark View Dirty"]
  B --> C["Angular Scheduler Coalesces"]
  C --> D["OnPush Tree Checked"]
```

## Quick comparison cheat sheet

| Mode | Trigger | Bundle & Perf |
|---|---|---|
| Zone.js (Legacy) | Patches all browser async APIs | Extra overhead, broad checks |
| Zoneless (Angular 22 Default) | Signals, `async` pipe, `markForCheck()` | Smaller bundle, targeted updates |
<!-- VISUAL:END -->

<a name="q151"></a>

### 151. What is change detection in Angular?

**Beginner**

**English:** It synchronizes view expressions and DOM with component/application state. Angular evaluates bindings as needed and updates outputs when values differ; the rendering process is not a wholesale recreation of every DOM element.

<!-- DEPTH:EN:START -->

**In practice:** Angular evaluates relevant bindings and updates changed DOM state; the browser independently handles layout and paint. Profiling should distinguish Angular checking from rendering cost.

<!-- DEPTH:EN:END -->

**Practical example (conceptual diagram)**

```text
State notification → Angular view check → changed binding → DOM update
                                                      → browser paint
```

**Expected behavior:** Only DOM differences are applied; painting is a separate browser operation.

**Hinglish:** Change detection state ke according view bindings aur DOM synchronize karti hai. Har check par complete DOM recreate nahi hota; Angular required updates karta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Angular binding check/DOM update karta hai, browser layout/paint separately; profiler mein distinction dekho.

<!-- DEPTH:HI:END -->

**Example samjho:** Angular binding check karta hai; actual pixels browser paint karta hai.

<a name="q152"></a>

### 152. How do Default and OnPush strategies differ?

**Beginner**

**English:** Eager checking (formerly Default) follows eligible traversals broadly, whereas OnPush can skip a subtree until a relevant notification makes it eligible. OnPush is the default starting in Angular 22; Default is a deprecated alias for Eager. Both use the template rendering mechanisms.

<!-- DEPTH:EN:START -->

**In practice:** Eager (older Default) views participate broadly in scheduled checking; OnPush views can be skipped while clean. Neither eliminates the need for correct mutation notifications.

<!-- DEPTH:EN:END -->

**Hinglish:** Angular 22 mein OnPush default hai, relevant notification par subtree check hota hai. Eager traversal mein eligible view broadly check hota hai; purana Default alias deprecated hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Eager broader check karta hai, OnPush clean subtree skip kar sakta hai; state notifications phir bhi important.

<!-- DEPTH:HI:END -->

<a name="q153"></a>

### 153. What events can cause OnPush views to be checked?

**Intermediate**

**English:** Changed bound input references/values, events handled in appropriate views, signals read by templates, async-pipe emissions and explicit marking are common triggers. It is not limited to input changes.

<!-- DEPTH:EN:START -->

**In practice:** Input reference changes, handled events, tracked signal updates and explicit markForCheck are common notifications. An arbitrary object mutation alone may not notify the view.

<!-- DEPTH:EN:END -->

**Hinglish:** Bound input change, subtree event, tracked signal update, AsyncPipe emission ya markForCheck OnPush check trigger kar sakte hain. Sirf input reference change ko rule mat samjho.

<!-- DEPTH:HI:START -->

**Aur samjho:** OnPush triggers input/events/signals/markForCheck; direct nested mutation automatic trigger nahi.

<!-- DEPTH:HI:END -->

<a name="q154"></a>

### 154. How can an event inside an OnPush child affect ancestors?

**Intermediate**

**English:** Angular must consider the event's view and ancestor path during checking, including OnPush ancestors when relevant. Unrelated OnPush subtrees can still be skipped.

<!-- DEPTH:EN:START -->

**In practice:** Angular checks the event's view path and eligible ancestors, while clean unrelated OnPush branches can be skipped. Avoid assuming the child event isolates checks completely.

<!-- DEPTH:EN:END -->

**Practical example (conceptual diagram)**

```text
App
├─ Sidebar (clean OnPush subtree: may skip)
└─ Panel → Child (event handled; ancestors eligible for checking)
```

**Expected behavior:** An event in Child can mark its path for checking without checking unrelated clean OnPush subtrees.

**Hinglish:** OnPush child event par Angular relevant ancestor path ko bhi check mein consider karta hai. Unrelated OnPush subtree ko bina zaroorat check karna required nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Child event ancestor path ko check kar sakta hai, unrelated clean OnPush branch skip ho sakti hai.

<!-- DEPTH:HI:END -->

**Example samjho:** Child event se ancestor path check ho sakta hai, unrelated clean view skip ho sakti hai.

<a name="q155"></a>

### 155. What is ChangeDetectorRef.markForCheck used for?

**Intermediate**

**English:** It marks a view as needing a future scheduled check. It does not immediately execute a local synchronous check; use it when integrating a source that Angular would otherwise not recognize.

<!-- DEPTH:EN:START -->

**In practice:** markForCheck marks an eligible view for a future scheduled check. It is useful after integration callbacks that update ordinary fields; prefer tracked signals when practical.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
// Callback in a component with injected ChangeDetectorRef
this.status = 'ready';
this.cdr.markForCheck();
```

**Expected behavior:** Angular is notified that this view requires checking.

**Hinglish:** markForCheck view ko future detection ke liye mark karta hai; turant synchronous check nahi chalata. External integration ki missing notification bridge karne mein use karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** markForCheck next check request karta hai, immediate DOM update nahi; signals simpler option.

<!-- DEPTH:HI:END -->

**Example samjho:** Ordinary field change ke baad markForCheck Angular ko notify karta hai.

<a name="q156"></a>

### 156. What is ChangeDetectorRef.detectChanges used for?

**Intermediate**

**English:** It checks a specific view and its descendants synchronously. Avoid calling it throughout ordinary components; prefer normal notifications and reserve manual checks for tightly controlled integrations.

<!-- DEPTH:EN:START -->

**In practice:** detectChanges executes a local check immediately for the associated view tree. Use it deliberately for a detached/manual view, not as a fix for every stale binding.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
// In a component using ChangeDetectorRef
this.cdr.detectChanges();
```

**Expected behavior:** Runs a local change detection check immediately.

**Hinglish:** detectChanges specific view aur uske descendants ko synchronous check karta hai. Routine components mein explicit notifications prefer karo; manual check niche integration ke liye rakho.

<!-- DEPTH:HI:START -->

**Aur samjho:** detectChanges synchronous local check karta hai; routine app refresh ke liye unnecessary mat use karo.

<!-- DEPTH:HI:END -->

**Example samjho:** detectChanges local check turant run karta hai.

<a name="q157"></a>

### 157. Why detach a change detector?

**Intermediate**

**English:** Detachment excludes a view from ordinary checks so specialized high-volume rendering can be driven manually. Reattach or explicitly check it when desired, and test lifecycle and accessibility freshness.

<!-- DEPTH:EN:START -->

**In practice:** Detaching is appropriate for costly views with explicitly scheduled refreshes. Document which events trigger manual checks or reattachment so important updates are not lost.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
// ChangeDetectorRef in a component
this.cdr.detach();
this.cdr.detectChanges(); // explicit local check
this.cdr.reattach();
```

**Expected behavior:** The detached view is excluded from ordinary checks until reattached.

**Hinglish:** Detached view normal checks se exclude ho jata hai. High-volume rendering mein manual checking useful hai, par reattach/cleanup aur fresh accessible state test karni hogi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Detach se normal checks skip hote hain; manual refresh frequency aur reattach lifecycle define karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Detach se routine checks skip, manual check possible.

<a name="q158"></a>

### 158. What does zoneless change detection mean?

**Intermediate**

**English:** Zoneless Angular schedules rendering from recognized notifications, including tracked template signals, input updates, bound listeners and markForCheck, instead of relying on ZoneJS to patch asynchronous APIs. It became stable in v20.2 and is the default since v21; v20 apps must enable it explicitly.

<!-- DEPTH:EN:START -->

**In practice:** Zoneless applications notify Angular through documented APIs and tracked view signals rather than depending on ZoneJS interception of asynchronous operations. Test native callbacks after migration.

<!-- DEPTH:EN:END -->

**Practical example (conceptual diagram)**

```text
Signal update / template event / markForCheck → scheduler → view check
```

**Expected behavior:** Zoneless Angular uses explicit notifications rather than blanket ZoneJS async interception.

**Hinglish:** Zoneless Angular ZoneJS ke patched async APIs ki jagah explicit notifications use karta hai. v20.2 mein stable hua, v21 se default hai; v20 mein manually enable karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Zoneless explicit notifications par work karta hai; native callbacks migration ke baad test karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Zoneless mode explicit Angular notifications par schedule karta hai.

<a name="q159"></a>

### 159. How should legacy zone-dependent code migrate?

**Intermediate**

**English:** Identify side effects that merely assume an async callback causes a check, then use signals, AsyncPipe or explicit notification. Run interaction and SSR tests before removing zone-related dependencies.

<!-- DEPTH:EN:START -->

**In practice:** Identify callbacks that previously relied on patched timers or events and convert their UI state changes to signals or documented notifications. Remove manual tick workarounds.

<!-- DEPTH:EN:END -->

**Hinglish:** Legacy code mein identify karo kahan sirf asynchronous callback se rerender assume kiya gaya. Signals, AsyncPipe ya marking add karo aur ZoneJS removal ke baad SSR/interactions test karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Zone-dependent callbacks mein signal/markForCheck use karo aur global tick hacks avoid karo.

<!-- DEPTH:HI:END -->

<a name="q160"></a>

### 160. What is NgZone.runOutsideAngular commonly used for in a zone-based app?

**Intermediate**

**English:** It prevents a high-frequency third-party activity from triggering Angular work for every raw event. Reenter or explicitly notify Angular for meaningful state changes; this optimization has a different role in zoneless apps.

<!-- DEPTH:EN:START -->

**In practice:** Run expensive high-frequency integration outside Angular's zone in legacy zone-based apps, then reenter only for meaningful state changes. This does not replace zoneless notification design.

<!-- DEPTH:EN:END -->

**Hinglish:** Zone-based app mein runOutsideAngular frequent widget events ke extra checks reduce kar sakta hai. Meaningful change par Angular ko notify karo; zoneless mein optimization alag hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Legacy ZoneJS app mein noisy work outside zone rakho, meaningful UI update par enter karo.

<!-- DEPTH:HI:END -->

<a name="q161"></a>

### 161. Why can changing an ordinary field in a native callback be invisible?

**Intermediate**

**English:** In zoneless apps an arbitrary async callback may not notify Angular. Updating a template-read signal or marking the view can schedule work. Programmatic reactive-form changes (such as setValue or FormArray.push) also do not themselves schedule rendering; bridge relevant form events into signals or mark the view when needed.

<!-- DEPTH:EN:START -->

**In practice:** An ordinary field assignment in a browser callback may not schedule checking automatically. Store displayed state in a consumed signal or call markForCheck at the integration boundary.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
// Component field
status = signal('waiting');
// External callback
this.status.set('ready');
```

**Expected behavior:** A signal read by the template supplies a change notification.

**Hinglish:** Zoneless callback ordinary field change kare to view schedule zaroori nahi. Reactive forms ka setValue bhi automatic render schedule nahi karta; signal/markForCheck se bridge karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Native callback plain field mutate kare to UI stale ho sakti hai; signal ya markForCheck use karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Signal set se template refresh schedule ho sakta hai.

<a name="q162"></a>

### 162. How can Angular coalesce redundant rendering work?

**Advanced**

**English:** Its scheduling model may combine multiple notifications into fewer application synchronization passes. Do not rely on one pass per assignment; use rendering/stabilization APIs when ordering matters.

<!-- DEPTH:EN:START -->

**In practice:** Batch related changes and let framework scheduling coalesce eligible work. Avoid synchronous render loops or excessive manual detection calls around every field update.

<!-- DEPTH:EN:END -->

**Hinglish:** Angular multiple notifications ko fewer synchronization passes mein combine kar sakta hai. Har assignment ke baad separate pass expect mat karo; stabilization/render APIs use karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Related updates batch karo, har assignment par manual detectChanges mat chalao.

<!-- DEPTH:HI:END -->

<a name="q163"></a>

### 163. Why does Angular sometimes throw ExpressionChangedAfterItHasBeenCheckedError in development?

**Intermediate**

**English:** During development consistency checks, a value read earlier changes before the cycle finishes. This commonly signals lifecycle timing or unstable derived state; initialize earlier or redesign state flow rather than merely hide the error.

<!-- DEPTH:EN:START -->

**In practice:** The development check detects a binding that changed after its earlier check in the same synchronization cycle. Fix the state ownership or timing rather than hiding the diagnostic.

<!-- DEPTH:EN:END -->

**Hinglish:** Dev consistency check mein already-read binding ki value same cycle mein change ho to ExpressionChanged error aa sakta hai. State initialization/timing fix karo, error hide nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Checked binding same cycle mein mutate hui to dev error; timing/lifecycle correct karo.

<!-- DEPTH:HI:END -->

<a name="q164"></a>

### 164. A chart refreshes visibly only when an unrelated button is clicked. How do you investigate?

**Scenario**

**English:** Find where chart data changes and how Angular is notified. External callbacks should update a tracked signal or notify the view; verify behavior without relying on the unrelated event.

<!-- DEPTH:EN:START -->

**In practice:** Reproduce the chart update with only its documented callback and inspect whether Angular receives a notification. Isolate DOM plugin refreshes from reactive view state.

<!-- DEPTH:EN:END -->

**Hinglish:** Chart button click ke bina refresh nahi hota to widget callback se Angular notification check karo. Tracked signal update ya markForCheck laga kar independent interaction test karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Button click se chart suddenly update ho to callback notification/zone issue inspect karo.

<!-- DEPTH:HI:END -->

<a name="q165"></a>

### 165. Why should component input updates usually replace rather than mutate objects?

**Intermediate**

**English:** Reference-aware checks and reactive consumers can recognize replacements. Mutation can hide state transitions or change data owned by another feature, making rendering and tests unpredictable.

<!-- DEPTH:EN:START -->

**In practice:** Immutable replacement provides a clear version boundary and prevents unrelated consumers sharing mutable state from observing partial edits. Preserve identity keys for list rendering.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
this.user = { ...this.user, name: 'Asha' };
```

**Expected behavior:** A new object reference can be detected at the input boundary.

**Hinglish:** Nayi object reference reactive aur reference-aware consumers ko transition detect karne mein help karti hai. Mutation shared parent state ko bhi unexpectedly badal sakti hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** New object reference OnPush aur shared consumers ko correct change boundary deta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** New reference OnPush input change ko visible banata hai.

<a name="q166"></a>

### 166. A huge table stutters when a search term changes. What do you measure?

**Scenario**

**English:** Profile script/render time, binding work and number of DOM rows. Track stable keys, derive filtered results only when inputs change, and consider virtualization or server paging before detaching detectors.

<!-- DEPTH:EN:START -->

**In practice:** Measure input event latency, filtering/sorting cost, template binding work and DOM size separately. Virtualization, pagination and memoized transformations solve different bottlenecks.

<!-- DEPTH:EN:END -->

**Hinglish:** Slow table mein DOM row count, filtering/binding time aur layout profile karo. Stable tracking, cached filtered result, virtual scrolling ya server paging consider karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Table lag par event, filtering, DOM size profile karo; bottleneck ke hisaab se virtualize/paginate.

<!-- DEPTH:HI:END -->

<a name="q167"></a>

### 167. What role does Angular DevTools have for rendering issues?

**Intermediate**

**English:** It helps inspect component trees and profile change-detection activity. Use it with browser performance traces to distinguish Angular binding work, JavaScript loops, layout and network bottlenecks.

<!-- DEPTH:EN:START -->

**In practice:** Use Angular DevTools to inspect component hierarchy and profiling information, then correlate it with browser Performance traces. Measure a reproducible interaction rather than isolated screenshots.

<!-- DEPTH:EN:END -->

**Hinglish:** Angular DevTools component tree aur change-detection profiling mein help karta hai. Browser performance trace se JS, layout, paint aur network bottleneck alag identify karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Angular DevTools aur browser profiler combine karke slow interaction reproduce karo.

<!-- DEPTH:HI:END -->

<a name="q168"></a>

### 168. How does change detection differ from browser painting?

**Advanced**

**English:** Angular updates application-related DOM, after which the browser may perform style calculation, layout and paint. A fast Angular pass can still lead to expensive layout; measure both.

<!-- DEPTH:EN:START -->

**In practice:** A successful binding update does not imply an immediate frame; layout, compositing and paint follow browser scheduling. Investigate costly visual changes separately from Angular check counts.

<!-- DEPTH:EN:END -->

**Hinglish:** Angular state se DOM update karta hai; browser uske baad style/layout/paint karta hai. Detection fast hone ke bawajood costly browser layout ho sakta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Change detection aur actual paint alag; layout/compositing bottleneck browser trace mein dekho.

<!-- DEPTH:HI:END -->

<a name="q169"></a>

### 169. How do DOM reads and writes affect performance?

**Intermediate**

**English:** Alternating geometry reads with style writes may force repeated synchronous layout. Batch reads and writes or use Angular's documented render callback phases where appropriate.

<!-- DEPTH:EN:START -->

**In practice:** Repeated DOM read/write alternation can force synchronous layouts. Batch measurements and writes, using render-phase callbacks for integration work.

<!-- DEPTH:EN:END -->

**Hinglish:** Geometry read aur style write repeatedly alternate karne se browser forced layout kar sakta hai. Reads/writes batch karo aur documented render phases use karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** DOM reads/writes interleave karne se forced layout ho sakta hai; batch karo.

<!-- DEPTH:HI:END -->

<a name="q170"></a>

### 170. What is the purpose of event delegation in browser rendering?

**Intermediate**

**English:** A parent listener can sometimes process events from many child targets, reducing listener setup. Angular template handlers remain appropriate for ordinary lists; only optimize listener count after measurement and preserve keyboard semantics.

<!-- DEPTH:EN:START -->

**In practice:** Delegation can reduce listener overhead on many similar items by handling events at a common ancestor. Account for propagation, target matching and accessibility semantics.

<!-- DEPTH:EN:END -->

**Hinglish:** Event delegation parent listener se multiple child targets handle kar sakti hai. Ordinary template handlers valid hain; optimization measured ho aur keyboard behavior preserve rahe.

<!-- DEPTH:HI:START -->

**Aur samjho:** Common ancestor event handler listeners kam kar sakta hai; correct target aur keyboard behavior check karo.

<!-- DEPTH:HI:END -->

<a name="q171"></a>

### 171. Why is manual ApplicationRef.tick risky as routine application logic?

**Advanced**

**English:** It synchronizes application views globally, expanding the performance impact of local state changes and obscuring normal lifecycle contracts. Prefer a targeted scheduling mechanism and use global ticks only for justified integrations.

<!-- DEPTH:EN:START -->

**In practice:** ApplicationRef.tick broadly checks views and can amplify unrelated work or mask missing notification bugs. Find the specific component boundary needing an update.

<!-- DEPTH:EN:END -->

**Hinglish:** ApplicationRef.tick poori application synchronization ka scope bada deta hai. Local state ke liye global manual tick ki jagah targeted supported notification use karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Global tick broad refresh karta hai aur root issue hide karta hai; correct notification boundary fix karo.

<!-- DEPTH:HI:END -->

<a name="q172"></a>

### 172. A third-party widget imports ZoneJS assumptions but the app is zoneless. What is your test plan?

**Scenario**

**English:** Run widget mounting, interactions and asynchronous callback cases in zoneless mode. Bridge state updates through signals/public notifications and ensure teardown. If unsupported, isolate or replace the widget rather than blindly patching global behavior.

<!-- DEPTH:EN:START -->

**In practice:** Test actual widget callbacks in a zoneless browser app, including teardown and rapid events. Update integration to use explicit notifications before replacing the entire library.

<!-- DEPTH:EN:END -->

**Hinglish:** ZoneJS-dependent widget ko zoneless environment mein mount, events aur async callbacks test karo. Signal bridge aur teardown ensure karo; unsupported widget isolate ya replace karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Zoneless widget real browser callbacks aur cleanup test karo; notification adapter fix kar sakte ho.

<!-- DEPTH:HI:END -->

<a name="q173"></a>

### 173. Why should tests not always call fixture.detectChanges after every assignment?

**Advanced**

**English:** That can conceal missing real-life notification paths. Tests simulating production interactions should await normal stabilization when relevant; explicit checks are useful for controlled unit scenarios, not proof of real scheduling.

<!-- DEPTH:EN:START -->

**In practice:** Calling detectChanges after every assignment can make tests pass while production never schedules updates. Include tests that wait for normal app stabilization and user-driven notifications.

<!-- DEPTH:EN:END -->

**Hinglish:** Har assignment ke baad fixture.detectChanges karne se real notification bug hide ho sakta hai. Production-like interaction test mein normal stabilization ka wait karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Har test assignment par detectChanges real scheduling bug hide kar sakta hai; actual user event test karo.

<!-- DEPTH:HI:END -->

<a name="q174"></a>

### 174. A component with OnPush has an observable updated in a service but stale DOM. How would you fix it?

**Scenario**

**English:** Bind its stream through AsyncPipe or convert to a lifecycle-managed signal, or explicitly mark when receiving manual subscriptions. Avoid passing a mutated object with the same input reference as the only notification.

<!-- DEPTH:EN:START -->

**In practice:** Use AsyncPipe or convert the observable once to a signal so emissions notify the consuming view. Avoid unrelated clicks or timers as a workaround.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
@if (profile$ | async; as profile) {
  <p>{{ profile.name }}</p>
}
```

**Expected behavior:** OnPush can react to AsyncPipe emissions.

**Hinglish:** Service Observable emit kar raha hai lekin view stale hai to AsyncPipe, toSignal ya manual subscription mein marking use karo. Same object mutation par depend mat karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Stale OnPush Observable UI ko async pipe/toSignal se notify karo; unrelated click workaround nahi.

<!-- DEPTH:HI:END -->

**Example samjho:** Manual detectChanges ke bina stream value display ho sakti hai.

<a name="q175"></a>

### 175. What criteria justify optimizing an individual view's change detection?

**Advanced**

**English:** Demonstrate repeated work or frame drops in a representative trace, identify measurable cause and compare before/after under equivalent load. Document state-consistency tradeoffs and regressions instead of treating OnPush as a guarantee of speed.

<!-- DEPTH:EN:START -->

**In practice:** Measure the interaction and identify whether view checks dominate runtime before optimizing. Keep maintainability and testability unless the measured improvement justifies complexity.

<!-- DEPTH:EN:END -->

**Hinglish:** View detection optimize tab karo jab representative trace repeated work ya frame drops prove kare. Before/after same load mein compare aur consistency regression test karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Optimization measurement based ho; small gain ke liye code complexity unnecessary mat badhao.

<!-- DEPTH:HI:END -->
