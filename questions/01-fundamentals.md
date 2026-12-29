# 01. Angular fundamentals and CLI

[Return to index](../README.md) · 25 questions

Official reading: [overview](https://angular.dev/overview) · [releases](https://angular.dev/reference/releases) · [versions](https://angular.dev/reference/versions) · [cli](https://angular.dev/cli)

<!-- VISUAL:START -->

## Visual architecture: Angular Boot & Compilation Flow

```mermaid
flowchart LR
  A["main.ts bootstrapApplication"] --> B["AOT Template Compiler"]
  B --> C["Standalone Component Tree"]
  C --> D["DOM Render & Zoneless Scheduler"]
```
<!-- VISUAL:END -->

<a name="q001"></a>

### 001. What problem does Angular solve in a web application?

**Beginner**

**English:** It supplies a component rendering model, dependency injection, a router, forms and HTTP integration so teams can maintain interactive interfaces without inventing those systems themselves. It runs atop browser standards; it is not a replacement for HTML or CSS.

<!-- DEPTH:EN:START -->

**In practice:** A course dashboard needs routing, UI composition, HTTP access, validation and a coordinated rendering model. Angular supplies these conventions so separate teams can agree on common boundaries.

<!-- DEPTH:EN:END -->

**Hinglish:** Angular hume component, routing, DI, forms aur HTTP ke ready-made building blocks deta hai. Team ko in sabka framework khud nahi banana padta; HTML aur CSS phir bhi zaroori hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** Course dashboard mein routing, API, forms aur UI sab chahiye. Angular conventions team ko ek consistent architecture dete hain.

<!-- DEPTH:HI:END -->

<a name="q002"></a>

### 002. How is Angular different from AngularJS?

**Beginner**

**English:** AngularJS is the 1.x framework built around scopes and digest cycles. Modern Angular is TypeScript-oriented, uses compiled templates, components and a different DI/rendering model; migration may require rebuilding features or using ngUpgrade temporarily.

<!-- DEPTH:EN:START -->

**In practice:** AngularJS directives and digest watches cannot be upgraded by simply renaming imports. Plan a migration around feature boundaries and replace obsolete dependency and template contracts.

<!-- DEPTH:EN:END -->

**Hinglish:** AngularJS 1.x scopes aur digest cycle par based tha. Modern Angular TypeScript, compiled templates, components aur alag injection/rendering model use karta hai; migration mein features dobara banana pad sakte hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** AngularJS ka digest aur directives modern Angular ke APIs se alag hain. Sirf import rename karne ke bajay feature-wise migration karo.

<!-- DEPTH:HI:END -->

<a name="q003"></a>

### 003. What are the four main parts of an Angular component?

**Beginner**

**English:** A class holds state and behavior, a template describes its view, styles control presentation, and component metadata connects those resources to the compiler and supplies selector/import information.

<!-- DEPTH:EN:START -->

**In practice:** For a course card, the class owns the title and selection method, metadata associates it with its selector and template, and styles define presentation independent of business rules.

<!-- DEPTH:EN:END -->

**Practical example (conceptual diagram)**

```text
Component class → template → rendered view
       metadata selects it; styles scope its appearance
```

**Expected behavior:** A selector identifies the component while the template renders its state.

**Hinglish:** Component ko chaar hisson mein samjho: class data/behavior sambhalti hai, template UI banata hai, styles appearance set karti hain aur metadata Angular ko selector aur imports batata hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Course card ki TS class data aur event handle kare, metadata selector/template jode aur CSS sirf presentation rakhe.

<!-- DEPTH:HI:END -->

**Example samjho:** Class data, template aur metadata ka role alag hai; styles appearance define karte hain.

<a name="q004"></a>

### 004. What is the responsibility of the root component?

**Beginner**

**English:** It represents the top application view, commonly a layout and router outlet. It is instantiated at bootstrap; features should live in child components or lazy routes, not accumulate in this shell.

<!-- DEPTH:EN:START -->

**In practice:** The root normally owns the shell, global providers and route outlet, not every feature's state. Route-level components keep feature lifecycle and lazy bundles independent.

<!-- DEPTH:EN:END -->

**Hinglish:** Root component application ka sabse upar wala view hai, jahan aam taur par layout aur router outlet hota hai. Feature logic ko children ya lazy routes mein rakho.

<!-- DEPTH:HI:START -->

**Aur samjho:** Root component navigation shell aur router outlet rakhe; har feature ka data root mein mat rakho.

<!-- DEPTH:HI:END -->

<a name="q005"></a>

### 005. What is a standalone component?

**Beginner**

**English:** A standalone component declares the directives, pipes and components its template needs in `imports`. It need not belong to an NgModule; current Angular defaults to standalone declarations, while legacy declarations can opt out.

<!-- DEPTH:EN:START -->

**In practice:** Standalone imports explicitly list the components, directives and pipes a template uses. Application-wide service providers still belong in bootstrap or a narrower injector.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-greeting',
  standalone: true,
  template: '<h2>Hello, Angular!</h2>',
})
export class Greeting {}
```

**Expected behavior:** A standalone parent imports Greeting to use <app-greeting>. No NgModule declaration is needed.

**Hinglish:** Standalone component apni template dependencies imports mein batata hai. Use kisi NgModule mein declare nahi karna; purane declarations standalone mode se opt out kar sakte hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** Standalone imports template dependencies batate hain; shared service providers bootstrap ya appropriate injector mein do.

<!-- DEPTH:HI:END -->

**Example samjho:** Parent ke imports mein Greeting do; module declaration ki zaroorat nahi.

<a name="q006"></a>

### 006. What does bootstrapApplication actually configure?

**Intermediate**

**English:** `bootstrapApplication(App, appConfig)` creates the application and its environment injector, uses config providers, and starts rendering the standalone root component. Provider setup belongs in configuration rather than the root view constructor.

<!-- DEPTH:EN:START -->

**In practice:** Bootstrap sets up the application injector, creates the root component and starts rendering. Configure routing or HttpClient here rather than constructing them manually.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

bootstrapApplication(App, { providers: [provideRouter(routes)] });
```

