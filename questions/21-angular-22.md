# 21. Angular 22 deep dive and version-specific interview scenarios

[Return to index](../README.md) · 25 questions

Official reading: [releases](https://angular.dev/reference/releases) · [ChangeDetectionStrategy](https://angular.dev/api/core/ChangeDetectionStrategy) · [comparison](https://angular.dev/guide/forms/signals/comparison) · [lazy-loading-services](https://angular.dev/guide/di/lazy-loading-services) · [http-resource](https://angular.dev/guide/http/http-resource) · [error-boundaries](https://angular.dev/guide/templates/error-boundaries) · [control-flow](https://angular.dev/guide/templates/control-flow) · [Service](https://angular.dev/api/core/Service) · [error-boundaries](https://angular.dev/guide/routing/error-boundaries) · [overview](https://angular.dev/guide/aria/overview)

<a name="q501"></a>

### 501. Why did Angular 22 rename ChangeDetectionStrategy.Default to Eager?

**Intermediate**

The old name no longer describes the default selection, which is OnPush in v22. Eager explicitly opts into eager view checking; the deprecated Default alias remains for migration where supported.

<a name="q502"></a>

### 502. After an Angular 22 upgrade, how do you evaluate a component that relies on eager checking?

**Scenario**

Review notification paths and migration changes, verify whether an explicit Eager strategy is still needed, then replace implicit field mutation assumptions with tracked state or proper scheduling. Test interactions rather than assuming every old component has changed behavior.

<a name="q503"></a>

### 503. What does the Angular 22 Service decorator provide?

**Intermediate**

The Service decorator introduced in Angular 22 is a concise way to declare a service that is automatically provided at the root unless configured otherwise. It is designed for dependencies resolved with inject(); use Injectable for constructor injection or specialized metadata.

<a name="q504"></a>

### 504. When should a service be declared autoProvided false?

**Intermediate**

When ownership requires manual registration at a route/component or other chosen provider boundary rather than a globally available singleton. Consumers must then actually have a compatible provider in scope.

<a name="q505"></a>

### 505. What does injectAsync do for a rarely used feature?

**Advanced**

It lets a service loader defer code loading through a dynamic import. After loading, the dependency resolves through normal Angular DI; the service needs appropriate auto-provision and callers await its availability.

<a name="q506"></a>

### 506. A PDF-export service is imported eagerly in another feature. What will happen to lazy loading it with injectAsync?

**Scenario**

The eager import may pull the code into an already loaded bundle, undermining the split. Inspect emitted chunks and actual network loads; isolate uncommon dependencies behind dynamic boundaries when appropriate.

<a name="q507"></a>

### 507. What is prefetching an injectAsync dependency useful for?

**Intermediate**

It can start loading before the first feature invocation, balancing responsiveness against speculative downloads. A user action before the prefetch still needs to await the service; provide an error/pending UI.

<a name="q508"></a>

### 508. How does the current @switch support multiple labels sharing one output?

**Intermediate**

Adjacent @case labels can represent several matching values that render one block, reducing repeated branch markup. Keep branch meaning clear and ensure an explicit fallback if external state can be unknown.

<a name="q509"></a>

### 509. What is the purpose of @default never in a template switch?

**Advanced**

It lets template type checking enforce exhaustiveness over suitable union discriminants. Extending that union with a missing case can then become a compile failure; follow documented restrictions for function-call expressions and nested discriminants.

<a name="q510"></a>

### 510. What is a benefit of spread expressions in Angular 22 templates?

**Intermediate**

An expression can construct an array or object from existing entries inline or spread arguments. Avoid repeatedly allocating large new structures in hot templates; derive or memoize expensive transformations.

<a name="q511"></a>

### 511. When are inline arrow functions reasonable in Angular 22 templates?

**Intermediate**

A short event handler such as a signal update can be readable inline. Put domain rules, asynchronous orchestration and expensive operations in clearly named class functions for testability.

<a name="q512"></a>

### 512. Why is host-directive deduplication relevant to composed design systems?

**Intermediate**

When a directive matches a host through multiple composition paths, Angular 22 avoids duplicate instances in the documented cases. Explicit template matching takes precedence; check input/output aliases and conflicts during migration.

<a name="q513"></a>

### 513. What is a signal-form FieldTree?

**Intermediate**

It exposes a field structure corresponding to the writable signal model. Field state supports typed values and validation/interaction information; templates bind appropriate fields with the FormField directive.

<a name="q514"></a>

### 514. How does a signal form's source of truth differ from that of FormGroup?

**Intermediate**

The signal form is centered on the application-owned writable signal and a validation schema, while reactive forms maintain a control tree with value/status methods. Pick according to integration and lifecycle needs.

<a name="q515"></a>

### 515. What benefit does signal-form submit coordination provide?

**Intermediate**

Its documented submit helper coordinates submission behavior and can reject a competing submit while one is active. Still enforce backend idempotency and authorization for any consequential operation.

<a name="q516"></a>

### 516. What is Angular Aria in version 22 useful for?

**Intermediate**

It offers stable headless accessibility behavior primitives for common interaction patterns, such as listboxes and trees. The app still owns styling, content and meaningful usability testing; primitives are not a blanket compliance guarantee.

<a name="q517"></a>

### 517. What differentiates HttpResource from creating an ordinary HttpClient GET observable?

**Intermediate**

HttpResource uses tracked request inputs to expose response, loading and error as signals through the resource model. Ordinary HttpClient returns an observable whose subscription/lifecycle the caller controls.

<a name="q518"></a>

### 518. Why is resource intended primarily for reads?

**Intermediate**

Its cancellation lifecycle may abort obsolete work when inputs change or ownership is destroyed. That suits changing queries, but a mutation with required completion should use deliberate write orchestration and backend consistency controls.

<a name="q519"></a>

### 519. What is rxResource useful for?

**Intermediate**

It offers the resource model with an RxJS-based loader, allowing existing observable-oriented service contracts to feed signal-based views. It is stable in Angular 22 along with resource and httpResource.

<a name="q520"></a>

### 520. A resource's value throws while rendering its failed state. What should be changed?

**Scenario**

Check error and value availability through the resource's public status/hasValue APIs before reading the value in a template or computed expression. Render an intentional recovery branch rather than assuming a result exists after every completion.

<a name="q521"></a>

### 521. What error categories does a template @boundary cover?

**Advanced**

The documented developer-preview API catches certain errors during rendering and change detection of child views. It is not a universal try/catch for unrelated asynchronous failures or arbitrary projected content.

<a name="q522"></a>

### 522. What is the purpose of router error boundaries in Angular 22.3?

**Advanced**

The developer-preview router feature can isolate route rendering/activation failures into a configured fallback component. Treat preview behavior as version-specific and test nested outlets, retry and navigation before adopting it broadly.

<a name="q523"></a>

### 523. A custom RouteReuseStrategy discards an opaque handle. What public API should be considered?

**Scenario**

Use the documented destroyDetachedRouteHandle utility when disposing cached handles rather than relying on private casts to retrieve component references. Track cache policies and provider teardown explicitly.

<a name="q524"></a>

### 524. How should teams evaluate experimental platform navigation in Angular 22?

**Advanced**

It integrates with the browser Navigation API through an opt-in feature. Check browser support, history/scroll restoration, accessibility announcements and router behavior before using it; experimental features may change.

<a name="q525"></a>

### 525. Why should a legacy webpack builder migration not be conflated with a TypeScript 7 migration?

**Advanced**

Angular 22 has deprecated older webpack-related builder paths; moving to the supported application builder has its own steps. TypeScript 7 compatibility work follows a separate compiler/tooling plan and does not override Angular 22's published compatibility range.
