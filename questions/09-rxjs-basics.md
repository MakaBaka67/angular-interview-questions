# 09. RxJS fundamentals and operators

[Return to index](../README.md) · 25 questions

Official reading: [observable](https://rxjs.dev/guide/observable) · [operators](https://rxjs.dev/guide/operators) · [subject](https://rxjs.dev/guide/subject) · [rxjs-interop](https://angular.dev/ecosystem/rxjs-interop)

<!-- VISUAL:START -->

## Visual architecture: Cold vs Hot Observable

```mermaid
flowchart LR
  C["Cold Observable"] -->|new producer per| S1["Subscriber 1 & 2"]
  H["Hot / shareReplay"] -->|shared stream| S2["Multiple Subscribers"]
```
<!-- VISUAL:END -->

<a name="q201"></a>

### 201. What is an Observable?

**Beginner**

**English:** It models a source of values and terminal notifications over time. Subscription starts observation and may start work depending on the producer; teardown can release resources when unsubscribed.

<!-- DEPTH:EN:START -->

**In practice:** An Observable is a push-based abstraction that describes a sequence over time; subscribe starts or attaches to the producer according to its design. Unsubscribe owns cancellation.

<!-- DEPTH:EN:END -->

**Practical example (conceptual diagram)**

```text
Observable → subscribe → next(value)* → complete OR error
                        unsubscribe cancels observation
```

**Expected behavior:** An observable may deliver multiple values before termination.

**Hinglish:** Observable values aur terminal error/complete notifications ka source model karta hai. Subscription work start kar sakti hai aur unsubscribe teardown enable karta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Observable multiple time-based values produce kar sakta hai; subscription lifecycle manage karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Observable multiple emissions aur terminal event support karta hai.

<a name="q202"></a>

### 202. How is an Observable different from a Promise?

**Beginner**

**English:** A promise settles once and normally represents already-started asynchronous work. An observable can emit multiple values, may defer work until subscription, and offers explicit teardown.

<!-- DEPTH:EN:START -->

**In practice:** A Promise represents one eventual result and starts eagerly once constructed. Observables can represent multiple values, lazy work and explicit subscription teardown.

<!-- DEPTH:EN:END -->

**Hinglish:** Promise ek baar settle hota hai aur work aam taur par pehle shuru ho chuka hota hai. Observable multiple emissions, lazy execution aur subscription cleanup support karta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Promise single result deta hai; Observable multiple/lazy values aur unsubscribe support karta hai.

<!-- DEPTH:HI:END -->

<a name="q203"></a>

### 203. What is a cold observable?

**Beginner**

**English:** Each subscription commonly creates its own execution, so subscribing twice may duplicate work. HttpClient requests are cold by default; deliberately share when one execution should serve multiple consumers.

<!-- DEPTH:EN:START -->

**In practice:** A cold Observable usually creates a new execution per subscriber, such as HttpClient GET. Two subscriptions can call the backend twice unless intentionally shared.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
import { defer, of } from 'rxjs';
let executions = 0;
const cold$ = defer(() => {
  executions++;
  return of('value');
});
cold$.subscribe();
cold$.subscribe();
console.log(executions);
```

**Expected behavior:** Output: 2; each subscription executes the factory. [Deterministic behavior test](../examples/bilingual-snippets.test.ts).

**Hinglish:** Cold Observable mein har subscriber independent execution paa sakta hai. HttpClient request ko do baar subscribe karoge to duplicate call ho sakti hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Cold stream har subscriber ke liye new execution kar sakta hai, duplicate API call beware.

<!-- DEPTH:HI:END -->

**Example samjho:** Cold request do subscriptions se duplicate ho sakti hai.

<a name="q204"></a>

### 204. What is a hot observable?

**Beginner**

**English:** The producer's lifetime is not tied to each individual subscriber, for example a shared event subject. Late subscribers may miss earlier values unless the source retains or replays them.

<!-- DEPTH:EN:START -->

**In practice:** A hot source can emit independently of any particular subscriber, such as a subject or shared event stream. Late subscribers may miss earlier events unless replay is configured.

<!-- DEPTH:EN:END -->

**Hinglish:** Hot producer ka lifetime individual subscription se independent ho sakta hai, jaise event stream. Late subscriber ko purani values nahi milengi jab tak replay configured na ho.

<!-- DEPTH:HI:START -->

**Aur samjho:** Hot producer subscriber se independent emit karta hai; late subscriber previous values miss kar sakta hai.

<!-- DEPTH:HI:END -->

<a name="q205"></a>

### 205. What is a Subject?

**Beginner**

**English:** A Subject is both observer and observable, allowing explicit next/error/complete and multicasting to subscribed observers. Keep writable subjects private when exposing feature state.

<!-- DEPTH:EN:START -->

**In practice:** Subject combines Observer and Observable capabilities to multicast pushed values. Encapsulate next behind a service method rather than exposing writable subjects everywhere.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const event$ = new Subject<string>();
event$.subscribe(console.log);
event$.next('saved');
```

**Expected behavior:** The existing subscriber receives saved.

**Hinglish:** Subject observer bhi hai aur Observable bhi: next/error/complete se subscribers ko notify karta hai. Feature ka writable Subject private rakhna achcha contract hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Subject broadcast karta hai; public writable subject se state uncontrolled na ho, method expose karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Subject current subscribers ko value broadcast karta hai.

<a name="q206"></a>

### 206. How does BehaviorSubject differ from Subject?

**Intermediate**

**English:** It stores an initial/current value and immediately emits it to new subscribers while active. The current value is useful for state streams; do not assume every subscriber should be allowed to call next.

<!-- DEPTH:EN:START -->

**In practice:** BehaviorSubject holds a current value and immediately provides it to new subscribers. Use a meaningful initial state rather than undefined when the consumer expects a status.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
import { BehaviorSubject } from 'rxjs';
const status = new BehaviorSubject('idle');
status.next('ready');
status.subscribe((value) => console.log(value));
```

**Expected behavior:** Output: ready, because a new subscriber receives current state. [Deterministic behavior test](../examples/bilingual-snippets.test.ts).

**Hinglish:** BehaviorSubject current/initial value rakhta hai aur active state mein naye subscriber ko immediately emit karta hai. Public consumers ko direct next access dena zaroori nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** BehaviorSubject current/latest value replay karta hai; initial state deliberate rakho.

<!-- DEPTH:HI:END -->

**Example samjho:** Latest stored value immediately milti hai.

<a name="q207"></a>

### 207. How is ReplaySubject different from BehaviorSubject?

**Intermediate**

**English:** It retains previously emitted values within a configured buffer size and time window and replays them to late subscribers, without requiring an initial value. Configure bounded retention rather than accepting an indefinitely growing buffer.

<!-- DEPTH:EN:START -->

**In practice:** ReplaySubject buffers a configurable number of previous values, useful for limited event history. Bound the buffer and consider lifecycle to prevent memory retention.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const history = new ReplaySubject<number>(2);
history.next(1);
history.next(2);
history.next(3);
history.subscribe(console.log);
```

**Expected behavior:** The late subscriber receives 2 and 3.

**Hinglish:** ReplaySubject configured count aur time window tak previous emitted values replay karta hai; initial value required nahi. Buffer bound karo taaki memory grow na ho.

<!-- DEPTH:HI:START -->

**Aur samjho:** ReplaySubject history buffer karta hai; buffer/window limit rakho.

<!-- DEPTH:HI:END -->

**Example samjho:** ReplaySubject last buffered values late subscriber ko deta hai.

<a name="q208"></a>

### 208. When would AsyncSubject be useful?

**Intermediate**

**English:** It emits the most recent value only when the source completes, if a value exists. It models completion-dependent final results differently from continuously updating state.

<!-- DEPTH:EN:START -->

**In practice:** AsyncSubject is useful when only the final completed value matters, such as a completion result observed by several consumers. It does not emit that value before completion.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const result = new AsyncSubject<number>();
result.subscribe(console.log);
result.next(1);
result.next(2);
result.complete();
```

**Expected behavior:** Only 2 is emitted, on completion.

**Hinglish:** AsyncSubject source complete hone par last emitted value deta hai, agar value exist karti hai. Continuous UI state ke bajay final completed result ke liye useful.

<!-- DEPTH:HI:START -->

**Aur samjho:** AsyncSubject complete par last value emit karta hai; progress updates ke liye nahi.

<!-- DEPTH:HI:END -->

**Example samjho:** AsyncSubject complete hone par last value deta hai.

<a name="q209"></a>

### 209. What is the role of pipe()?

**Intermediate**

**English:** It composes operators into a new observable without mutating the original source. Each operator transforms or manages notifications and subscription lifecycles.

<!-- DEPTH:EN:START -->

**In practice:** pipe composes operators into a new observable without subscribing immediately. Keep side effects at controlled boundaries and give intermediate streams clear names.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
of(1, 2, 3)
  .pipe(map((n) => n * 10))
  .subscribe(console.log);
```

**Expected behavior:** The output is 10, 20, 30.

**Hinglish:** pipe operators compose karke naya Observable banata hai. Source mutate nahi hota; transformations aur subscription lifecycle operators decide karte hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** pipe operators compose karta hai, subscribe separate; meaningful stream names aur controlled side effects rakho.

<!-- DEPTH:HI:END -->

**Example samjho:** pipe operators chain karke source transform karta hai.

<a name="q210"></a>

### 210. How do map and tap differ?

**Intermediate**

**English:** map transforms each value into a new output value; tap performs intended side effects while leaving the stream's values unchanged. Avoid mutation inside tap when consumers expect immutable objects.

<!-- DEPTH:EN:START -->

**In practice:** map transforms values, while tap observes them without changing them. Avoid modifying objects in tap because that obscures ownership and may surprise subscribers.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
of(2)
  .pipe(
    tap((n) => console.log('before', n)),
    map((n) => n * 3),
  )
  .subscribe(console.log);
```

**Expected behavior:** Logs before 2 and then 6; tap does not transform the value.

**Hinglish:** map value transform karta hai, tap side effect ke liye hai aur stream value pass through karta hai. tap ke andar shared object mutate mat karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** map transform karta hai, tap observation/logging; tap mein shared object mutate mat karo.

<!-- DEPTH:HI:END -->

**Example samjho:** tap logging karta hai, map value transform karta hai.

<a name="q211"></a>

### 211. What does filter do?

**Intermediate**

**English:** It passes only values accepted by a predicate. A type-guard predicate can narrow output types, useful before mapping optional values.

<!-- DEPTH:EN:START -->

**In practice:** Filter removes nonmatching emissions rather than altering their content. If no emission passes, downstream consumers must tolerate waiting or completion without a value.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
of(1, 2, 3, 4)
  .pipe(filter((n) => n % 2 === 0))
  .subscribe(console.log);
```

**Expected behavior:** Only 2 and 4 are emitted.

**Hinglish:** filter predicate true hone wali values hi pass karta hai. Type guard predicate se result type bhi narrow ho sakta hai, jaise undefined values hataana.

<!-- DEPTH:HI:START -->

**Aur samjho:** filter false values skip karta hai; all filtered-out case downstream handle kare.

<!-- DEPTH:HI:END -->

**Example samjho:** filter condition true wali values pass karta hai.

<a name="q212"></a>

### 212. How do take and first differ?

**Intermediate**

**English:** take(n) completes after at most n values; first selects the first matching value and may error if the source completes without one unless a default is supplied.

<!-- DEPTH:EN:START -->

**In practice:** Use take(1) when no result is acceptable; first() without a default signals an error if completion occurs before a match. This distinction matters in empty API or selection streams.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
EMPTY.pipe(take(1)).subscribe({ complete: () => console.log('done') });
EMPTY.pipe(first()).subscribe({ error: (e) => console.log(e.name) });
```

**Expected behavior:** take completes without value; first reports EmptyError.

**Hinglish:** take(n) maximum n emissions ke baad complete karta hai. first matching value leta hai aur empty completion par default na ho to error de sakta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** take empty stream pe complete, first default na ho to EmptyError; desired contract choose karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Empty stream par take complete, first default na ho to error.

<a name="q213"></a>

### 213. What is distinctUntilChanged useful for?

**Intermediate**

**English:** It suppresses adjacent equal emissions, commonly reducing duplicated search queries. It does not remove all historical duplicates; customize comparison carefully for object values.

<!-- DEPTH:EN:START -->

**In practice:** distinctUntilChanged suppresses adjacent equivalent values only. For form objects use a meaningful comparator or map to a stable primitive before comparing.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
of(1, 1, 2, 2, 1).pipe(distinctUntilChanged()).subscribe(console.log);
```

**Expected behavior:** Output is 1, 2, 1; only adjacent duplicates are suppressed.

**Hinglish:** distinctUntilChanged sirf consecutive equal emissions suppress karta hai, history ke sab duplicates nahi. Object equality comparator carefully define karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Consecutive duplicates skip hote hain; object compare mein stable key/comparator use karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Same consecutive value skip hoti hai, nonconsecutive nahi.

<a name="q214"></a>

### 214. How does scan differ from reduce?

**Intermediate**

**English:** scan emits accumulated state as inputs arrive, while reduce emits its final accumulator when the source completes. A long-lived UI stream usually needs scan rather than awaiting completion.

<!-- DEPTH:EN:START -->

**In practice:** scan emits intermediate accumulations, helpful for reducers or running totals, whereas reduce emits only on completion. Infinite streams never deliver reduce's final result.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
import { of, scan, reduce } from 'rxjs';
of(2, 3, 4)
  .pipe(scan((sum, n) => sum + n, 0))
  .subscribe(console.log);
of(2, 3, 4)
  .pipe(reduce((sum, n) => sum + n, 0))
  .subscribe(console.log);
```

**Expected behavior:** scan emits 2, 5, 9; reduce emits 9 once. [Deterministic behavior test](../examples/bilingual-snippets.test.ts).

**Hinglish:** scan har input ke saath accumulated value emit karta hai; reduce final result source complete hone par deta hai. Long-lived UI state mein scan useful hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** scan running state emit karta hai, reduce complete par final total; infinite stream mein reduce emit nahi karega.

<!-- DEPTH:HI:END -->

**Example samjho:** Running total aur final total ka difference.

<a name="q215"></a>

### 215. What is startWith?

**Intermediate**

**English:** It prepends specified initial emissions per subscription, allowing a view to show an initial state or a combineLatest group to emit after all sources provide values.

<!-- DEPTH:EN:START -->

**In practice:** startWith gives consumers a deliberate initial value before the source emits. Model it as a typed loading/default state that cannot be confused with real data.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
of('loaded').pipe(startWith('loading')).subscribe(console.log);
```

**Expected behavior:** Outputs loading before loaded.

**Hinglish:** startWith har subscription mein specified initial emissions prepend karta hai. Loading state ya combineLatest ko required starting value dene ke liye useful.

<!-- DEPTH:HI:START -->

**Aur samjho:** startWith initial loading/default state emit karta hai; real data se distinguish karo.

<!-- DEPTH:HI:END -->

**Example samjho:** startWith initial emission deta hai.

<a name="q216"></a>

### 216. What is debounceTime used for?

**Intermediate**

**English:** It waits for a quiet period and emits the latest value in a burst. It suits type-ahead input; use another timing operator if periodic updates are needed during uninterrupted activity.

<!-- DEPTH:EN:START -->

**In practice:** Debounce waits for silence after rapid input, making it useful for searches. Combine with distinctUntilChanged and switchMap to reduce duplicate and stale network work.

<!-- DEPTH:EN:END -->

**Practical example (conceptual diagram)**

```text
time(ms):   0    100    200                   500
keystrokes: a     ab     abc
debounce 300:                                  abc
```

**Expected behavior:** Only the final value emits after 300 ms of silence.

**Hinglish:** debounceTime quiet duration ke baad latest value emit karta hai. Type-ahead ke liye fit, par continuously moving events mein periodic update chahiye to different timing operator choose karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Typing pause par debounce query emit kare; distinct/switchMap se unnecessary request kam.

<!-- DEPTH:HI:END -->

**Example samjho:** Typing rukne ke 300 ms baad last query emit hoti hai.

<a name="q217"></a>

### 217. How does throttleTime differ from debounceTime?

**Intermediate**

**English:** Throttle limits emissions during windows according to leading/trailing settings; debounce waits for silence. Choose based on interaction requirements, not simply reducing event counts.

<!-- DEPTH:EN:START -->

**In practice:** Throttle limits emissions per window and often responds immediately; debounce waits until input settles. Choose according to whether immediate responsiveness or final intent matters.

<!-- DEPTH:EN:END -->

**Practical example (conceptual diagram)**

```text
events:       a  b  c    d
throttle:     a          d  (default leading window)
debounce:           c        d  (after quiet periods)
```

**Expected behavior:** Throttle limits leading emissions; debounce waits for silence.

**Hinglish:** throttleTime window ke andar leading/trailing rules se emissions limit karta hai. debounce silence ka wait karta hai; UX ke hisaab se selection karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Throttle frequent event limit karta hai, debounce quiet period wait karta hai; use case ke hisaab se select karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Throttle interval mein limit karta hai; debounce typing rukne ka wait.

<a name="q218"></a>

### 218. What does auditTime do?

**Intermediate**

**English:** It emits the latest value after a time window starting in response to a value. It can cap rapid UI updates while still letting the latest observed position be delivered.

<!-- DEPTH:EN:START -->

**In practice:** Audit emits the most recent value after a fixed window closes, useful when displaying periodic sampled state. It differs from leading throttle, which usually emits the first event.

<!-- DEPTH:EN:END -->

**Hinglish:** auditTime value aane par time window shuru karta hai, phir latest observed value emit karta hai. Frequent scroll/position updates limit karne mein useful.

<!-- DEPTH:HI:START -->

**Aur samjho:** auditTime window ke end par latest value deta hai, leading throttle pehla value.

<!-- DEPTH:HI:END -->

<a name="q219"></a>

### 219. Why use finalize?

**Intermediate**

**English:** It invokes cleanup when an observable completes, errors or is unsubscribed. Use it for lifecycle-bound bookkeeping; be careful with independent requests sharing a single loading flag.

<!-- DEPTH:EN:START -->

**In practice:** finalize runs on completion, error or unsubscription, making it a good cleanup location. It must not assume every termination means a successful server response.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
of(1)
  .pipe(finalize(() => console.log('cleanup')))
  .subscribe(console.log);
```

**Expected behavior:** Logs 1 and then cleanup on termination.

**Hinglish:** finalize completion, error aur unsubscription par cleanup chalata hai. Independent requests shared loading flag use kar rahe hon to counter/ownership carefully manage karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** finalize cleanup sab termination par karta hai; success flag alag manage karo.

<!-- DEPTH:HI:END -->

**Example samjho:** finalize termination ya unsubscribe par cleanup karta hai.

<a name="q220"></a>

### 220. What is the purpose of catchError?

**Intermediate**

**English:** It transforms an error into a replacement observable or rethrows it. Placement determines how much of a larger composed stream ends; inner handling can let future user events continue.

<!-- DEPTH:EN:START -->

**In practice:** catchError replaces a failing source with a new stream or rethrows. Decide at the correct nesting level to keep subsequent user events alive.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
throwError(() => new Error('offline'))
  .pipe(catchError(() => of('fallback')))
  .subscribe(console.log);
```

**Expected behavior:** The error is replaced with fallback.

**Hinglish:** catchError failing stream ko replacement Observable mein map ya error rethrow karta hai. Outer/inner placement determine karti hai ki future actions continue honge ya nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** catchError recovery observable deta hai; placement galat ho to outer stream permanently end ho sakti hai.

<!-- DEPTH:HI:END -->

**Example samjho:** catchError alternate Observable return karta hai.

<a name="q221"></a>

### 221. A search stream stops permanently after one request fails. What might be wrong?

**Scenario**

**English:** catchError may be outside the request-flattening operator, completing the outer stream after the fallback. Handle recoverable errors in each inner request and keep the outer interaction stream alive.

<!-- DEPTH:EN:START -->

**In practice:** An outer catchError returning of(fallback) completes the entire search pipeline after one failure. Catch inside switchMap so only that request fails and future queries continue.

<!-- DEPTH:EN:END -->

**Practical example (exercise excerpt)**

```typescript
import { Subject, defer, of, switchMap, catchError } from 'rxjs';
const input$ = new Subject<string>();
input$
  .pipe(
    switchMap((q) =>
      defer(() => {
        if (q === 'bad') throw Error('failure');
        return of(q);
      }).pipe(catchError(() => of('try again'))),
    ),
  )
  .subscribe(console.log);
input$.next('bad');
input$.next('Angular');
```

**Expected behavior:** Output: try again, then Angular. See [tested search implementation](../examples/search.ts). [Deterministic behavior test](../examples/bilingual-snippets.test.ts).

**Hinglish:** Ek request fail hone par outer stream permanently complete ho jaye to catchError placement check karo. Recoverable error ko inner request mein handle karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Error inner request mein catch karo; outer search stream future queries accept karti rahe.

<!-- DEPTH:HI:END -->

**Example samjho:** Inner error handle hone ke baad search stream alive rehti hai.

<a name="q222"></a>

### 222. How does an RxJS Subscription end?

**Intermediate**

**English:** Completion and error terminate it, while explicit unsubscribe invokes teardown without emitting a completion notification to that observer. Manage long-lived streams with lifecycle cleanup.

<!-- DEPTH:EN:START -->

**In practice:** Subscriptions can end on complete, error or explicit unsubscribe. Long-lived event sources may never complete, so the subscriber must terminate at the correct lifecycle boundary.

<!-- DEPTH:EN:END -->

**Hinglish:** Complete/error subscription terminate karte hain. Explicit unsubscribe teardown chalata hai, observer ko complete notification emit nahi karta.

<!-- DEPTH:HI:START -->

**Aur samjho:** Observable complete/error/unsubscribe se end hota hai; long-lived source ka teardown important hai.

<!-- DEPTH:HI:END -->

<a name="q223"></a>

### 223. What is takeUntilDestroyed for?

**Intermediate**

**English:** Angular's RxJS interop operator completes observation when the relevant DestroyRef is destroyed. Use it for manual component-owned subscriptions and pass a DestroyRef explicitly outside an active injection context.

<!-- DEPTH:EN:START -->

**In practice:** The operator ties subscription teardown to Angular DestroyRef. Pass a captured DestroyRef explicitly when calling outside a valid injection context.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
// Inside a component injection context
this.events$.pipe(takeUntilDestroyed()).subscribe((event) => this.handle(event));
```

**Expected behavior:** The subscription completes when its context is destroyed.

**Hinglish:** takeUntilDestroyed relevant DestroyRef destruction par observation complete karta hai. Injection context na ho to DestroyRef explicitly pass karo, manual component subscription ke liye useful hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** takeUntilDestroyed component lifetime follow karta hai; outside context explicit DestroyRef pass karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Component destroy par subscription automatically end hoti hai.

<a name="q224"></a>

### 224. Why not convert all observables into promises?

**Advanced**

**English:** Doing so discards multi-emission behavior, synchronous cancellation handles and operator composition. Use firstValueFrom or lastValueFrom only when a one-value or completion-based contract is intentional and bounded.

<!-- DEPTH:EN:START -->

**In practice:** Promises are convenient for one eventual value, but converting a stream loses repeated emissions and some cancellation semantics. Choose firstValueFrom only for suitable bounded sources.

<!-- DEPTH:EN:END -->

**Hinglish:** Promise conversion se multi-emission values, cancellation handle aur operator composition lose ho sakte hain. Bounded first/final value contract ho tab firstValueFrom/lastValueFrom use karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Observable ke live values/cancellation lose ho sakte hain; bounded single result ke liye conversion karo.

<!-- DEPTH:HI:END -->

<a name="q225"></a>

### 225. A shared BehaviorSubject stays alive after leaving a feature. Is it necessarily a leak?

**Scenario**

**English:** No: lifecycle depends on ownership and retained references. Investigate subscriptions, timers and captured resources; a deliberate root service may live for the app, while local consumers must release themselves.

<!-- DEPTH:EN:START -->

**In practice:** A root subject staying alive may be intentional, but disposed components must unsubscribe and sensitive account data must be cleared on logout. Inspect retained consumers and values.

<!-- DEPTH:EN:END -->

**Hinglish:** Root service BehaviorSubject ka app-lifetime hona automatic memory leak nahi. Actual retained subscriptions, timers aur resources inspect karo; local consumers destroy par unsubscribe karein.

<!-- DEPTH:HI:START -->

**Aur samjho:** Root subject retention intentional ho sakta hai; destroyed subscribers aur logout data cleanup check karo.

<!-- DEPTH:HI:END -->
