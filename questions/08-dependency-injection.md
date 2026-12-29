# 08. Dependency injection and providers

[Return to index](../README.md) · 25 questions

Official reading: [di](https://angular.dev/guide/di) · [dependency-injection-providers](https://angular.dev/guide/di/dependency-injection-providers) · [hierarchical-dependency-injection](https://angular.dev/guide/di/hierarchical-dependency-injection) · [dependency-injection-context](https://angular.dev/guide/di/dependency-injection-context)

<a name="q176"></a>

### 176. What is dependency injection?

**Beginner**

An injector creates or locates services using declared tokens and provider rules. Classes consume dependencies rather than constructing every collaborator directly, enabling substitution and explicit lifetime management.

<a name="q177"></a>

### 177. What does providedIn root mean on an injectable service?

**Beginner**

It makes a provider available in the application root environment injector, normally yielding a shared instance per relevant app root. Tree shaking can remove unused injectable definitions.

<a name="q178"></a>

### 178. What does inject() return?

**Beginner**

It resolves a token from the active injection context under optional modifier settings. It is a public alternative to constructor injection; calling it in an arbitrary later callback without an injection context fails.

<a name="q179"></a>

### 179. Which places provide a valid injection context?

**Intermediate**

Constructors and class field initializers of Angular-created types, provider factories, and callbacks explicitly run in an injection context are typical examples. A method invoked asynchronously later does not inherit the old context automatically.

<a name="q180"></a>

### 180. What is InjectionToken used for?

**Intermediate**

It identifies a runtime dependency whose shape may be an erased TypeScript interface, primitive or function. Its generic type helps consumers, while identity is determined by the token object.

<a name="q181"></a>

### 181. What is useValue in a provider?

**Intermediate**

It supplies an existing value for a token, often immutable configuration or a test double. It does not call a constructor/factory; treat shared object mutation as a deliberate policy.

<a name="q182"></a>

### 182. What is useClass in a provider?

**Intermediate**

It resolves a token using the specified class implementation. The target class can have dependencies resolved by DI; substitution helps swap implementations without modifying consumers.

<a name="q183"></a>

### 183. What is useExisting in a provider?

**Intermediate**

It aliases one token to an already provided token, preserving that provider's identity. Unlike using the same class twice with useClass, aliasing avoids accidentally constructing separate instances.

<a name="q184"></a>

### 184. What is useFactory in a provider?

**Intermediate**

It computes a value through a factory, optionally using DI inside the factory context. It can select configuration-specific implementations; factories should have explicit, predictable resource ownership.

<a name="q185"></a>

### 185. What does multi: true configure?

**Intermediate**

It aggregates multiple contributions for a token into an array, enabling plugin-like extension lists. Every provider for that token must follow compatible multi-provider semantics.

<a name="q186"></a>

### 186. What is an environment injector?

**Intermediate**

It supplies providers scoped to an app or other environment such as routes, outside the element tree. Modern standalone application configuration defines root environment providers.

<a name="q187"></a>

### 187. What is an element injector?

**Intermediate**

It resolves providers associated with components/directives in the view hierarchy. A component-level provider can create per-instance state that descendants resolve through that injector hierarchy.

<a name="q188"></a>

### 188. When would a route provider be preferable to a root provider?

**Intermediate**

When a feature needs isolated configuration or state shared among its route subtree, route scope avoids a global service. Confirm lifecycle with routing behavior rather than assuming navigation always destroys every provider.

<a name="q189"></a>

### 189. How do providers and viewProviders differ?

**Intermediate**

Both configure component-related DI, but viewProviders are intended for view children and are not available to projected content through the same visibility rule. Choose deliberately based on the component contract.

<a name="q190"></a>

### 190. How does optional injection behave?

**Intermediate**

With the optional setting, missing tokens resolve to null instead of throwing a missing-provider error. The consumer must handle the absent dependency explicitly.

<a name="q191"></a>

### 191. What does self injection restrict?

**Intermediate**

It restricts lookup to the current injector. Use it when a dependency must be explicitly supplied at that boundary rather than accidentally inherited from a parent.

<a name="q192"></a>

### 192. What does skipSelf do?

**Intermediate**

It starts resolution at the parent rather than the current injector. It is useful for hierarchical extension patterns and avoiding an immediate local override.

<a name="q193"></a>

### 193. What does host injection constrain?

**Advanced**

It places a host-boundary restriction on the search within the relevant element injector context. Its details depend on view boundaries; avoid treating it as a general app-wide provider lookup modifier.

<a name="q194"></a>

### 194. What is runInInjectionContext useful for?

**Advanced**

It establishes a specified injector context while a synchronous function executes. The context does not persist across arbitrary await continuations; resolve dependencies before the asynchronous boundary.

<a name="q195"></a>

### 195. What is DestroyRef in dependency injection?

**Intermediate**

It allows registering teardown callbacks attached to the scope where it is injected. Use it when an API must clean up listeners or subscriptions without requiring inheritance or a lifecycle method.

<a name="q196"></a>

### 196. How do environment initializers differ from lazy service construction?

**Intermediate**

Initializers run at defined initialization stages, whereas normal services may only be created when first requested. Choose the documented application initialization APIs when startup must await necessary configuration.

<a name="q197"></a>

### 197. Why might two components receive different instances of a service?

**Scenario**

One or both may declare local providers that shadow the root provider. Inspect where the token is registered, route injector scope, and whether distinct class providers accidentally instantiate separate objects.

<a name="q198"></a>

### 198. A provider tries to inject a service inside setTimeout. Why does it fail?

**Scenario**

The callback runs after the original injection context has ended. Resolve the service during initialization and capture it; otherwise explicitly establish a supported context when warranted.

<a name="q199"></a>

### 199. How can circular dependencies between services be removed?

**Advanced**

Extract shared logic into a lower-level service or dependency token, move orchestration to a coordinator and avoid bidirectional constructor calls. Lazy lookup may postpone creation but does not solve the design cycle.

<a name="q200"></a>

### 200. How can a test replace an API service without changing the component?

**Scenario**

Provide a test double under the same public token in TestBed or use an override API before creation. Keep the contract compatible and test behavior rather than reaching through unrelated private instances.
