# 18. Testing, debugging and quality

[Return to index](../README.md) · 25 questions

Official reading: [testing](https://angular.dev/guide/testing) · [components-basics](https://angular.dev/guide/testing/components-basics) · [services](https://angular.dev/guide/testing/services) · [testing](https://angular.dev/guide/http/testing)

<a name="q426"></a>

### 426. What is a unit test in Angular development?

**Beginner**

It tests a focused behavior of a function, class or collaboration under controlled inputs. It should not depend on an external real API or on unrelated production services.

<a name="q427"></a>

### 427. How does integration testing differ from unit testing?

**Beginner**

Integration tests prove selected pieces work together, for instance a real template with real child directives and mocked HTTP. They are broader than logic-only tests but narrower than a full deployed browser journey.

<a name="q428"></a>

### 428. What is end-to-end testing?

**Intermediate**

It drives the user-facing application through realistic flows using browser automation and suitable backend/test data. It validates integrations, but use smaller tests for precise failure localization and fast feedback.

<a name="q429"></a>

### 429. What is TestBed used for?

**Intermediate**

It configures an Angular testing environment with template imports, providers and overrides. It can instantiate tested services or components using Angular DI mechanisms instead of hand-constructing a complex dependency tree.

<a name="q430"></a>

### 430. What does ComponentFixture provide?

**Intermediate**

It exposes a component instance plus test-oriented rendering/DOM and stabilization methods. It helps test behavior through visible interactions and lifecycle, not just class fields.

<a name="q431"></a>

### 431. What should a component test assert first?

**Intermediate**

Prefer user-observable text, accessible names, disabled state and emitted actions for relevant interactions. Avoid overcoupling assertions to internal methods or incidental template structure.

<a name="q432"></a>

### 432. How do you test standalone components in TestBed?

**Intermediate**

Include the component in imports and provide required services or test doubles; configure overrides before creating its fixture. Use a focused test setup representative of actual ownership.

<a name="q433"></a>

### 433. What is a component harness?

**Intermediate**

It offers a supported way to interact with a UI component through a stable behavioral abstraction rather than brittle DOM selectors. It is useful for shared libraries and Angular Material/CDK tests.

<a name="q434"></a>

### 434. Why is an accessibility role locator preferable to a CSS class in UI tests?

**Intermediate**

It often selects based on the actual user-facing semantic contract. CSS classes may change for styling without affecting behavior, making tests fragile and less accessible.

<a name="q435"></a>

### 435. When should a test use a spy instead of a fake implementation?

**Intermediate**

A spy verifies calls or controls specific collaborator responses; a fake simulates meaningful behavior of a contract. Choose the smallest double that reveals user-visible correctness without overfitting invocation counts.

<a name="q436"></a>

### 436. How can you verify an Angular service's error handling?

**Intermediate**

Inject or supply a controllable collaborator that returns failure, assert the resulting typed error state, and verify the service can recover if that is part of its contract.

<a name="q437"></a>

### 437. How do HttpTestingController methods help?

**Intermediate**

expectOne/match locate outstanding request expectations, flush controls outcomes, and verify ensures no unhandled requests remain. Assert actual method/body/auth policy instead of allowing any matching URL.

<a name="q438"></a>

### 438. How do you test a reactive form without rendering it?

**Intermediate**

Create its typed form controls or invoke a pure form factory, set values and check group/field errors and status. Add component tests for displayed messages and submission interactions.

<a name="q439"></a>

### 439. How should RxJS timing be tested?

**Intermediate**

Use a virtual scheduler such as TestScheduler to control time, assert emissions and subscriptions, and cover cancellation/ordering. Avoid real sleeps that depend on machine/network speed.

<a name="q440"></a>

### 440. How do you test signal computed values?

**Intermediate**

Change source signals and read the computed result, testing dynamic dependencies and invalidation behavior. Keep effect/component scheduler tests separate when behavior depends on Angular stabilization.

<a name="q441"></a>

### 441. How should the Angular 22 test stack be selected?

**Intermediate**

Current Angular docs designate Vitest as the primary runner after its stable Angular 21 integration. Existing Jest/Karma setups may be encountered in migrations; use the project's supported configuration and verify version-specific capabilities.

<a name="q442"></a>

### 442. Why is fixture.whenStable useful?

**Intermediate**

It waits for stability according to fixture/application scheduling. Await it when verifying scheduled rendering behavior instead of blindly assuming synchronous completion after an asynchronous event.

<a name="q443"></a>

### 443. What is a zoneless testing caveat with fakeAsync?

**Intermediate**

Legacy fakeAsync utilities are tied to zone-based integration; verify the chosen runner/setup supports them. For modern tests prefer runner-controlled timers, async awaits and deterministic observable testing as appropriate.

<a name="q444"></a>

### 444. What should code coverage percentages not be confused with?

**Advanced**

Execution coverage does not demonstrate good assertions, realistic edge cases or correct requirements. Combine coverage signals with branch cases, mutation/regression checks and representative user scenarios.

<a name="q445"></a>

### 445. A flaky test passes after adding a two-second sleep. How do you fix it?

**Scenario**

Identify the true completion condition such as rendered state, resolved mocked request or navigation. Wait explicitly for that condition with a bounded timeout and remove wall-clock dependencies where possible.

<a name="q446"></a>

### 446. A mocked API returns success for every request, hiding a broken URL. What should change?

**Scenario**

Assert the expected endpoint, request method, query/body details and response contract. Fail unexpected requests and exercise error cases so the test catches integration mistakes.

<a name="q447"></a>

### 447. A component test accesses a private method to check a sorting algorithm. What would be better?

**Scenario**

Extract the algorithm as a pure function if it warrants independent logic testing, and verify sorted visible rows through the component API. Tests should allow internal refactoring without needless failure.

<a name="q448"></a>

### 448. How should a CI pipeline verify Angular interview code samples?

**Advanced**

Pin compatible dependencies, run the lockfile install, compile templates strictly, execute deterministic tests and validate docs links/IDs. Clearly identify code samples that are illustrative only versus compiled and tested.

<a name="q449"></a>

### 449. A production error only occurs in an optimized build. What is your next step?

**Scenario**

Reproduce with a production-like build and configuration, preserve stack traces/source-map policy and inspect differences in lazy assets, minification and environment values. Add a regression that covers the actual failure condition.

<a name="q450"></a>

### 450. How do you decide which Angular bugs require browser tests?

**Advanced**

If behavior depends on actual focus, layout, network/SSR or hydration integration, use browser-level coverage. Pure calculations, state transitions and validator rules generally benefit from faster unit tests.
