# 08. Dependency injection and providers

[Return to index](../README.md) · 25 questions

Official reading: [di](https://angular.dev/guide/di) · [dependency-injection-providers](https://angular.dev/guide/di/dependency-injection-providers) · [hierarchical-dependency-injection](https://angular.dev/guide/di/hierarchical-dependency-injection) · [dependency-injection-context](https://angular.dev/guide/di/dependency-injection-context)

<!-- VISUAL:START -->

## Visual architecture: Hierarchical Injector Lookup

```mermaid
flowchart TD
  E["ElementInjector (Component)"] -->|miss| P["Parent ElementInjector"]
  P -->|miss| ENV["EnvironmentInjector (root)"]
  ENV -->|miss| N["NullInjector -> Error (unless optional)"]
```
<!-- VISUAL:END -->

<a name="q176"></a>

### 176. What is dependency injection?

**Beginner**

**English:** An injector creates or locates services using declared tokens and provider rules. Classes consume dependencies rather than constructing every collaborator directly, enabling substitution and explicit lifetime management.

<!-- DEPTH:EN:START -->

**In practice:** DI separates consumers from concrete constructors, making configuration and tests easier. A component can request a repository token and receive a production or test implementation.

<!-- DEPTH:EN:END -->

**Practical example (conceptual diagram)**

```text
Component → inject(CourseService) → nearest matching provider → service instance
```

**Expected behavior:** The consumer requests the dependency instead of constructing it.

**Hinglish:** DI mein class har dependency khud construct nahi karti; injector token aur provider rules se dependency resolve karta hai. Testing aur ownership dono easy hote hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** DI se component implementation create nahi karta, injector repository provide karta hai; test mein fake inject karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Component service khud new nahi karta; injector supply karta hai.

<a name="q177"></a>

### 177. What does providedIn root mean on an injectable service?

**Beginner**

**English:** It makes a provider available in the application root environment injector, normally yielding a shared instance per relevant app root. Tree shaking can remove unused injectable definitions.

<!-- DEPTH:EN:START -->

**In practice:** The root injector normally retains a shared service instance for the app lifetime. Use a narrower provider if state should reset when a feature or account changes.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
@Injectable({ providedIn: 'root' })
export class CourseService {}
```

**Expected behavior:** The default root provider usually shares one instance within the application root injector.

**Hinglish:** providedIn:'root' root environment injector mein service available karta hai. Aam taur par ek app-root instance milta hai; unused definitions tree-shake ho sakti hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** Root service shared app lifetime hoti hai; feature-specific state ke liye narrow injector choose karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Root scope service instance app injector mein share hota hai.

<a name="q178"></a>

### 178. What does inject() return?

**Beginner**

**English:** It resolves a token from the active injection context under optional modifier settings. It is a public alternative to constructor injection; calling it in an arbitrary later callback without an injection context fails.

<!-- DEPTH:EN:START -->

**In practice:** inject resolves the nearest available provider for the runtime token under the current injection context and options. Missing nonoptional tokens produce a clear injection error.

<!-- DEPTH:EN:END -->

**Hinglish:** inject(token) current injection context se dependency resolve karta hai. Baad mein arbitrary callback mein bina context invoke karoge to injection error aa sakta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** inject runtime token ke matching provider resolve karta hai; missing required dependency error deta hai.

<!-- DEPTH:HI:END -->

<a name="q179"></a>

### 179. Which places provide a valid injection context?

**Intermediate**

**English:** Constructors and class field initializers of Angular-created types, provider factories, and callbacks explicitly run in an injection context are typical examples. A method invoked asynchronously later does not inherit the old context automatically.

<!-- DEPTH:EN:START -->

**In practice:** Constructor, field initializer and synchronous provider factories are common valid contexts. Lifecycle methods and arbitrary asynchronous callbacks require a captured dependency or explicit context.

<!-- DEPTH:EN:END -->

**Hinglish:** Angular-created class constructor, field initializer aur provider factory injection context de sakte hain. Async continuation purana context automatically inherit nahi karti.

<!-- DEPTH:HI:START -->

**Aur samjho:** inject constructor/field/provider factory mein valid hai; async callback mein dependency pehle capture karo.

<!-- DEPTH:HI:END -->

<a name="q180"></a>

### 180. What is InjectionToken used for?

**Intermediate**

**English:** It identifies a runtime dependency whose shape may be an erased TypeScript interface, primitive or function. Its generic type helps consumers, while identity is determined by the token object.

<!-- DEPTH:EN:START -->

**In practice:** Tokens provide runtime identity for a non-class contract or configuration value. Export a shared token instance; creating another token with the same description is not equivalent.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const API_URL = new InjectionToken<string>('API_URL');
const providers = [{ provide: API_URL, useValue: '/api' }];
```

**Expected behavior:** Injecting API_URL resolves the configured string.

**Hinglish:** InjectionToken runtime identifier hai, jise erased interface ya configuration type ke saath typed bana sakte hain. Token ka object identity resolution decide karta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** InjectionToken description same hone se identity same nahi; shared token export/import karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Interface ki jagah runtime token DI key banta hai.

<a name="q181"></a>

### 181. What is useValue in a provider?

**Intermediate**

**English:** It supplies an existing value for a token, often immutable configuration or a test double. It does not call a constructor/factory; treat shared object mutation as a deliberate policy.

<!-- DEPTH:EN:START -->

**In practice:** useValue is useful for immutable config or a simple test double. Do not provide shared mutable objects indiscriminately when consumers require isolated state.

<!-- DEPTH:EN:END -->

**Practical example (exercise excerpt)**

```typescript
import { InjectionToken } from '@angular/core';
const API_ORIGIN = new InjectionToken<string>('API_ORIGIN');
const providers = [
  { provide: API_ORIGIN, useValue: 'https://api.example.invalid' },
];
```

**Expected behavior:** The token resolves the already-created string. See [DI exercise and tests](../examples/providers.ts).

**Hinglish:** useValue existing value ko provider banata hai: configuration ya test double jaise. Factory/constructor call nahi hoti; mutable shared object ki policy clear rakho.

<!-- DEPTH:HI:START -->

**Aur samjho:** useValue config/fake ke liye useful, mutable shared state ke scope par dhyaan.

<!-- DEPTH:HI:END -->

**Example samjho:** useValue ko factory invoke karne ki zaroorat nahi.

<a name="q182"></a>

### 182. What is useClass in a provider?

**Intermediate**

**English:** It resolves a token using the specified class implementation. The target class can have dependencies resolved by DI; substitution helps swap implementations without modifying consumers.

<!-- DEPTH:EN:START -->

**In practice:** useClass maps the token to an implementation constructed through DI. Separate useClass providers can create independent instances even if they name the same class.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const providers = [{ provide: Logger, useClass: ConsoleLogger }];
```

**Expected behavior:** Requests for Logger use the configured implementation class.

**Hinglish:** useClass token ki dependency specified class se instantiate karta hai. Implementation badal sakte ho bina consumer modify kiye; class ki dependencies DI se resolve hoti hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** useClass provider implementation class resolve karta hai; alag provider se separate instance ho sakta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** Token Logger hai, instance ConsoleLogger ka milta hai.

<a name="q183"></a>

### 183. What is useExisting in a provider?

**Intermediate**

**English:** It aliases one token to an already provided token, preserving that provider's identity. Unlike using the same class twice with useClass, aliasing avoids accidentally constructing separate instances.

<!-- DEPTH:EN:START -->

**In practice:** useExisting aliases another provider without constructing an additional object. This matters when both interfaces must observe the same state or lifecycle.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
import { InjectionToken, Injector } from '@angular/core';
const ORIGINAL = new InjectionToken<object>('original');
const ALIAS = new InjectionToken<object>('alias');
const injector = Injector.create({
  providers: [
    { provide: ORIGINAL, useValue: { theme: 'dark' } },
    { provide: ALIAS, useExisting: ORIGINAL },
  ],
});
console.log(injector.get(ORIGINAL) === injector.get(ALIAS));
```

**Expected behavior:** Output: true; alias preserves identity. [Deterministic behavior test](../examples/bilingual-snippets.test.ts).

**Hinglish:** useExisting ek token ko already registered token ka alias banata hai. useClass separately instance create kar sakta hai; alias same identity preserve karta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** useExisting same instance alias karta hai; useClass duplicate instance bana sakta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** Dono tokens se same instance resolve hota hai.

<a name="q184"></a>

### 184. What is useFactory in a provider?

**Intermediate**

**English:** It computes a value through a factory, optionally using DI inside the factory context. It can select configuration-specific implementations; factories should have explicit, predictable resource ownership.

<!-- DEPTH:EN:START -->

**In practice:** A factory computes configuration or creates a dependency using other injected values. Keep the factory synchronous and avoid uncontrolled side effects during instantiation.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const providers = [{ provide: API_URL, useFactory: () => inject(Config).apiUrl }];
```

**Expected behavior:** The factory resolves the URL from another injected service.

**Hinglish:** useFactory context mein function call karke provider value banata hai. Environment-based implementation choose kar sakte ho, lifecycle aur resource ownership clear honi chahiye.

<!-- DEPTH:HI:START -->

**Aur samjho:** Factory dependencies se value create karti hai; synchronous DI context maintain karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Factory valid injection context mein config se value bana sakti hai.

<a name="q185"></a>

### 185. What does multi: true configure?

**Intermediate**

**English:** It aggregates multiple contributions for a token into an array, enabling plugin-like extension lists. Every provider for that token must follow compatible multi-provider semantics.

<!-- DEPTH:EN:START -->

**In practice:** Multi providers allow independent features to contribute hooks to one token. Consumers should document order assumptions and distinguish multi from non-multi configuration.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const providers = [
  { provide: HOOKS, useValue: 'audit', multi: true },
  { provide: HOOKS, useValue: 'metrics', multi: true },
];
```

**Expected behavior:** The multi token resolves an array of contributions.

**Hinglish:** multi:true ek token ke multiple contributions ko array mein aggregate karta hai. Us token ke providers compatible multi-provider configuration hone chahiye.

<!-- DEPTH:HI:START -->

**Aur samjho:** multi token array contributions collect karta hai; ordering aur token configuration consistent rakho.

<!-- DEPTH:HI:END -->

**Example samjho:** Multi providers ek token ke under array mein collect hote hain.

<a name="q186"></a>

### 186. What is an environment injector?

**Intermediate**

**English:** It supplies providers scoped to an app or other environment such as routes, outside the element tree. Modern standalone application configuration defines root environment providers.

<!-- DEPTH:EN:START -->

**In practice:** Environment injectors provide application and route-level scopes outside the DOM element hierarchy. Route-scoped dependencies can avoid retaining feature data for the whole app.

<!-- DEPTH:EN:END -->

**Practical example (conceptual diagram)**

```text
Root EnvironmentInjector
 └─ Route EnvironmentInjector (feature-scoped providers)
     └─ Component element injector
```

**Expected behavior:** Angular searches element and environment hierarchies according to the request.

**Hinglish:** Environment injector element tree se bahar app ya route scope ke providers sambhalta hai. Standalone app config root environment providers define karta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** EnvironmentInjector root/route scope manage karta hai, feature state lifetime narrow kar sakte ho.

<!-- DEPTH:HI:END -->

**Example samjho:** Route injector feature scope deta hai; component injector alag boundary hai.

<a name="q187"></a>

### 187. What is an element injector?

**Intermediate**

**English:** It resolves providers associated with components/directives in the view hierarchy. A component-level provider can create per-instance state that descendants resolve through that injector hierarchy.

<!-- DEPTH:EN:START -->

**In practice:** Element injectors are tied to component/directive hosts and participate in the hierarchical lookup. A local provider may shadow a root service for that component subtree.

<!-- DEPTH:EN:END -->

**Hinglish:** Element injector component/directive hierarchy ke providers resolve karta hai. Component-level provider per-instance state create kar sakta hai, descendants usko resolve karte hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** Element injector host-level provider scope deta hai; root instance shadow ho sakta hai.

<!-- DEPTH:HI:END -->

<a name="q188"></a>

### 188. When would a route provider be preferable to a root provider?

**Intermediate**

**English:** When a feature needs isolated configuration or state shared among its route subtree, route scope avoids a global service. Confirm lifecycle with routing behavior rather than assuming navigation always destroys every provider.

<!-- DEPTH:EN:START -->

**In practice:** Use a route provider for a checkout or dashboard state store that should belong to that route. Beware reuse strategies that intentionally retain detached route state.

<!-- DEPTH:EN:END -->

**Hinglish:** Feature-specific state/config ko route subtree tak limit karna ho to route provider useful hai. Navigation ke saath injector destruction automatic assume mat karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Route provider feature state isolate karta hai; route reuse ho to state longer live reh sakti hai.

<!-- DEPTH:HI:END -->

<a name="q189"></a>

### 189. How do providers and viewProviders differ?

**Intermediate**

**English:** Both configure component-related DI, but viewProviders are intended for view children and are not available to projected content through the same visibility rule. Choose deliberately based on the component contract.

<!-- DEPTH:EN:START -->

**In practice:** Providers may be visible to projected consumers while viewProviders are limited to the component's own view resolution rules. Choose based on the intended visibility boundary.

<!-- DEPTH:EN:END -->

**Hinglish:** providers aur viewProviders component-level DI configure karte hain. viewProviders view children ke liye visibility rakhte hain, projected content ko wohi access rule nahi milta.

<!-- DEPTH:HI:START -->

**Aur samjho:** viewProviders view ke andar scope limit karta hai; projected content ke visibility rules separate hain.

<!-- DEPTH:HI:END -->

<a name="q190"></a>

### 190. How does optional injection behave?

**Intermediate**

**English:** With the optional setting, missing tokens resolve to null instead of throwing a missing-provider error. The consumer must handle the absent dependency explicitly.

<!-- DEPTH:EN:START -->

**In practice:** Optional injection is appropriate for optional integrations such as analytics adapters. Handle null explicitly; don't hide mandatory configuration errors with optional everywhere.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const logger = inject(LOGGER, { optional: true });
logger?.log('Ready');
```

**Expected behavior:** An absent optional provider returns null instead of throwing.

**Hinglish:** optional injection mein missing token par error ke badle null milta hai. Consumer ko absent dependency explicitly handle karni padegi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Optional integration missing ho sakti hai, null handle karo; required dependency optional bana kar error hide mat karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Optional token missing ho to null; guard ke saath use karo.

<a name="q191"></a>

### 191. What does self injection restrict?

**Intermediate**

**English:** It restricts lookup to the current injector. Use it when a dependency must be explicitly supplied at that boundary rather than accidentally inherited from a parent.

<!-- DEPTH:EN:START -->

**In practice:** Self restricts lookup to the current injector; useful when a directive must coordinate with a provider on its own host. Combine optional only when absence is legitimate.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const local = inject(Settings, { self: true, optional: true });
```

**Expected behavior:** Only the current injector participates in this lookup.

**Hinglish:** self lookup ko current injector tak limit karta hai. Jab dependency explicitly isi boundary par register honi chahiye tab parent fallback rok sakte ho.

<!-- DEPTH:HI:START -->

**Aur samjho:** self local provider tak lookup restrict karta hai; missing local case intentional ho to optional use karo.

<!-- DEPTH:HI:END -->

**Example samjho:** self lookup current injector tak limited hai.

<a name="q192"></a>

### 192. What does skipSelf do?

**Intermediate**

**English:** It starts resolution at the parent rather than the current injector. It is useful for hierarchical extension patterns and avoiding an immediate local override.

<!-- DEPTH:EN:START -->

**In practice:** SkipSelf is useful when a child wishes to delegate to a parent's service implementation even though it has a local override. Missing ancestors still require error handling.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const parent = inject(Settings, { skipSelf: true });
```

**Expected behavior:** The lookup starts above the current injector.

**Hinglish:** skipSelf lookup current injector ke badle parent se start karta hai. Local override ke bina parent implementation resolve karna ho to useful hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** skipSelf local override bypass karke parent provider search karta hai; missing provider handle karo.

<!-- DEPTH:HI:END -->

**Example samjho:** skipSelf current injector bypass karta hai.

<a name="q193"></a>

### 193. What does host injection constrain?

**Advanced**

**English:** It places a host-boundary restriction on the search within the relevant element injector context. Its details depend on view boundaries; avoid treating it as a general app-wide provider lookup modifier.

<!-- DEPTH:EN:START -->

**In practice:** Host constrains lookup relative to the host boundary in element resolution. Combine flags carefully and test projected/composed components rather than assuming global behavior.

<!-- DEPTH:EN:END -->

**Hinglish:** host option relevant element injector search ko host boundary tak constrain karta hai. View/host hierarchy samjho, ise generic application injector limit mat mano.

<!-- DEPTH:HI:START -->

**Aur samjho:** host injector lookup boundary limit karta hai; projection cases mein behavior test karo.

<!-- DEPTH:HI:END -->

<a name="q194"></a>

### 194. What is runInInjectionContext useful for?

**Advanced**

**English:** It establishes a specified injector context while a synchronous function executes. The context does not persist across arbitrary await continuations; resolve dependencies before the asynchronous boundary.

<!-- DEPTH:EN:START -->

**In practice:** runInInjectionContext supplies an injector for a synchronous function, useful when code outside a component needs injection. It does not preserve that context across awaits.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
runInInjectionContext(injector, () => {
  const api = inject(Api);
  api.load();
});
```

**Expected behavior:** The synchronous callback has a valid injection context.

**Hinglish:** runInInjectionContext specified injector context mein synchronous function chala sakta hai. Await ke baad context persist nahi hota, dependencies pehle resolve karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Injector context synchronous callback tak valid hai; awaited continuation mein inject directly mat karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Callback ke synchronous part mein inject valid hai.

<a name="q195"></a>

### 195. What is DestroyRef in dependency injection?

**Intermediate**

**English:** It allows registering teardown callbacks attached to the scope where it is injected. Use it when an API must clean up listeners or subscriptions without requiring inheritance or a lifecycle method.

<!-- DEPTH:EN:START -->

**In practice:** DestroyRef registers teardown according to the injection context where it was obtained. Capture it locally so dialog or route resource cleanup follows the intended owner.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const ref = inject(DestroyRef);
ref.onDestroy(() => connection.close());
```

**Expected behavior:** Cleanup follows the injection context's destruction.

**Hinglish:** DestroyRef current injected scope ke destruction par callbacks run karata hai. Inheritance ya hook ke bina setup ke paas listener/subscription cleanup attach karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** DestroyRef jis context se inject hua uski lifetime follow karta hai; resource scope match karo.

<!-- DEPTH:HI:END -->

**Example samjho:** DestroyRef scope destroy par resource close karta hai.

<a name="q196"></a>

### 196. How do environment initializers differ from lazy service construction?

**Intermediate**

**English:** Initializers run at defined initialization stages, whereas normal services may only be created when first requested. Choose the documented application initialization APIs when startup must await necessary configuration.

<!-- DEPTH:EN:START -->

**In practice:** Initializers run during environment setup for intentional registration; ordinary services are constructed when resolved. Avoid eagerly initializing large optional services without need.

<!-- DEPTH:EN:END -->

**Hinglish:** Environment initializers defined startup stages mein run hote hain; normal service first injection tak lazy reh sakti hai. Required async startup configuration ke liye matching app initializer API use karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Initializer environment setup par run hota hai; regular service lazy resolve hoti hai.

<!-- DEPTH:HI:END -->

<a name="q197"></a>

### 197. Why might two components receive different instances of a service?

**Scenario**

**English:** One or both may declare local providers that shadow the root provider. Inspect where the token is registered, route injector scope, and whether distinct class providers accidentally instantiate separate objects.

<!-- DEPTH:EN:START -->

**In practice:** If each component declares the service in providers, it receives a separate local instance. Shared state requires a shared injector, and isolated state requires distinct owners.

<!-- DEPTH:EN:END -->

**Hinglish:** Do components alag service instances paa rahe hain to local providers aur route injectors check karo. Separate useClass registrations bhi independent instances bana sakti hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** Component provider separate instance, root/route provider shared; state lifetime ke hisaab se choose karo.

<!-- DEPTH:HI:END -->

<a name="q198"></a>

### 198. A provider tries to inject a service inside setTimeout. Why does it fail?

**Scenario**

**English:** The callback runs after the original injection context has ended. Resolve the service during initialization and capture it; otherwise explicitly establish a supported context when warranted.

<!-- DEPTH:EN:START -->

**In practice:** setTimeout executes after the synchronous injection context has ended. Resolve the required service first and use that captured instance in the callback.

<!-- DEPTH:EN:END -->

**Hinglish:** setTimeout callback factory ke original injection context ke baad chalta hai. Dependency initialization mein inject karke capture karo; zarurat par documented context establish karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Timeout callback mein injection context nahi; service pehle inject karke capture karo.

<!-- DEPTH:HI:END -->

<a name="q199"></a>

### 199. How can circular dependencies between services be removed?

**Advanced**

**English:** Extract shared logic into a lower-level service or dependency token, move orchestration to a coordinator and avoid bidirectional constructor calls. Lazy lookup may postpone creation but does not solve the design cycle.

<!-- DEPTH:EN:START -->

**In practice:** Move common orchestration into a third service or depend on a narrower interface/token to break the cycle. Avoid replacing a design cycle with hidden lazy lookup hacks.

<!-- DEPTH:EN:END -->

**Hinglish:** Circular service dependency mein shared lower-level logic extract karo ya coordinator use karo. Lazy resolve se symptom delay ho sakta hai, bidirectional design problem solve nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Circular services ko shared orchestration ya narrow token se split karo, injector hacks mat lagao.

<!-- DEPTH:HI:END -->

<a name="q200"></a>

### 200. How can a test replace an API service without changing the component?

**Scenario**

**English:** Provide a test double under the same public token in TestBed or use an override API before creation. Keep the contract compatible and test behavior rather than reaching through unrelated private instances.

<!-- DEPTH:EN:START -->

**In practice:** Provide a fake repository or useValue test double under the same token in TestBed. Assert meaningful interactions and results instead of making unrelated network requests.

<!-- DEPTH:EN:END -->

**Hinglish:** TestBed mein original token ko contract-compatible fake/spy provider se replace karo. Component banane se pehle override karo aur public behavior assert karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** TestBed mein same token pe fake provide karo, component real network ke bina test ho jata hai.

<!-- DEPTH:HI:END -->