**Expected behavior:** The root starts with route providers available. App and routes are application files.

**Hinglish:** bootstrapApplication standalone root ko render karna shuru karta hai aur application/environment injector banata hai. Router jaise app-level providers appConfig mein dena behtar hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** bootstrapApplication root create karta hai aur injector configure karta hai; router/HTTP providers yahin register karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Root component ke saath router services configure ho jaati hain.

<a name="q007"></a>

### 007. How do you generate a new workspace with the CLI?

**Beginner**

**English:** Run `npx @angular/cli@22 new my-app` using a compatible Node version and select options. Enter the directory, install from the generated lockfile when appropriate, and run `npm start` to start the configured dev server.

<!-- DEPTH:EN:START -->

**In practice:** Choose the application's intended style, routing, standalone and testing setup before generating. Run the starter before introducing more dependencies to establish a reproducible baseline.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```bash
npx @angular/cli@22 new interview-lab
cd interview-lab
npm start
```

**Expected behavior:** The CLI creates the workspace, installs dependencies by default, and starts a development server.

**Hinglish:** Compatible Node install karo, phir npx @angular/cli@22 new my-app chalao. Generated folder mein jaakar lockfile ke hisaab se dependencies install karo aur npm start chalao.

<!-- DEPTH:HI:START -->

**Aur samjho:** CLI options project need se select karo; pehle clean starter run karke environment verify kar lo.

<!-- DEPTH:HI:END -->

**Example samjho:** Browser mein dev app khulti hai.

<a name="q008"></a>

### 008. What does ng generate component create?

**Beginner**

**English:** The configured schematic creates component files and optional test/style files. It may update declarations in older module-based layouts; inspect the generated diff instead of assuming every workspace uses defaults.

<!-- DEPTH:EN:START -->

**In practice:** A generated component receives a predictable selector and files. Open the resulting imports and template rather than assuming the CLI wires every parent usage automatically.

<!-- DEPTH:EN:END -->

**Hinglish:** ng generate component configured schematic ke mutabik source, template, style aur test files bana sakta hai. Module-based project mein declaration bhi update ho sakta hai; diff check karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Generator files bana deta hai, parent mein import aur selector use karna still developer ki responsibility hai.

<!-- DEPTH:HI:END -->

<a name="q009"></a>

### 009. What role does angular.json play?

**Intermediate**

**English:** It defines project targets and builder configuration, including build, serve and test options. A project's TypeScript config handles language and Angular compiler options separately.

<!-- DEPTH:EN:START -->

**In practice:** Different targets can have development and production overrides for budgets, replacements or output. Review the selected configuration when build artifacts differ.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```json
{
  "projects": {
    "shop": {
      "architect": { "build": { "options": { "outputPath": "dist/shop" } } }
    }
  }
}
```

**Expected behavior:** The build target configures the output location (excerpt).

**Hinglish:** angular.json batata hai build, serve aur test kis builder aur options ke saath chalenge. Language aur compiler checks ke liye tsconfig alag hota hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** angular.json ke target aur configuration alag ho sakte hain; production build ka actual config check karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Workspace ke build target mein dist ka path configure hota hai.

<a name="q010"></a>

### 010. How do ng serve and ng build differ?

**Intermediate**

**English:** Serve runs a development server with rebuilds and diagnostics. Build emits deployable assets using the requested optimization/output settings. A production server should deliver compiled assets rather than the dev server.

<!-- DEPTH:EN:START -->

**In practice:** Use serve for live development feedback; build emits deployable assets and validates optimized production assumptions. Serve succeeding does not prove the deployed site works.

<!-- DEPTH:EN:END -->

**Hinglish:** ng serve development ke liye live rebuild aur diagnostics deta hai. ng build deploy karne layak output banata hai; production mein compiled files serve karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** ng serve development test hai; ng build result ko production jaisa host karke bhi verify karo.

<!-- DEPTH:HI:END -->

<a name="q011"></a>

### 011. What is ahead-of-time compilation?

**Intermediate**

**English:** AOT translates Angular templates and metadata during build, reducing runtime compiler work and catching template errors early. Modern CLI builds use AOT by default; avoid JIT in production without a specific need.

<!-- DEPTH:EN:START -->

**In practice:** AOT resolves Angular template instructions before delivery, exposing invalid bindings during builds and avoiding reliance on runtime template compilation for ordinary templates.

<!-- DEPTH:EN:END -->

**Practical example (conceptual diagram)**

```text
TypeScript + HTML template → Angular AOT compiler → JS instructions → browser
```

**Expected behavior:** Template compilation happens before browser execution.

**Hinglish:** AOT build ke waqt Angular templates aur decorators compile karta hai. Template ki galti jaldi pakad mein aati hai aur browser ko runtime compiler par depend nahi rehna padta.

<!-- DEPTH:HI:START -->

**Aur samjho:** AOT build ke samay invalid binding pakad sakta hai; browser mein runtime compiler par depend nahi karna padta.

<!-- DEPTH:HI:END -->

**Example samjho:** AOT mein template compile build time par hota hai.

<a name="q012"></a>

### 012. What is the difference between Angular compiler and TypeScript compiler?

**Intermediate**

**English:** TypeScript checks and emits JavaScript for general TS source. Angular's compiler also analyzes decorators, templates and dependency metadata, generating view instructions and type-checking template expressions.

<!-- DEPTH:EN:START -->

**In practice:** TypeScript checks class types and emits JavaScript; Angular additionally understands decorators, DI metadata and template bindings. A successful tsc command alone is not complete Angular QA.

<!-- DEPTH:EN:END -->

**Hinglish:** TypeScript general TS code check karke JS banata hai. Angular compiler extra kaam karta hai: template expressions, decorator metadata aur rendering instructions ko compile/check karta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** tsc sirf TS check karta hai; Angular compiler template/DI metadata bhi check karta hai, isliye ng build zaroori hai.

<!-- DEPTH:HI:END -->

<a name="q013"></a>

### 013. What is a library project in an Angular workspace?

**Intermediate**

**English:** A library packages reusable exports with a public entry point and peer dependencies. It should not assume the host app's router, environment or root providers.

<!-- DEPTH:EN:START -->

**In practice:** Put reusable public UI or domain code into a library with explicit exports and peer dependencies. Keep app-specific routes and environment config out of the reusable package.

<!-- DEPTH:EN:END -->

**Hinglish:** Workspace library reusable exports aur public entry point provide karti hai. Peer dependencies clearly define karo, host app ke router ya environment ko apna samajhkar use mat karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Reusable component/service library mein rakho; app-specific routes aur config separate rakho.

<!-- DEPTH:HI:END -->

<a name="q014"></a>

### 014. What is the meaning of semantic versioning in Angular?

**Intermediate**

**English:** A major release may introduce breaking public changes, minor releases add backward-compatible functionality, and patch releases generally deliver compatible fixes. Preview/experimental APIs have weaker guarantees; read release and migration notes.

<!-- DEPTH:EN:START -->

**In practice:** A compatible patch may fix defects; minor releases generally add compatible functionality; major releases may need migrations. Always inspect official supported version and release notes.

<!-- DEPTH:EN:END -->

**Hinglish:** Major release breaking changes la sakti hai, minor compatible features aur patch aam taur par fixes deta hai. Preview aur experimental APIs ke rules stable API se kam sakht hote hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** Patch, minor aur major update ke impact alag hain; upgrade se pehle compatibility aur migration docs check karo.

<!-- DEPTH:HI:END -->

<a name="q015"></a>

### 015. Which Angular versions are supported in December 2026?

**Advanced**

**English:** The official release schedule identifies Angular 22 as active and Angular 21 as LTS. Latest stable visible on 29 Dec is 22.3.4; 22.4 next builds are prereleases. Earlier material helps with migration, not deployment of unsupported releases.

<!-- DEPTH:EN:START -->

**In practice:** Supported does not mean every package combination works. Check Angular's release calendar and official compatibility table before choosing an Angular branch for a new project.

<!-- DEPTH:EN:END -->

**Hinglish:** 29 December 2026 ko Angular 22.3.4 latest stable aur Angular 21 LTS hai. 22.4 next builds prerelease hain; production mein supported release choose karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Supported Angular version ke saath Node/TS compatibility bhi check karo; version ko independent assume mat karo.

<!-- DEPTH:HI:END -->

<a name="q016"></a>

### 016. Which Node.js and TypeScript versions should you choose for Angular 22?

**Advanced**

**English:** The official matrix lists Node ^22.22.3, ^24.15.0 or ^26.0.0; TypeScript >=6.0.0 and <6.1.0; RxJS ^6.5.3 or ^7.4.0. Do not assume independent TypeScript 7 releases work with Angular 22.

<!-- DEPTH:EN:START -->

**In practice:** Pin Node in CI and the TypeScript/compiler dependencies in the lockfile. A machine-global latest TS version can be incompatible even when the application builds with its local version.

<!-- DEPTH:EN:END -->

**Hinglish:** Angular 22 ka supported Node range ^22.22.3, ^24.15.0 ya ^26.0.0 hai. TS 6.0.x aur compatible RxJS 6.5.3+ ya 7.4+ apni major range mein use karo; TS 7 automatic compatible nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** CI mein supported Node pin karo aur lockfile wala TypeScript use karo, global latest version ko force mat karo.

<!-- DEPTH:HI:END -->

<a name="q017"></a>

### 017. What is a polyfill and why does a project sometimes need one?

**Intermediate**

**English:** A polyfill implements a missing platform capability at runtime. Angular has a supported browser baseline; third-party code or additional targeted features may require polyfills beyond that baseline. Inspect size and test requirements.

<!-- DEPTH:EN:START -->

**In practice:** Only polyfill features your supported environments genuinely lack. Additional compatibility layers increase shipped bytes and should be retested when browser support changes.

<!-- DEPTH:EN:END -->

**Hinglish:** Polyfill missing browser feature ka implementation runtime par deta hai. Target browser baseline aur third-party dependencies dekhkar hi add karo, warna unnecessary bundle size badhega.

<!-- DEPTH:HI:START -->

**Aur samjho:** Polyfill unsupported feature ke liye use karo, bina need add karne se bundle badhta hai.

<!-- DEPTH:HI:END -->

<a name="q018"></a>

### 018. What does a selector such as app-course-card mean?

**Beginner**

**English:** It is the compiler's pattern for matching a component in a template. A project-specific prefix avoids conflicts with native elements and other libraries.

<!-- DEPTH:EN:START -->

**In practice:** A selector is not a route or filesystem name. The parent must import the standalone component or use the module that exports it for matching in its template.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<app-course-card />
```

