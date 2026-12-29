# 15. State management and application architecture

[Return to index](../README.md) · 25 questions

Official reading: [signals](https://angular.dev/guide/signals) · [hierarchical-dependency-injection](https://angular.dev/guide/di/hierarchical-dependency-injection) · [store](https://ngrx.io/guide/store) · [signals](https://ngrx.io/guide/signals)

<a name="q351"></a>

### 351. What is local component state?

**Beginner**

**English:** State owned by one view, such as open/closed or selected tab. Keep it close to the view unless multiple features need a durable shared source.

**Hinglish:** Local state ek specific view ka data hai jaise active tab/dialog. Shared need na ho to global store mein unnecessary move mat karo.

<a name="q352"></a>

### 352. What is application state versus server state?

**Intermediate**

**English:** Application state represents client behavior and selected UI values; server state is an externally authoritative resource with freshness and synchronization requirements. Avoid treating every remote response as an indefinitely valid local truth.

**Hinglish:** Client application state UI behavior decide karti hai; server state external authoritative resource hai. Remote data ke liye freshness aur sync rule define karo.

<a name="q353"></a>

### 353. What is a service-based state store?

**Intermediate**

**English:** An injectable service privately owns state and exposes read-only signals/observables with intention-revealing methods. Scope the service according to its ownership and ensure consumers cannot mutate state references unexpectedly.

**Practical example (illustrative excerpt)**

```typescript
import { Injectable, signal } from '@angular/core';
@Injectable()
export class FavoritesStore {
  private readonly ids = signal<readonly string[]>([]);
  readonly favorites = this.ids.asReadonly();
  add(id: string) {
    this.ids.update((ids) => (ids.includes(id) ? ids : [...ids, id]));
  }
}
```

**Expected behavior:** The owner updates IDs; consumers only read the exposed signal.

**Hinglish:** Service store privately signal/Observable state own karta hai aur read-only state plus explicit update methods expose karta hai. Provider scope ownership ke according choose karo.

**Example samjho:** Store ownership clear hai aur duplicate ID add nahi hoti.

<a name="q354"></a>

### 354. What is normalized state?

**Intermediate**

**English:** It stores entities by stable IDs with explicit ordering/relationships elsewhere. It simplifies updates and reduces inconsistent duplicate copies, but may be overkill for small view models.

**Practical example (illustrative excerpt)**

```typescript
const entities = { 42: { id: 42, title: 'Angular' } };
const ids = [42];
const rows = ids.map((id) => entities[id as keyof typeof entities]);
```

**Expected behavior:** The data is stored by ID and selected in an ordered list.

**Hinglish:** Normalized state entities ko ID se map karti hai, ordering/relations separate rakh sakte hain. Duplicate data aur inconsistent updates kam hote hain, small view ke liye overkill bhi ho sakta hai.

**Example samjho:** Normalized state duplicate entity copies avoid karta hai.

<a name="q355"></a>

### 355. Why distinguish derived state from stored state?

**Intermediate**

**English:** Derived state can be recomputed from authoritative values, reducing duplicate updates and synchronization mistakes. Persist only independent facts or intentional user choices.

**Practical example (illustrative excerpt)**

```typescript
const cart = signal([{ price: 99, qty: 2 }]);
const total = computed(() =>
  cart().reduce((sum, item) => sum + item.price * item.qty, 0),
);
```

**Expected behavior:** Total is derived as 198 and follows cart changes.

**Hinglish:** Derived state authoritative values se calculate ho sakti hai. Use separately store karne se two sources sync karne padenge; independent facts hi store karo.

**Example samjho:** Derived total ka extra source of truth mat banao.

<a name="q356"></a>

### 356. What are state transitions?

**Intermediate**

**English:** They describe valid changes from one state to another in response to actions or events. Explicit transition rules make loading, success, failure and cancellation behavior easier to test.

**Practical example (conceptual diagram)**

```text
idle → loading → success
           └──→ error → retry → loading
```

**Expected behavior:** A feature's UI can express explicit valid transitions.

**Hinglish:** State transitions specify karte hain action/event ke response mein kaunsa next state valid hai. Loading, success, failure aur cancellation tests clear ho jaate hain.

**Example samjho:** State transition se loading/error/success flow predictably manage hota hai.

<a name="q357"></a>

### 357. When is a reducer appropriate?

**Intermediate**

**English:** It represents deterministic state updates as pure functions given previous state and actions. This suits complex inspectable workflows; simply changing a single input might not warrant reducer infrastructure.

**Practical example (illustrative excerpt)**

```typescript
function reducer(count: number, action: 'increment' | 'reset') {
  return action === 'reset' ? 0 : count + 1;
}
```

**Expected behavior:** reducer(2,'increment') returns 3 without mutating input.

**Hinglish:** Reducer previous state aur action se deterministic nayi state return karne wala pure function hai. Complex inspectable workflows ke liye useful, simple flag ke liye unnecessary.

**Example samjho:** Reducer pure state transition calculate karta hai.

<a name="q358"></a>

### 358. What is NgRx Store's action model?

**Intermediate**

**English:** Actions express domain events or intentions, reducers compute state changes, selectors derive values and effects coordinate side effects. Treat action payloads as explicit contracts; don't hide side effects in reducers.

**Hinglish:** NgRx Store actions events/intent represent karte hain, reducers state update, selectors derive aur effects side effects coordinate karte hain. Reducer pure rakho.

<a name="q359"></a>

### 359. What is a selector?

**Intermediate**

**English:** A selector obtains a specific or derived part of state, often memoized depending on the library API. It reduces coupling between components and state shape and should remain pure.

**Hinglish:** Selector state ka particular portion ya derived result expose karta hai, API ke mutabik memoized bhi ho sakta hai. View ko internal state shape se decouple rakho.

<a name="q360"></a>

### 360. What is an NgRx effect?

**Intermediate**

**English:** It observes relevant events and coordinates external work, often producing further actions. Keep concurrency/operator choice aligned to domain semantics and map failures without terminating long-lived processing.

**Hinglish:** NgRx effect relevant actions/streams observe karke external work aur next action coordinate karta hai. Error handling aisi ho ki long-lived pipeline terminate na ho.

<a name="q361"></a>

### 361. When does a signal store fit an Angular feature?

**Intermediate**

**English:** When feature state benefits from signal-based derived values and encapsulated update methods without a full global action store. Choose based on debugging, team conventions, lifecycle and complexity.

**Hinglish:** Feature ko signal-based derived state aur encapsulated updates chahiye to signal store useful hai. Global action store choose karne se pehle scale/team/debugging needs compare karo.

<a name="q362"></a>

### 362. Why should API caching have an explicit freshness policy?

**Intermediate**

**English:** Server data may change outside the current client. Define TTL/revalidation, invalidation after writes, scope by user and error behavior to avoid presenting stale state as current.

**Hinglish:** API cache mein freshness TTL/revalidation aur mutation ke baad invalidation define karo. User scope aur error behavior bhi important, stale data ko current na batao.

<a name="q363"></a>

### 363. What is optimistic updating?

**Intermediate**

**English:** The UI applies an expected change before the server confirms it, then reconciles with the outcome. Include rollback or conflict recovery and preserve authoritative server versions where needed.

**Hinglish:** Optimistic UI server confirmation ke pehle expected change dikhati hai. Failure par rollback/conflict recovery aur authoritative server revision reconcile karna zaroori hai.

<a name="q364"></a>

### 364. How do you handle conflicting updates from two browser tabs?

**Advanced**

**English:** Consider backend revision/ETag checks and a deliberate conflict resolution policy. Browser communication may notify UI but cannot be the authoritative consistency mechanism for shared server records.

**Hinglish:** Do tabs same record edit karein to backend revision/ETag check se conflict manage karo. Browser messaging UI notify kar sakti hai, server data consistency enforce nahi.

<a name="q365"></a>

### 365. What is a facade service?

**Intermediate**

**English:** It offers a stable feature-facing API that hides details of underlying state or API orchestration. It helps separate views from implementation, provided it does not become an unstructured global service.

**Hinglish:** Facade feature ka stable API deta hai, underlying store/HTTP decisions hide karta hai. Ye useful boundary hai, har unrelated operation ka global junk service nahi.

<a name="q366"></a>

### 366. What is a presentation component versus a container?

**Intermediate**

**English:** Presentation components focus on view rendering and user interaction through inputs/outputs; containers coordinate data and feature state. The distinction is a guideline, not a mandatory component hierarchy.

**Practical example (conceptual diagram)**

```text
Container (loads data, saves) → input → Presentation component
                               ← output ← user action
```

**Expected behavior:** The presentational view remains independent of the data-loading service.

**Hinglish:** Presentation component view aur inputs/outputs par focus karta hai, container fetch/orchestration/state own karta hai. Ye design guideline hai, forced hierarchy nahi.

**Example samjho:** Container data manage karta hai; presentation UI aur events handle karta hai.

<a name="q367"></a>

### 367. When should URL state be preferred over global stores?

**Intermediate**

**English:** When state changes navigation meaning or should survive reload/bookmark/share, such as a selected product, search or filters. Temporary dialog motion or secret data usually should not be stored in URLs.

**Hinglish:** State bookmark/share/reload hone layak navigation meaning rakhti hai to URL params use karo. Temporary animation aur confidential data URL mein store mat karo.

<a name="q368"></a>

### 368. What is the appropriate use of localStorage for Angular state?

**Intermediate**

**English:** It can retain non-sensitive preferences or drafts on a device. Validate/version stored data and handle storage failure; avoid privileged credentials and private data that attackers/scripts or other local users could access.

**Hinglish:** localStorage non-sensitive preference ya suitable draft retain kar sakta hai. Stored values validate/version karo, storage failure handle aur privileged secrets/private data avoid karo.

<a name="q369"></a>

### 369. What risks accompany persisted global stores?

**Advanced**

**English:** Old serialized shapes, cross-account leakage, unbounded storage and sensitive data exposure can all outlive app releases. Use versioned allowlists, migrations and account isolation, and respect consent policies.

**Hinglish:** Persisted store old shape, cross-account leakage, storage overflow aur sensitive exposure la sakta hai. Versioned allowlist, account isolation, migrations aur consent rules implement karo.

<a name="q370"></a>

### 370. Two unrelated features both update the same global loading property. What design change helps?

**Scenario**

**English:** Represent loading per feature/action or maintain an explicit request counter. Use selectors to compute a global busy view rather than letting competing requests blindly toggle a single boolean.

**Hinglish:** Do features global loading flag ko separately toggle karein to race aayegi. Per-feature/action status ya counter rakho aur global busy selector se derive karo.

<a name="q371"></a>

### 371. A notification badge is stale after a modal marks a message read. How do you fix the architecture?

**Scenario**

**English:** Have both consumers derive from one appropriately scoped state owner; write through an explicit feature operation and reconcile server responses. Do not maintain two unrelated copies of the unread count.

**Hinglish:** Modal message read kare lekin badge stale ho to unread count ka one source of truth banao. State owner update kare aur server result reconcile karo.

<a name="q372"></a>

### 372. How should an entity store handle deletion and references?

**Advanced**

**English:** Remove or mark the entity according to domain rules, update related indexes/selections atomically, and define how missing references render safely. Use server transactions where cross-resource consistency requires them.

**Hinglish:** Entity deletion par domain rule se entity aur related indexes/selection update karo. Missing reference safe render karo aur server cross-resource consistency transaction se maintain kare.

<a name="q373"></a>

### 373. An app consumes data with an eventual-consistency backend and reads stale results immediately after writes. What can the UI do?

**Scenario**

**English:** Display pending or acknowledged state, reconcile with revisions and retry/revalidate within a bounded policy. Avoid misleading users into thinking a write failed solely because one subsequent read lagged.

**Hinglish:** Eventually consistent backend mein write acknowledgement ke baad read temporarily old ho sakta hai. Pending/acknowledged state show karo aur bounded revalidation/revision comparison use karo.

<a name="q374"></a>

### 374. How do you compare NgRx, shared signals and component state in interviews?

**Advanced**

**English:** Choose the simplest ownership suitable for the feature. Compare scale, concurrency/debugging, testing, ecosystem needs and team conventions rather than declaring a global store always necessary.

**Hinglish:** NgRx, shared signals aur component state compare karte waqt ownership/scale, concurrency, debugging aur team conventions dekho. Har simple feature ko global store nahi chahiye.

<a name="q375"></a>

### 375. A service used by one route unexpectedly retains another route's account data. Where is the state boundary wrong?

**Scenario**

**English:** Inspect provider scope and cache identity, and reset/partition identity-dependent state across changes. Verify navigation, logout and old in-flight response isolation.

**Hinglish:** Route service old account data retain kar rahi hai to provider lifetime/cache identity inspect karo. Identity switch par partition/reset aur late response isolation test karo.
