# 20. Modern Angular, migration and maintainability

[Return to index](../README.md) · 25 questions

Official reading: [releases](https://angular.dev/reference/releases) · [update-guide](https://angular.dev/update-guide) · [overview](https://angular.dev/guide/ngmodules/overview) · [creating-libraries](https://angular.dev/tools/libraries/creating-libraries) · [roadmap](https://angular.dev/roadmap)

<a name="q476"></a>

### 476. What role do NgModules still have in an Angular interview?

**Intermediate**

Legacy applications and some libraries use declarations, imports, exports and module providers. Explain their purpose and standalone interoperability; modern standalone-first architecture need not construct new NgModules for ordinary features.

<a name="q477"></a>

### 477. What is the role of NgModule declarations?

**Intermediate**

They associate non-standalone component/directive/pipe definitions with a module. Standalone definitions are imported rather than declared; declarations belong to an appropriate owner.

<a name="q478"></a>

### 478. What is an NgModule export?

**Intermediate**

It makes selected declarables visible to consumers that import the module. It is not equivalent to arbitrary JavaScript exports or application-wide provider registration.

<a name="q479"></a>

### 479. What are CommonModule and BrowserModule associated with?

**Intermediate**

CommonModule supplies common template declarables in older or module-based code; BrowserModule historically provides browser app bootstrap essentials in the root module. In standalone applications use granular imports/provider APIs rather than importing BrowserModule everywhere.

<a name="q480"></a>

### 480. What was the purpose of forRoot/forChild patterns?

**Intermediate**

They distinguished root provider configuration from additional declarations/child route registrations in module designs. Current provider functions often express these boundaries without relying on a module convention.

<a name="q481"></a>

### 481. How may importProvidersFrom help migration?

**Intermediate**

It extracts providers from compatible NgModule-based configurations into an environment provider context. It does not make all module template declarables visible; use proper imports separately.

<a name="q482"></a>

### 482. How can NgModule-based apps migrate to standalone?

**Intermediate**

Use official migration tooling in small reviewed steps, convert declarations/import scopes, move bootstrap providers and test routes, DI scopes and library integration. Keep working hybrid code during transition where useful.

<a name="q483"></a>

### 483. How should old structural directives be migrated to modern control-flow syntax?

**Intermediate**

Use the official control-flow migration where supported, inspect tracking expressions, alias scopes and template references, and verify behavior. Follow each installed version's deprecation/removal policy rather than applying a blanket claim to every release.

<a name="q484"></a>

### 484. How can old decorator inputs migrate to signal inputs?

**Intermediate**

Use migration tools where appropriate, change consumers to read signal values, and inspect any code that wrote to input properties directly. Preserve public aliases/transforms and template compatibility during rollout.

<a name="q485"></a>

### 485. How should an Angular 19 project be upgraded to 22?

**Intermediate**

Use the official Update Guide and step through individual major versions with compatible dependency ranges, migrations and tests. Do not simply overwrite package versions or resolve incompatible peers by forcing install.

<a name="q486"></a>

### 486. Why should Angular and TypeScript upgrades be planned together?

**Advanced**

The Angular compiler supports a finite TypeScript range; independent newest releases may not be compatible. Consult the official version matrix and dependency lockfiles, then validate strict compilation and tests.

<a name="q487"></a>

### 487. What is a deprecated API versus a removed API?

**Intermediate**

Deprecated means supported for a transition period subject to the documented policy; removed means it is no longer available. Plan migrations while the deprecated API works rather than waiting for an urgent breaking release.

<a name="q488"></a>

### 488. How do experimental and developer-preview APIs differ from stable APIs?

**Intermediate**

Preview features can change before normal compatibility expectations apply. Check their exact maturity for the target Angular release and isolate integrations so later revisions do not require pervasive rewrites.

<a name="q489"></a>

### 489. What is a library public API file?

**Intermediate**

It defines intended public exports that consumers can import and rely upon. Avoid coupling customers to deep internal paths; changing or removing a published API may require versioned migration.

<a name="q490"></a>

### 490. Why declare Angular framework packages as library peer dependencies?

**Intermediate**

A reusable library should normally use the host application's compatible Angular instance rather than bundle a conflicting framework copy. Peer constraints communicate supported ranges and should be tested.

<a name="q491"></a>

### 491. What is partial compilation for published Angular libraries?

**Intermediate**

It emits a stable intermediate form intended for the consuming Angular build to complete. Use official library packaging tooling and verify current compatibility guarantees when distributing through npm.

<a name="q492"></a>

### 492. What is a feature-first project structure?

**Intermediate**

Group related views, state, services, types and tests around feature boundaries rather than spreading every file into global component/service directories. Add shared infrastructure only after clear reuse needs emerge.

<a name="q493"></a>

### 493. How can a typed service boundary avoid tight component coupling?

**Intermediate**

Expose domain-oriented data and operations with explicit state/error contracts. Components render and initiate actions without depending on implementation details such as raw transport or storage decisions.

<a name="q494"></a>

### 494. What is micro-frontend complexity that Angular teams should consider?

**Advanced**

Independent deployment may help large teams but introduces shared dependency, versioning, routing, authentication and design consistency concerns. Use it only when organizational boundaries justify operational cost.

<a name="q495"></a>

### 495. A shared library bundles a second Angular copy and injection misbehaves. What should you inspect?

**Scenario**

Check peer dependency configuration, package build output and dependency resolution. Align compatible framework versions and public entry points rather than masking injector errors with duplicates.

<a name="q496"></a>

### 496. A lazy feature imports every shared UI component through one barrel. What is the risk?

**Scenario**

Broad exports or side effects may cause extra code to load or hide accidental dependency cycles. Inspect actual bundles, use focused public entry points and enforce feature dependency rules.

<a name="q497"></a>

### 497. A migration removes ZoneJS but a unit test passes even though the browser UI is stale. Why?

**Scenario**

Manual fixture detection may hide missing notification paths that production needs. Test interactions with actual scheduling and awaited stabilization, then migrate affected field updates to supported notifications.

<a name="q498"></a>

### 498. How should GitHub contributions to a question bank be reviewed?

**Advanced**

Check correctness against official docs and target versions, require a minimal reproducible example when claiming behavior, prevent duplicate/filler entries and clarify sources/license. Review changes to published answers as carefully as code.

<a name="q499"></a>

### 499. An interviewer asks whether Angular is always better than React. What is a balanced answer?

**Scenario**

Angular integrates a prescribed application stack and conventions; React provides a different UI model with many ecosystem choices. Match team experience, project requirements and maintenance needs, not framework loyalty.

<a name="q500"></a>

### 500. How can a senior engineer prove a migrated Angular feature is production-ready?

**Advanced**

Demonstrate compatible dependency versions, passing targeted and broad tests, measured bundle/runtime behavior, correct accessibility and security, deployment/rollback readiness and monitoring. Separate tested evidence from planned work.
