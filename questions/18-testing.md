# 18. Testing, debugging and quality

[Return to index](../README.md) · 25 questions

Official reading: [testing](https://angular.dev/guide/testing) · [components-basics](https://angular.dev/guide/testing/components-basics) · [services](https://angular.dev/guide/testing/services) · [testing](https://angular.dev/guide/http/testing)

<!-- VISUAL:START -->

## Visual architecture: Component Testing Layers

```mermaid
flowchart LR
  U["Pure Signal/Service Unit Test"] --> C["TestBed + ComponentHarness"]
  C --> E["E2E Browser Flow"]
```
<!-- VISUAL:END -->

<a name="q426"></a>

### 426. What is a unit test in Angular development?

**Beginner**

**English:** It tests a focused behavior of a function, class or collaboration under controlled inputs. It should not depend on an external real API or on unrelated production services.

<!-- DEPTH:EN:START -->

**In practice:** A unit test isolates an individual behavior such as a validator or reducer with predictable inputs. Test boundary cases and outputs rather than private implementation details.

<!-- DEPTH:EN:END -->

**Hinglish:** Unit test focused function/class behavior controlled inputs ke saath verify karta hai. Unrelated production services aur real external API par depend nahi hona chahiye.

<!-- DEPTH:HI:START -->

**Aur samjho:** Unit test small behavior isolate karta hai, input/output aur edge cases assert karo.

<!-- DEPTH:HI:END -->

<a name="q427"></a>

### 427. How does integration testing differ from unit testing?

**Beginner**

**English:** Integration tests prove selected pieces work together, for instance a real template with real child directives and mocked HTTP. They are broader than logic-only tests but narrower than a full deployed browser journey.

<!-- DEPTH:EN:START -->

**In practice:** Integration tests combine real units such as a component, store and mock transport to verify their contracts work together. Unit tests alone can miss wiring failures.

<!-- DEPTH:EN:END -->

**Hinglish:** Integration test selected pieces together verify karta hai, jaise real component template aur mocked HTTP. Logic unit test se broad, whole deployed journey se narrower hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Integration test multiple units ka wiring/contract verify karta hai, unit test se alag.

<!-- DEPTH:HI:END -->

<a name="q428"></a>

### 428. What is end-to-end testing?

**Intermediate**

**English:** It drives the user-facing application through realistic flows using browser automation and suitable backend/test data. It validates integrations, but use smaller tests for precise failure localization and fast feedback.

<!-- DEPTH:EN:START -->

**In practice:** End-to-end tests exercise a user journey through the actual app using browser interactions, including navigation and visible outcomes. Use stable test data and avoid real consequential transactions.

<!-- DEPTH:EN:END -->

**Hinglish:** E2E browser automation real user flows appropriate test data/backend par simulate karti hai. Integration bugs pakadhti hai, par smaller tests failures locate karne mein faster hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** E2E browser user flow test karta hai; safe fixtures aur meaningful UI assertions use karo.

<!-- DEPTH:HI:END -->

<a name="q429"></a>

### 429. What is TestBed used for?

**Intermediate**

**English:** It configures an Angular testing environment with template imports, providers and overrides. It can instantiate tested services or components using Angular DI mechanisms instead of hand-constructing a complex dependency tree.

<!-- DEPTH:EN:START -->

**In practice:** TestBed configures Angular's test injector and compilation environment, allowing actual component/service construction with controlled providers. Keep configuration focused on the subject under test.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
TestBed.configureTestingModule({
  providers: [{ provide: Api, useValue: fakeApi }],
});
const service = TestBed.inject(Api);
```

**Expected behavior:** The injected API resolves to the test double.

**Hinglish:** TestBed Angular testing injector/template environment configure karta hai. Imports, providers aur overrides use karke actual DI behavior ke saath service/component instantiate karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** TestBed Angular DI/template setup test ke liye deta hai; unnecessary dependencies avoid.

<!-- DEPTH:HI:END -->

**Example samjho:** TestBed DI se real dependency replace kar sakte ho.

<a name="q430"></a>

### 430. What does ComponentFixture provide?

**Intermediate**

**English:** It exposes a component instance plus test-oriented rendering/DOM and stabilization methods. It helps test behavior through visible interactions and lifecycle, not just class fields.

<!-- DEPTH:EN:START -->

**In practice:** A fixture exposes the component instance and rendered DOM and supports synchronization with Angular. Assert the learner-facing behavior, not accidental class or markup implementation details.

<!-- DEPTH:EN:END -->

**Hinglish:** ComponentFixture instance, DOM rendering aur stabilization methods expose karta hai. Visible interactions aur lifecycle test karne ke liye useful, sirf class properties nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** ComponentFixture instance/DOM access deta hai, meaningful rendered/user behavior assert karo.

<!-- DEPTH:HI:END -->

<a name="q431"></a>

### 431. What should a component test assert first?

**Intermediate**

**English:** Prefer user-observable text, accessible names, disabled state and emitted actions for relevant interactions. Avoid overcoupling assertions to internal methods or incidental template structure.

<!-- DEPTH:EN:START -->

**In practice:** Start with behavior a user or consuming component observes, such as a heading, output or saved result. Then test relevant interactions and edge cases, not only component creation.

<!-- DEPTH:EN:END -->

**Hinglish:** Component test mein visible text, accessible labels, disabled state aur emitted action pehle assert karo. Private methods aur incidental CSS structure ko unnecessary couple mat karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Test pehle visible result/event assert kare; sirf component created check insufficient.

<!-- DEPTH:HI:END -->

<a name="q432"></a>

### 432. How do you test standalone components in TestBed?

**Intermediate**

**English:** Include the component in imports and provide required services or test doubles; configure overrides before creating its fixture. Use a focused test setup representative of actual ownership.

<!-- DEPTH:EN:START -->

**In practice:** Import a standalone component into TestBed with only the needed dependencies and providers. Drive its inputs, click controls and wait for normal stabilization.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
await TestBed.configureTestingModule({
  imports: [CourseCard],
}).compileComponents();
const fixture = TestBed.createComponent(CourseCard);
```

**Expected behavior:** The standalone component is imported and instantiated for testing.

**Hinglish:** Standalone component ko TestBed imports mein do aur dependencies ke compatible fakes/providers configure karo. Fixture create hone se pehle overrides apply karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Standalone component imports mein add karo; inputs/events aur actual DOM output test karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Standalone component declarations ke bajay imports mein jata hai.

<a name="q433"></a>

### 433. What is a component harness?

**Intermediate**

**English:** It offers a supported way to interact with a UI component through a stable behavioral abstraction rather than brittle DOM selectors. It is useful for shared libraries and Angular Material/CDK tests.

<!-- DEPTH:EN:START -->

**In practice:** Harnesses provide a supported interaction API for complex UI components, reducing dependence on internal DOM structure. Use their public behavior rather than relying on specific private selectors.

<!-- DEPTH:EN:END -->

**Hinglish:** Component harness stable behavioral interaction API deta hai instead of fragile DOM selector. Shared Angular Material/CDK components aur custom reusable controls mein useful.

<!-- DEPTH:HI:START -->

**Aur samjho:** Harness UI component ke public interactions test karta hai, internal markup changes se less brittle.

<!-- DEPTH:HI:END -->

<a name="q434"></a>

### 434. Why is an accessibility role locator preferable to a CSS class in UI tests?

**Intermediate**

**English:** It often selects based on the actual user-facing semantic contract. CSS classes may change for styling without affecting behavior, making tests fragile and less accessible.

<!-- DEPTH:EN:START -->

**In practice:** Role/name locators approximate how an accessible user finds controls and remain stable across styling changes. Use class selectors only when the class itself represents a needed condition.

<!-- DEPTH:EN:END -->

**Hinglish:** Accessibility role locator actual user-facing semantics target karta hai. Styling class rename par unnecessarily fail nahi hota aur semantic regressions detect kar sakta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Accessible role/name user intent match karta hai, CSS class styling ke saath change ho sakti hai.

<!-- DEPTH:HI:END -->

<a name="q435"></a>

### 435. When should a test use a spy instead of a fake implementation?

**Intermediate**

**English:** A spy verifies calls or controls specific collaborator responses; a fake simulates meaningful behavior of a contract. Choose the smallest double that reveals user-visible correctness without overfitting invocation counts.

<!-- DEPTH:EN:START -->

**In practice:** A fake implements behavior and can drive realistic state transitions; a spy observes calls or replaces specific behavior. Choose based on what the test needs to prove.

<!-- DEPTH:EN:END -->

**Hinglish:** Spy particular function call/response track karta hai; fake meaningful collaborator behavior simulate karta hai. Smallest appropriate test double choose karo, irrelevant call counts par overfit mat karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Fake realistic behavior deta hai, spy called arguments/interaction inspect karta hai.

<!-- DEPTH:HI:END -->

<a name="q436"></a>

### 436. How can you verify an Angular service's error handling?

**Intermediate**

**English:** Inject or supply a controllable collaborator that returns failure, assert the resulting typed error state, and verify the service can recover if that is part of its contract.

<!-- DEPTH:EN:START -->

**In practice:** Simulate transport or domain failures deliberately, assert the service emits or exposes the expected error state and confirm subsequent valid requests can recover.

<!-- DEPTH:EN:END -->

**Hinglish:** Service collaborator se controlled failure emit karao aur returned typed error state assert karo. Agar service recover karni chahiye to subsequent success bhi test karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Error handling test failure fixture ke baad recovery bhi check kare.

<!-- DEPTH:HI:END -->

<a name="q437"></a>

### 437. How do HttpTestingController methods help?

**Intermediate**

**English:** expectOne/match locate outstanding request expectations, flush controls outcomes, and verify ensures no unhandled requests remain. Assert actual method/body/auth policy instead of allowing any matching URL.

<!-- DEPTH:EN:START -->

**In practice:** HttpTestingController captures pending HTTP requests for assertions and controlled responses. Flush success/error cases and verify no unexpected outstanding requests at teardown.

<!-- DEPTH:EN:END -->

**Hinglish:** HttpTestingController expectOne/match requests locate karte hain, flush response control karta hai aur verify pending requests check karta hai. Actual URL/method/body/auth headers assert karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Controller request capture/flush karta hai; URL/method/body aur outstanding verify karo.

<!-- DEPTH:HI:END -->

<a name="q438"></a>

### 438. How do you test a reactive form without rendering it?

**Intermediate**

**English:** Create its typed form controls or invoke a pure form factory, set values and check group/field errors and status. Add component tests for displayed messages and submission interactions.

<!-- DEPTH:EN:START -->

**In practice:** Reactive controls can be constructed directly, set values and assert validation state without an Angular DOM. Include empty, boundary, reset and disabled-state behavior.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const field = new FormControl('', Validators.required);
console.assert(field.invalid);
field.setValue('Angular');
console.assert(field.valid);
```

**Expected behavior:** Required validation is testable without a DOM.

**Hinglish:** Reactive form class/control factory create karke values set aur group/field errors/status assert kar sakte ho. Actual displayed messages/submission ke liye separate component test chahiye.

<!-- DEPTH:HI:START -->

**Aur samjho:** Form model validation DOM ke bina testable hai; boundary/reset/disabled cases cover karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Reactive forms ka validation direct model test se ho jata hai.

<a name="q439"></a>

### 439. How should RxJS timing be tested?

**Intermediate**

**English:** Use a virtual scheduler such as TestScheduler to control time, assert emissions and subscriptions, and cover cancellation/ordering. Avoid real sleeps that depend on machine/network speed.

<!-- DEPTH:EN:START -->

**In practice:** Use virtual-time TestScheduler to represent emissions and expected timelines deterministically. Avoid real sleep durations that make concurrency tests flaky.

<!-- DEPTH:EN:END -->

**Hinglish:** RxJS timing ko TestScheduler virtual time se deterministically test karo. Cancellation aur ordering assert karo; real sleep flaky test ka cause ban sakta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** RxJS virtual-time marble test deterministic hai; arbitrary sleep avoid karo.

<!-- DEPTH:HI:END -->

<a name="q440"></a>

### 440. How do you test signal computed values?

**Intermediate**

**English:** Change source signals and read the computed result, testing dynamic dependencies and invalidation behavior. Keep effect/component scheduler tests separate when behavior depends on Angular stabilization.

<!-- DEPTH:EN:START -->

**In practice:** Computed values depend on writable sources; update a source signal and assert the derived result, including branch changes or equality cases. No component mounting is needed for pure derivations.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
import { signal, computed } from '@angular/core';
import assert from 'node:assert/strict';
const n = signal(3);
const square = computed(() => n() * n);
assert.equal(square(), 9);
n.set(4);
assert.equal(square(), 16);
```

**Expected behavior:** Both assertions pass without mounting a component.

**Hinglish:** Source signal update karke computed result read aur expected value compare karo. Conditional/dynamic dependencies bhi cover karo, component effect scheduling ke liye separate stabilization tests.

<!-- DEPTH:HI:START -->

**Aur samjho:** Signal source update karke computed output assert karo; branches/equality bhi test karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Pure computed logic ka deterministic unit test hai.

<a name="q441"></a>

### 441. How should the Angular 22 test stack be selected?

**Intermediate**

**English:** Current Angular docs designate Vitest as the primary runner after its stable Angular 21 integration. Existing Jest/Karma setups may be encountered in migrations; use the project's supported configuration and verify version-specific capabilities.

<!-- DEPTH:EN:START -->

**In practice:** Choose the supported runner and Angular test utilities for the installed framework version. Migrate tests incrementally and recheck browser-dependent and async behaviors instead of assuming runner equivalence.

<!-- DEPTH:EN:END -->

**Hinglish:** Angular 22 mein primary CLI runner Vitest hai (v21 integration stable). Legacy Jest/Karma projects migrate karte waqt exact supported setup aur capabilities verify karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Angular version-compatible runner choose karo; migration par async/browser tests reverify karo.

<!-- DEPTH:HI:END -->

<a name="q442"></a>

### 442. Why is fixture.whenStable useful?

**Intermediate**

**English:** It waits for stability according to fixture/application scheduling. Await it when verifying scheduled rendering behavior instead of blindly assuming synchronous completion after an asynchronous event.

<!-- DEPTH:EN:START -->

**In practice:** whenStable waits for Angular-reported asynchronous work to settle, then assertions can observe the scheduled result. It is not a substitute for controlling every unbounded external operation.

<!-- DEPTH:EN:END -->

**Hinglish:** fixture.whenStable application/fixture scheduling stable hone ka wait karta hai. Asynchronous interaction ke immediately baad DOM updated assume karne ki jagah await karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** whenStable Angular pending work settle hone ka wait karta hai, infinite task ka universal solution nahi.

<!-- DEPTH:HI:END -->

<a name="q443"></a>

### 443. What is a zoneless testing caveat with fakeAsync?

**Intermediate**

**English:** Legacy fakeAsync utilities are tied to zone-based integration; verify the chosen runner/setup supports them. For modern tests prefer runner-controlled timers, async awaits and deterministic observable testing as appropriate.

<!-- DEPTH:EN:START -->

**In practice:** Zone-dependent fakeAsync helpers rely on ZoneJS behavior. In zoneless tests, prefer documented async synchronization, fake timers where supported and deterministic stream testing.

<!-- DEPTH:EN:END -->

**Hinglish:** Legacy fakeAsync Zone-based testing integration par depend karta hai. Supported modern runner mein controlled timers, async awaits aur virtual Observable tests prefer karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Zoneless mein legacy fakeAsync assumptions test karo; async wait/supported timers use karo.

<!-- DEPTH:HI:END -->

<a name="q444"></a>

### 444. What should code coverage percentages not be confused with?

**Advanced**

**English:** Execution coverage does not demonstrate good assertions, realistic edge cases or correct requirements. Combine coverage signals with branch cases, mutation/regression checks and representative user scenarios.

<!-- DEPTH:EN:START -->

**In practice:** Coverage measures executed statements/branches, not correctness of assertions or risk coverage. A test that executes code without meaningful expectations can inflate coverage misleadingly.

<!-- DEPTH:EN:END -->

**Hinglish:** Coverage percentage batata hai kitna code execute hua, assertions meaningful hain ya nahi nahi batata. Real edge cases, regression aur user flows bhi test karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Coverage execution percentage hai, assertion quality nahi; important edge cases independently check karo.

<!-- DEPTH:HI:END -->

<a name="q445"></a>

### 445. A flaky test passes after adding a two-second sleep. How do you fix it?

**Scenario**

**English:** Identify the true completion condition such as rendered state, resolved mocked request or navigation. Wait explicitly for that condition with a bounded timeout and remove wall-clock dependencies where possible.

<!-- DEPTH:EN:START -->

**In practice:** Replace arbitrary waits with an observable condition, controlled event/fixture or virtual time. Assert the exact output after the required state transition occurs.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
// Playwright-style test:
await page.getByRole('button', { name: 'Save' }).click();
await page.getByRole('status').getByText('Saved').waitFor();
```

**Expected behavior:** The test waits for observable UI completion, not a fixed sleep.

**Hinglish:** Flaky test mein sleep add karna asli completion condition hide karta hai. Rendered state ya expected navigation/request result ke liye bounded explicit wait use karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Fixed sleep flaky test badhata hai; expected condition ka wait karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Slow CI runner par bhi meaningful condition wait hoti hai.

<a name="q446"></a>

### 446. A mocked API returns success for every request, hiding a broken URL. What should change?

**Scenario**

**English:** Assert the expected endpoint, request method, query/body details and response contract. Fail unexpected requests and exercise error cases so the test catches integration mistakes.

<!-- DEPTH:EN:START -->

**In practice:** Mock the transport at the HTTP boundary and assert the exact expected method/path/body. A catch-all success stub cannot detect a broken request contract.

<!-- DEPTH:EN:END -->

**Hinglish:** Mock har endpoint ko success deta ho to broken request unnoticed reh sakti hai. Expected method, URL, query/body define karo aur unexpected request ko fail karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Mock HTTP request URL/method/body check kare; always success stub real bug hide karega.

<!-- DEPTH:HI:END -->

<a name="q447"></a>

### 447. A component test accesses a private method to check a sorting algorithm. What would be better?

**Scenario**

**English:** Extract the algorithm as a pure function if it warrants independent logic testing, and verify sorted visible rows through the component API. Tests should allow internal refactoring without needless failure.

<!-- DEPTH:EN:START -->

**In practice:** Extract significant pure sorting/filtering logic into a separately testable function or test it through the public rendered output. Avoid coupling tests to private class methods.

<!-- DEPTH:EN:END -->

**Hinglish:** Private sorting method directly test karne ki jagah reusable pure algorithm extract karo ya component ke visible sorted rows assert karo. Refactor test unnecessarily na tode.

<!-- DEPTH:HI:START -->

**Aur samjho:** Sorting pure function ya public UI result se test karo; private method direct access avoid.

<!-- DEPTH:HI:END -->

<a name="q448"></a>

### 448. How should a CI pipeline verify Angular interview code samples?

**Advanced**

**English:** Pin compatible dependencies, run the lockfile install, compile templates strictly, execute deterministic tests and validate docs links/IDs. Clearly identify code samples that are illustrative only versus compiled and tested.

<!-- DEPTH:EN:START -->

**In practice:** Pin compatible dependencies, regenerate documentation, run strict Angular compilation and deterministic tests, and include browser tests for behavior that needs a DOM. Verify actual workflow results.

<!-- DEPTH:EN:END -->

**Hinglish:** CI mein pinned compatible deps, lockfile install, strict templates compile, deterministic tests aur docs link/IDs check karo. Compile-only illustrations ko runtime tested claim mat karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** CI lockfile + strict build + tests + browser QA run kare; workflow success verify karo.

<!-- DEPTH:HI:END -->

<a name="q449"></a>

### 449. A production error only occurs in an optimized build. What is your next step?

**Scenario**

**English:** Reproduce with a production-like build and configuration, preserve stack traces/source-map policy and inspect differences in lazy assets, minification and environment values. Add a regression that covers the actual failure condition.

<!-- DEPTH:EN:START -->

**In practice:** Reproduce with the same production configuration and inspect browser console/network and stack traces using safe source-map access. Compare build flags and isolate the failing optimized path.

<!-- DEPTH:EN:END -->

**Hinglish:** Production-only bug reproduce karne ke liye same optimized build/config use karo. Stack trace/source-map aur lazy assets differences inspect karke actual failing condition ka regression test add karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Production-only issue same optimized build mein reproduce karo; console/network/source map analyze.

<!-- DEPTH:HI:END -->

<a name="q450"></a>

### 450. How do you decide which Angular bugs require browser tests?

**Advanced**

**English:** If behavior depends on actual focus, layout, network/SSR or hydration integration, use browser-level coverage. Pure calculations, state transitions and validator rules generally benefit from faster unit tests.

<!-- DEPTH:EN:START -->

**In practice:** Use browser tests when DOM, routing, focus, responsive layout, hydration or actual scheduling determines correctness. Keep pure calculations in fast unit tests.

<!-- DEPTH:EN:END -->

**Hinglish:** Actual focus/layout/SSR/hydration/network integration dependent bug ke liye browser tests useful hain. Pure validator, state transitions aur calculation fast unit tests se cover karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** UI focus/routing/layout/hydration ko real browser test chahiye; pure logic unit test.

<!-- DEPTH:HI:END -->