**Expected behavior:** Angular matches the registered component selector in the template.

**Hinglish:** app-course-card selector Angular ko batata hai template ka kaunsa element component se match karega. Project-specific prefix native elements aur libraries se naming clash bachata hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Selector route/file path nahi; parent template mein component import available hona chahiye.

<!-- DEPTH:HI:END -->

**Example samjho:** Selector app-course-card se Angular child view banata hai.

<a name="q019"></a>

### 019. What is an application provider versus a template import?

**Intermediate**

**English:** Providers determine injector resolution of tokens; imports make declarables visible to a standalone template. Importing a component does not automatically configure application-wide router or HTTP providers.

<!-- DEPTH:EN:START -->

**In practice:** CommonModule-like template dependencies and service provider registration solve different problems. An HTTP service may be injectable with no related template import.

<!-- DEPTH:EN:END -->

**Hinglish:** Provider kisi token ki dependency resolve karta hai; template imports component, directive aur pipe visible banate hain. Component import karne se zaroori nahi ki app-level router configure ho.

<!-- DEPTH:HI:START -->

**Aur samjho:** Template import rendering ke kaam, provider service instance ke liye; dono ko mix mat karo.

<!-- DEPTH:HI:END -->

<a name="q020"></a>

### 020. A new developer installed CLI globally but sees a workspace mismatch. What should they do?

