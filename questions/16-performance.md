# 16. Performance, deferrable views, builds and PWA

[Return to index](../README.md) · 25 questions

Additional reading: [debounced signals (experimental)](https://angular.dev/guide/signals/debounced)

Official reading: [defer](https://angular.dev/guide/templates/defer) · [image-optimization](https://angular.dev/guide/image-optimization) · [build](https://angular.dev/tools/cli/build) · [service-workers](https://angular.dev/ecosystem/service-workers)

<a name="q376"></a>

### 376. What is code splitting?

**Beginner**

It divides code into separately loadable chunks based on dynamic boundaries such as lazy routes. Users can fetch needed code first without loading every feature at startup.

<a name="q377"></a>

### 377. How do deferrable views differ from lazy routes?

**Intermediate**

A defer block can postpone loading/rendering a portion of an existing route's template. Lazy routing defers a larger navigational feature; both can reduce startup cost if dependencies are eligible for splitting.

<a name="q378"></a>

### 378. What can trigger an @defer block?

**Intermediate**

Supported triggers include combinations of idle, viewport, interaction, hover, timer, immediate or a when expression. Match triggers to user need and test keyboard/accessibility behavior.

<a name="q379"></a>

### 379. What is a defer placeholder?

**Intermediate**

It renders while the deferred main content has not loaded. Use lightweight, stable-layout and accessible placeholder content that does not unexpectedly jump or hide essential text.

<a name="q380"></a>

### 380. How do defer loading and error blocks improve experience?

**Intermediate**

Loading communicates pending deferred dependency retrieval; error provides a fallback if loading fails. Choose meaningful messages and retries according to the feature, not a blank layout.

<a name="q381"></a>

### 381. Why might a deferred component still appear in the eager bundle?

**Intermediate**

It may be referenced eagerly outside a defer boundary or not meet lazy dependency criteria. Inspect actual generated chunks and imports rather than inferring splitting from template syntax alone.

<a name="q382"></a>

### 382. What does prefetching deferred dependencies change?

**Intermediate**

It can fetch dependencies before the display trigger so the feature arrives sooner on demand. Extra speculative bandwidth may hurt limited connections; tune with measured usage.

<a name="q383"></a>

### 383. What is NgOptimizedImage designed to improve?

**Intermediate**

It supplies image-loading and sizing guidance optimized for web performance, including priority/LCP handling and responsive configuration. Use explicit dimensions and appropriate loading settings rather than marking every image as priority.

<a name="q384"></a>

### 384. Why should a team track Largest Contentful Paint?

**Intermediate**

It measures when the largest relevant content item becomes visible in a viewport. Investigate critical CSS, image loading, server latency and render work; one lab run does not represent all real users.

<a name="q385"></a>

### 385. What are Interaction to Next Paint and Cumulative Layout Shift?

**Intermediate**

INP tracks responsiveness around user interactions; CLS reflects unexpected layout shifts. Reduce expensive callbacks and reserve layout space for dynamic assets, rather than optimizing network bytes alone.

<a name="q386"></a>

### 386. Why virtualize a list?

**Intermediate**

Render only a window of visible items rather than thousands of DOM rows simultaneously. Use suitable scrolling/layout tools and test focus restoration, variable heights and accessibility as well as performance.

<a name="q387"></a>

### 387. How do Angular CLI budgets help?

**Intermediate**

Build budgets can warn or fail based on configured asset sizes. They prevent unnoticed growth when monitored alongside user-centric measures; choose targets appropriate to the application and device audience.

<a name="q388"></a>

### 388. Why can large third-party dependencies defeat tree shaking?

**Intermediate**

Side effects, broad imports or incompatible packaging may retain unused code. Import supported entry points and inspect bundle output; do not assume a shorter source line means a smaller bundle.

<a name="q389"></a>

### 389. What is differential performance across devices?

**Intermediate**

Fast developer machines can conceal costly parsing, long tasks and memory use on low-end devices. Measure a representative mobile CPU/network and real-user data where available.

<a name="q390"></a>

### 390. What is source-map handling in production?

**Intermediate**

Source maps help debug minified code but may expose source/structure. Configure publication and access deliberately according to security and monitoring requirements; never rely on minification to conceal secrets.

<a name="q391"></a>

### 391. Why should API paging be considered for very large tables?

**Intermediate**

It limits transfer, parsing and client memory. Provide stable server sorting/filtering and clear pagination state; streaming or virtualization alone may not solve backend transfer cost.

<a name="q392"></a>

### 392. When can a Web Worker help an Angular app?

**Intermediate**

It offloads expensive CPU work such as parsing or transformations from the main thread. Transfer and serialization have costs; workers cannot access ordinary DOM directly, and support SSR fallbacks where needed.

<a name="q393"></a>

### 393. What does an Angular service worker offer?

**Intermediate**

It can cache configured app assets/data and coordinate version updates for supported HTTPS/browser deployments. It does not automatically provide correct offline semantics for every API or secure user-specific data.

<a name="q394"></a>

### 394. How should a PWA cache private responses?

**Advanced**

Default to no shared persistent caching of sensitive or personalized responses unless a reviewed offline design isolates and removes data safely. Cache policy must match authentication and privacy obligations.

<a name="q395"></a>

### 395. Why is atomic deployment of HTML and chunks important?

**Advanced**

Users running a previous entry point may still request old lazy chunks. Keep versioned assets available during rollout and ensure HTML points to a complete new build; handle failed lazy loads with an appropriate recovery path.

<a name="q396"></a>

### 396. After deployment a lazy route fails with chunk-load errors. How would you diagnose?

**Scenario**

Check stale entry HTML, service worker versioning, deleted chunks and CDN availability. Restore compatible assets and correct deployment/cache policy rather than merely telling users to clear all browser data.

<a name="q397"></a>

### 397. A signal-based search feature performs full sorting on each keystroke. What optimizations fit?

**Scenario**

Separate sorted data from the query so sorting happens only when its source changes. Debounce input with RxJS's debounceTime or, if evaluating an experimental API, Angular 22's debounced signal resource; its pending value may be the last resolved one. Measure CPU/latency and consider paging or workers.

<a name="q398"></a>

### 398. An app becomes slower each time a component is opened. What do you investigate?

**Scenario**

Capture memory and performance snapshots across repeated mounts, look for retained DOM, listeners, subscriptions and timers. Verify teardown effects and state reuse; compare same interaction over several cycles.

<a name="q399"></a>

### 399. How do you distinguish compile-time optimization from runtime optimization?

**Advanced**

Build optimization reduces delivered bytes and initialization costs; runtime optimization reduces work during real interactions. A smaller initial chunk can still render slowly, so measure each dimension separately.

<a name="q400"></a>

### 400. A performance PR reduces screenshots by removing accessible labels and focus indicators. Is it acceptable?

**Scenario**

No. Preserve semantic and accessibility contracts, then optimize avoidable scripting, layout or bytes. Include representative keyboard flows in regression tests to catch harmful trade-offs.
