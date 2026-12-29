<div align="center">

[![Mohit Decodes YouTube channel](assets/mohit-decodes-youtube-banner.jpg)](https://www.youtube.com/@MohitDecodes)

# Angular Interview Questions & Answers — 2027

[![Stars](https://img.shields.io/github/stars/mohitdjcet/angular-interview-questions?style=flat-square&color=dd0031)](https://github.com/mohitdjcet/angular-interview-questions/stargazers)
[![Questions](https://img.shields.io/badge/Interview%20Q%26A-525-dd0031?style=flat-square)](#question-index)
[![Diagrams](https://img.shields.io/badge/Mermaid%20Diagrams-21-0d9488?style=flat-square)](#visual-architecture-diagrams)
[![Angular](https://img.shields.io/badge/Angular-22.3.4-dd0031?style=flat-square&logo=angular&logoColor=white)](https://angular.dev/)
[![License](https://img.shields.io/badge/License-MIT%20%2F%20CC%20BY%204.0-16a34a?style=flat-square)](LICENSE)

> ⭐ **Star this repository** if it helps your Angular, TypeScript, or RxJS interview preparation!

**525 original interview questions · 21 Mermaid diagrams · Comparison tables · English + Hinglish · Angular 22 · Beginner to Senior**

[Start learning](#learning-path) · [**All questions and answers on this page**](#question-index) · [Alternate chapter index](INDEX.md) · [Coding practice](examples/README.md) · [Official Angular documentation](https://angular.dev/)

By **[Mohit Decodes](https://mohitdecodes.in/)** · [Free coding practice](https://practice.mohitdecodes.in/)

</div>

## Why this repository?

A free, structured collection for junior, mid-level and senior Angular developers. It covers common interview topics, modern Angular APIs, applied debugging, trade-offs and migration from legacy versions. Explanations and example implementations are written for this repository; this is not a copied upstream question bank.

- **525 questions** with English explanations first, relevant code and expected behavior next, and separate Roman-script Hinglish explanations last, with difficulty labels and chapter source references. Each chapter answer now includes an additional individual English “In practice” and Hinglish “Aur samjho” explanation (why/how, concrete use or pitfall). Follow its **Expanded answer in chapter** link for the deeper explanation; this full same-page index retains all core answers and inline examples within GitHub’s README size limit.
- **21 chapters** with stable per-question anchors and a searchable full index.
- **242 practical examples, code/configuration excerpts and conceptual diagrams** within the explanations, each with expected behavior and context. Complete, executable exercises are linked separately; inline excerpts are illustrative and assume the surrounding imports/context described in each answer unless linked to a compiled/tested solution. Text diagrams illustrate data flow and lifecycle.
- **Original executable TypeScript samples** compiled by the Angular compiler (**strictTemplates**).
- **53 deterministic tests** covering actual Angular signal/form behavior, RxJS timing, DI, parsing and a pure pipe.
- [How to contribute](CONTRIBUTING.md): issue and PR templates for reproducible corrections, new questions and code exercises.

## Version baseline (checked 29 December 2026)

| Item | Baseline |
| --- | --- |
| Angular framework | **22.3.4 stable**; Angular 21 is LTS |
| Angular 22 Node support | ^22.22.3, ^24.15.0 or ^26.0.0 |
| Angular 22 TypeScript | >=6.0.0 and <6.1.0 (examples use 6.0.3) |
| RxJS | Compatible ^6.5.3 or ^7.4.0 (examples use 7.8.2) |
| Test runner | Angular CLI's primary runner is Vitest; these dependency-light exercises use Node's test runner after AOT source compilation |

TypeScript 7.1.2 is available independently, but is **not within Angular 22's supported TypeScript range**. OnPush is the default in v22; Signal Forms and the resource family are stable. Older releases are covered for learning and migration; select a maintained release for production. Pre-release APIs may change; check the source docs for the exact installed version.

Sources: [Angular release schedule](https://angular.dev/reference/releases), [compatibility table](https://angular.dev/reference/versions), [Angular v22.3.4 release](https://github.com/angular/angular/releases/tag/v22.3.4), [Angular roadmap](https://angular.dev/roadmap).

## Learning path

- **Freshers:** chapters 1–6; write and explain small components without memorizing definitions.
- **1–3 years:** chapters 7–14; work through stream behavior, DI, validation and navigation.
- **Senior / lead:** chapters 15–21 plus scenario questions throughout; justify security, reliability and rendering choices.
- **Hands-on:** run the [practical exercises](examples/README.md) and extend a sample with one additional test.

Question mix: 56 beginner · 318 intermediate · 72 advanced · 79 scenario.

## Complete Mohit Decodes Interview & Live Projects Ecosystem

| Interview Q&A Guides | Live Interactive Projects (GitHub Pages) |
|---|---|
| [JavaScript (1,043 Q&A)](https://github.com/mohitdjcet/Javascript-interview-questions) | [500 JavaScript Projects](https://mohitdjcet.github.io/500-javascript-projects/) |
| [React 19 (600 Q&A)](https://github.com/mohitdjcet/reactjs-Interview-questions) | [500 React Projects](https://mohitdjcet.github.io/500-react-projects/) |
| [React Native (550+ Q&A)](https://github.com/mohitdjcet/react-native-interview-questions) | [500 React Native Projects](https://mohitdjcet.github.io/500-react-native-projects/) |
| [Node.js (575 Q&A)](https://github.com/mohitdjcet/nodejs-Interview-questions) | [500 Python Projects](https://mohitdjcet.github.io/500-python-projects/) |
| [Python (572 Q&A)](https://github.com/mohitdjcet/python-interview-question) | [500 Angular Projects](https://mohitdjcet.github.io/500-angular-projects/) |
| [Java 25/27 (650 Q&A)](https://github.com/mohitdjcet/java-interview-question) | [Angular 22 (525 Q&A)](https://github.com/mohitdjcet/angular-interview-questions) |

## Visual architecture diagrams

### Angular Signals & Zoneless Reactivity Flow

```mermaid
flowchart LR
  S["signal() Writable State"] --> C["computed() Derived Signal"]
  C --> E["effect() / Template Binding"]
  S -.->|notifies dirty consumer| CD["Zoneless Scheduler"]
  CD --> R["Targeted View Re-render"]
```

### RxJS Flattening Operators Comparison

| Operator | Concurrency | Cancels Previous? | Best Use Case |
|---|---|---|---|
| `switchMap` | 1 active | Yes | Typeahead search, route params |
| `mergeMap` | Parallel | No | Independent bulk deletes/saves |
| `concatMap` | Sequential queue | No | Ordered writes, step-by-step workflows |
| `exhaustMap` | 1 active (drops new) | No (ignores new) | Login button / payment double-submit guard |

### Signals vs RxJS Observables

| Aspect | Angular Signals (`signal`, `computed`) | RxJS (`Observable`, `Subject`) |
|---|---|---|
| Primary Role | Synchronous reactive UI state | Asynchronous event & stream pipelines |
| Glitch-Free Derived State | Yes (lazy memoized DAG) | Manual (`combineLatest` + `distinctUntilChanged`) |
| Cleanup | Automatic with `DestroyRef` | Requires `takeUntilDestroyed()` or `async` pipe |

## Chapters

| Chapter | Question IDs | Count |
| --- | --- | ---: |
| [01. Angular fundamentals and CLI](questions/01-fundamentals.md) | 001–025 | 25 |
| [02. TypeScript for Angular](questions/02-typescript.md) | 026–050 | 25 |
| [03. Components, lifecycle and composition](questions/03-components.md) | 051–075 | 25 |
| [04. Templates, binding and control flow](questions/04-templates.md) | 076–100 | 25 |
| [05. Directives, pipes and DOM integration](questions/05-directives-pipes.md) | 101–125 | 25 |
| [06. Signals and reactive graph](questions/06-signals.md) | 126–150 | 25 |
| [07. Change detection, zoneless and scheduling](questions/07-change-detection.md) | 151–175 | 25 |
| [08. Dependency injection and providers](questions/08-dependency-injection.md) | 176–200 | 25 |
| [09. RxJS fundamentals and operators](questions/09-rxjs-basics.md) | 201–225 | 25 |
| [10. RxJS concurrency, sharing and debugging](questions/10-rxjs-advanced.md) | 226–250 | 25 |
| [11. Reactive and template-driven forms](questions/11-forms.md) | 251–275 | 25 |
| [12. Advanced forms, CVA and signal forms](questions/12-forms-advanced.md) | 276–300 | 25 |
| [13. Routing, guards, lazy loading and navigation](questions/13-routing.md) | 301–325 | 25 |
| [14. HttpClient, networking and APIs](questions/14-http.md) | 326–350 | 25 |
| [15. State management and application architecture](questions/15-state.md) | 351–375 | 25 |
| [16. Performance, deferrable views, builds and PWA](questions/16-performance.md) | 376–400 | 25 |
| [17. SSR, prerendering, hydration and SEO](questions/17-ssr.md) | 401–425 | 25 |
| [18. Testing, debugging and quality](questions/18-testing.md) | 426–450 | 25 |
| [19. Security, accessibility and internationalization](questions/19-security-accessibility.md) | 451–475 | 25 |
| [20. Modern Angular, migration and maintainability](questions/20-architecture-migrations.md) | 476–500 | 25 |
| [21. Angular 22 deep dive and version-specific interview scenarios](questions/21-angular-22.md) | 501–525 | 25 |

The [alternate complete chapter index](INDEX.md) also links to detailed chapters. Official topic-level reading appears at the top of each chapter.

<!-- SAME-PAGE:INDEX:START -->
## Question index

**525 questions** · Select any question below to jump directly to its visible answer **on this README page**.

[Jump to the answers section](#answers-on-this-page)

### 01. Angular fundamentals and CLI

- [Q001. What problem does Angular solve in a web application?](#q001)
- [Q002. How is Angular different from AngularJS?](#q002)
- [Q003. What are the four main parts of an Angular component?](#q003)
- [Q004. What is the responsibility of the root component?](#q004)
- [Q005. What is a standalone component?](#q005)
- [Q006. What does bootstrapApplication actually configure?](#q006)
- [Q007. How do you generate a new workspace with the CLI?](#q007)
- [Q008. What does ng generate component create?](#q008)
- [Q009. What role does angular.json play?](#q009)
- [Q010. How do ng serve and ng build differ?](#q010)
- [Q011. What is ahead-of-time compilation?](#q011)
- [Q012. What is the difference between Angular compiler and TypeScript compiler?](#q012)
- [Q013. What is a library project in an Angular workspace?](#q013)
- [Q014. What is the meaning of semantic versioning in Angular?](#q014)
- [Q015. Which Angular versions are supported in December 2026?](#q015)
- [Q016. Which Node.js and TypeScript versions should you choose for Angular 22?](#q016)
- [Q017. What is a polyfill and why does a project sometimes need one?](#q017)
- [Q018. What does a selector such as app-course-card mean?](#q018)
- [Q019. What is an application provider versus a template import?](#q019)
- [Q020. A new developer installed CLI globally but sees a workspace mismatch. What should they do?](#q020)
- [Q021. A page displays old assets after release. Where would you investigate?](#q021)
- [Q022. What changes after a major release no longer receives LTS?](#q022)
- [Q023. How should environment-dependent values enter an Angular app?](#q023)
- [Q024. Why avoid relying on private Angular APIs prefixed by internal markers?](#q024)
- [Q025. How would you compare two architectural choices in an Angular interview?](#q025)

### 02. TypeScript for Angular

- [Q026. What does TypeScript add to JavaScript in an Angular project?](#q026)
- [Q027. Why enable strictNullChecks?](#q027)
- [Q028. How does an interface compare with a type alias?](#q028)
- [Q029. Why cannot an interface be injected directly?](#q029)
- [Q030. What is the purpose of generics in a component or service?](#q030)
- [Q031. What is a discriminated union and where is it useful?](#q031)
- [Q032. How does type narrowing work with an Angular HTTP response?](#q032)
- [Q033. What is the difference between any and unknown?](#q033)
- [Q034. How do readonly properties help with OnPush views?](#q034)
- [Q035. Why avoid using non-null assertions everywhere?](#q035)
- [Q036. What does satisfies accomplish for typed constants?](#q036)
- [Q037. How do utility types Partial and Required differ?](#q037)
- [Q038. When is Pick preferable to passing a full domain model?](#q038)
- [Q039. How does an index signature compare with Record?](#q039)
- [Q040. What does keyof produce?](#q040)
- [Q041. What is a conditional type?](#q041)
- [Q042. How does mapped type inference help reactive forms?](#q042)
- [Q043. What is function overload resolution?](#q043)
- [Q044. Why might a union be better than an enum?](#q044)
- [Q045. What is variance relevant to typed callback inputs?](#q045)
- [Q046. An API returns 42 in a field declared as string. Why does TypeScript not reject the response?](#q046)
- [Q047. A template reports an optional item cannot be read. What is the right fix?](#q047)
- [Q048. What does strictTemplates add to TypeScript checks?](#q048)
- [Q049. How should class member visibility be chosen?](#q049)
- [Q050. You have a domain timestamp returned as a string. Should a type annotation Date be enough?](#q050)

### 03. Components, lifecycle and composition

- [Q051. How does a parent provide values to a child component?](#q051)
- [Q052. How does a child announce an event?](#q052)
- [Q053. What is a signal-based input?](#q053)
- [Q054. How does input.required differ from an optional input?](#q054)
- [Q055. What are input transforms?](#q055)
- [Q056. How does output() compare with EventEmitter?](#q056)
- [Q057. What does model() provide?](#q057)
- [Q058. When is the constructor invoked compared to ngOnInit?](#q058)
- [Q059. What information can ngOnChanges expose?](#q059)
- [Q060. When would ngDoCheck be appropriate?](#q060)
- [Q061. What is a view query?](#q061)
- [Q062. How does a content query differ from a view query?](#q062)
- [Q063. What is ngAfterViewInit used for?](#q063)
- [Q064. What is ngAfterContentInit used for?](#q064)
- [Q065. What does ngOnDestroy handle?](#q065)
- [Q066. What do afterNextRender and afterEveryRender allow?](#q066)
- [Q067. How should DOM-dependent libraries be integrated with a component?](#q067)
- [Q068. What is multi-slot content projection?](#q068)
- [Q069. How can a component offer a custom rendering slot?](#q069)
- [Q070. When would dynamic component creation be useful?](#q070)
- [Q071. How does style encapsulation affect a component?](#q071)
- [Q072. A component mutates an input array and the parent unexpectedly changes. How would you fix it?](#q072)
- [Q073. A dialog remains subscribed after being closed. What is the likely issue?](#q073)
- [Q074. A child output never reaches the parent. What would you check?](#q074)
- [Q075. What makes a component API suitable for a shared design library?](#q075)

### 04. Templates, binding and control flow

- [Q076. What does interpolation render?](#q076)
- [Q077. What is property binding?](#q077)
- [Q078. How is attribute binding different from property binding?](#q078)
- [Q079. What does event binding do?](#q079)
- [Q080. What is the meaning of banana-in-a-box syntax?](#q080)
- [Q081. Why use a class binding instead of string concatenation for conditional styles?](#q081)
- [Q082. How do style bindings support units?](#q082)
- [Q083. How does the @if block improve conditional rendering?](#q083)
- [Q084. What is @else if useful for?](#q084)
- [Q085. How does @for use track to update rendered rows?](#q085)
- [Q086. What does @empty show?](#q086)
- [Q087. When is tracking by index acceptable?](#q087)
- [Q088. What is @switch suited to?](#q088)
- [Q089. What does @let provide?](#q089)
- [Q090. What is a template reference variable?](#q090)
- [Q091. How do local template variables differ from component properties?](#q091)
- [Q092. What are angular template expressions allowed to do?](#q092)
- [Q093. How does safe navigation differ in a template?](#q093)
- [Q094. Why avoid repeated heavy calculations in a template expression?](#q094)
- [Q095. What does NgTemplateOutlet enable?](#q095)
- [Q096. Why can two repeated async bindings trigger duplicate requests?](#q096)
- [Q097. A form label disappears when a checkbox is unchecked. Would CSS or @if be better?](#q097)
- [Q098. A list reorders but text from one input appears on another row. What should you inspect?](#q098)
- [Q099. How do template type checking and pipes affect inferred types?](#q099)
- [Q100. A button receives disabled="false" but remains disabled. Why?](#q100)

### 05. Directives, pipes and DOM integration

- [Q101. What is an Angular directive?](#q101)
- [Q102. What is an attribute directive?](#q102)
- [Q103. How does a structural directive differ from an attribute directive?](#q103)
- [Q104. How is the asterisk structural directive shorthand represented?](#q104)
- [Q105. What does TemplateRef represent?](#q105)
- [Q106. What is ViewContainerRef used for?](#q106)
- [Q107. What does ng-container render?](#q107)
- [Q108. How do host bindings help a custom directive?](#q108)
- [Q109. What is a host event listener?](#q109)
- [Q110. What are host directives?](#q110)
- [Q111. Why avoid directly reading nativeElement for ordinary styling?](#q111)
- [Q112. What does Renderer2 offer?](#q112)
- [Q113. What is a pipe?](#q113)
- [Q114. How does a pure pipe decide when to rerun?](#q114)
- [Q115. What is an impure pipe and its performance tradeoff?](#q115)
- [Q116. What does DatePipe support beyond basic date formatting?](#q116)
- [Q117. How can CurrencyPipe represent Indian rupees?](#q117)
- [Q118. What does the async pipe manage?](#q118)
- [Q119. How can chained pipes improve readability?](#q119)
- [Q120. Why should sort/filter pipes not mutate caller-owned inputs?](#q120)
- [Q121. What is the risk of using a pipe to fetch remote data?](#q121)
- [Q122. A custom directive appears inert. What should you check?](#q122)
- [Q123. A custom date pipe formats a timestamp differently after deployment. What should you inspect?](#q123)
- [Q124. A drag-and-drop directive leaks listeners. How should it own cleanup?](#q124)
- [Q125. When does a custom directive outperform a shared component for reuse?](#q125)

### 06. Signals and reactive graph

- [Q126. What is an Angular signal?](#q126)
- [Q127. How do you create and read a writable signal?](#q127)
- [Q128. What is a computed signal?](#q128)
- [Q129. What is dynamic dependency tracking?](#q129)
- [Q130. Why is a computed preferable to effect for derived state?](#q130)
- [Q131. What is the normal default equality comparison for signal values?](#q131)
- [Q132. When might a custom signal equality function be useful?](#q132)
- [Q133. What is the purpose of a read-only signal?](#q133)
- [Q134. What does an effect track?](#q134)
- [Q135. How do component effects differ from root effects?](#q135)
- [Q136. What is effect cleanup used for?](#q136)
- [Q137. What does untracked() do?](#q137)
- [Q138. How can a signal dependency cycle arise?](#q138)
- [Q139. What does linkedSignal provide?](#q139)
- [Q140. When should linkedSignal rather than computed be selected?](#q140)
- [Q141. How is a signal read inside an OnPush component template handled?](#q141)
- [Q142. Is an object kept in a signal deeply reactive?](#q142)
- [Q143. How should a signal resource encapsulate asynchronous data?](#q143)
- [Q144. What is the benefit of cancellation for a resource loader?](#q144)
- [Q145. How does toSignal connect RxJS to Angular signals?](#q145)
- [Q146. How does toObservable publish signal changes?](#q146)
- [Q147. A quantity computed from a cart does not update after push(). Why?](#q147)
- [Q148. An effect subscribes to HTTP on every signal change and prior responses arrive late. What is a safer design?](#q148)
- [Q149. How can one test a computed without mounting a view?](#q149)
- [Q150. An engineer wants one global signal for all screens. What would you advise?](#q150)

### 07. Change detection, zoneless and scheduling

- [Q151. What is change detection in Angular?](#q151)
- [Q152. How do Default and OnPush strategies differ?](#q152)
- [Q153. What events can cause OnPush views to be checked?](#q153)
- [Q154. How can an event inside an OnPush child affect ancestors?](#q154)
- [Q155. What is ChangeDetectorRef.markForCheck used for?](#q155)
- [Q156. What is ChangeDetectorRef.detectChanges used for?](#q156)
- [Q157. Why detach a change detector?](#q157)
- [Q158. What does zoneless change detection mean?](#q158)
- [Q159. How should legacy zone-dependent code migrate?](#q159)
- [Q160. What is NgZone.runOutsideAngular commonly used for in a zone-based app?](#q160)
- [Q161. Why can changing an ordinary field in a native callback be invisible?](#q161)
- [Q162. How can Angular coalesce redundant rendering work?](#q162)
- [Q163. Why does Angular sometimes throw ExpressionChangedAfterItHasBeenCheckedError in development?](#q163)
- [Q164. A chart refreshes visibly only when an unrelated button is clicked. How do you investigate?](#q164)
- [Q165. Why should component input updates usually replace rather than mutate objects?](#q165)
- [Q166. A huge table stutters when a search term changes. What do you measure?](#q166)
- [Q167. What role does Angular DevTools have for rendering issues?](#q167)
- [Q168. How does change detection differ from browser painting?](#q168)
- [Q169. How do DOM reads and writes affect performance?](#q169)
- [Q170. What is the purpose of event delegation in browser rendering?](#q170)
- [Q171. Why is manual ApplicationRef.tick risky as routine application logic?](#q171)
- [Q172. A third-party widget imports ZoneJS assumptions but the app is zoneless. What is your test plan?](#q172)
- [Q173. Why should tests not always call fixture.detectChanges after every assignment?](#q173)
- [Q174. A component with OnPush has an observable updated in a service but stale DOM. How would you fix it?](#q174)
- [Q175. What criteria justify optimizing an individual view's change detection?](#q175)

### 08. Dependency injection and providers

- [Q176. What is dependency injection?](#q176)
- [Q177. What does providedIn root mean on an injectable service?](#q177)
- [Q178. What does inject() return?](#q178)
- [Q179. Which places provide a valid injection context?](#q179)
- [Q180. What is InjectionToken used for?](#q180)
- [Q181. What is useValue in a provider?](#q181)
- [Q182. What is useClass in a provider?](#q182)
- [Q183. What is useExisting in a provider?](#q183)
- [Q184. What is useFactory in a provider?](#q184)
- [Q185. What does multi: true configure?](#q185)
- [Q186. What is an environment injector?](#q186)
- [Q187. What is an element injector?](#q187)
- [Q188. When would a route provider be preferable to a root provider?](#q188)
- [Q189. How do providers and viewProviders differ?](#q189)
- [Q190. How does optional injection behave?](#q190)
- [Q191. What does self injection restrict?](#q191)
- [Q192. What does skipSelf do?](#q192)
- [Q193. What does host injection constrain?](#q193)
- [Q194. What is runInInjectionContext useful for?](#q194)
- [Q195. What is DestroyRef in dependency injection?](#q195)
- [Q196. How do environment initializers differ from lazy service construction?](#q196)
- [Q197. Why might two components receive different instances of a service?](#q197)
- [Q198. A provider tries to inject a service inside setTimeout. Why does it fail?](#q198)
- [Q199. How can circular dependencies between services be removed?](#q199)
- [Q200. How can a test replace an API service without changing the component?](#q200)

### 09. RxJS fundamentals and operators

- [Q201. What is an Observable?](#q201)
- [Q202. How is an Observable different from a Promise?](#q202)
- [Q203. What is a cold observable?](#q203)
- [Q204. What is a hot observable?](#q204)
- [Q205. What is a Subject?](#q205)
- [Q206. How does BehaviorSubject differ from Subject?](#q206)
- [Q207. How is ReplaySubject different from BehaviorSubject?](#q207)
- [Q208. When would AsyncSubject be useful?](#q208)
- [Q209. What is the role of pipe()?](#q209)
- [Q210. How do map and tap differ?](#q210)
- [Q211. What does filter do?](#q211)
- [Q212. How do take and first differ?](#q212)
- [Q213. What is distinctUntilChanged useful for?](#q213)
- [Q214. How does scan differ from reduce?](#q214)
- [Q215. What is startWith?](#q215)
- [Q216. What is debounceTime used for?](#q216)
- [Q217. How does throttleTime differ from debounceTime?](#q217)
- [Q218. What does auditTime do?](#q218)
- [Q219. Why use finalize?](#q219)
- [Q220. What is the purpose of catchError?](#q220)
- [Q221. A search stream stops permanently after one request fails. What might be wrong?](#q221)
- [Q222. How does an RxJS Subscription end?](#q222)
- [Q223. What is takeUntilDestroyed for?](#q223)
- [Q224. Why not convert all observables into promises?](#q224)
- [Q225. A shared BehaviorSubject stays alive after leaving a feature. Is it necessarily a leak?](#q225)

### 10. RxJS concurrency, sharing and debugging

- [Q226. When is switchMap a suitable choice?](#q226)
- [Q227. When is concatMap a suitable choice?](#q227)
- [Q228. When is mergeMap a suitable choice?](#q228)
- [Q229. When is exhaustMap a suitable choice?](#q229)
- [Q230. How can combineLatest derive a view model?](#q230)
- [Q231. What is forkJoin designed for?](#q231)
- [Q232. What does zip do in comparison with combineLatest?](#q232)
- [Q233. What is withLatestFrom useful for?](#q233)
- [Q234. How does merge differ from concat?](#q234)
- [Q235. What is a multicast observable?](#q235)
- [Q236. What should be considered when using shareReplay?](#q236)
- [Q237. Why can refCount matter for shared streams?](#q237)
- [Q238. How do you use retry responsibly?](#q238)
- [Q239. What does timeout provide for a stream?](#q239)
- [Q240. What is an RxJS scheduler?](#q240)
- [Q241. How do subscribeOn and observeOn differ?](#q241)
- [Q242. What is a higher-order observable?](#q242)
- [Q243. A profile edit autosave must preserve ordering. Which operator fits and why?](#q243)
- [Q244. A payment button double-submits. Is exhaustMap enough?](#q244)
- [Q245. A dashboard never displays despite several successful emissions. Why might forkJoin be wrong?](#q245)
- [Q246. Two components call the same GET method; server logs two requests. What approach solves it?](#q246)
- [Q247. How can you test cancellation without depending on network timing?](#q247)
- [Q248. Why avoid nested subscribe calls?](#q248)
- [Q249. Where should catchError and finalize sit in a composed type-ahead?](#q249)
- [Q250. A shared cache returns yesterday's user profile after logout. How would you fix it?](#q250)

### 11. Reactive and template-driven forms

- [Q251. What is a reactive form?](#q251)
- [Q252. What is a template-driven form?](#q252)
- [Q253. What is FormControl?](#q253)
- [Q254. What is FormGroup?](#q254)
- [Q255. What is FormArray?](#q255)
- [Q256. What is FormRecord useful for?](#q256)
- [Q257. What is FormBuilder?](#q257)
- [Q258. How does typed reactive form inference handle null?](#q258)
- [Q259. How do setValue and patchValue differ?](#q259)
- [Q260. How do pristine and dirty describe input state?](#q260)
- [Q261. What does touched mean?](#q261)
- [Q262. What is the difference between invalid and pending?](#q262)
- [Q263. How can updateOn affect validation?](#q263)
- [Q264. How does valueChanges differ from statusChanges?](#q264)
- [Q265. What is getRawValue useful for?](#q265)
- [Q266. What happens when a control is disabled?](#q266)
- [Q267. Why should form submissions use ngSubmit?](#q267)
- [Q268. How is a synchronous validator shaped?](#q268)
- [Q269. What is an async validator?](#q269)
- [Q270. How do built-in required and requiredTrue validators differ?](#q270)
- [Q271. How do you compose field-level validators?](#q271)
- [Q272. A reset button clears fields to null instead of initial values. How do you address it?](#q272)
- [Q273. A saved object misses a disabled field. How would you handle it?](#q273)
- [Q274. Why might changing FormArray controls by direct push not update the form correctly?](#q274)
- [Q275. How would you test a form with a cross-field and field-level validator?](#q275)

### 12. Advanced forms, CVA and signal forms

- [Q276. Where should a password-confirmation validator live?](#q276)
- [Q277. How can server errors be associated with fields?](#q277)
- [Q278. How does setValidators affect existing rules?](#q278)
- [Q279. Why is updateValueAndValidity important after dynamic validator changes?](#q279)
- [Q280. What is emitEvent: false used for?](#q280)
- [Q281. When would onlySelf: true be useful?](#q281)
- [Q282. What is ControlValueAccessor?](#q282)
- [Q283. What should writeValue do in a custom value accessor?](#q283)
- [Q284. When should a custom widget invoke registered onChange?](#q284)
- [Q285. When should a custom widget invoke onTouched?](#q285)
- [Q286. Why implement setDisabledState on a value accessor?](#q286)
- [Q287. How is an NG_VALUE_ACCESSOR provider registered?](#q287)
- [Q288. A custom select displays a value but form validation sees null. What would you inspect?](#q288)
- [Q289. A custom checkbox toggles twice after writing an initial value. What might have caused it?](#q289)
- [Q290. Why debounce an asynchronous availability validator?](#q290)
- [Q291. An async validator hangs forever in pending. What should you test?](#q291)
- [Q292. What are signal forms in modern Angular?](#q292)
- [Q293. How should you evaluate migration from reactive forms to signal forms?](#q293)
- [Q294. What is a form schema useful for?](#q294)
- [Q295. A multi-step registration must keep values from hidden steps. How should state be owned?](#q295)
- [Q296. What strategy supports save-as-draft for incomplete forms?](#q296)
- [Q297. How can a dynamic questionnaire maintain strict types?](#q297)
- [Q298. A file upload field accepts a renamed executable as an image. Where must validation occur?](#q298)
- [Q299. A form's error message is not announced by screen readers. What should change?](#q299)
- [Q300. How do you prevent losing unsaved edits on accidental navigation?](#q300)

### 13. Routing, guards, lazy loading and navigation

- [Q301. How do you configure routing in a standalone application?](#q301)
- [Q302. What is a route parameter?](#q302)
- [Q303. How do query parameters differ from path parameters?](#q303)
- [Q304. What is the difference between snapshot and reactive route parameter reading?](#q304)
- [Q305. How does route ordering affect matching?](#q305)
- [Q306. What is pathMatch full used for?](#q306)
- [Q307. What is a child route?](#q307)
- [Q308. What is a named router outlet?](#q308)
- [Q309. What does loadComponent enable?](#q309)
- [Q310. What does loadChildren enable?](#q310)
- [Q311. What is a router preloading strategy?](#q311)
- [Q312. What is CanActivate used for?](#q312)
- [Q313. How does CanMatch differ from CanActivate?](#q313)
- [Q314. When would CanDeactivate be useful?](#q314)
- [Q315. What should a redirecting route guard return?](#q315)
- [Q316. What does a resolver do?](#q316)
- [Q317. A slow API resolver makes a page feel frozen. What should you change?](#q317)
- [Q318. What does withComponentInputBinding offer?](#q318)
- [Q319. How can a component build safe relative navigation?](#q319)
- [Q320. Why use router.navigateByUrl and navigate differently?](#q320)
- [Q321. How can navigation errors be diagnosed?](#q321)
- [Q322. Refreshing /orders/123 on hosting returns 404. Why?](#q322)
- [Q323. How does custom RouteReuseStrategy affect state?](#q323)
- [Q324. A link should keep the current search filters during pagination. What would you do?](#q324)
- [Q325. How do you protect an admin route end to end?](#q325)

### 14. HttpClient, networking and APIs

- [Q326. How do you make HttpClient available to a standalone Angular app?](#q326)
- [Q327. What does HttpClient.get return?](#q327)
- [Q328. How do responseType and observe affect an HTTP request?](#q328)
- [Q329. Why are HttpParams and HttpHeaders treated as immutable?](#q329)
- [Q330. How can you send repeated query values?](#q330)
- [Q331. What is an Angular HTTP interceptor?](#q331)
- [Q332. How are functional interceptors configured?](#q332)
- [Q333. Why must interceptors clone request metadata?](#q333)
- [Q334. What is HttpContext useful for?](#q334)
- [Q335. How might an auth interceptor avoid leaking credentials?](#q335)
- [Q336. How does Angular handle an HTTP non-success response?](#q336)
- [Q337. How should an API service represent loading state?](#q337)
- [Q338. How can an in-progress request be canceled?](#q338)
- [Q339. What is an HTTP request idempotency requirement?](#q339)
- [Q340. How are file uploads constructed?](#q340)
- [Q341. Can every HttpClient backend observe upload progress?](#q341)
- [Q342. What is a CORS error in browser applications?](#q342)
- [Q343. How can an API service support response validation?](#q343)
- [Q344. Why avoid automatic token refresh retries for every HTTP error?](#q344)
- [Q345. Ten API calls return 401 simultaneously. What is the safe refresh design?](#q345)
- [Q346. A GET endpoint returns success but the spinner never disappears. Where do you look?](#q346)
- [Q347. An API is returning 429. What should the client do?](#q347)
- [Q348. How do ETags help a frontend?](#q348)
- [Q349. A page shows results from a previous signed-out user after login. What network-layer fix is needed?](#q349)
- [Q350. How would you test an Angular HTTP service without real external network calls?](#q350)

### 15. State management and application architecture

- [Q351. What is local component state?](#q351)
- [Q352. What is application state versus server state?](#q352)
- [Q353. What is a service-based state store?](#q353)
- [Q354. What is normalized state?](#q354)
- [Q355. Why distinguish derived state from stored state?](#q355)
- [Q356. What are state transitions?](#q356)
- [Q357. When is a reducer appropriate?](#q357)
- [Q358. What is NgRx Store's action model?](#q358)
- [Q359. What is a selector?](#q359)
- [Q360. What is an NgRx effect?](#q360)
- [Q361. When does a signal store fit an Angular feature?](#q361)
- [Q362. Why should API caching have an explicit freshness policy?](#q362)
- [Q363. What is optimistic updating?](#q363)
- [Q364. How do you handle conflicting updates from two browser tabs?](#q364)
- [Q365. What is a facade service?](#q365)
- [Q366. What is a presentation component versus a container?](#q366)
- [Q367. When should URL state be preferred over global stores?](#q367)
- [Q368. What is the appropriate use of localStorage for Angular state?](#q368)
- [Q369. What risks accompany persisted global stores?](#q369)
- [Q370. Two unrelated features both update the same global loading property. What design change helps?](#q370)
- [Q371. A notification badge is stale after a modal marks a message read. How do you fix the architecture?](#q371)
- [Q372. How should an entity store handle deletion and references?](#q372)
- [Q373. An app consumes data with an eventual-consistency backend and reads stale results immediately after writes. What can the UI do?](#q373)
- [Q374. How do you compare NgRx, shared signals and component state in interviews?](#q374)
- [Q375. A service used by one route unexpectedly retains another route's account data. Where is the state boundary wrong?](#q375)

### 16. Performance, deferrable views, builds and PWA

- [Q376. What is code splitting?](#q376)
- [Q377. How do deferrable views differ from lazy routes?](#q377)
- [Q378. What can trigger an @defer block?](#q378)
- [Q379. What is a defer placeholder?](#q379)
- [Q380. How do defer loading and error blocks improve experience?](#q380)
- [Q381. Why might a deferred component still appear in the eager bundle?](#q381)
- [Q382. What does prefetching deferred dependencies change?](#q382)
- [Q383. What is NgOptimizedImage designed to improve?](#q383)
- [Q384. Why should a team track Largest Contentful Paint?](#q384)
- [Q385. What are Interaction to Next Paint and Cumulative Layout Shift?](#q385)
- [Q386. Why virtualize a list?](#q386)
- [Q387. How do Angular CLI budgets help?](#q387)
- [Q388. Why can large third-party dependencies defeat tree shaking?](#q388)
- [Q389. What is differential performance across devices?](#q389)
- [Q390. What is source-map handling in production?](#q390)
- [Q391. Why should API paging be considered for very large tables?](#q391)
- [Q392. When can a Web Worker help an Angular app?](#q392)
- [Q393. What does an Angular service worker offer?](#q393)
- [Q394. How should a PWA cache private responses?](#q394)
- [Q395. Why is atomic deployment of HTML and chunks important?](#q395)
- [Q396. After deployment a lazy route fails with chunk-load errors. How would you diagnose?](#q396)
- [Q397. A signal-based search feature performs full sorting on each keystroke. What optimizations fit?](#q397)
- [Q398. An app becomes slower each time a component is opened. What do you investigate?](#q398)
- [Q399. How do you distinguish compile-time optimization from runtime optimization?](#q399)
- [Q400. A performance PR reduces screenshots by removing accessible labels and focus indicators. Is it acceptable?](#q400)

### 17. SSR, prerendering, hydration and SEO

- [Q401. What is client-side rendering?](#q401)
- [Q402. What is server-side rendering?](#q402)
- [Q403. What is prerendering?](#q403)
- [Q404. How can hybrid rendering benefit an Angular app?](#q404)
- [Q405. What is hydration?](#q405)
- [Q406. What does incremental hydration change?](#q406)
- [Q407. Why can direct DOM manipulation create hydration mismatch errors?](#q407)
- [Q408. What is event replay useful for?](#q408)
- [Q409. Why avoid referencing window and document blindly in a component?](#q409)
- [Q410. When might isPlatformBrowser be useful?](#q410)
- [Q411. How should a browser-dependent third-party library be loaded for SSR?](#q411)
- [Q412. What is transfer state useful for?](#q412)
- [Q413. What danger accompanies caching SSR HTML?](#q413)
- [Q414. How do deterministic IDs and timestamps support hydration?](#q414)
- [Q415. How is SEO affected by rendering strategy?](#q415)
- [Q416. How should page titles and meta descriptions change with routes?](#q416)
- [Q417. Why define canonical URLs on content pages?](#q417)
- [Q418. How is a sitemap related to Angular routing?](#q418)
- [Q419. The page visually flashes when hydration begins. What might be wrong?](#q419)
- [Q420. SSR returns correct user data locally but another account gets it through a CDN. What is the first priority?](#q420)
- [Q421. Why should server rendering reach a stable state before serializing?](#q421)
- [Q422. A route is prerendered at build yet its products must be current every minute. What should change?](#q422)
- [Q423. How do hybrid deployments interact with GitHub Pages?](#q423)
- [Q424. An application reads localStorage during SSR and crashes. What is a better design?](#q424)
- [Q425. How would you verify SSR and hydration after migration?](#q425)

### 18. Testing, debugging and quality

- [Q426. What is a unit test in Angular development?](#q426)
- [Q427. How does integration testing differ from unit testing?](#q427)
- [Q428. What is end-to-end testing?](#q428)
- [Q429. What is TestBed used for?](#q429)
- [Q430. What does ComponentFixture provide?](#q430)
- [Q431. What should a component test assert first?](#q431)
- [Q432. How do you test standalone components in TestBed?](#q432)
- [Q433. What is a component harness?](#q433)
- [Q434. Why is an accessibility role locator preferable to a CSS class in UI tests?](#q434)
- [Q435. When should a test use a spy instead of a fake implementation?](#q435)
- [Q436. How can you verify an Angular service's error handling?](#q436)
- [Q437. How do HttpTestingController methods help?](#q437)
- [Q438. How do you test a reactive form without rendering it?](#q438)
- [Q439. How should RxJS timing be tested?](#q439)
- [Q440. How do you test signal computed values?](#q440)
- [Q441. How should the Angular 22 test stack be selected?](#q441)
- [Q442. Why is fixture.whenStable useful?](#q442)
- [Q443. What is a zoneless testing caveat with fakeAsync?](#q443)
- [Q444. What should code coverage percentages not be confused with?](#q444)
- [Q445. A flaky test passes after adding a two-second sleep. How do you fix it?](#q445)
- [Q446. A mocked API returns success for every request, hiding a broken URL. What should change?](#q446)
- [Q447. A component test accesses a private method to check a sorting algorithm. What would be better?](#q447)
- [Q448. How should a CI pipeline verify Angular interview code samples?](#q448)
- [Q449. A production error only occurs in an optimized build. What is your next step?](#q449)
- [Q450. How do you decide which Angular bugs require browser tests?](#q450)

### 19. Security, accessibility and internationalization

- [Q451. What is cross-site scripting?](#q451)
- [Q452. How does Angular reduce injection risk in ordinary bindings?](#q452)
- [Q453. What is DomSanitizer used for?](#q453)
- [Q454. A user pastes HTML containing an event handler into a comment. How should it be displayed?](#q454)
- [Q455. Why is an arbitrary script/resource URL especially risky?](#q455)
- [Q456. How does a Content Security Policy improve defense in depth?](#q456)
- [Q457. What are Trusted Types useful for?](#q457)
- [Q458. What is cross-site request forgery?](#q458)
- [Q459. How does Angular's XSRF support relate to backend protection?](#q459)
- [Q460. What is an HttpOnly cookie useful for?](#q460)
- [Q461. Why is frontend role checking insufficient for authorization?](#q461)
- [Q462. A route guard redirects non-admin users, but a direct API request succeeds. What is the defect?](#q462)
- [Q463. A GitHub demo contains a real payment API secret inside environment.ts. What should happen?](#q463)
- [Q464. What is semantic HTML's role in accessibility?](#q464)
- [Q465. How is a keyboard focus trap useful in modals?](#q465)
- [Q466. How can an input receive an accessible name?](#q466)
- [Q467. What is aria-live appropriate for?](#q467)
- [Q468. Why preserve visible focus indicators?](#q468)
- [Q469. What does internationalization mean for Angular templates?](#q469)
- [Q470. How can localization change layout?](#q470)
- [Q471. Why avoid building translatable sentences from word fragments?](#q471)
- [Q472. A custom button works by clicking but not pressing Enter or Space. How do you fix it?](#q472)
- [Q473. A role-sensitive navigation hides links but still flashes admin content on initial load. What improvements are necessary?](#q473)
- [Q474. How should analytics event payloads be designed?](#q474)
- [Q475. How would you verify accessibility and security beyond one automated scanner?](#q475)

### 20. Modern Angular, migration and maintainability

- [Q476. What role do NgModules still have in an Angular interview?](#q476)
- [Q477. What is the role of NgModule declarations?](#q477)
- [Q478. What is an NgModule export?](#q478)
- [Q479. What are CommonModule and BrowserModule associated with?](#q479)
- [Q480. What was the purpose of forRoot/forChild patterns?](#q480)
- [Q481. How may importProvidersFrom help migration?](#q481)
- [Q482. How can NgModule-based apps migrate to standalone?](#q482)
- [Q483. How should old structural directives be migrated to modern control-flow syntax?](#q483)
- [Q484. How can old decorator inputs migrate to signal inputs?](#q484)
- [Q485. How should an Angular 19 project be upgraded to 22?](#q485)
- [Q486. Why should Angular and TypeScript upgrades be planned together?](#q486)
- [Q487. What is a deprecated API versus a removed API?](#q487)
- [Q488. How do experimental and developer-preview APIs differ from stable APIs?](#q488)
- [Q489. What is a library public API file?](#q489)
- [Q490. Why declare Angular framework packages as library peer dependencies?](#q490)
- [Q491. What is partial compilation for published Angular libraries?](#q491)
- [Q492. What is a feature-first project structure?](#q492)
- [Q493. How can a typed service boundary avoid tight component coupling?](#q493)
- [Q494. What is micro-frontend complexity that Angular teams should consider?](#q494)
- [Q495. A shared library bundles a second Angular copy and injection misbehaves. What should you inspect?](#q495)
- [Q496. A lazy feature imports every shared UI component through one barrel. What is the risk?](#q496)
- [Q497. A migration removes ZoneJS but a unit test passes even though the browser UI is stale. Why?](#q497)
- [Q498. How should GitHub contributions to a question bank be reviewed?](#q498)
- [Q499. An interviewer asks whether Angular is always better than React. What is a balanced answer?](#q499)
- [Q500. How can a senior engineer prove a migrated Angular feature is production-ready?](#q500)

### 21. Angular 22 deep dive and version-specific interview scenarios

- [Q501. Why did Angular 22 rename ChangeDetectionStrategy.Default to Eager?](#q501)
- [Q502. After an Angular 22 upgrade, how do you evaluate a component that relies on eager checking?](#q502)
- [Q503. What does the Angular 22 Service decorator provide?](#q503)
- [Q504. When should a service be declared autoProvided false?](#q504)
- [Q505. What does injectAsync do for a rarely used feature?](#q505)
- [Q506. A PDF-export service is imported eagerly in another feature. What will happen to lazy loading it with injectAsync?](#q506)
- [Q507. What is prefetching an injectAsync dependency useful for?](#q507)
- [Q508. How does the current @switch support multiple labels sharing one output?](#q508)
- [Q509. What is the purpose of @default never in a template switch?](#q509)
- [Q510. What is a benefit of spread expressions in Angular 22 templates?](#q510)
- [Q511. When are inline arrow functions reasonable in Angular 22 templates?](#q511)
- [Q512. Why is host-directive deduplication relevant to composed design systems?](#q512)
- [Q513. What is a signal-form FieldTree?](#q513)
- [Q514. How does a signal form's source of truth differ from that of FormGroup?](#q514)
- [Q515. What benefit does signal-form submit coordination provide?](#q515)
- [Q516. What is Angular Aria in version 22 useful for?](#q516)
- [Q517. What differentiates HttpResource from creating an ordinary HttpClient GET observable?](#q517)
- [Q518. Why is resource intended primarily for reads?](#q518)
- [Q519. What is rxResource useful for?](#q519)
- [Q520. A resource's value throws while rendering its failed state. What should be changed?](#q520)
- [Q521. What error categories does a template @boundary cover?](#q521)
- [Q522. What is the purpose of router error boundaries in Angular 22.3?](#q522)
- [Q523. A custom RouteReuseStrategy discards an opaque handle. What public API should be considered?](#q523)
- [Q524. How should teams evaluate experimental platform navigation in Angular 22?](#q524)
- [Q525. Why should a legacy webpack builder migration not be conflated with a TypeScript 7 migration?](#q525)

<!-- SAME-PAGE:INDEX:END -->

## Run the examples locally

Use one of the supported Node versions above and Python 3 (for the document validator). From the repository root:

```bash
npm ci
npm test
```

This runs documentation QA, Angular TypeScript/template compilation and the deterministic Node tests. The standalone component, route and HTTP snippets compile, but this repository intentionally does not ship a full hosted Angular app or exercise real HTTP services; browser rendering and network/SSR integration tests are not claimed. The source is intended to be integrated into a compatible Angular CLI workspace when you want to try the templates interactively.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md). Report an incorrect answer with its question ID, Angular version and minimal reproduction or official source. Suggest additions only when they expand coverage, rather than repeating an existing question. No personal data, copied proprietary interview lists, secrets or commercial PDFs.

## License and attribution

The original source code is licensed under the [MIT License](LICENSE); original educational text is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) with attribution to Mohit Decodes. See [CONTENT-LICENSE.md](CONTENT-LICENSE.md). Third-party references remain subject to their own terms. Angular and related marks are not owned by this project; this is an independent educational resource.

The community repositories [React interview questions](https://github.com/sudheerj/reactjs-interview-questions) and [JavaScript interview questions](https://github.com/sudheerj/javascript-interview-questions) inspired the broad learning-library format only. The Angular questions, answers and source examples here are original work, with links to official technical documentation for further study.

Learn more: [mohitdecodes.in](https://mohitdecodes.in/) · [YouTube](https://www.youtube.com/@MohitDecodes)

<!-- SAME-PAGE:ANSWERS:START -->
## Answers on this page

Answers are expanded for direct navigation. The topic files are also available for focused study.

[↑ Back to question index](#question-index)

## Answers · 01. Angular fundamentals and CLI

### Q001

**What problem does Angular solve in a web application?**

**Level:** Beginner · [Expanded answer in chapter](questions/01-fundamentals.md#q001)

**English:** It supplies a component rendering model, dependency injection, a router, forms and HTTP integration so teams can maintain interactive interfaces without inventing those systems themselves. It runs atop browser standards; it is not a replacement for HTML or CSS.

**Hinglish:** Angular hume component, routing, DI, forms aur HTTP ke ready-made building blocks deta hai. Team ko in sabka framework khud nahi banana padta; HTML aur CSS phir bhi zaroori hain.

[↑ Back to question index](#question-index)

### Q002

**How is Angular different from AngularJS?**

**Level:** Beginner · [Expanded answer in chapter](questions/01-fundamentals.md#q002)

**English:** AngularJS is the 1.x framework built around scopes and digest cycles. Modern Angular is TypeScript-oriented, uses compiled templates, components and a different DI/rendering model; migration may require rebuilding features or using ngUpgrade temporarily.

**Hinglish:** AngularJS 1.x scopes aur digest cycle par based tha. Modern Angular TypeScript, compiled templates, components aur alag injection/rendering model use karta hai; migration mein features dobara banana pad sakte hain.

[↑ Back to question index](#question-index)

### Q003

**What are the four main parts of an Angular component?**

**Level:** Beginner · [Expanded answer in chapter](questions/01-fundamentals.md#q003)

**English:** A class holds state and behavior, a template describes its view, styles control presentation, and component metadata connects those resources to the compiler and supplies selector/import information.

**Practical example (conceptual diagram)**

```text
Component class → template → rendered view
       metadata selects it; styles scope its appearance
```

**Expected behavior:** A selector identifies the component while the template renders its state.

**Hinglish:** Component ko chaar hisson mein samjho: class data/behavior sambhalti hai, template UI banata hai, styles appearance set karti hain aur metadata Angular ko selector aur imports batata hai.

**Example samjho:** Class data, template aur metadata ka role alag hai; styles appearance define karte hain.

[↑ Back to question index](#question-index)

### Q004

**What is the responsibility of the root component?**

**Level:** Beginner · [Expanded answer in chapter](questions/01-fundamentals.md#q004)

**English:** It represents the top application view, commonly a layout and router outlet. It is instantiated at bootstrap; features should live in child components or lazy routes, not accumulate in this shell.

**Hinglish:** Root component application ka sabse upar wala view hai, jahan aam taur par layout aur router outlet hota hai. Feature logic ko children ya lazy routes mein rakho.

[↑ Back to question index](#question-index)

### Q005

**What is a standalone component?**

**Level:** Beginner · [Expanded answer in chapter](questions/01-fundamentals.md#q005)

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

[↑ Back to question index](#question-index)

### Q006

**What does bootstrapApplication actually configure?**

**Level:** Intermediate · [Expanded answer in chapter](questions/01-fundamentals.md#q006)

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

[↑ Back to question index](#question-index)

### Q007

**How do you generate a new workspace with the CLI?**

**Level:** Beginner · [Expanded answer in chapter](questions/01-fundamentals.md#q007)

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

[↑ Back to question index](#question-index)

### Q008

**What does ng generate component create?**

**Level:** Beginner · [Expanded answer in chapter](questions/01-fundamentals.md#q008)

**English:** The configured schematic creates component files and optional test/style files. It may update declarations in older module-based layouts; inspect the generated diff instead of assuming every workspace uses defaults.

**Hinglish:** ng generate component configured schematic ke mutabik source, template, style aur test files bana sakta hai. Module-based project mein declaration bhi update ho sakta hai; diff check karo.

[↑ Back to question index](#question-index)

### Q009

**What role does angular.json play?**

**Level:** Intermediate · [Expanded answer in chapter](questions/01-fundamentals.md#q009)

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

[↑ Back to question index](#question-index)

### Q010

**How do ng serve and ng build differ?**

**Level:** Intermediate · [Expanded answer in chapter](questions/01-fundamentals.md#q010)

**English:** Serve runs a development server with rebuilds and diagnostics. Build emits deployable assets using the requested optimization/output settings. A production server should deliver compiled assets rather than the dev server.

**Hinglish:** ng serve development ke liye live rebuild aur diagnostics deta hai. ng build deploy karne layak output banata hai; production mein compiled files serve karo.

[↑ Back to question index](#question-index)

### Q011

**What is ahead-of-time compilation?**

**Level:** Intermediate · [Expanded answer in chapter](questions/01-fundamentals.md#q011)

**English:** AOT translates Angular templates and metadata during build, reducing runtime compiler work and catching template errors early. Modern CLI builds use AOT by default; avoid JIT in production without a specific need.

**Practical example (conceptual diagram)**

```text
TypeScript + HTML template → Angular AOT compiler → JS instructions → browser
```

**Expected behavior:** Template compilation happens before browser execution.

**Hinglish:** AOT build ke waqt Angular templates aur decorators compile karta hai. Template ki galti jaldi pakad mein aati hai aur browser ko runtime compiler par depend nahi rehna padta.

**Example samjho:** AOT mein template compile build time par hota hai.

[↑ Back to question index](#question-index)

### Q012

**What is the difference between Angular compiler and TypeScript compiler?**

**Level:** Intermediate · [Expanded answer in chapter](questions/01-fundamentals.md#q012)

**English:** TypeScript checks and emits JavaScript for general TS source. Angular's compiler also analyzes decorators, templates and dependency metadata, generating view instructions and type-checking template expressions.

**Hinglish:** TypeScript general TS code check karke JS banata hai. Angular compiler extra kaam karta hai: template expressions, decorator metadata aur rendering instructions ko compile/check karta hai.

[↑ Back to question index](#question-index)

### Q013

**What is a library project in an Angular workspace?**

**Level:** Intermediate · [Expanded answer in chapter](questions/01-fundamentals.md#q013)

**English:** A library packages reusable exports with a public entry point and peer dependencies. It should not assume the host app's router, environment or root providers.

**Hinglish:** Workspace library reusable exports aur public entry point provide karti hai. Peer dependencies clearly define karo, host app ke router ya environment ko apna samajhkar use mat karo.

[↑ Back to question index](#question-index)

### Q014

**What is the meaning of semantic versioning in Angular?**

**Level:** Intermediate · [Expanded answer in chapter](questions/01-fundamentals.md#q014)

**English:** A major release may introduce breaking public changes, minor releases add backward-compatible functionality, and patch releases generally deliver compatible fixes. Preview/experimental APIs have weaker guarantees; read release and migration notes.

**Hinglish:** Major release breaking changes la sakti hai, minor compatible features aur patch aam taur par fixes deta hai. Preview aur experimental APIs ke rules stable API se kam sakht hote hain.

[↑ Back to question index](#question-index)

### Q015

**Which Angular versions are supported in December 2026?**

**Level:** Advanced · [Expanded answer in chapter](questions/01-fundamentals.md#q015)

**English:** The official release schedule identifies Angular 22 as active and Angular 21 as LTS. Latest stable visible on 29 Dec is 22.3.4; 22.4 next builds are prereleases. Earlier material helps with migration, not deployment of unsupported releases.

**Hinglish:** 29 December 2026 ko Angular 22.3.4 latest stable aur Angular 21 LTS hai. 22.4 next builds prerelease hain; production mein supported release choose karo.

[↑ Back to question index](#question-index)

### Q016

**Which Node.js and TypeScript versions should you choose for Angular 22?**

**Level:** Advanced · [Expanded answer in chapter](questions/01-fundamentals.md#q016)

**English:** The official matrix lists Node ^22.22.3, ^24.15.0 or ^26.0.0; TypeScript >=6.0.0 and <6.1.0; RxJS ^6.5.3 or ^7.4.0. Do not assume independent TypeScript 7 releases work with Angular 22.

**Hinglish:** Angular 22 ka supported Node range ^22.22.3, ^24.15.0 ya ^26.0.0 hai. TS 6.0.x aur compatible RxJS 6.5.3+ ya 7.4+ apni major range mein use karo; TS 7 automatic compatible nahi.

[↑ Back to question index](#question-index)

### Q017

**What is a polyfill and why does a project sometimes need one?**

**Level:** Intermediate · [Expanded answer in chapter](questions/01-fundamentals.md#q017)

**English:** A polyfill implements a missing platform capability at runtime. Angular has a supported browser baseline; third-party code or additional targeted features may require polyfills beyond that baseline. Inspect size and test requirements.

**Hinglish:** Polyfill missing browser feature ka implementation runtime par deta hai. Target browser baseline aur third-party dependencies dekhkar hi add karo, warna unnecessary bundle size badhega.

[↑ Back to question index](#question-index)

### Q018

**What does a selector such as app-course-card mean?**

**Level:** Beginner · [Expanded answer in chapter](questions/01-fundamentals.md#q018)

**English:** It is the compiler's pattern for matching a component in a template. A project-specific prefix avoids conflicts with native elements and other libraries.

**Practical example (illustrative excerpt)**

```html
<app-course-card />
```

**Expected behavior:** Angular matches the registered component selector in the template.

**Hinglish:** app-course-card selector Angular ko batata hai template ka kaunsa element component se match karega. Project-specific prefix native elements aur libraries se naming clash bachata hai.

**Example samjho:** Selector app-course-card se Angular child view banata hai.

[↑ Back to question index](#question-index)

### Q019

**What is an application provider versus a template import?**

**Level:** Intermediate · [Expanded answer in chapter](questions/01-fundamentals.md#q019)

**English:** Providers determine injector resolution of tokens; imports make declarables visible to a standalone template. Importing a component does not automatically configure application-wide router or HTTP providers.

**Hinglish:** Provider kisi token ki dependency resolve karta hai; template imports component, directive aur pipe visible banate hain. Component import karne se zaroori nahi ki app-level router configure ho.

[↑ Back to question index](#question-index)

### Q020

**A new developer installed CLI globally but sees a workspace mismatch. What should they do?**

**Level:** Scenario · [Expanded answer in chapter](questions/01-fundamentals.md#q020)

**English:** Use the repository's scripts and local CLI after `npm ci`, check `ng version` through it, and align Node with the compatibility matrix. Avoid upgrading the app just to match a global binary.

**Practical example (illustrative excerpt)**

```bash
npx ng version
npm ci
```

**Expected behavior:** The local workspace CLI and locked dependency versions are used.

**Hinglish:** Global CLI version ke peeche project upgrade mat karo. npm ci ke baad local scripts aur local ng version check karo; Node compatibility matrix bhi match honi chahiye.

**Example samjho:** Global CLI ke bajay local version aur lockfile check karo.

[↑ Back to question index](#question-index)

### Q021

**A page displays old assets after release. Where would you investigate?**

**Level:** Scenario · [Expanded answer in chapter](questions/01-fundamentals.md#q021)

**English:** Check loaded hashed chunk URLs, network cache headers, service worker state and CDN invalidation. Publish assets before switching HTML; HTML should revalidate while hashed immutable assets can be cached longer.

**Hinglish:** Purana page dikh raha ho to hashed JS files, cache headers, service worker aur CDN check karo. Pehle assets publish karo; HTML revalidate aur versioned assets long-cache ho sakte hain.

[↑ Back to question index](#question-index)

### Q022

**What changes after a major release no longer receives LTS?**

**Level:** Advanced · [Expanded answer in chapter](questions/01-fundamentals.md#q022)

**English:** Security and critical fixes are no longer guaranteed, increasing risk. Plan sequential supported migrations, review dependencies and run regression suites. Historical docs explain old code but should not guide new platform choices.

**Hinglish:** LTS khatam hone ke baad security aur critical fixes ka bharosa nahi reh jata. Ek-ek supported major upgrade aur regression testing se migration plan karo.

[↑ Back to question index](#question-index)

### Q023

**How should environment-dependent values enter an Angular app?**

**Level:** Intermediate · [Expanded answer in chapter](questions/01-fundamentals.md#q023)

**English:** Use typed configuration supplied through build-time replacements or a safe runtime config request. Frontend files are public to browsers, so privileged API keys and database credentials belong on a server.

**Hinglish:** Frontend configuration build replacement ya safe runtime config se aa sakti hai. Browser ki files public hain, isliye database password aur privileged secret server par hi rakho.

[↑ Back to question index](#question-index)

### Q024

**Why avoid relying on private Angular APIs prefixed by internal markers?**

**Level:** Advanced · [Expanded answer in chapter](questions/01-fundamentals.md#q024)

**English:** They are implementation details without normal public compatibility guarantees. Build against the public API; compiler/runtime internals may change in releases even when they appear to work now.

**Hinglish:** Internal/private Angular APIs stable public contract nahi hain. Aaj code chalne ka matlab nahi ki agle patch mein internal behavior waise hi rahega.

[↑ Back to question index](#question-index)

### Q025

**How would you compare two architectural choices in an Angular interview?**

**Level:** Scenario · [Expanded answer in chapter](questions/01-fundamentals.md#q025)

**English:** State the user requirement first, explain the mechanisms, compare cost and failure modes, and show measured behavior. Avoid claiming one style is universally superior without project, team and deployment constraints.

**Hinglish:** Interview mein requirement se shuru karo, dono options ka mechanism aur trade-off samjhao, phir measurable evidence do. Har project mein ek architecture best nahi hota.

[↑ Back to question index](#question-index)

## Answers · 02. TypeScript for Angular

### Q026

**What does TypeScript add to JavaScript in an Angular project?**

**Level:** Beginner · [Expanded answer in chapter](questions/02-typescript.md#q026)

**English:** It checks types before execution and supplies editor information. It does not validate network responses at runtime; use runtime checks when crossing external boundaries.

**Hinglish:** TypeScript code chalne se pehle type errors pakadta aur autocomplete deta hai. API se aaya JSON runtime par validate karna alag kaam hai.

[↑ Back to question index](#question-index)

### Q027

**Why enable strictNullChecks?**

**Level:** Beginner · [Expanded answer in chapter](questions/02-typescript.md#q027)

**English:** It requires code to handle the possibility of null and undefined, preventing accidental dereferences. In Angular templates, optional chaining or conditional branches can narrow unavailable data before display.

**Practical example (illustrative excerpt)**

```typescript
function label(name: string | null) {
  return name ?? 'Guest';
}
```

**Expected behavior:** label(null) returns Guest rather than accessing null.

**Hinglish:** strictNullChecks compiler ko null aur undefined ignore nahi karne deta. Template mein guarded branch ya optional chaining se missing data safely handle karo.

**Example samjho:** Null case handle karne se runtime crash nahi hota.

[↑ Back to question index](#question-index)

### Q028

**How does an interface compare with a type alias?**

**Level:** Beginner · [Expanded answer in chapter](questions/02-typescript.md#q028)

**English:** Interfaces describe object contracts and can merge declarations, while type aliases can express unions, tuples and conditional types. Both disappear at runtime, unlike classes and runtime values.

**Practical example (illustrative excerpt)**

```typescript
interface Course {
  title: string;
}
type Status = 'draft' | 'published';
```

**Expected behavior:** An interface models object shape; a type alias can model a union.

**Hinglish:** Interface object contract batata hai aur declaration merging kar sakta hai. Type alias unions, tuples aur conditional types bhi express karta hai; dono runtime se erase hote hain.

**Example samjho:** Object shape interface se, possible status values union se define karo.

[↑ Back to question index](#question-index)

### Q029

**Why cannot an interface be injected directly?**

**Level:** Intermediate · [Expanded answer in chapter](questions/02-typescript.md#q029)

**English:** Interfaces are erased from JavaScript output, so an injector has no runtime token for them. Use an InjectionToken typed with that interface and configure a provider value or factory.

**Practical example (illustrative excerpt)**

```typescript
import { inject, InjectionToken } from '@angular/core';
export interface Config {
  apiOrigin: string;
}
export const CONFIG = new InjectionToken<Config>('CONFIG');
export const providers = [
  { provide: CONFIG, useValue: { apiOrigin: 'https://api.example.invalid' } },
];
// Within an injection context:
const origin = inject(CONFIG).apiOrigin;
```

**Expected behavior:** origin is the configured URL even though Config disappears at runtime.

**Hinglish:** DI ko real runtime token chahiye, lekin interface compiled JS mein nahi hota. Interface se typed InjectionToken banao aur uska value ya factory provider register karo.

**Example samjho:** Interface erased hai, token runtime identity deta hai.

[↑ Back to question index](#question-index)

### Q030

**What is the purpose of generics in a component or service?**

**Level:** Beginner · [Expanded answer in chapter](questions/02-typescript.md#q030)

**English:** They keep relationships between input and output types while enabling reuse. A generic data service can return a typed observable rather than casting every response to any.

**Practical example (illustrative excerpt)**

```typescript
type Page<T> = { items: T[]; total: number };
const page: Page<string> = { items: ['Angular'], total: 1 };
```

**Expected behavior:** Page retains the item's concrete type rather than any.

**Hinglish:** Generics input-output types ka relation preserve karte hain. Generic service typed Observable de sakti hai bina har response ko any cast kiye.

**Example samjho:** Generic Page mein item ka type preserve hota hai.

[↑ Back to question index](#question-index)

### Q031

**What is a discriminated union and where is it useful?**

**Level:** Intermediate · [Expanded answer in chapter](questions/02-typescript.md#q031)

**English:** It combines variants with a shared literal property, enabling safe narrowing. Represent loading, success and failure as tagged states so the view cannot confuse missing data with a real empty value.

**Practical example (illustrative excerpt)**

```typescript
type RequestState =
  | { kind: 'loading' }
  | { kind: 'success'; items: string[] }
  | { kind: 'error'; message: string };

function label(s: RequestState) {
  if (s.kind === 'success') return s.items.join(', ');
  if (s.kind === 'error') return s.message;
  return 'Loading...';
}
```

**Expected behavior:** Each branch narrows its fields; label({kind:'success',items:['Angular']}) returns Angular.

**Hinglish:** Discriminated union mein har variant ka common literal tag hota hai. Loading, success aur failure ko alag states rakhoge to impossible UI combinations kam honge.

**Example samjho:** Success state mein compiler items ko valid samajhta hai.

[↑ Back to question index](#question-index)

### Q032

**How does type narrowing work with an Angular HTTP response?**

**Level:** Intermediate · [Expanded answer in chapter](questions/02-typescript.md#q032)

**English:** Use a predicate or schema parser at the API boundary to validate unknown data, then expose a properly narrowed domain object. HttpClient generic parameters describe expected data but do not change incoming JSON.

**Practical example (illustrative excerpt)**

```typescript
function isName(x: unknown): x is string {
  return typeof x === 'string';
}
```

**Expected behavior:** A response field can be narrowed after a runtime check.

**Hinglish:** HTTP generic expected shape batata hai, guarantee nahi deta. Pehle unknown response ko predicate/schema se verify karo, phir domain type ke saath use karo.

**Example samjho:** API se aaya unknown data check hone ke baad string maana ja sakta hai.

[↑ Back to question index](#question-index)

### Q033

**What is the difference between any and unknown?**

**Level:** Beginner · [Expanded answer in chapter](questions/02-typescript.md#q033)

**English:** any suppresses type checking; unknown permits storage but requires narrowing before unsafe operations. Use unknown for untrusted responses, errors and external values before validating their shape.

**Practical example (illustrative excerpt)**

```typescript
function format(x: unknown) {
  return typeof x === 'number' ? x.toFixed(2) : 'Invalid';
}
```

**Expected behavior:** format(4) returns 4.00; unsupported values are handled.

**Hinglish:** any type checking bypass karta hai, unknown ke saath operation karne se pehle narrowing karni padti hai. External input aur error ke liye unknown safer starting point hai.

**Example samjho:** Unknown ko directly method call nahi kar sakte; type guard lagao.

[↑ Back to question index](#question-index)

### Q034

**How do readonly properties help with OnPush views?**

**Level:** Intermediate · [Expanded answer in chapter](questions/02-typescript.md#q034)

**English:** Readonly prevents type-checked reassignment of a property, encouraging immutable updates. It does not deep-freeze objects at runtime; when producing a changed list, send a new reference.

**Hinglish:** readonly property ko TS mein reassign karna rokta hai, par nested object freeze nahi karta. OnPush ke liye badla hua object/list nayi reference se bhejo.

[↑ Back to question index](#question-index)

### Q035

**Why avoid using non-null assertions everywhere?**

**Level:** Intermediate · [Expanded answer in chapter](questions/02-typescript.md#q035)

**English:** The postfix exclamation tells the compiler to assume a nullable value exists without checking it. It can hide lifecycle assumptions or invalid data; prefer guarded access, required inputs or well-defined initialization.

**Hinglish:** Non-null assertion compiler ko chup kara deta hai, runtime value check nahi karta. Missing input ya lifecycle timing ko guard, required input ya proper initialization se fix karo.

[↑ Back to question index](#question-index)

### Q036

**What does satisfies accomplish for typed constants?**

**Level:** Intermediate · [Expanded answer in chapter](questions/02-typescript.md#q036)

**English:** It verifies a literal against a target shape while retaining narrower inferred types where possible. It is useful for configuration maps and route data to catch misspelled keys without broad assertions.

**Practical example (illustrative excerpt)**

```typescript
type Status = 'pending' | 'done';
const labels = {
  pending: 'Waiting',
  done: 'Ready',
} satisfies Record<Status, string>;
```

**Expected behavior:** Removing done produces a type error; this catches an incomplete mapping.

**Hinglish:** satisfies kisi literal ko expected shape ke against check karta hai, par useful inferred specific types rakhta hai. Route configuration mein spelling errors pakadne mein madad milti hai.

**Example samjho:** Missing key compile time par pakdi jaati hai.

[↑ Back to question index](#question-index)

### Q037

**How do utility types Partial and Required differ?**

**Level:** Intermediate · [Expanded answer in chapter](questions/02-typescript.md#q037)

**English:** Partial makes all top-level properties optional; Required removes their optional markers. Neither performs runtime validation nor applies recursively to nested objects by default.

**Practical example (illustrative excerpt)**

```typescript
type Profile = { name: string; city?: string };
type Edit = Partial<Profile>;
type Complete = Required<Profile>;
```

**Expected behavior:** Edit allows both fields to be absent; Complete requires city too.

**Hinglish:** Partial top-level properties optional karta hai, Required optional markers hatata hai. Nested object par automatic recursive rule nahi lagta aur runtime validation bhi nahi hoti.

**Example samjho:** Partial optional banata hai, Required required.

[↑ Back to question index](#question-index)

### Q038

**When is Pick preferable to passing a full domain model?**

**Level:** Intermediate · [Expanded answer in chapter](questions/02-typescript.md#q038)

**English:** Pick creates a subset of properties at the type level, documenting the minimum data a view needs. This reduces coupling and accidental access, although it does not remove actual extra runtime properties by itself.

**Practical example (illustrative excerpt)**

```typescript
type Account = { name: string; id: number; secret: string };
type PublicCard = Pick<Account, 'name' | 'id'>;
```

**Expected behavior:** The public view contract only contains the chosen fields; type alone does not redact runtime data.

**Hinglish:** Pick domain type se required fields ka contract banata hai. View ko poore model se couple karne ki zaroorat nahi; actual JS object ke extra fields khud nahi hatte.

**Example samjho:** Pick se narrow contract milta hai, runtime secret remove alag se karo.

[↑ Back to question index](#question-index)

### Q039

**How does an index signature compare with Record?**

**Level:** Intermediate · [Expanded answer in chapter](questions/02-typescript.md#q039)

**English:** An index signature describes values for general keys of a given type. Record creates a mapped shape over a specified key set, useful for exhaustive status-to-label mappings.

**Practical example (illustrative excerpt)**

```typescript
const scores: Record<'math' | 'english', number> = { math: 90, english: 88 };
```

**Expected behavior:** Both keys must be present with numeric values.

**Hinglish:** Index signature general key type ke values describe karti hai. Record fixed key union ko mapped type bana sakta hai, jaise har status ka display label.

**Example samjho:** Record known keys par values ka type enforce karta hai.

[↑ Back to question index](#question-index)

### Q040

**What does keyof produce?**

**Level:** Intermediate · [Expanded answer in chapter](questions/02-typescript.md#q040)

**English:** It produces a union of allowed property keys for a type. A helper using a key constrained by keyof can access typed fields without arbitrary string assumptions.

**Practical example (illustrative excerpt)**

```typescript
type Book = { title: string; pages: number };
type BookKey = keyof Book; // 'title' | 'pages'
```

**Expected behavior:** Only the two declared keys belong to BookKey.

**Hinglish:** keyof type ke possible property keys ka union deta hai. Generic helper ko K extends keyof T se constrain karke valid key access kar sakte ho.

**Example samjho:** keyof properties ke names ka union deta hai.

[↑ Back to question index](#question-index)

### Q041

**What is a conditional type?**

**Level:** Advanced · [Expanded answer in chapter](questions/02-typescript.md#q041)

**English:** A type-level branch selects one result depending on whether a type extends another. It is useful for helper signatures but can make code harder to read; introduce it only when it clarifies the relationship.

**Practical example (illustrative excerpt)**

```typescript
type Item<T> = T extends (infer U)[] ? U : T;
type Example = Item<number[]>; // number
```

**Expected behavior:** The conditional type extracts an array element type.

**Hinglish:** Conditional type extends ke result par type-level branch choose karta hai. Powerful hai, par simple contract ko unnecessary complex mat banao.

**Example samjho:** Conditional type array ho to item type nikalta hai.

[↑ Back to question index](#question-index)

### Q042

**How does mapped type inference help reactive forms?**

**Level:** Advanced · [Expanded answer in chapter](questions/02-typescript.md#q042)

**English:** Mapped types can model a domain object's fields as corresponding FormControl types. Account for optional fields and nullability explicitly instead of relying on casts that conceal disabled or missing controls.

**Hinglish:** Mapped types se domain fields ko typed FormControl structure mein map kar sakte ho. Optional, nullable aur disabled field semantics ko casts se chhupana nahi chahiye.

[↑ Back to question index](#question-index)

### Q043

**What is function overload resolution?**

**Level:** Intermediate · [Expanded answer in chapter](questions/02-typescript.md#q043)

**English:** Multiple signatures describe supported call patterns, while the implementation handles them. Callers see the declared overload signatures, not an arbitrarily permissive implementation signature.

**Hinglish:** Overload signatures caller ko allowed call patterns batati hain. Implementation signature sabko handle karti hai, lekin caller ke liye arbitrary extra pattern automatically valid nahi hota.

[↑ Back to question index](#question-index)

### Q044

**Why might a union be better than an enum?**

**Level:** Intermediate · [Expanded answer in chapter](questions/02-typescript.md#q044)

**English:** A string literal union requires no emitted object and works naturally with serialized data. An enum creates runtime values in common cases; prefer whichever expresses the model and interoperability clearly.

**Hinglish:** String union runtime object emit nahi karti aur JSON se naturally match hoti hai. Enum runtime values de sakta hai; interoperability aur readability ke hisaab se choose karo.

[↑ Back to question index](#question-index)

### Q045

**What is variance relevant to typed callback inputs?**

**Level:** Advanced · [Expanded answer in chapter](questions/02-typescript.md#q045)

**English:** A consumer expecting a callback for all domain records cannot safely accept one limited to a subtype. Strict function checking helps expose such incompatibilities; avoid casting callback types to silence it.

**Hinglish:** Jo callback sab records accept karni chahiye use sirf ek subtype handle karne wali callback se replace nahi kar sakte. Strict checking aisi mismatch pakadti hai.

[↑ Back to question index](#question-index)

### Q046

**An API returns 42 in a field declared as string. Why does TypeScript not reject the response?**

**Level:** Scenario · [Expanded answer in chapter](questions/02-typescript.md#q046)

**English:** TS types are erased and the generic HTTP type is an assertion about server data. Validate it at the boundary, report invalid responses and avoid rendering assumptions on unchecked payloads.

**Practical example (illustrative excerpt)**

```typescript
const raw: unknown = 42;
if (typeof raw !== 'string') throw new TypeError('Expected text');
```

**Expected behavior:** An incorrect network field is rejected at runtime.

**Hinglish:** Server ne number bheja ho aur TS type string likha ho to browser JSON ko reject nahi karega. Type erasure ke kaaran runtime shape validation explicitly karni hogi.

**Example samjho:** Generic HTTP type validation nahi karta; runtime check lagana padega.

[↑ Back to question index](#question-index)

### Q047

**A template reports an optional item cannot be read. What is the right fix?**

**Level:** Scenario · [Expanded answer in chapter](questions/02-typescript.md#q047)

**English:** Model the possible absence explicitly and guard the view with an appropriate conditional branch. Inside the branch the compiler can narrow the value; forcing a non-null assertion may hide a real rendering race.

**Practical example (illustrative excerpt)**

```html
@if (course; as c) {
  <h2>{{ c.title }}</h2>
}
```

**Expected behavior:** The guarded branch only renders when course is truthy.

**Hinglish:** Optional item ka template error missing state ki sachchi possibility dikha sakta hai. @if se existence check karo; bina check non-null assertion mat lagao.

**Example samjho:** @if ke andar optional course ka valid value available hai.

[↑ Back to question index](#question-index)

### Q048

**What does strictTemplates add to TypeScript checks?**

**Level:** Advanced · [Expanded answer in chapter](questions/02-typescript.md#q048)

**English:** Angular generates template checking code so binding targets, input types and inferred template context can be checked. This catches invalid properties and incompatible values that TypeScript alone cannot see in HTML.

**Hinglish:** strictTemplates Angular HTML bindings ko bhi type-check karta hai: property names, input values aur template context. Sirf TypeScript compiler JS code se ye sab errors nahi pakadta.

[↑ Back to question index](#question-index)

### Q049

**How should class member visibility be chosen?**

**Level:** Intermediate · [Expanded answer in chapter](questions/02-typescript.md#q049)

**English:** Expose view-facing members in a way compatible with template checking; keep implementation state private and public contracts minimal. Use protected template-only members if project conventions support them.

**Hinglish:** Template ko jo members chahiye unhe compatible visibility do. Internal implementation private rakho, aur template-only member ko protected rakhna suitable ho sakta hai.

[↑ Back to question index](#question-index)

### Q050

**You have a domain timestamp returned as a string. Should a type annotation Date be enough?**

**Level:** Scenario · [Expanded answer in chapter](questions/02-typescript.md#q050)

**English:** No. JSON does not create Date instances. Parse and validate the timestamp using an explicit timezone policy, handle invalid values and expose a Date or normalized representation only after conversion.

**Practical example (illustrative excerpt)**

```typescript
const date = new Date('2027-01-15T10:00:00Z');
if (Number.isNaN(date.valueOf())) throw new Error('Invalid date');
```

**Expected behavior:** Explicit parsing produces a Date object and rejects invalid input.

**Hinglish:** JSON date string ko Date object mein convert nahi karta. Timezone clear rakho, string parse aur validate karo, phir valid Date ya standardized format use karo.

**Example samjho:** String type annotate karne se Date nahi banta; parse aur validate karo.

[↑ Back to question index](#question-index)

## Answers · 03. Components, lifecycle and composition

### Q051

**How does a parent provide values to a child component?**

**Level:** Beginner · [Expanded answer in chapter](questions/03-components.md#q051)

**English:** Bind its input property in the parent template. The child declares an input contract; it should treat incoming objects as owned by the parent unless the API explicitly describes mutable shared state.

**Practical example (exercise excerpt)**

```html
<app-card [title]="course.title" (picked)="selected.set($event)" />
```

**Expected behavior:** The parent supplies the title and reacts to the child's typed event. See [compiled component](examples/components.ts).

**Hinglish:** Parent template mein child input bind karta hai. Child ko value read karni chahiye; shared mutable contract na ho to parent ke object ko directly badalna galat hai.

**Example samjho:** Parent data bhejta hai aur picked event par selection set karta hai.

[↑ Back to question index](#question-index)

### Q052

**How does a child announce an event?**

**Level:** Beginner · [Expanded answer in chapter](questions/03-components.md#q052)

**English:** Declare an output, emit a meaningful value and let the parent choose how to react. Output events are component API contracts, not native DOM events that bubble automatically.

**Practical example (illustrative excerpt)**

```typescript
// Child class member
selected = output<number>();
pick(id: number) {
  this.selected.emit(id);
}
```

**Expected behavior:** The parent can handle (selected) with the emitted ID.

**Hinglish:** Child output declare karke event emit karta hai, parent uska handler decide karta hai. Angular output automatically native DOM event ki tarah bubble nahi karta.

**Example samjho:** Child output se ID bhejta hai; parent handler decide karta hai.

[↑ Back to question index](#question-index)

### Q053

**What is a signal-based input?**

**Level:** Intermediate · [Expanded answer in chapter](questions/03-components.md#q053)

**English:** The input function defines a read-only signal whose value Angular updates from a bound consumer. Read it with parentheses, and use a computed signal to transform or combine it.

**Practical example (illustrative excerpt)**

```typescript
import { Component, computed, input } from '@angular/core';

@Component({ selector: 'app-label', template: '{{ upper() }}' })
export class Label {
  title = input.required<string>();
  upper = computed(() => this.title().toUpperCase());
}
```

**Expected behavior:** A bound title of Angular renders ANGULAR; a required input has to be supplied by its consumer. [Strict-template compiled companion](examples/bilingual-snippets.ts).

**Hinglish:** input() read-only signal input banata hai jise Angular parent binding se update karta hai. Value ko inputName() se padho aur combined value computed mein nikalo.

**Example samjho:** Parent ka title badle to computed display update hota hai.

[↑ Back to question index](#question-index)

### Q054

**How does input.required differ from an optional input?**

**Level:** Intermediate · [Expanded answer in chapter](questions/03-components.md#q054)

**English:** It requires a consumer to supply a binding, enabling template diagnostics and a nonoptional inferred signal type. Do not read it prematurely during class construction before Angular has set the value.

**Practical example (illustrative excerpt)**

```typescript
// Component members
name = input.required<string>();
city = input('Delhi');
```

**Expected behavior:** Name must be bound; city has a default.

**Hinglish:** input.required binding mandatory karta hai aur nonoptional inferred signal deta hai. Initial constructor mein input padhne se pehle Angular ne value set ki hai ya nahi, dhyaan rakho.

**Example samjho:** name binding mandatory hai, city optional default Delhi.

[↑ Back to question index](#question-index)

### Q055

**What are input transforms?**

**Level:** Intermediate · [Expanded answer in chapter](questions/03-components.md#q055)

**English:** A transform normalizes incoming values when Angular writes the input. Keep it pure and statically analyzable, for instance coercing a boolean or parsing an accepted value shape.

**Practical example (illustrative excerpt)**

```typescript
// Component member; import booleanAttribute from @angular/core
active = input(false, { transform: booleanAttribute });
```

**Expected behavior:** An empty active attribute becomes true; the string false becomes false.

**Hinglish:** Input transform binding se aayi value normalize karta hai, jaise boolean coercion. Transform pure aur statically analyzable ho; usmein side effect mat rakho.

**Example samjho:** Transform input ko boolean mein normalize karta hai.

[↑ Back to question index](#question-index)

### Q056

**How does output() compare with EventEmitter?**

**Level:** Intermediate · [Expanded answer in chapter](questions/03-components.md#q056)

**English:** output() declares a typed component output reference, while traditional decorator-based EventEmitter still exists for older code. Do not use EventEmitter as an application-wide event bus; use an explicit RxJS or state API.

**Hinglish:** output() typed output reference deta hai, traditional @Output EventEmitter legacy code mein milta hai. App-wide event bus ke liye service ya RxJS API use karo.

[↑ Back to question index](#question-index)

### Q057

**What does model() provide?**

**Level:** Intermediate · [Expanded answer in chapter](questions/03-components.md#q057)

**English:** A model input exposes writable signal state and a matching change output for two-way binding. It works well for truly controlled values; a child should not silently mutate unrelated parent state.

**Practical example (exercise excerpt)**

```typescript
import { Component, model } from '@angular/core';

@Component({
  selector: 'app-stepper',
  template: '<button (click)="count.update(n => n + 1)">+</button> {{count()}}',
})
export class Stepper {
  count = model(0);
}
// Parent template: <app-stepper [(count)]="quantity" />
```

**Expected behavior:** Clicking + changes the child's model and the parent's matching bound signal/property. See [compiled rating example](examples/components.ts). [Strict-template compiled companion](examples/bilingual-snippets.ts).

**Hinglish:** model() writable signal input aur matching change output together deta hai. Two-way controlled component mein suitable hai, unrelated parent state modify karne ke liye nahi.

**Example samjho:** Dono taraf count sync hota hai.

[↑ Back to question index](#question-index)

### Q058

**When is the constructor invoked compared to ngOnInit?**

**Level:** Intermediate · [Expanded answer in chapter](questions/03-components.md#q058)

**English:** The constructor initializes the instance and injected dependencies; ngOnInit runs once when initial inputs have been set. Avoid accessing input-dependent values in constructor initializers.

**Hinglish:** Constructor instance aur DI setup ke liye hai. ngOnInit initial inputs set hone ke baad ek baar run hota hai; input-dependent logic constructor mein prematurely mat chalao.

[↑ Back to question index](#question-index)

### Q059

**What information can ngOnChanges expose?**

**Level:** Intermediate · [Expanded answer in chapter](questions/03-components.md#q059)

**English:** It receives SimpleChanges for changed inputs with previous/current values and firstChange information. It does not automatically observe mutation inside an object when its bound reference stays the same.

**Practical example (illustrative excerpt)**

```typescript
ngOnChanges(changes: SimpleChanges) {
  if (changes['title']) console.log(changes['title'].previousValue);
}
```

**Expected behavior:** A changed title records its earlier value in the lifecycle hook.

**Hinglish:** ngOnChanges changed input ka previous/current value aur firstChange deta hai. Same reference ke nested object ko mutate karne par automatic deep comparison nahi hota.

**Example samjho:** ngOnChanges mein previous aur current value milti hai.

[↑ Back to question index](#question-index)

### Q060

**When would ngDoCheck be appropriate?**

**Level:** Intermediate · [Expanded answer in chapter](questions/03-components.md#q060)

**English:** It allows custom checks during change detection when needed by legacy integration. Because it can run often, prefer clear signal or immutable input updates rather than embedding expensive comparison logic in it.

**Hinglish:** ngDoCheck custom checking integration ke liye use ho sakta hai. Frequently run hota hai, isliye heavy comparisons ki jagah supported signals ya immutable inputs prefer karo.

[↑ Back to question index](#question-index)

### Q061

**What is a view query?**

**Level:** Intermediate · [Expanded answer in chapter](questions/03-components.md#q061)

**English:** It finds elements, directives or components declared in the component's own template. Modern signal queries update when matching views change; decorator queries have lifecycle timing that must be respected.

**Practical example (illustrative excerpt)**

```typescript
// Query member in a component with #search template reference
search = viewChild<ElementRef<HTMLInputElement>>('search');
```

**Expected behavior:** The query is undefined until the matching view element is available.

**Hinglish:** View query apne component template ke element, directive ya child ko locate karti hai. Signal queries matching view badalne par update hoti hain; decorator query ki timing samjho.

**Example samjho:** View query apne template ke element ko find karti hai.

[↑ Back to question index](#question-index)

### Q062

**How does a content query differ from a view query?**

**Level:** Intermediate · [Expanded answer in chapter](questions/03-components.md#q062)

**English:** A content query searches projected content supplied by a consumer, whereas a view query searches within the declaring component's view. Encapsulation prevents arbitrary searching across nested component views.

**Practical example (illustrative excerpt)**

```typescript
// Child component content query
heading = contentChild(HeadingComponent);
```

**Expected behavior:** The query finds projected heading content, not a heading inside the child's own view.

**Hinglish:** Content query consumer se projected content mein search karti hai. View query component ke apne template mein search karti hai; nested component boundaries arbitrarily cross nahi hoti.

**Example samjho:** Projected content ka query contentChild se hota hai.

[↑ Back to question index](#question-index)

### Q063

**What is ngAfterViewInit used for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/03-components.md#q063)

**English:** It is called once after the component's view initializes. Use it to coordinate with initialized view children, but avoid writes that change already-checked template values in that same detection pass.

**Hinglish:** ngAfterViewInit apna view initialize hone ke baad ek baar run hota hai. View child integration kar sakte ho, par same pass mein already-checked binding ko badalne se error aa sakta hai.

[↑ Back to question index](#question-index)

### Q064

**What is ngAfterContentInit used for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/03-components.md#q064)

**English:** It runs once after projected content initialization; content queries are available by this stage. Use it for content-dependent integration rather than generic data fetching.

**Hinglish:** ngAfterContentInit projected content initialize hone par ek baar run hota hai. Content query dependent behavior ke liye useful hai, general API fetch ke liye default hook nahi.

[↑ Back to question index](#question-index)

### Q065

**What does ngOnDestroy handle?**

**Level:** Intermediate · [Expanded answer in chapter](questions/03-components.md#q065)

**English:** It runs as Angular destroys the instance. Release non-Angular resources, timers and manual subscriptions; DestroyRef offers scope-bound cleanup registration closer to setup code.

**Practical example (illustrative excerpt)**

```typescript
import { DestroyRef, inject } from '@angular/core';

// Inside an Angular-created component:
const destroyRef = inject(DestroyRef);
const controller = new AbortController();
destroyRef.onDestroy(() => controller.abort());
```

**Expected behavior:** Destruction aborts work that observes controller.signal.

**Hinglish:** ngOnDestroy par component-owned timer, listener aur manual subscription release karo. DestroyRef setup ke paas hi teardown register karne ka option deta hai.

**Example samjho:** Scope khatam hone par owned resource cancel hota hai.

[↑ Back to question index](#question-index)

### Q066

**What do afterNextRender and afterEveryRender allow?**

**Level:** Advanced · [Expanded answer in chapter](questions/03-components.md#q066)

**English:** They schedule browser-side callbacks after Angular's rendering work. They do not execute during server rendering or prerendering, and rendering completion alone does not prove a particular deferred component has hydrated. Use the read/write phases for layout, and consider afterRenderEffect for reactive DOM integrations.

**Hinglish:** afterNextRender/afterEveryRender browser ke rendering ke baad callbacks dete hain; SSR mein nahi chalte. Hydration complete maan lena galat hoga; DOM reads/writes aur reactive integration carefully plan karo.

[↑ Back to question index](#question-index)

### Q067

**How should DOM-dependent libraries be integrated with a component?**

**Level:** Advanced · [Expanded answer in chapter](questions/03-components.md#q067)

**English:** Initialize on browser render when the target exists, update via explicit inputs, and dispose in DestroyRef. Keep the dependency out of server evaluation paths and ensure repeated mount/unmount does not duplicate listeners.

**Hinglish:** DOM widget ko browser mein target ready hone par initialize karo. Inputs se update aur DestroyRef se teardown karo; browser-only import server par evaluate nahi hona chahiye.

[↑ Back to question index](#question-index)

### Q068

**What is multi-slot content projection?**

**Level:** Beginner · [Expanded answer in chapter](questions/03-components.md#q068)

**English:** ng-content selectors assign supplied nodes to specific projection slots, such as header and body. Angular processes projection at compile time; it is not the same as dynamically inserting an arbitrary template.

**Practical example (illustrative excerpt)**

```html
<header><ng-content select="[card-title]" /></header>
<main><ng-content /></main>
```

**Expected behavior:** Nodes marked card-title enter the header; the rest enter the default slot.

**Hinglish:** ng-content ke selectors projected header/body jaise alag slots mein nodes baant sakte hain. Projection compile-time mechanism hai, arbitrary runtime template insertion nahi.

**Example samjho:** Selected content header mein, baki default slot mein jata hai.

[↑ Back to question index](#question-index)

### Q069

**How can a component offer a custom rendering slot?**

**Level:** Intermediate · [Expanded answer in chapter](questions/03-components.md#q069)

**English:** Accept or query a TemplateRef and render it through NgTemplateOutlet with a documented context. This lets consumers provide a view while the wrapper owns list layout and behavior.

**Practical example (illustrative excerpt)**

```html
<ng-container
  [ngTemplateOutlet]="rowTemplate"
  [ngTemplateOutletContext]="{ $implicit: item }"
/>
```

**Expected behavior:** The consumer's TemplateRef renders with item as its implicit context.

**Hinglish:** TemplateRef accept ya query karo, phir NgTemplateOutlet se typed/documented context do. Wrapper layout manage karega aur consumer custom row/slot markup dega.

**Example samjho:** Custom row template item context ke saath render hota hai.

[↑ Back to question index](#question-index)

### Q070

**When would dynamic component creation be useful?**

**Level:** Intermediate · [Expanded answer in chapter](questions/03-components.md#q070)

**English:** A dashboard may need a different component for each approved widget type. Use the public dynamic creation API with an injector and explicit input updates; avoid dynamically evaluating arbitrary component code.

**Practical example (illustrative excerpt)**

```typescript
// Inside a component; outlet is a ViewContainerRef
const ref = this.outlet.createComponent(NoticeComponent);
ref.setInput('message', 'Saved');
```

**Expected behavior:** Angular creates a dynamic component and sets its declared input.

**Hinglish:** Dashboard mein approved widget type ke hisaab se dynamic component create karna useful hai. Public creation API, injector aur explicit input use karo; arbitrary supplied code run mat karo.

**Example samjho:** Container mein component create karke input set karte hain.

[↑ Back to question index](#question-index)

### Q071

**How does style encapsulation affect a component?**

**Level:** Intermediate · [Expanded answer in chapter](questions/03-components.md#q071)

**English:** Emulated encapsulation scopes selectors using generated markers. Shadow DOM uses browser boundaries when selected; none makes styles global. Global styles, inherited properties and specificity still matter.

**Hinglish:** Emulated encapsulation generated markers se style scope karta hai. Shadow DOM browser boundary use karta hai, None global styles deta hai; inheritance aur specificity phir bhi matter karte hain.

[↑ Back to question index](#question-index)

### Q072

**A component mutates an input array and the parent unexpectedly changes. How would you fix it?**

**Level:** Scenario · [Expanded answer in chapter](questions/03-components.md#q072)

**English:** Expose an immutable input contract and compute a new array on user action, then emit the requested change. Parent state remains the authority; test that original items are not mutated.

**Hinglish:** Child parent input array mutate kar raha hai to immutable contract rakho. Nayi array calculate karke change emit karo aur test karo ki original unchanged hai.

[↑ Back to question index](#question-index)

### Q073

**A dialog remains subscribed after being closed. What is the likely issue?**

**Level:** Scenario · [Expanded answer in chapter](questions/03-components.md#q073)

**English:** A manual subscription outlives the component. Bind it to DestroyRef through takeUntilDestroyed or use the async pipe where appropriate; also tear down event listeners and timers owned by the dialog.

**Hinglish:** Dialog close ke baad subscription active hai to ownership/lifecycle check karo. takeUntilDestroyed ya AsyncPipe use karo; independent event listeners aur timers bhi release karo.

[↑ Back to question index](#question-index)

### Q074

**A child output never reaches the parent. What would you check?**

**Level:** Scenario · [Expanded answer in chapter](questions/03-components.md#q074)

**English:** Verify the exact output name and parent event binding, ensure emit occurs, and inspect whether the child is a different rendered instance. Angular outputs do not bubble through arbitrary DOM ancestors.

**Hinglish:** Output event nahi mil raha ho to exact binding name, emit call aur actual rendered instance check karo. DOM ancestors tak automatic bubbling expect mat karo.

[↑ Back to question index](#question-index)

### Q075

**What makes a component API suitable for a shared design library?**

**Level:** Advanced · [Expanded answer in chapter](questions/03-components.md#q075)

**English:** Prefer explicit typed inputs, meaningful outputs, controlled state, accessibility contracts, predictable styling and a small stable surface. Include examples and tests for expected consumer behavior, not internal implementation.

**Hinglish:** Shared component API mein typed inputs, meaningful outputs, controlled state, accessibility aur predictable styling honi chahiye. Test consumer behavior ko karo, private implementation ko nahi.

[↑ Back to question index](#question-index)

## Answers · 04. Templates, binding and control flow

### Q076

**What does interpolation render?**

**Level:** Beginner · [Expanded answer in chapter](questions/04-templates.md#q076)

**English:** Double braces evaluate a template expression and render its string representation in text. Angular escapes normal text interpolation so untrusted strings are not executed as markup.

**Practical example (illustrative excerpt)**

```html
<h2>{{ course.title }}</h2>
```

**Expected behavior:** A title containing markup is displayed as text through interpolation.

**Hinglish:** Interpolation {{ value }} expression ko text mein dikhata hai. Normal text interpolation untrusted string ko executable HTML ki tarah treat nahi karta.

**Example samjho:** Interpolation text safely render karta hai.

[↑ Back to question index](#question-index)

### Q077

**What is property binding?**

**Level:** Beginner · [Expanded answer in chapter](questions/04-templates.md#q077)

**English:** Square brackets pass an expression value to a DOM property or directive/component input. Unlike plain HTML attributes, property binding can pass booleans, objects and other typed values.

**Practical example (illustrative excerpt)**

```html
<button [disabled]="isBusy">Save</button>
<button (click)="save()">Submit</button>
```

**Expected behavior:** The first button follows the boolean property; the second invokes save on activation.

**Hinglish:** Property binding [property] expression ka typed value DOM property ya component input ko deta hai. Object aur boolean plain HTML string attribute ki tarah nahi banne chahiye.

**Example samjho:** Disabled ka string attribute nahi, real boolean bind hota hai.

[↑ Back to question index](#question-index)

### Q078

**How is attribute binding different from property binding?**

**Level:** Beginner · [Expanded answer in chapter](questions/04-templates.md#q078)

**English:** Use attr bindings for attributes without matching DOM properties, such as some ARIA attributes. Setting an attribute to null removes it; setting a property updates the live element property.

**Practical example (illustrative excerpt)**

```html
<button [attr.aria-label]="label">Save</button>
```

**Expected behavior:** ARIA label is written as an attribute and removed when bound to null.

**Hinglish:** attr binding un HTML attributes ke liye achchi hai jinka corresponding DOM property nahi hai. Null se attribute remove hota hai, property binding live element state badalti hai.

**Example samjho:** ARIA property nahi, attribute binding se SET ya remove hota hai.

[↑ Back to question index](#question-index)

### Q079

**What does event binding do?**

**Level:** Beginner · [Expanded answer in chapter](questions/04-templates.md#q079)

**English:** Parentheses subscribe a handler to a DOM or component event. The expression can receive the event value via the event variable; keep complex logic in the class rather than inside a long template statement.

**Practical example (illustrative excerpt)**

```html
<button (click)="save()">Save</button>
```

**Expected behavior:** Click invokes the component's save method.

**Hinglish:** Event binding (click) handler ko DOM ya component event ke saath connect karti hai. Event value $event se milti hai; complex rule class function mein rakho.

**Example samjho:** click event par component ka method call hota hai.

[↑ Back to question index](#question-index)

### Q080

**What is the meaning of banana-in-a-box syntax?**

**Level:** Intermediate · [Expanded answer in chapter](questions/04-templates.md#q080)

**English:** Two-way binding combines property and matching change-event bindings. It can target ngModel or a model input, but it does not make every arbitrary property automatically two-way.

**Practical example (illustrative excerpt)**

```html
<input [(ngModel)]="name" name="name" />
```

**Expected behavior:** With FormsModule imported, editing and model updates synchronize.

**Hinglish:** [(...)] property binding aur matching change event ka combination hai. ngModel ya model input two-way ho sakta hai; arbitrary property automatic two-way nahi banti.

**Example samjho:** FormsModule mein ngModel two-way bind karta hai.

[↑ Back to question index](#question-index)

### Q081

**Why use a class binding instead of string concatenation for conditional styles?**

**Level:** Intermediate · [Expanded answer in chapter](questions/04-templates.md#q081)

**English:** A class binding clearly expresses a condition and lets Angular manage the chosen classes. Reserve style interpolation for values that genuinely depend on model data and avoid generating unchecked CSS.

**Practical example (illustrative excerpt)**

```html
<p [class.error]="hasError">Status</p>
```

**Expected behavior:** The error class follows the boolean expression.

**Hinglish:** Conditional class binding directly batati hai kis condition mein class active hai. Manually long strings concatenate karne se readability aur unchecked CSS ka risk badhta hai.

**Example samjho:** Boolean true par class add, false par remove.

[↑ Back to question index](#question-index)

### Q082

**How do style bindings support units?**

**Level:** Intermediate · [Expanded answer in chapter](questions/04-templates.md#q082)

**English:** A binding such as [style.width.px] appends the unit to a numeric value. It is more explicit than repeatedly building strings and makes null removal behavior clearer.

**Practical example (illustrative excerpt)**

```html
<div [style.width.px]="width">Preview</div>
```

**Expected behavior:** For width 150, Angular applies width: 150px.

**Hinglish:** [style.width.px] number ke saath px unit lagata hai. Har baar number ko string mein convert karna zaroori nahi, aur null se style remove ho sakti hai.

**Example samjho:** Unit suffix se numeric value px style banti hai.

[↑ Back to question index](#question-index)

### Q083

**How does the @if block improve conditional rendering?**

**Level:** Beginner · [Expanded answer in chapter](questions/04-templates.md#q083)

**English:** It conditionally includes a branch of the template and can introduce an alias for a condition result. Unlike hiding with CSS, an absent branch does not maintain the rendered child view.

**Practical example (illustrative excerpt)**

```html
@if (loading()) {
  <p>Loading...</p>
} @else if (items().length === 0) {
  <p>No items</p>
} @else {
  <ul>
    @for (item of items(); track item.id) {
      <li>{{ item.title }}</li>
    }
  </ul>
}
```

**Expected behavior:** Loading is distinct from a legitimate empty result; stable IDs track rows.

**Hinglish:** @if condition true ho to actual embedded view render karta hai. CSS hiding se DOM preserve hota hai, par absent @if branch ka child view exist nahi karta.

**Example samjho:** Loading aur empty separate UI hain.

[↑ Back to question index](#question-index)

### Q084

**What is @else if useful for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/04-templates.md#q084)

**English:** It chooses one branch among ordered conditions. Use it for distinct display states such as loading, error and ready; avoid overlapping flags that can represent impossible UI states.

**Practical example (illustrative excerpt)**

```html
@if (busy()) {
  Loading
} @else if (failed()) {
  Error
} @else {
  Ready
}
```

**Expected behavior:** Exactly the first matching branch renders.

**Hinglish:** @else if conditions ko order mein evaluate karta hai aur ek suitable branch render hoti hai. Loading/error/ready jaise mutually exclusive states rakho.

**Example samjho:** Pehli matching branch hi render hoti hai.

[↑ Back to question index](#question-index)

### Q085

**How does @for use track to update rendered rows?**

**Level:** Intermediate · [Expanded answer in chapter](questions/04-templates.md#q085)

**English:** A track expression identifies each item so Angular can reuse views across updates. Prefer a stable unique domain identifier for reorderable collections instead of object identity or array index.

**Practical example (illustrative excerpt)**

```html
@for (student of students(); track student.id) {
  <p>{{ student.name }}</p>
}
```

**Expected behavior:** Stable IDs preserve row identity across reordering.

**Hinglish:** @for track expression row identity batata hai, jisse Angular views reuse kar sake. Sort/reorder list mein stable unique ID index se behtar hoti hai.

**Example samjho:** ID track karne se existing row reuse hoti hai.

[↑ Back to question index](#question-index)

### Q086

**What does @empty show?**

**Level:** Beginner · [Expanded answer in chapter](questions/04-templates.md#q086)

**English:** It supplies markup when an @for iterable has no items. It does not distinguish loading from a legitimate empty list, so render loading/error states separately when needed.

**Practical example (illustrative excerpt)**

```html
@for (item of items(); track item.id) {
  {{ item.name }}
} @empty {
  No items
}
```

**Expected behavior:** An empty iterable renders the empty branch.

**Hinglish:** @empty tab render hota hai jab iterable mein koi item nahi ho. Request abhi loading hai ya sach mein empty, ye state alag check karo.

**Example samjho:** List empty ho to fallback message dikhta hai.

[↑ Back to question index](#question-index)

### Q087

**When is tracking by index acceptable?**

**Level:** Intermediate · [Expanded answer in chapter](questions/04-templates.md#q087)

**English:** It is appropriate for stable lists whose ordering and membership never change unexpectedly. For editable or sortable collections, a stable item ID avoids associating local UI state with a different record.

**Hinglish:** Index tracking fixed list ke liye theek hai jiska order/membership nahi badlega. Editable ya sortable rows mein domain ID use karo, warna input state wrong row ko mil sakti hai.

[↑ Back to question index](#question-index)

### Q088

**What is @switch suited to?**

**Level:** Intermediate · [Expanded answer in chapter](questions/04-templates.md#q088)

**English:** It renders cases for a discriminant value and can include a default branch. It works well with tagged state unions; current Angular also supports exhaustive-check features per release documentation.

**Practical example (illustrative excerpt)**

```html
@switch (state()) {
  @case ('loading') {
    Loading
  }
  @case ('ready') {
    Ready
  }
  @default {
    Failed
  }
}
```

**Expected behavior:** One matching case or the default is rendered.

**Hinglish:** @switch discriminant ke matching case ko render karta hai aur default fallback de sakta hai. Tagged union ke liye useful; latest version exhaustiveness check bhi support karta hai.

**Example samjho:** Status ke hisaab se ek branch render hoti hai.

[↑ Back to question index](#question-index)

### Q089

**What does @let provide?**

**Level:** Intermediate · [Expanded answer in chapter](questions/04-templates.md#q089)

**English:** It binds the result of a template expression to a local variable, reducing repetition and improving readability. The value is updated through the rendering model rather than being assignable like a normal JavaScript let.

**Practical example (illustrative excerpt)**

```html
@let fullName = firstName() + ' ' + lastName();
<p>Hello, {{ fullName }}</p>
```

**Expected behavior:** The local value stays derived from its inputs.

**Hinglish:** @let template expression ko local naam deta hai. Repeated expression readable banta hai, lekin JS let ki tarah us variable ko assign nahi karte.

**Example samjho:** Template mein repetition kam hoti hai; local variable assign nahi karte.

[↑ Back to question index](#question-index)

### Q090

**What is a template reference variable?**

**Level:** Intermediate · [Expanded answer in chapter](questions/04-templates.md#q090)

**English:** A reference variable names an element, exported directive or template instance for use in its view. It is not general component state and its scope depends on where it is declared.

**Practical example (illustrative excerpt)**

```html
<input #search /> <button (click)="find(search.value)">Find</button>
```

**Expected behavior:** The reference exposes the input value to the template.

**Hinglish:** Template reference variable kisi element, exported directive ya TemplateRef ko view mein naam deta hai. Ye component ki general state nahi aur iska scope declaration par depend karta hai.

**Example samjho:** Template reference se input value read kar sakte ho.

[↑ Back to question index](#question-index)

### Q091

**How do local template variables differ from component properties?**

**Level:** Intermediate · [Expanded answer in chapter](questions/04-templates.md#q091)

**English:** Locals belong to an embedded template/view and may shadow component properties. Component properties are accessible through the component instance; explicit naming prevents confusing similarly named values.

**Hinglish:** Template local apne embedded view mein available hota hai aur component property ko shadow kar sakta hai. Clear naming se pata chalega kaunsi value read ho rahi hai.

[↑ Back to question index](#question-index)

### Q092

**What are angular template expressions allowed to do?**

**Level:** Advanced · [Expanded answer in chapter](questions/04-templates.md#q092)

**English:** They evaluate values and supported operators rather than arbitrary JavaScript programs; event statements have somewhat different syntax. Consult the current expression-syntax docs instead of expecting assignment or declaration syntax to match JavaScript.

**Hinglish:** Angular template expressions limited supported syntax evaluate karti hain, poora JavaScript program nahi. Event statements ka syntax bhi thoda alag hai; current docs check karo.

[↑ Back to question index](#question-index)

### Q093

**How does safe navigation differ in a template?**

**Level:** Intermediate · [Expanded answer in chapter](questions/04-templates.md#q093)

**English:** Optional chaining avoids dereferencing an absent receiver. In Angular 22, ordinary template optional chaining follows JavaScript and returns undefined for a nullish receiver. Older Angular templates returned null; the legacy compatibility mechanism may preserve that behavior during migration. Check values that flow into strict inputs or pipes.

**Practical example (illustrative excerpt)**

```html
<p>{{ student?.address?.city ?? 'Unknown' }}</p>
```

**Expected behavior:** Absent student or address displays Unknown.

**Hinglish:** Angular 22 mein ordinary template optional chaining JavaScript jaisi hai: nullish receiver par undefined milta hai. Purane Angular templates null return karte the; migration mein purani semantics preserve ho sakti hain, isliye strict inputs/pipes par value check karo.

**Example samjho:** Safe navigation missing object par crash se bachata hai.

[↑ Back to question index](#question-index)

### Q094

**Why avoid repeated heavy calculations in a template expression?**

**Level:** Intermediate · [Expanded answer in chapter](questions/04-templates.md#q094)

**English:** The view may reevaluate expressions across checks, multiplying work by row count. Compute a cached signal, pure transform or derived view model when inputs change rather than sorting in the template.

**Hinglish:** Har change detection par heavy sorting/filtering expression repeat ho sakti hai. Input badalne par cached computed ya derived view model banao.

[↑ Back to question index](#question-index)

### Q095

**What does NgTemplateOutlet enable?**

**Level:** Intermediate · [Expanded answer in chapter](questions/04-templates.md#q095)

**English:** It renders a TemplateRef with a supplied context at another location. Import the directive and document context keys so reusable rows or slots receive well-defined values.

**Practical example (illustrative excerpt)**

```html
<ng-template #empty let-name>
  <p>No results for {{ name }}</p>
</ng-template>
<ng-container
  [ngTemplateOutlet]="empty"
  [ngTemplateOutletContext]="{ $implicit: query() }"
/>
```

**Expected behavior:** Import NgTemplateOutlet in the host. The displayed name comes from the outlet context. [Strict-template compiled companion](examples/bilingual-snippets.ts).

**Hinglish:** NgTemplateOutlet ek TemplateRef ko dusri jagah provided context ke saath instantiate karta hai. Directive import karo aur context keys ka contract clear rakho.

**Example samjho:** Consumer context se reusable template data leta hai.

[↑ Back to question index](#question-index)

### Q096

**Why can two repeated async bindings trigger duplicate requests?**

**Level:** Scenario · [Expanded answer in chapter](questions/04-templates.md#q096)

**English:** Each subscription to a cold observable can start its own work. Bind once into a local template value when possible, or deliberately share the stream and define its lifecycle.

**Practical example (illustrative excerpt)**

```html
@if (courses$ | async; as courses) {
  <p>{{ courses.length }}</p>
  @for (c of courses; track c.id) {
    {{ c.title }}
  }
}
```

**Expected behavior:** One async binding supplies both the count and list.

**Hinglish:** Cold Observable par har AsyncPipe subscription naya request start kar sakta hai. Ek local view value reuse karo ya deliberately share karke lifecycle define karo.

**Example samjho:** Single async binding duplicate cold HTTP subscription se bachata hai.

[↑ Back to question index](#question-index)

### Q097

**A form label disappears when a checkbox is unchecked. Would CSS or @if be better?**

**Level:** Scenario · [Expanded answer in chapter](questions/04-templates.md#q097)

**English:** Choose @if when the control and its child state should cease to exist; use CSS visibility/display when preserving the DOM and state is deliberate. Consider screen-reader and focus behavior in both cases.

**Hinglish:** Control ki state delete karni ho to @if suitable hai. DOM/state preserve karna ho to CSS hide consider karo, focus aur screen reader behavior ke saath.

[↑ Back to question index](#question-index)

### Q098

**A list reorders but text from one input appears on another row. What should you inspect?**

**Level:** Scenario · [Expanded answer in chapter](questions/04-templates.md#q098)

**English:** Check for index or unstable key tracking and mutable records. Give each record a unique persistent ID; use that ID for row identity and keep input state tied to its domain object.

**Hinglish:** Reorder ke baad input galat row mein aa raha hai to index tracking/stale identity check karo. Persistent unique ID se record aur UI state ko align rakho.

[↑ Back to question index](#question-index)

### Q099

**How do template type checking and pipes affect inferred types?**

**Level:** Advanced · [Expanded answer in chapter](questions/04-templates.md#q099)

**English:** The compiler checks the pipe's transform signature and binds its result to the destination expression or input. A broadly typed pipe obscures type safety; use meaningful parameter and return types.

**Hinglish:** Template compiler pipe transform ke input/return types check karta hai. Broad any return type downstream binding ka check weak bana deta hai; meaningful type use karo.

[↑ Back to question index](#question-index)

### Q100

**A button receives disabled="false" but remains disabled. Why?**

**Level:** Scenario · [Expanded answer in chapter](questions/04-templates.md#q100)

**English:** Boolean HTML attributes are true by presence, even when their text is false. Use property binding [disabled]="isBusy" so the button's boolean property changes correctly.

**Practical example (illustrative excerpt)**

```html
<button disabled="false">Always disabled</button>
<button [disabled]="false">Enabled button</button>
```

**Expected behavior:** First: disabled; second: enabled.

**Hinglish:** disabled boolean HTML attribute ki presence hi true hoti hai, disabled="false" bhi disabled karega. [disabled]="isBusy" se real boolean DOM property bind karo.

**Example samjho:** Boolean HTML attribute ki presence aur DOM property binding alag hain.

[↑ Back to question index](#question-index)

## Answers · 05. Directives, pipes and DOM integration

### Q101

**What is an Angular directive?**

**Level:** Beginner · [Expanded answer in chapter](questions/05-directives-pipes.md#q101)

**English:** A directive attaches reusable behavior to matching template nodes. A component is a directive with its own template; other directives can change host behavior without supplying a new view.

**Hinglish:** Directive matching template node par reusable behavior attach karti hai. Component bhi directive hai, bas uska apna template hota hai.

[↑ Back to question index](#question-index)

### Q102

**What is an attribute directive?**

**Level:** Beginner · [Expanded answer in chapter](questions/05-directives-pipes.md#q102)

**English:** It attaches behavior to an existing element or component, for example changing styling or keyboard interaction. It uses a selector and is imported into the consuming template scope.

**Hinglish:** Attribute directive existing element ya component ko enhance karti hai, jaise keyboard behavior ya styling. Selector match aur consuming template import zaroori hain.

[↑ Back to question index](#question-index)

### Q103

**How does a structural directive differ from an attribute directive?**

**Level:** Intermediate · [Expanded answer in chapter](questions/05-directives-pipes.md#q103)

**English:** A structural directive manages embedded views through template/container mechanisms rather than simply modifying an existing host. Modern built-in control-flow blocks are compiler syntax, not custom structural directives.

**Hinglish:** Structural directive template/container ke through embedded views manage karti hai; attribute directive existing host ko enhance karti hai. Built-in @if/@for compiler syntax hain.

[↑ Back to question index](#question-index)

### Q104

**How is the asterisk structural directive shorthand represented?**

**Level:** Intermediate · [Expanded answer in chapter](questions/05-directives-pipes.md#q104)

**English:** Angular desugars the shorthand into an ng-template with the relevant directive and bindings. Multiple shorthand structural directives cannot share the same host because one shorthand introduces one template.

**Practical example (illustrative excerpt)**

```html
<!-- Legacy shorthand desugaring -->
<ng-template [ngIf]="visible"><p>Hello</p></ng-template>
```

**Expected behavior:** NgIf creates the embedded view only when visible is truthy; modern apps use @if.

**Hinglish:** Asterisk shorthand Angular internally ng-template aur directive bindings mein badalta hai. Ek host par multiple structural shorthands se ambiguous template nesting hoti hai; wrapper use karo.

**Example samjho:** Legacy asterisk syntax ng-template mein expand hota hai.

[↑ Back to question index](#question-index)

### Q105

**What does TemplateRef represent?**

**Level:** Intermediate · [Expanded answer in chapter](questions/05-directives-pipes.md#q105)

**English:** It is the definition of an embedded template that can create views with a context. It is not a direct copy of a live DOM subtree.

**Hinglish:** TemplateRef embedded template ki definition represent karta hai jo given context ke saath view create kar sakta hai. Ye live DOM node ka clone nahi.

[↑ Back to question index](#question-index)

### Q106

**What is ViewContainerRef used for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/05-directives-pipes.md#q106)

**English:** It manages ordered attached views at a container location, allowing creation, insertion, detachment or clearing. It can also create dynamic components within a managed view lifecycle.

**Hinglish:** ViewContainerRef ordered attached views manage karta hai. Create, insert, detach ya clear kar sakte ho aur managed lifecycle mein dynamic component bhi create hota hai.

[↑ Back to question index](#question-index)

### Q107

**What does ng-container render?**

**Level:** Intermediate · [Expanded answer in chapter](questions/05-directives-pipes.md#q107)

**English:** It groups template constructs without adding an ordinary DOM wrapper. It is useful around template-only control flow, outlets or directives where an extra layout element would be undesirable.

**Practical example (illustrative excerpt)**

```html
<ng-container
  ><p>First</p>
  <p>Second</p></ng-container
>
```

**Expected behavior:** Both paragraphs render without an extra wrapper element.

**Hinglish:** ng-container template constructs group karta hai bina ordinary DOM wrapper add kiye. Outlet aur control-flow ke liye useful jab extra layout element nahi chahiye.

**Example samjho:** ng-container extra DOM element nahi banata.

[↑ Back to question index](#question-index)

### Q108

**How do host bindings help a custom directive?**

**Level:** Intermediate · [Expanded answer in chapter](questions/05-directives-pipes.md#q108)

**English:** They connect directive state to host classes, attributes and properties without imperative DOM updates. This integrates with Angular rendering and improves the declarative behavior contract.

**Practical example (exercise excerpt)**

```typescript
import { Directive, input } from '@angular/core';

@Directive({
  selector: '[appBusy]',
  host: { '[attr.aria-busy]': 'busy()' },
})
export class Busy {
  busy = input(false, { alias: 'appBusy' });
}
```

**Expected behavior:** Applying [appBusy] to a host updates its accessible busy attribute. See [compiled directive](examples/components.ts).

**Hinglish:** Host binding directive state ko host property, attribute ya class se connect karta hai. Imperative DOM manipulation ki jagah declarative rendering maintain hoti hai.

**Example samjho:** Signal input se host attribute declaratively change hota hai.

[↑ Back to question index](#question-index)

### Q109

**What is a host event listener?**

**Level:** Intermediate · [Expanded answer in chapter](questions/05-directives-pipes.md#q109)

**English:** A host listener reacts to a relevant event on the directive/component host and may support documented global event targets. Keep handlers short and ensure cleanup for any independent browser listener.

**Practical example (illustrative excerpt)**

```typescript
@Directive({ selector: '[appEscape]', host: { '(keydown.escape)': 'close()' } })
export class EscapeDirective {
  close() {
    console.log('escape');
  }
}
```

**Expected behavior:** The directive responds to Escape on its host.

**Hinglish:** Host listener host event ya documented global event par react karta hai. Short handler rakho aur independent browser listener ka teardown bhi implement karo.

**Example samjho:** Host event listener Escape key handle karta hai.

[↑ Back to question index](#question-index)

### Q110

**What are host directives?**

**Level:** Advanced · [Expanded answer in chapter](questions/05-directives-pipes.md#q110)

**English:** Directive composition attaches reusable directive behavior to a component or another directive. Explicitly expose only the composed inputs and outputs you want as part of the host API.

**Hinglish:** Host directives reusable behaviors component/directive par compose karti hain. Consumer contract mein sirf zaroori composed inputs aur outputs explicitly expose karo.

[↑ Back to question index](#question-index)

### Q111

**Why avoid directly reading nativeElement for ordinary styling?**

**Level:** Intermediate · [Expanded answer in chapter](questions/05-directives-pipes.md#q111)

**English:** It couples a component to browser implementation and can bypass rendering abstractions. Prefer bindings or public rendering integration; direct DOM access may be justified for APIs such as focus but must account for SSR.

**Hinglish:** nativeElement ke through routine styling browser implementation se tightly couple karti hai. Bindings prefer karo; focus jaise direct API mein SSR aur lifecycle ka dhyaan rakho.

[↑ Back to question index](#question-index)

### Q112

**What does Renderer2 offer?**

**Level:** Intermediate · [Expanded answer in chapter](questions/05-directives-pipes.md#q112)

**English:** It exposes rendering operations such as setting properties and listeners. It is not automatic sanitization and does not make all DOM manipulation safe for SSR or hydration; use declarative templates when possible.

**Practical example (illustrative excerpt)**

```typescript
// In a directive with injected Renderer2 and host ElementRef
const stop = this.renderer.listen(this.host.nativeElement, 'click', () =>
  this.select(),
);
this.destroyRef.onDestroy(stop);
```

**Expected behavior:** The listener is removed when the directive is destroyed.

**Hinglish:** Renderer2 property set karna aur listener attach karna jaise rendering operations deta hai. Automatic sanitization ya hydration safety ki guarantee nahi, isliye declarative templates better default hain.

**Example samjho:** Renderer2 listen cleanup callback deta hai, destroy par chalao.

[↑ Back to question index](#question-index)

### Q113

**What is a pipe?**

**Level:** Beginner · [Expanded answer in chapter](questions/05-directives-pipes.md#q113)

**English:** It converts a value for display in the template, for example numbers and dates. It should not secretly change application state or hide expensive side effects.

**Hinglish:** Pipe template mein display value transform karti hai, jaise date/number formatting. Application state silently mutate karna ya network side effect pipe ka kaam nahi.

[↑ Back to question index](#question-index)

### Q114

**How does a pure pipe decide when to rerun?**

**Level:** Intermediate · [Expanded answer in chapter](questions/05-directives-pipes.md#q114)

**English:** Angular calls a pure pipe when relevant primitive inputs change or object reference inputs change. Mutating an array in place may leave its output unchanged until a new reference is supplied.

**Practical example (exercise excerpt)**

```typescript
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'initials' })
export class Initials implements PipeTransform {
  transform(value: string) {
    return value
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase() ?? '')
      .join('');
  }
}
```

**Expected behavior:** Mohit Decodes becomes MD. A pure pipe reevaluates for changed input values. See [compiled pipe and tests](examples/components.ts).

**Hinglish:** Pure pipe primitive value ya object reference badalne par reevaluate hoti hai. Same array mein push karne se purana output reh sakta hai; nayi reference do.

**Example samjho:** Changed input par transformation update hota hai.

[↑ Back to question index](#question-index)

### Q115

**What is an impure pipe and its performance tradeoff?**

**Level:** Intermediate · [Expanded answer in chapter](questions/05-directives-pipes.md#q115)

**English:** It is eligible for checks even when input references remain unchanged. This can be useful for selected dynamic work, but it may run frequently and should avoid heavy computation or side effects.

**Hinglish:** Impure pipe unchanged reference ke saath bhi checking mein run ho sakti hai. Frequently execution ka cost hota hai, isliye heavy computation ya side effects se bacho.

[↑ Back to question index](#question-index)

### Q116

**What does DatePipe support beyond basic date formatting?**

**Level:** Beginner · [Expanded answer in chapter](questions/05-directives-pipes.md#q116)

**English:** It accepts a format, timezone and locale options. It changes display representation, not underlying domain state; use explicit timezone policies for cross-region dates.

**Practical example (illustrative excerpt)**

```html
{{ timestamp | date: 'yyyy-MM-dd' : 'UTC' }}
```

**Expected behavior:** The date is formatted with an explicit UTC timezone.

**Hinglish:** DatePipe date ko format, timezone aur locale ke mutabik display karta hai. Original timestamp change nahi hota; cross-region data ka timezone rule explicit rakho.

**Example samjho:** Date pipe mein timezone specify karne se consistent display milta hai.

[↑ Back to question index](#question-index)

### Q117

**How can CurrencyPipe represent Indian rupees?**

**Level:** Beginner · [Expanded answer in chapter](questions/05-directives-pipes.md#q117)

**English:** Pass the currency code INR and configure the appropriate locale for display conventions. Currency formatting is presentation; use integer minor units or a decimal strategy for financial calculation.

**Practical example (illustrative excerpt)**

```html
{{ 499 | currency: 'INR' : 'symbol' : '1.0-0' }}
```

**Expected behavior:** With an appropriate locale, the formatted currency includes ₹ and no decimal places.

**Hinglish:** CurrencyPipe mein INR code aur suitable locale pass karo. Ye display formatting hai; actual financial calculation ke liye integer paise ya reliable decimal representation use karo.

**Example samjho:** INR code rupee symbol aur digit format control karta hai.

[↑ Back to question index](#question-index)

### Q118

**What does the async pipe manage?**

**Level:** Intermediate · [Expanded answer in chapter](questions/05-directives-pipes.md#q118)

**English:** It subscribes to an asynchronous value source, updates the view on emitted/resolved values, and releases an observable subscription as appropriate when replaced or destroyed. It does not automatically share independent subscriptions.

**Practical example (illustrative excerpt)**

```html
@if (products$ | async; as products) {
  <p>Products: {{ products.length }}</p>
}
```

**Expected behavior:** Import AsyncPipe. One template subscription supplies products and is cleaned up with the view.

**Hinglish:** AsyncPipe Observable/Promise value template mein update karta aur replaced/destroyed Observable subscription cleanup karta hai. Alag subscriptions automatic shared request nahi banti.

**Example samjho:** View destroy par subscription release ho jaati hai.

[↑ Back to question index](#question-index)

### Q119

**How can chained pipes improve readability?**

**Level:** Intermediate · [Expanded answer in chapter](questions/05-directives-pipes.md#q119)

**English:** Apply small composable transformations when their intermediate types make sense. Avoid complicated chains that hide business logic or duplicate expensive work; derive a view model instead.

**Practical example (illustrative excerpt)**

```html
{{ name | lowercase | slice: 0 : 5 }}
```

**Expected behavior:** ANGULAR becomes angul.

**Hinglish:** Chhote composable pipes chain karna readable hai agar intermediate types match karein. Complicated business rules aur repeated expensive transformations derived model mein better hain.

**Example samjho:** Pipes left to right transformation lagate hain.

[↑ Back to question index](#question-index)

### Q120

**Why should sort/filter pipes not mutate caller-owned inputs?**

**Level:** Intermediate · [Expanded answer in chapter](questions/05-directives-pipes.md#q120)

**English:** Mutations make rendering behavior depend on evaluation order and can corrupt shared state. Return a new result or use an immutable algorithm, especially under OnPush and signal-based updates.

**Practical example (illustrative excerpt)**

```typescript
const sorted = [...courses].sort((a, b) => a.title.localeCompare(b.title));
```

**Expected behavior:** Sorting changes the copy, not the caller's array.

**Hinglish:** Sort/filter pipe caller-owned array mutate kare to shared state corrupt ho sakti hai. Nayi result array banao, khaaskar OnPush ya signal consumers ke liye.

**Example samjho:** Spread se copy banakar sort karo; source mutate nahi hoga.

[↑ Back to question index](#question-index)

### Q121

**What is the risk of using a pipe to fetch remote data?**

**Level:** Advanced · [Expanded answer in chapter](questions/05-directives-pipes.md#q121)

**English:** Pure pipe execution is intended as a transformation and impure pipes may run often; fetching creates uncontrolled side effects and subscriptions. Own requests explicitly in a service/stream and render results.

**Hinglish:** Pipe rendering ke dauran repeat ho sakti hai, isliye remote fetch subscriptions uncontrollable ho jayengi. Request service/stream mein own karo aur result render karo.

[↑ Back to question index](#question-index)

### Q122

**A custom directive appears inert. What should you check?**

**Level:** Scenario · [Expanded answer in chapter](questions/05-directives-pipes.md#q122)

**English:** Confirm selector matching, template imports and whether input values actually change. Inspect host attributes/classes and test the directive in an isolated host instead of assuming its constructor is never invoked.

**Hinglish:** Directive ka effect nahi dikh raha ho to selector, template imports aur input value change verify karo. Host attributes/class inspect karke isolated host test banao.

[↑ Back to question index](#question-index)

### Q123

**A custom date pipe formats a timestamp differently after deployment. What should you inspect?**

**Level:** Scenario · [Expanded answer in chapter](questions/05-directives-pipes.md#q123)

**English:** Verify input timezone interpretation, locale registration and formatting settings on client/server. An ISO timestamp with explicit offset avoids ambiguous local-time parsing.

**Hinglish:** Server aur browser ke date output mismatch mein input timezone, locale registration aur format options check karo. Explicit offset wala ISO timestamp ambiguity kam karta hai.

[↑ Back to question index](#question-index)

### Q124

**A drag-and-drop directive leaks listeners. How should it own cleanup?**

**Level:** Scenario · [Expanded answer in chapter](questions/05-directives-pipes.md#q124)

**English:** Use a supported directive/CDK API and register termination for pointer interactions. Release global listeners on drag end and destruction and test cancel plus navigation paths.

**Hinglish:** Drag end aur cancellation par global pointer listeners release karo; directive destruction par bhi cleanup hona chahiye. CDK API ya controlled pointer lifecycle use karo.

[↑ Back to question index](#question-index)

### Q125

**When does a custom directive outperform a shared component for reuse?**

**Level:** Advanced · [Expanded answer in chapter](questions/05-directives-pipes.md#q125)

**English:** Use a directive when enhancing behavior of an existing semantic element without imposing layout. Use a component when you need a stable rendered structure and explicit content slots; keep accessibility invariants either way.

**Hinglish:** Existing semantic element ko reusable behavior dena ho to directive fit hai. Stable layout/content aur explicit slots chahiye to component better; accessibility dono mein zaroori hai.

[↑ Back to question index](#question-index)

## Answers · 06. Signals and reactive graph

### Q126

**What is an Angular signal?**

**Level:** Beginner · [Expanded answer in chapter](questions/06-signals.md#q126)

**English:** It is a reactive container with a read function that can track consumers. When its value is changed through supported APIs affected consumers can be notified, allowing Angular to schedule targeted rendering work.

**Practical example (conceptual diagram)**

```text
writable signal → computed total → template consumer
                     ↑ changes are tracked
```

**Expected behavior:** Updating a tracked signal invalidates its dependent computation.

**Hinglish:** Signal reactive value container hai: read karne wale consumers track ho sakte hain. set/update se value badalne par affected consumers ko notification milti hai.

**Example samjho:** Signal update par dependent computed invalidate hota hai.

[↑ Back to question index](#question-index)

### Q127

**How do you create and read a writable signal?**

**Level:** Beginner · [Expanded answer in chapter](questions/06-signals.md#q127)

**English:** Use signal(initialValue), read via count(), replace with count.set(newValue), or derive a replacement with count.update(old => old + 1). Calling the signal is a read, not an assignment.

**Practical example (exercise excerpt)**

```typescript
import { signal, computed } from '@angular/core';
const count = signal(2);
const doubled = computed(() => count() * 2);
console.log(doubled());
count.update((n) => n + 1);
console.log(doubled());
```

**Expected behavior:** Output: 4 then 6. See [actual signal tests](examples/models.test.ts). [Deterministic behavior test](examples/bilingual-snippets.test.ts).

**Hinglish:** signal(0) se counter banao, count() se padho, count.set(5) se replace karo ya count.update(n=>n+1) se purani value ke basis par update karo.

**Example samjho:** Source signal change par derived result automatic recalculate hota hai.

[↑ Back to question index](#question-index)

### Q128

**What is a computed signal?**

**Level:** Beginner · [Expanded answer in chapter](questions/06-signals.md#q128)

**English:** It derives a value from tracked dependencies; Angular evaluates and caches it lazily and invalidates it when dependencies change. It is read-only, so do not set it directly.

**Practical example (illustrative excerpt)**

```typescript
const price = signal(99);
const quantity = signal(2);
const total = computed(() => price() * quantity());
quantity.set(3); // total() === 297
```

**Expected behavior:** The computed total is recalculated when read after the change.

**Hinglish:** computed signal tracked inputs se derived result banata hai. Lazily calculate aur cache hota hai, dependency badle tab invalidate hota hai; isko direct set nahi kar sakte.

**Example samjho:** Derived total manually store karne ki zarurat nahi.

[↑ Back to question index](#question-index)

### Q129

**What is dynamic dependency tracking?**

**Level:** Intermediate · [Expanded answer in chapter](questions/06-signals.md#q129)

**English:** A computed or effect tracks only signals read during the most recent execution. If a condition prevents reading a signal, changes to that signal need not invalidate the derived result until the branch is active.

**Practical example (illustrative excerpt)**

```typescript
const show = signal(false),
  name = signal('Mohit');
const label = computed(() => (show() ? name() : 'Hidden'));
label(); // name is not tracked yet
```

**Expected behavior:** When show becomes true, name becomes a tracked dependency.

**Hinglish:** Computed/effect sirf latest execution mein actually read hue signals ko track karta hai. Inactive conditional branch ka signal change hone par unnecessary reevaluation nahi hoti.

**Example samjho:** Conditional read se dependencies runtime par change hoti hain.

[↑ Back to question index](#question-index)

### Q130

**Why is a computed preferable to effect for derived state?**

**Level:** Intermediate · [Expanded answer in chapter](questions/06-signals.md#q130)

**English:** A computed declaratively represents the relationship and is cached until tracked dependencies change. Copying values via effect creates another source of truth and can introduce timing bugs or cycles.

**Hinglish:** Derived value ke liye computed direct relationship express karta hai. Effect se copy banane par do sources of truth aur possible timing/cycle bugs aa sakte hain.

[↑ Back to question index](#question-index)

### Q131

**What is the normal default equality comparison for signal values?**

**Level:** Intermediate · [Expanded answer in chapter](questions/06-signals.md#q131)

**English:** Signals use referential equality through Object.is by default. Producing a new object or list when contents change is the common safe update pattern.

**Practical example (illustrative excerpt)**

```typescript
const state = signal({ count: 0 });
const original = state();
state.set(original);
```

**Expected behavior:** Object.is compares the same object reference as equal.

**Hinglish:** Signal default mein Object.is comparison use karta hai. Array/object ke contents badle hon to nayi reference se update karna aam taur par safe choice hai.

**Example samjho:** Same reference dobara set karne se signal invalidation nahi hota.

[↑ Back to question index](#question-index)

### Q132

**When might a custom signal equality function be useful?**

**Level:** Intermediate · [Expanded answer in chapter](questions/06-signals.md#q132)

**English:** A value-equivalence comparison can suppress updates when separately created values are meaningfully equal. It adds comparison cost, can hide changes if incorrect, and should be used only when measurable benefit justifies it.

**Hinglish:** Custom equality logically equal objects ke notifications suppress kar sakti hai. Comparison cost aur missed updates ka risk hai; measurable benefit ho tabhi use karo.

[↑ Back to question index](#question-index)

### Q133

**What is the purpose of a read-only signal?**

**Level:** Intermediate · [Expanded answer in chapter](questions/06-signals.md#q133)

**English:** It exposes reactive reads without exposing set/update methods to consumers, helping enforce ownership. This does not deep-freeze the contained object; use immutable value contracts when mutations matter.

**Practical example (illustrative excerpt)**

```typescript
const writable = signal(0);
const publicCount = writable.asReadonly();
writable.set(2); // publicCount() === 2
```

**Expected behavior:** Consumers cannot call set on publicCount.

**Hinglish:** asReadonly se consumer signal read kar sakta hai lekin set/update nahi. Andar ka object freeze nahi hota, isliye immutable value contract bhi zaroori hai.

**Example samjho:** Read-only signal update dekh sakta hai, khud set nahi kar sakta.

[↑ Back to question index](#question-index)

### Q134

**What does an effect track?**

**Level:** Intermediate · [Expanded answer in chapter](questions/06-signals.md#q134)

**English:** It tracks signal reads performed in its synchronous reactive execution and reruns when relevant values change. Effects are suitable for imperative integration such as analytics or browser APIs, not replacing ordinary derived values.

**Hinglish:** Effect synchronous execution mein padhe signals track karta hai aur relevant change par rerun hota hai. Imperative APIs integrate karo, derived state copy karne ke liye effect mat use karo.

[↑ Back to question index](#question-index)

### Q135

**How do component effects differ from root effects?**

**Level:** Advanced · [Expanded answer in chapter](questions/06-signals.md#q135)

**English:** In Angular 22 both run within change detection: root effects execute before component checks begin; view effects run before the owning view is checked. Older Angular documentation described root effects as independent microtasks. An effect is not a guarantee that the DOM has already been updated; use render callbacks when necessary.

**Hinglish:** Angular 22 mein root effects component checks shuru hone se pehle change detection mein run hote hain; view effect owning component check se pehle. DOM update complete maan kar read mat karo.

[↑ Back to question index](#question-index)

### Q136

**What is effect cleanup used for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/06-signals.md#q136)

**English:** Register the cleanup callback to cancel work before a rerun or destruction. An effect handling a timer or listener should remove the prior resource rather than accumulating a new one each run.

**Practical example (illustrative excerpt)**

```typescript
// Inside an injection context
effect((onCleanup) => {
  const id = setInterval(() => console.log('tick'), 1000);
  onCleanup(() => clearInterval(id));
});
```

**Expected behavior:** The timer stops before rerun or destruction.

**Hinglish:** Effect cleanup purana timer/listener ya request cancel karne ke liye hota hai. Rerun ya destroy se pehle resource release karo, warna duplicate work accumulate hoga.

**Example samjho:** Effect cleanup interval leak rokta hai.

[↑ Back to question index](#question-index)

### Q137

**What does untracked() do?**

**Level:** Intermediate · [Expanded answer in chapter](questions/06-signals.md#q137)

**English:** It runs a read without making the active reactive computation depend on that read. Use it for incidental information such as diagnostic context, not to conceal true dependencies of a derived value.

**Practical example (illustrative excerpt)**

```typescript
effect(() => {
  console.log(userId(), untracked(theme));
});
```

**Expected behavior:** Theme is read without making the effect depend on it.

**Hinglish:** untracked() signal value padhne deta hai bina active computation ki dependency banaye. Logging jaise incidental read ke liye useful hai, actual derived dependency chhupane ke liye nahi.

**Example samjho:** untracked se theme change effect ko trigger nahi karega.

[↑ Back to question index](#question-index)

### Q138

**How can a signal dependency cycle arise?**

**Level:** Advanced · [Expanded answer in chapter](questions/06-signals.md#q138)

**English:** A computation or effects may read and write related signals in a way that repeatedly invalidates each other. Remove unnecessary duplicated derived state and design clear directional ownership to eliminate feedback cycles.

**Hinglish:** Ek effect dusra signal update kare aur doosra pehle ko update kare to loop ban sakta hai. Duplicate derived state hatao aur data flow ka ownership clear rakho.

[↑ Back to question index](#question-index)

### Q139

**What does linkedSignal provide?**

**Level:** Intermediate · [Expanded answer in chapter](questions/06-signals.md#q139)

**English:** It combines a writable state value with a reactive source-dependent reset or derivation. For example a selected ID can remain user-editable while adjusting when the available items change.

**Practical example (exercise excerpt)**

```typescript
import { linkedSignal, signal } from '@angular/core';
const options = signal(['Angular', 'RxJS']);
const selected = linkedSignal(() => options()[0]);
selected.set('RxJS');
options.set(['TypeScript', 'Angular']);
console.log(selected());
```

**Expected behavior:** Output: TypeScript, because the source change resets the simple linked default. See [tested advanced selection](examples/cart.ts). [Deterministic behavior test](examples/bilingual-snippets.test.ts).

**Hinglish:** linkedSignal writable selection banata hai jiska default source change par recalculate ho sakta hai. User item choose kar sake, list badle aur unavailable ID adjust bhi ho sake.

**Example samjho:** User selection writable hai, source badle to default adjust hota hai.

[↑ Back to question index](#question-index)

### Q140

**When should linkedSignal rather than computed be selected?**

**Level:** Intermediate · [Expanded answer in chapter](questions/06-signals.md#q140)

**English:** Choose linkedSignal when the derived default must remain editable locally, possibly resetting in response to dependencies. Choose computed for a value that is fully determined by current state with no independent override.

**Hinglish:** Agar value completely dependencies se decide hoti hai to computed. Editable default ya user override bhi chahiye, jo dependency change par reset ho sake, to linkedSignal.

[↑ Back to question index](#question-index)

### Q141

**How is a signal read inside an OnPush component template handled?**

**Level:** Intermediate · [Expanded answer in chapter](questions/06-signals.md#q141)

**English:** Angular tracks that dependency and can mark the view for update when it changes. This is distinct from mutating an ordinary class field without a notification.

**Hinglish:** OnPush template mein signal read hone par Angular us dependency ko track karta hai. Signal badalne par view update ke liye notified hota hai, ordinary field mutation se alag.

[↑ Back to question index](#question-index)

### Q142

**Is an object kept in a signal deeply reactive?**

**Level:** Intermediate · [Expanded answer in chapter](questions/06-signals.md#q142)

**English:** Not automatically. Reading its nested properties does not install a separate proxy for every field; mutating the object in place without notifying the signal can leave observers stale.

**Practical example (illustrative excerpt)**

```typescript
const value = signal({ done: false });
value.update((v) => ({ ...v, done: true }));
```

**Expected behavior:** Replacing the object notifies consumers of the new reference.

**Hinglish:** Signal object ke har nested field ka automatic proxy nahi banata. Bina notification nested property mutate karne se consumers ka output stale reh sakta hai.

**Example samjho:** Object ke andar direct mutation tracked nahi; new object set karo.

[↑ Back to question index](#question-index)

### Q143

**How should a signal resource encapsulate asynchronous data?**

**Level:** Advanced · [Expanded answer in chapter](questions/06-signals.md#q143)

**English:** Use the current documented resource API to express reactive request inputs, loading/error/value and cancellation. It is stable starting in Angular 22. Respect cancellation semantics; do not claim it substitutes for every RxJS workflow.

**Hinglish:** resource reactive request parameters ke saath value, loading, error aur cancellation model deta hai. Angular 22 mein stable hai; har RxJS workflow ka universal replacement nahi.

[↑ Back to question index](#question-index)

### Q144

**What is the benefit of cancellation for a resource loader?**

**Level:** Advanced · [Expanded answer in chapter](questions/06-signals.md#q144)

**English:** When request parameters change, prior work may become irrelevant. Honor the supplied abort signal where supported so stale requests do not consume resources or overwrite the current logical state.

**Hinglish:** Query change hone par purana async result irrelevant ho sakta hai. Loader ko AbortSignal respect karna chahiye, taaki stale work resource waste na kare.

[↑ Back to question index](#question-index)

### Q145

**How does toSignal connect RxJS to Angular signals?**

**Level:** Intermediate · [Expanded answer in chapter](questions/06-signals.md#q145)

**English:** It subscribes to an observable and exposes the latest value via a signal, optionally supplying an initial value or requiring synchronous emission. It typically needs an injection context for teardown; avoid repeatedly converting the same stream.

**Practical example (illustrative excerpt)**

```typescript
// Component member; import toSignal from @angular/core/rxjs-interop
count = toSignal(this.count$, { initialValue: 0 });
```

**Expected behavior:** The signal starts at zero and follows Observable emissions.

**Hinglish:** toSignal Observable subscribe karke latest value ko signal mein expose karta hai. Initial value/synchronous emission aur injection-context cleanup samjho; ek stream ko baar-baar convert mat karo.

**Example samjho:** Observable values signal se read kar sakte ho, initial value zero.

[↑ Back to question index](#question-index)

### Q146

**How does toObservable publish signal changes?**

**Level:** Intermediate · [Expanded answer in chapter](questions/06-signals.md#q146)

**English:** It exposes the signal through an observable using an effect. Subsequent emitted values follow stabilization timing, so it may not emit every transient write made synchronously in the same turn.

**Practical example (illustrative excerpt)**

```typescript
// In an injection context
const updates$ = toObservable(count);
```

**Expected behavior:** Subscribers observe the signal value after stabilization; synchronous writes may coalesce.

**Hinglish:** toObservable signal updates ko effect ke through Observable banata hai. Ek synchronous turn ke multiple writes stabilize ho sakte hain, har intermediate value emit hona required nahi.

**Example samjho:** toObservable stabilized signal changes stream mein deta hai.

[↑ Back to question index](#question-index)

### Q147

**A quantity computed from a cart does not update after push(). Why?**

**Level:** Scenario · [Expanded answer in chapter](questions/06-signals.md#q147)

**English:** The cart signal still holds the original array reference and push did not use its update API. Replace it with a new array through update, for example items.update(xs => [...xs, item]).

**Practical example (illustrative excerpt)**

```typescript
import { signal, computed } from '@angular/core';
const items = signal(['book']);
const size = computed(() => items().length);
console.log(size()); // 1
items.update((xs) => [...xs, 'course']);
console.log(size()); // 2
```

**Expected behavior:** A new array reference invalidates the computed size.

**Hinglish:** Array par push same reference mutate karta hai; signal update notify nahi hua. items.update(xs=>[...xs,item]) se nayi list do taaki derived quantity recompute ho.

**Example samjho:** push ki jagah nayi reference do.

[↑ Back to question index](#question-index)

### Q148

**An effect subscribes to HTTP on every signal change and prior responses arrive late. What is a safer design?**

**Level:** Scenario · [Expanded answer in chapter](questions/06-signals.md#q148)

**English:** Cancel old work using cleanup or model the query with an observable and switchMap/resource. Keep loading/error tied to the current request generation; test out-of-order completions.

**Hinglish:** Effect ke har rerun par nayi HTTP subscription banane se stale response aa sakta hai. Cleanup se cancel karo ya switchMap/resource use karke current request ko identify karo.

[↑ Back to question index](#question-index)

### Q149

**How can one test a computed without mounting a view?**

**Level:** Advanced · [Expanded answer in chapter](questions/06-signals.md#q149)

**English:** Create source signals and the computed within a plain test, read the initial value, change one dependency and assert the result. Effect scheduling and component rendering need different test boundaries.

**Practical example (illustrative excerpt)**

```typescript
const n = signal(2),
  doubled = computed(() => n() * 2);
n.set(5);
console.assert(doubled() === 10);
```

**Expected behavior:** The computed value updates without a mounted component.

**Hinglish:** Plain test mein source signal aur computed banao, initial result read karo, dependency update karke naya result assert karo. Render scheduling ka test alag rakho.

**Example samjho:** Computed ko plain test mein bhi check kar sakte ho.

[↑ Back to question index](#question-index)

### Q150

**An engineer wants one global signal for all screens. What would you advise?**

**Level:** Scenario · [Expanded answer in chapter](questions/06-signals.md#q150)

**English:** Start with feature-scoped state and expose small read/write contracts; share only true cross-feature state. One giant state signal risks broad invalidation, tight coupling and difficult ownership.

**Hinglish:** Sab screens ka ek giant signal rakhne se ownership aur invalidation broad ho sakti hai. Feature-local state aur small shared contracts se start karo.

[↑ Back to question index](#question-index)

## Answers · 07. Change detection, zoneless and scheduling

### Q151

**What is change detection in Angular?**

**Level:** Beginner · [Expanded answer in chapter](questions/07-change-detection.md#q151)

**English:** It synchronizes view expressions and DOM with component/application state. Angular evaluates bindings as needed and updates outputs when values differ; the rendering process is not a wholesale recreation of every DOM element.

**Practical example (conceptual diagram)**

```text
State notification → Angular view check → changed binding → DOM update
                                                      → browser paint
```

**Expected behavior:** Only DOM differences are applied; painting is a separate browser operation.

**Hinglish:** Change detection state ke according view bindings aur DOM synchronize karti hai. Har check par complete DOM recreate nahi hota; Angular required updates karta hai.

**Example samjho:** Angular binding check karta hai; actual pixels browser paint karta hai.

[↑ Back to question index](#question-index)

### Q152

**How do Default and OnPush strategies differ?**

**Level:** Beginner · [Expanded answer in chapter](questions/07-change-detection.md#q152)

**English:** Eager checking (formerly Default) follows eligible traversals broadly, whereas OnPush can skip a subtree until a relevant notification makes it eligible. OnPush is the default starting in Angular 22; Default is a deprecated alias for Eager. Both use the template rendering mechanisms.

**Hinglish:** Angular 22 mein OnPush default hai, relevant notification par subtree check hota hai. Eager traversal mein eligible view broadly check hota hai; purana Default alias deprecated hai.

[↑ Back to question index](#question-index)

### Q153

**What events can cause OnPush views to be checked?**

**Level:** Intermediate · [Expanded answer in chapter](questions/07-change-detection.md#q153)

**English:** Changed bound input references/values, events handled in appropriate views, signals read by templates, async-pipe emissions and explicit marking are common triggers. It is not limited to input changes.

**Hinglish:** Bound input change, subtree event, tracked signal update, AsyncPipe emission ya markForCheck OnPush check trigger kar sakte hain. Sirf input reference change ko rule mat samjho.

[↑ Back to question index](#question-index)

### Q154

**How can an event inside an OnPush child affect ancestors?**

**Level:** Intermediate · [Expanded answer in chapter](questions/07-change-detection.md#q154)

**English:** Angular must consider the event's view and ancestor path during checking, including OnPush ancestors when relevant. Unrelated OnPush subtrees can still be skipped.

**Practical example (conceptual diagram)**

```text
App
├─ Sidebar (clean OnPush subtree: may skip)
└─ Panel → Child (event handled; ancestors eligible for checking)
```

**Expected behavior:** An event in Child can mark its path for checking without checking unrelated clean OnPush subtrees.

**Hinglish:** OnPush child event par Angular relevant ancestor path ko bhi check mein consider karta hai. Unrelated OnPush subtree ko bina zaroorat check karna required nahi.

**Example samjho:** Child event se ancestor path check ho sakta hai, unrelated clean view skip ho sakti hai.

[↑ Back to question index](#question-index)

### Q155

**What is ChangeDetectorRef.markForCheck used for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/07-change-detection.md#q155)

**English:** It marks a view as needing a future scheduled check. It does not immediately execute a local synchronous check; use it when integrating a source that Angular would otherwise not recognize.

**Practical example (illustrative excerpt)**

```typescript
// Callback in a component with injected ChangeDetectorRef
this.status = 'ready';
this.cdr.markForCheck();
```

**Expected behavior:** Angular is notified that this view requires checking.

**Hinglish:** markForCheck view ko future detection ke liye mark karta hai; turant synchronous check nahi chalata. External integration ki missing notification bridge karne mein use karo.

**Example samjho:** Ordinary field change ke baad markForCheck Angular ko notify karta hai.

[↑ Back to question index](#question-index)

### Q156

**What is ChangeDetectorRef.detectChanges used for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/07-change-detection.md#q156)

**English:** It checks a specific view and its descendants synchronously. Avoid calling it throughout ordinary components; prefer normal notifications and reserve manual checks for tightly controlled integrations.

**Practical example (illustrative excerpt)**

```typescript
// In a component using ChangeDetectorRef
this.cdr.detectChanges();
```

**Expected behavior:** Runs a local change detection check immediately.

**Hinglish:** detectChanges specific view aur uske descendants ko synchronous check karta hai. Routine components mein explicit notifications prefer karo; manual check niche integration ke liye rakho.

**Example samjho:** detectChanges local check turant run karta hai.

[↑ Back to question index](#question-index)

### Q157

**Why detach a change detector?**

**Level:** Intermediate · [Expanded answer in chapter](questions/07-change-detection.md#q157)

**English:** Detachment excludes a view from ordinary checks so specialized high-volume rendering can be driven manually. Reattach or explicitly check it when desired, and test lifecycle and accessibility freshness.

**Practical example (illustrative excerpt)**

```typescript
// ChangeDetectorRef in a component
this.cdr.detach();
this.cdr.detectChanges(); // explicit local check
this.cdr.reattach();
```

**Expected behavior:** The detached view is excluded from ordinary checks until reattached.

**Hinglish:** Detached view normal checks se exclude ho jata hai. High-volume rendering mein manual checking useful hai, par reattach/cleanup aur fresh accessible state test karni hogi.

**Example samjho:** Detach se routine checks skip, manual check possible.

[↑ Back to question index](#question-index)

### Q158

**What does zoneless change detection mean?**

**Level:** Intermediate · [Expanded answer in chapter](questions/07-change-detection.md#q158)

**English:** Zoneless Angular schedules rendering from recognized notifications, including tracked template signals, input updates, bound listeners and markForCheck, instead of relying on ZoneJS to patch asynchronous APIs. It became stable in v20.2 and is the default since v21; v20 apps must enable it explicitly.

**Practical example (conceptual diagram)**

```text
Signal update / template event / markForCheck → scheduler → view check
```

**Expected behavior:** Zoneless Angular uses explicit notifications rather than blanket ZoneJS async interception.

**Hinglish:** Zoneless Angular ZoneJS ke patched async APIs ki jagah explicit notifications use karta hai. v20.2 mein stable hua, v21 se default hai; v20 mein manually enable karo.

**Example samjho:** Zoneless mode explicit Angular notifications par schedule karta hai.

[↑ Back to question index](#question-index)

### Q159

**How should legacy zone-dependent code migrate?**

**Level:** Intermediate · [Expanded answer in chapter](questions/07-change-detection.md#q159)

**English:** Identify side effects that merely assume an async callback causes a check, then use signals, AsyncPipe or explicit notification. Run interaction and SSR tests before removing zone-related dependencies.

**Hinglish:** Legacy code mein identify karo kahan sirf asynchronous callback se rerender assume kiya gaya. Signals, AsyncPipe ya marking add karo aur ZoneJS removal ke baad SSR/interactions test karo.

[↑ Back to question index](#question-index)

### Q160

**What is NgZone.runOutsideAngular commonly used for in a zone-based app?**

**Level:** Intermediate · [Expanded answer in chapter](questions/07-change-detection.md#q160)

**English:** It prevents a high-frequency third-party activity from triggering Angular work for every raw event. Reenter or explicitly notify Angular for meaningful state changes; this optimization has a different role in zoneless apps.

**Hinglish:** Zone-based app mein runOutsideAngular frequent widget events ke extra checks reduce kar sakta hai. Meaningful change par Angular ko notify karo; zoneless mein optimization alag hai.

[↑ Back to question index](#question-index)

### Q161

**Why can changing an ordinary field in a native callback be invisible?**

**Level:** Intermediate · [Expanded answer in chapter](questions/07-change-detection.md#q161)

**English:** In zoneless apps an arbitrary async callback may not notify Angular. Updating a template-read signal or marking the view can schedule work. Programmatic reactive-form changes (such as setValue or FormArray.push) also do not themselves schedule rendering; bridge relevant form events into signals or mark the view when needed.

**Practical example (illustrative excerpt)**

```typescript
// Component field
status = signal('waiting');
// External callback
this.status.set('ready');
```

**Expected behavior:** A signal read by the template supplies a change notification.

**Hinglish:** Zoneless callback ordinary field change kare to view schedule zaroori nahi. Reactive forms ka setValue bhi automatic render schedule nahi karta; signal/markForCheck se bridge karo.

**Example samjho:** Signal set se template refresh schedule ho sakta hai.

[↑ Back to question index](#question-index)

### Q162

**How can Angular coalesce redundant rendering work?**

**Level:** Advanced · [Expanded answer in chapter](questions/07-change-detection.md#q162)

**English:** Its scheduling model may combine multiple notifications into fewer application synchronization passes. Do not rely on one pass per assignment; use rendering/stabilization APIs when ordering matters.

**Hinglish:** Angular multiple notifications ko fewer synchronization passes mein combine kar sakta hai. Har assignment ke baad separate pass expect mat karo; stabilization/render APIs use karo.

[↑ Back to question index](#question-index)

### Q163

**Why does Angular sometimes throw ExpressionChangedAfterItHasBeenCheckedError in development?**

**Level:** Intermediate · [Expanded answer in chapter](questions/07-change-detection.md#q163)

**English:** During development consistency checks, a value read earlier changes before the cycle finishes. This commonly signals lifecycle timing or unstable derived state; initialize earlier or redesign state flow rather than merely hide the error.

**Hinglish:** Dev consistency check mein already-read binding ki value same cycle mein change ho to ExpressionChanged error aa sakta hai. State initialization/timing fix karo, error hide nahi.

[↑ Back to question index](#question-index)

### Q164

**A chart refreshes visibly only when an unrelated button is clicked. How do you investigate?**

**Level:** Scenario · [Expanded answer in chapter](questions/07-change-detection.md#q164)

**English:** Find where chart data changes and how Angular is notified. External callbacks should update a tracked signal or notify the view; verify behavior without relying on the unrelated event.

**Hinglish:** Chart button click ke bina refresh nahi hota to widget callback se Angular notification check karo. Tracked signal update ya markForCheck laga kar independent interaction test karo.

[↑ Back to question index](#question-index)

### Q165

**Why should component input updates usually replace rather than mutate objects?**

**Level:** Intermediate · [Expanded answer in chapter](questions/07-change-detection.md#q165)

**English:** Reference-aware checks and reactive consumers can recognize replacements. Mutation can hide state transitions or change data owned by another feature, making rendering and tests unpredictable.

**Practical example (illustrative excerpt)**

```typescript
this.user = { ...this.user, name: 'Asha' };
```

**Expected behavior:** A new object reference can be detected at the input boundary.

**Hinglish:** Nayi object reference reactive aur reference-aware consumers ko transition detect karne mein help karti hai. Mutation shared parent state ko bhi unexpectedly badal sakti hai.

**Example samjho:** New reference OnPush input change ko visible banata hai.

[↑ Back to question index](#question-index)

### Q166

**A huge table stutters when a search term changes. What do you measure?**

**Level:** Scenario · [Expanded answer in chapter](questions/07-change-detection.md#q166)

**English:** Profile script/render time, binding work and number of DOM rows. Track stable keys, derive filtered results only when inputs change, and consider virtualization or server paging before detaching detectors.

**Hinglish:** Slow table mein DOM row count, filtering/binding time aur layout profile karo. Stable tracking, cached filtered result, virtual scrolling ya server paging consider karo.

[↑ Back to question index](#question-index)

### Q167

**What role does Angular DevTools have for rendering issues?**

**Level:** Intermediate · [Expanded answer in chapter](questions/07-change-detection.md#q167)

**English:** It helps inspect component trees and profile change-detection activity. Use it with browser performance traces to distinguish Angular binding work, JavaScript loops, layout and network bottlenecks.

**Hinglish:** Angular DevTools component tree aur change-detection profiling mein help karta hai. Browser performance trace se JS, layout, paint aur network bottleneck alag identify karo.

[↑ Back to question index](#question-index)

### Q168

**How does change detection differ from browser painting?**

**Level:** Advanced · [Expanded answer in chapter](questions/07-change-detection.md#q168)

**English:** Angular updates application-related DOM, after which the browser may perform style calculation, layout and paint. A fast Angular pass can still lead to expensive layout; measure both.

**Hinglish:** Angular state se DOM update karta hai; browser uske baad style/layout/paint karta hai. Detection fast hone ke bawajood costly browser layout ho sakta hai.

[↑ Back to question index](#question-index)

### Q169

**How do DOM reads and writes affect performance?**

**Level:** Intermediate · [Expanded answer in chapter](questions/07-change-detection.md#q169)

**English:** Alternating geometry reads with style writes may force repeated synchronous layout. Batch reads and writes or use Angular's documented render callback phases where appropriate.

**Hinglish:** Geometry read aur style write repeatedly alternate karne se browser forced layout kar sakta hai. Reads/writes batch karo aur documented render phases use karo.

[↑ Back to question index](#question-index)

### Q170

**What is the purpose of event delegation in browser rendering?**

**Level:** Intermediate · [Expanded answer in chapter](questions/07-change-detection.md#q170)

**English:** A parent listener can sometimes process events from many child targets, reducing listener setup. Angular template handlers remain appropriate for ordinary lists; only optimize listener count after measurement and preserve keyboard semantics.

**Hinglish:** Event delegation parent listener se multiple child targets handle kar sakti hai. Ordinary template handlers valid hain; optimization measured ho aur keyboard behavior preserve rahe.

[↑ Back to question index](#question-index)

### Q171

**Why is manual ApplicationRef.tick risky as routine application logic?**

**Level:** Advanced · [Expanded answer in chapter](questions/07-change-detection.md#q171)

**English:** It synchronizes application views globally, expanding the performance impact of local state changes and obscuring normal lifecycle contracts. Prefer a targeted scheduling mechanism and use global ticks only for justified integrations.

**Hinglish:** ApplicationRef.tick poori application synchronization ka scope bada deta hai. Local state ke liye global manual tick ki jagah targeted supported notification use karo.

[↑ Back to question index](#question-index)

### Q172

**A third-party widget imports ZoneJS assumptions but the app is zoneless. What is your test plan?**

**Level:** Scenario · [Expanded answer in chapter](questions/07-change-detection.md#q172)

**English:** Run widget mounting, interactions and asynchronous callback cases in zoneless mode. Bridge state updates through signals/public notifications and ensure teardown. If unsupported, isolate or replace the widget rather than blindly patching global behavior.

**Hinglish:** ZoneJS-dependent widget ko zoneless environment mein mount, events aur async callbacks test karo. Signal bridge aur teardown ensure karo; unsupported widget isolate ya replace karo.

[↑ Back to question index](#question-index)

### Q173

**Why should tests not always call fixture.detectChanges after every assignment?**

**Level:** Advanced · [Expanded answer in chapter](questions/07-change-detection.md#q173)

**English:** That can conceal missing real-life notification paths. Tests simulating production interactions should await normal stabilization when relevant; explicit checks are useful for controlled unit scenarios, not proof of real scheduling.

**Hinglish:** Har assignment ke baad fixture.detectChanges karne se real notification bug hide ho sakta hai. Production-like interaction test mein normal stabilization ka wait karo.

[↑ Back to question index](#question-index)

### Q174

**A component with OnPush has an observable updated in a service but stale DOM. How would you fix it?**

**Level:** Scenario · [Expanded answer in chapter](questions/07-change-detection.md#q174)

**English:** Bind its stream through AsyncPipe or convert to a lifecycle-managed signal, or explicitly mark when receiving manual subscriptions. Avoid passing a mutated object with the same input reference as the only notification.

**Practical example (illustrative excerpt)**

```html
@if (profile$ | async; as profile) {
  <p>{{ profile.name }}</p>
}
```

**Expected behavior:** OnPush can react to AsyncPipe emissions.

**Hinglish:** Service Observable emit kar raha hai lekin view stale hai to AsyncPipe, toSignal ya manual subscription mein marking use karo. Same object mutation par depend mat karo.

**Example samjho:** Manual detectChanges ke bina stream value display ho sakti hai.

[↑ Back to question index](#question-index)

### Q175

**What criteria justify optimizing an individual view's change detection?**

**Level:** Advanced · [Expanded answer in chapter](questions/07-change-detection.md#q175)

**English:** Demonstrate repeated work or frame drops in a representative trace, identify measurable cause and compare before/after under equivalent load. Document state-consistency tradeoffs and regressions instead of treating OnPush as a guarantee of speed.

**Hinglish:** View detection optimize tab karo jab representative trace repeated work ya frame drops prove kare. Before/after same load mein compare aur consistency regression test karo.

[↑ Back to question index](#question-index)

## Answers · 08. Dependency injection and providers

### Q176

**What is dependency injection?**

**Level:** Beginner · [Expanded answer in chapter](questions/08-dependency-injection.md#q176)

**English:** An injector creates or locates services using declared tokens and provider rules. Classes consume dependencies rather than constructing every collaborator directly, enabling substitution and explicit lifetime management.

**Practical example (conceptual diagram)**

```text
Component → inject(CourseService) → nearest matching provider → service instance
```

**Expected behavior:** The consumer requests the dependency instead of constructing it.

**Hinglish:** DI mein class har dependency khud construct nahi karti; injector token aur provider rules se dependency resolve karta hai. Testing aur ownership dono easy hote hain.

**Example samjho:** Component service khud new nahi karta; injector supply karta hai.

[↑ Back to question index](#question-index)

### Q177

**What does providedIn root mean on an injectable service?**

**Level:** Beginner · [Expanded answer in chapter](questions/08-dependency-injection.md#q177)

**English:** It makes a provider available in the application root environment injector, normally yielding a shared instance per relevant app root. Tree shaking can remove unused injectable definitions.

**Practical example (illustrative excerpt)**

```typescript
@Injectable({ providedIn: 'root' })
export class CourseService {}
```

**Expected behavior:** The default root provider usually shares one instance within the application root injector.

**Hinglish:** providedIn:'root' root environment injector mein service available karta hai. Aam taur par ek app-root instance milta hai; unused definitions tree-shake ho sakti hain.

**Example samjho:** Root scope service instance app injector mein share hota hai.

[↑ Back to question index](#question-index)

### Q178

**What does inject() return?**

**Level:** Beginner · [Expanded answer in chapter](questions/08-dependency-injection.md#q178)

**English:** It resolves a token from the active injection context under optional modifier settings. It is a public alternative to constructor injection; calling it in an arbitrary later callback without an injection context fails.

**Hinglish:** inject(token) current injection context se dependency resolve karta hai. Baad mein arbitrary callback mein bina context invoke karoge to injection error aa sakta hai.

[↑ Back to question index](#question-index)

### Q179

**Which places provide a valid injection context?**

**Level:** Intermediate · [Expanded answer in chapter](questions/08-dependency-injection.md#q179)

**English:** Constructors and class field initializers of Angular-created types, provider factories, and callbacks explicitly run in an injection context are typical examples. A method invoked asynchronously later does not inherit the old context automatically.

**Hinglish:** Angular-created class constructor, field initializer aur provider factory injection context de sakte hain. Async continuation purana context automatically inherit nahi karti.

[↑ Back to question index](#question-index)

### Q180

**What is InjectionToken used for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/08-dependency-injection.md#q180)

**English:** It identifies a runtime dependency whose shape may be an erased TypeScript interface, primitive or function. Its generic type helps consumers, while identity is determined by the token object.

**Practical example (illustrative excerpt)**

```typescript
const API_URL = new InjectionToken<string>('API_URL');
const providers = [{ provide: API_URL, useValue: '/api' }];
```

**Expected behavior:** Injecting API_URL resolves the configured string.

**Hinglish:** InjectionToken runtime identifier hai, jise erased interface ya configuration type ke saath typed bana sakte hain. Token ka object identity resolution decide karta hai.

**Example samjho:** Interface ki jagah runtime token DI key banta hai.

[↑ Back to question index](#question-index)

### Q181

**What is useValue in a provider?**

**Level:** Intermediate · [Expanded answer in chapter](questions/08-dependency-injection.md#q181)

**English:** It supplies an existing value for a token, often immutable configuration or a test double. It does not call a constructor/factory; treat shared object mutation as a deliberate policy.

**Practical example (exercise excerpt)**

```typescript
import { InjectionToken } from '@angular/core';
const API_ORIGIN = new InjectionToken<string>('API_ORIGIN');
const providers = [
  { provide: API_ORIGIN, useValue: 'https://api.example.invalid' },
];
```

**Expected behavior:** The token resolves the already-created string. See [DI exercise and tests](examples/providers.ts).

**Hinglish:** useValue existing value ko provider banata hai: configuration ya test double jaise. Factory/constructor call nahi hoti; mutable shared object ki policy clear rakho.

**Example samjho:** useValue ko factory invoke karne ki zaroorat nahi.

[↑ Back to question index](#question-index)

### Q182

**What is useClass in a provider?**

**Level:** Intermediate · [Expanded answer in chapter](questions/08-dependency-injection.md#q182)

**English:** It resolves a token using the specified class implementation. The target class can have dependencies resolved by DI; substitution helps swap implementations without modifying consumers.

**Practical example (illustrative excerpt)**

```typescript
const providers = [{ provide: Logger, useClass: ConsoleLogger }];
```

**Expected behavior:** Requests for Logger use the configured implementation class.

**Hinglish:** useClass token ki dependency specified class se instantiate karta hai. Implementation badal sakte ho bina consumer modify kiye; class ki dependencies DI se resolve hoti hain.

**Example samjho:** Token Logger hai, instance ConsoleLogger ka milta hai.

[↑ Back to question index](#question-index)

### Q183

**What is useExisting in a provider?**

**Level:** Intermediate · [Expanded answer in chapter](questions/08-dependency-injection.md#q183)

**English:** It aliases one token to an already provided token, preserving that provider's identity. Unlike using the same class twice with useClass, aliasing avoids accidentally constructing separate instances.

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

**Expected behavior:** Output: true; alias preserves identity. [Deterministic behavior test](examples/bilingual-snippets.test.ts).

**Hinglish:** useExisting ek token ko already registered token ka alias banata hai. useClass separately instance create kar sakta hai; alias same identity preserve karta hai.

**Example samjho:** Dono tokens se same instance resolve hota hai.

[↑ Back to question index](#question-index)

### Q184

**What is useFactory in a provider?**

**Level:** Intermediate · [Expanded answer in chapter](questions/08-dependency-injection.md#q184)

**English:** It computes a value through a factory, optionally using DI inside the factory context. It can select configuration-specific implementations; factories should have explicit, predictable resource ownership.

**Practical example (illustrative excerpt)**

```typescript
const providers = [{ provide: API_URL, useFactory: () => inject(Config).apiUrl }];
```

**Expected behavior:** The factory resolves the URL from another injected service.

**Hinglish:** useFactory context mein function call karke provider value banata hai. Environment-based implementation choose kar sakte ho, lifecycle aur resource ownership clear honi chahiye.

**Example samjho:** Factory valid injection context mein config se value bana sakti hai.

[↑ Back to question index](#question-index)

### Q185

**What does multi: true configure?**

**Level:** Intermediate · [Expanded answer in chapter](questions/08-dependency-injection.md#q185)

**English:** It aggregates multiple contributions for a token into an array, enabling plugin-like extension lists. Every provider for that token must follow compatible multi-provider semantics.

**Practical example (illustrative excerpt)**

```typescript
const providers = [
  { provide: HOOKS, useValue: 'audit', multi: true },
  { provide: HOOKS, useValue: 'metrics', multi: true },
];
```

**Expected behavior:** The multi token resolves an array of contributions.

**Hinglish:** multi:true ek token ke multiple contributions ko array mein aggregate karta hai. Us token ke providers compatible multi-provider configuration hone chahiye.

**Example samjho:** Multi providers ek token ke under array mein collect hote hain.

[↑ Back to question index](#question-index)

### Q186

**What is an environment injector?**

**Level:** Intermediate · [Expanded answer in chapter](questions/08-dependency-injection.md#q186)

**English:** It supplies providers scoped to an app or other environment such as routes, outside the element tree. Modern standalone application configuration defines root environment providers.

**Practical example (conceptual diagram)**

```text
Root EnvironmentInjector
 └─ Route EnvironmentInjector (feature-scoped providers)
     └─ Component element injector
```

**Expected behavior:** Angular searches element and environment hierarchies according to the request.

**Hinglish:** Environment injector element tree se bahar app ya route scope ke providers sambhalta hai. Standalone app config root environment providers define karta hai.

**Example samjho:** Route injector feature scope deta hai; component injector alag boundary hai.

[↑ Back to question index](#question-index)

### Q187

**What is an element injector?**

**Level:** Intermediate · [Expanded answer in chapter](questions/08-dependency-injection.md#q187)

**English:** It resolves providers associated with components/directives in the view hierarchy. A component-level provider can create per-instance state that descendants resolve through that injector hierarchy.

**Hinglish:** Element injector component/directive hierarchy ke providers resolve karta hai. Component-level provider per-instance state create kar sakta hai, descendants usko resolve karte hain.

[↑ Back to question index](#question-index)

### Q188

**When would a route provider be preferable to a root provider?**

**Level:** Intermediate · [Expanded answer in chapter](questions/08-dependency-injection.md#q188)

**English:** When a feature needs isolated configuration or state shared among its route subtree, route scope avoids a global service. Confirm lifecycle with routing behavior rather than assuming navigation always destroys every provider.

**Hinglish:** Feature-specific state/config ko route subtree tak limit karna ho to route provider useful hai. Navigation ke saath injector destruction automatic assume mat karo.

[↑ Back to question index](#question-index)

### Q189

**How do providers and viewProviders differ?**

**Level:** Intermediate · [Expanded answer in chapter](questions/08-dependency-injection.md#q189)

**English:** Both configure component-related DI, but viewProviders are intended for view children and are not available to projected content through the same visibility rule. Choose deliberately based on the component contract.

**Hinglish:** providers aur viewProviders component-level DI configure karte hain. viewProviders view children ke liye visibility rakhte hain, projected content ko wohi access rule nahi milta.

[↑ Back to question index](#question-index)

### Q190

**How does optional injection behave?**

**Level:** Intermediate · [Expanded answer in chapter](questions/08-dependency-injection.md#q190)

**English:** With the optional setting, missing tokens resolve to null instead of throwing a missing-provider error. The consumer must handle the absent dependency explicitly.

**Practical example (illustrative excerpt)**

```typescript
const logger = inject(LOGGER, { optional: true });
logger?.log('Ready');
```

**Expected behavior:** An absent optional provider returns null instead of throwing.

**Hinglish:** optional injection mein missing token par error ke badle null milta hai. Consumer ko absent dependency explicitly handle karni padegi.

**Example samjho:** Optional token missing ho to null; guard ke saath use karo.

[↑ Back to question index](#question-index)

### Q191

**What does self injection restrict?**

**Level:** Intermediate · [Expanded answer in chapter](questions/08-dependency-injection.md#q191)

**English:** It restricts lookup to the current injector. Use it when a dependency must be explicitly supplied at that boundary rather than accidentally inherited from a parent.

**Practical example (illustrative excerpt)**

```typescript
const local = inject(Settings, { self: true, optional: true });
```

**Expected behavior:** Only the current injector participates in this lookup.

**Hinglish:** self lookup ko current injector tak limit karta hai. Jab dependency explicitly isi boundary par register honi chahiye tab parent fallback rok sakte ho.

**Example samjho:** self lookup current injector tak limited hai.

[↑ Back to question index](#question-index)

### Q192

**What does skipSelf do?**

**Level:** Intermediate · [Expanded answer in chapter](questions/08-dependency-injection.md#q192)

**English:** It starts resolution at the parent rather than the current injector. It is useful for hierarchical extension patterns and avoiding an immediate local override.

**Practical example (illustrative excerpt)**

```typescript
const parent = inject(Settings, { skipSelf: true });
```

**Expected behavior:** The lookup starts above the current injector.

**Hinglish:** skipSelf lookup current injector ke badle parent se start karta hai. Local override ke bina parent implementation resolve karna ho to useful hai.

**Example samjho:** skipSelf current injector bypass karta hai.

[↑ Back to question index](#question-index)

### Q193

**What does host injection constrain?**

**Level:** Advanced · [Expanded answer in chapter](questions/08-dependency-injection.md#q193)

**English:** It places a host-boundary restriction on the search within the relevant element injector context. Its details depend on view boundaries; avoid treating it as a general app-wide provider lookup modifier.

**Hinglish:** host option relevant element injector search ko host boundary tak constrain karta hai. View/host hierarchy samjho, ise generic application injector limit mat mano.

[↑ Back to question index](#question-index)

### Q194

**What is runInInjectionContext useful for?**

**Level:** Advanced · [Expanded answer in chapter](questions/08-dependency-injection.md#q194)

**English:** It establishes a specified injector context while a synchronous function executes. The context does not persist across arbitrary await continuations; resolve dependencies before the asynchronous boundary.

**Practical example (illustrative excerpt)**

```typescript
runInInjectionContext(injector, () => {
  const api = inject(Api);
  api.load();
});
```

**Expected behavior:** The synchronous callback has a valid injection context.

**Hinglish:** runInInjectionContext specified injector context mein synchronous function chala sakta hai. Await ke baad context persist nahi hota, dependencies pehle resolve karo.

**Example samjho:** Callback ke synchronous part mein inject valid hai.

[↑ Back to question index](#question-index)

### Q195

**What is DestroyRef in dependency injection?**

**Level:** Intermediate · [Expanded answer in chapter](questions/08-dependency-injection.md#q195)

**English:** It allows registering teardown callbacks attached to the scope where it is injected. Use it when an API must clean up listeners or subscriptions without requiring inheritance or a lifecycle method.

**Practical example (illustrative excerpt)**

```typescript
const ref = inject(DestroyRef);
ref.onDestroy(() => connection.close());
```

**Expected behavior:** Cleanup follows the injection context's destruction.

**Hinglish:** DestroyRef current injected scope ke destruction par callbacks run karata hai. Inheritance ya hook ke bina setup ke paas listener/subscription cleanup attach karo.

**Example samjho:** DestroyRef scope destroy par resource close karta hai.

[↑ Back to question index](#question-index)

### Q196

**How do environment initializers differ from lazy service construction?**

**Level:** Intermediate · [Expanded answer in chapter](questions/08-dependency-injection.md#q196)

**English:** Initializers run at defined initialization stages, whereas normal services may only be created when first requested. Choose the documented application initialization APIs when startup must await necessary configuration.

**Hinglish:** Environment initializers defined startup stages mein run hote hain; normal service first injection tak lazy reh sakti hai. Required async startup configuration ke liye matching app initializer API use karo.

[↑ Back to question index](#question-index)

### Q197

**Why might two components receive different instances of a service?**

**Level:** Scenario · [Expanded answer in chapter](questions/08-dependency-injection.md#q197)

**English:** One or both may declare local providers that shadow the root provider. Inspect where the token is registered, route injector scope, and whether distinct class providers accidentally instantiate separate objects.

**Hinglish:** Do components alag service instances paa rahe hain to local providers aur route injectors check karo. Separate useClass registrations bhi independent instances bana sakti hain.

[↑ Back to question index](#question-index)

### Q198

**A provider tries to inject a service inside setTimeout. Why does it fail?**

**Level:** Scenario · [Expanded answer in chapter](questions/08-dependency-injection.md#q198)

**English:** The callback runs after the original injection context has ended. Resolve the service during initialization and capture it; otherwise explicitly establish a supported context when warranted.

**Hinglish:** setTimeout callback factory ke original injection context ke baad chalta hai. Dependency initialization mein inject karke capture karo; zarurat par documented context establish karo.

[↑ Back to question index](#question-index)

### Q199

**How can circular dependencies between services be removed?**

**Level:** Advanced · [Expanded answer in chapter](questions/08-dependency-injection.md#q199)

**English:** Extract shared logic into a lower-level service or dependency token, move orchestration to a coordinator and avoid bidirectional constructor calls. Lazy lookup may postpone creation but does not solve the design cycle.

**Hinglish:** Circular service dependency mein shared lower-level logic extract karo ya coordinator use karo. Lazy resolve se symptom delay ho sakta hai, bidirectional design problem solve nahi.

[↑ Back to question index](#question-index)

### Q200

**How can a test replace an API service without changing the component?**

**Level:** Scenario · [Expanded answer in chapter](questions/08-dependency-injection.md#q200)

**English:** Provide a test double under the same public token in TestBed or use an override API before creation. Keep the contract compatible and test behavior rather than reaching through unrelated private instances.

**Hinglish:** TestBed mein original token ko contract-compatible fake/spy provider se replace karo. Component banane se pehle override karo aur public behavior assert karo.

[↑ Back to question index](#question-index)

## Answers · 09. RxJS fundamentals and operators

### Q201

**What is an Observable?**

**Level:** Beginner · [Expanded answer in chapter](questions/09-rxjs-basics.md#q201)

**English:** It models a source of values and terminal notifications over time. Subscription starts observation and may start work depending on the producer; teardown can release resources when unsubscribed.

**Practical example (conceptual diagram)**

```text
Observable → subscribe → next(value)* → complete OR error
                        unsubscribe cancels observation
```

**Expected behavior:** An observable may deliver multiple values before termination.

**Hinglish:** Observable values aur terminal error/complete notifications ka source model karta hai. Subscription work start kar sakti hai aur unsubscribe teardown enable karta hai.

**Example samjho:** Observable multiple emissions aur terminal event support karta hai.

[↑ Back to question index](#question-index)

### Q202

**How is an Observable different from a Promise?**

**Level:** Beginner · [Expanded answer in chapter](questions/09-rxjs-basics.md#q202)

**English:** A promise settles once and normally represents already-started asynchronous work. An observable can emit multiple values, may defer work until subscription, and offers explicit teardown.

**Hinglish:** Promise ek baar settle hota hai aur work aam taur par pehle shuru ho chuka hota hai. Observable multiple emissions, lazy execution aur subscription cleanup support karta hai.

[↑ Back to question index](#question-index)

### Q203

**What is a cold observable?**

**Level:** Beginner · [Expanded answer in chapter](questions/09-rxjs-basics.md#q203)

**English:** Each subscription commonly creates its own execution, so subscribing twice may duplicate work. HttpClient requests are cold by default; deliberately share when one execution should serve multiple consumers.

**Practical example (illustrative excerpt)**

```typescript
import { defer, of } from 'rxjs';
let executions = 0;
const cold$ = defer(() => {
  executions++;
  return of('value');
});
cold$.subscribe();
cold$.subscribe();
console.log(executions);
```

**Expected behavior:** Output: 2; each subscription executes the factory. [Deterministic behavior test](examples/bilingual-snippets.test.ts).

**Hinglish:** Cold Observable mein har subscriber independent execution paa sakta hai. HttpClient request ko do baar subscribe karoge to duplicate call ho sakti hai.

**Example samjho:** Cold request do subscriptions se duplicate ho sakti hai.

[↑ Back to question index](#question-index)

### Q204

**What is a hot observable?**

**Level:** Beginner · [Expanded answer in chapter](questions/09-rxjs-basics.md#q204)

**English:** The producer's lifetime is not tied to each individual subscriber, for example a shared event subject. Late subscribers may miss earlier values unless the source retains or replays them.

**Hinglish:** Hot producer ka lifetime individual subscription se independent ho sakta hai, jaise event stream. Late subscriber ko purani values nahi milengi jab tak replay configured na ho.

[↑ Back to question index](#question-index)

### Q205

**What is a Subject?**

**Level:** Beginner · [Expanded answer in chapter](questions/09-rxjs-basics.md#q205)

**English:** A Subject is both observer and observable, allowing explicit next/error/complete and multicasting to subscribed observers. Keep writable subjects private when exposing feature state.

**Practical example (illustrative excerpt)**

```typescript
const event$ = new Subject<string>();
event$.subscribe(console.log);
event$.next('saved');
```

**Expected behavior:** The existing subscriber receives saved.

**Hinglish:** Subject observer bhi hai aur Observable bhi: next/error/complete se subscribers ko notify karta hai. Feature ka writable Subject private rakhna achcha contract hai.

**Example samjho:** Subject current subscribers ko value broadcast karta hai.

[↑ Back to question index](#question-index)

### Q206

**How does BehaviorSubject differ from Subject?**

**Level:** Intermediate · [Expanded answer in chapter](questions/09-rxjs-basics.md#q206)

**English:** It stores an initial/current value and immediately emits it to new subscribers while active. The current value is useful for state streams; do not assume every subscriber should be allowed to call next.

**Practical example (illustrative excerpt)**

```typescript
import { BehaviorSubject } from 'rxjs';
const status = new BehaviorSubject('idle');
status.next('ready');
status.subscribe((value) => console.log(value));
```

**Expected behavior:** Output: ready, because a new subscriber receives current state. [Deterministic behavior test](examples/bilingual-snippets.test.ts).

**Hinglish:** BehaviorSubject current/initial value rakhta hai aur active state mein naye subscriber ko immediately emit karta hai. Public consumers ko direct next access dena zaroori nahi.

**Example samjho:** Latest stored value immediately milti hai.

[↑ Back to question index](#question-index)

### Q207

**How is ReplaySubject different from BehaviorSubject?**

**Level:** Intermediate · [Expanded answer in chapter](questions/09-rxjs-basics.md#q207)

**English:** It retains previously emitted values within a configured buffer size and time window and replays them to late subscribers, without requiring an initial value. Configure bounded retention rather than accepting an indefinitely growing buffer.

**Practical example (illustrative excerpt)**

```typescript
const history = new ReplaySubject<number>(2);
history.next(1);
history.next(2);
history.next(3);
history.subscribe(console.log);
```

**Expected behavior:** The late subscriber receives 2 and 3.

**Hinglish:** ReplaySubject configured count aur time window tak previous emitted values replay karta hai; initial value required nahi. Buffer bound karo taaki memory grow na ho.

**Example samjho:** ReplaySubject last buffered values late subscriber ko deta hai.

[↑ Back to question index](#question-index)

### Q208

**When would AsyncSubject be useful?**

**Level:** Intermediate · [Expanded answer in chapter](questions/09-rxjs-basics.md#q208)

**English:** It emits the most recent value only when the source completes, if a value exists. It models completion-dependent final results differently from continuously updating state.

**Practical example (illustrative excerpt)**

```typescript
const result = new AsyncSubject<number>();
result.subscribe(console.log);
result.next(1);
result.next(2);
result.complete();
```

**Expected behavior:** Only 2 is emitted, on completion.

**Hinglish:** AsyncSubject source complete hone par last emitted value deta hai, agar value exist karti hai. Continuous UI state ke bajay final completed result ke liye useful.

**Example samjho:** AsyncSubject complete hone par last value deta hai.

[↑ Back to question index](#question-index)

### Q209

**What is the role of pipe()?**

**Level:** Intermediate · [Expanded answer in chapter](questions/09-rxjs-basics.md#q209)

**English:** It composes operators into a new observable without mutating the original source. Each operator transforms or manages notifications and subscription lifecycles.

**Practical example (illustrative excerpt)**

```typescript
of(1, 2, 3)
  .pipe(map((n) => n * 10))
  .subscribe(console.log);
```

**Expected behavior:** The output is 10, 20, 30.

**Hinglish:** pipe operators compose karke naya Observable banata hai. Source mutate nahi hota; transformations aur subscription lifecycle operators decide karte hain.

**Example samjho:** pipe operators chain karke source transform karta hai.

[↑ Back to question index](#question-index)

### Q210

**How do map and tap differ?**

**Level:** Intermediate · [Expanded answer in chapter](questions/09-rxjs-basics.md#q210)

**English:** map transforms each value into a new output value; tap performs intended side effects while leaving the stream's values unchanged. Avoid mutation inside tap when consumers expect immutable objects.

**Practical example (illustrative excerpt)**

```typescript
of(2)
  .pipe(
    tap((n) => console.log('before', n)),
    map((n) => n * 3),
  )
  .subscribe(console.log);
```

**Expected behavior:** Logs before 2 and then 6; tap does not transform the value.

**Hinglish:** map value transform karta hai, tap side effect ke liye hai aur stream value pass through karta hai. tap ke andar shared object mutate mat karo.

**Example samjho:** tap logging karta hai, map value transform karta hai.

[↑ Back to question index](#question-index)

### Q211

**What does filter do?**

**Level:** Intermediate · [Expanded answer in chapter](questions/09-rxjs-basics.md#q211)

**English:** It passes only values accepted by a predicate. A type-guard predicate can narrow output types, useful before mapping optional values.

**Practical example (illustrative excerpt)**

```typescript
of(1, 2, 3, 4)
  .pipe(filter((n) => n % 2 === 0))
  .subscribe(console.log);
```

**Expected behavior:** Only 2 and 4 are emitted.

**Hinglish:** filter predicate true hone wali values hi pass karta hai. Type guard predicate se result type bhi narrow ho sakta hai, jaise undefined values hataana.

**Example samjho:** filter condition true wali values pass karta hai.

[↑ Back to question index](#question-index)

### Q212

**How do take and first differ?**

**Level:** Intermediate · [Expanded answer in chapter](questions/09-rxjs-basics.md#q212)

**English:** take(n) completes after at most n values; first selects the first matching value and may error if the source completes without one unless a default is supplied.

**Practical example (illustrative excerpt)**

```typescript
EMPTY.pipe(take(1)).subscribe({ complete: () => console.log('done') });
EMPTY.pipe(first()).subscribe({ error: (e) => console.log(e.name) });
```

**Expected behavior:** take completes without value; first reports EmptyError.

**Hinglish:** take(n) maximum n emissions ke baad complete karta hai. first matching value leta hai aur empty completion par default na ho to error de sakta hai.

**Example samjho:** Empty stream par take complete, first default na ho to error.

[↑ Back to question index](#question-index)

### Q213

**What is distinctUntilChanged useful for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/09-rxjs-basics.md#q213)

**English:** It suppresses adjacent equal emissions, commonly reducing duplicated search queries. It does not remove all historical duplicates; customize comparison carefully for object values.

**Practical example (illustrative excerpt)**

```typescript
of(1, 1, 2, 2, 1).pipe(distinctUntilChanged()).subscribe(console.log);
```

**Expected behavior:** Output is 1, 2, 1; only adjacent duplicates are suppressed.

**Hinglish:** distinctUntilChanged sirf consecutive equal emissions suppress karta hai, history ke sab duplicates nahi. Object equality comparator carefully define karo.

**Example samjho:** Same consecutive value skip hoti hai, nonconsecutive nahi.

[↑ Back to question index](#question-index)

### Q214

**How does scan differ from reduce?**

**Level:** Intermediate · [Expanded answer in chapter](questions/09-rxjs-basics.md#q214)

**English:** scan emits accumulated state as inputs arrive, while reduce emits its final accumulator when the source completes. A long-lived UI stream usually needs scan rather than awaiting completion.

**Practical example (illustrative excerpt)**

```typescript
import { of, scan, reduce } from 'rxjs';
of(2, 3, 4)
  .pipe(scan((sum, n) => sum + n, 0))
  .subscribe(console.log);
of(2, 3, 4)
  .pipe(reduce((sum, n) => sum + n, 0))
  .subscribe(console.log);
```

**Expected behavior:** scan emits 2, 5, 9; reduce emits 9 once. [Deterministic behavior test](examples/bilingual-snippets.test.ts).

**Hinglish:** scan har input ke saath accumulated value emit karta hai; reduce final result source complete hone par deta hai. Long-lived UI state mein scan useful hai.

**Example samjho:** Running total aur final total ka difference.

[↑ Back to question index](#question-index)

### Q215

**What is startWith?**

**Level:** Intermediate · [Expanded answer in chapter](questions/09-rxjs-basics.md#q215)

**English:** It prepends specified initial emissions per subscription, allowing a view to show an initial state or a combineLatest group to emit after all sources provide values.

**Practical example (illustrative excerpt)**

```typescript
of('loaded').pipe(startWith('loading')).subscribe(console.log);
```

**Expected behavior:** Outputs loading before loaded.

**Hinglish:** startWith har subscription mein specified initial emissions prepend karta hai. Loading state ya combineLatest ko required starting value dene ke liye useful.

**Example samjho:** startWith initial emission deta hai.

[↑ Back to question index](#question-index)

### Q216

**What is debounceTime used for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/09-rxjs-basics.md#q216)

**English:** It waits for a quiet period and emits the latest value in a burst. It suits type-ahead input; use another timing operator if periodic updates are needed during uninterrupted activity.

**Practical example (conceptual diagram)**

```text
time(ms):   0    100    200                   500
keystrokes: a     ab     abc
debounce 300:                                  abc
```

**Expected behavior:** Only the final value emits after 300 ms of silence.

**Hinglish:** debounceTime quiet duration ke baad latest value emit karta hai. Type-ahead ke liye fit, par continuously moving events mein periodic update chahiye to different timing operator choose karo.

**Example samjho:** Typing rukne ke 300 ms baad last query emit hoti hai.

[↑ Back to question index](#question-index)

### Q217

**How does throttleTime differ from debounceTime?**

**Level:** Intermediate · [Expanded answer in chapter](questions/09-rxjs-basics.md#q217)

**English:** Throttle limits emissions during windows according to leading/trailing settings; debounce waits for silence. Choose based on interaction requirements, not simply reducing event counts.

**Practical example (conceptual diagram)**

```text
events:       a  b  c    d
throttle:     a          d  (default leading window)
debounce:           c        d  (after quiet periods)
```

**Expected behavior:** Throttle limits leading emissions; debounce waits for silence.

**Hinglish:** throttleTime window ke andar leading/trailing rules se emissions limit karta hai. debounce silence ka wait karta hai; UX ke hisaab se selection karo.

**Example samjho:** Throttle interval mein limit karta hai; debounce typing rukne ka wait.

[↑ Back to question index](#question-index)

### Q218

**What does auditTime do?**

**Level:** Intermediate · [Expanded answer in chapter](questions/09-rxjs-basics.md#q218)

**English:** It emits the latest value after a time window starting in response to a value. It can cap rapid UI updates while still letting the latest observed position be delivered.

**Hinglish:** auditTime value aane par time window shuru karta hai, phir latest observed value emit karta hai. Frequent scroll/position updates limit karne mein useful.

[↑ Back to question index](#question-index)

### Q219

**Why use finalize?**

**Level:** Intermediate · [Expanded answer in chapter](questions/09-rxjs-basics.md#q219)

**English:** It invokes cleanup when an observable completes, errors or is unsubscribed. Use it for lifecycle-bound bookkeeping; be careful with independent requests sharing a single loading flag.

**Practical example (illustrative excerpt)**

```typescript
of(1)
  .pipe(finalize(() => console.log('cleanup')))
  .subscribe(console.log);
```

**Expected behavior:** Logs 1 and then cleanup on termination.

**Hinglish:** finalize completion, error aur unsubscription par cleanup chalata hai. Independent requests shared loading flag use kar rahe hon to counter/ownership carefully manage karo.

**Example samjho:** finalize termination ya unsubscribe par cleanup karta hai.

[↑ Back to question index](#question-index)

### Q220

**What is the purpose of catchError?**

**Level:** Intermediate · [Expanded answer in chapter](questions/09-rxjs-basics.md#q220)

**English:** It transforms an error into a replacement observable or rethrows it. Placement determines how much of a larger composed stream ends; inner handling can let future user events continue.

**Practical example (illustrative excerpt)**

```typescript
throwError(() => new Error('offline'))
  .pipe(catchError(() => of('fallback')))
  .subscribe(console.log);
```

**Expected behavior:** The error is replaced with fallback.

**Hinglish:** catchError failing stream ko replacement Observable mein map ya error rethrow karta hai. Outer/inner placement determine karti hai ki future actions continue honge ya nahi.

**Example samjho:** catchError alternate Observable return karta hai.

[↑ Back to question index](#question-index)

### Q221

**A search stream stops permanently after one request fails. What might be wrong?**

**Level:** Scenario · [Expanded answer in chapter](questions/09-rxjs-basics.md#q221)

**English:** catchError may be outside the request-flattening operator, completing the outer stream after the fallback. Handle recoverable errors in each inner request and keep the outer interaction stream alive.

**Practical example (exercise excerpt)**

```typescript
import { Subject, defer, of, switchMap, catchError } from 'rxjs';
const input$ = new Subject<string>();
input$
  .pipe(
    switchMap((q) =>
      defer(() => {
        if (q === 'bad') throw Error('failure');
        return of(q);
      }).pipe(catchError(() => of('try again'))),
    ),
  )
  .subscribe(console.log);
input$.next('bad');
input$.next('Angular');
```

**Expected behavior:** Output: try again, then Angular. See [tested search implementation](examples/search.ts). [Deterministic behavior test](examples/bilingual-snippets.test.ts).

**Hinglish:** Ek request fail hone par outer stream permanently complete ho jaye to catchError placement check karo. Recoverable error ko inner request mein handle karo.

**Example samjho:** Inner error handle hone ke baad search stream alive rehti hai.

[↑ Back to question index](#question-index)

### Q222

**How does an RxJS Subscription end?**

**Level:** Intermediate · [Expanded answer in chapter](questions/09-rxjs-basics.md#q222)

**English:** Completion and error terminate it, while explicit unsubscribe invokes teardown without emitting a completion notification to that observer. Manage long-lived streams with lifecycle cleanup.

**Hinglish:** Complete/error subscription terminate karte hain. Explicit unsubscribe teardown chalata hai, observer ko complete notification emit nahi karta.

[↑ Back to question index](#question-index)

### Q223

**What is takeUntilDestroyed for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/09-rxjs-basics.md#q223)

**English:** Angular's RxJS interop operator completes observation when the relevant DestroyRef is destroyed. Use it for manual component-owned subscriptions and pass a DestroyRef explicitly outside an active injection context.

**Practical example (illustrative excerpt)**

```typescript
// Inside a component injection context
this.events$.pipe(takeUntilDestroyed()).subscribe((event) => this.handle(event));
```

**Expected behavior:** The subscription completes when its context is destroyed.

**Hinglish:** takeUntilDestroyed relevant DestroyRef destruction par observation complete karta hai. Injection context na ho to DestroyRef explicitly pass karo, manual component subscription ke liye useful hai.

**Example samjho:** Component destroy par subscription automatically end hoti hai.

[↑ Back to question index](#question-index)

### Q224

**Why not convert all observables into promises?**

**Level:** Advanced · [Expanded answer in chapter](questions/09-rxjs-basics.md#q224)

**English:** Doing so discards multi-emission behavior, synchronous cancellation handles and operator composition. Use firstValueFrom or lastValueFrom only when a one-value or completion-based contract is intentional and bounded.

**Hinglish:** Promise conversion se multi-emission values, cancellation handle aur operator composition lose ho sakte hain. Bounded first/final value contract ho tab firstValueFrom/lastValueFrom use karo.

[↑ Back to question index](#question-index)

### Q225

**A shared BehaviorSubject stays alive after leaving a feature. Is it necessarily a leak?**

**Level:** Scenario · [Expanded answer in chapter](questions/09-rxjs-basics.md#q225)

**English:** No: lifecycle depends on ownership and retained references. Investigate subscriptions, timers and captured resources; a deliberate root service may live for the app, while local consumers must release themselves.

**Hinglish:** Root service BehaviorSubject ka app-lifetime hona automatic memory leak nahi. Actual retained subscriptions, timers aur resources inspect karo; local consumers destroy par unsubscribe karein.

[↑ Back to question index](#question-index)

## Answers · 10. RxJS concurrency, sharing and debugging

### Q226

**When is switchMap a suitable choice?**

**Level:** Intermediate · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q226)

**English:** It subscribes to the newest inner observable and unsubscribes the previous one. This matches type-ahead results where old queries are irrelevant; it may be inappropriate for writes that must all finish.

**Practical example (exercise excerpt)**

```typescript
import { Subject, delay, of, switchMap } from 'rxjs';
const query$ = new Subject<string>();
query$.pipe(switchMap((q) => of(q).pipe(delay(100)))).subscribe(console.log);
query$.next('old');
query$.next('new');
```

**Expected behavior:** Only new is emitted after the delay. See [virtual-time cancellation test](examples/search.test.ts).

**Hinglish:** switchMap newer query par previous inner subscription cancel karta hai. Type-ahead mein latest result chahiye; har write complete karni ho to ye wrong choice ho sakta hai.

**Example samjho:** Purani inner subscription cancel hoti hai.

[↑ Back to question index](#question-index)

### Q227

**When is concatMap a suitable choice?**

**Level:** Intermediate · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q227)

**English:** It processes inner observables sequentially in input order, providing a controlled queue. A long-lived or non-completing inner stream can block subsequent items, so bound work appropriately.

**Practical example (illustrative excerpt)**

```typescript
of(1, 2)
  .pipe(concatMap((n) => of(n * 10).pipe(delay(10))))
  .subscribe(console.log);
```

**Expected behavior:** Outputs 10 then 20; inner streams are queued in order.

**Hinglish:** concatMap inner operations input order mein sequentially process karta hai. Ek non-completing request poori queue block kar sakti hai, time/size bounds define karo.

**Example samjho:** concatMap har inner complete hone ke baad next start karta hai.

[↑ Back to question index](#question-index)

### Q228

**When is mergeMap a suitable choice?**

**Level:** Intermediate · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q228)

**English:** It runs multiple inner subscriptions concurrently, with optional concurrency limiting. Results can arrive out of order; use it for independent work rather than order-sensitive writes.

**Practical example (illustrative excerpt)**

```typescript
of(1, 2)
  .pipe(mergeMap((n) => of(n).pipe(delay(n === 1 ? 30 : 5))))
  .subscribe(console.log);
```

**Expected behavior:** Likely emits 2 before 1 because both run concurrently.

**Hinglish:** mergeMap multiple inner tasks parallel concurrency mein subscribe karta hai. Completion out of order ho sakti hai; independent work mein useful, strict order writes mein nahi.

**Example samjho:** mergeMap parallel work allow karta hai; order guaranteed nahi.

[↑ Back to question index](#question-index)

### Q229

**When is exhaustMap a suitable choice?**

**Level:** Intermediate · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q229)

**English:** It ignores new source emissions while an active inner observable runs. It can suppress repeated form submits during a request, but ignored actions should be intentional and visible to users.

**Practical example (conceptual diagram)**

```text
clicks:    a b c      d
inner a:   |---------|
inner d:             |----|
accepted:  a          d
```

**Expected behavior:** Clicks b and c are ignored while the first inner operation is active.

**Hinglish:** exhaustMap active request ke dauran naye emissions ignore karta hai. Repeated submit click rok sakta hai, par ignored user action ka UX clear hona chahiye.

**Example samjho:** Active operation ke beech exhaustMap new trigger ignore karta hai.

[↑ Back to question index](#question-index)

### Q230

**How can combineLatest derive a view model?**

**Level:** Intermediate · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q230)

**English:** It emits tuples when any source changes after each source has emitted at least once. Add meaningful initial values where a source may otherwise never produce a value.

**Practical example (illustrative excerpt)**

```typescript
import { BehaviorSubject, combineLatest } from 'rxjs';
const term$ = new BehaviorSubject('angular');
const page$ = new BehaviorSubject(1);
combineLatest([term$, page$]).subscribe(console.log);
page$.next(2);
```

**Expected behavior:** Output: ['angular',1], then ['angular',2]. [Deterministic behavior test](examples/bilingual-snippets.test.ts).

**Hinglish:** combineLatest sab sources ke at least ek value emit karne ke baad kisi bhi source change par latest combined tuple deta hai. Missing initial value se UI ruk sakti hai.

**Example samjho:** Dono sources initialize hone ke baad latest combination milta hai.

[↑ Back to question index](#question-index)

### Q231

**What is forkJoin designed for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q231)

**English:** It waits for every source to complete and emits one result with each source's latest value, provided each emitted at least once. In RxJS 7 an empty-completing input prevents a combined emission; a non-completing stream prevents the result, and an error normally terminates the combined operation.

**Practical example (illustrative excerpt)**

```typescript
forkJoin({ user: of('Asha'), count: of(1, 2) }).subscribe(console.log);
```

**Expected behavior:** Emits once with user Asha and count 2, after completion.

**Hinglish:** forkJoin sab sources complete hone ke baad latest values ek baar emit karta hai. RxJS 7 mein empty completion result rok sakti hai, infinite stream bhi wait karwati hai.

**Example samjho:** forkJoin completed sources ki last values combine karta hai.

[↑ Back to question index](#question-index)

### Q232

**What does zip do in comparison with combineLatest?**

**Level:** Intermediate · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q232)

**English:** zip matches corresponding emissions by index, potentially buffering faster inputs. combineLatest combines the latest available value per input whenever one changes; select based on domain semantics.

**Practical example (illustrative excerpt)**

```typescript
zip(of(1, 2), of('a', 'b', 'c')).subscribe(console.log);
```

**Expected behavior:** Emits [1,'a'] and [2,'b']; the unpaired c is unused.

**Hinglish:** zip corresponding emission numbers match karta hai aur fast stream values buffer kar sakta hai. combineLatest har change par latest values combine karta hai.

**Example samjho:** zip emission pairs position ke hisaab se banata hai.

[↑ Back to question index](#question-index)

### Q233

**What is withLatestFrom useful for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q233)

**English:** Only the primary source triggers new combined emissions, using the latest companion values after they have initialized. An example is a submit action paired with current filter state.

**Practical example (illustrative excerpt)**

```typescript
const settings$ = new BehaviorSubject('dark');
of('save').pipe(withLatestFrom(settings$)).subscribe(console.log);
```

**Expected behavior:** Emits ['save','dark'] when save fires.

**Hinglish:** withLatestFrom mein primary stream emission hi trigger hoti hai. Companion streams initialize ho chuki hon to submit ke waqt latest filters combine kar sakte ho.

**Example samjho:** Source event par latest settings attach hoti hain.

[↑ Back to question index](#question-index)

### Q234

**How does merge differ from concat?**

**Level:** Intermediate · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q234)

**English:** merge subscribes to sources concurrently and interleaves notifications; concat subscribes sequentially after each previous source completes. Both preserve each individual source's emission order.

**Practical example (illustrative excerpt)**

```typescript
concat(of('a', 'b'), of('c')).subscribe(console.log);
```

**Expected behavior:** The next source starts only after the first completes; output a,b,c.

**Hinglish:** merge concurrent source notifications interleave karta hai; concat source completion ke baad agle source ko subscribe karta hai. Individual source order preserve hota hai.

**Example samjho:** concat sequential subscribe karta hai, merge concurrent.

[↑ Back to question index](#question-index)

### Q235

**What is a multicast observable?**

**Level:** Intermediate · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q235)

**English:** It shares an underlying execution with multiple consumers. Operators such as share coordinate subscription/reference behavior; a Subject can also distribute explicit emissions.

**Hinglish:** Multicast Observable ek execution multiple consumers ke saath share karta hai. share operator subscription lifecycle manage karta hai; Subject explicit distribution bhi kar sakta hai.

[↑ Back to question index](#question-index)

### Q236

**What should be considered when using shareReplay?**

**Level:** Advanced · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q236)

**English:** Specify buffer size and refCount deliberately; sharing can prevent duplicate requests and replay latest values, but retained values or long-lived sources may consume memory. Define invalidation and reset policy for caches.

**Practical example (illustrative excerpt)**

```typescript
const cached$ = this.http
  .get('/api/catalog')
  .pipe(shareReplay({ bufferSize: 1, refCount: true }));
```

**Expected behavior:** Subscribers to the same instance share a request and replay the latest result; expiration needs explicit policy.

**Hinglish:** shareReplay cache latest values ko new subscriber tak la sakta hai. Buffer/refCount aur invalidation deliberately set karo, warna retained data ya long-lived work memory use karega.

**Example samjho:** Same shared instance request reuse karta hai; cache expiry alag handle karo.

[↑ Back to question index](#question-index)

### Q237

**Why can refCount matter for shared streams?**

**Level:** Advanced · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q237)

**English:** It determines whether a shared subscription with no downstream observers keeps running or disconnects according to operator configuration. Choose based on whether work must persist when all views leave.

**Hinglish:** refCount operator setup ke mutabik last subscriber chhodne par upstream disconnect kare ya keep running, ye control karta hai. Feature lifecycle ke hisaab se configure karo.

[↑ Back to question index](#question-index)

### Q238

**How do you use retry responsibly?**

**Level:** Intermediate · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q238)

**English:** Retry a bounded number of transient failures with suitable delay or backoff, and only repeat unsafe operations if idempotency is guaranteed. Authentication and validation failures generally require a different response.

**Practical example (illustrative excerpt)**

```typescript
this.http.get('/api/catalog').pipe(retry({ count: 2, delay: 1000 }));
```

**Expected behavior:** At most two retries occur after failure; retry only appropriate transient failures.

**Hinglish:** Retry transient failure par bounded attempts aur delay/backoff ke saath karo. Payment/order mutation server idempotency ke bina repeat mat karo; validation/auth errors alag handle karo.

**Example samjho:** Retry limited rakho aur transient safe request par use karo.

[↑ Back to question index](#question-index)

### Q239

**What does timeout provide for a stream?**

**Level:** Intermediate · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q239)

**English:** It reports a timeout or switches to a configured fallback when specified timing limits are missed. Combine it with user-friendly error states and cancel obsolete work; it does not fix the underlying server.

**Practical example (illustrative excerpt)**

```typescript
NEVER.pipe(timeout(3000)).subscribe({ error: (e) => console.log(e.name) });
```

**Expected behavior:** A non-emitting stream reports TimeoutError after the limit.

**Hinglish:** timeout timing condition exceed hone par error ya configured fallback deta hai. User-friendly failure aur cancellation manage karo; server ki actual problem automatic solve nahi hoti.

**Example samjho:** Emission na aaye to timeout wait end karta hai.

[↑ Back to question index](#question-index)

### Q240

**What is an RxJS scheduler?**

**Level:** Intermediate · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q240)

**English:** It controls when scheduled actions are executed, allowing timing and execution context to be modeled. It is not a parallel worker by itself; virtual scheduler tests can avoid unreliable real-time sleeps.

**Hinglish:** Scheduler actions ki timing control karta hai. Virtual TestScheduler predictable tests deta hai, lekin scheduler CPU work ko automatically background thread par nahi bhejta.

[↑ Back to question index](#question-index)

### Q241

**How do subscribeOn and observeOn differ?**

**Level:** Advanced · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q241)

**English:** subscribeOn schedules the subscription side of observable work, while observeOn schedules downstream notifications. Neither turns CPU-heavy processing into another thread automatically.

**Hinglish:** subscribeOn subscription process kis schedule par hoga control karta hai; observeOn downstream notifications schedule karta hai. Dono concurrency worker thread ka replacement nahi.

[↑ Back to question index](#question-index)

### Q242

**What is a higher-order observable?**

**Level:** Advanced · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q242)

**English:** It emits observables as its values. Flattening operators define how inner subscriptions overlap, cancel or queue; choose by the intended request/state semantics.

**Hinglish:** Higher-order Observable values ke roop mein Observables emit karta hai. Flattening operator choose karke queue, concurrent execution, ignore ya cancellation semantics decide karte hain.

[↑ Back to question index](#question-index)

### Q243

**A profile edit autosave must preserve ordering. Which operator fits and why?**

**Level:** Scenario · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q243)

**English:** concatMap queues writes in order, but ensure queue growth is bounded and consider dropping intermediate edits only when the server protocol permits it. Add version/revision handling for concurrent edits from other clients.

**Hinglish:** Autosave writes ka order preserve karna ho to concatMap fit hai. Queue bounded rakho aur server revision se other-tab conflicts handle karo.

[↑ Back to question index](#question-index)

### Q244

**A payment button double-submits. Is exhaustMap enough?**

**Level:** Scenario · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q244)

**English:** It can ignore multiple clicks while one stream is active, but payments require server-side idempotency and a clear pending state. A refresh or network retry can still submit again.

**Practical example (illustrative excerpt)**

```typescript
import { Subject, delay, exhaustMap, of } from 'rxjs';
const clicks$ = new Subject<void>();
clicks$
  .pipe(exhaustMap(() => of('demo request').pipe(delay(100))))
  .subscribe(console.log);
clicks$.next();
clicks$.next();
```

**Expected behavior:** One simulated result is emitted; the second rapid event is ignored while active.

**Hinglish:** exhaustMap active payment request ke dauran clicks ignore kar sakta hai, par refresh/retry se duplicate charge ka risk rehta hai. Backend idempotency aur pending UI required hain.

**Example samjho:** Real payment safety ke liye backend idempotency bhi chahiye.

[↑ Back to question index](#question-index)

### Q245

**A dashboard never displays despite several successful emissions. Why might forkJoin be wrong?**

**Level:** Scenario · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q245)

**English:** One source may be a long-lived subject that never completes. Use combineLatest for continuously updated state or take a bounded emission where final-value semantics truly apply.

**Hinglish:** Dashboard forkJoin se wait kar raha ho to koi long-lived Subject complete nahi ho raha ho sakta hai. Live updates ke liye combineLatest ya intentional bounded read use karo.

[↑ Back to question index](#question-index)

### Q246

**Two components call the same GET method; server logs two requests. What approach solves it?**

**Level:** Scenario · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q246)

**English:** Place sharing at the service/request-cache boundary and reuse the same observable instance when appropriate. Merely applying shareReplay separately on each new call creates separate executions.

**Hinglish:** Har service call separately shareReplay create kare to execution share nahi hogi. Same cached Observable instance ko deliberate request/cache boundary par reuse karo.

[↑ Back to question index](#question-index)

### Q247

**How can you test cancellation without depending on network timing?**

**Level:** Advanced · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q247)

**English:** Use RxJS TestScheduler marble tests or controllable fake observables and assert subscription/unsubscription. For HTTP integration, test outstanding requests and cancellation behavior separately.

**Practical example (illustrative excerpt)**

```typescript
// TestScheduler.run callback helpers
const source = hot('a-b----|');
const inner = cold('---x|');
expectObservable(source.pipe(switchMap(() => inner))).toBe('-----x-|');
```

**Expected behavior:** The first inner emission is canceled by b; only the second x appears.

**Hinglish:** Cancellation test network timing ke bina controllable Observable ya TestScheduler marbles se karo. Subscription/unsubscription assert karo aur HTTP cancellation integration separately test karo.

**Example samjho:** Virtual marble time mein cancellation deterministic check hoti hai.

[↑ Back to question index](#question-index)

### Q248

**Why avoid nested subscribe calls?**

**Level:** Intermediate · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q248)

**English:** They obscure error propagation, cancellation and ordering and easily leak inner subscriptions. Compose higher-order operators and keep one clear lifecycle boundary unless a deliberate imperative subscription is needed.

**Hinglish:** Nested subscribe cancellation, error aur ordering ko complicated kar deta hai. Higher-order operators se lifecycle ek clear composition mein rakho jab possible ho.

[↑ Back to question index](#question-index)

### Q249

**Where should catchError and finalize sit in a composed type-ahead?**

**Level:** Advanced · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q249)

**English:** Handle each request's recoverable error inside the switched inner observable so new inputs continue. Attach cleanup at the scope whose lifecycle it represents; avoid turning every old cancellation into a visible error.

**Hinglish:** Type-ahead mein recoverable error switched inner request mein catch karo, taaki future text inputs survive karein. finalize us scope par lagao jiska cleanup chahiye.

[↑ Back to question index](#question-index)

### Q250

**A shared cache returns yesterday's user profile after logout. How would you fix it?**

**Level:** Scenario · [Expanded answer in chapter](questions/10-rxjs-advanced.md#q250)

**English:** Partition or invalidate caches by verified user/session identity and avoid retaining authenticated data after logout. Ensure subscribers receive fresh state and network responses from older sessions cannot overwrite current state.

**Hinglish:** Logout ke baad profile cache old data dikhaye to user/session identity se partition ya invalidate karo. Old in-flight response current session mein overwrite nahi karna chahiye.

[↑ Back to question index](#question-index)

## Answers · 11. Reactive and template-driven forms

### Q251

**What is a reactive form?**

**Level:** Beginner · [Expanded answer in chapter](questions/11-forms.md#q251)

**English:** It models inputs and validation as explicit control objects in component/service code. The model provides state and change streams independently of template structure, supporting predictable testing.

**Practical example (illustrative excerpt)**

```typescript
const form = new FormGroup({ name: new FormControl('', { nonNullable: true }) });
form.controls.name.setValue('Asha');
```

**Expected behavior:** form.value contains the entered name.

**Hinglish:** Reactive form mein controls ke explicit objects class/code mein define karte hain. Value, status aur validation template se independent access kar sakte ho, testing predictable hoti hai.

**Example samjho:** Reactive form model TypeScript mein explicit define hota hai.

[↑ Back to question index](#question-index)

### Q252

**What is a template-driven form?**

**Level:** Beginner · [Expanded answer in chapter](questions/11-forms.md#q252)

**English:** It builds form control behavior through template directives and two-way binding. It suits simple forms where little custom orchestration is needed; import FormsModule in the consuming scope.

**Practical example (illustrative excerpt)**

```html
<form #f="ngForm" (ngSubmit)="save(f.value)">
  <input name="email" [(ngModel)]="email" required />
</form>
```

**Expected behavior:** With FormsModule, the template creates and validates a named control.

**Hinglish:** Template-driven form template directives aur ngModel se control behavior define karti hai. Simple form ke liye convenient, consuming scope mein FormsModule import karna hoga.

**Example samjho:** Template-driven form mein directive controls register karti hai.

[↑ Back to question index](#question-index)

### Q253

**What is FormControl?**

**Level:** Beginner · [Expanded answer in chapter](questions/11-forms.md#q253)

**English:** It represents an individual input value and related validation/status state. It provides changes, reset and update operations without requiring an actual DOM element in a unit test.

**Practical example (illustrative excerpt)**

```typescript
const name = new FormControl('', {
  nonNullable: true,
  validators: Validators.required,
});
name.setValue('Asha'); // name.valid === true
```

**Expected behavior:** The control owns value, validity and interaction state.

**Hinglish:** FormControl ek field ki value, validation aur interaction state manage karta hai. Set/reset aur change streams ko DOM mount kiye bina test kar sakte ho.

**Example samjho:** FormControl ek input ki state own karta hai.

[↑ Back to question index](#question-index)

### Q254

**What is FormGroup?**

**Level:** Beginner · [Expanded answer in chapter](questions/11-forms.md#q254)

**English:** It aggregates named child controls into an object-shaped form and calculates their overall status. Group validators can express rules involving multiple fields.

**Practical example (illustrative excerpt)**

```typescript
const address = new FormGroup({
  city: new FormControl('Delhi'),
  pin: new FormControl('110001'),
});
console.log(address.value.city);
```

**Expected behavior:** The group combines related control values.

**Hinglish:** FormGroup named child controls ko object-shaped form mein aggregate karta hai. Multiple fields ke beech relation check karne ke liye group validator use karo.

**Example samjho:** FormGroup related fields ka object banata hai.

[↑ Back to question index](#question-index)

### Q255

**What is FormArray?**

**Level:** Beginner · [Expanded answer in chapter](questions/11-forms.md#q255)

**English:** It represents an ordered dynamic collection of controls or groups, such as editable line items. Insert/remove through its supported methods rather than mutating the internal controls array.

**Practical example (illustrative excerpt)**

```typescript
const phones = new FormArray([new FormControl('123')]);
phones.push(new FormControl('456'));
```

**Expected behavior:** The array now contains two controls.

**Hinglish:** FormArray ordered dynamic list of controls/groups rakhta hai jaise order items. Direct controls array mutate mat karo, supported push/insert/remove methods use karo.

**Example samjho:** FormArray variable-length control list manage karta hai.

[↑ Back to question index](#question-index)

### Q256

**What is FormRecord useful for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/11-forms.md#q256)

**English:** It supports dynamically named controls of a consistent control type. It is appropriate when keys are unknown at compile time and fields share a type; FormGroup fits a fixed typed structure.

**Practical example (illustrative excerpt)**

```typescript
const flags = new FormRecord<FormControl<boolean>>({});
flags.addControl('email', new FormControl(true, { nonNullable: true }));
```

**Expected behavior:** A runtime key maps to a consistently typed boolean control.

**Hinglish:** FormRecord dynamic keys ke saath same control type sambhalta hai. Fixed known fields ke liye typed FormGroup better fit hai.

**Example samjho:** Dynamic keys ke same control type ke liye FormRecord useful hai.

[↑ Back to question index](#question-index)

### Q257

**What is FormBuilder?**

**Level:** Intermediate · [Expanded answer in chapter](questions/11-forms.md#q257)

**English:** It provides shorthand methods for creating control structures. NonNullableFormBuilder is useful for intentional non-null control values, though disabled group fields can still be omitted from group values.

**Practical example (illustrative excerpt)**

```typescript
// Injected FormBuilder as fb
const form = this.fb.nonNullable.group({ name: '', age: 18 });
```

**Expected behavior:** The builder creates non-nullable typed controls.

**Hinglish:** FormBuilder control tree banane ka shorthand deta hai. NonNullableFormBuilder initial value restore karne mein help karta hai; disabled group fields phir bhi value se omit ho sakte hain.

**Example samjho:** FormBuilder concise group creation karta hai.

[↑ Back to question index](#question-index)

### Q258

**How does typed reactive form inference handle null?**

**Level:** Intermediate · [Expanded answer in chapter](questions/11-forms.md#q258)

**English:** A normal control may reset to null, so its inferred type often includes null. Configure nonNullable when reset should restore the initial value and make that behavior explicit.

**Practical example (illustrative excerpt)**

```typescript
import { FormControl } from '@angular/forms';
const nullable = new FormControl('Angular');
const nonNullable = new FormControl('Angular', { nonNullable: true });
nullable.reset();
nonNullable.reset();
console.log(nullable.value, nonNullable.value);
```

**Expected behavior:** Output: null Angular. [Deterministic behavior test](examples/bilingual-snippets.test.ts).

**Hinglish:** Default FormControl reset par null ho sakta hai, isliye inferred type mein null aata hai. nonNullable option se initial value restore karne ka contract define karo.

**Example samjho:** nonNullable reset original value restore karta hai.

[↑ Back to question index](#question-index)

### Q259

**How do setValue and patchValue differ?**

**Level:** Intermediate · [Expanded answer in chapter](questions/11-forms.md#q259)

**English:** setValue expects an exact compatible structure; patchValue accepts partial compatible updates for groups/arrays. Use exact updates when loading complete documents and partial updates deliberately for independent fields.

**Practical example (illustrative excerpt)**

```typescript
import { FormGroup, FormControl } from '@angular/forms';
const form = new FormGroup({
  name: new FormControl('', { nonNullable: true }),
  city: new FormControl('', { nonNullable: true }),
});
form.setValue({ name: 'Mohit', city: 'Delhi' });
form.patchValue({ city: 'Ghaziabad' });
console.log(form.value);
```

**Expected behavior:** The name stays Mohit and city becomes Ghaziabad. [Deterministic behavior test](examples/bilingual-snippets.test.ts).

**Hinglish:** setValue poora matching form structure demand karta hai; patchValue partial updates allow karta hai. Complete record load karna ho to exact shape validate karo.

**Example samjho:** Partial update mein other control preserve hota hai.

[↑ Back to question index](#question-index)

### Q260

**How do pristine and dirty describe input state?**

**Level:** Intermediate · [Expanded answer in chapter](questions/11-forms.md#q260)

**English:** Pristine indicates the control has not been changed through the UI by normal interaction; dirty indicates a change. Programmatic value changes do not automatically imply the user edited a field.

**Hinglish:** Pristine ka matlab normal UI interaction se value edit nahi hui. User edit par dirty hota hai; programmatic setValue automatically dirty mark nahi karta.

[↑ Back to question index](#question-index)

### Q261

**What does touched mean?**

**Level:** Intermediate · [Expanded answer in chapter](questions/11-forms.md#q261)

**English:** It commonly tracks whether the input has experienced blur/focus-leaving interaction. It is useful for showing errors after the user has visited a field; programmatic methods can mark it explicitly.

**Hinglish:** Touched usually input blur hone ko represent karta hai. User field visit kar chuka ho to validation message dikhana useful hai; manually mark bhi kar sakte ho.

[↑ Back to question index](#question-index)

### Q262

**What is the difference between invalid and pending?**

**Level:** Intermediate · [Expanded answer in chapter](questions/11-forms.md#q262)

**English:** Invalid means validation produced errors, while pending indicates asynchronous validation is unresolved. Do not submit merely because invalid is false if a pending state also needs blocking.

**Hinglish:** Invalid validation error batata hai, pending asynchronous validation abhi unresolved hai. pending mein invalid false ho sakta hai, submit se pehle dono state check karo.

[↑ Back to question index](#question-index)

### Q263

**How can updateOn affect validation?**

**Level:** Intermediate · [Expanded answer in chapter](questions/11-forms.md#q263)

**English:** The control can update according to change, blur or submit behavior. Choose based on UX and request cost, particularly for server-side validation; confirm when displayed errors become visible.

**Practical example (illustrative excerpt)**

```typescript
const email = new FormControl('', {
  updateOn: 'blur',
  validators: Validators.email,
});
```

**Expected behavior:** View-originated updates and validation wait for blur.

**Hinglish:** updateOn determine karta hai field kab change/blur/submit ke according update hogi. Remote validator ka request cost aur visible errors ki timing dono consider karo.

**Example samjho:** Input edit ke baad blur par validation update hoti hai.

[↑ Back to question index](#question-index)

### Q264

**How does valueChanges differ from statusChanges?**

**Level:** Intermediate · [Expanded answer in chapter](questions/11-forms.md#q264)

**English:** valueChanges publishes control values after user or programmatic updates; enabling/disabling may also emit unless emitEvent is false. statusChanges reports status recalculation, not necessarily distinct statuses. Subscribe to the parent when reading aggregate values; manage the subscription lifetime.

**Practical example (illustrative excerpt)**

```typescript
name.valueChanges.subscribe((v) => console.log(v));
name.statusChanges.subscribe((s) => console.log(s));
```

**Expected behavior:** Listeners observe value and validity status updates separately.

**Hinglish:** valueChanges UI/programmatic updates aur enable/disable par emit ho sakta hai; statusChanges status recalculation par. Aggregate form value chahiye to parent subscription better hai.

**Example samjho:** Value aur status ki streams alag hain.

[↑ Back to question index](#question-index)

### Q265

**What is getRawValue useful for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/11-forms.md#q265)

**English:** It returns values including disabled child controls for relevant aggregate controls. Ordinary enabled-group value aggregation omits disabled children; do not implicitly treat omitted properties as null.

**Practical example (exercise excerpt)**

```typescript
import { FormGroup, FormControl } from '@angular/forms';
const form = new FormGroup({
  name: new FormControl('Demo'),
  role: new FormControl('student'),
});
form.controls.role.disable();
console.log(form.value);
console.log(form.getRawValue());
```

**Expected behavior:** The enabled group value omits role; raw value includes it. See [tested raw-value behavior](examples/models.test.ts).

**Hinglish:** getRawValue aggregate control mein disabled fields bhi return karta hai. Enabled FormGroup ki ordinary value disabled fields omit karti hai; omission ko null samajhna galat hai.

**Example samjho:** Disabled field hidden security boundary nahi.

[↑ Back to question index](#question-index)

### Q266

**What happens when a control is disabled?**

**Level:** Intermediate · [Expanded answer in chapter](questions/11-forms.md#q266)

**English:** It is excluded from enabled parent value and validation calculations, and reports a disabled status. A disabled UI control is not an authorization mechanism; the server must independently validate.

**Hinglish:** Disabled field enabled parent ke value aur validation aggregate mein include nahi hoti. UI disable karne se backend authorization rule implement nahi ho jata.

[↑ Back to question index](#question-index)

### Q267

**Why should form submissions use ngSubmit?**

**Level:** Intermediate · [Expanded answer in chapter](questions/11-forms.md#q267)

**English:** It observes the form submission interaction, including appropriate keyboard behavior, and integrates with Angular form handling. Avoid binding only a button click when Enter key submission should work too.

**Hinglish:** ngSubmit form submission interaction capture karta hai aur keyboard Enter ko proper handling mein include karta hai. Sirf button click par logic depend karoge to accessibility miss ho sakti hai.

[↑ Back to question index](#question-index)

### Q268

**How is a synchronous validator shaped?**

**Level:** Intermediate · [Expanded answer in chapter](questions/11-forms.md#q268)

**English:** It examines a control and returns null for success or a ValidationErrors object with named keys describing problems. Keep it pure and avoid altering unrelated control values.

**Practical example (illustrative excerpt)**

```typescript
const positive: ValidatorFn = (control) =>
  control.value > 0 ? null : { positive: true };
```

**Expected behavior:** A valid number returns null; invalid input returns an error map.

**Hinglish:** Synchronous validator control inspect karke valid ho to null, invalid ho to ValidationErrors object return karta hai. Side effects se unrelated field ki value mat badlo.

**Example samjho:** Validator null success, object failure deta hai.

[↑ Back to question index](#question-index)

### Q269

**What is an async validator?**

**Level:** Intermediate · [Expanded answer in chapter](questions/11-forms.md#q269)

**English:** It performs asynchronous validation and returns a suitable observable or promise of errors/null. Ensure it eventually resolves/completes appropriately and handles request errors intentionally.

**Hinglish:** Async validator Observable/Promise ke through errors ya null provide karta hai. Work complete/resolve hona chahiye; network failure ka intentional behavior define karo.

[↑ Back to question index](#question-index)

### Q270

**How do built-in required and requiredTrue validators differ?**

**Level:** Intermediate · [Expanded answer in chapter](questions/11-forms.md#q270)

**English:** required checks that a value is present according to its semantics. requiredTrue specifically expects a boolean true, useful for a required agreement checkbox.

**Practical example (illustrative excerpt)**

```typescript
const accepted = new FormControl(false, Validators.requiredTrue);
console.assert(accepted.invalid);
```

**Expected behavior:** False is invalid for the requiredTrue checkbox validator.

**Hinglish:** required field mein present value check karta hai. requiredTrue exactly boolean true expect karta hai, jaise mandatory agreement checkbox.

**Example samjho:** Consent checkbox ko true hona padega.

[↑ Back to question index](#question-index)

### Q271

**How do you compose field-level validators?**

**Level:** Intermediate · [Expanded answer in chapter](questions/11-forms.md#q271)

**English:** Supply an array of validators or a composition function; errors are collected by key. Keep keys distinct where needed to present specific messages rather than relying on error order.

**Practical example (illustrative excerpt)**

```typescript
const password = new FormControl('', [
  Validators.required,
  Validators.minLength(8),
]);
```

**Expected behavior:** Both required and minimum length constraints apply.

**Hinglish:** Field validators array ya composition se combine karo. Error object keys distinct rakho, taaki message correct rule ke against display ho.

**Example samjho:** Array mein validators combine hote hain.

[↑ Back to question index](#question-index)

### Q272

**A reset button clears fields to null instead of initial values. How do you address it?**

**Level:** Scenario · [Expanded answer in chapter](questions/11-forms.md#q272)

**English:** Configure nonNullable controls when appropriate or pass explicit reset values. Reset is a deliberate state operation; define whether it restores a loaded record or a new-form default.

**Hinglish:** Reset field null kar raha hai to nonNullable option ya explicit reset value use karo. Decide karo initial blank form restore karna hai ya previously loaded record.

[↑ Back to question index](#question-index)

### Q273

**A saved object misses a disabled field. How would you handle it?**

**Level:** Scenario · [Expanded answer in chapter](questions/11-forms.md#q273)

**English:** Determine whether the field should be persisted; if so use getRawValue or reconstruct the field from an authoritative model. Never rely on disabled controls to prevent malicious requests.

**Hinglish:** Saved payload mein disabled field missing hai to pehle check karo woh persist honi chahiye. getRawValue ya authoritative server/domain model se add karo; access control server par rakho.

[↑ Back to question index](#question-index)

### Q274

**Why might changing FormArray controls by direct push not update the form correctly?**

**Level:** Scenario · [Expanded answer in chapter](questions/11-forms.md#q274)

**English:** The parent does not receive the expected registration and change lifecycle notifications. Use FormArray.push/insert/removeAt and test value/status propagation for dynamic rows.

**Practical example (illustrative excerpt)**

```typescript
// Prefer the public API
items.push(new FormControl('New'));
items.removeAt(0);
```

**Expected behavior:** FormArray APIs keep the control tree synchronized.

**Hinglish:** FormArray.controls ko directly push karne par parent registration aur change propagation miss ho sakti hai. push/insert/removeAt use karke aggregate value/status test karo.

**Example samjho:** controls array direct mutate mat karo; public methods use karo.

[↑ Back to question index](#question-index)

### Q275

**How would you test a form with a cross-field and field-level validator?**

**Level:** Advanced · [Expanded answer in chapter](questions/11-forms.md#q275)

**English:** Create a typed form directly, vary individual and paired inputs, and assert errors at the owning control/group. Then use a view-level test to ensure meaningful messages, focus and submission behavior.

**Hinglish:** Typed form unit test mein valid/invalid individual aur paired values set karo. Group/field error ownership assert karo, phir browser form mein messages aur focus test karo.

[↑ Back to question index](#question-index)

## Answers · 12. Advanced forms, CVA and signal forms

### Q276

**Where should a password-confirmation validator live?**

**Level:** Intermediate · [Expanded answer in chapter](questions/12-forms-advanced.md#q276)

**English:** Attach it to the group containing both controls so it can compare current values and report a mismatch error on the group. Avoid imperatively replacing child validation errors that belong to other rules.

**Practical example (exercise excerpt)**

```typescript
import { AbstractControl, ValidationErrors } from '@angular/forms';
export function matchPasswords(
  control: AbstractControl,
): ValidationErrors | null {
  const a = control.get('password')?.value;
  const b = control.get('confirmation')?.value;
  return typeof a === 'string' && a === b ? null : { mismatch: true };
}
```

**Expected behavior:** Register as a group validator; mismatch returns an error object on the group. See [compiled/tested registration form](examples/forms.ts).

**Hinglish:** Password-confirmation ka validator dono controls ke common FormGroup par rakho. Mismatch group error return karo; child ke unrelated validation errors overwrite mat karo.

**Example samjho:** Group dono field values compare karta hai.

[↑ Back to question index](#question-index)

### Q277

**How can server errors be associated with fields?**

**Level:** Intermediate · [Expanded answer in chapter](questions/12-forms-advanced.md#q277)

**English:** Map documented server error keys to relevant controls and show a separate form-level fallback. Clear stale errors when the pertinent value changes and preserve independent client validation.

**Hinglish:** Backend validation error keys ko matching controls mein map karo aur unknown issue form-level message mein rakho. Value change par stale server error clear karo, client errors preserve karo.

[↑ Back to question index](#question-index)

### Q278

**How does setValidators affect existing rules?**

**Level:** Intermediate · [Expanded answer in chapter](questions/12-forms-advanced.md#q278)

**English:** It replaces synchronous validators for that control. To extend existing behavior use addValidators where appropriate, then updateValueAndValidity to recalculate status.

**Practical example (illustrative excerpt)**

```typescript
import { FormControl, Validators } from '@angular/forms';
const name = new FormControl('ab');
name.addValidators(Validators.minLength(3));
name.updateValueAndValidity();
console.log(name.hasError('minlength'));
```

**Expected behavior:** Output: true. [Deterministic behavior test](examples/bilingual-snippets.test.ts).

**Hinglish:** setValidators existing synchronous rules replace karta hai. Naya rule add karna ho to addValidators aur uske baad updateValueAndValidity call karo.

**Example samjho:** Naye validator ko recalculate karne ke baad status invalid hai.

[↑ Back to question index](#question-index)

### Q279

**Why is updateValueAndValidity important after dynamic validator changes?**

**Level:** Intermediate · [Expanded answer in chapter](questions/12-forms-advanced.md#q279)

**English:** Changing the rule set does not automatically guarantee immediate recalculation for every path. Invoke the public method with intentional propagation/emit settings so parent and visible status are refreshed.

**Practical example (illustrative excerpt)**

```typescript
control.addValidators(Validators.required);
control.updateValueAndValidity();
```

**Expected behavior:** The new validation rule is evaluated immediately.

**Hinglish:** Validator rules runtime par modify karne ke baad current value ka status immediately recalculate karna pad sakta hai. updateValueAndValidity se propagation/emit options consciously select karo.

**Example samjho:** Validator change ke baad validity recalculate karni hoti hai.

[↑ Back to question index](#question-index)

### Q280

**What is emitEvent: false used for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/12-forms-advanced.md#q280)

**English:** It suppresses configured form change/status emissions during a programmatic update. Use it when synchronizing state to avoid feedback loops, and explicitly verify needed downstream derived state still updates.

**Practical example (illustrative excerpt)**

```typescript
control.setValue('Draft', { emitEvent: false });
```

**Expected behavior:** The control value changes without emitting valueChanges/statusChanges for that update.

**Hinglish:** emitEvent:false programmatic update ke configured observables suppress karta hai. Synchronization loop avoid kar sakte ho, lekin dependent state ki required update miss na ho.

**Example samjho:** Silent update loop avoid karta hai, value phir bhi change hoti hai.

[↑ Back to question index](#question-index)

### Q281

**When would onlySelf: true be useful?**

**Level:** Intermediate · [Expanded answer in chapter](questions/12-forms-advanced.md#q281)

**English:** It limits propagation of a form update to the targeted control temporarily. If batching work, explicitly reconcile parent status/value afterward; otherwise visible aggregate state may be stale.

**Hinglish:** onlySelf:true current control par update limit karta hai. Batch changes ke baad parent aggregate value/status explicitly reconcile karo, warna old state dikh sakti hai.

[↑ Back to question index](#question-index)

### Q282

**What is ControlValueAccessor?**

**Level:** Intermediate · [Expanded answer in chapter](questions/12-forms-advanced.md#q282)

**English:** It bridges Angular form control APIs with a custom UI widget. The component implements value writes, change/touched registration and disabled handling, so the form can own state without knowing widget internals.

**Hinglish:** ControlValueAccessor custom widget ko Angular form contract se connect karta hai. writeValue, change/touched callbacks aur disabled state se form model real source of truth rehta hai.

[↑ Back to question index](#question-index)

### Q283

**What should writeValue do in a custom value accessor?**

**Level:** Intermediate · [Expanded answer in chapter](questions/12-forms-advanced.md#q283)

**English:** It updates the widget from the form model without reporting a fresh user-originated change. Calling registered onChange during writeValue can create feedback loops.

**Practical example (illustrative excerpt)**

```typescript
class ValueAccessorSketch {
  private changed: (value: number) => void = () => {};
  value = 0;
  writeValue(value: number) {
    this.value = value;
  }
  registerOnChange(fn: (value: number) => void) {
    this.changed = fn;
  }
  userSelect(value: number) {
    this.value = value;
    this.changed(value);
  }
}
```

**Expected behavior:** Model write does not invoke the callback; userSelect does. This is an illustrative subset, not a full CVA.

**Hinglish:** writeValue form model se widget ko synchronize karta hai. Usi write par onChange trigger karoge to programmatic value ko user edit samajhkar feedback loop ban sakta hai.

**Example samjho:** Model write aur user event separate rakhe gaye.

[↑ Back to question index](#question-index)

### Q284

**When should a custom widget invoke registered onChange?**

**Level:** Intermediate · [Expanded answer in chapter](questions/12-forms-advanced.md#q284)

**English:** When the user commits a meaningful control value change according to interaction semantics. Do not invoke it on every external model write or before initialization has established a stable contract.

**Hinglish:** onChange tab invoke karo jab user meaningful value change kare. External model se write ya incomplete initialization par callback mat trigger karo.

[↑ Back to question index](#question-index)

### Q285

**When should a custom widget invoke onTouched?**

**Level:** Intermediate · [Expanded answer in chapter](questions/12-forms-advanced.md#q285)

**English:** When it has experienced the relevant interaction boundary, commonly blur. Complex multi-element widgets should report touched when focus truly leaves the control, not merely moves inside it.

**Hinglish:** onTouched relevant interaction boundary par report karo, jaise blur. Multi-element widget mein andar focus switch hona whole field se bahar jaane ke barabar nahi.

[↑ Back to question index](#question-index)

### Q286

**Why implement setDisabledState on a value accessor?**

**Level:** Intermediate · [Expanded answer in chapter](questions/12-forms-advanced.md#q286)

**English:** It propagates form-disabled status to every actionable widget control. Prevent focus/click interactions as appropriate, preserve accessible state and avoid treating disabled as backend security.

**Hinglish:** setDisabledState se custom widget ki sab actionable controls state match karti hai. Keyboard/pointer activation appropriately block aur accessible disabled state expose karo.

[↑ Back to question index](#question-index)

### Q287

**How is an NG_VALUE_ACCESSOR provider registered?**

**Level:** Intermediate · [Expanded answer in chapter](questions/12-forms-advanced.md#q287)

**English:** Register the custom widget as a multi-provider for the token. Use a reference pattern compatible with class declaration timing and avoid creating a separate instance that is not the rendered control.

**Practical example (illustrative excerpt)**

```typescript
// In custom CVA component metadata
providers: [
  {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => RatingComponent),
    multi: true,
  },
];
```

**Expected behavior:** The form discovers the existing component's value accessor.

**Hinglish:** NG_VALUE_ACCESSOR token par custom widget ko multi-provider register karo. useExisting jaisa identity-preserving provider rakho, rendered widget se alag instance create mat karo.

**Example samjho:** CVA ko multi token ke through form se connect karte hain.

[↑ Back to question index](#question-index)

### Q288

**A custom select displays a value but form validation sees null. What would you inspect?**

**Level:** Scenario · [Expanded answer in chapter](questions/12-forms-advanced.md#q288)

**English:** Check whether the widget registered and called the current change callback, whether its value accessor token points to the same instance, and whether the model value matches the option representation.

**Hinglish:** Custom select ka displayed value model mein null hai to registered change callback aur provider instance check karo. Option/value representation bhi form model se match honi chahiye.

[↑ Back to question index](#question-index)

### Q289

**A custom checkbox toggles twice after writing an initial value. What might have caused it?**

**Level:** Scenario · [Expanded answer in chapter](questions/12-forms-advanced.md#q289)

**English:** writeValue may be emitting a change or the host plus child click handlers both toggle. Separate external writes from user events and test click and keyboard paths.

**Hinglish:** Initial write pe checkbox double-toggle ho raha hai to writeValue mein onChange ya duplicate host/child click handlers dekho. Model writes aur user events separate karo.

[↑ Back to question index](#question-index)

### Q290

**Why debounce an asynchronous availability validator?**

**Level:** Intermediate · [Expanded answer in chapter](questions/12-forms-advanced.md#q290)

**English:** A short debounce can avoid issuing requests for every character typed. Ensure the validator evaluates the intended committed value and old responses cannot overwrite newer validation states.

**Hinglish:** Availability check ko short debounce karne se har typing character par network request nahi hogi. Intended current value validate karo aur stale responses discard karo.

[↑ Back to question index](#question-index)

### Q291

**An async validator hangs forever in pending. What should you test?**

**Level:** Scenario · [Expanded answer in chapter](questions/12-forms-advanced.md#q291)

**English:** Verify that the observable or promise yields a validation result and terminates according to the form contract. Mock offline or timeout cases and show an appropriate retry/error message.

**Practical example (illustrative excerpt)**

```typescript
// Async validator excerpt
return api.checkName(control.value).pipe(
  take(1),
  map((taken) => (taken ? { taken: true } : null)),
);
```

**Expected behavior:** A response yields one validation result and completes; also handle network errors.

**Hinglish:** Pending forever ho to async validator actual validation result emit/resolve aur complete kar raha hai ya nahi test karo. Offline/timeout behavior bhi meaningful message de.

**Example samjho:** Async validator se final result aur completion dono chahiye.

[↑ Back to question index](#question-index)

### Q292

**What are signal forms in modern Angular?**

**Level:** Intermediate · [Expanded answer in chapter](questions/12-forms-advanced.md#q292)

**English:** They offer a model-driven form approach based on signals and a field/schema model rather than traditional FormControl composition. Signal Forms are stable starting with Angular 22; use the exact installed version documentation when adopting or migrating them.

**Hinglish:** Signal Forms Angular 22 se stable model-driven approach hai, writable signal aur field/schema se form state model karti hai. Traditional FormControl tree se API alag hai.

[↑ Back to question index](#question-index)

### Q293

**How should you evaluate migration from reactive forms to signal forms?**

**Level:** Advanced · [Expanded answer in chapter](questions/12-forms-advanced.md#q293)

**English:** Start with a contained form, verify current compatibility and feature stability, map value/validation/interaction contracts and rerun tests. Keep existing reactive forms where integrations or migration cost outweigh benefits.

**Hinglish:** Reactive Forms se Signal Forms migration ek contained form se start karo. Validation/interaction contracts map karo aur existing integration tests rerun karo; sab forms migrate karna mandatory nahi.

[↑ Back to question index](#question-index)

### Q294

**What is a form schema useful for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/12-forms-advanced.md#q294)

**English:** It centralizes declarative validation and relationships based on the model. In whichever forms approach is used, distinguish client UX validation from server authorization and enforce server business rules independently.

**Hinglish:** Schema model-based validation aur field relationships ek jagah define karta hai. Client validation UX improve karti hai, server business rule aur authorization ka replacement nahi.

[↑ Back to question index](#question-index)

### Q295

**A multi-step registration must keep values from hidden steps. How should state be owned?**

**Level:** Scenario · [Expanded answer in chapter](questions/12-forms-advanced.md#q295)

**English:** Keep durable form/model state in a parent or feature service and render step-specific views. Decide whether hidden controls validate immediately and ensure navigation preserves expected data and focus behavior.

**Hinglish:** Multi-step registration mein durable state parent/feature service mein rakho. Hidden steps ki validation policy define karo; navigation par field values aur focus preserve hone chahiye.

[↑ Back to question index](#question-index)

### Q296

**What strategy supports save-as-draft for incomplete forms?**

**Level:** Scenario · [Expanded answer in chapter](questions/12-forms-advanced.md#q296)

**English:** Create a separate draft representation and validation policy, including version and expiry. Do not use the final submission's strict validator to reject every draft; server still validates draft safety and permissions.

**Hinglish:** Draft incomplete record ho sakta hai, isliye final-submit validator same tarah apply mat karo. Version/expiry aur server-side safe draft permission policy separate banao.

[↑ Back to question index](#question-index)

### Q297

**How can a dynamic questionnaire maintain strict types?**

**Level:** Advanced · [Expanded answer in chapter](questions/12-forms-advanced.md#q297)

**English:** Use a discriminated schema for question variants, instantiate appropriate typed controls, and map validation and view components by variant. Validate schema received from a remote server before using it.

**Hinglish:** Dynamic questionnaire mein discriminated question schema se typed control aur widget select karo. Remote schema ko runtime validate karo, unchecked data se arbitrary UI behavior mat banao.

[↑ Back to question index](#question-index)

### Q298

**A file upload field accepts a renamed executable as an image. Where must validation occur?**

**Level:** Scenario · [Expanded answer in chapter](questions/12-forms-advanced.md#q298)

**English:** Browser accept and MIME metadata are only hints. Validate upload size/content on the server, isolate storage and reject unauthorized files; expose useful client validation without treating it as a security boundary.

**Hinglish:** File picker accept aur MIME metadata security guarantee nahi. Server par actual content/size validate, storage isolate aur unauthorized upload reject karo.

[↑ Back to question index](#question-index)

### Q299

**A form's error message is not announced by screen readers. What should change?**

**Level:** Scenario · [Expanded answer in chapter](questions/12-forms-advanced.md#q299)

**English:** Connect relevant input and error text with labels and aria-describedby, mark invalid state when appropriate, and use restrained live announcements. Test actual keyboard focus and screen reader behavior.

**Hinglish:** Screen reader validation announce nahi kar raha ho to label, aria-describedby, relevant aria-invalid aur concise live announcement configure karo. Keyboard focus bhi test karo.

[↑ Back to question index](#question-index)

### Q300

**How do you prevent losing unsaved edits on accidental navigation?**

**Level:** Advanced · [Expanded answer in chapter](questions/12-forms-advanced.md#q300)

**English:** Track a meaningful saved-versus-current state and integrate a CanDeactivate confirmation where useful. Include browser-leave considerations and persist safe drafts where appropriate; do not rely on dirty alone for complex editing histories.

**Practical example (illustrative excerpt)**

```typescript
const canLeave: CanDeactivateFn<Editor> = (editor) =>
  !editor.form.dirty || editor.confirmDiscard();
```

**Expected behavior:** Navigation is allowed when the form is clean or the user confirms discarding.

**Hinglish:** Saved/current state comparison se unsaved edits identify karo aur CanDeactivate confirmation use kar sakte ho. Browser leave aur safe draft restore consider karo, dirty flag alone enough nahi.

**Example samjho:** Unsaved edits par user confirmation ke bina navigation rok sakte ho.

[↑ Back to question index](#question-index)

## Answers · 13. Routing, guards, lazy loading and navigation

### Q301

**How do you configure routing in a standalone application?**

**Level:** Beginner · [Expanded answer in chapter](questions/13-routing.md#q301)

**English:** Supply route definitions through provideRouter in application providers, import RouterOutlet into the shell, and use RouterLink in templates. The outlet displays the activated matched component.

**Practical example (illustrative excerpt)**

```typescript
import { provideRouter, Routes } from '@angular/router';
const routes: Routes = [
  {
    path: 'courses',
    loadComponent: () => import('./courses').then((m) => m.Courses),
  },
  { path: '', redirectTo: 'courses', pathMatch: 'full' },
];
export const appConfig = { providers: [provideRouter(routes)] };
```

**Expected behavior:** With RouterOutlet in the shell, /courses loads the lazy component. The Courses file belongs to your app.

**Hinglish:** Standalone routing setup mein app providers par provideRouter(routes), root template mein RouterOutlet aur links ke liye RouterLink import karo. Outlet matched activated component render karta hai.

**Example samjho:** Feature file zarurat par load hoti hai.

[↑ Back to question index](#question-index)

### Q302

**What is a route parameter?**

**Level:** Beginner · [Expanded answer in chapter](questions/13-routing.md#q302)

**English:** It is a dynamic path segment declared in a route pattern, for example :id. Read it from ActivatedRoute or component input binding as configured, validate it and obtain corresponding data.

**Practical example (illustrative excerpt)**

```typescript
const id = this.route.snapshot.paramMap.get('id');
```

**Expected behavior:** For /orders/42 with path orders/:id, id is '42'.

**Hinglish:** Path mein :id jaise dynamic segment route parameter hai. ActivatedRoute ya configured component input binding se read karo, validate karke domain data fetch karo.

**Example samjho:** Path parameter string ke roop mein milta hai.

[↑ Back to question index](#question-index)

### Q303

**How do query parameters differ from path parameters?**

**Level:** Beginner · [Expanded answer in chapter](questions/13-routing.md#q303)

**English:** Path parameters identify positions in the matched path, while query parameters provide additional navigational state such as sorting and filters. Both are untrusted strings and should be validated.

**Practical example (illustrative excerpt)**

```html
<a [routerLink]="['/orders', 42]" [queryParams]="{ tab: 'history' }">Order</a>
```

**Expected behavior:** The URL is /orders/42?tab=history.

**Hinglish:** Path parameter matched URL ka segment hai; query parameter sorting/filter jaise optional navigational state batata hai. Dono URL strings external input hain, validation zaroori hai.

**Example samjho:** Path resource identify karta hai, query view filter preserve karti hai.

[↑ Back to question index](#question-index)

### Q304

**What is the difference between snapshot and reactive route parameter reading?**

**Level:** Intermediate · [Expanded answer in chapter](questions/13-routing.md#q304)

**English:** A snapshot represents route information at one point; observables support updates when the component is reused for different parameter values. Use a reactive path if the route may change without component recreation.

**Practical example (illustrative excerpt)**

```typescript
const id$ = this.route.paramMap.pipe(map((params) => params.get('id')));
```

**Expected behavior:** A reused component can observe parameter changes.

**Hinglish:** Snapshot ek moment ka route state deta hai. Component reuse ho aur param change ho sakta hai to paramMap/Observable se reactive latest value handle karo.

**Example samjho:** Snapshot ek time ka value; stream next route value bhi pakadti hai.

[↑ Back to question index](#question-index)

### Q305

**How does route ordering affect matching?**

**Level:** Intermediate · [Expanded answer in chapter](questions/13-routing.md#q305)

**English:** Angular selects appropriate matches in declared order, following its recognition rules. Put specific routes before broad parameter/wildcard patterns; redirects and empty paths need intentional matching options.

**Practical example (illustrative excerpt)**

```typescript
const routes: Routes = [
  { path: 'new', component: NewOrder },
  { path: ':id', component: Order },
  { path: '**', component: NotFound },
];
```

**Expected behavior:** Specific new route wins before the parameterized and wildcard routes.

**Hinglish:** Route matching declared order follow karti hai. Specific patterns pehle, broad/wildcard routes baad mein rakho; empty path aur redirects ki matching deliberately configure karo.

**Example samjho:** Specific paths pehle, wildcard last.

[↑ Back to question index](#question-index)

### Q306

**What is pathMatch full used for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/13-routing.md#q306)

**English:** It requires the whole URL portion to match for that route's path, particularly important for empty-path redirects. Prefix matching otherwise risks redirecting URLs intended for other routes.

**Hinglish:** pathMatch:'full' route ke URL portion ko complete match karna require karta hai. Empty-path redirect mein prefix matching unwanted routes ko bhi redirect kar sakti hai.

[↑ Back to question index](#question-index)

### Q307

**What is a child route?**

**Level:** Intermediate · [Expanded answer in chapter](questions/13-routing.md#q307)

**English:** It nests routing under a parent route, often rendering another outlet within the parent layout. Nested route scopes can have distinct guards, providers and data.

**Practical example (conceptual diagram)**

```text
/orders (OrdersLayout with router-outlet)
 ├─ /orders/list (List)
 └─ /orders/:id (Detail)
```

**Expected behavior:** The child view renders inside the layout's outlet.

**Hinglish:** Child routes parent ke andar nested layout navigation banate hain. Parent/child outlets, guards, providers aur data separately scope ho sakte hain.

**Example samjho:** Parent layout ka router-outlet child display karta hai.

[↑ Back to question index](#question-index)

### Q308

**What is a named router outlet?**

**Level:** Intermediate · [Expanded answer in chapter](questions/13-routing.md#q308)

**English:** It represents an auxiliary outlet identified by name so multiple route branches can be active simultaneously. Use it only when URL-addressable parallel views justify the complexity.

**Hinglish:** Named outlet auxiliary view ka naam define karta hai, jisse multiple route branches ek saath active ho sakti hain. URL-addressable parallel view zaroori ho tab choose karo.

[↑ Back to question index](#question-index)

### Q309

**What does loadComponent enable?**

**Level:** Intermediate · [Expanded answer in chapter](questions/13-routing.md#q309)

**English:** It loads a standalone route component via a dynamic import when needed. This defers code for unopened features; avoid unintentionally importing the same feature eagerly elsewhere.

**Practical example (illustrative excerpt)**

```typescript
const routes: Routes = [
  {
    path: 'reports',
    loadComponent: () => import('./reports').then((m) => m.Reports),
  },
];
```

**Expected behavior:** The standalone component chunk loads when the route is visited.

**Hinglish:** loadComponent dynamic import se standalone component code zarurat padne par load karta hai. Same code kahin eagerly import kiya to split ka benefit kam ho sakta hai.

**Example samjho:** loadComponent lazy component import karta hai.

[↑ Back to question index](#question-index)

### Q310

**What does loadChildren enable?**

**Level:** Intermediate · [Expanded answer in chapter](questions/13-routing.md#q310)

**English:** It lazy-loads child route definitions or a compatible module arrangement. Feature-level route groups can expose smaller bundles and feature provider boundaries.

**Practical example (illustrative excerpt)**

```typescript
const routes: Routes = [
  {
    path: 'admin',
    loadChildren: () => import('./admin.routes').then((m) => m.ADMIN_ROUTES),
  },
];
```

**Expected behavior:** The admin route configuration is lazy-loaded.

**Hinglish:** loadChildren lazy route definitions ya compatible module configuration load karta hai. Related feature routes ek group mein code splitting aur provider scope pa sakte hain.

**Example samjho:** loadChildren feature routes lazy load karta hai.

[↑ Back to question index](#question-index)

### Q311

**What is a router preloading strategy?**

**Level:** Intermediate · [Expanded answer in chapter](questions/13-routing.md#q311)

**English:** It decides which lazy routes are fetched after initial navigation, trading possible faster later navigation for network consumption. Choose based on usage and bandwidth constraints.

**Hinglish:** Preloading strategy initial navigation ke baad kaunse lazy routes fetch honge decide karti hai. Faster future navigation aur extra network bandwidth ka trade-off hai.

[↑ Back to question index](#question-index)

### Q312

**What is CanActivate used for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/13-routing.md#q312)

**English:** It decides whether a route activation should proceed under client-side rules and may redirect through the documented return contract. Browser guards improve navigation UX but are not sufficient server authorization.

**Practical example (illustrative excerpt)**

```typescript
const guard: CanActivateFn = () =>
  inject(Auth).signedIn() || inject(Router).createUrlTree(['/login']);
```

**Expected behavior:** Signed-out users are redirected; the API must enforce authorization independently.

**Hinglish:** CanActivate client navigation allow ya redirect decide karta hai. Backend endpoint ke authentication/authorization ko guard ke bharose mat chhodo.

**Example samjho:** Guard navigation UX control karta hai, backend security alag hai.

[↑ Back to question index](#question-index)

### Q313

**How does CanMatch differ from CanActivate?**

**Level:** Intermediate · [Expanded answer in chapter](questions/13-routing.md#q313)

**English:** CanMatch participates in route matching, allowing another configuration to be considered when a route does not match its condition. CanActivate handles activation of the selected route.

**Hinglish:** CanMatch false ho to Router doosri route configuration try kar sakta hai. CanActivate already selected route ko activate karne ki permission check karta hai.

[↑ Back to question index](#question-index)

### Q314

**When would CanDeactivate be useful?**

**Level:** Intermediate · [Expanded answer in chapter](questions/13-routing.md#q314)

**English:** It controls leaving an activated view, for example to confirm unsaved work. Model the decision explicitly and avoid blocking navigation permanently on a failed network call.

**Hinglish:** CanDeactivate current view leave karne ka decision control karta hai, useful for unsaved changes. Failed network call ki wajah se user ko permanently block mat karo.

[↑ Back to question index](#question-index)

### Q315

**What should a redirecting route guard return?**

**Level:** Intermediate · [Expanded answer in chapter](questions/13-routing.md#q315)

**English:** Return a UrlTree or documented RedirectCommand when appropriate, allowing the Router to coordinate the redirect. Prefer this to imperatively navigating and returning false in the same control flow.

**Practical example (exercise excerpt)**

```typescript
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CAN_VIEW_LAB } from '../examples/routes';

export const guard: CanActivateFn = () =>
  inject(CAN_VIEW_LAB) || inject(Router).createUrlTree(['/']);
```

**Expected behavior:** A false capability returns a redirect tree; this is not backend authorization. See [compiled guard](examples/routes.ts).

**Hinglish:** Guard redirect ke liye UrlTree ya RedirectCommand return karo. Router ko navigation coordinate karne do; navigate() aur false ek hi branch mein mix karna avoid karo.

**Example samjho:** Router redirect handle karta hai.

[↑ Back to question index](#question-index)

### Q316

**What does a resolver do?**

**Level:** Intermediate · [Expanded answer in chapter](questions/13-routing.md#q316)

**English:** It retrieves data needed before route activation. It can produce a cleaner ready state for essential data, but it may delay navigation; secondary content can load after activation with visible loading state.

**Hinglish:** Resolver activation se pehle essential route data la sakta hai. Critical data ke liye fit, lekin secondary content ka load activation block kare to UX slow ho jayega.

[↑ Back to question index](#question-index)

### Q317

**A slow API resolver makes a page feel frozen. What should you change?**

**Level:** Scenario · [Expanded answer in chapter](questions/13-routing.md#q317)

**English:** Keep only essential activation-blocking data in the resolver, handle errors intentionally and add navigation progress. Move independent requests to the rendered feature so users can see progress.

**Hinglish:** Slow resolver mein sirf essential data rakho, errors map karo aur navigation progress show karo. Independent requests rendered component se load karao.

[↑ Back to question index](#question-index)

### Q318

**What does withComponentInputBinding offer?**

**Level:** Intermediate · [Expanded answer in chapter](questions/13-routing.md#q318)

**English:** It allows configured router data, parameters and related route state to bind to activated component inputs. Define typed inputs carefully, including defaults for missing values, and test navigations between parameter values.

**Practical example (illustrative excerpt)**

```typescript
provideRouter(routes, withComponentInputBinding());
// Routed component field: id = input.required<string>();
```

**Expected behavior:** A route parameter named id can bind to the component input.

**Hinglish:** withComponentInputBinding configured route params, data aur query values component inputs se link karta hai. Missing values ke defaults aur reused component navigation test karo.

**Example samjho:** Route data direct signal input se receive hota hai.

[↑ Back to question index](#question-index)

### Q319

**How can a component build safe relative navigation?**

**Level:** Intermediate · [Expanded answer in chapter](questions/13-routing.md#q319)

**English:** Use RouterLink relative to its route context or Router.navigate with an explicit relativeTo route. Compose segments rather than concatenating untrusted strings or bypassing the router.

**Practical example (illustrative excerpt)**

```typescript
this.router.navigate(['../', nextId], { relativeTo: this.route });
```

**Expected behavior:** Navigation resolves relative to the active route segment.

**Hinglish:** Relative navigation ke liye RouterLink ya Router.navigate commands aur relativeTo route use karo. Untrusted string concatenate karke URL build mat karo.

**Example samjho:** relativeTo current route base specify karta hai.

[↑ Back to question index](#question-index)

### Q320

**Why use router.navigateByUrl and navigate differently?**

**Level:** Intermediate · [Expanded answer in chapter](questions/13-routing.md#q320)

**English:** navigateByUrl accepts a URL string/UrlTree, useful for an exact URL; navigate takes commands and options for building route paths/query state. Use the method that matches intent and handles escaping.

**Hinglish:** navigateByUrl complete URL/UrlTree accept karta hai, navigate commands se segments aur query options build karta hai. Exact URL ya structured navigation ke intent ke hisaab se choose karo.

[↑ Back to question index](#question-index)

### Q321

**How can navigation errors be diagnosed?**

**Level:** Intermediate · [Expanded answer in chapter](questions/13-routing.md#q321)

**English:** Observe Router events and look for navigation cancellation/error causes, failed lazy chunks, guard results and resolver errors. Angular's debug tracing can help in a controlled development environment.

**Hinglish:** Router events se cancel/error reason, guard, resolver aur lazy-chunk failures inspect karo. Controlled dev environment mein debug tracing logging useful ho sakti hai.

[↑ Back to question index](#question-index)

### Q322

**Refreshing /orders/123 on hosting returns 404. Why?**

**Level:** Scenario · [Expanded answer in chapter](questions/13-routing.md#q322)

**English:** Client-side navigation worked, but the server does not rewrite application paths to the SPA entry or serve the appropriate SSR routes. Configure hosting fallback only for app routes and keep API/assets separate.

**Hinglish:** Client route direct refresh par 404 ho to host route fallback missing hai. SPA app paths ko index ya SSR server route par map karo; API/assets ko unrelated rewrite mat karo.

[↑ Back to question index](#question-index)

### Q323

**How does custom RouteReuseStrategy affect state?**

**Level:** Advanced · [Expanded answer in chapter](questions/13-routing.md#q323)

**English:** It can retain and reattach component trees rather than destroy them. This changes lifecycle and memory assumptions; define cache invalidation/limits and ensure sensitive states are not reused across accounts.

**Hinglish:** RouteReuseStrategy detached component tree cache karke later reattach kar sakti hai. Memory, disposal aur identity isolation define karo, sensitive state old account se restore mat karo.

[↑ Back to question index](#question-index)

### Q324

**A link should keep the current search filters during pagination. What would you do?**

**Level:** Scenario · [Expanded answer in chapter](questions/13-routing.md#q324)

**English:** Encode meaningful filter state in query parameters and update the page parameter via Router while deliberately preserving relevant keys. Distinguish default values from absent parameters and test direct bookmarked links.

**Practical example (illustrative excerpt)**

```typescript
// Angular component with router and current ActivatedRoute injected:
this.router.navigate([], {
  relativeTo: this.route,
  queryParams: { page: 2 },
  queryParamsHandling: 'merge',
});
```

**Expected behavior:** The page is updated while existing filter parameters are retained.

**Hinglish:** Search/filter state ko URL query params mein rakho jab bookmark/share useful ho. Page change par required filter params preserve karo aur direct link test karo.

**Example samjho:** Bookmarkable search filters safe rehte hain.

[↑ Back to question index](#question-index)

### Q325

**How do you protect an admin route end to end?**

**Level:** Advanced · [Expanded answer in chapter](questions/13-routing.md#q325)

**English:** Use client guards for convenient UI behavior, then authenticate and authorize every backend endpoint by verified capability/role. Test direct API access without the frontend, not just whether the route hides.

**Hinglish:** Admin access ke liye client guard UX deta hai, backend API har request par verified role/capability enforce kare. Direct unauthorized API access ka test zaroori hai.

[↑ Back to question index](#question-index)

## Answers · 14. HttpClient, networking and APIs

### Q326

**How do you make HttpClient available to a standalone Angular app?**

**Level:** Beginner · [Expanded answer in chapter](questions/14-http.md#q326)

**English:** HttpClient is available for injection by default from Angular 21 onward. Call provideHttpClient in application providers when configuring features such as interceptors or XSRF; Angular 22 defaults to fetch. Older Angular setups often require explicit provider registration. Use a service to own request contracts.

**Practical example (illustrative excerpt)**

```typescript
bootstrapApplication(App, { providers: [provideHttpClient()] });
```

**Expected behavior:** HttpClient becomes available from application DI.

**Hinglish:** Angular 21 se HttpClient default injectable hai. Feature configure karni ho to provideHttpClient use karo; Angular 22 default fetch backend use karta hai.

**Example samjho:** provideHttpClient se service injectable hoti hai.

[↑ Back to question index](#question-index)

### Q327

**What does HttpClient.get return?**

**Level:** Beginner · [Expanded answer in chapter](questions/14-http.md#q327)

**English:** It returns an observable of the configured response representation, usually the parsed body. Subscribing executes the request; passing a generic type does not validate the response payload.

**Practical example (illustrative excerpt)**

```typescript
const courses$ = this.http.get<Course[]>('/api/courses');
courses$.subscribe((courses) => console.log(courses.length));
```

**Expected behavior:** The subscribed request emits the typed response, without runtime schema validation.

**Hinglish:** HttpClient.get configured Observable return karta hai, usually parsed body. Subscribe par request execute hoti hai; typed generic payload ka runtime check nahi.

**Example samjho:** GET Observable subscribe par request karta hai; type runtime verify nahi hota.

[↑ Back to question index](#question-index)

### Q328

**How do responseType and observe affect an HTTP request?**

**Level:** Intermediate · [Expanded answer in chapter](questions/14-http.md#q328)

**English:** responseType controls representation such as JSON, text, blob or ArrayBuffer. observe selects the body, full response or event stream; literal option typing helps TypeScript select the correct return type.

**Practical example (illustrative excerpt)**

```typescript
this.http
  .get('/health', { responseType: 'text', observe: 'response' })
  .subscribe((r) => console.log(r.status, r.body));
```

**Expected behavior:** The full HTTP response includes status and a string body.

**Hinglish:** responseType body ka representation select karta hai, jaise blob/text/JSON. observe decide karta hai body, full response ya events milenge; literal option types use karo.

**Example samjho:** observe response se status, body dono milte hain.

[↑ Back to question index](#question-index)

### Q329

**Why are HttpParams and HttpHeaders treated as immutable?**

**Level:** Intermediate · [Expanded answer in chapter](questions/14-http.md#q329)

**English:** Methods add/set/delete return new instances rather than modifying the existing object. Save the returned instance or build parameters using a supported object option.

**Practical example (illustrative excerpt)**

```typescript
import { HttpParams } from '@angular/common/http';
let params = new HttpParams();
params.set('page', '2'); // discarded returned value
console.log(params.has('page')); // false
params = params.set('page', '2');
console.log(params.get('page')); // '2'
```

**Expected behavior:** Methods return new HttpParams; assignment preserves changes. [Deterministic behavior test](examples/bilingual-snippets.test.ts).

**Hinglish:** HttpParams aur HttpHeaders immutable hain: set/append/delete new instance return karte hain. Returned object assign karna bhoologe to request options unchanged rahenge.

**Example samjho:** Original object mutate nahi hota.

[↑ Back to question index](#question-index)

### Q330

**How can you send repeated query values?**

**Level:** Intermediate · [Expanded answer in chapter](questions/14-http.md#q330)

**English:** Use multiple parameter append operations or an approved query representation; configure server decoding explicitly. Avoid inventing a delimiter that conflicts with the backend's documented API contract.

**Practical example (illustrative excerpt)**

```typescript
const params = new HttpParams().append('tag', 'angular').append('tag', 'rxjs');
```

**Expected behavior:** Serializes as tag=angular&tag=rxjs.

**Hinglish:** Repeated query keys ke liye append multiple values ya documented query representation use karo. Server decoding contract match karo; invented delimiter problems create kar sakta hai.

**Example samjho:** append repeated query keys preserve karta hai.

[↑ Back to question index](#question-index)

### Q331

**What is an Angular HTTP interceptor?**

**Level:** Intermediate · [Expanded answer in chapter](questions/14-http.md#q331)

**English:** It handles requests/responses across clients, often adding authorized headers or tracking errors. Functional interceptors compose predictably; keep domain-specific decisions in the relevant API service.

**Hinglish:** HTTP interceptor centralized request/response behavior manage karta hai, jaise headers aur error tracking. Domain specific business logic owning API service mein hi rakho.

[↑ Back to question index](#question-index)

### Q332

**How are functional interceptors configured?**

**Level:** Intermediate · [Expanded answer in chapter](questions/14-http.md#q332)

**English:** Pass them through withInterceptors as a feature of provideHttpClient. Order matters because each interceptor wraps the subsequent chain and may modify the request or resulting events.

**Practical example (exercise excerpt)**

```typescript
import {
  provideHttpClient,
  withInterceptors,
  HttpInterceptorFn,
} from '@angular/common/http';
const demoHeader: HttpInterceptorFn = (req, next) =>
  next(req.clone({ setHeaders: { 'X-Client': 'interview-lab' } }));
export const providers = [provideHttpClient(withInterceptors([demoHeader]))];
```

**Expected behavior:** Cloned outgoing requests carry the demo header without modifying the original metadata. See [compiled example](examples/http-api.ts).

**Hinglish:** Functional interceptors ko provideHttpClient(withInterceptors([...])) se configure kar sakte ho. Chain ka order matter karta hai kyunki har interceptor next request/response ko wrap karta hai.

**Example samjho:** Functional interceptor order configuration se clear hai.

[↑ Back to question index](#question-index)

### Q333

**Why must interceptors clone request metadata?**

**Level:** Intermediate · [Expanded answer in chapter](questions/14-http.md#q333)

**English:** HttpRequest and headers/params are immutable by design. Clone with specific changes to preserve the original and allow predictable retries; request body objects are not automatically deeply immutable.

**Practical example (illustrative excerpt)**

```typescript
export const trace: HttpInterceptorFn = (req, next) =>
  next(req.clone({ setHeaders: { 'X-Client': 'web' } }));
```

**Expected behavior:** The cloned request contains the header without mutating the original.

**Hinglish:** HttpRequest metadata immutable hai, isliye req.clone se intended header/param update karo. Request body object automatically deep-immutable nahi, mutation se retries inconsistent ho sakti hain.

**Example samjho:** Interceptor original immutable request clone karta hai.

[↑ Back to question index](#question-index)

### Q334

**What is HttpContext useful for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/14-http.md#q334)

**English:** It carries per-request metadata through the interceptor chain without necessarily transmitting it to the server. Define typed context tokens for policies such as deliberate cache bypass or retry choices.

**Practical example (illustrative excerpt)**

```typescript
const SKIP_CACHE = new HttpContextToken(() => false);
const context = new HttpContext().set(SKIP_CACHE, true);
this.http.get('/api/items', { context });
```

**Expected behavior:** Interceptors can read the request-local option without adding an HTTP header.

**Hinglish:** HttpContext typed request-local metadata carry karta hai jo necessarily server ko transmit nahi hota. Cache bypass/retry policy jaise interceptor options ke liye useful hai.

**Example samjho:** Context sirf Angular request metadata hai; server header nahi.

[↑ Back to question index](#question-index)

### Q335

**How might an auth interceptor avoid leaking credentials?**

**Level:** Intermediate · [Expanded answer in chapter](questions/14-http.md#q335)

**English:** Attach credentials only for known trusted API origins and intended requests. Do not send bearer tokens to arbitrary URLs or third-party image/analytics requests; verify user session and handling of cross-origin requests.

**Hinglish:** Auth interceptor bearer token sirf approved API origin aur intended requests par attach kare. Arbitrary third-party analytics/image URLs par credentials leak mat hone do.

[↑ Back to question index](#question-index)

### Q336

**How does Angular handle an HTTP non-success response?**

**Level:** Intermediate · [Expanded answer in chapter](questions/14-http.md#q336)

**English:** The observable normally emits an HttpErrorResponse through its error channel. Distinguish server status, client/network failures and parsing errors before mapping them into domain-friendly messages.

**Hinglish:** Non-success HTTP result error channel mein HttpErrorResponse aata hai. Network/client parsing failure aur server status distinguish karo, domain-friendly error message return karo.

[↑ Back to question index](#question-index)

### Q337

**How should an API service represent loading state?**

**Level:** Intermediate · [Expanded answer in chapter](questions/14-http.md#q337)

**English:** Expose state for the relevant request or operation rather than a shared boolean that any request can clear. A tagged loading/success/error model or request counter can express concurrent behavior.

**Hinglish:** Concurrent calls ek shared loading boolean ko prematurely false kar sakti hain. Request-specific loading/success/error state ya active-request counter se manage karo.

[↑ Back to question index](#question-index)

### Q338

**How can an in-progress request be canceled?**

**Level:** Intermediate · [Expanded answer in chapter](questions/14-http.md#q338)

**English:** Unsubscribing from an active request usually aborts the browser-side transport. Server-side processing may already have started, so cancellation is not equivalent to rolling back a mutation.

**Practical example (illustrative excerpt)**

```typescript
query$
  .pipe(switchMap((q) => this.http.get('/api/search', { params: { q } })))
  .subscribe();
```

**Expected behavior:** A newer query unsubscribes the previous request.

**Hinglish:** Active HTTP Observable unsubscribe hone par browser transport generally abort hota hai. Server mutation already process kar chuka ho sakta hai; cancellation rollback nahi.

**Example samjho:** switchMap purani pending request cancel karta hai.

[↑ Back to question index](#question-index)

### Q339

**What is an HTTP request idempotency requirement?**

**Level:** Intermediate · [Expanded answer in chapter](questions/14-http.md#q339)

**English:** Repeating an operation should not repeat unintended effects. Use server-supported idempotency keys for selected mutation workflows, especially payments and order creation, rather than trusting a frontend flag.

**Hinglish:** Idempotency ensure karti hai repeat operation unintended duplicate effect na banaye. Payment/order ke liye backend-compatible idempotency keys use karo, frontend flag alone nahi.

[↑ Back to question index](#question-index)

### Q340

**How are file uploads constructed?**

**Level:** Intermediate · [Expanded answer in chapter](questions/14-http.md#q340)

**English:** Create FormData with files and required metadata, then POST it to an authorized endpoint. Let the browser establish the multipart boundary rather than manually setting an incompatible content-type header.

**Practical example (illustrative excerpt)**

```typescript
const body = new FormData();
body.append('resume', file);
this.http.post('/api/upload', body).subscribe();
```

**Expected behavior:** The browser supplies the multipart boundary; the server validates the file.

**Hinglish:** Upload ke liye file aur fields FormData mein add karke authorized endpoint POST karo. Multipart boundary browser ko set karne do, incompatible Content-Type manually mat set karo.

**Example samjho:** FormData mein file bhejo, Content-Type boundary manually mat set karo.

[↑ Back to question index](#question-index)

### Q341

**Can every HttpClient backend observe upload progress?**

**Level:** Intermediate · [Expanded answer in chapter](questions/14-http.md#q341)

**English:** No: Angular 22's default fetch transport cannot report upload progress. For browser-only upload progress, configure provideHttpClient(withXhr()) and use observe: 'events' plus reportProgress. Avoid withXhr in SSR because of its server-side security and deprecation concerns; test real events before displaying a percentage.

**Hinglish:** Angular 22 ka default fetch upload progress events nahi deta. Browser upload progress ke liye withXhr, events aur reportProgress consider karo; SSR mein XHR avoid karo.

[↑ Back to question index](#question-index)

### Q342

**What is a CORS error in browser applications?**

**Level:** Intermediate · [Expanded answer in chapter](questions/14-http.md#q342)

**English:** It is a browser cross-origin enforcement result, commonly because the response/preflight lacks allowed origin/header/method settings. Fix the server policy intentionally rather than disabling browser protections.

**Hinglish:** CORS browser ki cross-origin security enforcement hai. Allowed origin/method/header/preflight server policy correctly configure karo, browser protection disable karna fix nahi.

[↑ Back to question index](#question-index)

### Q343

**How can an API service support response validation?**

**Level:** Advanced · [Expanded answer in chapter](questions/14-http.md#q343)

**English:** Accept unknown at the network boundary, validate against runtime shape/constraints and convert to domain types. Treat malformed payloads as controlled failures and include representative contract tests.

**Hinglish:** API response unknown accept karke runtime schema/predicate se shape aur ranges verify karo. Malformed response ko explicit controlled failure banao, sirf generic cast mat karo.

[↑ Back to question index](#question-index)

### Q344

**Why avoid automatic token refresh retries for every HTTP error?**

**Level:** Advanced · [Expanded answer in chapter](questions/14-http.md#q344)

**English:** Only appropriate auth failures should initiate refresh, and refresh requests themselves must be excluded from recursive handling. Coordinate concurrent refreshes and clear session state if refresh fails.

**Hinglish:** Har HTTP error par token refresh karne se recursive loop ho sakta hai. Suitable auth failure par hi refresh, refresh request exclude aur failure par session reset karo.

[↑ Back to question index](#question-index)

### Q345

**Ten API calls return 401 simultaneously. What is the safe refresh design?**

**Level:** Scenario · [Expanded answer in chapter](questions/14-http.md#q345)

**English:** Perform one coordinated refresh where the protocol supports it, hold or retry eligible requests after success, and stop/clear session after failure. Never create uncapped refresh loops or replay unsafe requests without policy.

**Hinglish:** Multiple parallel 401 aayein to one coordinated refresh request use karo. Success ke baad eligible requests retry karo, failure par stop; unsafe write replay policy explicit honi chahiye.

[↑ Back to question index](#question-index)

### Q346

**A GET endpoint returns success but the spinner never disappears. Where do you look?**

**Level:** Scenario · [Expanded answer in chapter](questions/14-http.md#q346)

**English:** Inspect subscription lifecycle, error/status mapping and finalization scope. A shared spinner may be held by another pending request or incorrect counter; test success, error and cancellation separately.

**Hinglish:** Success ke baad spinner stuck hai to subscription terminal state, error mapping aur finalize scope check karo. Other pending request/counter ko bhi inspect aur cancellation test karo.

[↑ Back to question index](#question-index)

### Q347

**An API is returning 429. What should the client do?**

**Level:** Scenario · [Expanded answer in chapter](questions/14-http.md#q347)

**English:** Honor the documented retry-after/rate-limit policy where available, throttle user-triggered requests and show a clear recovery message. Avoid aggressive automatic retries that worsen contention.

**Hinglish:** 429 par server ka Retry-After/rate policy honor karo, user requests throttle karo aur recovery message show karo. Aggressive retries load aur badha sakti hain.

[↑ Back to question index](#question-index)

### Q348

**How do ETags help a frontend?**

**Level:** Advanced · [Expanded answer in chapter](questions/14-http.md#q348)

**English:** Conditional requests can ask whether a cached representation changed, reducing transfer when content is identical. Handle cache keys, validators and authenticated-data partitioning correctly; the server defines the policy.

**Practical example (conceptual diagram)**

```text
GET /profile → ETag: "v1"
GET /profile + If-None-Match: "v1" → 304 Not Modified
```

**Expected behavior:** A matching validator lets the client reuse a valid cached representation.

**Hinglish:** ETag conditional request se unchanged content dobara transfer nahi karna pad sakta. Cache key, validator aur authorized user-specific partitioning server policy ke mutabik ho.

**Example samjho:** ETag match ho to server body dobara send nahi karta; freshness policy zaroori.

[↑ Back to question index](#question-index)

### Q349

**A page shows results from a previous signed-out user after login. What network-layer fix is needed?**

**Level:** Scenario · [Expanded answer in chapter](questions/14-http.md#q349)

**English:** Clear session-scoped state and caches on identity transition, cancel old requests or reject their stale completion, and authorize server responses by current identity. Avoid caching personalized data as cross-user shared content.

**Hinglish:** Logout/login ke baad old result dikh raha hai to session-specific caches clear aur old requests cancel/reject karo. Backend current identity se data authorize kare.

[↑ Back to question index](#question-index)

### Q350

**How would you test an Angular HTTP service without real external network calls?**

**Level:** Advanced · [Expanded answer in chapter](questions/14-http.md#q350)

**English:** Use provideHttpClient followed by provideHttpClientTesting with HttpTestingController; assert URL, method, params and headers, flush controlled outcomes, and verify no outstanding requests remain.

**Practical example (illustrative excerpt)**

```typescript
// Angular TestBed setup (service and endpoint are application files):
TestBed.configureTestingModule({
  providers: [provideHttpClient(), provideHttpClientTesting()],
});
const http = TestBed.inject(HttpClient);
const mock = TestBed.inject(HttpTestingController);
http.get('/api/items').subscribe((items) => console.log(items));
mock.expectOne('/api/items').flush(['Angular']);
mock.verify();
```

**Expected behavior:** The subscriber receives ['Angular'] from the fake backend, with no real network call. Import TestBed and HTTP/testing APIs.

**Hinglish:** HTTP service unit test mein provideHttpClient ke baad provideHttpClientTesting register karo. HttpTestingController se actual method/URL/params check, fake result flush aur outstanding request verify karo.

**Example samjho:** Test controller request aur response control karta hai.

[↑ Back to question index](#question-index)

## Answers · 15. State management and application architecture

### Q351

**What is local component state?**

**Level:** Beginner · [Expanded answer in chapter](questions/15-state.md#q351)

**English:** State owned by one view, such as open/closed or selected tab. Keep it close to the view unless multiple features need a durable shared source.

**Hinglish:** Local state ek specific view ka data hai jaise active tab/dialog. Shared need na ho to global store mein unnecessary move mat karo.

[↑ Back to question index](#question-index)

### Q352

**What is application state versus server state?**

**Level:** Intermediate · [Expanded answer in chapter](questions/15-state.md#q352)

**English:** Application state represents client behavior and selected UI values; server state is an externally authoritative resource with freshness and synchronization requirements. Avoid treating every remote response as an indefinitely valid local truth.

**Hinglish:** Client application state UI behavior decide karti hai; server state external authoritative resource hai. Remote data ke liye freshness aur sync rule define karo.

[↑ Back to question index](#question-index)

### Q353

**What is a service-based state store?**

**Level:** Intermediate · [Expanded answer in chapter](questions/15-state.md#q353)

**English:** An injectable service privately owns state and exposes read-only signals/observables with intention-revealing methods. Scope the service according to its ownership and ensure consumers cannot mutate state references unexpectedly.

**Practical example (illustrative excerpt)**

```typescript
import { Injectable, signal } from '@angular/core';
@Injectable()
export class FavoritesStore {
  private readonly ids = signal<readonly string[]>([]);
  readonly favorites = this.ids.asReadonly();
  add(id: string) {
    this.ids.update((ids) => (ids.includes(id) ? ids : [...ids, id]));
  }
}
```

**Expected behavior:** The owner updates IDs; consumers only read the exposed signal.

**Hinglish:** Service store privately signal/Observable state own karta hai aur read-only state plus explicit update methods expose karta hai. Provider scope ownership ke according choose karo.

**Example samjho:** Store ownership clear hai aur duplicate ID add nahi hoti.

[↑ Back to question index](#question-index)

### Q354

**What is normalized state?**

**Level:** Intermediate · [Expanded answer in chapter](questions/15-state.md#q354)

**English:** It stores entities by stable IDs with explicit ordering/relationships elsewhere. It simplifies updates and reduces inconsistent duplicate copies, but may be overkill for small view models.

**Practical example (illustrative excerpt)**

```typescript
const entities = { 42: { id: 42, title: 'Angular' } };
const ids = [42];
const rows = ids.map((id) => entities[id as keyof typeof entities]);
```

**Expected behavior:** The data is stored by ID and selected in an ordered list.

**Hinglish:** Normalized state entities ko ID se map karti hai, ordering/relations separate rakh sakte hain. Duplicate data aur inconsistent updates kam hote hain, small view ke liye overkill bhi ho sakta hai.

**Example samjho:** Normalized state duplicate entity copies avoid karta hai.

[↑ Back to question index](#question-index)

### Q355

**Why distinguish derived state from stored state?**

**Level:** Intermediate · [Expanded answer in chapter](questions/15-state.md#q355)

**English:** Derived state can be recomputed from authoritative values, reducing duplicate updates and synchronization mistakes. Persist only independent facts or intentional user choices.

**Practical example (illustrative excerpt)**

```typescript
const cart = signal([{ price: 99, qty: 2 }]);
const total = computed(() =>
  cart().reduce((sum, item) => sum + item.price * item.qty, 0),
);
```

**Expected behavior:** Total is derived as 198 and follows cart changes.

**Hinglish:** Derived state authoritative values se calculate ho sakti hai. Use separately store karne se two sources sync karne padenge; independent facts hi store karo.

**Example samjho:** Derived total ka extra source of truth mat banao.

[↑ Back to question index](#question-index)

### Q356

**What are state transitions?**

**Level:** Intermediate · [Expanded answer in chapter](questions/15-state.md#q356)

**English:** They describe valid changes from one state to another in response to actions or events. Explicit transition rules make loading, success, failure and cancellation behavior easier to test.

**Practical example (conceptual diagram)**

```text
idle → loading → success
           └──→ error → retry → loading
```

**Expected behavior:** A feature's UI can express explicit valid transitions.

**Hinglish:** State transitions specify karte hain action/event ke response mein kaunsa next state valid hai. Loading, success, failure aur cancellation tests clear ho jaate hain.

**Example samjho:** State transition se loading/error/success flow predictably manage hota hai.

[↑ Back to question index](#question-index)

### Q357

**When is a reducer appropriate?**

**Level:** Intermediate · [Expanded answer in chapter](questions/15-state.md#q357)

**English:** It represents deterministic state updates as pure functions given previous state and actions. This suits complex inspectable workflows; simply changing a single input might not warrant reducer infrastructure.

**Practical example (illustrative excerpt)**

```typescript
function reducer(count: number, action: 'increment' | 'reset') {
  return action === 'reset' ? 0 : count + 1;
}
```

**Expected behavior:** reducer(2,'increment') returns 3 without mutating input.

**Hinglish:** Reducer previous state aur action se deterministic nayi state return karne wala pure function hai. Complex inspectable workflows ke liye useful, simple flag ke liye unnecessary.

**Example samjho:** Reducer pure state transition calculate karta hai.

[↑ Back to question index](#question-index)

### Q358

**What is NgRx Store's action model?**

**Level:** Intermediate · [Expanded answer in chapter](questions/15-state.md#q358)

**English:** Actions express domain events or intentions, reducers compute state changes, selectors derive values and effects coordinate side effects. Treat action payloads as explicit contracts; don't hide side effects in reducers.

**Hinglish:** NgRx Store actions events/intent represent karte hain, reducers state update, selectors derive aur effects side effects coordinate karte hain. Reducer pure rakho.

[↑ Back to question index](#question-index)

### Q359

**What is a selector?**

**Level:** Intermediate · [Expanded answer in chapter](questions/15-state.md#q359)

**English:** A selector obtains a specific or derived part of state, often memoized depending on the library API. It reduces coupling between components and state shape and should remain pure.

**Hinglish:** Selector state ka particular portion ya derived result expose karta hai, API ke mutabik memoized bhi ho sakta hai. View ko internal state shape se decouple rakho.

[↑ Back to question index](#question-index)

### Q360

**What is an NgRx effect?**

**Level:** Intermediate · [Expanded answer in chapter](questions/15-state.md#q360)

**English:** It observes relevant events and coordinates external work, often producing further actions. Keep concurrency/operator choice aligned to domain semantics and map failures without terminating long-lived processing.

**Hinglish:** NgRx effect relevant actions/streams observe karke external work aur next action coordinate karta hai. Error handling aisi ho ki long-lived pipeline terminate na ho.

[↑ Back to question index](#question-index)

### Q361

**When does a signal store fit an Angular feature?**

**Level:** Intermediate · [Expanded answer in chapter](questions/15-state.md#q361)

**English:** When feature state benefits from signal-based derived values and encapsulated update methods without a full global action store. Choose based on debugging, team conventions, lifecycle and complexity.

**Hinglish:** Feature ko signal-based derived state aur encapsulated updates chahiye to signal store useful hai. Global action store choose karne se pehle scale/team/debugging needs compare karo.

[↑ Back to question index](#question-index)

### Q362

**Why should API caching have an explicit freshness policy?**

**Level:** Intermediate · [Expanded answer in chapter](questions/15-state.md#q362)

**English:** Server data may change outside the current client. Define TTL/revalidation, invalidation after writes, scope by user and error behavior to avoid presenting stale state as current.

**Hinglish:** API cache mein freshness TTL/revalidation aur mutation ke baad invalidation define karo. User scope aur error behavior bhi important, stale data ko current na batao.

[↑ Back to question index](#question-index)

### Q363

**What is optimistic updating?**

**Level:** Intermediate · [Expanded answer in chapter](questions/15-state.md#q363)

**English:** The UI applies an expected change before the server confirms it, then reconciles with the outcome. Include rollback or conflict recovery and preserve authoritative server versions where needed.

**Hinglish:** Optimistic UI server confirmation ke pehle expected change dikhati hai. Failure par rollback/conflict recovery aur authoritative server revision reconcile karna zaroori hai.

[↑ Back to question index](#question-index)

### Q364

**How do you handle conflicting updates from two browser tabs?**

**Level:** Advanced · [Expanded answer in chapter](questions/15-state.md#q364)

**English:** Consider backend revision/ETag checks and a deliberate conflict resolution policy. Browser communication may notify UI but cannot be the authoritative consistency mechanism for shared server records.

**Hinglish:** Do tabs same record edit karein to backend revision/ETag check se conflict manage karo. Browser messaging UI notify kar sakti hai, server data consistency enforce nahi.

[↑ Back to question index](#question-index)

### Q365

**What is a facade service?**

**Level:** Intermediate · [Expanded answer in chapter](questions/15-state.md#q365)

**English:** It offers a stable feature-facing API that hides details of underlying state or API orchestration. It helps separate views from implementation, provided it does not become an unstructured global service.

**Hinglish:** Facade feature ka stable API deta hai, underlying store/HTTP decisions hide karta hai. Ye useful boundary hai, har unrelated operation ka global junk service nahi.

[↑ Back to question index](#question-index)

### Q366

**What is a presentation component versus a container?**

**Level:** Intermediate · [Expanded answer in chapter](questions/15-state.md#q366)

**English:** Presentation components focus on view rendering and user interaction through inputs/outputs; containers coordinate data and feature state. The distinction is a guideline, not a mandatory component hierarchy.

**Practical example (conceptual diagram)**

```text
Container (loads data, saves) → input → Presentation component
                               ← output ← user action
```

**Expected behavior:** The presentational view remains independent of the data-loading service.

**Hinglish:** Presentation component view aur inputs/outputs par focus karta hai, container fetch/orchestration/state own karta hai. Ye design guideline hai, forced hierarchy nahi.

**Example samjho:** Container data manage karta hai; presentation UI aur events handle karta hai.

[↑ Back to question index](#question-index)

### Q367

**When should URL state be preferred over global stores?**

**Level:** Intermediate · [Expanded answer in chapter](questions/15-state.md#q367)

**English:** When state changes navigation meaning or should survive reload/bookmark/share, such as a selected product, search or filters. Temporary dialog motion or secret data usually should not be stored in URLs.

**Hinglish:** State bookmark/share/reload hone layak navigation meaning rakhti hai to URL params use karo. Temporary animation aur confidential data URL mein store mat karo.

[↑ Back to question index](#question-index)

### Q368

**What is the appropriate use of localStorage for Angular state?**

**Level:** Intermediate · [Expanded answer in chapter](questions/15-state.md#q368)

**English:** It can retain non-sensitive preferences or drafts on a device. Validate/version stored data and handle storage failure; avoid privileged credentials and private data that attackers/scripts or other local users could access.

**Hinglish:** localStorage non-sensitive preference ya suitable draft retain kar sakta hai. Stored values validate/version karo, storage failure handle aur privileged secrets/private data avoid karo.

[↑ Back to question index](#question-index)

### Q369

**What risks accompany persisted global stores?**

**Level:** Advanced · [Expanded answer in chapter](questions/15-state.md#q369)

**English:** Old serialized shapes, cross-account leakage, unbounded storage and sensitive data exposure can all outlive app releases. Use versioned allowlists, migrations and account isolation, and respect consent policies.

**Hinglish:** Persisted store old shape, cross-account leakage, storage overflow aur sensitive exposure la sakta hai. Versioned allowlist, account isolation, migrations aur consent rules implement karo.

[↑ Back to question index](#question-index)

### Q370

**Two unrelated features both update the same global loading property. What design change helps?**

**Level:** Scenario · [Expanded answer in chapter](questions/15-state.md#q370)

**English:** Represent loading per feature/action or maintain an explicit request counter. Use selectors to compute a global busy view rather than letting competing requests blindly toggle a single boolean.

**Hinglish:** Do features global loading flag ko separately toggle karein to race aayegi. Per-feature/action status ya counter rakho aur global busy selector se derive karo.

[↑ Back to question index](#question-index)

### Q371

**A notification badge is stale after a modal marks a message read. How do you fix the architecture?**

**Level:** Scenario · [Expanded answer in chapter](questions/15-state.md#q371)

**English:** Have both consumers derive from one appropriately scoped state owner; write through an explicit feature operation and reconcile server responses. Do not maintain two unrelated copies of the unread count.

**Hinglish:** Modal message read kare lekin badge stale ho to unread count ka one source of truth banao. State owner update kare aur server result reconcile karo.

[↑ Back to question index](#question-index)

### Q372

**How should an entity store handle deletion and references?**

**Level:** Advanced · [Expanded answer in chapter](questions/15-state.md#q372)

**English:** Remove or mark the entity according to domain rules, update related indexes/selections atomically, and define how missing references render safely. Use server transactions where cross-resource consistency requires them.

**Hinglish:** Entity deletion par domain rule se entity aur related indexes/selection update karo. Missing reference safe render karo aur server cross-resource consistency transaction se maintain kare.

[↑ Back to question index](#question-index)

### Q373

**An app consumes data with an eventual-consistency backend and reads stale results immediately after writes. What can the UI do?**

**Level:** Scenario · [Expanded answer in chapter](questions/15-state.md#q373)

**English:** Display pending or acknowledged state, reconcile with revisions and retry/revalidate within a bounded policy. Avoid misleading users into thinking a write failed solely because one subsequent read lagged.

**Hinglish:** Eventually consistent backend mein write acknowledgement ke baad read temporarily old ho sakta hai. Pending/acknowledged state show karo aur bounded revalidation/revision comparison use karo.

[↑ Back to question index](#question-index)

### Q374

**How do you compare NgRx, shared signals and component state in interviews?**

**Level:** Advanced · [Expanded answer in chapter](questions/15-state.md#q374)

**English:** Choose the simplest ownership suitable for the feature. Compare scale, concurrency/debugging, testing, ecosystem needs and team conventions rather than declaring a global store always necessary.

**Hinglish:** NgRx, shared signals aur component state compare karte waqt ownership/scale, concurrency, debugging aur team conventions dekho. Har simple feature ko global store nahi chahiye.

[↑ Back to question index](#question-index)

### Q375

**A service used by one route unexpectedly retains another route's account data. Where is the state boundary wrong?**

**Level:** Scenario · [Expanded answer in chapter](questions/15-state.md#q375)

**English:** Inspect provider scope and cache identity, and reset/partition identity-dependent state across changes. Verify navigation, logout and old in-flight response isolation.

**Hinglish:** Route service old account data retain kar rahi hai to provider lifetime/cache identity inspect karo. Identity switch par partition/reset aur late response isolation test karo.

[↑ Back to question index](#question-index)

## Answers · 16. Performance, deferrable views, builds and PWA

### Q376

**What is code splitting?**

**Level:** Beginner · [Expanded answer in chapter](questions/16-performance.md#q376)

**English:** It divides code into separately loadable chunks based on dynamic boundaries such as lazy routes. Users can fetch needed code first without loading every feature at startup.

**Practical example (illustrative excerpt)**

```typescript
const module = await import('./report-export');
await module.exportReport();
```

**Expected behavior:** The feature module is loaded on demand if the bundler preserves the split.

**Hinglish:** Code splitting application code ko separate chunks banata hai. Lazy routes jaise dynamic boundaries se user initial screen ke required assets pehle download kar sakta hai.

**Example samjho:** Dynamic import se optional feature chunk lazy load ho sakta hai.

[↑ Back to question index](#question-index)

### Q377

**How do deferrable views differ from lazy routes?**

**Level:** Intermediate · [Expanded answer in chapter](questions/16-performance.md#q377)

**English:** A defer block can postpone loading/rendering a portion of an existing route's template. Lazy routing defers a larger navigational feature; both can reduce startup cost if dependencies are eligible for splitting.

**Hinglish:** @defer existing route ke template ke kisi hissa ka code/render postpone kar sakta hai. Lazy route poore navigational feature ko defer karta hai; splitting eligibility check karo.

[↑ Back to question index](#question-index)

### Q378

**What can trigger an @defer block?**

**Level:** Intermediate · [Expanded answer in chapter](questions/16-performance.md#q378)

**English:** Supported triggers include combinations of idle, viewport, interaction, hover, timer, immediate or a when expression. Match triggers to user need and test keyboard/accessibility behavior.

**Practical example (illustrative excerpt)**

```html
@defer (on viewport; prefetch on idle) {
  <app-heavy-chart />
} @placeholder {
  <p>Chart preview</p>
} @loading {
  <p>Loading chart...</p>
} @error {
  <p>Chart unavailable</p>
}
```

**Expected behavior:** An eligible deferred dependency can prefetch at idle and render after the viewport trigger.

**Hinglish:** @defer idle, viewport, interaction, hover, timer, immediate ya when expression se trigger ho sakta hai. User requirement aur accessible keyboard behavior ke according trigger select karo.

**Example samjho:** Placeholder aur loading/error visible; actual code splitting ko build mein verify karo.

[↑ Back to question index](#question-index)

### Q379

**What is a defer placeholder?**

**Level:** Intermediate · [Expanded answer in chapter](questions/16-performance.md#q379)

**English:** It renders while the deferred main content has not loaded. Use lightweight, stable-layout and accessible placeholder content that does not unexpectedly jump or hide essential text.

**Practical example (illustrative excerpt)**

```html
@defer (on viewport) {
  <app-chart />
} @placeholder {
  <p>Chart preview</p>
}
```

**Expected behavior:** Placeholder participates in layout before the chart is loaded.

**Hinglish:** Deferred main content ready na ho tab placeholder lightweight markup dikhata hai. Stable layout rakho taaki content shift aur confusing blank UI na ho.

**Example samjho:** Chart load se pehle placeholder space occupy karta hai.

[↑ Back to question index](#question-index)

### Q380

**How do defer loading and error blocks improve experience?**

**Level:** Intermediate · [Expanded answer in chapter](questions/16-performance.md#q380)

**English:** Loading communicates pending deferred dependency retrieval; error provides a fallback if loading fails. Choose meaningful messages and retries according to the feature, not a blank layout.

**Practical example (illustrative excerpt)**

```html
@defer {
  <app-report />
} @loading {
  Loading report
} @error {
  Could not load report
}
```

**Expected behavior:** Loading and dependency-load failure have distinct fallback UI.

**Hinglish:** @loading dependencies fetch hone ka feedback deta hai; @error fallback error state show karta hai. Blank screen ki jagah understandable status aur suitable recovery provide karo.

**Example samjho:** Deferred dependency loading/error ke liye alag UI milti hai.

[↑ Back to question index](#question-index)

### Q381

**Why might a deferred component still appear in the eager bundle?**

**Level:** Intermediate · [Expanded answer in chapter](questions/16-performance.md#q381)

**English:** It may be referenced eagerly outside a defer boundary or not meet lazy dependency criteria. Inspect actual generated chunks and imports rather than inferring splitting from template syntax alone.

**Hinglish:** Deferred component kahin aur eagerly imported ya splitting criteria satisfy nahi karta to eager bundle mein aa sakta hai. Emitted chunks aur network loads actual verify karo.

[↑ Back to question index](#question-index)

### Q382

**What does prefetching deferred dependencies change?**

**Level:** Intermediate · [Expanded answer in chapter](questions/16-performance.md#q382)

**English:** It can fetch dependencies before the display trigger so the feature arrives sooner on demand. Extra speculative bandwidth may hurt limited connections; tune with measured usage.

**Hinglish:** Prefetch defer trigger se pehle dependency download karta hai. Later interaction faster ho sakti hai, par speculative bandwidth limited connection ko hurt kar sakti hai.

[↑ Back to question index](#question-index)

### Q383

**What is NgOptimizedImage designed to improve?**

**Level:** Intermediate · [Expanded answer in chapter](questions/16-performance.md#q383)

**English:** It supplies image-loading and sizing guidance optimized for web performance, including priority/LCP handling and responsive configuration. Use explicit dimensions and appropriate loading settings rather than marking every image as priority.

**Practical example (illustrative excerpt)**

```html
<img ngSrc="hero.webp" width="1200" height="600" priority alt="Course" />
```

**Expected behavior:** With NgOptimizedImage imported, the primary image has explicit dimensions and loading priority.

**Hinglish:** NgOptimizedImage image loading, dimensions aur priority/LCP optimization mein help karta hai. Har image priority mat karo; responsive sizing aur appropriate loading set karo.

**Example samjho:** Image sizing layout shift reduce karta hai aur hero ko priority milti hai.

[↑ Back to question index](#question-index)

### Q384

**Why should a team track Largest Contentful Paint?**

**Level:** Intermediate · [Expanded answer in chapter](questions/16-performance.md#q384)

**English:** It measures when the largest relevant content item becomes visible in a viewport. Investigate critical CSS, image loading, server latency and render work; one lab run does not represent all real users.

**Hinglish:** LCP viewport ke largest relevant content ke visible hone ki timing measure karta hai. Slow image, server delay, critical CSS aur render work analyze karo.

[↑ Back to question index](#question-index)

### Q385

**What are Interaction to Next Paint and Cumulative Layout Shift?**

**Level:** Intermediate · [Expanded answer in chapter](questions/16-performance.md#q385)

**English:** INP tracks responsiveness around user interactions; CLS reflects unexpected layout shifts. Reduce expensive callbacks and reserve layout space for dynamic assets, rather than optimizing network bytes alone.

**Hinglish:** INP real user interaction responsiveness ko assess karta hai, CLS unwanted layout shifts ko. Long JS handlers reduce aur images/dynamic sections ke liye space reserve karo.

[↑ Back to question index](#question-index)

### Q386

**Why virtualize a list?**

**Level:** Intermediate · [Expanded answer in chapter](questions/16-performance.md#q386)

**English:** Render only a window of visible items rather than thousands of DOM rows simultaneously. Use suitable scrolling/layout tools and test focus restoration, variable heights and accessibility as well as performance.

**Hinglish:** Virtual scrolling mein visible window ke items render karte hain instead of thousands of DOM nodes. Variable height, keyboard focus aur accessibility bhi test karo.

[↑ Back to question index](#question-index)

### Q387

**How do Angular CLI budgets help?**

**Level:** Intermediate · [Expanded answer in chapter](questions/16-performance.md#q387)

**English:** Build budgets can warn or fail based on configured asset sizes. They prevent unnoticed growth when monitored alongside user-centric measures; choose targets appropriate to the application and device audience.

**Practical example (illustrative excerpt)**

```json
{
  "budgets": [
    { "type": "initial", "maximumWarning": "500kb", "maximumError": "1mb" }
  ]
}
```

**Expected behavior:** The configured build target warns or fails above specified initial bundle thresholds.

**Hinglish:** CLI budgets build asset size limit par warning/error de sakti hain. App/audience ke hisaab se targets define karo aur user performance metrics ke saath monitor karo.

**Example samjho:** Bundle threshold exceed ho to build warning/error deta hai.

[↑ Back to question index](#question-index)

### Q388

**Why can large third-party dependencies defeat tree shaking?**

**Level:** Intermediate · [Expanded answer in chapter](questions/16-performance.md#q388)

**English:** Side effects, broad imports or incompatible packaging may retain unused code. Import supported entry points and inspect bundle output; do not assume a shorter source line means a smaller bundle.

**Hinglish:** Third-party package ke side effects, broad imports ya incompatible exports tree shaking limit kar sakte hain. Supported entry points use karo aur actual bundle analyze karo.

[↑ Back to question index](#question-index)

### Q389

**What is differential performance across devices?**

**Level:** Intermediate · [Expanded answer in chapter](questions/16-performance.md#q389)

**English:** Fast developer machines can conceal costly parsing, long tasks and memory use on low-end devices. Measure a representative mobile CPU/network and real-user data where available.

**Hinglish:** Developer desktop faster hone se slow mobile ke parse, memory aur long-task issues hide ho sakte hain. Representative mobile CPU/network aur real users ke metrics test karo.

[↑ Back to question index](#question-index)

### Q390

**What is source-map handling in production?**

**Level:** Intermediate · [Expanded answer in chapter](questions/16-performance.md#q390)

**English:** Source maps help debug minified code but may expose source/structure. Configure publication and access deliberately according to security and monitoring requirements; never rely on minification to conceal secrets.

**Hinglish:** Source map minified code debug karne mein help karta hai, par source structure expose kar sakta hai. Publication/access policy define karo; minification secrets hide nahi karti.

[↑ Back to question index](#question-index)

### Q391

**Why should API paging be considered for very large tables?**

**Level:** Intermediate · [Expanded answer in chapter](questions/16-performance.md#q391)

**English:** It limits transfer, parsing and client memory. Provide stable server sorting/filtering and clear pagination state; streaming or virtualization alone may not solve backend transfer cost.

**Hinglish:** Large table mein server pagination transfer, parsing aur memory cost limit karti hai. Stable sorting/filtering aur clear page state chahiye; virtualization alone network size nahi reduce karti.

[↑ Back to question index](#question-index)

### Q392

**When can a Web Worker help an Angular app?**

**Level:** Intermediate · [Expanded answer in chapter](questions/16-performance.md#q392)

**English:** It offloads expensive CPU work such as parsing or transformations from the main thread. Transfer and serialization have costs; workers cannot access ordinary DOM directly, and support SSR fallbacks where needed.

**Practical example (conceptual diagram)**

```text
Main thread → worker.postMessage(input) → worker computation
Main thread ← message event ← result
```

**Expected behavior:** CPU-heavy pure work can run off the UI thread; messaging overhead still matters.

**Hinglish:** Web Worker heavy computation main thread se bahar chala sakta hai. DOM direct accessible nahi; serialization cost aur SSR fallback consider karke offload karo.

**Example samjho:** Worker UI thread se calculation offload karta hai.

[↑ Back to question index](#question-index)

### Q393

**What does an Angular service worker offer?**

**Level:** Intermediate · [Expanded answer in chapter](questions/16-performance.md#q393)

**English:** It can cache configured app assets/data and coordinate version updates for supported HTTPS/browser deployments. It does not automatically provide correct offline semantics for every API or secure user-specific data.

**Hinglish:** Angular service worker configured assets/data cache aur version updates manage kar sakta hai. HTTPS/browser support aur actual offline behavior test karo; private data safety automatic nahi.

[↑ Back to question index](#question-index)

### Q394

**How should a PWA cache private responses?**

**Level:** Advanced · [Expanded answer in chapter](questions/16-performance.md#q394)

**English:** Default to no shared persistent caching of sensitive or personalized responses unless a reviewed offline design isolates and removes data safely. Cache policy must match authentication and privacy obligations.

**Hinglish:** Sensitive PWA responses ko shared persistent cache mein default store mat karo. Required offline mode mein reviewed isolation, deletion aur authentication policy implement karo.

[↑ Back to question index](#question-index)

### Q395

**Why is atomic deployment of HTML and chunks important?**

**Level:** Advanced · [Expanded answer in chapter](questions/16-performance.md#q395)

**English:** Users running a previous entry point may still request old lazy chunks. Keep versioned assets available during rollout and ensure HTML points to a complete new build; handle failed lazy loads with an appropriate recovery path.

**Hinglish:** New HTML compatible hashed chunks ko reference kare aur existing users ke old chunks rollout ke dauran available rahein. Partial deployment se lazy-load failure aa sakta hai.

[↑ Back to question index](#question-index)

### Q396

**After deployment a lazy route fails with chunk-load errors. How would you diagnose?**

**Level:** Scenario · [Expanded answer in chapter](questions/16-performance.md#q396)

**English:** Check stale entry HTML, service worker versioning, deleted chunks and CDN availability. Restore compatible assets and correct deployment/cache policy rather than merely telling users to clear all browser data.

**Hinglish:** Lazy chunk deployment ke baad fail ho to stale HTML, service worker version, deleted assets aur CDN access check karo. Cache/deployment fix karo, user se blindly clear-all mat karwao.

[↑ Back to question index](#question-index)

### Q397

**A signal-based search feature performs full sorting on each keystroke. What optimizations fit?**

**Level:** Scenario · [Expanded answer in chapter](questions/16-performance.md#q397)

**English:** Separate sorted data from the query so sorting happens only when its source changes. Debounce input with RxJS's debounceTime or, if evaluating an experimental API, Angular 22's debounced signal resource; its pending value may be the last resolved one. Measure CPU/latency and consider paging or workers.

**Hinglish:** Search input har keystroke par sort kare to sorted list separately derive karo. RxJS debounceTime stable option hai; Angular 22 debounced signal resource experimental hai.

[↑ Back to question index](#question-index)

### Q398

**An app becomes slower each time a component is opened. What do you investigate?**

**Level:** Scenario · [Expanded answer in chapter](questions/16-performance.md#q398)

**English:** Capture memory and performance snapshots across repeated mounts, look for retained DOM, listeners, subscriptions and timers. Verify teardown effects and state reuse; compare same interaction over several cycles.

**Hinglish:** Repeated component open par memory slow ho to heap snapshots aur performance trace compare karo. Retained DOM, listeners, timers, subscriptions aur teardown inspect karo.

[↑ Back to question index](#question-index)

### Q399

**How do you distinguish compile-time optimization from runtime optimization?**

**Level:** Advanced · [Expanded answer in chapter](questions/16-performance.md#q399)

**English:** Build optimization reduces delivered bytes and initialization costs; runtime optimization reduces work during real interactions. A smaller initial chunk can still render slowly, so measure each dimension separately.

**Hinglish:** Build optimization delivered bytes/startup cost reduce karti hai; runtime optimization real interactions ke work ko. Smaller bundle ka matlab faster interaction guaranteed nahi.

[↑ Back to question index](#question-index)

### Q400

**A performance PR reduces screenshots by removing accessible labels and focus indicators. Is it acceptable?**

**Level:** Scenario · [Expanded answer in chapter](questions/16-performance.md#q400)

**English:** No. Preserve semantic and accessibility contracts, then optimize avoidable scripting, layout or bytes. Include representative keyboard flows in regression tests to catch harmful trade-offs.

**Hinglish:** Accessible labels/focus indicators remove karke performance improve karna valid trade-off nahi. Avoidable scripting/layout optimize karo aur keyboard regression tests rakho.

[↑ Back to question index](#question-index)

## Answers · 17. SSR, prerendering, hydration and SEO

### Q401

**What is client-side rendering?**

**Level:** Beginner · [Expanded answer in chapter](questions/17-ssr.md#q401)

**English:** The browser loads scripts and builds the application view using client execution. It works well for many interactive screens but initial meaningful content may depend on script/network timing.

**Practical example (conceptual diagram)**

```text
Browser requests shell → downloads JS → Angular renders content
```

**Expected behavior:** In client rendering, application content appears after client execution.

**Hinglish:** CSR mein browser JavaScript load karke application view build karta hai. Interactive app ke liye useful, par first meaningful content network/execution timing par depend kar sakta hai.

**Example samjho:** CSR mein browser JavaScript run karke content banata hai.

[↑ Back to question index](#question-index)

### Q402

**What is server-side rendering?**

**Level:** Intermediate · [Expanded answer in chapter](questions/17-ssr.md#q402)

**English:** A server renders HTML for a request so initial content can arrive before browser initialization. SSR needs environment-appropriate code, data/privacy policy, and client integration for subsequent interaction.

**Practical example (conceptual diagram)**

```text
Browser → server renders route HTML → HTML displayed → client bootstraps/hydrates
```

**Expected behavior:** Server-rendered content can appear before Angular finishes client startup.

**Hinglish:** SSR mein server request ke liye initial HTML render karta hai. Client startup se pehle content mil sakta hai; server-compatible code, data privacy aur later interaction plan karo.

**Example samjho:** SSR server se rendered HTML deta hai; interactivity client boot par aati hai.

[↑ Back to question index](#question-index)

### Q403

**What is prerendering?**

**Level:** Intermediate · [Expanded answer in chapter](questions/17-ssr.md#q403)

**English:** It builds HTML for chosen routes ahead of time, often at build or generation time. It is effective for fixed public pages but cannot generate a live per-user state for later unknown requests.

**Practical example (conceptual diagram)**

```text
Build → render known route /about → static about/index.html → CDN
```

**Expected behavior:** The generated snapshot does not execute a server render per request.

**Hinglish:** Prerender build/generation ke waqt chosen routes ka HTML bana deta hai. Public fixed content ke liye fit, future unknown personalized user state ke liye nahi.

**Example samjho:** Prerender build time pe static page banata hai.

[↑ Back to question index](#question-index)

### Q404

**How can hybrid rendering benefit an Angular app?**

**Level:** Intermediate · [Expanded answer in chapter](questions/17-ssr.md#q404)

**English:** Choose suitable render modes per route: static public content, server-rendered dynamic public pages and client-rendered private interactive areas where appropriate. Consider caching and infrastructure rather than using one mode blindly.

**Hinglish:** Hybrid app per-route render mode choose karti hai: static content prerender, dynamic public SSR, private interactive screen CSR. Hosting aur cache/security policy saath decide karo.

[↑ Back to question index](#question-index)

### Q405

**What is hydration?**

**Level:** Intermediate · [Expanded answer in chapter](questions/17-ssr.md#q405)

**English:** It lets client Angular reuse existing server-rendered DOM and connect its interactive state rather than discarding and recreating everything. Consistency between initial server and client rendering is essential.

**Practical example (conceptual diagram)**

```text
Server DOM: <h1>Course</h1>
               ↓ reuse matching nodes
Client Angular attaches bindings and event listeners
```

**Expected behavior:** Hydration reuses matching server-rendered markup instead of discarding it.

**Hinglish:** Hydration server-rendered existing DOM ko reuse karti aur Angular interaction attach karti hai. Server/client initial structure consistent nahi hua to mismatch aa sakta hai.

**Example samjho:** Hydration existing DOM reuse karke interactive banata hai.

[↑ Back to question index](#question-index)

### Q406

**What does incremental hydration change?**

**Level:** Intermediate · [Expanded answer in chapter](questions/17-ssr.md#q406)

**English:** It allows selected deferred parts of server-rendered content to become interactive at different times, based on supported triggers. Initial HTML can be present while certain JavaScript work waits; ensure users have clear interaction behavior.

**Hinglish:** Incremental hydration mein server content pehle aa sakta hai aur selected deferred regions supported triggers se later interactive bante hain. Early interaction ka feedback clear hona chahiye.

[↑ Back to question index](#question-index)

### Q407

**Why can direct DOM manipulation create hydration mismatch errors?**

**Level:** Intermediate · [Expanded answer in chapter](questions/17-ssr.md#q407)

**English:** Hydration expects a compatible DOM structure that Angular rendered on the server. Unmanaged node insertion/removal can alter what the client expects; use declarative rendering or documented browser-only integration timing.

**Hinglish:** SSR ke rendered nodes ko hydration se pehle manually add/remove karoge to Angular expected tree se mismatch ho sakta hai. Declarative rendering ya documented timing use karo.

[↑ Back to question index](#question-index)

### Q408

**What is event replay useful for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/17-ssr.md#q408)

**English:** It can capture relevant early user interactions before hydration and replay them once the app is ready, improving perceived responsiveness. It does not make an unhydrated app fully interactive or solve duplicated server mutation logic.

**Hinglish:** Event replay hydration se pehle ke supported user events capture karke ready hone ke baad replay kar sakta hai. Ye poore unhydrated app ko turant interactive nahi banata.

[↑ Back to question index](#question-index)

### Q409

**Why avoid referencing window and document blindly in a component?**

**Level:** Intermediate · [Expanded answer in chapter](questions/17-ssr.md#q409)

**English:** Server execution may not provide browser globals or equivalent behavior. Use platform-appropriate dependencies and browser-only render callbacks for actual DOM tasks.

**Practical example (illustrative excerpt)**

```typescript
// Browser-only DOM work in a component constructor
afterNextRender(() => this.widget.initialize());
```

**Expected behavior:** The render callback does not run during SSR.

**Hinglish:** SSR environment mein window/local browser document available hone ki guarantee nahi. Platform-appropriate dependency aur browser-only render callback use karke DOM access karo.

**Example samjho:** Browser dependent widget SSR mein initialize nahi hota.

[↑ Back to question index](#question-index)

### Q410

**When might isPlatformBrowser be useful?**

**Level:** Intermediate · [Expanded answer in chapter](questions/17-ssr.md#q410)

**English:** It distinguishes the browser platform for truly browser-specific behavior. Do not conditionally change initial markup in a way that breaks hydration unless the server/client rendering design explicitly supports that.

**Hinglish:** isPlatformBrowser browser-specific operation guard karta hai. Initial template ko sirf platform check se drastically change karna hydration mismatch create kar sakta hai.

[↑ Back to question index](#question-index)

### Q411

**How should a browser-dependent third-party library be loaded for SSR?**

**Level:** Intermediate · [Expanded answer in chapter](questions/17-ssr.md#q411)

**English:** Avoid importing/evaluating browser-only code in server paths when unsafe. Dynamically load it in an appropriate browser lifecycle, then ensure fallback markup, teardown and hydration compatibility.

**Hinglish:** Browser-only third-party library server import/evaluation mein crash kar sakti hai. Browser lifecycle mein dynamic import karo, fallback markup aur widget cleanup ensure karo.

[↑ Back to question index](#question-index)

### Q412

**What is transfer state useful for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/17-ssr.md#q412)

**English:** TransferState makes selected server-side data available from the initial HTML to the browser. Angular's HTTP transfer cache normally caches eligible GET, HEAD and QUERY reads; credentials and private/no-store/no-cache policies exclude requests in documented cases. Explicitly exclude personalized endpoints (for example transferCache: false), and never embed secrets or rely on this mechanism as a CDN privacy control.

**Practical example (illustrative excerpt)**

```typescript
// Inside an injected HttpClient service:
return this.http.get('/api/profile', { transferCache: false });
```

**Expected behavior:** The personalized request is explicitly excluded from HTTP transfer caching.

**Hinglish:** TransferState server data initial HTML mein encode karke browser duplicate work kam kar sakta hai. HTTP transfer cache eligible reads ke liye hai; personalized endpoints explicitly exclude karo.

**Example samjho:** Profile response ko initial HTML transfer cache mein reuse nahi karna.

[↑ Back to question index](#question-index)

### Q413

**What danger accompanies caching SSR HTML?**

**Level:** Intermediate · [Expanded answer in chapter](questions/17-ssr.md#q413)

**English:** A shared CDN cache could serve one user's personalized rendered content to another user. Use correct cache scope and no-store/private behavior for sensitive pages.

**Practical example (illustrative excerpt)**

```text
Cache-Control: private, no-store
```

**Expected behavior:** Example response policy for private SSR HTML. The application/CDN configuration must honor it and avoid storing personalized responses.

**Hinglish:** Shared CDN cache personalized SSR HTML store kare to account A ka data account B ko mil sakta hai. Sensitive routes par private/no-store aur cache isolation enforce karo.

**Example samjho:** Shared cache leak rokne ke liye server aur CDN rules test karo.

[↑ Back to question index](#question-index)

### Q414

**How do deterministic IDs and timestamps support hydration?**

**Level:** Intermediate · [Expanded answer in chapter](questions/17-ssr.md#q414)

**English:** Server and client first-rendered structure should match. Random IDs and local timestamps can produce mismatches; pass explicit stable data or defer browser-dependent output until an appropriate point.

**Practical example (illustrative excerpt)**

```typescript
const itemId = 'course-' + course.id;
```

**Expected behavior:** The stable data ID remains equal on server and client.

**Hinglish:** Random ID/timestamp server aur client par alag ho sakte hain, hydration structure mismatch create karenge. Stable input pass karo ya browser-specific output appropriate stage tak defer karo.

**Example samjho:** Random IDs ke bajay stable data ID hydration match rakhta hai.

[↑ Back to question index](#question-index)

### Q415

**How is SEO affected by rendering strategy?**

**Level:** Intermediate · [Expanded answer in chapter](questions/17-ssr.md#q415)

**English:** SSR or prerender can expose meaningful HTML sooner to crawlers and social previews; CSR can still be indexed in some contexts. Content quality, URLs, metadata, crawlability and real accessibility matter more than claiming SSR guarantees rankings.

**Hinglish:** SSR/prerender crawler ko meaningful HTML jaldi de sakte hain, par search ranking guarantee nahi. Quality content, canonical URLs, metadata aur crawlability maintain karo.

[↑ Back to question index](#question-index)

### Q416

**How should page titles and meta descriptions change with routes?**

**Level:** Intermediate · [Expanded answer in chapter](questions/17-ssr.md#q416)

**English:** Set them using suitable Angular Router/Title/Meta mechanisms and ensure SSR outputs correct page-specific metadata. Provide genuine descriptive text, not keyword stuffing.

**Practical example (illustrative excerpt)**

```typescript
this.title.setTitle('Angular Interview Questions');
this.meta.updateTag({
  name: 'description',
  content: 'Practice Angular interview topics.',
});
```

**Expected behavior:** The current page title and description are updated through Angular services.

**Hinglish:** Route-specific Title/Meta APIs se actual page title aur description update karo. SSR page-specific metadata emit kare, keyword stuffing se avoid karo.

**Example samjho:** Route-specific meta tags page context define karte hain.

[↑ Back to question index](#question-index)

### Q417

**Why define canonical URLs on content pages?**

**Level:** Intermediate · [Expanded answer in chapter](questions/17-ssr.md#q417)

**English:** They identify the preferred address among duplicate or variant URLs. Keep canonical tags and sitemap/internal links consistent, especially with query states that do not represent unique content.

**Hinglish:** Canonical URL similar/duplicate addresses ke beech preferred address batata hai. Canonical tag, internal links aur sitemap ko consistent rakho.

[↑ Back to question index](#question-index)

### Q418

**How is a sitemap related to Angular routing?**

**Level:** Intermediate · [Expanded answer in chapter](questions/17-ssr.md#q418)

**English:** The sitemap advertises relevant public canonical URLs to crawlers. Routes behind authentication, placeholders and parameterized variants do not all deserve entries; maintain verified reachable URLs.

**Hinglish:** Sitemap relevant public canonical routes crawler ko advertise karta hai. Private routes, placeholders aur every filter variant list karna zaroori nahi; reachable URLs verify karo.

[↑ Back to question index](#question-index)

### Q419

**The page visually flashes when hydration begins. What might be wrong?**

**Level:** Scenario · [Expanded answer in chapter](questions/17-ssr.md#q419)

**English:** The client may recreate or materially alter initial DOM/CSS or lack matching transferred data. Inspect hydration diagnostics, asset/style loading and server/client initial content.

**Hinglish:** Hydration start hote waqt flash aaye to server/client initial HTML, transferred data aur stylesheet loading inspect karo. Client recreation ya changed layout probable cause hai.

[↑ Back to question index](#question-index)

### Q420

**SSR returns correct user data locally but another account gets it through a CDN. What is the first priority?**

**Level:** Scenario · [Expanded answer in chapter](questions/17-ssr.md#q420)

**English:** Stop shared caching of personalized HTML, invalidate affected caches and investigate the data exposure. Use request-scoped state and strict host/proxy/header trust for SSR; do not reconstruct trusted API destinations from arbitrary request headers. Verify two-account isolation before reenabling affected paths.

**Hinglish:** CDN se doosre user ko SSR data mile to shared cache stop/invalidate aur incident investigate karo. Request-scoped state aur validated host/proxy headers use karo; two-account isolation test karo.

[↑ Back to question index](#question-index)

### Q421

**Why should server rendering reach a stable state before serializing?**

**Level:** Advanced · [Expanded answer in chapter](questions/17-ssr.md#q421)

**English:** It must know when required async render work is complete. Long-running background tasks or incorrect pending-task registration can delay or prevent output; scope necessary work and clean up correctly.

**Hinglish:** SSR serialization se pehle required async render work complete hona chahiye. Never-ending background tasks ya wrong pending-task tracking output block kar sakti hai.

[↑ Back to question index](#question-index)

### Q422

**A route is prerendered at build yet its products must be current every minute. What should change?**

**Level:** Scenario · [Expanded answer in chapter](questions/17-ssr.md#q422)

**English:** Evaluate runtime SSR, periodic regeneration under the hosting platform, or an interactive refresh UI based on freshness requirements. Do not label build-time output as live server data.

**Hinglish:** Prerendered product HTML build-time snapshot hai. Minute-by-minute freshness chahiye to appropriate runtime SSR, periodic generation ya browser data refresh choose karo.

[↑ Back to question index](#question-index)

### Q423

**How do hybrid deployments interact with GitHub Pages?**

**Level:** Advanced · [Expanded answer in chapter](questions/17-ssr.md#q423)

**English:** GitHub Pages serves static assets, including compatible static/prerendered outputs, but not an arbitrary Angular Node SSR process. Host required server rendering/API on an appropriate server platform or use static client functionality honestly.

**Hinglish:** GitHub Pages static assets aur compatible prerendered output serve karta hai. Arbitrary Node SSR process/API nahi; server functionality ke liye suitable host choose karo.

[↑ Back to question index](#question-index)

### Q424

**An application reads localStorage during SSR and crashes. What is a better design?**

**Level:** Scenario · [Expanded answer in chapter](questions/17-ssr.md#q424)

**English:** Abstract storage behind a platform-aware service, supply safe server behavior and initialize browser-only preferences at the right lifecycle. Avoid changing server-rendered structure unexpectedly during hydration.

**Hinglish:** SSR mein localStorage read crash kare to platform-aware service se storage abstract karo. Server fallback do aur browser preference initialize karte waqt initial DOM mismatch avoid karo.

[↑ Back to question index](#question-index)

### Q425

**How would you verify SSR and hydration after migration?**

**Level:** Advanced · [Expanded answer in chapter](questions/17-ssr.md#q425)

**English:** Check actual initial HTML for meaningful content, capture hydration diagnostics and verify interactions before/after hydration. Test multiple routes, browser-only integrations, errors, cache isolation and production deployment, not just a local screenshot.

**Hinglish:** SSR migration ke baad actual initial HTML, hydration diagnostics, pre/post hydration events, browser-only widgets aur account cache isolation test karo. Screenshot alone proof nahi.

[↑ Back to question index](#question-index)

## Answers · 18. Testing, debugging and quality

### Q426

**What is a unit test in Angular development?**

**Level:** Beginner · [Expanded answer in chapter](questions/18-testing.md#q426)

**English:** It tests a focused behavior of a function, class or collaboration under controlled inputs. It should not depend on an external real API or on unrelated production services.

**Hinglish:** Unit test focused function/class behavior controlled inputs ke saath verify karta hai. Unrelated production services aur real external API par depend nahi hona chahiye.

[↑ Back to question index](#question-index)

### Q427

**How does integration testing differ from unit testing?**

**Level:** Beginner · [Expanded answer in chapter](questions/18-testing.md#q427)

**English:** Integration tests prove selected pieces work together, for instance a real template with real child directives and mocked HTTP. They are broader than logic-only tests but narrower than a full deployed browser journey.

**Hinglish:** Integration test selected pieces together verify karta hai, jaise real component template aur mocked HTTP. Logic unit test se broad, whole deployed journey se narrower hai.

[↑ Back to question index](#question-index)

### Q428

**What is end-to-end testing?**

**Level:** Intermediate · [Expanded answer in chapter](questions/18-testing.md#q428)

**English:** It drives the user-facing application through realistic flows using browser automation and suitable backend/test data. It validates integrations, but use smaller tests for precise failure localization and fast feedback.

**Hinglish:** E2E browser automation real user flows appropriate test data/backend par simulate karti hai. Integration bugs pakadhti hai, par smaller tests failures locate karne mein faster hain.

[↑ Back to question index](#question-index)

### Q429

**What is TestBed used for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/18-testing.md#q429)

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

[↑ Back to question index](#question-index)

### Q430

**What does ComponentFixture provide?**

**Level:** Intermediate · [Expanded answer in chapter](questions/18-testing.md#q430)

**English:** It exposes a component instance plus test-oriented rendering/DOM and stabilization methods. It helps test behavior through visible interactions and lifecycle, not just class fields.

**Hinglish:** ComponentFixture instance, DOM rendering aur stabilization methods expose karta hai. Visible interactions aur lifecycle test karne ke liye useful, sirf class properties nahi.

[↑ Back to question index](#question-index)

### Q431

**What should a component test assert first?**

**Level:** Intermediate · [Expanded answer in chapter](questions/18-testing.md#q431)

**English:** Prefer user-observable text, accessible names, disabled state and emitted actions for relevant interactions. Avoid overcoupling assertions to internal methods or incidental template structure.

**Hinglish:** Component test mein visible text, accessible labels, disabled state aur emitted action pehle assert karo. Private methods aur incidental CSS structure ko unnecessary couple mat karo.

[↑ Back to question index](#question-index)

### Q432

**How do you test standalone components in TestBed?**

**Level:** Intermediate · [Expanded answer in chapter](questions/18-testing.md#q432)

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

[↑ Back to question index](#question-index)

### Q433

**What is a component harness?**

**Level:** Intermediate · [Expanded answer in chapter](questions/18-testing.md#q433)

**English:** It offers a supported way to interact with a UI component through a stable behavioral abstraction rather than brittle DOM selectors. It is useful for shared libraries and Angular Material/CDK tests.

**Hinglish:** Component harness stable behavioral interaction API deta hai instead of fragile DOM selector. Shared Angular Material/CDK components aur custom reusable controls mein useful.

[↑ Back to question index](#question-index)

### Q434

**Why is an accessibility role locator preferable to a CSS class in UI tests?**

**Level:** Intermediate · [Expanded answer in chapter](questions/18-testing.md#q434)

**English:** It often selects based on the actual user-facing semantic contract. CSS classes may change for styling without affecting behavior, making tests fragile and less accessible.

**Hinglish:** Accessibility role locator actual user-facing semantics target karta hai. Styling class rename par unnecessarily fail nahi hota aur semantic regressions detect kar sakta hai.

[↑ Back to question index](#question-index)

### Q435

**When should a test use a spy instead of a fake implementation?**

**Level:** Intermediate · [Expanded answer in chapter](questions/18-testing.md#q435)

**English:** A spy verifies calls or controls specific collaborator responses; a fake simulates meaningful behavior of a contract. Choose the smallest double that reveals user-visible correctness without overfitting invocation counts.

**Hinglish:** Spy particular function call/response track karta hai; fake meaningful collaborator behavior simulate karta hai. Smallest appropriate test double choose karo, irrelevant call counts par overfit mat karo.

[↑ Back to question index](#question-index)

### Q436

**How can you verify an Angular service's error handling?**

**Level:** Intermediate · [Expanded answer in chapter](questions/18-testing.md#q436)

**English:** Inject or supply a controllable collaborator that returns failure, assert the resulting typed error state, and verify the service can recover if that is part of its contract.

**Hinglish:** Service collaborator se controlled failure emit karao aur returned typed error state assert karo. Agar service recover karni chahiye to subsequent success bhi test karo.

[↑ Back to question index](#question-index)

### Q437

**How do HttpTestingController methods help?**

**Level:** Intermediate · [Expanded answer in chapter](questions/18-testing.md#q437)

**English:** expectOne/match locate outstanding request expectations, flush controls outcomes, and verify ensures no unhandled requests remain. Assert actual method/body/auth policy instead of allowing any matching URL.

**Hinglish:** HttpTestingController expectOne/match requests locate karte hain, flush response control karta hai aur verify pending requests check karta hai. Actual URL/method/body/auth headers assert karo.

[↑ Back to question index](#question-index)

### Q438

**How do you test a reactive form without rendering it?**

**Level:** Intermediate · [Expanded answer in chapter](questions/18-testing.md#q438)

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

[↑ Back to question index](#question-index)

### Q439

**How should RxJS timing be tested?**

**Level:** Intermediate · [Expanded answer in chapter](questions/18-testing.md#q439)

**English:** Use a virtual scheduler such as TestScheduler to control time, assert emissions and subscriptions, and cover cancellation/ordering. Avoid real sleeps that depend on machine/network speed.

**Hinglish:** RxJS timing ko TestScheduler virtual time se deterministically test karo. Cancellation aur ordering assert karo; real sleep flaky test ka cause ban sakta hai.

[↑ Back to question index](#question-index)

### Q440

**How do you test signal computed values?**

**Level:** Intermediate · [Expanded answer in chapter](questions/18-testing.md#q440)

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

[↑ Back to question index](#question-index)

### Q441

**How should the Angular 22 test stack be selected?**

**Level:** Intermediate · [Expanded answer in chapter](questions/18-testing.md#q441)

**English:** Current Angular docs designate Vitest as the primary runner after its stable Angular 21 integration. Existing Jest/Karma setups may be encountered in migrations; use the project's supported configuration and verify version-specific capabilities.

**Hinglish:** Angular 22 mein primary CLI runner Vitest hai (v21 integration stable). Legacy Jest/Karma projects migrate karte waqt exact supported setup aur capabilities verify karo.

[↑ Back to question index](#question-index)

### Q442

**Why is fixture.whenStable useful?**

**Level:** Intermediate · [Expanded answer in chapter](questions/18-testing.md#q442)

**English:** It waits for stability according to fixture/application scheduling. Await it when verifying scheduled rendering behavior instead of blindly assuming synchronous completion after an asynchronous event.

**Hinglish:** fixture.whenStable application/fixture scheduling stable hone ka wait karta hai. Asynchronous interaction ke immediately baad DOM updated assume karne ki jagah await karo.

[↑ Back to question index](#question-index)

### Q443

**What is a zoneless testing caveat with fakeAsync?**

**Level:** Intermediate · [Expanded answer in chapter](questions/18-testing.md#q443)

**English:** Legacy fakeAsync utilities are tied to zone-based integration; verify the chosen runner/setup supports them. For modern tests prefer runner-controlled timers, async awaits and deterministic observable testing as appropriate.

**Hinglish:** Legacy fakeAsync Zone-based testing integration par depend karta hai. Supported modern runner mein controlled timers, async awaits aur virtual Observable tests prefer karo.

[↑ Back to question index](#question-index)

### Q444

**What should code coverage percentages not be confused with?**

**Level:** Advanced · [Expanded answer in chapter](questions/18-testing.md#q444)

**English:** Execution coverage does not demonstrate good assertions, realistic edge cases or correct requirements. Combine coverage signals with branch cases, mutation/regression checks and representative user scenarios.

**Hinglish:** Coverage percentage batata hai kitna code execute hua, assertions meaningful hain ya nahi nahi batata. Real edge cases, regression aur user flows bhi test karo.

[↑ Back to question index](#question-index)

### Q445

**A flaky test passes after adding a two-second sleep. How do you fix it?**

**Level:** Scenario · [Expanded answer in chapter](questions/18-testing.md#q445)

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

[↑ Back to question index](#question-index)

### Q446

**A mocked API returns success for every request, hiding a broken URL. What should change?**

**Level:** Scenario · [Expanded answer in chapter](questions/18-testing.md#q446)

**English:** Assert the expected endpoint, request method, query/body details and response contract. Fail unexpected requests and exercise error cases so the test catches integration mistakes.

**Hinglish:** Mock har endpoint ko success deta ho to broken request unnoticed reh sakti hai. Expected method, URL, query/body define karo aur unexpected request ko fail karo.

[↑ Back to question index](#question-index)

### Q447

**A component test accesses a private method to check a sorting algorithm. What would be better?**

**Level:** Scenario · [Expanded answer in chapter](questions/18-testing.md#q447)

**English:** Extract the algorithm as a pure function if it warrants independent logic testing, and verify sorted visible rows through the component API. Tests should allow internal refactoring without needless failure.

**Hinglish:** Private sorting method directly test karne ki jagah reusable pure algorithm extract karo ya component ke visible sorted rows assert karo. Refactor test unnecessarily na tode.

[↑ Back to question index](#question-index)

### Q448

**How should a CI pipeline verify Angular interview code samples?**

**Level:** Advanced · [Expanded answer in chapter](questions/18-testing.md#q448)

**English:** Pin compatible dependencies, run the lockfile install, compile templates strictly, execute deterministic tests and validate docs links/IDs. Clearly identify code samples that are illustrative only versus compiled and tested.

**Hinglish:** CI mein pinned compatible deps, lockfile install, strict templates compile, deterministic tests aur docs link/IDs check karo. Compile-only illustrations ko runtime tested claim mat karo.

[↑ Back to question index](#question-index)

### Q449

**A production error only occurs in an optimized build. What is your next step?**

**Level:** Scenario · [Expanded answer in chapter](questions/18-testing.md#q449)

**English:** Reproduce with a production-like build and configuration, preserve stack traces/source-map policy and inspect differences in lazy assets, minification and environment values. Add a regression that covers the actual failure condition.

**Hinglish:** Production-only bug reproduce karne ke liye same optimized build/config use karo. Stack trace/source-map aur lazy assets differences inspect karke actual failing condition ka regression test add karo.

[↑ Back to question index](#question-index)

### Q450

**How do you decide which Angular bugs require browser tests?**

**Level:** Advanced · [Expanded answer in chapter](questions/18-testing.md#q450)

**English:** If behavior depends on actual focus, layout, network/SSR or hydration integration, use browser-level coverage. Pure calculations, state transitions and validator rules generally benefit from faster unit tests.

**Hinglish:** Actual focus/layout/SSR/hydration/network integration dependent bug ke liye browser tests useful hain. Pure validator, state transitions aur calculation fast unit tests se cover karo.

[↑ Back to question index](#question-index)

## Answers · 19. Security, accessibility and internationalization

### Q451

**What is cross-site scripting?**

**Level:** Beginner · [Expanded answer in chapter](questions/19-security-accessibility.md#q451)

**English:** It is execution of attacker-controlled code in a trusted browser origin. Keep untrusted data in safe bindings, avoid unnecessary HTML injection, apply server validation and deploy suitable defense-in-depth policies.

**Hinglish:** XSS mein attacker-controlled script trusted browser origin mein run kar sakti hai. Untrusted value safe text binding se render karo, reviewed policies aur server validation use karo.

[↑ Back to question index](#question-index)

### Q452

**How does Angular reduce injection risk in ordinary bindings?**

**Level:** Intermediate · [Expanded answer in chapter](questions/19-security-accessibility.md#q452)

**English:** It treats interpolation as text and sanitizes supported security contexts in template bindings. That does not make every URL, DOM operation, direct third-party library or backend endpoint automatically safe.

**Practical example (illustrative excerpt)**

```html
<p>{{ userComment }}</p>
```

**Expected behavior:** A user-entered HTML tag is rendered as text, not executed.

**Hinglish:** Angular interpolation text escape karti aur supported sensitive binding contexts sanitize karti hai. Direct DOM, unsafe third-party library ya backend endpoints automatic secure nahi.

**Example samjho:** Interpolation untrusted comment ko text banata hai.

[↑ Back to question index](#question-index)

### Q453

**What is DomSanitizer used for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/19-security-accessibility.md#q453)

**English:** It helps enforce context-specific trust handling for values used in sensitive bindings. Bypass methods declare that a value is trusted rather than sanitizing untrusted content; use them only after documented review.

**Hinglish:** DomSanitizer sensitive binding context ki trust handling enforce karta hai. bypassSecurityTrust methods untrusted data sanitize nahi karte, use trusted declare karte hain.

[↑ Back to question index](#question-index)

### Q454

**A user pastes HTML containing an event handler into a comment. How should it be displayed?**

**Level:** Scenario · [Expanded answer in chapter](questions/19-security-accessibility.md#q454)

**English:** Render it as ordinary escaped text by default or use a reviewed HTML sanitization policy if rich text is required. Never bypass trust checks to make arbitrary user-generated markup display.

**Practical example (illustrative excerpt)**

```html
<p>{{ commentFromUser }}</p>
```

**Expected behavior:** A string containing HTML appears as literal text instead of executable markup.

**Hinglish:** Comment mein HTML event handler aaya ho to by default escaped text show karo. Rich text requirement ho to reviewed sanitizer use karo, arbitrary HTML bypass mat karo.

**Example samjho:** Comment ke tags ko code ki tarah execute nahi karte.

[↑ Back to question index](#question-index)

### Q455

**Why is an arbitrary script/resource URL especially risky?**

**Level:** Intermediate · [Expanded answer in chapter](questions/19-security-accessibility.md#q455)

**English:** It can load executable code into the application's trusted browser context. Restrict resource origins and reviewed allowlists; do not promise sanitization can turn an arbitrary code URL into safe executable code.

**Hinglish:** Arbitrary script/resource URL application origin ke context mein executable code load kar sakta hai. Approved origins restrict karo; sanitizer har URL ko safe code nahi bana sakta.

[↑ Back to question index](#question-index)

### Q456

**How does a Content Security Policy improve defense in depth?**

**Level:** Intermediate · [Expanded answer in chapter](questions/19-security-accessibility.md#q456)

**English:** It limits allowed sources and execution patterns, reducing impact of some injection attacks. Test a carefully scoped policy with Angular build/runtime needs and avoid broad unsafe exemptions without justification.

**Hinglish:** CSP allowed resource sources aur execution rules limit karke injection ka impact reduce karti hai. Angular runtime needs ke saath policy test karo aur broad unsafe exceptions avoid karo.

[↑ Back to question index](#question-index)

### Q457

**What are Trusted Types useful for?**

**Level:** Advanced · [Expanded answer in chapter](questions/19-security-accessibility.md#q457)

**English:** Where browser support and policy configuration permit, they restrict dangerous DOM sinks to approved type-producing policies. Combine them with safer bindings and review any policy creation to prevent treating all strings as trusted.

**Hinglish:** Trusted Types supported browsers/policy mein dangerous DOM sinks ko approved typed values tak restrict karti hain. All strings trusted mark karne wali policy protection khatam karegi.

[↑ Back to question index](#question-index)

### Q458

**What is cross-site request forgery?**

**Level:** Intermediate · [Expanded answer in chapter](questions/19-security-accessibility.md#q458)

**English:** It abuses a browser's automatically sent credentials to make unintended requests from another origin. Use server-protected XSRF controls such as validated tokens and appropriate cookie policy, with frontend cooperation.

**Hinglish:** CSRF browser ki automatically attached credentials use karke unwanted request karwati hai. Server token validate kare, appropriate cookie policy rakhe aur frontend token mechanism follow kare.

[↑ Back to question index](#question-index)

### Q459

**How does Angular's XSRF support relate to backend protection?**

**Level:** Intermediate · [Expanded answer in chapter](questions/19-security-accessibility.md#q459)

**English:** Angular's default interceptor reads the XSRF-TOKEN cookie and attaches an X-XSRF-TOKEN header to eligible mutating relative or same-origin requests; GET, HEAD and QUERY do not receive it. The token cookie must be readable to the client, unlike an HttpOnly session cookie. The server must issue and validate the token, and cross-origin clients require an explicit security design.

**Practical example (illustrative excerpt)**

```typescript
import { provideHttpClient, withXsrfConfiguration } from '@angular/common/http';
export const providers = [
  provideHttpClient(
    withXsrfConfiguration({
      cookieName: 'APP-XSRF',
      headerName: 'X-APP-XSRF',
    }),
  ),
];
```

**Expected behavior:** The configured interceptor uses these names on eligible requests; the server must set and validate the corresponding token.

**Hinglish:** Default XSRF interceptor readable XSRF-TOKEN cookie se X-XSRF-TOKEN header eligible relative/same-origin mutating requests par bhejta hai; GET/HEAD/QUERY nahi. Backend validation essential hai.

**Example samjho:** Frontend alone CSRF protection complete nahi karta.

[↑ Back to question index](#question-index)

### Q460

**What is an HttpOnly cookie useful for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/19-security-accessibility.md#q460)

**English:** It restricts JavaScript access to a cookie, reducing certain token theft paths. It remains subject to cookie rules and CSRF considerations; use secure transport and appropriate SameSite settings.

**Hinglish:** HttpOnly cookie JavaScript se read hona prevent karti hai, kuch token theft paths reduce hote hain. Browser sending rules aur CSRF risk phir bhi apply hote hain.

[↑ Back to question index](#question-index)

### Q461

**Why is frontend role checking insufficient for authorization?**

**Level:** Intermediate · [Expanded answer in chapter](questions/19-security-accessibility.md#q461)

**English:** A user controls their browser and can invoke backend endpoints without Angular. Backend authorization must enforce verified user/resource permissions for every protected operation.

**Hinglish:** Browser user ke control mein hai, frontend role checks bypass ho sakte hain. Protected backend action par server verified resource/user permissions enforce kare.

[↑ Back to question index](#question-index)

### Q462

**A route guard redirects non-admin users, but a direct API request succeeds. What is the defect?**

**Level:** Scenario · [Expanded answer in chapter](questions/19-security-accessibility.md#q462)

**English:** Server authorization is missing or incorrect. Fix endpoint access control, test unauthorized resource requests and review affected data access; guard changes alone do not correct the vulnerability.

**Hinglish:** Guard non-admin ko redirect kare par API direct request accept kare to actual backend authorization defect hai. Unauthorized endpoint requests test aur fix karo, guard-only change useless hai.

[↑ Back to question index](#question-index)

### Q463

**A GitHub demo contains a real payment API secret inside environment.ts. What should happen?**

**Level:** Scenario · [Expanded answer in chapter](questions/19-security-accessibility.md#q463)

**English:** Treat the secret as exposed; revoke/rotate it through authorized channels and remove it from public output/repo history as appropriate. Use backend secrets for privileged calls and reviewed public/demo configuration only.

**Hinglish:** Real payment secret public environment.ts mein hai to exposed samjho. Authorized rotation/revocation aur history/output cleanup karo; privileged secrets server par hi rakho.

[↑ Back to question index](#question-index)

### Q464

**What is semantic HTML's role in accessibility?**

**Level:** Intermediate · [Expanded answer in chapter](questions/19-security-accessibility.md#q464)

**English:** Native buttons, headings, landmarks and labeled controls supply well-tested keyboard and assistive semantics. Prefer them before creating div-based equivalents with custom ARIA and event handlers.

**Practical example (illustrative excerpt)**

```html
<nav aria-label="Main"><a routerLink="/courses">Courses</a></nav>
<main><h1>Courses</h1></main>
```

**Expected behavior:** Navigation, main region and heading provide meaningful structure.

**Hinglish:** Semantic HTML buttons, headings, landmarks aur labels native keyboard/assistive semantics dete hain. Div-based custom control banane se pehle native option use karo.

**Example samjho:** Semantic tags assistive technology ko context dete hain.

[↑ Back to question index](#question-index)

### Q465

**How is a keyboard focus trap useful in modals?**

**Level:** Intermediate · [Expanded answer in chapter](questions/19-security-accessibility.md#q465)

**English:** It keeps Tab navigation within a truly modal dialog while open, then returns focus appropriately after closure. Include Escape/close behavior and an accessible name; do not trap focus in ordinary nonmodal content.

**Hinglish:** True modal dialog mein Tab focus uske andar rahe aur close par appropriate previous element restore ho. Accessible name aur Escape/close behavior bhi implement karo.

[↑ Back to question index](#question-index)

### Q466

**How can an input receive an accessible name?**

**Level:** Intermediate · [Expanded answer in chapter](questions/19-security-accessibility.md#q466)

**English:** Connect a visible label through for/id or use an appropriate accessible naming technique. Placeholder text alone is not a reliable label and should not replace instructions.

**Practical example (illustrative excerpt)**

```html
<label for="email">Email address</label>
<input id="email" type="email" aria-describedby="email-help" />
<p id="email-help">Use the address for your account.</p>
```

**Expected behavior:** The input has a visible accessible label and associated instructions.

**Hinglish:** Input ko visible label for/id se connect kar sakte ho. Appropriate accessible naming alternative use karo; placeholder alone label ka reliable replacement nahi.

**Example samjho:** Screen reader field ka naam aur help text identify kar sakta hai.

[↑ Back to question index](#question-index)

### Q467

**What is aria-live appropriate for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/19-security-accessibility.md#q467)

**English:** It announces meaningful status changes that might otherwise be missed by assistive technology. Keep announcements concise and rate-limited, especially for frequent updates such as search results.

**Practical example (illustrative excerpt)**

```html
<p role="status">{{ uploadState }}</p>
```

**Expected behavior:** A status message can be announced without moving focus.

**Hinglish:** aria-live meaningful status updates screen reader ko announce kar sakta hai. Har keystroke par repeated long announcement avoid karo, concise aur relevant update do.

**Example samjho:** Status region screen reader ko nonurgent update batata hai.

[↑ Back to question index](#question-index)

### Q468

**Why preserve visible focus indicators?**

**Level:** Intermediate · [Expanded answer in chapter](questions/19-security-accessibility.md#q468)

**English:** They show keyboard users where actions occur and support orientation. Style them with adequate contrast rather than removing outlines without an equivalent accessible replacement.

**Practical example (illustrative excerpt)**

```css
button:focus-visible {
  outline: 3px solid #245bd0;
  outline-offset: 3px;
}
```

**Expected behavior:** Keyboard focus remains visible.

**Hinglish:** Focus indicator keyboard user ko current control locate karne mein help karta hai. Adequate contrast ke saath visible equivalent rakho, outline remove karke user hide mat karo.

**Example samjho:** Focus-visible keyboard user ko current control dikhata hai.

[↑ Back to question index](#question-index)

### Q469

**What does internationalization mean for Angular templates?**

**Level:** Intermediate · [Expanded answer in chapter](questions/19-security-accessibility.md#q469)

**English:** It prepares text and locale-sensitive formatting to support multiple languages and regions. Use the documented i18n tooling, extraction and locale data rather than joining translated fragments manually.

**Practical example (illustrative excerpt)**

```html
<h1 i18n>Interview practice</h1>
```

**Expected behavior:** The marked text is available for Angular's translation extraction.

**Hinglish:** Internationalization mein text/formatting ko locales ke hisaab se ready karte hain. Angular i18n extraction aur locale data use karo, translated fragments manually concatenate mat karo.

**Example samjho:** i18n marker translation workflow mein text include karta hai.

[↑ Back to question index](#question-index)

### Q470

**How can localization change layout?**

**Level:** Intermediate · [Expanded answer in chapter](questions/19-security-accessibility.md#q470)

**English:** Translations may be longer, text direction may differ, and date/currency/number formats vary. Test long strings, narrow screens and RTL rather than assuming English visual dimensions.

**Hinglish:** Different language mein string length, RTL direction aur number/date format change ho sakte hain. Small screens aur long translations par layout test karo.

[↑ Back to question index](#question-index)

### Q471

**Why avoid building translatable sentences from word fragments?**

**Level:** Intermediate · [Expanded answer in chapter](questions/19-security-accessibility.md#q471)

**English:** Languages differ in word order, plural and gender rules. Translate complete message units with appropriate placeholders and ICU-style variants using documented tooling.

**Hinglish:** Sentence fragments translate karne se different word order/plural/gender rules break ho sakte hain. Complete messages placeholders aur ICU variants ke saath translate karo.

[↑ Back to question index](#question-index)

### Q472

**A custom button works by clicking but not pressing Enter or Space. How do you fix it?**

**Level:** Scenario · [Expanded answer in chapter](questions/19-security-accessibility.md#q472)

**English:** Prefer a native button with proper type; implement custom keyboard semantics only when necessary and test focus, activation and disabled behavior across input methods.

**Practical example (illustrative excerpt)**

```html
<button type="button" (click)="addItem()">Add item</button>
```

**Expected behavior:** A native button supports mouse and keyboard activation by default.

**Hinglish:** Custom button mouse se chale par Enter/Space se nahi to native button prefer karo. Custom behavior unavoidable ho to keyboard activation, focus aur disabled semantics implement/test karo.

**Example samjho:** Div par manually keyboard behavior banane ki zaroorat nahi.

[↑ Back to question index](#question-index)

### Q473

**A role-sensitive navigation hides links but still flashes admin content on initial load. What improvements are necessary?**

**Level:** Scenario · [Expanded answer in chapter](questions/19-security-accessibility.md#q473)

**English:** Start from an unknown-auth state and render authorized data only after verified identity/capability. Protect SSR responses and backend access; ensure cached and previous-session state cannot leak through during transition.

**Hinglish:** Auth status unknown ho to admin data briefly render mat karo. Verified identity/capability ke baad view show karo; SSR cache aur previous-session state isolation protect karo.

[↑ Back to question index](#question-index)

### Q474

**How should analytics event payloads be designed?**

**Level:** Advanced · [Expanded answer in chapter](questions/19-security-accessibility.md#q474)

**English:** Send only needed, consent-appropriate fields, avoid raw credentials/private answers or sensitive identifiers, and follow retention/access policy. Client events are untrusted measurements and should not be authoritative for financial or permission decisions.

**Hinglish:** Analytics mein sirf necessary, consent-appropriate event fields bhejo. Credentials/private answers aur sensitive IDs avoid karo; untrusted client event payment/permission ka proof nahi.

[↑ Back to question index](#question-index)

### Q475

**How would you verify accessibility and security beyond one automated scanner?**

**Level:** Advanced · [Expanded answer in chapter](questions/19-security-accessibility.md#q475)

**English:** Use automated checks plus keyboard/screen-reader walkthroughs, threat modeling, authorization tests, content-policy review and realistic error handling. Scanners help detect symptoms but cannot certify every behavior or privacy boundary.

**Hinglish:** Automated scanner ke saath keyboard/screen-reader walkthrough, threat modeling aur server authorization/content policy tests bhi karo. Single scanner complete security/accessibility certify nahi karta.

[↑ Back to question index](#question-index)

## Answers · 20. Modern Angular, migration and maintainability

### Q476

**What role do NgModules still have in an Angular interview?**

**Level:** Intermediate · [Expanded answer in chapter](questions/20-architecture-migrations.md#q476)

**English:** Legacy applications and some libraries use declarations, imports, exports and module providers. Explain their purpose and standalone interoperability; modern standalone-first architecture need not construct new NgModules for ordinary features.

**Hinglish:** NgModule legacy apps/libraries mein declarations, imports, exports aur providers manage karta hai. Modern standalone features ke liye har component ka naya module banana required nahi.

[↑ Back to question index](#question-index)

### Q477

**What is the role of NgModule declarations?**

**Level:** Intermediate · [Expanded answer in chapter](questions/20-architecture-migrations.md#q477)

**English:** They associate non-standalone component/directive/pipe definitions with a module. Standalone definitions are imported rather than declared; declarations belong to an appropriate owner.

**Practical example (illustrative excerpt)**

```typescript
@NgModule({ declarations: [LegacyCard], exports: [LegacyCard] })
export class LegacyUiModule {}
```

**Expected behavior:** A non-standalone LegacyCard is declared in and exported from its module.

**Hinglish:** NgModule declarations non-standalone components/directives/pipes ka ownership define karti hain. Standalone declarables ko declarations nahi, imports mein include karo.

**Example samjho:** Legacy non-standalone component module mein declare/export hota hai.

[↑ Back to question index](#question-index)

### Q478

**What is an NgModule export?**

**Level:** Intermediate · [Expanded answer in chapter](questions/20-architecture-migrations.md#q478)

**English:** It makes selected declarables visible to consumers that import the module. It is not equivalent to arbitrary JavaScript exports or application-wide provider registration.

**Hinglish:** NgModule exports selected declarables ko importing consumer ke templates mein visible banata hai. JS public export aur root DI provider registration se alag mechanism hai.

[↑ Back to question index](#question-index)

### Q479

**What are CommonModule and BrowserModule associated with?**

**Level:** Intermediate · [Expanded answer in chapter](questions/20-architecture-migrations.md#q479)

**English:** CommonModule supplies common template declarables in older or module-based code; BrowserModule historically provides browser app bootstrap essentials in the root module. In standalone applications use granular imports/provider APIs rather than importing BrowserModule everywhere.

**Hinglish:** CommonModule common template directives/pipes historically supply karta hai. BrowserModule root browser bootstrap infrastructure ke liye tha; standalone app mein granular imports/provider APIs use karo.

[↑ Back to question index](#question-index)

### Q480

**What was the purpose of forRoot/forChild patterns?**

**Level:** Intermediate · [Expanded answer in chapter](questions/20-architecture-migrations.md#q480)

**English:** They distinguished root provider configuration from additional declarations/child route registrations in module designs. Current provider functions often express these boundaries without relying on a module convention.

**Hinglish:** forRoot/forChild module patterns root singleton configuration aur additional feature routes/declarations separate karte the. Modern provider functions se similar intent directly configure ho sakta hai.

[↑ Back to question index](#question-index)

### Q481

**How may importProvidersFrom help migration?**

**Level:** Intermediate · [Expanded answer in chapter](questions/20-architecture-migrations.md#q481)

**English:** It extracts providers from compatible NgModule-based configurations into an environment provider context. It does not make all module template declarables visible; use proper imports separately.

**Practical example (illustrative excerpt)**

```typescript
bootstrapApplication(App, { providers: [importProvidersFrom(LegacyCoreModule)] });
```

**Expected behavior:** Existing NgModule providers can be collected during standalone migration.

**Hinglish:** importProvidersFrom compatible NgModule providers ko environment injector context mein extract karta hai. Module ki template directives/pipes automatic visible nahi hoti, imports separate karo.

**Example samjho:** Legacy module providers standalone bootstrap mein reuse hote hain.

[↑ Back to question index](#question-index)

### Q482

**How can NgModule-based apps migrate to standalone?**

**Level:** Intermediate · [Expanded answer in chapter](questions/20-architecture-migrations.md#q482)

**English:** Use official migration tooling in small reviewed steps, convert declarations/import scopes, move bootstrap providers and test routes, DI scopes and library integration. Keep working hybrid code during transition where useful.

**Hinglish:** Standalone migration official tooling se small reviewed steps mein karo. Declaration/import scope, bootstrap providers, routes aur third-party library compatibility test karo; partial hybrid migration valid hai.

[↑ Back to question index](#question-index)

### Q483

**How should old structural directives be migrated to modern control-flow syntax?**

**Level:** Intermediate · [Expanded answer in chapter](questions/20-architecture-migrations.md#q483)

**English:** Use the official control-flow migration where supported, inspect tracking expressions, alias scopes and template references, and verify behavior. Follow each installed version's deprecation/removal policy rather than applying a blanket claim to every release.

**Practical example (illustrative excerpt)**

```html
<!-- Modern replacement for legacy *ngIf -->
@if (ready) {
  <p>Ready</p>
}
```

**Expected behavior:** The block renders Ready only when the condition is truthy.

**Hinglish:** Legacy structural directives ko official control-flow migration se convert karo aur tracking expressions, alias/context inspect karo. Installed version ki removal/deprecation policy check karo.

**Example samjho:** Modern control flow legacy structural directive ko replace karta hai.

[↑ Back to question index](#question-index)

### Q484

**How can old decorator inputs migrate to signal inputs?**

**Level:** Intermediate · [Expanded answer in chapter](questions/20-architecture-migrations.md#q484)

**English:** Use migration tools where appropriate, change consumers to read signal values, and inspect any code that wrote to input properties directly. Preserve public aliases/transforms and template compatibility during rollout.

**Practical example (illustrative excerpt)**

```typescript
// Modern component input replacing @Input() name
name = input.required<string>();
// Template reads name()
```

**Expected behavior:** The input is a read-only signal; its consumer must supply a value.

**Hinglish:** Decorator input se signal input migrate karte waqt reads ko value() banaana aur direct assignments inspect karna zaroori hai. Existing aliases/transforms aur public template API preserve karo.

**Example samjho:** Decorator input se signal input migration mein read syntax name() hota hai.

[↑ Back to question index](#question-index)

### Q485

**How should an Angular 19 project be upgraded to 22?**

**Level:** Intermediate · [Expanded answer in chapter](questions/20-architecture-migrations.md#q485)

**English:** Use the official Update Guide and step through individual major versions with compatible dependency ranges, migrations and tests. Do not simply overwrite package versions or resolve incompatible peers by forcing install.

**Practical example (illustrative excerpt)**

```bash
ng update @angular/core@20 @angular/cli@20
# Test and commit, then repeat for 21, then 22.
```

**Expected behavior:** Major upgrades are applied sequentially with tests at each step.

**Hinglish:** Angular 19 se 22 upgrade ek-ek major version official guide ke according karo. Compatible deps aur migrations/tests ke bina force install ya package.json overwrite risky hai.

**Example samjho:** Ek major upgrade karke test karo, phir agla.

[↑ Back to question index](#question-index)

### Q486

**Why should Angular and TypeScript upgrades be planned together?**

**Level:** Advanced · [Expanded answer in chapter](questions/20-architecture-migrations.md#q486)

**English:** The Angular compiler supports a finite TypeScript range; independent newest releases may not be compatible. Consult the official version matrix and dependency lockfiles, then validate strict compilation and tests.

**Hinglish:** Angular compiler limited TS range support karta hai, isliye latest independent TS version blindly install mat karo. Version matrix, lockfile aur strict template compilation check karo.

[↑ Back to question index](#question-index)

### Q487

**What is a deprecated API versus a removed API?**

**Level:** Intermediate · [Expanded answer in chapter](questions/20-architecture-migrations.md#q487)

**English:** Deprecated means supported for a transition period subject to the documented policy; removed means it is no longer available. Plan migrations while the deprecated API works rather than waiting for an urgent breaking release.

**Hinglish:** Deprecated API transition period mein available ho sakti hai, removed API available nahi rehti. Working deprecated API ke time par migration plan karna better hai.

[↑ Back to question index](#question-index)

### Q488

**How do experimental and developer-preview APIs differ from stable APIs?**

**Level:** Intermediate · [Expanded answer in chapter](questions/20-architecture-migrations.md#q488)

**English:** Preview features can change before normal compatibility expectations apply. Check their exact maturity for the target Angular release and isolate integrations so later revisions do not require pervasive rewrites.

**Hinglish:** Experimental/developer-preview feature stable compatibility guarantees se pehle change ho sakta hai. Exact release maturity verify aur feature integration isolate karo.

[↑ Back to question index](#question-index)

### Q489

**What is a library public API file?**

**Level:** Intermediate · [Expanded answer in chapter](questions/20-architecture-migrations.md#q489)

**English:** It defines intended public exports that consumers can import and rely upon. Avoid coupling customers to deep internal paths; changing or removing a published API may require versioned migration.

**Practical example (illustrative excerpt)**

```typescript
export { CourseCard } from './lib/course-card';
```

**Expected behavior:** Consumers import the public symbol rather than an internal path.

**Hinglish:** Library public API entry file intended supported exports define karti hai. Deep internal import consumers ko implementation se tightly couple karta hai; breaking export change versioned migration maang sakta hai.

**Example samjho:** Public API file supported library exports define karti hai.

[↑ Back to question index](#question-index)

### Q490

**Why declare Angular framework packages as library peer dependencies?**

**Level:** Intermediate · [Expanded answer in chapter](questions/20-architecture-migrations.md#q490)

**English:** A reusable library should normally use the host application's compatible Angular instance rather than bundle a conflicting framework copy. Peer constraints communicate supported ranges and should be tested.

**Practical example (illustrative excerpt)**

```json
{
  "peerDependencies": { "@angular/core": "^22.0.0", "@angular/common": "^22.0.0" }
}
```

**Expected behavior:** The application supplies compatible Angular packages rather than the library bundling its own copy.

**Hinglish:** Angular peer dependency host app ke framework instance ke saath reuse enable karti hai. Second incompatible Angular copy bundle karne se version/runtime issues aa sakte hain.

**Example samjho:** Peer dependencies shared Angular copy ensure karne mein help karti hain.

[↑ Back to question index](#question-index)

### Q491

**What is partial compilation for published Angular libraries?**

**Level:** Intermediate · [Expanded answer in chapter](questions/20-architecture-migrations.md#q491)

**English:** It emits a stable intermediate form intended for the consuming Angular build to complete. Use official library packaging tooling and verify current compatibility guarantees when distributing through npm.

**Hinglish:** Partial compilation published library ke liye intermediate Angular format emit karti hai, jise consuming build link/complete karta hai. Official packaging tool aur compatible versions use karo.

[↑ Back to question index](#question-index)

### Q492

**What is a feature-first project structure?**

**Level:** Intermediate · [Expanded answer in chapter](questions/20-architecture-migrations.md#q492)

**English:** Group related views, state, services, types and tests around feature boundaries rather than spreading every file into global component/service directories. Add shared infrastructure only after clear reuse needs emerge.

**Practical example (conceptual diagram)**

```text
features/
  orders/  (routes, pages, data-access, ui)
  courses/ (routes, pages, data-access, ui)
shared/   (reusable UI and utilities)
```

**Expected behavior:** Related code stays together by business capability.

**Hinglish:** Feature-first folders related components, state, services aur tests ek saath rakhte hain. Har file type ko giant global folder mein scatter mat karo; shared code clear reuse par extract karo.

**Example samjho:** Feature-first mein ek business feature ka code nearby rehta hai.

[↑ Back to question index](#question-index)

### Q493

**How can a typed service boundary avoid tight component coupling?**

**Level:** Intermediate · [Expanded answer in chapter](questions/20-architecture-migrations.md#q493)

**English:** Expose domain-oriented data and operations with explicit state/error contracts. Components render and initiate actions without depending on implementation details such as raw transport or storage decisions.

**Practical example (illustrative excerpt)**

```typescript
interface CourseRepository {
  list(): Observable<Course[]>;
}
```

**Expected behavior:** Components can depend on a narrow contract; Angular injection needs a runtime token.

**Hinglish:** Typed service boundary domain data, operations aur error contracts expose karta hai. View implementation-specific fetch/storage details se independent ho sakti hai.

**Example samjho:** Typed interface service boundary clear karta hai, DI token alag chahiye.

[↑ Back to question index](#question-index)

### Q494

**What is micro-frontend complexity that Angular teams should consider?**

**Level:** Advanced · [Expanded answer in chapter](questions/20-architecture-migrations.md#q494)

**English:** Independent deployment may help large teams but introduces shared dependency, versioning, routing, authentication and design consistency concerns. Use it only when organizational boundaries justify operational cost.

**Hinglish:** Micro-frontends independent deploy help kar sakte hain, lekin versioning, shared libraries, routing, auth aur consistency complexity badhti hai. Organizational benefit cost justify kare tab choose karo.

[↑ Back to question index](#question-index)

### Q495

**A shared library bundles a second Angular copy and injection misbehaves. What should you inspect?**

**Level:** Scenario · [Expanded answer in chapter](questions/20-architecture-migrations.md#q495)

**English:** Check peer dependency configuration, package build output and dependency resolution. Align compatible framework versions and public entry points rather than masking injector errors with duplicates.

**Hinglish:** Library mein second Angular copy ho to peer dependencies, resolved package tree aur bundle output check karo. Supported versions align karo, DI error ko duplicate dependency se hide mat karo.

[↑ Back to question index](#question-index)

### Q496

**A lazy feature imports every shared UI component through one barrel. What is the risk?**

**Level:** Scenario · [Expanded answer in chapter](questions/20-architecture-migrations.md#q496)

**English:** Broad exports or side effects may cause extra code to load or hide accidental dependency cycles. Inspect actual bundles, use focused public entry points and enforce feature dependency rules.

**Hinglish:** One broad barrel eager dependencies ya unexpected side effects pull kar sakta hai. Actual lazy chunks inspect karo aur focused public entry points/feature dependency boundaries rakho.

[↑ Back to question index](#question-index)

### Q497

**A migration removes ZoneJS but a unit test passes even though the browser UI is stale. Why?**

**Level:** Scenario · [Expanded answer in chapter](questions/20-architecture-migrations.md#q497)

**English:** Manual fixture detection may hide missing notification paths that production needs. Test interactions with actual scheduling and awaited stabilization, then migrate affected field updates to supported notifications.

**Hinglish:** ZoneJS remove hone ke baad fixture.detectChanges unit test pass karwa sakta hai even though real browser notification missing hai. Normal scheduling ke saath interaction test karo.

[↑ Back to question index](#question-index)

### Q498

**How should GitHub contributions to a question bank be reviewed?**

**Level:** Advanced · [Expanded answer in chapter](questions/20-architecture-migrations.md#q498)

**English:** Check correctness against official docs and target versions, require a minimal reproducible example when claiming behavior, prevent duplicate/filler entries and clarify sources/license. Review changes to published answers as carefully as code.

**Hinglish:** Question bank contribution mein answer official docs/target version se verify karo, reproducible example aur source/license check karo. Duplicate/filler se sirf count badhana quality nahi.

[↑ Back to question index](#question-index)

### Q499

**An interviewer asks whether Angular is always better than React. What is a balanced answer?**

**Level:** Scenario · [Expanded answer in chapter](questions/20-architecture-migrations.md#q499)

**English:** Angular integrates a prescribed application stack and conventions; React provides a different UI model with many ecosystem choices. Match team experience, project requirements and maintenance needs, not framework loyalty.

**Hinglish:** Angular integrated stack aur conventions deta hai; React alag UI model aur ecosystem choices deta hai. Team skill, requirements aur long-term maintenance se compare karo.

[↑ Back to question index](#question-index)

### Q500

**How can a senior engineer prove a migrated Angular feature is production-ready?**

**Level:** Advanced · [Expanded answer in chapter](questions/20-architecture-migrations.md#q500)

**English:** Demonstrate compatible dependency versions, passing targeted and broad tests, measured bundle/runtime behavior, correct accessibility and security, deployment/rollback readiness and monitoring. Separate tested evidence from planned work.

**Hinglish:** Migration production-ready bolne se pehle dependency compatibility, targeted/broad tests, performance, accessibility, security aur rollback/monitoring evidence do. Planned work ko completed verification mat bolo.

[↑ Back to question index](#question-index)

## Answers · 21. Angular 22 deep dive and version-specific interview scenarios

### Q501

**Why did Angular 22 rename ChangeDetectionStrategy.Default to Eager?**

**Level:** Intermediate · [Expanded answer in chapter](questions/21-angular-22.md#q501)

**English:** The old name no longer describes the default selection, which is OnPush in v22. Eager explicitly opts into eager view checking; the deprecated Default alias remains for migration where supported.

**Practical example (illustrative excerpt)**

```typescript
import { Component, ChangeDetectionStrategy } from '@angular/core';
@Component({
  selector: 'app-example',
  template: 'Example',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class Example {}
```

**Expected behavior:** In Angular 22 this explicitly opts into eager checking; omitted strategy means OnPush. [Strict-template compiled companion](examples/bilingual-snippets.ts).

**Hinglish:** Angular 22 mein actual default OnPush hua, isliye purana Default naam misleading hai. Eager explicitly broad checking opt-in hai; deprecated alias transition ke liye available hai.

**Example samjho:** Eager legacy need ho tab explicitly configure karo.

[↑ Back to question index](#question-index)

### Q502

**After an Angular 22 upgrade, how do you evaluate a component that relies on eager checking?**

**Level:** Scenario · [Expanded answer in chapter](questions/21-angular-22.md#q502)

**English:** Review notification paths and migration changes, verify whether an explicit Eager strategy is still needed, then replace implicit field mutation assumptions with tracked state or proper scheduling. Test interactions rather than assuming every old component has changed behavior.

**Hinglish:** Upgrade ke baad old eager-dependent component ki notification paths inspect karo. Migration ka explicit Eager change check karo, signals/marking se real interactions test karo.

[↑ Back to question index](#question-index)

### Q503

**What does the Angular 22 Service decorator provide?**

**Level:** Intermediate · [Expanded answer in chapter](questions/21-angular-22.md#q503)

**English:** The Service decorator introduced in Angular 22 is a concise way to declare a service that is automatically provided at the root unless configured otherwise. It is designed for dependencies resolved with inject(); use Injectable for constructor injection or specialized metadata.

**Practical example (illustrative excerpt)**

```typescript
import { Service, inject } from '@angular/core';

@Service()
export class MessageService {
  getMessage() {
    return 'Hello';
  }
}
// In an injection context:
const messages = inject(MessageService);
```

**Expected behavior:** The service is root auto-provided by default and getMessage returns Hello. [Strict-template compiled companion](examples/bilingual-snippets.ts).

**Hinglish:** Angular 22 ka @Service() root auto-provided service declare karne ka concise tareeka hai aur inject() style use karta hai. Constructor injection/special metadata ke liye @Injectable rakho.

**Example samjho:** Ordinary service ko manual root provider declare nahi karna padta.

[↑ Back to question index](#question-index)

### Q504

**When should a service be declared autoProvided false?**

**Level:** Intermediate · [Expanded answer in chapter](questions/21-angular-22.md#q504)

**English:** When ownership requires manual registration at a route/component or other chosen provider boundary rather than a globally available singleton. Consumers must then actually have a compatible provider in scope.

**Hinglish:** autoProvided:false tab choose karo jab route/component jaise specific boundary par manually provider register karna hai. Consumer ke injector scope mein provider guaranteed hona chahiye.

[↑ Back to question index](#question-index)

### Q505

**What does injectAsync do for a rarely used feature?**

**Level:** Advanced · [Expanded answer in chapter](questions/21-angular-22.md#q505)

**English:** It lets a service loader defer code loading through a dynamic import. After loading, the dependency resolves through normal Angular DI; the service needs appropriate auto-provision and callers await its availability.

**Practical example (illustrative excerpt)**

```typescript
// In an Angular-created component:
private readonly exporter = injectAsync(() =>
  import('./report-exporter').then((m) => m.ReportExporter),
);
async exportReport() {
  const service = await this.exporter();
  service.export();
}
```

**Expected behavior:** The auto-provided ReportExporter service loads on demand, if no eager import collapses the chunk. Import injectAsync.

**Hinglish:** injectAsync rarely-used auto-provided service ka code dynamic import se lazy load karta hai. Resolve hone ke baad regular DI instance milta hai, call karne se pehle await karo.

**Example samjho:** Invoke aur await karne par lazy service resolve hoti hai.

[↑ Back to question index](#question-index)

### Q506

**A PDF-export service is imported eagerly in another feature. What will happen to lazy loading it with injectAsync?**

**Level:** Scenario · [Expanded answer in chapter](questions/21-angular-22.md#q506)

**English:** The eager import may pull the code into an already loaded bundle, undermining the split. Inspect emitted chunks and actual network loads; isolate uncommon dependencies behind dynamic boundaries when appropriate.

**Hinglish:** PDF exporter same package kahin eagerly import ho raha hai to lazy chunk benefit khatam ho sakta hai. Emitted bundle aur network waterfalls check karke uncommon dependency isolate karo.

[↑ Back to question index](#question-index)

### Q507

**What is prefetching an injectAsync dependency useful for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/21-angular-22.md#q507)

**English:** It can start loading before the first feature invocation, balancing responsiveness against speculative downloads. A user action before the prefetch still needs to await the service; provide an error/pending UI.

**Hinglish:** injectAsync prefetch first user action se pehle code fetch kar sakta hai. Speculative network cost aur responsiveness balance karo; actual invocation pending/error handle kare.

[↑ Back to question index](#question-index)

### Q508

**How does the current @switch support multiple labels sharing one output?**

**Level:** Intermediate · [Expanded answer in chapter](questions/21-angular-22.md#q508)

**English:** Adjacent @case labels can represent several matching values that render one block, reducing repeated branch markup. Keep branch meaning clear and ensure an explicit fallback if external state can be unknown.

**Practical example (illustrative excerpt)**

```html
@switch (status()) {
  @case ('ready')
  @case ('cached') {
    <p>Available</p>
  }
  @default {
    <p>Waiting</p>
  }
}
```

**Expected behavior:** Both case labels share the same rendered block in modern Angular 22.

**Hinglish:** Angular 22 @switch adjacent @case labels ko common output block share karne deta hai. Repeated markup kam karo aur unknown external state ke liye intentional fallback do.

**Example samjho:** Dono matching labels same content render karte hain.

[↑ Back to question index](#question-index)

### Q509

**What is the purpose of @default never in a template switch?**

**Level:** Advanced · [Expanded answer in chapter](questions/21-angular-22.md#q509)

**English:** It lets template type checking enforce exhaustiveness over suitable union discriminants. Extending that union with a missing case can then become a compile failure; follow documented restrictions for function-call expressions and nested discriminants.

**Practical example (illustrative excerpt)**

```html
@let currentState = state();
@switch (currentState) {
  @case ('loading') {
    <p>Loading</p>
  }
  @case ('ready') {
    <p>Ready</p>
  }
  @default never;
}
```

**Expected behavior:** The local currentState allows narrowing of a loading/ready union; adding an unhandled union member produces a diagnostic. A signal call directly as the switch condition cannot be narrowed this way. [Strict-template compiled companion](examples/bilingual-snippets.ts).

**Hinglish:** @default never suitable union exhaustiveness template compiler se enforce karata hai. Naya union member add karke case miss ho to compile error mil sakta hai; documented syntax use karo.

**Example samjho:** @let se variable banao taaki missing case compile-time par pakda jaye.

[↑ Back to question index](#question-index)

### Q510

**What is a benefit of spread expressions in Angular 22 templates?**

**Level:** Intermediate · [Expanded answer in chapter](questions/21-angular-22.md#q510)

**English:** An expression can construct an array or object from existing entries inline or spread arguments. Avoid repeatedly allocating large new structures in hot templates; derive or memoize expensive transformations.

**Practical example (illustrative excerpt)**

```html
<app-card [options]="{ ...defaults, compact: true }" />
```

**Expected behavior:** The merged object overrides compact without changing defaults.

**Hinglish:** Angular template spread se existing array/object entries include ya arguments spread kar sakte ho. Large fresh structure hot template mein repeatedly create karna avoid karo.

**Example samjho:** Template spread se defaults copy karke override karte hain.

[↑ Back to question index](#question-index)

### Q511

**When are inline arrow functions reasonable in Angular 22 templates?**

**Level:** Intermediate · [Expanded answer in chapter](questions/21-angular-22.md#q511)

**English:** A short event handler such as a signal update can be readable inline. Put domain rules, asynchronous orchestration and expensive operations in clearly named class functions for testability.

**Hinglish:** Inline arrow function small event update readable bana sakti hai, jaise signal increment. Complex domain rule aur async workflow named class methods mein rakho.

[↑ Back to question index](#question-index)

### Q512

**Why is host-directive deduplication relevant to composed design systems?**

**Level:** Intermediate · [Expanded answer in chapter](questions/21-angular-22.md#q512)

**English:** When a directive matches a host through multiple composition paths, Angular 22 avoids duplicate instances in the documented cases. Explicit template matching takes precedence; check input/output aliases and conflicts during migration.

**Hinglish:** Repeated host-directive composition Angular 22 documented cases mein deduplicate hoti hai. Explicit template matching precedence, aliases aur inputs/outputs conflicts verify karo.

[↑ Back to question index](#question-index)

### Q513

**What is a signal-form FieldTree?**

**Level:** Intermediate · [Expanded answer in chapter](questions/21-angular-22.md#q513)

**English:** It exposes a field structure corresponding to the writable signal model. Field state supports typed values and validation/interaction information; templates bind appropriate fields with the FormField directive.

**Practical example (illustrative excerpt)**

```typescript
// Component members; import form from @angular/forms/signals
model = signal({ name: '' });
profileForm = form(this.model);
// Template (import FormField): <input [formField]="profileForm.name">
```

**Expected behavior:** The field tree exposes the name field linked to the model signal.

**Hinglish:** Signal Forms FieldTree writable signal model ke fields ka typed structure deta hai. Field value/status/interaction state expose hoti hai aur FormField se template bind hota hai.

**Example samjho:** FieldTree model signal ke field ko form directive se bind karta hai.

[↑ Back to question index](#question-index)

### Q514

**How does a signal form's source of truth differ from that of FormGroup?**

**Level:** Intermediate · [Expanded answer in chapter](questions/21-angular-22.md#q514)

**English:** The signal form is centered on the application-owned writable signal and a validation schema, while reactive forms maintain a control tree with value/status methods. Pick according to integration and lifecycle needs.

**Practical example (illustrative excerpt)**

```typescript
// Signal form model
profile = signal({ name: 'Asha' });
profileForm = form(this.profile);
// profile() owns the current value
```

**Expected behavior:** The writable model signal is the source of truth for signal forms.

**Hinglish:** Signal Forms ki authority application-owned writable signal aur schema hai; Reactive Forms control tree value/status own karta hai. Existing integration aur lifecycle se selection karo.

**Example samjho:** FormGroup ke control tree ki jagah model signal source of truth hai.

[↑ Back to question index](#question-index)

### Q515

**What benefit does signal-form submit coordination provide?**

**Level:** Intermediate · [Expanded answer in chapter](questions/21-angular-22.md#q515)

**English:** Its documented submit helper coordinates submission behavior and can reject a competing submit while one is active. Still enforce backend idempotency and authorization for any consequential operation.

**Hinglish:** Signal form submit helper active submission ke dauran competing attempt coordinate/reject kar sakta hai. Consequential write par backend authorization/idempotency phir bhi zaroori hai.

[↑ Back to question index](#question-index)

### Q516

**What is Angular Aria in version 22 useful for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/21-angular-22.md#q516)

**English:** It offers stable headless accessibility behavior primitives for common interaction patterns, such as listboxes and trees. The app still owns styling, content and meaningful usability testing; primitives are not a blanket compliance guarantee.

**Hinglish:** Angular Aria v22 stable headless accessibility behavior primitives deta hai, jaise listbox/tree. App styling aur actual accessibility testing ki responsibility ab bhi developer ki hai.

[↑ Back to question index](#question-index)

### Q517

**What differentiates HttpResource from creating an ordinary HttpClient GET observable?**

**Level:** Intermediate · [Expanded answer in chapter](questions/21-angular-22.md#q517)

**English:** HttpResource uses tracked request inputs to expose response, loading and error as signals through the resource model. Ordinary HttpClient returns an observable whose subscription/lifecycle the caller controls.

**Practical example (illustrative excerpt)**

```typescript
// Component member; import httpResource from @angular/common/http
results = httpResource<Course[]>(
  () => '/api/courses?q=' + encodeURIComponent(this.query()),
);
```

**Expected behavior:** Changing query reacts by requesting the new data; handle loading and error states.

**Hinglish:** httpResource reactive request inputs se result/loading/error signals expose karta hai. HttpClient ordinary Observable deta hai jiska subscription aur lifecycle caller control karta hai.

**Example samjho:** query signal change par httpResource naya GET handle karta hai.

[↑ Back to question index](#question-index)

### Q518

**Why is resource intended primarily for reads?**

**Level:** Intermediate · [Expanded answer in chapter](questions/21-angular-22.md#q518)

**English:** Its cancellation lifecycle may abort obsolete work when inputs change or ownership is destroyed. That suits changing queries, but a mutation with required completion should use deliberate write orchestration and backend consistency controls.

**Practical example (conceptual diagram)**

```text
Query signal → resource loader (read) → value / loading / error
User click → explicit mutation command → invalidate/refetch
```

**Expected behavior:** Read loading is reactive; a write should be an explicit action.

**Hinglish:** resource obsolete request ya destroyed owner ka work cancel kar sakta hai, isliye reads ke liye suitable hai. Required mutation completion ke liye explicit write workflow use karo.

**Example samjho:** Read resource reactive rakho; write explicit action se karo.

[↑ Back to question index](#question-index)

### Q519

**What is rxResource useful for?**

**Level:** Intermediate · [Expanded answer in chapter](questions/21-angular-22.md#q519)

**English:** It offers the resource model with an RxJS-based loader, allowing existing observable-oriented service contracts to feed signal-based views. It is stable in Angular 22 along with resource and httpResource.

**Hinglish:** rxResource Observable-based loader ko signal resource model se connect karta hai. Angular 22 mein resource/httpResource/rxResource stable hain; stream lifecycle responsibility samjho.

[↑ Back to question index](#question-index)

### Q520

**A resource's value throws while rendering its failed state. What should be changed?**

**Level:** Scenario · [Expanded answer in chapter](questions/21-angular-22.md#q520)

**English:** Check error and value availability through the resource's public status/hasValue APIs before reading the value in a template or computed expression. Render an intentional recovery branch rather than assuming a result exists after every completion.

**Practical example (illustrative excerpt)**

```html
@if (courses.error()) {
  <p>Could not load</p>
} @else if (courses.hasValue()) {
  <p>{{ courses.value().length }}</p>
} @else {
  <p>Loading...</p>
}
```

**Expected behavior:** The template reads value only when the resource has one.

**Hinglish:** Resource failed state mein value read throw kar sakti hai. Public hasValue/status/error APIs check karke fallback/retry state render karo, completion ko always success mat mano.

**Example samjho:** Error/initial state mein value direct access mat karo.

[↑ Back to question index](#question-index)

### Q521

**What error categories does a template @boundary cover?**

**Level:** Advanced · [Expanded answer in chapter](questions/21-angular-22.md#q521)

**English:** The documented developer-preview API catches certain errors during rendering and change detection of child views. It is not a universal try/catch for unrelated asynchronous failures or arbitrary projected content.

**Hinglish:** Developer-preview @boundary child view rendering/change-detection ke selected errors catch karti hai. Arbitrary async failure ya all projected content ka global try/catch nahi.

[↑ Back to question index](#question-index)

### Q522

**What is the purpose of router error boundaries in Angular 22.3?**

**Level:** Advanced · [Expanded answer in chapter](questions/21-angular-22.md#q522)

**English:** The developer-preview router feature can isolate route rendering/activation failures into a configured fallback component. Treat preview behavior as version-specific and test nested outlets, retry and navigation before adopting it broadly.

**Hinglish:** Angular 22.3 preview router boundary route activation/render failure ko fallback component mein isolate kar sakti hai. Nested outlets, navigation aur recovery version-specific test karo.

[↑ Back to question index](#question-index)

### Q523

**A custom RouteReuseStrategy discards an opaque handle. What public API should be considered?**

**Level:** Scenario · [Expanded answer in chapter](questions/21-angular-22.md#q523)

**English:** Use the documented destroyDetachedRouteHandle utility when disposing cached handles rather than relying on private casts to retrieve component references. Track cache policies and provider teardown explicitly.

**Practical example (illustrative excerpt)**

```typescript
// Discarding a detached route handle
destroyDetachedRouteHandle(handle);
```

**Expected behavior:** The framework helper disposes a detached route that will no longer be reused.

**Hinglish:** Opaque detached route handle discard karte waqt public destroyDetachedRouteHandle use karo. Private component casts avoid karke cache eviction aur provider teardown track karo.

**Example samjho:** Cached route handle discard karte waqt public destroy API use karo.

[↑ Back to question index](#question-index)

### Q524

**How should teams evaluate experimental platform navigation in Angular 22?**

**Level:** Advanced · [Expanded answer in chapter](questions/21-angular-22.md#q524)

**English:** It integrates with the browser Navigation API through an opt-in feature. Check browser support, history/scroll restoration, accessibility announcements and router behavior before using it; experimental features may change.

**Hinglish:** Experimental platform navigation browser Navigation API ke saath opt-in integration deta hai. Browser support, back/forward, scroll restore aur accessibility verify karo; feature API badal sakti hai.

[↑ Back to question index](#question-index)

### Q525

**Why should a legacy webpack builder migration not be conflated with a TypeScript 7 migration?**

**Level:** Advanced · [Expanded answer in chapter](questions/21-angular-22.md#q525)

**English:** Angular 22 has deprecated older webpack-related builder paths; moving to the supported application builder has its own steps. TypeScript 7 compatibility work follows a separate compiler/tooling plan and does not override Angular 22's published compatibility range.

**Hinglish:** Angular 22 deprecated webpack-related builders se supported application builder migration separate task hai. TypeScript 7 compiler support ki alag roadmap hai; current compatibility range override nahi hoti.

[↑ Back to question index](#question-index)

<!-- SAME-PAGE:ANSWERS:END -->