**Scenario**

**English:** Use the repository's scripts and local CLI after `npm ci`, check `ng version` through it, and align Node with the compatibility matrix. Avoid upgrading the app just to match a global binary.

<!-- DEPTH:EN:START -->

**In practice:** Inspect local package-lock and npx ng version, then install compatible dependencies using npm ci. Avoid blindly updating global CLI or deleting the lockfile.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```bash
npx ng version
npm ci
```

**Expected behavior:** The local workspace CLI and locked dependency versions are used.

**Hinglish:** Global CLI version ke peeche project upgrade mat karo. npm ci ke baad local scripts aur local ng version check karo; Node compatibility matrix bhi match honi chahiye.

<!-- DEPTH:HI:START -->

**Aur samjho:** Global CLI mismatch par local ng version/lockfile check karo; npm ci reproducible install deta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** Global CLI ke bajay local version aur lockfile check karo.

<a name="q021"></a>

### 021. A page displays old assets after release. Where would you investigate?

**Scenario**

**English:** Check loaded hashed chunk URLs, network cache headers, service worker state and CDN invalidation. Publish assets before switching HTML; HTML should revalidate while hashed immutable assets can be cached longer.

<!-- DEPTH:EN:START -->

**In practice:** Inspect the deployed index, emitted chunk references, CDN cache policy and service-worker version. A stale HTML shell can request removed asset names even after deployment succeeds.

