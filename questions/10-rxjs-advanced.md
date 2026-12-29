# 10. RxJS concurrency, sharing and debugging

[Return to index](../README.md) · 25 questions

Official reading: [operators](https://rxjs.dev/guide/operators) · [shareReplay](https://rxjs.dev/api/operators/shareReplay) · [scheduler](https://rxjs.dev/guide/scheduler) · [making-requests](https://angular.dev/guide/http/making-requests)

<a name="q226"></a>

### 226. When is switchMap a suitable choice?

**Intermediate**

**English:** It subscribes to the newest inner observable and unsubscribes the previous one. This matches type-ahead results where old queries are irrelevant; it may be inappropriate for writes that must all finish.

**Practical example (exercise excerpt)**

```typescript
import { Subject, delay, of, switchMap } from 'rxjs';
const query$ = new Subject<string>();
query$.pipe(switchMap((q) => of(q).pipe(delay(100)))).subscribe(console.log);
query$.next('old');
query$.next('new');
```

**Expected behavior:** Only new is emitted after the delay. See [virtual-time cancellation test](../examples/search.test.ts).

**Hinglish:** switchMap newer query par previous inner subscription cancel karta hai. Type-ahead mein latest result chahiye; har write complete karni ho to ye wrong choice ho sakta hai.

**Example samjho:** Purani inner subscription cancel hoti hai.

<a name="q227"></a>

### 227. When is concatMap a suitable choice?

**Intermediate**

**English:** It processes inner observables sequentially in input order, providing a controlled queue. A long-lived or non-completing inner stream can block subsequent items, so bound work appropriately.

**Practical example (illustrative excerpt)**

```typescript
of(1, 2)
  .pipe(concatMap((n) => of(n * 10).pipe(delay(10))))
  .subscribe(console.log);
```

**Expected behavior:** Outputs 10 then 20; inner streams are queued in order.

**Hinglish:** concatMap inner operations input order mein sequentially process karta hai. Ek non-completing request poori queue block kar sakti hai, time/size bounds define karo.

**Example samjho:** concatMap har inner complete hone ke baad next start karta hai.

<a name="q228"></a>

### 228. When is mergeMap a suitable choice?

**Intermediate**

**English:** It runs multiple inner subscriptions concurrently, with optional concurrency limiting. Results can arrive out of order; use it for independent work rather than order-sensitive writes.

**Practical example (illustrative excerpt)**

```typescript
of(1, 2)
  .pipe(mergeMap((n) => of(n).pipe(delay(n === 1 ? 30 : 5))))
  .subscribe(console.log);
```

**Expected behavior:** Likely emits 2 before 1 because both run concurrently.

**Hinglish:** mergeMap multiple inner tasks parallel concurrency mein subscribe karta hai. Completion out of order ho sakti hai; independent work mein useful, strict order writes mein nahi.

**Example samjho:** mergeMap parallel work allow karta hai; order guaranteed nahi.

<a name="q229"></a>

### 229. When is exhaustMap a suitable choice?

**Intermediate**

**English:** It ignores new source emissions while an active inner observable runs. It can suppress repeated form submits during a request, but ignored actions should be intentional and visible to users.

**Practical example (conceptual diagram)**

```text
clicks:    a b c      d
inner a:   |---------|
inner d:             |----|
accepted:  a          d
```

**Expected behavior:** Clicks b and c are ignored while the first inner operation is active.

**Hinglish:** exhaustMap active request ke dauran naye emissions ignore karta hai. Repeated submit click rok sakta hai, par ignored user action ka UX clear hona chahiye.

**Example samjho:** Active operation ke beech exhaustMap new trigger ignore karta hai.

<a name="q230"></a>

### 230. How can combineLatest derive a view model?

**Intermediate**

**English:** It emits tuples when any source changes after each source has emitted at least once. Add meaningful initial values where a source may otherwise never produce a value.

**Practical example (illustrative excerpt)**

```typescript
import { BehaviorSubject, combineLatest } from 'rxjs';
const term$ = new BehaviorSubject('angular');
const page$ = new BehaviorSubject(1);
combineLatest([term$, page$]).subscribe(console.log);
page$.next(2);
```

**Expected behavior:** Output: ['angular',1], then ['angular',2]. [Deterministic behavior test](../examples/bilingual-snippets.test.ts).

**Hinglish:** combineLatest sab sources ke at least ek value emit karne ke baad kisi bhi source change par latest combined tuple deta hai. Missing initial value se UI ruk sakti hai.

**Example samjho:** Dono sources initialize hone ke baad latest combination milta hai.

<a name="q231"></a>

### 231. What is forkJoin designed for?

**Intermediate**

**English:** It waits for every source to complete and emits one result with each source's latest value, provided each emitted at least once. In RxJS 7 an empty-completing input prevents a combined emission; a non-completing stream prevents the result, and an error normally terminates the combined operation.

**Practical example (illustrative excerpt)**

```typescript
forkJoin({ user: of('Asha'), count: of(1, 2) }).subscribe(console.log);
```

**Expected behavior:** Emits once with user Asha and count 2, after completion.

**Hinglish:** forkJoin sab sources complete hone ke baad latest values ek baar emit karta hai. RxJS 7 mein empty completion result rok sakti hai, infinite stream bhi wait karwati hai.

**Example samjho:** forkJoin completed sources ki last values combine karta hai.

<a name="q232"></a>

### 232. What does zip do in comparison with combineLatest?

**Intermediate**

**English:** zip matches corresponding emissions by index, potentially buffering faster inputs. combineLatest combines the latest available value per input whenever one changes; select based on domain semantics.

**Practical example (illustrative excerpt)**

```typescript
zip(of(1, 2), of('a', 'b', 'c')).subscribe(console.log);
```

**Expected behavior:** Emits [1,'a'] and [2,'b']; the unpaired c is unused.

**Hinglish:** zip corresponding emission numbers match karta hai aur fast stream values buffer kar sakta hai. combineLatest har change par latest values combine karta hai.

**Example samjho:** zip emission pairs position ke hisaab se banata hai.

<a name="q233"></a>

### 233. What is withLatestFrom useful for?

**Intermediate**

**English:** Only the primary source triggers new combined emissions, using the latest companion values after they have initialized. An example is a submit action paired with current filter state.

**Practical example (illustrative excerpt)**

```typescript
const settings$ = new BehaviorSubject('dark');
of('save').pipe(withLatestFrom(settings$)).subscribe(console.log);
```

**Expected behavior:** Emits ['save','dark'] when save fires.

**Hinglish:** withLatestFrom mein primary stream emission hi trigger hoti hai. Companion streams initialize ho chuki hon to submit ke waqt latest filters combine kar sakte ho.

**Example samjho:** Source event par latest settings attach hoti hain.

<a name="q234"></a>

### 234. How does merge differ from concat?

**Intermediate**

**English:** merge subscribes to sources concurrently and interleaves notifications; concat subscribes sequentially after each previous source completes. Both preserve each individual source's emission order.

**Practical example (illustrative excerpt)**

```typescript
concat(of('a', 'b'), of('c')).subscribe(console.log);
```

**Expected behavior:** The next source starts only after the first completes; output a,b,c.

**Hinglish:** merge concurrent source notifications interleave karta hai; concat source completion ke baad agle source ko subscribe karta hai. Individual source order preserve hota hai.

**Example samjho:** concat sequential subscribe karta hai, merge concurrent.

<a name="q235"></a>

### 235. What is a multicast observable?

**Intermediate**

**English:** It shares an underlying execution with multiple consumers. Operators such as share coordinate subscription/reference behavior; a Subject can also distribute explicit emissions.

**Hinglish:** Multicast Observable ek execution multiple consumers ke saath share karta hai. share operator subscription lifecycle manage karta hai; Subject explicit distribution bhi kar sakta hai.

<a name="q236"></a>

### 236. What should be considered when using shareReplay?

**Advanced**

**English:** Specify buffer size and refCount deliberately; sharing can prevent duplicate requests and replay latest values, but retained values or long-lived sources may consume memory. Define invalidation and reset policy for caches.

**Practical example (illustrative excerpt)**

```typescript
const cached$ = this.http
  .get('/api/catalog')
  .pipe(shareReplay({ bufferSize: 1, refCount: true }));
```

**Expected behavior:** Subscribers to the same instance share a request and replay the latest result; expiration needs explicit policy.

**Hinglish:** shareReplay cache latest values ko new subscriber tak la sakta hai. Buffer/refCount aur invalidation deliberately set karo, warna retained data ya long-lived work memory use karega.

**Example samjho:** Same shared instance request reuse karta hai; cache expiry alag handle karo.

<a name="q237"></a>

### 237. Why can refCount matter for shared streams?

**Advanced**

**English:** It determines whether a shared subscription with no downstream observers keeps running or disconnects according to operator configuration. Choose based on whether work must persist when all views leave.

**Hinglish:** refCount operator setup ke mutabik last subscriber chhodne par upstream disconnect kare ya keep running, ye control karta hai. Feature lifecycle ke hisaab se configure karo.

<a name="q238"></a>

### 238. How do you use retry responsibly?

**Intermediate**

**English:** Retry a bounded number of transient failures with suitable delay or backoff, and only repeat unsafe operations if idempotency is guaranteed. Authentication and validation failures generally require a different response.

**Practical example (illustrative excerpt)**

```typescript
this.http.get('/api/catalog').pipe(retry({ count: 2, delay: 1000 }));
```

**Expected behavior:** At most two retries occur after failure; retry only appropriate transient failures.

**Hinglish:** Retry transient failure par bounded attempts aur delay/backoff ke saath karo. Payment/order mutation server idempotency ke bina repeat mat karo; validation/auth errors alag handle karo.

**Example samjho:** Retry limited rakho aur transient safe request par use karo.

<a name="q239"></a>

### 239. What does timeout provide for a stream?

**Intermediate**

**English:** It reports a timeout or switches to a configured fallback when specified timing limits are missed. Combine it with user-friendly error states and cancel obsolete work; it does not fix the underlying server.

**Practical example (illustrative excerpt)**

```typescript
NEVER.pipe(timeout(3000)).subscribe({ error: (e) => console.log(e.name) });
```

**Expected behavior:** A non-emitting stream reports TimeoutError after the limit.

**Hinglish:** timeout timing condition exceed hone par error ya configured fallback deta hai. User-friendly failure aur cancellation manage karo; server ki actual problem automatic solve nahi hoti.

**Example samjho:** Emission na aaye to timeout wait end karta hai.

<a name="q240"></a>

### 240. What is an RxJS scheduler?

**Intermediate**

**English:** It controls when scheduled actions are executed, allowing timing and execution context to be modeled. It is not a parallel worker by itself; virtual scheduler tests can avoid unreliable real-time sleeps.

**Hinglish:** Scheduler actions ki timing control karta hai. Virtual TestScheduler predictable tests deta hai, lekin scheduler CPU work ko automatically background thread par nahi bhejta.

<a name="q241"></a>

### 241. How do subscribeOn and observeOn differ?

**Advanced**

**English:** subscribeOn schedules the subscription side of observable work, while observeOn schedules downstream notifications. Neither turns CPU-heavy processing into another thread automatically.

**Hinglish:** subscribeOn subscription process kis schedule par hoga control karta hai; observeOn downstream notifications schedule karta hai. Dono concurrency worker thread ka replacement nahi.

<a name="q242"></a>

### 242. What is a higher-order observable?

**Advanced**

**English:** It emits observables as its values. Flattening operators define how inner subscriptions overlap, cancel or queue; choose by the intended request/state semantics.

**Hinglish:** Higher-order Observable values ke roop mein Observables emit karta hai. Flattening operator choose karke queue, concurrent execution, ignore ya cancellation semantics decide karte hain.

<a name="q243"></a>

### 243. A profile edit autosave must preserve ordering. Which operator fits and why?

**Scenario**

**English:** concatMap queues writes in order, but ensure queue growth is bounded and consider dropping intermediate edits only when the server protocol permits it. Add version/revision handling for concurrent edits from other clients.

**Hinglish:** Autosave writes ka order preserve karna ho to concatMap fit hai. Queue bounded rakho aur server revision se other-tab conflicts handle karo.

<a name="q244"></a>

### 244. A payment button double-submits. Is exhaustMap enough?

**Scenario**

**English:** It can ignore multiple clicks while one stream is active, but payments require server-side idempotency and a clear pending state. A refresh or network retry can still submit again.

**Practical example (illustrative excerpt)**

```typescript
import { Subject, delay, exhaustMap, of } from 'rxjs';
const clicks$ = new Subject<void>();
clicks$
  .pipe(exhaustMap(() => of('demo request').pipe(delay(100))))
  .subscribe(console.log);
clicks$.next();
clicks$.next();
```

**Expected behavior:** One simulated result is emitted; the second rapid event is ignored while active.

**Hinglish:** exhaustMap active payment request ke dauran clicks ignore kar sakta hai, par refresh/retry se duplicate charge ka risk rehta hai. Backend idempotency aur pending UI required hain.

**Example samjho:** Real payment safety ke liye backend idempotency bhi chahiye.

<a name="q245"></a>

### 245. A dashboard never displays despite several successful emissions. Why might forkJoin be wrong?

**Scenario**

**English:** One source may be a long-lived subject that never completes. Use combineLatest for continuously updated state or take a bounded emission where final-value semantics truly apply.

**Hinglish:** Dashboard forkJoin se wait kar raha ho to koi long-lived Subject complete nahi ho raha ho sakta hai. Live updates ke liye combineLatest ya intentional bounded read use karo.

<a name="q246"></a>

### 246. Two components call the same GET method; server logs two requests. What approach solves it?

**Scenario**

**English:** Place sharing at the service/request-cache boundary and reuse the same observable instance when appropriate. Merely applying shareReplay separately on each new call creates separate executions.

**Hinglish:** Har service call separately shareReplay create kare to execution share nahi hogi. Same cached Observable instance ko deliberate request/cache boundary par reuse karo.

<a name="q247"></a>

### 247. How can you test cancellation without depending on network timing?

**Advanced**

**English:** Use RxJS TestScheduler marble tests or controllable fake observables and assert subscription/unsubscription. For HTTP integration, test outstanding requests and cancellation behavior separately.

**Practical example (illustrative excerpt)**

```typescript
// TestScheduler.run callback helpers
const source = hot('a-b----|');
const inner = cold('---x|');
expectObservable(source.pipe(switchMap(() => inner))).toBe('-----x-|');
```

**Expected behavior:** The first inner emission is canceled by b; only the second x appears.

**Hinglish:** Cancellation test network timing ke bina controllable Observable ya TestScheduler marbles se karo. Subscription/unsubscription assert karo aur HTTP cancellation integration separately test karo.

**Example samjho:** Virtual marble time mein cancellation deterministic check hoti hai.

<a name="q248"></a>

### 248. Why avoid nested subscribe calls?

**Intermediate**

**English:** They obscure error propagation, cancellation and ordering and easily leak inner subscriptions. Compose higher-order operators and keep one clear lifecycle boundary unless a deliberate imperative subscription is needed.

**Hinglish:** Nested subscribe cancellation, error aur ordering ko complicated kar deta hai. Higher-order operators se lifecycle ek clear composition mein rakho jab possible ho.

<a name="q249"></a>

### 249. Where should catchError and finalize sit in a composed type-ahead?

**Advanced**

**English:** Handle each request's recoverable error inside the switched inner observable so new inputs continue. Attach cleanup at the scope whose lifecycle it represents; avoid turning every old cancellation into a visible error.

**Hinglish:** Type-ahead mein recoverable error switched inner request mein catch karo, taaki future text inputs survive karein. finalize us scope par lagao jiska cleanup chahiye.

<a name="q250"></a>

### 250. A shared cache returns yesterday's user profile after logout. How would you fix it?

**Scenario**

**English:** Partition or invalidate caches by verified user/session identity and avoid retaining authenticated data after logout. Ensure subscribers receive fresh state and network responses from older sessions cannot overwrite current state.

**Hinglish:** Logout ke baad profile cache old data dikhaye to user/session identity se partition ya invalidate karo. Old in-flight response current session mein overwrite nahi karna chahiye.
