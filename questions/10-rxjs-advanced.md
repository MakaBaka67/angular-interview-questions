# 10. RxJS concurrency, sharing and debugging

[Return to index](../README.md) · 25 questions

Official reading: [operators](https://rxjs.dev/guide/operators) · [shareReplay](https://rxjs.dev/api/operators/shareReplay) · [scheduler](https://rxjs.dev/guide/scheduler) · [making-requests](https://angular.dev/guide/http/making-requests)

<a name="q226"></a>

### 226. When is switchMap a suitable choice?

**Intermediate**

It subscribes to the newest inner observable and unsubscribes the previous one. This matches type-ahead results where old queries are irrelevant; it may be inappropriate for writes that must all finish.

<a name="q227"></a>

### 227. When is concatMap a suitable choice?

**Intermediate**

It processes inner observables sequentially in input order, providing a controlled queue. A long-lived or non-completing inner stream can block subsequent items, so bound work appropriately.

<a name="q228"></a>

### 228. When is mergeMap a suitable choice?

**Intermediate**

It runs multiple inner subscriptions concurrently, with optional concurrency limiting. Results can arrive out of order; use it for independent work rather than order-sensitive writes.

<a name="q229"></a>

### 229. When is exhaustMap a suitable choice?

**Intermediate**

It ignores new source emissions while an active inner observable runs. It can suppress repeated form submits during a request, but ignored actions should be intentional and visible to users.

<a name="q230"></a>

### 230. How can combineLatest derive a view model?

**Intermediate**

It emits tuples when any source changes after each source has emitted at least once. Add meaningful initial values where a source may otherwise never produce a value.

<a name="q231"></a>

### 231. What is forkJoin designed for?

**Intermediate**

It waits for every source to complete and emits one result with each source's latest value, provided each emitted at least once. In RxJS 7 an empty-completing input prevents a combined emission; a non-completing stream prevents the result, and an error normally terminates the combined operation.

<a name="q232"></a>

### 232. What does zip do in comparison with combineLatest?

**Intermediate**

zip matches corresponding emissions by index, potentially buffering faster inputs. combineLatest combines the latest available value per input whenever one changes; select based on domain semantics.

<a name="q233"></a>

### 233. What is withLatestFrom useful for?

**Intermediate**

Only the primary source triggers new combined emissions, using the latest companion values after they have initialized. An example is a submit action paired with current filter state.

<a name="q234"></a>

### 234. How does merge differ from concat?

**Intermediate**

merge subscribes to sources concurrently and interleaves notifications; concat subscribes sequentially after each previous source completes. Both preserve each individual source's emission order.

<a name="q235"></a>

### 235. What is a multicast observable?

**Intermediate**

It shares an underlying execution with multiple consumers. Operators such as share coordinate subscription/reference behavior; a Subject can also distribute explicit emissions.

<a name="q236"></a>

### 236. What should be considered when using shareReplay?

**Advanced**

Specify buffer size and refCount deliberately; sharing can prevent duplicate requests and replay latest values, but retained values or long-lived sources may consume memory. Define invalidation and reset policy for caches.

<a name="q237"></a>

### 237. Why can refCount matter for shared streams?

**Advanced**

It determines whether a shared subscription with no downstream observers keeps running or disconnects according to operator configuration. Choose based on whether work must persist when all views leave.

<a name="q238"></a>

### 238. How do you use retry responsibly?

**Intermediate**

Retry a bounded number of transient failures with suitable delay or backoff, and only repeat unsafe operations if idempotency is guaranteed. Authentication and validation failures generally require a different response.

<a name="q239"></a>

### 239. What does timeout provide for a stream?

**Intermediate**

It reports a timeout or switches to a configured fallback when specified timing limits are missed. Combine it with user-friendly error states and cancel obsolete work; it does not fix the underlying server.

<a name="q240"></a>

### 240. What is an RxJS scheduler?

**Intermediate**

It controls when scheduled actions are executed, allowing timing and execution context to be modeled. It is not a parallel worker by itself; virtual scheduler tests can avoid unreliable real-time sleeps.

<a name="q241"></a>

### 241. How do subscribeOn and observeOn differ?

**Advanced**

subscribeOn schedules the subscription side of observable work, while observeOn schedules downstream notifications. Neither turns CPU-heavy processing into another thread automatically.

<a name="q242"></a>

### 242. What is a higher-order observable?

**Advanced**

It emits observables as its values. Flattening operators define how inner subscriptions overlap, cancel or queue; choose by the intended request/state semantics.

<a name="q243"></a>

### 243. A profile edit autosave must preserve ordering. Which operator fits and why?

**Scenario**

concatMap queues writes in order, but ensure queue growth is bounded and consider dropping intermediate edits only when the server protocol permits it. Add version/revision handling for concurrent edits from other clients.

<a name="q244"></a>

### 244. A payment button double-submits. Is exhaustMap enough?

**Scenario**

It can ignore multiple clicks while one stream is active, but payments require server-side idempotency and a clear pending state. A refresh or network retry can still submit again.

<a name="q245"></a>

### 245. A dashboard never displays despite several successful emissions. Why might forkJoin be wrong?

**Scenario**

One source may be a long-lived subject that never completes. Use combineLatest for continuously updated state or take a bounded emission where final-value semantics truly apply.

<a name="q246"></a>

### 246. Two components call the same GET method; server logs two requests. What approach solves it?

**Scenario**

Place sharing at the service/request-cache boundary and reuse the same observable instance when appropriate. Merely applying shareReplay separately on each new call creates separate executions.

<a name="q247"></a>

### 247. How can you test cancellation without depending on network timing?

**Advanced**

Use RxJS TestScheduler marble tests or controllable fake observables and assert subscription/unsubscription. For HTTP integration, test outstanding requests and cancellation behavior separately.

<a name="q248"></a>

### 248. Why avoid nested subscribe calls?

**Intermediate**

They obscure error propagation, cancellation and ordering and easily leak inner subscriptions. Compose higher-order operators and keep one clear lifecycle boundary unless a deliberate imperative subscription is needed.

<a name="q249"></a>

### 249. Where should catchError and finalize sit in a composed type-ahead?

**Advanced**

Handle each request's recoverable error inside the switched inner observable so new inputs continue. Attach cleanup at the scope whose lifecycle it represents; avoid turning every old cancellation into a visible error.

<a name="q250"></a>

### 250. A shared cache returns yesterday's user profile after logout. How would you fix it?

**Scenario**

Partition or invalidate caches by verified user/session identity and avoid retaining authenticated data after logout. Ensure subscribers receive fresh state and network responses from older sessions cannot overwrite current state.