<!-- DEPTH:EN:END -->

**Hinglish:** Purana page dikh raha ho to hashed JS files, cache headers, service worker aur CDN check karo. Pehle assets publish karo; HTML revalidate aur versioned assets long-cache ho sakte hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** Old HTML cache purane chunk naam request kar sakta hai; CDN, service worker aur deployed index inspect karo.

<!-- DEPTH:HI:END -->

<a name="q022"></a>

### 022. What changes after a major release no longer receives LTS?

**Advanced**

**English:** Security and critical fixes are no longer guaranteed, increasing risk. Plan sequential supported migrations, review dependencies and run regression suites. Historical docs explain old code but should not guide new platform choices.

<!-- DEPTH:EN:START -->

**In practice:** An unsupported framework branch stops receiving normal maintenance. Plan incremental migrations and verify authentication, forms, rendering and deployment, rather than waiting for an urgent incident.

<!-- DEPTH:EN:END -->

**Hinglish:** LTS khatam hone ke baad security aur critical fixes ka bharosa nahi reh jata. Ek-ek supported major upgrade aur regression testing se migration plan karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** LTS end hone par maintenance band hoti hai; planned migration aur regression tests karo.

<!-- DEPTH:HI:END -->

<a name="q023"></a>

### 023. How should environment-dependent values enter an Angular app?

