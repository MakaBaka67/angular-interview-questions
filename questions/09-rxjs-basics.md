# 09. RxJS fundamentals and operators

[Return to index](../README.md) · 25 questions

Official reading: [observable](https://rxjs.dev/guide/observable) · [operators](https://rxjs.dev/guide/operators) · [subject](https://rxjs.dev/guide/subject) · [rxjs-interop](https://angular.dev/ecosystem/rxjs-interop)

<a name="q201"></a>

### 201. What is an Observable?

**Beginner**

It models a source of values and terminal notifications over time. Subscription starts observation and may start work depending on the producer; teardown can release resources when unsubscribed.

<a name="q202"></a>

### 202. How is an Observable different from a Promise?

**Beginner**

A promise settles once and normally represents already-started asynchronous work. An observable can emit multiple values, may defer work until subscription, and offers explicit teardown.

<a name="q203"></a>

### 203. What is a cold observable?

**Beginner**

Each subscription commonly creates its own execution, so subscribing twice may duplicate work. HttpClient requests are cold by default; deliberately share when one execution should serve multiple consumers.

<a name="q204"></a>

### 204. What is a hot observable?

**Beginner**

The producer's lifetime is not tied to each individual subscriber, for example a shared event subject. Late subscribers may miss earlier values unless the source retains or replays them.

<a name="q205"></a>

### 205. What is a Subject?

**Beginner**

A Subject is both observer and observable, allowing explicit next/error/complete and multicasting to subscribed observers. Keep writable subjects private when exposing feature state.

<a name="q206"></a>

### 206. How does BehaviorSubject differ from Subject?

**Intermediate**

It stores an initial/current value and immediately emits it to new subscribers while active. The current value is useful for state streams; do not assume every subscriber should be allowed to call next.

<a name="q207"></a>

### 207. How is ReplaySubject different from BehaviorSubject?

**Intermediate**

It retains previously emitted values within a configured buffer size and time window and replays them to late subscribers, without requiring an initial value. Configure bounded retention rather than accepting an indefinitely growing buffer.

<a name="q208"></a>

### 208. When would AsyncSubject be useful?

**Intermediate**

It emits the most recent value only when the source completes, if a value exists. It models completion-dependent final results differently from continuously updating state.

<a name="q209"></a>

### 209. What is the role of pipe()?

**Intermediate**

It composes operators into a new observable without mutating the original source. Each operator transforms or manages notifications and subscription lifecycles.

<a name="q210"></a>

### 210. How do map and tap differ?

**Intermediate**

map transforms each value into a new output value; tap performs intended side effects while leaving the stream's values unchanged. Avoid mutation inside tap when consumers expect immutable objects.

<a name="q211"></a>

### 211. What does filter do?

**Intermediate**

It passes only values accepted by a predicate. A type-guard predicate can narrow output types, useful before mapping optional values.

<a name="q212"></a>

### 212. How do take and first differ?

**Intermediate**

take(n) completes after at most n values; first selects the first matching value and may error if the source completes without one unless a default is supplied.

<a name="q213"></a>

### 213. What is distinctUntilChanged useful for?

**Intermediate**

It suppresses adjacent equal emissions, commonly reducing duplicated search queries. It does not remove all historical duplicates; customize comparison carefully for object values.

<a name="q214"></a>

### 214. How does scan differ from reduce?

**Intermediate**

scan emits accumulated state as inputs arrive, while reduce emits its final accumulator when the source completes. A long-lived UI stream usually needs scan rather than awaiting completion.

<a name="q215"></a>

### 215. What is startWith?

**Intermediate**

It prepends specified initial emissions per subscription, allowing a view to show an initial state or a combineLatest group to emit after all sources provide values.

<a name="q216"></a>

### 216. What is debounceTime used for?

**Intermediate**

It waits for a quiet period and emits the latest value in a burst. It suits type-ahead input; use another timing operator if periodic updates are needed during uninterrupted activity.

<a name="q217"></a>

### 217. How does throttleTime differ from debounceTime?

**Intermediate**

Throttle limits emissions during windows according to leading/trailing settings; debounce waits for silence. Choose based on interaction requirements, not simply reducing event counts.

<a name="q218"></a>

### 218. What does auditTime do?

**Intermediate**

It emits the latest value after a time window starting in response to a value. It can cap rapid UI updates while still letting the latest observed position be delivered.

<a name="q219"></a>

### 219. Why use finalize?

**Intermediate**

It invokes cleanup when an observable completes, errors or is unsubscribed. Use it for lifecycle-bound bookkeeping; be careful with independent requests sharing a single loading flag.

<a name="q220"></a>

### 220. What is the purpose of catchError?

**Intermediate**

It transforms an error into a replacement observable or rethrows it. Placement determines how much of a larger composed stream ends; inner handling can let future user events continue.

<a name="q221"></a>

### 221. A search stream stops permanently after one request fails. What might be wrong?

**Scenario**

catchError may be outside the request-flattening operator, completing the outer stream after the fallback. Handle recoverable errors in each inner request and keep the outer interaction stream alive.

<a name="q222"></a>

### 222. How does an RxJS Subscription end?

**Intermediate**

Completion and error terminate it, while explicit unsubscribe invokes teardown without emitting a completion notification to that observer. Manage long-lived streams with lifecycle cleanup.

<a name="q223"></a>

### 223. What is takeUntilDestroyed for?

**Intermediate**

Angular's RxJS interop operator completes observation when the relevant DestroyRef is destroyed. Use it for manual component-owned subscriptions and pass a DestroyRef explicitly outside an active injection context.

<a name="q224"></a>

### 224. Why not convert all observables into promises?

**Advanced**

Doing so discards multi-emission behavior, synchronous cancellation handles and operator composition. Use firstValueFrom or lastValueFrom only when a one-value or completion-based contract is intentional and bounded.

<a name="q225"></a>

### 225. A shared BehaviorSubject stays alive after leaving a feature. Is it necessarily a leak?

**Scenario**

No: lifecycle depends on ownership and retained references. Investigate subscriptions, timers and captured resources; a deliberate root service may live for the app, while local consumers must release themselves.
