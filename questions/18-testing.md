# 18. Testing, debugging and quality

[Return to index](../README.md) · 25 questions

Official reading: [testing](https://angular.dev/guide/testing) · [components-basics](https://angular.dev/guide/testing/components-basics) · [services](https://angular.dev/guide/testing/services) · [testing](https://angular.dev/guide/http/testing)

<a name="q426"></a>

### 426. What is a unit test in Angular development?

**Beginner**

**English:** It tests a focused behavior of a function, class or collaboration under controlled inputs. It should not depend on an external real API or on unrelated production services.

**Hinglish:** Unit test focused function/class behavior controlled inputs ke saath verify karta hai. Unrelated production services aur real external API par depend nahi hona chahiye.

<a name="q427"></a>

### 427. How does integration testing differ from unit testing?

**Beginner**

**English:** Integration tests prove selected pieces work together, for instance a real template with real child directives and mocked HTTP. They are broader than logic-only tests but narrower than a full deployed browser journey.

**Hinglish:** Integration test selected pieces together verify karta hai, jaise real component template aur mocked HTTP. Logic unit test se broad, whole deployed journey se narrower hai.

<a name="q428"></a>

### 428. What is end-to-end testing?

**Intermediate**

**English:** It drives the user-facing application through realistic flows using browser automation and suitable backend/test data. It validates integrations, but use smaller tests for precise failure localization and fast feedback.

**Hinglish:** E2E browser automation real user flows appropriate test data/backend par simulate karti hai. Integration bugs pakadhti hai, par smaller tests failures locate karne mein faster hain.

<a name="q429"></a>

### 429. What is TestBed used for?

**Intermediate**

**English:** It configures an Angular testing environment with template imports, providers and overrides. It can instantiate tested services or components using Angular DI mechanisms instead of hand-constructing a complex dependency tree.

**Practical example (illustrative excerpt)**

```typescript
TestBed.configureTestingModule({
  providers: [{ provide: Api, useValue: fakeApi }],
});
const service = TestBed.inject(Api);
```

**Expected behavior:** The injected API resolves to the test double.

**Hinglish:** TestBed Angular testing injector/template environment configure karta hai. Imports, providers aur overrides use karke actual DI behavior ke saath service/component instantiate karo.

**Example samjho:** TestBed DI se real dependency replace kar sakte ho.

<a name="q430"></a>

### 430. What does ComponentFixture provide?

**Intermediate**

**English:** It exposes a component instance plus test-oriented rendering/DOM and stabilization methods. It helps test behavior through visible interactions and lifecycle, not just class fields.

**Hinglish:** ComponentFixture instance, DOM rendering aur stabilization methods expose karta hai. Visible interactions aur lifecycle test karne ke liye useful, sirf class properties nahi.

<a name="q431"></a>

### 431. What should a component test assert first?

**Intermediate**

**English:** Prefer user-observable text, accessible names, disabled state and emitted actions for relevant interactions. Avoid overcoupling assertions to internal methods or incidental template structure.

**Hinglish:** Component test mein visible text, accessible labels, disabled state aur emitted action pehle assert karo. Private methods aur incidental CSS structure ko unnecessary couple mat karo.

<a name="q432"></a>

### 432. How do you test standalone components in TestBed?

**Intermediate**

**English:** Include the component in imports and provide required services or test doubles; configure overrides before creating its fixture. Use a focused test setup representative of actual ownership.

**Practical example (illustrative excerpt)**

```typescript
await TestBed.configureTestingModule({
  imports: [CourseCard],
}).compileComponents();
const fixture = TestBed.createComponent(CourseCard);
```

**Expected behavior:** The standalone component is imported and instantiated for testing.

**Hinglish:** Standalone component ko TestBed imports mein do aur dependencies ke compatible fakes/providers configure karo. Fixture create hone se pehle overrides apply karo.

**Example samjho:** Standalone component declarations ke bajay imports mein jata hai.

<a name="q433"></a>

### 433. What is a component harness?

**Intermediate**

**English:** It offers a supported way to interact with a UI component through a stable behavioral abstraction rather than brittle DOM selectors. It is useful for shared libraries and Angular Material/CDK tests.

**Hinglish:** Component harness stable behavioral interaction API deta hai instead of fragile DOM selector. Shared Angular Material/CDK components aur custom reusable controls mein useful.

<a name="q434"></a>

### 434. Why is an accessibility role locator preferable to a CSS class in UI tests?

**Intermediate**

**English:** It often selects based on the actual user-facing semantic contract. CSS classes may change for styling without affecting behavior, making tests fragile and less accessible.

**Hinglish:** Accessibility role locator actual user-facing semantics target karta hai. Styling class rename par unnecessarily fail nahi hota aur semantic regressions detect kar sakta hai.

<a name="q435"></a>

### 435. When should a test use a spy instead of a fake implementation?

**Intermediate**

**English:** A spy verifies calls or controls specific collaborator responses; a fake simulates meaningful behavior of a contract. Choose the smallest double that reveals user-visible correctness without overfitting invocation counts.

**Hinglish:** Spy particular function call/response track karta hai; fake meaningful collaborator behavior simulate karta hai. Smallest appropriate test double choose karo, irrelevant call counts par overfit mat karo.

<a name="q436"></a>

### 436. How can you verify an Angular service's error handling?

**Intermediate**

**English:** Inject or supply a controllable collaborator that returns failure, assert the resulting typed error state, and verify the service can recover if that is part of its contract.

**Hinglish:** Service collaborator se controlled failure emit karao aur returned typed error state assert karo. Agar service recover karni chahiye to subsequent success bhi test karo.

<a name="q437"></a>

### 437. How do HttpTestingController methods help?

**Intermediate**

**English:** expectOne/match locate outstanding request expectations, flush controls outcomes, and verify ensures no unhandled requests remain. Assert actual method/body/auth policy instead of allowing any matching URL.

**Hinglish:** HttpTestingController expectOne/match requests locate karte hain, flush response control karta hai aur verify pending requests check karta hai. Actual URL/method/body/auth headers assert karo.

<a name="q438"></a>

### 438. How do you test a reactive form without rendering it?

**Intermediate**

**English:** Create its typed form controls or invoke a pure form factory, set values and check group/field errors and status. Add component tests for displayed messages and submission interactions.

**Practical example (illustrative excerpt)**

```typescript
const field = new FormControl('', Validators.required);
console.assert(field.invalid);
field.setValue('Angular');
console.assert(field.valid);
```

**Expected behavior:** Required validation is testable without a DOM.

**Hinglish:** Reactive form class/control factory create karke values set aur group/field errors/status assert kar sakte ho. Actual displayed messages/submission ke liye separate component test chahiye.

**Example samjho:** Reactive forms ka validation direct model test se ho jata hai.

<a name="q439"></a>

### 439. How should RxJS timing be tested?

**Intermediate**

**English:** Use a virtual scheduler such as TestScheduler to control time, assert emissions and subscriptions, and cover cancellation/ordering. Avoid real sleeps that depend on machine/network speed.

**Hinglish:** RxJS timing ko TestScheduler virtual time se deterministically test karo. Cancellation aur ordering assert karo; real sleep flaky test ka cause ban sakta hai.

<a name="q440"></a>

### 440. How do you test signal computed values?

**Intermediate**

**English:** Change source signals and read the computed result, testing dynamic dependencies and invalidation behavior. Keep effect/component scheduler tests separate when behavior depends on Angular stabilization.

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

**Example samjho:** Pure computed logic ka deterministic unit test hai.

<a name="q441"></a>

### 441. How should the Angular 22 test stack be selected?

**Intermediate**

**English:** Current Angular docs designate Vitest as the primary runner after its stable Angular 21 integration. Existing Jest/Karma setups may be encountered in migrations; use the project's supported configuration and verify version-specific capabilities.

**Hinglish:** Angular 22 mein primary CLI runner Vitest hai (v21 integration stable). Legacy Jest/Karma projects migrate karte waqt exact supported setup aur capabilities verify karo.

<a name="q442"></a>

### 442. Why is fixture.whenStable useful?

**Intermediate**

**English:** It waits for stability according to fixture/application scheduling. Await it when verifying scheduled rendering behavior instead of blindly assuming synchronous completion after an asynchronous event.

**Hinglish:** fixture.whenStable application/fixture scheduling stable hone ka wait karta hai. Asynchronous interaction ke immediately baad DOM updated assume karne ki jagah await karo.

<a name="q443"></a>

### 443. What is a zoneless testing caveat with fakeAsync?

**Intermediate**

**English:** Legacy fakeAsync utilities are tied to zone-based integration; verify the chosen runner/setup supports them. For modern tests prefer runner-controlled timers, async awaits and deterministic observable testing as appropriate.

**Hinglish:** Legacy fakeAsync Zone-based testing integration par depend karta hai. Supported modern runner mein controlled timers, async awaits aur virtual Observable tests prefer karo.

<a name="q444"></a>

### 444. What should code coverage percentages not be confused with?

**Advanced**

**English:** Execution coverage does not demonstrate good assertions, realistic edge cases or correct requirements. Combine coverage signals with branch cases, mutation/regression checks and representative user scenarios.

**Hinglish:** Coverage percentage batata hai kitna code execute hua, assertions meaningful hain ya nahi nahi batata. Real edge cases, regression aur user flows bhi test karo.

<a name="q445"></a>

### 445. A flaky test passes after adding a two-second sleep. How do you fix it?

**Scenario**

**English:** Identify the true completion condition such as rendered state, resolved mocked request or navigation. Wait explicitly for that condition with a bounded timeout and remove wall-clock dependencies where possible.

**Practical example (illustrative excerpt)**

```typescript
// Playwright-style test:
await page.getByRole('button', { name: 'Save' }).click();
await page.getByRole('status').getByText('Saved').waitFor();
```

**Expected behavior:** The test waits for observable UI completion, not a fixed sleep.

**Hinglish:** Flaky test mein sleep add karna asli completion condition hide karta hai. Rendered state ya expected navigation/request result ke liye bounded explicit wait use karo.

**Example samjho:** Slow CI runner par bhi meaningful condition wait hoti hai.

<a name="q446"></a>

### 446. A mocked API returns success for every request, hiding a broken URL. What should change?

**Scenario**

**English:** Assert the expected endpoint, request method, query/body details and response contract. Fail unexpected requests and exercise error cases so the test catches integration mistakes.

**Hinglish:** Mock har endpoint ko success deta ho to broken request unnoticed reh sakti hai. Expected method, URL, query/body define karo aur unexpected request ko fail karo.

<a name="q447"></a>

### 447. A component test accesses a private method to check a sorting algorithm. What would be better?

**Scenario**

**English:** Extract the algorithm as a pure function if it warrants independent logic testing, and verify sorted visible rows through the component API. Tests should allow internal refactoring without needless failure.

**Hinglish:** Private sorting method directly test karne ki jagah reusable pure algorithm extract karo ya component ke visible sorted rows assert karo. Refactor test unnecessarily na tode.

<a name="q448"></a>

### 448. How should a CI pipeline verify Angular interview code samples?

**Advanced**

**English:** Pin compatible dependencies, run the lockfile install, compile templates strictly, execute deterministic tests and validate docs links/IDs. Clearly identify code samples that are illustrative only versus compiled and tested.

**Hinglish:** CI mein pinned compatible deps, lockfile install, strict templates compile, deterministic tests aur docs link/IDs check karo. Compile-only illustrations ko runtime tested claim mat karo.

<a name="q449"></a>

### 449. A production error only occurs in an optimized build. What is your next step?

**Scenario**

**English:** Reproduce with a production-like build and configuration, preserve stack traces/source-map policy and inspect differences in lazy assets, minification and environment values. Add a regression that covers the actual failure condition.

**Hinglish:** Production-only bug reproduce karne ke liye same optimized build/config use karo. Stack trace/source-map aur lazy assets differences inspect karke actual failing condition ka regression test add karo.

<a name="q450"></a>

### 450. How do you decide which Angular bugs require browser tests?

**Advanced**

**English:** If behavior depends on actual focus, layout, network/SSR or hydration integration, use browser-level coverage. Pure calculations, state transitions and validator rules generally benefit from faster unit tests.

**Hinglish:** Actual focus/layout/SSR/hydration/network integration dependent bug ke liye browser tests useful hain. Pure validator, state transitions aur calculation fast unit tests se cover karo.
