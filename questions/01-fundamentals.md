# 01. Angular fundamentals and CLI

[Return to index](../README.md) · 25 questions

Official reading: [overview](https://angular.dev/overview) · [releases](https://angular.dev/reference/releases) · [versions](https://angular.dev/reference/versions) · [cli](https://angular.dev/cli)

<a name="q001"></a>

### 001. What problem does Angular solve in a web application?

**Beginner**

**English:** It supplies a component rendering model, dependency injection, a router, forms and HTTP integration so teams can maintain interactive interfaces without inventing those systems themselves. It runs atop browser standards; it is not a replacement for HTML or CSS.

**Hinglish:** Angular hume component, routing, DI, forms aur HTTP ke ready-made building blocks deta hai. Team ko in sabka framework khud nahi banana padta; HTML aur CSS phir bhi zaroori hain.

<a name="q002"></a>

### 002. How is Angular different from AngularJS?

**Beginner**

**English:** AngularJS is the 1.x framework built around scopes and digest cycles. Modern Angular is TypeScript-oriented, uses compiled templates, components and a different DI/rendering model; migration may require rebuilding features or using ngUpgrade temporarily.

**Hinglish:** AngularJS 1.x scopes aur digest cycle par based tha. Modern Angular TypeScript, compiled templates, components aur alag injection/rendering model use karta hai; migration mein features dobara banana pad sakte hain.

<a name="q003"></a>

### 003. What are the four main parts of an Angular component?

**Beginner**

**English:** A class holds state and behavior, a template describes its view, styles control presentation, and component metadata connects those resources to the compiler and supplies selector/import information.

**Practical example (conceptual diagram)**

```text
Component class → template → rendered view
       metadata selects it; styles scope its appearance
```

**Expected behavior:** A selector identifies the component while the template renders its state.

**Hinglish:** Component ko chaar hisson mein samjho: class data/behavior sambhalti hai, template UI banata hai, styles appearance set karti hain aur metadata Angular ko selector aur imports batata hai.

**Example samjho:** Class data, template aur metadata ka role alag hai; styles appearance define karte hain.

<a name="q004"></a>

### 004. What is the responsibility of the root component?

**Beginner**

**English:** It represents the top application view, commonly a layout and router outlet. It is instantiated at bootstrap; features should live in child components or lazy routes, not accumulate in this shell.

**Hinglish:** Root component application ka sabse upar wala view hai, jahan aam taur par layout aur router outlet hota hai. Feature logic ko children ya lazy routes mein rakho.

<a name="q005"></a>

### 005. What is a standalone component?

**Beginner**

**English:** A standalone component declares the directives, pipes and components its template needs in `imports`. It need not belong to an NgModule; current Angular defaults to standalone declarations, while legacy declarations can opt out.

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

**Example samjho:** Parent ke imports mein Greeting do; module declaration ki zaroorat nahi.

<a name="q006"></a>

### 006. What does bootstrapApplication actually configure?

**Intermediate**

**English:** `bootstrapApplication(App, appConfig)` creates the application and its environment injector, uses config providers, and starts rendering the standalone root component. Provider setup belongs in configuration rather than the root view constructor.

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

**Example samjho:** Root component ke saath router services configure ho jaati hain.

<a name="q007"></a>

### 007. How do you generate a new workspace with the CLI?

**Beginner**

**English:** Run `npx @angular/cli@22 new my-app` using a compatible Node version and select options. Enter the directory, install from the generated lockfile when appropriate, and run `npm start` to start the configured dev server.

**Practical example (illustrative excerpt)**

```bash
npx @angular/cli@22 new interview-lab
cd interview-lab
npm start
```

**Expected behavior:** The CLI creates the workspace, installs dependencies by default, and starts a development server.

**Hinglish:** Compatible Node install karo, phir npx @angular/cli@22 new my-app chalao. Generated folder mein jaakar lockfile ke hisaab se dependencies install karo aur npm start chalao.

**Example samjho:** Browser mein dev app khulti hai.

<a name="q008"></a>

### 008. What does ng generate component create?

**Beginner**

**English:** The configured schematic creates component files and optional test/style files. It may update declarations in older module-based layouts; inspect the generated diff instead of assuming every workspace uses defaults.

**Hinglish:** ng generate component configured schematic ke mutabik source, template, style aur test files bana sakta hai. Module-based project mein declaration bhi update ho sakta hai; diff check karo.

<a name="q009"></a>

### 009. What role does angular.json play?

**Intermediate**

**English:** It defines project targets and builder configuration, including build, serve and test options. A project's TypeScript config handles language and Angular compiler options separately.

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

**Example samjho:** Workspace ke build target mein dist ka path configure hota hai.

<a name="q010"></a>

### 010. How do ng serve and ng build differ?

**Intermediate**

**English:** Serve runs a development server with rebuilds and diagnostics. Build emits deployable assets using the requested optimization/output settings. A production server should deliver compiled assets rather than the dev server.

**Hinglish:** ng serve development ke liye live rebuild aur diagnostics deta hai. ng build deploy karne layak output banata hai; production mein compiled files serve karo.

<a name="q011"></a>

### 011. What is ahead-of-time compilation?

**Intermediate**

**English:** AOT translates Angular templates and metadata during build, reducing runtime compiler work and catching template errors early. Modern CLI builds use AOT by default; avoid JIT in production without a specific need.

**Practical example (conceptual diagram)**

```text
TypeScript + HTML template → Angular AOT compiler → JS instructions → browser
```

**Expected behavior:** Template compilation happens before browser execution.

**Hinglish:** AOT build ke waqt Angular templates aur decorators compile karta hai. Template ki galti jaldi pakad mein aati hai aur browser ko runtime compiler par depend nahi rehna padta.

**Example samjho:** AOT mein template compile build time par hota hai.

<a name="q012"></a>

### 012. What is the difference between Angular compiler and TypeScript compiler?

**Intermediate**

**English:** TypeScript checks and emits JavaScript for general TS source. Angular's compiler also analyzes decorators, templates and dependency metadata, generating view instructions and type-checking template expressions.

**Hinglish:** TypeScript general TS code check karke JS banata hai. Angular compiler extra kaam karta hai: template expressions, decorator metadata aur rendering instructions ko compile/check karta hai.

<a name="q013"></a>

### 013. What is a library project in an Angular workspace?

**Intermediate**

**English:** A library packages reusable exports with a public entry point and peer dependencies. It should not assume the host app's router, environment or root providers.

**Hinglish:** Workspace library reusable exports aur public entry point provide karti hai. Peer dependencies clearly define karo, host app ke router ya environment ko apna samajhkar use mat karo.

<a name="q014"></a>

### 014. What is the meaning of semantic versioning in Angular?

**Intermediate**

**English:** A major release may introduce breaking public changes, minor releases add backward-compatible functionality, and patch releases generally deliver compatible fixes. Preview/experimental APIs have weaker guarantees; read release and migration notes.

**Hinglish:** Major release breaking changes la sakti hai, minor compatible features aur patch aam taur par fixes deta hai. Preview aur experimental APIs ke rules stable API se kam sakht hote hain.

<a name="q015"></a>

### 015. Which Angular versions are supported in December 2026?

**Advanced**

**English:** The official release schedule identifies Angular 22 as active and Angular 21 as LTS. Latest stable visible on 29 Dec is 22.3.4; 22.4 next builds are prereleases. Earlier material helps with migration, not deployment of unsupported releases.

**Hinglish:** 29 December 2026 ko Angular 22.3.4 latest stable aur Angular 21 LTS hai. 22.4 next builds prerelease hain; production mein supported release choose karo.

<a name="q016"></a>

### 016. Which Node.js and TypeScript versions should you choose for Angular 22?

**Advanced**

**English:** The official matrix lists Node ^22.22.3, ^24.15.0 or ^26.0.0; TypeScript >=6.0.0 and <6.1.0; RxJS ^6.5.3 or ^7.4.0. Do not assume independent TypeScript 7 releases work with Angular 22.

**Hinglish:** Angular 22 ka supported Node range ^22.22.3, ^24.15.0 ya ^26.0.0 hai. TS 6.0.x aur compatible RxJS 6.5.3+ ya 7.4+ apni major range mein use karo; TS 7 automatic compatible nahi.

<a name="q017"></a>

### 017. What is a polyfill and why does a project sometimes need one?

**Intermediate**

**English:** A polyfill implements a missing platform capability at runtime. Angular has a supported browser baseline; third-party code or additional targeted features may require polyfills beyond that baseline. Inspect size and test requirements.

**Hinglish:** Polyfill missing browser feature ka implementation runtime par deta hai. Target browser baseline aur third-party dependencies dekhkar hi add karo, warna unnecessary bundle size badhega.

<a name="q018"></a>

### 018. What does a selector such as app-course-card mean?

**Beginner**

**English:** It is the compiler's pattern for matching a component in a template. A project-specific prefix avoids conflicts with native elements and other libraries.

**Practical example (illustrative excerpt)**

```html
<app-course-card />
```

**Expected behavior:** Angular matches the registered component selector in the template.

**Hinglish:** app-course-card selector Angular ko batata hai template ka kaunsa element component se match karega. Project-specific prefix native elements aur libraries se naming clash bachata hai.

**Example samjho:** Selector app-course-card se Angular child view banata hai.

<a name="q019"></a>

### 019. What is an application provider versus a template import?

**Intermediate**

**English:** Providers determine injector resolution of tokens; imports make declarables visible to a standalone template. Importing a component does not automatically configure application-wide router or HTTP providers.

**Hinglish:** Provider kisi token ki dependency resolve karta hai; template imports component, directive aur pipe visible banate hain. Component import karne se zaroori nahi ki app-level router configure ho.

<a name="q020"></a>

### 020. A new developer installed CLI globally but sees a workspace mismatch. What should they do?

**Scenario**

**English:** Use the repository's scripts and local CLI after `npm ci`, check `ng version` through it, and align Node with the compatibility matrix. Avoid upgrading the app just to match a global binary.

**Practical example (illustrative excerpt)**

```bash
npx ng version
npm ci
```

**Expected behavior:** The local workspace CLI and locked dependency versions are used.

**Hinglish:** Global CLI version ke peeche project upgrade mat karo. npm ci ke baad local scripts aur local ng version check karo; Node compatibility matrix bhi match honi chahiye.

**Example samjho:** Global CLI ke bajay local version aur lockfile check karo.

<a name="q021"></a>

### 021. A page displays old assets after release. Where would you investigate?

**Scenario**

**English:** Check loaded hashed chunk URLs, network cache headers, service worker state and CDN invalidation. Publish assets before switching HTML; HTML should revalidate while hashed immutable assets can be cached longer.

**Hinglish:** Purana page dikh raha ho to hashed JS files, cache headers, service worker aur CDN check karo. Pehle assets publish karo; HTML revalidate aur versioned assets long-cache ho sakte hain.

<a name="q022"></a>

### 022. What changes after a major release no longer receives LTS?

**Advanced**

**English:** Security and critical fixes are no longer guaranteed, increasing risk. Plan sequential supported migrations, review dependencies and run regression suites. Historical docs explain old code but should not guide new platform choices.

**Hinglish:** LTS khatam hone ke baad security aur critical fixes ka bharosa nahi reh jata. Ek-ek supported major upgrade aur regression testing se migration plan karo.

<a name="q023"></a>

### 023. How should environment-dependent values enter an Angular app?

**Intermediate**

**English:** Use typed configuration supplied through build-time replacements or a safe runtime config request. Frontend files are public to browsers, so privileged API keys and database credentials belong on a server.

**Hinglish:** Frontend configuration build replacement ya safe runtime config se aa sakti hai. Browser ki files public hain, isliye database password aur privileged secret server par hi rakho.

<a name="q024"></a>

### 024. Why avoid relying on private Angular APIs prefixed by internal markers?

**Advanced**

**English:** They are implementation details without normal public compatibility guarantees. Build against the public API; compiler/runtime internals may change in releases even when they appear to work now.

**Hinglish:** Internal/private Angular APIs stable public contract nahi hain. Aaj code chalne ka matlab nahi ki agle patch mein internal behavior waise hi rahega.

<a name="q025"></a>

### 025. How would you compare two architectural choices in an Angular interview?

**Scenario**

**English:** State the user requirement first, explain the mechanisms, compare cost and failure modes, and show measured behavior. Avoid claiming one style is universally superior without project, team and deployment constraints.

**Hinglish:** Interview mein requirement se shuru karo, dono options ka mechanism aur trade-off samjhao, phir measurable evidence do. Har project mein ek architecture best nahi hota.
