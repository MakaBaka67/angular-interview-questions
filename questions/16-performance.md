# 16. Performance, deferrable views, builds and PWA

[Return to index](../README.md) · 25 questions

Additional reading: [debounced signals (experimental)](https://angular.dev/guide/signals/debounced)

Official reading: [defer](https://angular.dev/guide/templates/defer) · [image-optimization](https://angular.dev/guide/image-optimization) · [build](https://angular.dev/tools/cli/build) · [service-workers](https://angular.dev/ecosystem/service-workers)

<a name="q376"></a>

### 376. What is code splitting?

**Beginner**

**English:** It divides code into separately loadable chunks based on dynamic boundaries such as lazy routes. Users can fetch needed code first without loading every feature at startup.

**Practical example (illustrative excerpt)**

```typescript
const module = await import('./report-export');
await module.exportReport();
```

**Expected behavior:** The feature module is loaded on demand if the bundler preserves the split.

**Hinglish:** Code splitting application code ko separate chunks banata hai. Lazy routes jaise dynamic boundaries se user initial screen ke required assets pehle download kar sakta hai.

**Example samjho:** Dynamic import se optional feature chunk lazy load ho sakta hai.

<a name="q377"></a>

### 377. How do deferrable views differ from lazy routes?

**Intermediate**

**English:** A defer block can postpone loading/rendering a portion of an existing route's template. Lazy routing defers a larger navigational feature; both can reduce startup cost if dependencies are eligible for splitting.

**Hinglish:** @defer existing route ke template ke kisi hissa ka code/render postpone kar sakta hai. Lazy route poore navigational feature ko defer karta hai; splitting eligibility check karo.

<a name="q378"></a>

### 378. What can trigger an @defer block?

**Intermediate**

**English:** Supported triggers include combinations of idle, viewport, interaction, hover, timer, immediate or a when expression. Match triggers to user need and test keyboard/accessibility behavior.

**Practical example (illustrative excerpt)**

```html
@defer (on viewport; prefetch on idle) {
  <app-heavy-chart />
} @placeholder {
  <p>Chart preview</p>
} @loading {
  <p>Loading chart...</p>
} @error {
  <p>Chart unavailable</p>
}
```

**Expected behavior:** An eligible deferred dependency can prefetch at idle and render after the viewport trigger.

**Hinglish:** @defer idle, viewport, interaction, hover, timer, immediate ya when expression se trigger ho sakta hai. User requirement aur accessible keyboard behavior ke according trigger select karo.

**Example samjho:** Placeholder aur loading/error visible; actual code splitting ko build mein verify karo.

<a name="q379"></a>

### 379. What is a defer placeholder?

**Intermediate**

**English:** It renders while the deferred main content has not loaded. Use lightweight, stable-layout and accessible placeholder content that does not unexpectedly jump or hide essential text.

**Practical example (illustrative excerpt)**

```html
@defer (on viewport) {
  <app-chart />
} @placeholder {
  <p>Chart preview</p>
}
```

**Expected behavior:** Placeholder participates in layout before the chart is loaded.

**Hinglish:** Deferred main content ready na ho tab placeholder lightweight markup dikhata hai. Stable layout rakho taaki content shift aur confusing blank UI na ho.

**Example samjho:** Chart load se pehle placeholder space occupy karta hai.

<a name="q380"></a>

### 380. How do defer loading and error blocks improve experience?

**Intermediate**

**English:** Loading communicates pending deferred dependency retrieval; error provides a fallback if loading fails. Choose meaningful messages and retries according to the feature, not a blank layout.

**Practical example (illustrative excerpt)**

```html
@defer {
  <app-report />
} @loading {
  Loading report
} @error {
  Could not load report
}
```

**Expected behavior:** Loading and dependency-load failure have distinct fallback UI.

**Hinglish:** @loading dependencies fetch hone ka feedback deta hai; @error fallback error state show karta hai. Blank screen ki jagah understandable status aur suitable recovery provide karo.

**Example samjho:** Deferred dependency loading/error ke liye alag UI milti hai.

<a name="q381"></a>

### 381. Why might a deferred component still appear in the eager bundle?

**Intermediate**

**English:** It may be referenced eagerly outside a defer boundary or not meet lazy dependency criteria. Inspect actual generated chunks and imports rather than inferring splitting from template syntax alone.

**Hinglish:** Deferred component kahin aur eagerly imported ya splitting criteria satisfy nahi karta to eager bundle mein aa sakta hai. Emitted chunks aur network loads actual verify karo.

<a name="q382"></a>

### 382. What does prefetching deferred dependencies change?

**Intermediate**

**English:** It can fetch dependencies before the display trigger so the feature arrives sooner on demand. Extra speculative bandwidth may hurt limited connections; tune with measured usage.

**Hinglish:** Prefetch defer trigger se pehle dependency download karta hai. Later interaction faster ho sakti hai, par speculative bandwidth limited connection ko hurt kar sakti hai.

<a name="q383"></a>

### 383. What is NgOptimizedImage designed to improve?

**Intermediate**

**English:** It supplies image-loading and sizing guidance optimized for web performance, including priority/LCP handling and responsive configuration. Use explicit dimensions and appropriate loading settings rather than marking every image as priority.

**Practical example (illustrative excerpt)**

```html
<img ngSrc="hero.webp" width="1200" height="600" priority alt="Course" />
```

**Expected behavior:** With NgOptimizedImage imported, the primary image has explicit dimensions and loading priority.

**Hinglish:** NgOptimizedImage image loading, dimensions aur priority/LCP optimization mein help karta hai. Har image priority mat karo; responsive sizing aur appropriate loading set karo.

**Example samjho:** Image sizing layout shift reduce karta hai aur hero ko priority milti hai.

<a name="q384"></a>

### 384. Why should a team track Largest Contentful Paint?

**Intermediate**

**English:** It measures when the largest relevant content item becomes visible in a viewport. Investigate critical CSS, image loading, server latency and render work; one lab run does not represent all real users.

**Hinglish:** LCP viewport ke largest relevant content ke visible hone ki timing measure karta hai. Slow image, server delay, critical CSS aur render work analyze karo.

<a name="q385"></a>

### 385. What are Interaction to Next Paint and Cumulative Layout Shift?

**Intermediate**

**English:** INP tracks responsiveness around user interactions; CLS reflects unexpected layout shifts. Reduce expensive callbacks and reserve layout space for dynamic assets, rather than optimizing network bytes alone.

**Hinglish:** INP real user interaction responsiveness ko assess karta hai, CLS unwanted layout shifts ko. Long JS handlers reduce aur images/dynamic sections ke liye space reserve karo.

<a name="q386"></a>

### 386. Why virtualize a list?

**Intermediate**

**English:** Render only a window of visible items rather than thousands of DOM rows simultaneously. Use suitable scrolling/layout tools and test focus restoration, variable heights and accessibility as well as performance.

**Hinglish:** Virtual scrolling mein visible window ke items render karte hain instead of thousands of DOM nodes. Variable height, keyboard focus aur accessibility bhi test karo.

<a name="q387"></a>

### 387. How do Angular CLI budgets help?

**Intermediate**

**English:** Build budgets can warn or fail based on configured asset sizes. They prevent unnoticed growth when monitored alongside user-centric measures; choose targets appropriate to the application and device audience.

**Practical example (illustrative excerpt)**

```json
{
  "budgets": [
    { "type": "initial", "maximumWarning": "500kb", "maximumError": "1mb" }
  ]
}
```

**Expected behavior:** The configured build target warns or fails above specified initial bundle thresholds.

**Hinglish:** CLI budgets build asset size limit par warning/error de sakti hain. App/audience ke hisaab se targets define karo aur user performance metrics ke saath monitor karo.

**Example samjho:** Bundle threshold exceed ho to build warning/error deta hai.

<a name="q388"></a>

### 388. Why can large third-party dependencies defeat tree shaking?

**Intermediate**

**English:** Side effects, broad imports or incompatible packaging may retain unused code. Import supported entry points and inspect bundle output; do not assume a shorter source line means a smaller bundle.

**Hinglish:** Third-party package ke side effects, broad imports ya incompatible exports tree shaking limit kar sakte hain. Supported entry points use karo aur actual bundle analyze karo.

<a name="q389"></a>

### 389. What is differential performance across devices?

**Intermediate**

**English:** Fast developer machines can conceal costly parsing, long tasks and memory use on low-end devices. Measure a representative mobile CPU/network and real-user data where available.

**Hinglish:** Developer desktop faster hone se slow mobile ke parse, memory aur long-task issues hide ho sakte hain. Representative mobile CPU/network aur real users ke metrics test karo.

<a name="q390"></a>

### 390. What is source-map handling in production?

**Intermediate**

**English:** Source maps help debug minified code but may expose source/structure. Configure publication and access deliberately according to security and monitoring requirements; never rely on minification to conceal secrets.

**Hinglish:** Source map minified code debug karne mein help karta hai, par source structure expose kar sakta hai. Publication/access policy define karo; minification secrets hide nahi karti.

<a name="q391"></a>

### 391. Why should API paging be considered for very large tables?

**Intermediate**

**English:** It limits transfer, parsing and client memory. Provide stable server sorting/filtering and clear pagination state; streaming or virtualization alone may not solve backend transfer cost.

**Hinglish:** Large table mein server pagination transfer, parsing aur memory cost limit karti hai. Stable sorting/filtering aur clear page state chahiye; virtualization alone network size nahi reduce karti.

<a name="q392"></a>

### 392. When can a Web Worker help an Angular app?

**Intermediate**

**English:** It offloads expensive CPU work such as parsing or transformations from the main thread. Transfer and serialization have costs; workers cannot access ordinary DOM directly, and support SSR fallbacks where needed.

**Practical example (conceptual diagram)**

```text
Main thread → worker.postMessage(input) → worker computation
Main thread ← message event ← result
```

**Expected behavior:** CPU-heavy pure work can run off the UI thread; messaging overhead still matters.

**Hinglish:** Web Worker heavy computation main thread se bahar chala sakta hai. DOM direct accessible nahi; serialization cost aur SSR fallback consider karke offload karo.

**Example samjho:** Worker UI thread se calculation offload karta hai.

<a name="q393"></a>

### 393. What does an Angular service worker offer?

**Intermediate**

**English:** It can cache configured app assets/data and coordinate version updates for supported HTTPS/browser deployments. It does not automatically provide correct offline semantics for every API or secure user-specific data.

**Hinglish:** Angular service worker configured assets/data cache aur version updates manage kar sakta hai. HTTPS/browser support aur actual offline behavior test karo; private data safety automatic nahi.

<a name="q394"></a>

### 394. How should a PWA cache private responses?

**Advanced**

**English:** Default to no shared persistent caching of sensitive or personalized responses unless a reviewed offline design isolates and removes data safely. Cache policy must match authentication and privacy obligations.

**Hinglish:** Sensitive PWA responses ko shared persistent cache mein default store mat karo. Required offline mode mein reviewed isolation, deletion aur authentication policy implement karo.

<a name="q395"></a>

### 395. Why is atomic deployment of HTML and chunks important?

**Advanced**

**English:** Users running a previous entry point may still request old lazy chunks. Keep versioned assets available during rollout and ensure HTML points to a complete new build; handle failed lazy loads with an appropriate recovery path.

**Hinglish:** New HTML compatible hashed chunks ko reference kare aur existing users ke old chunks rollout ke dauran available rahein. Partial deployment se lazy-load failure aa sakta hai.

<a name="q396"></a>

### 396. After deployment a lazy route fails with chunk-load errors. How would you diagnose?

**Scenario**

**English:** Check stale entry HTML, service worker versioning, deleted chunks and CDN availability. Restore compatible assets and correct deployment/cache policy rather than merely telling users to clear all browser data.

**Hinglish:** Lazy chunk deployment ke baad fail ho to stale HTML, service worker version, deleted assets aur CDN access check karo. Cache/deployment fix karo, user se blindly clear-all mat karwao.

<a name="q397"></a>

### 397. A signal-based search feature performs full sorting on each keystroke. What optimizations fit?

**Scenario**

**English:** Separate sorted data from the query so sorting happens only when its source changes. Debounce input with RxJS's debounceTime or, if evaluating an experimental API, Angular 22's debounced signal resource; its pending value may be the last resolved one. Measure CPU/latency and consider paging or workers.

**Hinglish:** Search input har keystroke par sort kare to sorted list separately derive karo. RxJS debounceTime stable option hai; Angular 22 debounced signal resource experimental hai.

<a name="q398"></a>

### 398. An app becomes slower each time a component is opened. What do you investigate?

**Scenario**

**English:** Capture memory and performance snapshots across repeated mounts, look for retained DOM, listeners, subscriptions and timers. Verify teardown effects and state reuse; compare same interaction over several cycles.

**Hinglish:** Repeated component open par memory slow ho to heap snapshots aur performance trace compare karo. Retained DOM, listeners, timers, subscriptions aur teardown inspect karo.

<a name="q399"></a>

### 399. How do you distinguish compile-time optimization from runtime optimization?

**Advanced**

**English:** Build optimization reduces delivered bytes and initialization costs; runtime optimization reduces work during real interactions. A smaller initial chunk can still render slowly, so measure each dimension separately.

**Hinglish:** Build optimization delivered bytes/startup cost reduce karti hai; runtime optimization real interactions ke work ko. Smaller bundle ka matlab faster interaction guaranteed nahi.

<a name="q400"></a>

### 400. A performance PR reduces screenshots by removing accessible labels and focus indicators. Is it acceptable?

**Scenario**

**English:** No. Preserve semantic and accessibility contracts, then optimize avoidable scripting, layout or bytes. Include representative keyboard flows in regression tests to catch harmful trade-offs.

**Hinglish:** Accessible labels/focus indicators remove karke performance improve karna valid trade-off nahi. Avoidable scripting/layout optimize karo aur keyboard regression tests rakho.
