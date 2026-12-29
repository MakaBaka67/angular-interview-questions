# 15. State management and application architecture

[Return to index](../README.md) · 25 questions

Official reading: [signals](https://angular.dev/guide/signals) · [hierarchical-dependency-injection](https://angular.dev/guide/di/hierarchical-dependency-injection) · [store](https://ngrx.io/guide/store) · [signals](https://ngrx.io/guide/signals)

<a name="q351"></a>

### 351. What is local component state?

**Beginner**

State owned by one view, such as open/closed or selected tab. Keep it close to the view unless multiple features need a durable shared source.

<a name="q352"></a>

### 352. What is application state versus server state?

**Intermediate**

Application state represents client behavior and selected UI values; server state is an externally authoritative resource with freshness and synchronization requirements. Avoid treating every remote response as an indefinitely valid local truth.

<a name="q353"></a>

### 353. What is a service-based state store?

**Intermediate**

An injectable service privately owns state and exposes read-only signals/observables with intention-revealing methods. Scope the service according to its ownership and ensure consumers cannot mutate state references unexpectedly.

<a name="q354"></a>

### 354. What is normalized state?

**Intermediate**

It stores entities by stable IDs with explicit ordering/relationships elsewhere. It simplifies updates and reduces inconsistent duplicate copies, but may be overkill for small view models.

<a name="q355"></a>

### 355. Why distinguish derived state from stored state?

**Intermediate**

Derived state can be recomputed from authoritative values, reducing duplicate updates and synchronization mistakes. Persist only independent facts or intentional user choices.

<a name="q356"></a>

### 356. What are state transitions?

**Intermediate**

They describe valid changes from one state to another in response to actions or events. Explicit transition rules make loading, success, failure and cancellation behavior easier to test.

<a name="q357"></a>

### 357. When is a reducer appropriate?

**Intermediate**

It represents deterministic state updates as pure functions given previous state and actions. This suits complex inspectable workflows; simply changing a single input might not warrant reducer infrastructure.

<a name="q358"></a>

### 358. What is NgRx Store's action model?

**Intermediate**

Actions express domain events or intentions, reducers compute state changes, selectors derive values and effects coordinate side effects. Treat action payloads as explicit contracts; don't hide side effects in reducers.

<a name="q359"></a>

### 359. What is a selector?

**Intermediate**

A selector obtains a specific or derived part of state, often memoized depending on the library API. It reduces coupling between components and state shape and should remain pure.

<a name="q360"></a>

### 360. What is an NgRx effect?

**Intermediate**

It observes relevant events and coordinates external work, often producing further actions. Keep concurrency/operator choice aligned to domain semantics and map failures without terminating long-lived processing.

<a name="q361"></a>

### 361. When does a signal store fit an Angular feature?

**Intermediate**

When feature state benefits from signal-based derived values and encapsulated update methods without a full global action store. Choose based on debugging, team conventions, lifecycle and complexity.

<a name="q362"></a>

### 362. Why should API caching have an explicit freshness policy?

**Intermediate**

Server data may change outside the current client. Define TTL/revalidation, invalidation after writes, scope by user and error behavior to avoid presenting stale state as current.

<a name="q363"></a>

### 363. What is optimistic updating?

**Intermediate**

The UI applies an expected change before the server confirms it, then reconciles with the outcome. Include rollback or conflict recovery and preserve authoritative server versions where needed.

<a name="q364"></a>

### 364. How do you handle conflicting updates from two browser tabs?

**Advanced**

Consider backend revision/ETag checks and a deliberate conflict resolution policy. Browser communication may notify UI but cannot be the authoritative consistency mechanism for shared server records.

<a name="q365"></a>

### 365. What is a facade service?

**Intermediate**

It offers a stable feature-facing API that hides details of underlying state or API orchestration. It helps separate views from implementation, provided it does not become an unstructured global service.

<a name="q366"></a>

### 366. What is a presentation component versus a container?

**Intermediate**

Presentation components focus on view rendering and user interaction through inputs/outputs; containers coordinate data and feature state. The distinction is a guideline, not a mandatory component hierarchy.

<a name="q367"></a>

### 367. When should URL state be preferred over global stores?

**Intermediate**

When state changes navigation meaning or should survive reload/bookmark/share, such as a selected product, search or filters. Temporary dialog motion or secret data usually should not be stored in URLs.

<a name="q368"></a>

### 368. What is the appropriate use of localStorage for Angular state?

**Intermediate**

It can retain non-sensitive preferences or drafts on a device. Validate/version stored data and handle storage failure; avoid privileged credentials and private data that attackers/scripts or other local users could access.

<a name="q369"></a>

### 369. What risks accompany persisted global stores?

**Advanced**

Old serialized shapes, cross-account leakage, unbounded storage and sensitive data exposure can all outlive app releases. Use versioned allowlists, migrations and account isolation, and respect consent policies.

<a name="q370"></a>

### 370. Two unrelated features both update the same global loading property. What design change helps?

**Scenario**

Represent loading per feature/action or maintain an explicit request counter. Use selectors to compute a global busy view rather than letting competing requests blindly toggle a single boolean.

<a name="q371"></a>

### 371. A notification badge is stale after a modal marks a message read. How do you fix the architecture?

**Scenario**

Have both consumers derive from one appropriately scoped state owner; write through an explicit feature operation and reconcile server responses. Do not maintain two unrelated copies of the unread count.

<a name="q372"></a>

### 372. How should an entity store handle deletion and references?

**Advanced**

Remove or mark the entity according to domain rules, update related indexes/selections atomically, and define how missing references render safely. Use server transactions where cross-resource consistency requires them.

<a name="q373"></a>

### 373. An app consumes data with an eventual-consistency backend and reads stale results immediately after writes. What can the UI do?

**Scenario**

Display pending or acknowledged state, reconcile with revisions and retry/revalidate within a bounded policy. Avoid misleading users into thinking a write failed solely because one subsequent read lagged.

<a name="q374"></a>

### 374. How do you compare NgRx, shared signals and component state in interviews?

**Advanced**

Choose the simplest ownership suitable for the feature. Compare scale, concurrency/debugging, testing, ecosystem needs and team conventions rather than declaring a global store always necessary.

<a name="q375"></a>

### 375. A service used by one route unexpectedly retains another route's account data. Where is the state boundary wrong?

**Scenario**

Inspect provider scope and cache identity, and reset/partition identity-dependent state across changes. Verify navigation, logout and old in-flight response isolation.