**Intermediate**

**English:** Use typed configuration supplied through build-time replacements or a safe runtime config request. Frontend files are public to browsers, so privileged API keys and database credentials belong on a server.

<!-- DEPTH:EN:START -->

**In practice:** Public client configuration can be substituted during build or fetched at startup. Secrets must stay on a server; everything shipped in frontend bundles is discoverable.

<!-- DEPTH:EN:END -->

**Hinglish:** Frontend configuration build replacement ya safe runtime config se aa sakti hai. Browser ki files public hain, isliye database password aur privileged secret server par hi rakho.

<!-- DEPTH:HI:START -->

**Aur samjho:** Frontend environment values public samjho; API secret backend par hi rakho.

<!-- DEPTH:HI:END -->

<a name="q024"></a>

### 024. Why avoid relying on private Angular APIs prefixed by internal markers?

**Advanced**

**English:** They are implementation details without normal public compatibility guarantees. Build against the public API; compiler/runtime internals may change in releases even when they appear to work now.

<!-- DEPTH:EN:START -->

**In practice:** Private symbols may change even when the public API remains stable. If an internal dependency seems indispensable, seek a documented alternative or isolate it with migration tests.

<!-- DEPTH:EN:END -->

**Hinglish:** Internal/private Angular APIs stable public contract nahi hain. Aaj code chalne ka matlab nahi ki agle patch mein internal behavior waise hi rahega.

<!-- DEPTH:HI:START -->

**Aur samjho:** Private API kabhi bhi change ho sakti hai; supported public API se replace karo.

<!-- DEPTH:HI:END -->

<a name="q025"></a>

### 025. How would you compare two architectural choices in an Angular interview?

**Scenario**

**English:** State the user requirement first, explain the mechanisms, compare cost and failure modes, and show measured behavior. Avoid claiming one style is universally superior without project, team and deployment constraints.

<!-- DEPTH:EN:START -->

**In practice:** State the constraint first: team size, expected reuse, deployment model and latency. Compare alternatives using actual risks and a reversible experiment, not generic preferences.

<!-- DEPTH:EN:END -->

**Hinglish:** Interview mein requirement se shuru karo, dono options ka mechanism aur trade-off samjhao, phir measurable evidence do. Har project mein ek architecture best nahi hota.

<!-- DEPTH:HI:START -->

**Aur samjho:** Interview mein requirement aur tradeoff pehle explain karo; benchmark ya prototype se decision justify karo.

<!-- DEPTH:HI:END -->
