# 15. State management and application architecture

[Return to index](../README.md) · 25 questions

Official reading: [signals](https://angular.dev/guide/signals) · [hierarchical-dependency-injection](https://angular.dev/guide/di/hierarchical-dependency-injection) · [store](https://ngrx.io/guide/store) · [signals](https://ngrx.io/guide/signals)

<!-- VISUAL:START -->

## Visual architecture: Unidirectional State Architecture

```mermaid
flowchart LR
  UI["Component"] -->|action| ST["SignalStore / Facade"]
  ST -->|API| S["Service"]
  S -->|result| ST
  ST -->|readonly signals| UI
```
<!-- VISUAL:END -->

<a name="q351"></a>

### 351. What is local component state?

**Beginner**

**English:** State owned by one view, such as open/closed or selected tab. Keep it close to the view unless multiple features need a durable shared source.

<!-- DEPTH:EN:START -->

**In practice:** State local to a component such as expansion or draft filter should not automatically live in a global store. Keep its life tied to the owning view or feature.

<!-- DEPTH:EN:END -->

**Hinglish:** Local state ek specific view ka data hai jaise active tab/dialog. Shared need na ho to global store mein unnecessary move mat karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Local UI state component/feature scope mein rakho, global store unnecessary.

<!-- DEPTH:HI:END -->

<a name="q352"></a>

### 352. What is application state versus server state?

**Intermediate**

**English:** Application state represents client behavior and selected UI values; server state is an externally authoritative resource with freshness and synchronization requirements. Avoid treating every remote response as an indefinitely valid local truth.

<!-- DEPTH:EN:START -->

**In practice:** Application state models client decisions while server state represents remote data with freshness and synchronization concerns. Avoid treating fetched data as permanently authoritative client-owned state.

<!-- DEPTH:EN:END -->

**Hinglish:** Client application state UI behavior decide karti hai; server state external authoritative resource hai. Remote data ke liye freshness aur sync rule define karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** App state local decisions, server state remote data/cache; ownership aur freshness alag.

<!-- DEPTH:HI:END -->

<a name="q353"></a>

### 353. What is a service-based state store?

**Intermediate**

**English:** An injectable service privately owns state and exposes read-only signals/observables with intention-revealing methods. Scope the service according to its ownership and ensure consumers cannot mutate state references unexpectedly.

<!-- DEPTH:EN:START -->

**In practice:** A service-based store can encapsulate writable signals and expose readonly selectors and explicit commands. Scope it intentionally, especially for account-specific features.

<!-- DEPTH:EN:END -->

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

<!-- DEPTH:HI:START -->

**Aur samjho:** Service store writable state encapsulate kare, read-only selectors/commands expose kare; scope clear.

<!-- DEPTH:HI:END -->

**Example samjho:** Store ownership clear hai aur duplicate ID add nahi hoti.

<a name="q354"></a>

### 354. What is normalized state?

**Intermediate**

**English:** It stores entities by stable IDs with explicit ordering/relationships elsewhere. It simplifies updates and reduces inconsistent duplicate copies, but may be overkill for small view models.

<!-- DEPTH:EN:START -->

**In practice:** Normalized entities are indexed once by ID, with relationships expressed by references. Updating one entity avoids synchronizing several redundant copies.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const entities = { 42: { id: 42, title: 'Angular' } };
const ids = [42];
const rows = ids.map((id) => entities[id as keyof typeof entities]);
```

**Expected behavior:** The data is stored by ID and selected in an ordered list.

**Hinglish:** Normalized state entities ko ID se map karti hai, ordering/relations separate rakh sakte hain. Duplicate data aur inconsistent updates kam hote hain, small view ke liye overkill bhi ho sakta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Normalized state entity ID map rakhta hai, duplicate copies sync karne ki need kam.

<!-- DEPTH:HI:END -->

**Example samjho:** Normalized state duplicate entity copies avoid karta hai.

<a name="q355"></a>

### 355. Why distinguish derived state from stored state?

**Intermediate**

**English:** Derived state can be recomputed from authoritative values, reducing duplicate updates and synchronization mistakes. Persist only independent facts or intentional user choices.

<!-- DEPTH:EN:START -->

**In practice:** Derive computed values such as totals or filtered lists from the underlying source. Storing both mutable inputs and derived results risks inconsistent state after updates.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const cart = signal([{ price: 99, qty: 2 }]);
const total = computed(() =>
  cart().reduce((sum, item) => sum + item.price * item.qty, 0),
);
```

**Expected behavior:** Total is derived as 198 and follows cart changes.

**Hinglish:** Derived state authoritative values se calculate ho sakti hai. Use separately store karne se two sources sync karne padenge; independent facts hi store karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Filtered list/total computed se derive karo, duplicate writable derived state avoid.

<!-- DEPTH:HI:END -->

**Example samjho:** Derived total ka extra source of truth mat banao.

<a name="q356"></a>

### 356. What are state transitions?

**Intermediate**

**English:** They describe valid changes from one state to another in response to actions or events. Explicit transition rules make loading, success, failure and cancellation behavior easier to test.

<!-- DEPTH:EN:START -->

**In practice:** Explicit transitions model allowed movements between idle, loading, success and error states. They prevent invalid combinations such as showing both completed and loading for one request.

<!-- DEPTH:EN:END -->

**Practical example (conceptual diagram)**

```text
idle → loading → success
           └──→ error → retry → loading
```

**Expected behavior:** A feature's UI can express explicit valid transitions.

**Hinglish:** State transitions specify karte hain action/event ke response mein kaunsa next state valid hai. Loading, success, failure aur cancellation tests clear ho jaate hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** State machine valid transitions define karti hai, contradictory booleans avoid hote hain.

<!-- DEPTH:HI:END -->

**Example samjho:** State transition se loading/error/success flow predictably manage hota hai.

<a name="q357"></a>

### 357. When is a reducer appropriate?

**Intermediate**

**English:** It represents deterministic state updates as pure functions given previous state and actions. This suits complex inspectable workflows; simply changing a single input might not warrant reducer infrastructure.

<!-- DEPTH:EN:START -->

**In practice:** Reducers are useful when state changes can be expressed as pure action-driven transformations. Keep network work and other side effects outside the reducer.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
function reducer(count: number, action: 'increment' | 'reset') {
  return action === 'reset' ? 0 : count + 1;
}
```

**Expected behavior:** reducer(2,'increment') returns 3 without mutating input.

**Hinglish:** Reducer previous state aur action se deterministic nayi state return karne wala pure function hai. Complex inspectable workflows ke liye useful, simple flag ke liye unnecessary.

<!-- DEPTH:HI:START -->

**Aur samjho:** Reducer pure next state calculate karta hai; HTTP/side effects elsewhere.

<!-- DEPTH:HI:END -->

**Example samjho:** Reducer pure state transition calculate karta hai.

<a name="q358"></a>

### 358. What is NgRx Store's action model?

**Intermediate**

**English:** Actions express domain events or intentions, reducers compute state changes, selectors derive values and effects coordinate side effects. Treat action payloads as explicit contracts; don't hide side effects in reducers.

<!-- DEPTH:EN:START -->

**In practice:** Actions describe meaningful events and reducers update store state based on them. Effects coordinate external operations without mutating reducers directly.

<!-- DEPTH:EN:END -->

**Hinglish:** NgRx Store actions events/intent represent karte hain, reducers state update, selectors derive aur effects side effects coordinate karte hain. Reducer pure rakho.

<!-- DEPTH:HI:START -->

**Aur samjho:** NgRx action event describe karta hai, reducer pure state transition; effects external work handle.

<!-- DEPTH:HI:END -->

<a name="q359"></a>

### 359. What is a selector?

**Intermediate**

**English:** A selector obtains a specific or derived part of state, often memoized depending on the library API. It reduces coupling between components and state shape and should remain pure.

<!-- DEPTH:EN:START -->

**In practice:** Selectors derive named projections from store state and can memoize relevant combinations. Keep them pure and avoid issuing network calls inside selectors.

<!-- DEPTH:EN:END -->

**Hinglish:** Selector state ka particular portion ya derived result expose karta hai, API ke mutabik memoized bhi ho sakta hai. View ko internal state shape se decouple rakho.

<!-- DEPTH:HI:START -->

**Aur samjho:** Selector derived state read karta hai, memoized ho sakta hai; HTTP side effect mat do.

<!-- DEPTH:HI:END -->

<a name="q360"></a>

### 360. What is an NgRx effect?

**Intermediate**

**English:** It observes relevant events and coordinates external work, often producing further actions. Keep concurrency/operator choice aligned to domain semantics and map failures without terminating long-lived processing.

<!-- DEPTH:EN:START -->

**In practice:** An effect listens to actions, orchestrates asynchronous work and emits results or other actions. Select the concurrency operator matching writes or latest-wins queries.

<!-- DEPTH:EN:END -->

**Hinglish:** NgRx effect relevant actions/streams observe karke external work aur next action coordinate karta hai. Error handling aisi ho ki long-lived pipeline terminate na ho.

<!-- DEPTH:HI:START -->

**Aur samjho:** Effect async operation/actions manage karta hai; concurrency operator use case se choose karo.

<!-- DEPTH:HI:END -->

<a name="q361"></a>

### 361. When does a signal store fit an Angular feature?

**Intermediate**

**English:** When feature state benefits from signal-based derived values and encapsulated update methods without a full global action store. Choose based on debugging, team conventions, lifecycle and complexity.

<!-- DEPTH:EN:START -->

**In practice:** A feature signal store can reduce ceremony for a cohesive state boundary with typed computed selectors and commands. Large cross-feature workflows may still justify NgRx action tooling.

<!-- DEPTH:EN:END -->

**Hinglish:** Feature ko signal-based derived state aur encapsulated updates chahiye to signal store useful hai. Global action store choose karne se pehle scale/team/debugging needs compare karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Signal store cohesive feature ke liye simple; complex app-wide events NgRx justify kar sakte hain.

<!-- DEPTH:HI:END -->

<a name="q362"></a>

### 362. Why should API caching have an explicit freshness policy?

**Intermediate**

**English:** Server data may change outside the current client. Define TTL/revalidation, invalidation after writes, scope by user and error behavior to avoid presenting stale state as current.

<!-- DEPTH:EN:START -->

**In practice:** Define cache keys, freshness, invalidation and stale error behavior instead of retaining responses forever. Account changes require especially strong cache separation.

<!-- DEPTH:EN:END -->

**Hinglish:** API cache mein freshness TTL/revalidation aur mutation ke baad invalidation define karo. User scope aur error behavior bhi important, stale data ko current na batao.

<!-- DEPTH:HI:START -->

**Aur samjho:** Cache freshness/expiry/invalidation define karo; user change par account data isolate.

<!-- DEPTH:HI:END -->

<a name="q363"></a>

### 363. What is optimistic updating?

**Intermediate**

**English:** The UI applies an expected change before the server confirms it, then reconciles with the outcome. Include rollback or conflict recovery and preserve authoritative server versions where needed.

<!-- DEPTH:EN:START -->

**In practice:** Optimistic updating shows expected success before the server confirms. Keep rollback or reconciliation data and communicate failures clearly; use caution for irreversible actions.

<!-- DEPTH:EN:END -->

**Hinglish:** Optimistic UI server confirmation ke pehle expected change dikhati hai. Failure par rollback/conflict recovery aur authoritative server revision reconcile karna zaroori hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Optimistic UI immediate update deta hai; failure rollback/reconcile chahiye.

<!-- DEPTH:HI:END -->

<a name="q364"></a>

### 364. How do you handle conflicting updates from two browser tabs?

**Advanced**

**English:** Consider backend revision/ETag checks and a deliberate conflict resolution policy. Browser communication may notify UI but cannot be the authoritative consistency mechanism for shared server records.

<!-- DEPTH:EN:START -->

**In practice:** Use server revisions or conditional writes plus browser storage/channel notifications to coordinate tabs. Detect conflicts rather than arbitrarily overwriting another tab's edits.

<!-- DEPTH:EN:END -->

**Hinglish:** Do tabs same record edit karein to backend revision/ETag check se conflict manage karo. Browser messaging UI notify kar sakti hai, server data consistency enforce nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Multiple tabs conflicting edits ke liye revision check aur conflict handling rakho.

<!-- DEPTH:HI:END -->

<a name="q365"></a>

### 365. What is a facade service?

**Intermediate**

**English:** It offers a stable feature-facing API that hides details of underlying state or API orchestration. It helps separate views from implementation, provided it does not become an unstructured global service.

<!-- DEPTH:EN:START -->

**In practice:** A facade provides a narrow feature API while hiding implementation details of the store or backend. It helps components remain focused on rendering/user intent.

<!-- DEPTH:EN:END -->

**Hinglish:** Facade feature ka stable API deta hai, underlying store/HTTP decisions hide karta hai. Ye useful boundary hai, har unrelated operation ka global junk service nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Facade internal store details hide karta hai aur component ko simple feature API deta hai.

<!-- DEPTH:HI:END -->

<a name="q366"></a>

### 366. What is a presentation component versus a container?

**Intermediate**

**English:** Presentation components focus on view rendering and user interaction through inputs/outputs; containers coordinate data and feature state. The distinction is a guideline, not a mandatory component hierarchy.

<!-- DEPTH:EN:START -->

**In practice:** A container owns data loading and commands while presentation components receive typed inputs and emit events. Avoid rigid separation where a simple local component is sufficient.

<!-- DEPTH:EN:END -->

**Practical example (conceptual diagram)**

```text
Container (loads data, saves) → input → Presentation component
                               ← output ← user action
```

**Expected behavior:** The presentational view remains independent of the data-loading service.

**Hinglish:** Presentation component view aur inputs/outputs par focus karta hai, container fetch/orchestration/state own karta hai. Ye design guideline hai, forced hierarchy nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Container data/action manage, presentational UI render; simple feature mein unnecessary layers mat banao.

<!-- DEPTH:HI:END -->

**Example samjho:** Container data manage karta hai; presentation UI aur events handle karta hai.

<a name="q367"></a>

### 367. When should URL state be preferred over global stores?

**Intermediate**

**English:** When state changes navigation meaning or should survive reload/bookmark/share, such as a selected product, search or filters. Temporary dialog motion or secret data usually should not be stored in URLs.

<!-- DEPTH:EN:START -->

**In practice:** Filters and pagination in the URL allow deep links, refresh and back/forward recovery. Avoid putting secrets or excessive transient private data in URLs.

<!-- DEPTH:EN:END -->

**Hinglish:** State bookmark/share/reload hone layak navigation meaning rakhti hai to URL params use karo. Temporary animation aur confidential data URL mein store mat karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Shareable filters URL mein useful, sensitive data URL par mat rakho.

<!-- DEPTH:HI:END -->

<a name="q368"></a>

### 368. What is the appropriate use of localStorage for Angular state?

**Intermediate**

**English:** It can retain non-sensitive preferences or drafts on a device. Validate/version stored data and handle storage failure; avoid privileged credentials and private data that attackers/scripts or other local users could access.

<!-- DEPTH:EN:START -->

**In practice:** LocalStorage suits small low-risk preferences or explicit drafts. It is synchronous and accessible to same-origin scripts; do not store passwords or sensitive credentials there.

<!-- DEPTH:EN:END -->

**Hinglish:** localStorage non-sensitive preference ya suitable draft retain kar sakta hai. Stored values validate/version karo, storage failure handle aur privileged secrets/private data avoid karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** LocalStorage small non-sensitive preferences ke liye; tokens/secrets avoid karo.

<!-- DEPTH:HI:END -->

<a name="q369"></a>

### 369. What risks accompany persisted global stores?

**Advanced**

**English:** Old serialized shapes, cross-account leakage, unbounded storage and sensitive data exposure can all outlive app releases. Use versioned allowlists, migrations and account isolation, and respect consent policies.

<!-- DEPTH:EN:START -->

**In practice:** Persisting a global store can expose stale account data, increase load cost and make schema migration difficult. Persist only intentional non-sensitive fields with expiry/versioning.

<!-- DEPTH:EN:END -->

**Hinglish:** Persisted store old shape, cross-account leakage, storage overflow aur sensitive exposure la sakta hai. Versioned allowlist, account isolation, migrations aur consent rules implement karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Global store persist karne se stale/private data leak risk; selective versioned persistence karo.

<!-- DEPTH:HI:END -->

<a name="q370"></a>

### 370. Two unrelated features both update the same global loading property. What design change helps?

**Scenario**

**English:** Represent loading per feature/action or maintain an explicit request counter. Use selectors to compute a global busy view rather than letting competing requests blindly toggle a single boolean.

<!-- DEPTH:EN:START -->

**In practice:** Replace the shared loading boolean with per-feature request status or an explicit activity counter. Each feature should clear only the operations it owns.

<!-- DEPTH:EN:END -->

**Hinglish:** Do features global loading flag ko separately toggle karein to race aayegi. Per-feature/action status ya counter rakho aur global busy selector se derive karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Single global loading flag race karta hai; per-feature state ya ref count better.

<!-- DEPTH:HI:END -->

<a name="q371"></a>

### 371. A notification badge is stale after a modal marks a message read. How do you fix the architecture?

**Scenario**

**English:** Have both consumers derive from one appropriately scoped state owner; write through an explicit feature operation and reconcile server responses. Do not maintain two unrelated copies of the unread count.

<!-- DEPTH:EN:START -->

**In practice:** Keep notifications and their unread count derived from a common authoritative store. After marking a message read, reconcile server state rather than decrementing unrelated local counters.

<!-- DEPTH:EN:END -->

**Hinglish:** Modal message read kare lekin badge stale ho to unread count ka one source of truth banao. State owner update kare aur server result reconcile karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Badge aur modal same state source use kare; server update ke baad derived count recalc.

<!-- DEPTH:HI:END -->

<a name="q372"></a>

### 372. How should an entity store handle deletion and references?

**Advanced**

**English:** Remove or mark the entity according to domain rules, update related indexes/selections atomically, and define how missing references render safely. Use server transactions where cross-resource consistency requires them.

<!-- DEPTH:EN:START -->

**In practice:** Remove the entity and update related ID references or invalidate affected queries. Test deletion with selected item views and relationships to prevent dangling references.

<!-- DEPTH:EN:END -->

**Hinglish:** Entity deletion par domain rule se entity aur related indexes/selection update karo. Missing reference safe render karo aur server cross-resource consistency transaction se maintain kare.

<!-- DEPTH:HI:START -->

**Aur samjho:** Entity delete par references/selection update ya invalidate karo; dangling IDs avoid.

<!-- DEPTH:HI:END -->

<a name="q373"></a>

### 373. An app consumes data with an eventual-consistency backend and reads stale results immediately after writes. What can the UI do?

**Scenario**

**English:** Display pending or acknowledged state, reconcile with revisions and retry/revalidate within a bounded policy. Avoid misleading users into thinking a write failed solely because one subsequent read lagged.

<!-- DEPTH:EN:START -->

**In practice:** Show pending/confirmed state after writes and reconcile via retries, server events or a deliberate optimistic policy. Avoid treating an immediately stale read as proof the write failed.

<!-- DEPTH:EN:END -->

**Hinglish:** Eventually consistent backend mein write acknowledgement ke baad read temporarily old ho sakta hai. Pending/acknowledged state show karo aur bounded revalidation/revision comparison use karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Eventually consistent backend mein pending confirmation/reconcile use karo, stale read ko failure assume mat karo.

<!-- DEPTH:HI:END -->

<a name="q374"></a>

### 374. How do you compare NgRx, shared signals and component state in interviews?

**Advanced**

**English:** Choose the simplest ownership suitable for the feature. Compare scale, concurrency/debugging, testing, ecosystem needs and team conventions rather than declaring a global store always necessary.

<!-- DEPTH:EN:START -->

**In practice:** Choose based on feature scope, event traceability, team familiarity and persistence requirements. A local signal is often sufficient until genuine shared coordination emerges.

<!-- DEPTH:EN:END -->

**Hinglish:** NgRx, shared signals aur component state compare karte waqt ownership/scale, concurrency, debugging aur team conventions dekho. Har simple feature ko global store nahi chahiye.

<!-- DEPTH:HI:START -->

**Aur samjho:** Tool choose feature scope/team/traceability se; simple local state signal se start karo.

<!-- DEPTH:HI:END -->

<a name="q375"></a>

### 375. A service used by one route unexpectedly retains another route's account data. Where is the state boundary wrong?

**Scenario**

**English:** Inspect provider scope and cache identity, and reset/partition identity-dependent state across changes. Verify navigation, logout and old in-flight response isolation.

<!-- DEPTH:EN:START -->

**In practice:** A route-scoped service may be retained by reuse or accidentally provided at root, causing account data to survive navigation. Verify provider lifetime and clear on identity transitions.

<!-- DEPTH:EN:END -->

**Hinglish:** Route service old account data retain kar rahi hai to provider lifetime/cache identity inspect karo. Identity switch par partition/reset aur late response isolation test karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Route state leak mein provider scope/reuse/account cleanup inspect karo.

<!-- DEPTH:HI:END -->
