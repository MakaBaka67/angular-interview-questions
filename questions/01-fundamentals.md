# 01. Angular fundamentals and CLI

[Return to index](../README.md) · 25 questions

Official reading: [overview](https://angular.dev/overview) · [releases](https://angular.dev/reference/releases) · [versions](https://angular.dev/reference/versions) · [cli](https://angular.dev/cli)

<a name="q001"></a>

### 001. What problem does Angular solve in a web application?

**Beginner**

It supplies a component rendering model, dependency injection, a router, forms and HTTP integration so teams can maintain interactive interfaces without inventing those systems themselves. It runs atop browser standards; it is not a replacement for HTML or CSS.

<a name="q002"></a>

### 002. How is Angular different from AngularJS?

**Beginner**

AngularJS is the 1.x framework built around scopes and digest cycles. Modern Angular is TypeScript-oriented, uses compiled templates, components and a different DI/rendering model; migration may require rebuilding features or using ngUpgrade temporarily.

<a name="q003"></a>

### 003. What are the four main parts of an Angular component?

**Beginner**

A class holds state and behavior, a template describes its view, styles control presentation, and component metadata connects those resources to the compiler and supplies selector/import information.

<a name="q004"></a>

### 004. What is the responsibility of the root component?

**Beginner**

It represents the top application view, commonly a layout and router outlet. It is instantiated at bootstrap; features should live in child components or lazy routes, not accumulate in this shell.

<a name="q005"></a>

### 005. What is a standalone component?

**Beginner**

A standalone component declares the directives, pipes and components its template needs in `imports`. It need not belong to an NgModule; current Angular defaults to standalone declarations, while legacy declarations can opt out.

<a name="q006"></a>

### 006. What does bootstrapApplication actually configure?

**Intermediate**

`bootstrapApplication(App, appConfig)` creates the application and its environment injector, uses config providers, and starts rendering the standalone root component. Provider setup belongs in configuration rather than the root view constructor.

<a name="q007"></a>

### 007. How do you generate a new workspace with the CLI?

**Beginner**

Run `npx @angular/cli@22 new my-app` using a compatible Node version and select options. Enter the directory, install from the generated lockfile when appropriate, and run `npm start` to start the configured dev server.

<a name="q008"></a>

### 008. What does ng generate component create?

**Beginner**

The configured schematic creates component files and optional test/style files. It may update declarations in older module-based layouts; inspect the generated diff instead of assuming every workspace uses defaults.

<a name="q009"></a>

### 009. What role does angular.json play?

**Intermediate**

It defines project targets and builder configuration, including build, serve and test options. A project's TypeScript config handles language and Angular compiler options separately.

<a name="q010"></a>

### 010. How do ng serve and ng build differ?

**Intermediate**

Serve runs a development server with rebuilds and diagnostics. Build emits deployable assets using the requested optimization/output settings. A production server should deliver compiled assets rather than the dev server.

<a name="q011"></a>

### 011. What is ahead-of-time compilation?

**Intermediate**

AOT translates Angular templates and metadata during build, reducing runtime compiler work and catching template errors early. Modern CLI builds use AOT by default; avoid JIT in production without a specific need.

<a name="q012"></a>

### 012. What is the difference between Angular compiler and TypeScript compiler?

**Intermediate**

TypeScript checks and emits JavaScript for general TS source. Angular's compiler also analyzes decorators, templates and dependency metadata, generating view instructions and type-checking template expressions.

<a name="q013"></a>

### 013. What is a library project in an Angular workspace?

**Intermediate**

A library packages reusable exports with a public entry point and peer dependencies. It should not assume the host app's router, environment or root providers.

<a name="q014"></a>

### 014. What is the meaning of semantic versioning in Angular?

**Intermediate**

A major release may introduce breaking public changes, minor releases add backward-compatible functionality, and patch releases generally deliver compatible fixes. Preview/experimental APIs have weaker guarantees; read release and migration notes.

<a name="q015"></a>

### 015. Which Angular versions are supported in December 2026?

**Advanced**

The official release schedule identifies Angular 22 as active and Angular 21 as LTS. Latest stable visible on 29 Dec is 22.3.4; 22.4 next builds are prereleases. Earlier material helps with migration, not deployment of unsupported releases.

<a name="q016"></a>

### 016. Which Node.js and TypeScript versions should you choose for Angular 22?

**Advanced**

The official matrix lists Node ^22.22.3, ^24.15.0 or ^26.0.0; TypeScript >=6.0.0 and <6.1.0; RxJS ^6.5.3 or ^7.4.0. Do not assume independent TypeScript 7 releases work with Angular 22.

<a name="q017"></a>

### 017. What is a polyfill and why does a project sometimes need one?

**Intermediate**

A polyfill implements a missing platform capability at runtime. Angular has a supported browser baseline; third-party code or additional targeted features may require polyfills beyond that baseline. Inspect size and test requirements.

<a name="q018"></a>

### 018. What does a selector such as app-course-card mean?

**Beginner**

It is the compiler's pattern for matching a component in a template. A project-specific prefix avoids conflicts with native elements and other libraries.

<a name="q019"></a>

### 019. What is an application provider versus a template import?

**Intermediate**

Providers determine injector resolution of tokens; imports make declarables visible to a standalone template. Importing a component does not automatically configure application-wide router or HTTP providers.

<a name="q020"></a>

### 020. A new developer installed CLI globally but sees a workspace mismatch. What should they do?

**Scenario**

Use the repository's scripts and local CLI after `npm ci`, check `ng version` through it, and align Node with the compatibility matrix. Avoid upgrading the app just to match a global binary.

<a name="q021"></a>

### 021. A page displays old assets after release. Where would you investigate?

**Scenario**

Check loaded hashed chunk URLs, network cache headers, service worker state and CDN invalidation. Publish assets before switching HTML; HTML should revalidate while hashed immutable assets can be cached longer.

<a name="q022"></a>

### 022. What changes after a major release no longer receives LTS?

**Advanced**

Security and critical fixes are no longer guaranteed, increasing risk. Plan sequential supported migrations, review dependencies and run regression suites. Historical docs explain old code but should not guide new platform choices.

<a name="q023"></a>

### 023. How should environment-dependent values enter an Angular app?

**Intermediate**

Use typed configuration supplied through build-time replacements or a safe runtime config request. Frontend files are public to browsers, so privileged API keys and database credentials belong on a server.

<a name="q024"></a>

### 024. Why avoid relying on private Angular APIs prefixed by internal markers?

**Advanced**

They are implementation details without normal public compatibility guarantees. Build against the public API; compiler/runtime internals may change in releases even when they appear to work now.

<a name="q025"></a>

### 025. How would you compare two architectural choices in an Angular interview?

**Scenario**

State the user requirement first, explain the mechanisms, compare cost and failure modes, and show measured behavior. Avoid claiming one style is universally superior without project, team and deployment constraints.
