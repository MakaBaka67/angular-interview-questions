<div align="center">

# Angular Interview Questions & Answers — 2027

**525 original interview questions · Angular 22 · Beginner to Senior**

[Start learning](#learning-path) · [**All questions and answers on this page**](#question-index) · [Alternate chapter index](INDEX.md) · [Coding practice](examples/README.md) · [Official Angular documentation](https://angular.dev/)

By **[Mohit Decodes](https://mohitdecodes.in/)** · [Free coding practice](https://practice.mohitdecodes.in/)

</div>

## Why this repository?

A free, structured collection for junior, mid-level and senior Angular developers. It covers common interview topics, modern Angular APIs, applied debugging, trade-offs and migration from legacy versions. Explanations and example implementations are written for this repository; this is not a copied upstream question bank.

- **525 questions** with individual answers, difficulty labels and chapter source references.
- **21 chapters** with stable per-question anchors and a searchable full index.
- **Original executable TypeScript samples** compiled by the Angular compiler (**strictTemplates**).
- **31 deterministic tests** covering actual Angular signal/form behavior, RxJS timing, DI, parsing and a pure pipe.
- Contribution and issue templates for reproducible corrections, new questions and code exercises.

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

## More Mohit Decodes interview guides

[JavaScript](https://github.com/mohitdjcet/Javascript-interview-questions) · [React](https://github.com/mohitdjcet/reactjs-Interview-questions) · [Node.js](https://github.com/mohitdjcet/nodejs-Interview-questions) · [Java](https://github.com/mohitdjcet/java-interview-question) · [Python](https://github.com/mohitdjcet/python-interview-question)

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

**Level:** Beginner · [Topic chapter](questions/01-fundamentals.md#q001)

It supplies a component rendering model, dependency injection, a router, forms and HTTP integration so teams can maintain interactive interfaces without inventing those systems themselves. It runs atop browser standards; it is not a replacement for HTML or CSS.

[↑ Back to question index](#question-index)

### Q002

**How is Angular different from AngularJS?**

**Level:** Beginner · [Topic chapter](questions/01-fundamentals.md#q002)

AngularJS is the 1.x framework built around scopes and digest cycles. Modern Angular is TypeScript-oriented, uses compiled templates, components and a different DI/rendering model; migration may require rebuilding features or using ngUpgrade temporarily.

[↑ Back to question index](#question-index)

### Q003

**What are the four main parts of an Angular component?**

**Level:** Beginner · [Topic chapter](questions/01-fundamentals.md#q003)

A class holds state and behavior, a template describes its view, styles control presentation, and component metadata connects those resources to the compiler and supplies selector/import information.

[↑ Back to question index](#question-index)

### Q004

**What is the responsibility of the root component?**

**Level:** Beginner · [Topic chapter](questions/01-fundamentals.md#q004)

It represents the top application view, commonly a layout and router outlet. It is instantiated at bootstrap; features should live in child components or lazy routes, not accumulate in this shell.

[↑ Back to question index](#question-index)

### Q005

**What is a standalone component?**

**Level:** Beginner · [Topic chapter](questions/01-fundamentals.md#q005)

A standalone component declares the directives, pipes and components its template needs in `imports`. It need not belong to an NgModule; current Angular defaults to standalone declarations, while legacy declarations can opt out.

[↑ Back to question index](#question-index)

### Q006

**What does bootstrapApplication actually configure?**

**Level:** Intermediate · [Topic chapter](questions/01-fundamentals.md#q006)

`bootstrapApplication(App, appConfig)` creates the application and its environment injector, uses config providers, and starts rendering the standalone root component. Provider setup belongs in configuration rather than the root view constructor.

[↑ Back to question index](#question-index)

### Q007

**How do you generate a new workspace with the CLI?**

**Level:** Beginner · [Topic chapter](questions/01-fundamentals.md#q007)

Run `npx @angular/cli@22 new my-app` using a compatible Node version and select options. Enter the directory, install from the generated lockfile when appropriate, and run `npm start` to start the configured dev server.

[↑ Back to question index](#question-index)

### Q008

**What does ng generate component create?**

**Level:** Beginner · [Topic chapter](questions/01-fundamentals.md#q008)

The configured schematic creates component files and optional test/style files. It may update declarations in older module-based layouts; inspect the generated diff instead of assuming every workspace uses defaults.

[↑ Back to question index](#question-index)

### Q009

**What role does angular.json play?**

**Level:** Intermediate · [Topic chapter](questions/01-fundamentals.md#q009)

It defines project targets and builder configuration, including build, serve and test options. A project's TypeScript config handles language and Angular compiler options separately.

[↑ Back to question index](#question-index)

### Q010

**How do ng serve and ng build differ?**

**Level:** Intermediate · [Topic chapter](questions/01-fundamentals.md#q010)

Serve runs a development server with rebuilds and diagnostics. Build emits deployable assets using the requested optimization/output settings. A production server should deliver compiled assets rather than the dev server.

[↑ Back to question index](#question-index)

### Q011

**What is ahead-of-time compilation?**

**Level:** Intermediate · [Topic chapter](questions/01-fundamentals.md#q011)

AOT translates Angular templates and metadata during build, reducing runtime compiler work and catching template errors early. Modern CLI builds use AOT by default; avoid JIT in production without a specific need.

[↑ Back to question index](#question-index)

### Q012

**What is the difference between Angular compiler and TypeScript compiler?**

**Level:** Intermediate · [Topic chapter](questions/01-fundamentals.md#q012)

TypeScript checks and emits JavaScript for general TS source. Angular's compiler also analyzes decorators, templates and dependency metadata, generating view instructions and type-checking template expressions.

[↑ Back to question index](#question-index)

### Q013

**What is a library project in an Angular workspace?**

**Level:** Intermediate · [Topic chapter](questions/01-fundamentals.md#q013)

A library packages reusable exports with a public entry point and peer dependencies. It should not assume the host app's router, environment or root providers.

[↑ Back to question index](#question-index)

### Q014

**What is the meaning of semantic versioning in Angular?**

**Level:** Intermediate · [Topic chapter](questions/01-fundamentals.md#q014)

A major release may introduce breaking public changes, minor releases add backward-compatible functionality, and patch releases generally deliver compatible fixes. Preview/experimental APIs have weaker guarantees; read release and migration notes.

[↑ Back to question index](#question-index)

### Q015

**Which Angular versions are supported in December 2026?**

**Level:** Advanced · [Topic chapter](questions/01-fundamentals.md#q015)

The official release schedule identifies Angular 22 as active and Angular 21 as LTS. Latest stable visible on 29 Dec is 22.3.4; 22.4 next builds are prereleases. Earlier material helps with migration, not deployment of unsupported releases.

[↑ Back to question index](#question-index)

### Q016

**Which Node.js and TypeScript versions should you choose for Angular 22?**

**Level:** Advanced · [Topic chapter](questions/01-fundamentals.md#q016)

The official matrix lists Node ^22.22.3, ^24.15.0 or ^26.0.0; TypeScript >=6.0.0 and <6.1.0; RxJS ^6.5.3 or ^7.4.0. Do not assume independent TypeScript 7 releases work with Angular 22.

[↑ Back to question index](#question-index)

### Q017

**What is a polyfill and why does a project sometimes need one?**

**Level:** Intermediate · [Topic chapter](questions/01-fundamentals.md#q017)

A polyfill implements a missing platform capability at runtime. Angular has a supported browser baseline; third-party code or additional targeted features may require polyfills beyond that baseline. Inspect size and test requirements.

[↑ Back to question index](#question-index)

### Q018

**What does a selector such as app-course-card mean?**

**Level:** Beginner · [Topic chapter](questions/01-fundamentals.md#q018)

It is the compiler's pattern for matching a component in a template. A project-specific prefix avoids conflicts with native elements and other libraries.

[↑ Back to question index](#question-index)

### Q019

**What is an application provider versus a template import?**

**Level:** Intermediate · [Topic chapter](questions/01-fundamentals.md#q019)

Providers determine injector resolution of tokens; imports make declarables visible to a standalone template. Importing a component does not automatically configure application-wide router or HTTP providers.

[↑ Back to question index](#question-index)

### Q020

**A new developer installed CLI globally but sees a workspace mismatch. What should they do?**

**Level:** Scenario · [Topic chapter](questions/01-fundamentals.md#q020)

Use the repository's scripts and local CLI after `npm ci`, check `ng version` through it, and align Node with the compatibility matrix. Avoid upgrading the app just to match a global binary.

[↑ Back to question index](#question-index)

### Q021

**A page displays old assets after release. Where would you investigate?**

**Level:** Scenario · [Topic chapter](questions/01-fundamentals.md#q021)

Check loaded hashed chunk URLs, network cache headers, service worker state and CDN invalidation. Publish assets before switching HTML; HTML should revalidate while hashed immutable assets can be cached longer.

[↑ Back to question index](#question-index)

### Q022

**What changes after a major release no longer receives LTS?**

**Level:** Advanced · [Topic chapter](questions/01-fundamentals.md#q022)

Security and critical fixes are no longer guaranteed, increasing risk. Plan sequential supported migrations, review dependencies and run regression suites. Historical docs explain old code but should not guide new platform choices.

[↑ Back to question index](#question-index)

### Q023

**How should environment-dependent values enter an Angular app?**

**Level:** Intermediate · [Topic chapter](questions/01-fundamentals.md#q023)

Use typed configuration supplied through build-time replacements or a safe runtime config request. Frontend files are public to browsers, so privileged API keys and database credentials belong on a server.

[↑ Back to question index](#question-index)

### Q024

**Why avoid relying on private Angular APIs prefixed by internal markers?**

**Level:** Advanced · [Topic chapter](questions/01-fundamentals.md#q024)

They are implementation details without normal public compatibility guarantees. Build against the public API; compiler/runtime internals may change in releases even when they appear to work now.

[↑ Back to question index](#question-index)

### Q025

**How would you compare two architectural choices in an Angular interview?**

**Level:** Scenario · [Topic chapter](questions/01-fundamentals.md#q025)

State the user requirement first, explain the mechanisms, compare cost and failure modes, and show measured behavior. Avoid claiming one style is universally superior without project, team and deployment constraints.

[↑ Back to question index](#question-index)

## Answers · 02. TypeScript for Angular

### Q026

**What does TypeScript add to JavaScript in an Angular project?**

**Level:** Beginner · [Topic chapter](questions/02-typescript.md#q026)

It checks types before execution and supplies editor information. It does not validate network responses at runtime; use runtime checks when crossing external boundaries.

[↑ Back to question index](#question-index)

### Q027

**Why enable strictNullChecks?**

**Level:** Beginner · [Topic chapter](questions/02-typescript.md#q027)

It requires code to handle the possibility of null and undefined, preventing accidental dereferences. In Angular templates, optional chaining or conditional branches can narrow unavailable data before display.

[↑ Back to question index](#question-index)

### Q028

**How does an interface compare with a type alias?**

**Level:** Beginner · [Topic chapter](questions/02-typescript.md#q028)

Interfaces describe object contracts and can merge declarations, while type aliases can express unions, tuples and conditional types. Both disappear at runtime, unlike classes and runtime values.

[↑ Back to question index](#question-index)

### Q029

**Why cannot an interface be injected directly?**

**Level:** Intermediate · [Topic chapter](questions/02-typescript.md#q029)

Interfaces are erased from JavaScript output, so an injector has no runtime token for them. Use an InjectionToken typed with that interface and configure a provider value or factory.

[↑ Back to question index](#question-index)

### Q030

**What is the purpose of generics in a component or service?**

**Level:** Beginner · [Topic chapter](questions/02-typescript.md#q030)

They keep relationships between input and output types while enabling reuse. A generic data service can return a typed observable rather than casting every response to any.

[↑ Back to question index](#question-index)

### Q031

**What is a discriminated union and where is it useful?**

**Level:** Intermediate · [Topic chapter](questions/02-typescript.md#q031)

It combines variants with a shared literal property, enabling safe narrowing. Represent loading, success and failure as tagged states so the view cannot confuse missing data with a real empty value.

[↑ Back to question index](#question-index)

### Q032

**How does type narrowing work with an Angular HTTP response?**

**Level:** Intermediate · [Topic chapter](questions/02-typescript.md#q032)

Use a predicate or schema parser at the API boundary to validate unknown data, then expose a properly narrowed domain object. HttpClient generic parameters describe expected data but do not change incoming JSON.

[↑ Back to question index](#question-index)

### Q033

**What is the difference between any and unknown?**

**Level:** Beginner · [Topic chapter](questions/02-typescript.md#q033)

any suppresses type checking; unknown permits storage but requires narrowing before unsafe operations. Use unknown for untrusted responses, errors and external values before validating their shape.

[↑ Back to question index](#question-index)

### Q034

**How do readonly properties help with OnPush views?**

**Level:** Intermediate · [Topic chapter](questions/02-typescript.md#q034)

Readonly prevents type-checked reassignment of a property, encouraging immutable updates. It does not deep-freeze objects at runtime; when producing a changed list, send a new reference.

[↑ Back to question index](#question-index)

### Q035

**Why avoid using non-null assertions everywhere?**

**Level:** Intermediate · [Topic chapter](questions/02-typescript.md#q035)

The postfix exclamation tells the compiler to assume a nullable value exists without checking it. It can hide lifecycle assumptions or invalid data; prefer guarded access, required inputs or well-defined initialization.

[↑ Back to question index](#question-index)

### Q036

**What does satisfies accomplish for typed constants?**

**Level:** Intermediate · [Topic chapter](questions/02-typescript.md#q036)

It verifies a literal against a target shape while retaining narrower inferred types where possible. It is useful for configuration maps and route data to catch misspelled keys without broad assertions.

[↑ Back to question index](#question-index)

### Q037

**How do utility types Partial and Required differ?**

**Level:** Intermediate · [Topic chapter](questions/02-typescript.md#q037)

Partial makes all top-level properties optional; Required removes their optional markers. Neither performs runtime validation nor applies recursively to nested objects by default.

[↑ Back to question index](#question-index)

### Q038

**When is Pick preferable to passing a full domain model?**

**Level:** Intermediate · [Topic chapter](questions/02-typescript.md#q038)

Pick creates a subset of properties at the type level, documenting the minimum data a view needs. This reduces coupling and accidental access, although it does not remove actual extra runtime properties by itself.

[↑ Back to question index](#question-index)

### Q039

**How does an index signature compare with Record?**

**Level:** Intermediate · [Topic chapter](questions/02-typescript.md#q039)

An index signature describes values for general keys of a given type. Record creates a mapped shape over a specified key set, useful for exhaustive status-to-label mappings.

[↑ Back to question index](#question-index)

### Q040

**What does keyof produce?**

**Level:** Intermediate · [Topic chapter](questions/02-typescript.md#q040)

It produces a union of allowed property keys for a type. A helper using a key constrained by keyof can access typed fields without arbitrary string assumptions.

[↑ Back to question index](#question-index)

### Q041

**What is a conditional type?**

**Level:** Advanced · [Topic chapter](questions/02-typescript.md#q041)

A type-level branch selects one result depending on whether a type extends another. It is useful for helper signatures but can make code harder to read; introduce it only when it clarifies the relationship.

[↑ Back to question index](#question-index)

### Q042

**How does mapped type inference help reactive forms?**

**Level:** Advanced · [Topic chapter](questions/02-typescript.md#q042)

Mapped types can model a domain object's fields as corresponding FormControl types. Account for optional fields and nullability explicitly instead of relying on casts that conceal disabled or missing controls.

[↑ Back to question index](#question-index)

### Q043

**What is function overload resolution?**

**Level:** Intermediate · [Topic chapter](questions/02-typescript.md#q043)

Multiple signatures describe supported call patterns, while the implementation handles them. Callers see the declared overload signatures, not an arbitrarily permissive implementation signature.

[↑ Back to question index](#question-index)

### Q044

**Why might a union be better than an enum?**

**Level:** Intermediate · [Topic chapter](questions/02-typescript.md#q044)

A string literal union requires no emitted object and works naturally with serialized data. An enum creates runtime values in common cases; prefer whichever expresses the model and interoperability clearly.

[↑ Back to question index](#question-index)

### Q045

**What is variance relevant to typed callback inputs?**

**Level:** Advanced · [Topic chapter](questions/02-typescript.md#q045)

A consumer expecting a callback for all domain records cannot safely accept one limited to a subtype. Strict function checking helps expose such incompatibilities; avoid casting callback types to silence it.

[↑ Back to question index](#question-index)

### Q046

**An API returns 42 in a field declared as string. Why does TypeScript not reject the response?**

**Level:** Scenario · [Topic chapter](questions/02-typescript.md#q046)

TS types are erased and the generic HTTP type is an assertion about server data. Validate it at the boundary, report invalid responses and avoid rendering assumptions on unchecked payloads.

[↑ Back to question index](#question-index)

### Q047

**A template reports an optional item cannot be read. What is the right fix?**

**Level:** Scenario · [Topic chapter](questions/02-typescript.md#q047)

Model the possible absence explicitly and guard the view with an appropriate conditional branch. Inside the branch the compiler can narrow the value; forcing a non-null assertion may hide a real rendering race.

[↑ Back to question index](#question-index)

### Q048

**What does strictTemplates add to TypeScript checks?**

**Level:** Advanced · [Topic chapter](questions/02-typescript.md#q048)

Angular generates template checking code so binding targets, input types and inferred template context can be checked. This catches invalid properties and incompatible values that TypeScript alone cannot see in HTML.

[↑ Back to question index](#question-index)

### Q049

**How should class member visibility be chosen?**

**Level:** Intermediate · [Topic chapter](questions/02-typescript.md#q049)

Expose view-facing members in a way compatible with template checking; keep implementation state private and public contracts minimal. Use protected template-only members if project conventions support them.

[↑ Back to question index](#question-index)

### Q050

**You have a domain timestamp returned as a string. Should a type annotation Date be enough?**

**Level:** Scenario · [Topic chapter](questions/02-typescript.md#q050)

No. JSON does not create Date instances. Parse and validate the timestamp using an explicit timezone policy, handle invalid values and expose a Date or normalized representation only after conversion.

[↑ Back to question index](#question-index)

## Answers · 03. Components, lifecycle and composition

### Q051

**How does a parent provide values to a child component?**

**Level:** Beginner · [Topic chapter](questions/03-components.md#q051)

Bind its input property in the parent template. The child declares an input contract; it should treat incoming objects as owned by the parent unless the API explicitly describes mutable shared state.

[↑ Back to question index](#question-index)

### Q052

**How does a child announce an event?**

**Level:** Beginner · [Topic chapter](questions/03-components.md#q052)

Declare an output, emit a meaningful value and let the parent choose how to react. Output events are component API contracts, not native DOM events that bubble automatically.

[↑ Back to question index](#question-index)

### Q053

**What is a signal-based input?**

**Level:** Intermediate · [Topic chapter](questions/03-components.md#q053)

The input function defines a read-only signal whose value Angular updates from a bound consumer. Read it with parentheses, and use a computed signal to transform or combine it.

[↑ Back to question index](#question-index)

### Q054

**How does input.required differ from an optional input?**

**Level:** Intermediate · [Topic chapter](questions/03-components.md#q054)

It requires a consumer to supply a binding, enabling template diagnostics and a nonoptional inferred signal type. Do not read it prematurely during class construction before Angular has set the value.

[↑ Back to question index](#question-index)

### Q055

**What are input transforms?**

**Level:** Intermediate · [Topic chapter](questions/03-components.md#q055)

A transform normalizes incoming values when Angular writes the input. Keep it pure and statically analyzable, for instance coercing a boolean or parsing an accepted value shape.

[↑ Back to question index](#question-index)

### Q056

**How does output() compare with EventEmitter?**

**Level:** Intermediate · [Topic chapter](questions/03-components.md#q056)

output() declares a typed component output reference, while traditional decorator-based EventEmitter still exists for older code. Do not use EventEmitter as an application-wide event bus; use an explicit RxJS or state API.

[↑ Back to question index](#question-index)

### Q057

**What does model() provide?**

**Level:** Intermediate · [Topic chapter](questions/03-components.md#q057)

A model input exposes writable signal state and a matching change output for two-way binding. It works well for truly controlled values; a child should not silently mutate unrelated parent state.

[↑ Back to question index](#question-index)

### Q058

**When is the constructor invoked compared to ngOnInit?**

**Level:** Intermediate · [Topic chapter](questions/03-components.md#q058)

The constructor initializes the instance and injected dependencies; ngOnInit runs once when initial inputs have been set. Avoid accessing input-dependent values in constructor initializers.

[↑ Back to question index](#question-index)

### Q059

**What information can ngOnChanges expose?**

**Level:** Intermediate · [Topic chapter](questions/03-components.md#q059)

It receives SimpleChanges for changed inputs with previous/current values and firstChange information. It does not automatically observe mutation inside an object when its bound reference stays the same.

[↑ Back to question index](#question-index)

### Q060

**When would ngDoCheck be appropriate?**

**Level:** Intermediate · [Topic chapter](questions/03-components.md#q060)

It allows custom checks during change detection when needed by legacy integration. Because it can run often, prefer clear signal or immutable input updates rather than embedding expensive comparison logic in it.

[↑ Back to question index](#question-index)

### Q061

**What is a view query?**

**Level:** Intermediate · [Topic chapter](questions/03-components.md#q061)

It finds elements, directives or components declared in the component's own template. Modern signal queries update when matching views change; decorator queries have lifecycle timing that must be respected.

[↑ Back to question index](#question-index)

### Q062

**How does a content query differ from a view query?**

**Level:** Intermediate · [Topic chapter](questions/03-components.md#q062)

A content query searches projected content supplied by a consumer, whereas a view query searches within the declaring component's view. Encapsulation prevents arbitrary searching across nested component views.

[↑ Back to question index](#question-index)

### Q063

**What is ngAfterViewInit used for?**

**Level:** Intermediate · [Topic chapter](questions/03-components.md#q063)

It is called once after the component's view initializes. Use it to coordinate with initialized view children, but avoid writes that change already-checked template values in that same detection pass.

[↑ Back to question index](#question-index)

### Q064

**What is ngAfterContentInit used for?**

**Level:** Intermediate · [Topic chapter](questions/03-components.md#q064)

It runs once after projected content initialization; content queries are available by this stage. Use it for content-dependent integration rather than generic data fetching.

[↑ Back to question index](#question-index)

### Q065

**What does ngOnDestroy handle?**

**Level:** Intermediate · [Topic chapter](questions/03-components.md#q065)

It runs as Angular destroys the instance. Release non-Angular resources, timers and manual subscriptions; DestroyRef offers scope-bound cleanup registration closer to setup code.

[↑ Back to question index](#question-index)

### Q066

**What do afterNextRender and afterEveryRender allow?**

**Level:** Advanced · [Topic chapter](questions/03-components.md#q066)

They schedule browser-side callbacks after Angular's rendering work. They do not execute during server rendering or prerendering, and rendering completion alone does not prove a particular deferred component has hydrated. Use the read/write phases for layout, and consider afterRenderEffect for reactive DOM integrations.

[↑ Back to question index](#question-index)

### Q067

**How should DOM-dependent libraries be integrated with a component?**

**Level:** Advanced · [Topic chapter](questions/03-components.md#q067)

Initialize on browser render when the target exists, update via explicit inputs, and dispose in DestroyRef. Keep the dependency out of server evaluation paths and ensure repeated mount/unmount does not duplicate listeners.

[↑ Back to question index](#question-index)

### Q068

**What is multi-slot content projection?**

**Level:** Beginner · [Topic chapter](questions/03-components.md#q068)

ng-content selectors assign supplied nodes to specific projection slots, such as header and body. Angular processes projection at compile time; it is not the same as dynamically inserting an arbitrary template.

[↑ Back to question index](#question-index)

### Q069

**How can a component offer a custom rendering slot?**

**Level:** Intermediate · [Topic chapter](questions/03-components.md#q069)

Accept or query a TemplateRef and render it through NgTemplateOutlet with a documented context. This lets consumers provide a view while the wrapper owns list layout and behavior.

[↑ Back to question index](#question-index)

### Q070

**When would dynamic component creation be useful?**

**Level:** Intermediate · [Topic chapter](questions/03-components.md#q070)

A dashboard may need a different component for each approved widget type. Use the public dynamic creation API with an injector and explicit input updates; avoid dynamically evaluating arbitrary component code.

[↑ Back to question index](#question-index)

### Q071

**How does style encapsulation affect a component?**

**Level:** Intermediate · [Topic chapter](questions/03-components.md#q071)

Emulated encapsulation scopes selectors using generated markers. Shadow DOM uses browser boundaries when selected; none makes styles global. Global styles, inherited properties and specificity still matter.

[↑ Back to question index](#question-index)

### Q072

**A component mutates an input array and the parent unexpectedly changes. How would you fix it?**

**Level:** Scenario · [Topic chapter](questions/03-components.md#q072)

Expose an immutable input contract and compute a new array on user action, then emit the requested change. Parent state remains the authority; test that original items are not mutated.

[↑ Back to question index](#question-index)

### Q073

**A dialog remains subscribed after being closed. What is the likely issue?**

**Level:** Scenario · [Topic chapter](questions/03-components.md#q073)

A manual subscription outlives the component. Bind it to DestroyRef through takeUntilDestroyed or use the async pipe where appropriate; also tear down event listeners and timers owned by the dialog.

[↑ Back to question index](#question-index)

### Q074

**A child output never reaches the parent. What would you check?**

**Level:** Scenario · [Topic chapter](questions/03-components.md#q074)

Verify the exact output name and parent event binding, ensure emit occurs, and inspect whether the child is a different rendered instance. Angular outputs do not bubble through arbitrary DOM ancestors.

[↑ Back to question index](#question-index)

### Q075

**What makes a component API suitable for a shared design library?**

**Level:** Advanced · [Topic chapter](questions/03-components.md#q075)

Prefer explicit typed inputs, meaningful outputs, controlled state, accessibility contracts, predictable styling and a small stable surface. Include examples and tests for expected consumer behavior, not internal implementation.

[↑ Back to question index](#question-index)

## Answers · 04. Templates, binding and control flow

### Q076

**What does interpolation render?**

**Level:** Beginner · [Topic chapter](questions/04-templates.md#q076)

Double braces evaluate a template expression and render its string representation in text. Angular escapes normal text interpolation so untrusted strings are not executed as markup.

[↑ Back to question index](#question-index)

### Q077

**What is property binding?**

**Level:** Beginner · [Topic chapter](questions/04-templates.md#q077)

Square brackets pass an expression value to a DOM property or directive/component input. Unlike plain HTML attributes, property binding can pass booleans, objects and other typed values.

[↑ Back to question index](#question-index)

### Q078

**How is attribute binding different from property binding?**

**Level:** Beginner · [Topic chapter](questions/04-templates.md#q078)

Use attr bindings for attributes without matching DOM properties, such as some ARIA attributes. Setting an attribute to null removes it; setting a property updates the live element property.

[↑ Back to question index](#question-index)

### Q079

**What does event binding do?**

**Level:** Beginner · [Topic chapter](questions/04-templates.md#q079)

Parentheses subscribe a handler to a DOM or component event. The expression can receive the event value via the event variable; keep complex logic in the class rather than inside a long template statement.

[↑ Back to question index](#question-index)

### Q080

**What is the meaning of banana-in-a-box syntax?**

**Level:** Intermediate · [Topic chapter](questions/04-templates.md#q080)

Two-way binding combines property and matching change-event bindings. It can target ngModel or a model input, but it does not make every arbitrary property automatically two-way.

[↑ Back to question index](#question-index)

### Q081

**Why use a class binding instead of string concatenation for conditional styles?**

**Level:** Intermediate · [Topic chapter](questions/04-templates.md#q081)

A class binding clearly expresses a condition and lets Angular manage the chosen classes. Reserve style interpolation for values that genuinely depend on model data and avoid generating unchecked CSS.

[↑ Back to question index](#question-index)

### Q082

**How do style bindings support units?**

**Level:** Intermediate · [Topic chapter](questions/04-templates.md#q082)

A binding such as [style.width.px] appends the unit to a numeric value. It is more explicit than repeatedly building strings and makes null removal behavior clearer.

[↑ Back to question index](#question-index)

### Q083

**How does the @if block improve conditional rendering?**

**Level:** Beginner · [Topic chapter](questions/04-templates.md#q083)

It conditionally includes a branch of the template and can introduce an alias for a condition result. Unlike hiding with CSS, an absent branch does not maintain the rendered child view.

[↑ Back to question index](#question-index)

### Q084

**What is @else if useful for?**

**Level:** Intermediate · [Topic chapter](questions/04-templates.md#q084)

It chooses one branch among ordered conditions. Use it for distinct display states such as loading, error and ready; avoid overlapping flags that can represent impossible UI states.

[↑ Back to question index](#question-index)

### Q085

**How does @for use track to update rendered rows?**

**Level:** Intermediate · [Topic chapter](questions/04-templates.md#q085)

A track expression identifies each item so Angular can reuse views across updates. Prefer a stable unique domain identifier for reorderable collections instead of object identity or array index.

[↑ Back to question index](#question-index)

### Q086

**What does @empty show?**

**Level:** Beginner · [Topic chapter](questions/04-templates.md#q086)

It supplies markup when an @for iterable has no items. It does not distinguish loading from a legitimate empty list, so render loading/error states separately when needed.

[↑ Back to question index](#question-index)

### Q087

**When is tracking by index acceptable?**

**Level:** Intermediate · [Topic chapter](questions/04-templates.md#q087)

It is appropriate for stable lists whose ordering and membership never change unexpectedly. For editable or sortable collections, a stable item ID avoids associating local UI state with a different record.

[↑ Back to question index](#question-index)

### Q088

**What is @switch suited to?**

**Level:** Intermediate · [Topic chapter](questions/04-templates.md#q088)

It renders cases for a discriminant value and can include a default branch. It works well with tagged state unions; current Angular also supports exhaustive-check features per release documentation.

[↑ Back to question index](#question-index)

### Q089

**What does @let provide?**

**Level:** Intermediate · [Topic chapter](questions/04-templates.md#q089)

It binds the result of a template expression to a local variable, reducing repetition and improving readability. The value is updated through the rendering model rather than being assignable like a normal JavaScript let.

[↑ Back to question index](#question-index)

### Q090

**What is a template reference variable?**

**Level:** Intermediate · [Topic chapter](questions/04-templates.md#q090)

A reference variable names an element, exported directive or template instance for use in its view. It is not general component state and its scope depends on where it is declared.

[↑ Back to question index](#question-index)

### Q091

**How do local template variables differ from component properties?**

**Level:** Intermediate · [Topic chapter](questions/04-templates.md#q091)

Locals belong to an embedded template/view and may shadow component properties. Component properties are accessible through the component instance; explicit naming prevents confusing similarly named values.

[↑ Back to question index](#question-index)

### Q092

**What are angular template expressions allowed to do?**

**Level:** Advanced · [Topic chapter](questions/04-templates.md#q092)

They evaluate values and supported operators rather than arbitrary JavaScript programs; event statements have somewhat different syntax. Consult the current expression-syntax docs instead of expecting assignment or declaration syntax to match JavaScript.

[↑ Back to question index](#question-index)

### Q093

**How does safe navigation differ in a template?**

**Level:** Intermediate · [Topic chapter](questions/04-templates.md#q093)

Optional chaining prevents a property read from throwing when its receiver is absent. Angular template optional chaining yields null in that case, unlike JavaScript's undefined result; handle both where appropriate.

[↑ Back to question index](#question-index)

### Q094

**Why avoid repeated heavy calculations in a template expression?**

**Level:** Intermediate · [Topic chapter](questions/04-templates.md#q094)

The view may reevaluate expressions across checks, multiplying work by row count. Compute a cached signal, pure transform or derived view model when inputs change rather than sorting in the template.

[↑ Back to question index](#question-index)

### Q095

**What does NgTemplateOutlet enable?**

**Level:** Intermediate · [Topic chapter](questions/04-templates.md#q095)

It renders a TemplateRef with a supplied context at another location. Import the directive and document context keys so reusable rows or slots receive well-defined values.

[↑ Back to question index](#question-index)

### Q096

**Why can two repeated async bindings trigger duplicate requests?**

**Level:** Scenario · [Topic chapter](questions/04-templates.md#q096)

Each subscription to a cold observable can start its own work. Bind once into a local template value when possible, or deliberately share the stream and define its lifecycle.

[↑ Back to question index](#question-index)

### Q097

**A form label disappears when a checkbox is unchecked. Would CSS or @if be better?**

**Level:** Scenario · [Topic chapter](questions/04-templates.md#q097)

Choose @if when the control and its child state should cease to exist; use CSS visibility/display when preserving the DOM and state is deliberate. Consider screen-reader and focus behavior in both cases.

[↑ Back to question index](#question-index)

### Q098

**A list reorders but text from one input appears on another row. What should you inspect?**

**Level:** Scenario · [Topic chapter](questions/04-templates.md#q098)

Check for index or unstable key tracking and mutable records. Give each record a unique persistent ID; use that ID for row identity and keep input state tied to its domain object.

[↑ Back to question index](#question-index)

### Q099

**How do template type checking and pipes affect inferred types?**

**Level:** Advanced · [Topic chapter](questions/04-templates.md#q099)

The compiler checks the pipe's transform signature and binds its result to the destination expression or input. A broadly typed pipe obscures type safety; use meaningful parameter and return types.

[↑ Back to question index](#question-index)

### Q100

**A button receives disabled="false" but remains disabled. Why?**

**Level:** Scenario · [Topic chapter](questions/04-templates.md#q100)

Boolean HTML attributes are true by presence, even when their text is false. Use property binding [disabled]="isBusy" so the button's boolean property changes correctly.

[↑ Back to question index](#question-index)

## Answers · 05. Directives, pipes and DOM integration

### Q101

**What is an Angular directive?**

**Level:** Beginner · [Topic chapter](questions/05-directives-pipes.md#q101)

A directive attaches reusable behavior to matching template nodes. A component is a directive with its own template; other directives can change host behavior without supplying a new view.

[↑ Back to question index](#question-index)

### Q102

**What is an attribute directive?**

**Level:** Beginner · [Topic chapter](questions/05-directives-pipes.md#q102)

It attaches behavior to an existing element or component, for example changing styling or keyboard interaction. It uses a selector and is imported into the consuming template scope.

[↑ Back to question index](#question-index)

### Q103

**How does a structural directive differ from an attribute directive?**

**Level:** Intermediate · [Topic chapter](questions/05-directives-pipes.md#q103)

A structural directive manages embedded views through template/container mechanisms rather than simply modifying an existing host. Modern built-in control-flow blocks are compiler syntax, not custom structural directives.

[↑ Back to question index](#question-index)

### Q104

**How is the asterisk structural directive shorthand represented?**

**Level:** Intermediate · [Topic chapter](questions/05-directives-pipes.md#q104)

Angular desugars the shorthand into an ng-template with the relevant directive and bindings. Multiple shorthand structural directives cannot share the same host because one shorthand introduces one template.

[↑ Back to question index](#question-index)

### Q105

**What does TemplateRef represent?**

**Level:** Intermediate · [Topic chapter](questions/05-directives-pipes.md#q105)

It is the definition of an embedded template that can create views with a context. It is not a direct copy of a live DOM subtree.

[↑ Back to question index](#question-index)

### Q106

**What is ViewContainerRef used for?**

**Level:** Intermediate · [Topic chapter](questions/05-directives-pipes.md#q106)

It manages ordered attached views at a container location, allowing creation, insertion, detachment or clearing. It can also create dynamic components within a managed view lifecycle.

[↑ Back to question index](#question-index)

### Q107

**What does ng-container render?**

**Level:** Intermediate · [Topic chapter](questions/05-directives-pipes.md#q107)

It groups template constructs without adding an ordinary DOM wrapper. It is useful around template-only control flow, outlets or directives where an extra layout element would be undesirable.

[↑ Back to question index](#question-index)

### Q108

**How do host bindings help a custom directive?**

**Level:** Intermediate · [Topic chapter](questions/05-directives-pipes.md#q108)

They connect directive state to host classes, attributes and properties without imperative DOM updates. This integrates with Angular rendering and improves the declarative behavior contract.

[↑ Back to question index](#question-index)

### Q109

**What is a host event listener?**

**Level:** Intermediate · [Topic chapter](questions/05-directives-pipes.md#q109)

A host listener reacts to a relevant event on the directive/component host and may support documented global event targets. Keep handlers short and ensure cleanup for any independent browser listener.

[↑ Back to question index](#question-index)

### Q110

**What are host directives?**

**Level:** Advanced · [Topic chapter](questions/05-directives-pipes.md#q110)

Directive composition attaches reusable directive behavior to a component or another directive. Explicitly expose only the composed inputs and outputs you want as part of the host API.

[↑ Back to question index](#question-index)

### Q111

**Why avoid directly reading nativeElement for ordinary styling?**

**Level:** Intermediate · [Topic chapter](questions/05-directives-pipes.md#q111)

It couples a component to browser implementation and can bypass rendering abstractions. Prefer bindings or public rendering integration; direct DOM access may be justified for APIs such as focus but must account for SSR.

[↑ Back to question index](#question-index)

### Q112

**What does Renderer2 offer?**

**Level:** Intermediate · [Topic chapter](questions/05-directives-pipes.md#q112)

It exposes rendering operations such as setting properties and listeners. It is not automatic sanitization and does not make all DOM manipulation safe for SSR or hydration; use declarative templates when possible.

[↑ Back to question index](#question-index)

### Q113

**What is a pipe?**

**Level:** Beginner · [Topic chapter](questions/05-directives-pipes.md#q113)

It converts a value for display in the template, for example numbers and dates. It should not secretly change application state or hide expensive side effects.

[↑ Back to question index](#question-index)

### Q114

**How does a pure pipe decide when to rerun?**

**Level:** Intermediate · [Topic chapter](questions/05-directives-pipes.md#q114)

Angular calls a pure pipe when relevant primitive inputs change or object reference inputs change. Mutating an array in place may leave its output unchanged until a new reference is supplied.

[↑ Back to question index](#question-index)

### Q115

**What is an impure pipe and its performance tradeoff?**

**Level:** Intermediate · [Topic chapter](questions/05-directives-pipes.md#q115)

It is eligible for checks even when input references remain unchanged. This can be useful for selected dynamic work, but it may run frequently and should avoid heavy computation or side effects.

[↑ Back to question index](#question-index)

### Q116

**What does DatePipe support beyond basic date formatting?**

**Level:** Beginner · [Topic chapter](questions/05-directives-pipes.md#q116)

It accepts a format, timezone and locale options. It changes display representation, not underlying domain state; use explicit timezone policies for cross-region dates.

[↑ Back to question index](#question-index)

### Q117

**How can CurrencyPipe represent Indian rupees?**

**Level:** Beginner · [Topic chapter](questions/05-directives-pipes.md#q117)

Pass the currency code INR and configure the appropriate locale for display conventions. Currency formatting is presentation; use integer minor units or a decimal strategy for financial calculation.

[↑ Back to question index](#question-index)

### Q118

**What does the async pipe manage?**

**Level:** Intermediate · [Topic chapter](questions/05-directives-pipes.md#q118)

It subscribes to an asynchronous value source, updates the view on emitted/resolved values, and releases an observable subscription as appropriate when replaced or destroyed. It does not automatically share independent subscriptions.

[↑ Back to question index](#question-index)

### Q119

**How can chained pipes improve readability?**

**Level:** Intermediate · [Topic chapter](questions/05-directives-pipes.md#q119)

Apply small composable transformations when their intermediate types make sense. Avoid complicated chains that hide business logic or duplicate expensive work; derive a view model instead.

[↑ Back to question index](#question-index)

### Q120

**Why should sort/filter pipes not mutate caller-owned inputs?**

**Level:** Intermediate · [Topic chapter](questions/05-directives-pipes.md#q120)

Mutations make rendering behavior depend on evaluation order and can corrupt shared state. Return a new result or use an immutable algorithm, especially under OnPush and signal-based updates.

[↑ Back to question index](#question-index)

### Q121

**What is the risk of using a pipe to fetch remote data?**

**Level:** Advanced · [Topic chapter](questions/05-directives-pipes.md#q121)

Pure pipe execution is intended as a transformation and impure pipes may run often; fetching creates uncontrolled side effects and subscriptions. Own requests explicitly in a service/stream and render results.

[↑ Back to question index](#question-index)

### Q122

**A custom directive appears inert. What should you check?**

**Level:** Scenario · [Topic chapter](questions/05-directives-pipes.md#q122)

Confirm selector matching, template imports and whether input values actually change. Inspect host attributes/classes and test the directive in an isolated host instead of assuming its constructor is never invoked.

[↑ Back to question index](#question-index)

### Q123

**A custom date pipe formats a timestamp differently after deployment. What should you inspect?**

**Level:** Scenario · [Topic chapter](questions/05-directives-pipes.md#q123)

Verify input timezone interpretation, locale registration and formatting settings on client/server. An ISO timestamp with explicit offset avoids ambiguous local-time parsing.

[↑ Back to question index](#question-index)

### Q124

**A drag-and-drop directive leaks listeners. How should it own cleanup?**

**Level:** Scenario · [Topic chapter](questions/05-directives-pipes.md#q124)

Use a supported directive/CDK API and register termination for pointer interactions. Release global listeners on drag end and destruction and test cancel plus navigation paths.

[↑ Back to question index](#question-index)

### Q125

**When does a custom directive outperform a shared component for reuse?**

**Level:** Advanced · [Topic chapter](questions/05-directives-pipes.md#q125)

Use a directive when enhancing behavior of an existing semantic element without imposing layout. Use a component when you need a stable rendered structure and explicit content slots; keep accessibility invariants either way.

[↑ Back to question index](#question-index)

## Answers · 06. Signals and reactive graph

### Q126

**What is an Angular signal?**

**Level:** Beginner · [Topic chapter](questions/06-signals.md#q126)

It is a reactive container with a read function that can track consumers. When its value is changed through supported APIs affected consumers can be notified, allowing Angular to schedule targeted rendering work.

[↑ Back to question index](#question-index)

### Q127

**How do you create and read a writable signal?**

**Level:** Beginner · [Topic chapter](questions/06-signals.md#q127)

Use signal(initialValue), read via count(), replace with count.set(newValue), or derive a replacement with count.update(old => old + 1). Calling the signal is a read, not an assignment.

[↑ Back to question index](#question-index)

### Q128

**What is a computed signal?**

**Level:** Beginner · [Topic chapter](questions/06-signals.md#q128)

It derives a value from tracked dependencies; Angular evaluates and caches it lazily and invalidates it when dependencies change. It is read-only, so do not set it directly.

[↑ Back to question index](#question-index)

### Q129

**What is dynamic dependency tracking?**

**Level:** Intermediate · [Topic chapter](questions/06-signals.md#q129)

A computed or effect tracks only signals read during the most recent execution. If a condition prevents reading a signal, changes to that signal need not invalidate the derived result until the branch is active.

[↑ Back to question index](#question-index)

### Q130

**Why is a computed preferable to effect for derived state?**

**Level:** Intermediate · [Topic chapter](questions/06-signals.md#q130)

A computed declaratively represents the relationship and is cached until tracked dependencies change. Copying values via effect creates another source of truth and can introduce timing bugs or cycles.

[↑ Back to question index](#question-index)

### Q131

**What is the normal default equality comparison for signal values?**

**Level:** Intermediate · [Topic chapter](questions/06-signals.md#q131)

Signals use referential equality through Object.is by default. Producing a new object or list when contents change is the common safe update pattern.

[↑ Back to question index](#question-index)

### Q132

**When might a custom signal equality function be useful?**

**Level:** Intermediate · [Topic chapter](questions/06-signals.md#q132)

A value-equivalence comparison can suppress updates when separately created values are meaningfully equal. It adds comparison cost, can hide changes if incorrect, and should be used only when measurable benefit justifies it.

[↑ Back to question index](#question-index)

### Q133

**What is the purpose of a read-only signal?**

**Level:** Intermediate · [Topic chapter](questions/06-signals.md#q133)

It exposes reactive reads without exposing set/update methods to consumers, helping enforce ownership. This does not deep-freeze the contained object; use immutable value contracts when mutations matter.

[↑ Back to question index](#question-index)

### Q134

**What does an effect track?**

**Level:** Intermediate · [Topic chapter](questions/06-signals.md#q134)

It tracks signal reads performed in its synchronous reactive execution and reruns when relevant values change. Effects are suitable for imperative integration such as analytics or browser APIs, not replacing ordinary derived values.

[↑ Back to question index](#question-index)

### Q135

**How do component effects differ from root effects?**

**Level:** Advanced · [Topic chapter](questions/06-signals.md#q135)

In Angular 22 both run within change detection: root effects execute before component checks begin; view effects run before the owning view is checked. Older Angular documentation described root effects as independent microtasks. An effect is not a guarantee that the DOM has already been updated; use render callbacks when necessary.

[↑ Back to question index](#question-index)

### Q136

**What is effect cleanup used for?**

**Level:** Intermediate · [Topic chapter](questions/06-signals.md#q136)

Register the cleanup callback to cancel work before a rerun or destruction. An effect handling a timer or listener should remove the prior resource rather than accumulating a new one each run.

[↑ Back to question index](#question-index)

### Q137

**What does untracked() do?**

**Level:** Intermediate · [Topic chapter](questions/06-signals.md#q137)

It runs a read without making the active reactive computation depend on that read. Use it for incidental information such as diagnostic context, not to conceal true dependencies of a derived value.

[↑ Back to question index](#question-index)

### Q138

**How can a signal dependency cycle arise?**

**Level:** Advanced · [Topic chapter](questions/06-signals.md#q138)

A computation or effects may read and write related signals in a way that repeatedly invalidates each other. Remove unnecessary duplicated derived state and design clear directional ownership to eliminate feedback cycles.

[↑ Back to question index](#question-index)

### Q139

**What does linkedSignal provide?**

**Level:** Intermediate · [Topic chapter](questions/06-signals.md#q139)

It combines a writable state value with a reactive source-dependent reset or derivation. For example a selected ID can remain user-editable while adjusting when the available items change.

[↑ Back to question index](#question-index)

### Q140

**When should linkedSignal rather than computed be selected?**

**Level:** Intermediate · [Topic chapter](questions/06-signals.md#q140)

Choose linkedSignal when the derived default must remain editable locally, possibly resetting in response to dependencies. Choose computed for a value that is fully determined by current state with no independent override.

[↑ Back to question index](#question-index)

### Q141

**How is a signal read inside an OnPush component template handled?**

**Level:** Intermediate · [Topic chapter](questions/06-signals.md#q141)

Angular tracks that dependency and can mark the view for update when it changes. This is distinct from mutating an ordinary class field without a notification.

[↑ Back to question index](#question-index)

### Q142

**Is an object kept in a signal deeply reactive?**

**Level:** Intermediate · [Topic chapter](questions/06-signals.md#q142)

Not automatically. Reading its nested properties does not install a separate proxy for every field; mutating the object in place without notifying the signal can leave observers stale.

[↑ Back to question index](#question-index)

### Q143

**How should a signal resource encapsulate asynchronous data?**

**Level:** Advanced · [Topic chapter](questions/06-signals.md#q143)

Use the current documented resource API to express reactive request inputs, loading/error/value and cancellation. It is stable starting in Angular 22. Respect cancellation semantics; do not claim it substitutes for every RxJS workflow.

[↑ Back to question index](#question-index)

### Q144

**What is the benefit of cancellation for a resource loader?**

**Level:** Advanced · [Topic chapter](questions/06-signals.md#q144)

When request parameters change, prior work may become irrelevant. Honor the supplied abort signal where supported so stale requests do not consume resources or overwrite the current logical state.

[↑ Back to question index](#question-index)

### Q145

**How does toSignal connect RxJS to Angular signals?**

**Level:** Intermediate · [Topic chapter](questions/06-signals.md#q145)

It subscribes to an observable and exposes the latest value via a signal, optionally supplying an initial value or requiring synchronous emission. It typically needs an injection context for teardown; avoid repeatedly converting the same stream.

[↑ Back to question index](#question-index)

### Q146

**How does toObservable publish signal changes?**

**Level:** Intermediate · [Topic chapter](questions/06-signals.md#q146)

It exposes the signal through an observable using an effect. Subsequent emitted values follow stabilization timing, so it may not emit every transient write made synchronously in the same turn.

[↑ Back to question index](#question-index)

### Q147

**A quantity computed from a cart does not update after push(). Why?**

**Level:** Scenario · [Topic chapter](questions/06-signals.md#q147)

The cart signal still holds the original array reference and push did not use its update API. Replace it with a new array through update, for example items.update(xs => [...xs, item]).

[↑ Back to question index](#question-index)

### Q148

**An effect subscribes to HTTP on every signal change and prior responses arrive late. What is a safer design?**

**Level:** Scenario · [Topic chapter](questions/06-signals.md#q148)

Cancel old work using cleanup or model the query with an observable and switchMap/resource. Keep loading/error tied to the current request generation; test out-of-order completions.

[↑ Back to question index](#question-index)

### Q149

**How can one test a computed without mounting a view?**

**Level:** Advanced · [Topic chapter](questions/06-signals.md#q149)

Create source signals and the computed within a plain test, read the initial value, change one dependency and assert the result. Effect scheduling and component rendering need different test boundaries.

[↑ Back to question index](#question-index)

### Q150

**An engineer wants one global signal for all screens. What would you advise?**

**Level:** Scenario · [Topic chapter](questions/06-signals.md#q150)

Start with feature-scoped state and expose small read/write contracts; share only true cross-feature state. One giant state signal risks broad invalidation, tight coupling and difficult ownership.

[↑ Back to question index](#question-index)

## Answers · 07. Change detection, zoneless and scheduling

### Q151

**What is change detection in Angular?**

**Level:** Beginner · [Topic chapter](questions/07-change-detection.md#q151)

It synchronizes view expressions and DOM with component/application state. Angular evaluates bindings as needed and updates outputs when values differ; the rendering process is not a wholesale recreation of every DOM element.

[↑ Back to question index](#question-index)

### Q152

**How do Default and OnPush strategies differ?**

**Level:** Beginner · [Topic chapter](questions/07-change-detection.md#q152)

Eager checking (formerly Default) follows eligible traversals broadly, whereas OnPush can skip a subtree until a relevant notification makes it eligible. OnPush is the default starting in Angular 22; Default is a deprecated alias for Eager. Both use the template rendering mechanisms.

[↑ Back to question index](#question-index)

### Q153

**What events can cause OnPush views to be checked?**

**Level:** Intermediate · [Topic chapter](questions/07-change-detection.md#q153)

Changed bound input references/values, events handled in appropriate views, signals read by templates, async-pipe emissions and explicit marking are common triggers. It is not limited to input changes.

[↑ Back to question index](#question-index)

### Q154

**How can an event inside an OnPush child affect ancestors?**

**Level:** Intermediate · [Topic chapter](questions/07-change-detection.md#q154)

Angular must consider the event's view and ancestor path during checking, including OnPush ancestors when relevant. Unrelated OnPush subtrees can still be skipped.

[↑ Back to question index](#question-index)

### Q155

**What is ChangeDetectorRef.markForCheck used for?**

**Level:** Intermediate · [Topic chapter](questions/07-change-detection.md#q155)

It marks a view as needing a future scheduled check. It does not immediately execute a local synchronous check; use it when integrating a source that Angular would otherwise not recognize.

[↑ Back to question index](#question-index)

### Q156

**What is ChangeDetectorRef.detectChanges used for?**

**Level:** Intermediate · [Topic chapter](questions/07-change-detection.md#q156)

It checks a specific view and its descendants synchronously. Avoid calling it throughout ordinary components; prefer normal notifications and reserve manual checks for tightly controlled integrations.

[↑ Back to question index](#question-index)

### Q157

**Why detach a change detector?**

**Level:** Intermediate · [Topic chapter](questions/07-change-detection.md#q157)

Detachment excludes a view from ordinary checks so specialized high-volume rendering can be driven manually. Reattach or explicitly check it when desired, and test lifecycle and accessibility freshness.

[↑ Back to question index](#question-index)

### Q158

**What does zoneless change detection mean?**

**Level:** Intermediate · [Topic chapter](questions/07-change-detection.md#q158)

Zoneless Angular schedules rendering from recognized notifications, including tracked template signals, input updates, bound listeners and markForCheck, instead of relying on ZoneJS to patch asynchronous APIs. It became stable in v20.2 and is the default since v21; v20 apps must enable it explicitly.

[↑ Back to question index](#question-index)

### Q159

**How should legacy zone-dependent code migrate?**

**Level:** Intermediate · [Topic chapter](questions/07-change-detection.md#q159)

Identify side effects that merely assume an async callback causes a check, then use signals, AsyncPipe or explicit notification. Run interaction and SSR tests before removing zone-related dependencies.

[↑ Back to question index](#question-index)

### Q160

**What is NgZone.runOutsideAngular commonly used for in a zone-based app?**

**Level:** Intermediate · [Topic chapter](questions/07-change-detection.md#q160)

It prevents a high-frequency third-party activity from triggering Angular work for every raw event. Reenter or explicitly notify Angular for meaningful state changes; this optimization has a different role in zoneless apps.

[↑ Back to question index](#question-index)

### Q161

**Why can changing an ordinary field in a native callback be invisible?**

**Level:** Intermediate · [Topic chapter](questions/07-change-detection.md#q161)

In zoneless apps an arbitrary async callback may not notify Angular. Updating a template-read signal or marking the view can schedule work. Programmatic reactive-form changes (such as setValue or FormArray.push) also do not themselves schedule rendering; bridge relevant form events into signals or mark the view when needed.

[↑ Back to question index](#question-index)

### Q162

**How can Angular coalesce redundant rendering work?**

**Level:** Advanced · [Topic chapter](questions/07-change-detection.md#q162)

Its scheduling model may combine multiple notifications into fewer application synchronization passes. Do not rely on one pass per assignment; use rendering/stabilization APIs when ordering matters.

[↑ Back to question index](#question-index)

### Q163

**Why does Angular sometimes throw ExpressionChangedAfterItHasBeenCheckedError in development?**

**Level:** Intermediate · [Topic chapter](questions/07-change-detection.md#q163)

During development consistency checks, a value read earlier changes before the cycle finishes. This commonly signals lifecycle timing or unstable derived state; initialize earlier or redesign state flow rather than merely hide the error.

[↑ Back to question index](#question-index)

### Q164

**A chart refreshes visibly only when an unrelated button is clicked. How do you investigate?**

**Level:** Scenario · [Topic chapter](questions/07-change-detection.md#q164)

Find where chart data changes and how Angular is notified. External callbacks should update a tracked signal or notify the view; verify behavior without relying on the unrelated event.

[↑ Back to question index](#question-index)

### Q165

**Why should component input updates usually replace rather than mutate objects?**

**Level:** Intermediate · [Topic chapter](questions/07-change-detection.md#q165)

Reference-aware checks and reactive consumers can recognize replacements. Mutation can hide state transitions or change data owned by another feature, making rendering and tests unpredictable.

[↑ Back to question index](#question-index)

### Q166

**A huge table stutters when a search term changes. What do you measure?**

**Level:** Scenario · [Topic chapter](questions/07-change-detection.md#q166)

Profile script/render time, binding work and number of DOM rows. Track stable keys, derive filtered results only when inputs change, and consider virtualization or server paging before detaching detectors.

[↑ Back to question index](#question-index)

### Q167

**What role does Angular DevTools have for rendering issues?**

**Level:** Intermediate · [Topic chapter](questions/07-change-detection.md#q167)

It helps inspect component trees and profile change-detection activity. Use it with browser performance traces to distinguish Angular binding work, JavaScript loops, layout and network bottlenecks.

[↑ Back to question index](#question-index)

### Q168

**How does change detection differ from browser painting?**

**Level:** Advanced · [Topic chapter](questions/07-change-detection.md#q168)

Angular updates application-related DOM, after which the browser may perform style calculation, layout and paint. A fast Angular pass can still lead to expensive layout; measure both.

[↑ Back to question index](#question-index)

### Q169

**How do DOM reads and writes affect performance?**

**Level:** Intermediate · [Topic chapter](questions/07-change-detection.md#q169)

Alternating geometry reads with style writes may force repeated synchronous layout. Batch reads and writes or use Angular's documented render callback phases where appropriate.

[↑ Back to question index](#question-index)

### Q170

**What is the purpose of event delegation in browser rendering?**

**Level:** Intermediate · [Topic chapter](questions/07-change-detection.md#q170)

A parent listener can sometimes process events from many child targets, reducing listener setup. Angular template handlers remain appropriate for ordinary lists; only optimize listener count after measurement and preserve keyboard semantics.

[↑ Back to question index](#question-index)

### Q171

**Why is manual ApplicationRef.tick risky as routine application logic?**

**Level:** Advanced · [Topic chapter](questions/07-change-detection.md#q171)

It synchronizes application views globally, expanding the performance impact of local state changes and obscuring normal lifecycle contracts. Prefer a targeted scheduling mechanism and use global ticks only for justified integrations.

[↑ Back to question index](#question-index)

### Q172

**A third-party widget imports ZoneJS assumptions but the app is zoneless. What is your test plan?**

**Level:** Scenario · [Topic chapter](questions/07-change-detection.md#q172)

Run widget mounting, interactions and asynchronous callback cases in zoneless mode. Bridge state updates through signals/public notifications and ensure teardown. If unsupported, isolate or replace the widget rather than blindly patching global behavior.

[↑ Back to question index](#question-index)

### Q173

**Why should tests not always call fixture.detectChanges after every assignment?**

**Level:** Advanced · [Topic chapter](questions/07-change-detection.md#q173)

That can conceal missing real-life notification paths. Tests simulating production interactions should await normal stabilization when relevant; explicit checks are useful for controlled unit scenarios, not proof of real scheduling.

[↑ Back to question index](#question-index)

### Q174

**A component with OnPush has an observable updated in a service but stale DOM. How would you fix it?**

**Level:** Scenario · [Topic chapter](questions/07-change-detection.md#q174)

Bind its stream through AsyncPipe or convert to a lifecycle-managed signal, or explicitly mark when receiving manual subscriptions. Avoid passing a mutated object with the same input reference as the only notification.

[↑ Back to question index](#question-index)

### Q175

**What criteria justify optimizing an individual view's change detection?**

**Level:** Advanced · [Topic chapter](questions/07-change-detection.md#q175)

Demonstrate repeated work or frame drops in a representative trace, identify measurable cause and compare before/after under equivalent load. Document state-consistency tradeoffs and regressions instead of treating OnPush as a guarantee of speed.

[↑ Back to question index](#question-index)

## Answers · 08. Dependency injection and providers

### Q176

**What is dependency injection?**

**Level:** Beginner · [Topic chapter](questions/08-dependency-injection.md#q176)

An injector creates or locates services using declared tokens and provider rules. Classes consume dependencies rather than constructing every collaborator directly, enabling substitution and explicit lifetime management.

[↑ Back to question index](#question-index)

### Q177

**What does providedIn root mean on an injectable service?**

**Level:** Beginner · [Topic chapter](questions/08-dependency-injection.md#q177)

It makes a provider available in the application root environment injector, normally yielding a shared instance per relevant app root. Tree shaking can remove unused injectable definitions.

[↑ Back to question index](#question-index)

### Q178

**What does inject() return?**

**Level:** Beginner · [Topic chapter](questions/08-dependency-injection.md#q178)

It resolves a token from the active injection context under optional modifier settings. It is a public alternative to constructor injection; calling it in an arbitrary later callback without an injection context fails.

[↑ Back to question index](#question-index)

### Q179

**Which places provide a valid injection context?**

**Level:** Intermediate · [Topic chapter](questions/08-dependency-injection.md#q179)

Constructors and class field initializers of Angular-created types, provider factories, and callbacks explicitly run in an injection context are typical examples. A method invoked asynchronously later does not inherit the old context automatically.

[↑ Back to question index](#question-index)

### Q180

**What is InjectionToken used for?**

**Level:** Intermediate · [Topic chapter](questions/08-dependency-injection.md#q180)

It identifies a runtime dependency whose shape may be an erased TypeScript interface, primitive or function. Its generic type helps consumers, while identity is determined by the token object.

[↑ Back to question index](#question-index)

### Q181

**What is useValue in a provider?**

**Level:** Intermediate · [Topic chapter](questions/08-dependency-injection.md#q181)

It supplies an existing value for a token, often immutable configuration or a test double. It does not call a constructor/factory; treat shared object mutation as a deliberate policy.

[↑ Back to question index](#question-index)

### Q182

**What is useClass in a provider?**

**Level:** Intermediate · [Topic chapter](questions/08-dependency-injection.md#q182)

It resolves a token using the specified class implementation. The target class can have dependencies resolved by DI; substitution helps swap implementations without modifying consumers.

[↑ Back to question index](#question-index)

### Q183

**What is useExisting in a provider?**

**Level:** Intermediate · [Topic chapter](questions/08-dependency-injection.md#q183)

It aliases one token to an already provided token, preserving that provider's identity. Unlike using the same class twice with useClass, aliasing avoids accidentally constructing separate instances.

[↑ Back to question index](#question-index)

### Q184

**What is useFactory in a provider?**

**Level:** Intermediate · [Topic chapter](questions/08-dependency-injection.md#q184)

It computes a value through a factory, optionally using DI inside the factory context. It can select configuration-specific implementations; factories should have explicit, predictable resource ownership.

[↑ Back to question index](#question-index)

### Q185

**What does multi: true configure?**

**Level:** Intermediate · [Topic chapter](questions/08-dependency-injection.md#q185)

It aggregates multiple contributions for a token into an array, enabling plugin-like extension lists. Every provider for that token must follow compatible multi-provider semantics.

[↑ Back to question index](#question-index)

### Q186

**What is an environment injector?**

**Level:** Intermediate · [Topic chapter](questions/08-dependency-injection.md#q186)

It supplies providers scoped to an app or other environment such as routes, outside the element tree. Modern standalone application configuration defines root environment providers.

[↑ Back to question index](#question-index)

### Q187

**What is an element injector?**

**Level:** Intermediate · [Topic chapter](questions/08-dependency-injection.md#q187)

It resolves providers associated with components/directives in the view hierarchy. A component-level provider can create per-instance state that descendants resolve through that injector hierarchy.

[↑ Back to question index](#question-index)

### Q188

**When would a route provider be preferable to a root provider?**

**Level:** Intermediate · [Topic chapter](questions/08-dependency-injection.md#q188)

When a feature needs isolated configuration or state shared among its route subtree, route scope avoids a global service. Confirm lifecycle with routing behavior rather than assuming navigation always destroys every provider.

[↑ Back to question index](#question-index)

### Q189

**How do providers and viewProviders differ?**

**Level:** Intermediate · [Topic chapter](questions/08-dependency-injection.md#q189)

Both configure component-related DI, but viewProviders are intended for view children and are not available to projected content through the same visibility rule. Choose deliberately based on the component contract.

[↑ Back to question index](#question-index)

### Q190

**How does optional injection behave?**

**Level:** Intermediate · [Topic chapter](questions/08-dependency-injection.md#q190)

With the optional setting, missing tokens resolve to null instead of throwing a missing-provider error. The consumer must handle the absent dependency explicitly.

[↑ Back to question index](#question-index)

### Q191

**What does self injection restrict?**

**Level:** Intermediate · [Topic chapter](questions/08-dependency-injection.md#q191)

It restricts lookup to the current injector. Use it when a dependency must be explicitly supplied at that boundary rather than accidentally inherited from a parent.

[↑ Back to question index](#question-index)

### Q192

**What does skipSelf do?**

**Level:** Intermediate · [Topic chapter](questions/08-dependency-injection.md#q192)

It starts resolution at the parent rather than the current injector. It is useful for hierarchical extension patterns and avoiding an immediate local override.

[↑ Back to question index](#question-index)

### Q193

**What does host injection constrain?**

**Level:** Advanced · [Topic chapter](questions/08-dependency-injection.md#q193)

It places a host-boundary restriction on the search within the relevant element injector context. Its details depend on view boundaries; avoid treating it as a general app-wide provider lookup modifier.

[↑ Back to question index](#question-index)

### Q194

**What is runInInjectionContext useful for?**

**Level:** Advanced · [Topic chapter](questions/08-dependency-injection.md#q194)

It establishes a specified injector context while a synchronous function executes. The context does not persist across arbitrary await continuations; resolve dependencies before the asynchronous boundary.

[↑ Back to question index](#question-index)

### Q195

**What is DestroyRef in dependency injection?**

**Level:** Intermediate · [Topic chapter](questions/08-dependency-injection.md#q195)

It allows registering teardown callbacks attached to the scope where it is injected. Use it when an API must clean up listeners or subscriptions without requiring inheritance or a lifecycle method.

[↑ Back to question index](#question-index)

### Q196

**How do environment initializers differ from lazy service construction?**

**Level:** Intermediate · [Topic chapter](questions/08-dependency-injection.md#q196)

Initializers run at defined initialization stages, whereas normal services may only be created when first requested. Choose the documented application initialization APIs when startup must await necessary configuration.

[↑ Back to question index](#question-index)

### Q197

**Why might two components receive different instances of a service?**

**Level:** Scenario · [Topic chapter](questions/08-dependency-injection.md#q197)

One or both may declare local providers that shadow the root provider. Inspect where the token is registered, route injector scope, and whether distinct class providers accidentally instantiate separate objects.

[↑ Back to question index](#question-index)

### Q198

**A provider tries to inject a service inside setTimeout. Why does it fail?**

**Level:** Scenario · [Topic chapter](questions/08-dependency-injection.md#q198)

The callback runs after the original injection context has ended. Resolve the service during initialization and capture it; otherwise explicitly establish a supported context when warranted.

[↑ Back to question index](#question-index)

### Q199

**How can circular dependencies between services be removed?**

**Level:** Advanced · [Topic chapter](questions/08-dependency-injection.md#q199)

Extract shared logic into a lower-level service or dependency token, move orchestration to a coordinator and avoid bidirectional constructor calls. Lazy lookup may postpone creation but does not solve the design cycle.

[↑ Back to question index](#question-index)

### Q200

**How can a test replace an API service without changing the component?**

**Level:** Scenario · [Topic chapter](questions/08-dependency-injection.md#q200)

Provide a test double under the same public token in TestBed or use an override API before creation. Keep the contract compatible and test behavior rather than reaching through unrelated private instances.

[↑ Back to question index](#question-index)

## Answers · 09. RxJS fundamentals and operators

### Q201

**What is an Observable?**

**Level:** Beginner · [Topic chapter](questions/09-rxjs-basics.md#q201)

It models a source of values and terminal notifications over time. Subscription starts observation and may start work depending on the producer; teardown can release resources when unsubscribed.

[↑ Back to question index](#question-index)

### Q202

**How is an Observable different from a Promise?**

**Level:** Beginner · [Topic chapter](questions/09-rxjs-basics.md#q202)

A promise settles once and normally represents already-started asynchronous work. An observable can emit multiple values, may defer work until subscription, and offers explicit teardown.

[↑ Back to question index](#question-index)

### Q203

**What is a cold observable?**

**Level:** Beginner · [Topic chapter](questions/09-rxjs-basics.md#q203)

Each subscription commonly creates its own execution, so subscribing twice may duplicate work. HttpClient requests are cold by default; deliberately share when one execution should serve multiple consumers.

[↑ Back to question index](#question-index)

### Q204

**What is a hot observable?**

**Level:** Beginner · [Topic chapter](questions/09-rxjs-basics.md#q204)

The producer's lifetime is not tied to each individual subscriber, for example a shared event subject. Late subscribers may miss earlier values unless the source retains or replays them.

[↑ Back to question index](#question-index)

### Q205

**What is a Subject?**

**Level:** Beginner · [Topic chapter](questions/09-rxjs-basics.md#q205)

A Subject is both observer and observable, allowing explicit next/error/complete and multicasting to subscribed observers. Keep writable subjects private when exposing feature state.

[↑ Back to question index](#question-index)

### Q206

**How does BehaviorSubject differ from Subject?**

**Level:** Intermediate · [Topic chapter](questions/09-rxjs-basics.md#q206)

It stores an initial/current value and immediately emits it to new subscribers while active. The current value is useful for state streams; do not assume every subscriber should be allowed to call next.

[↑ Back to question index](#question-index)

### Q207

**How is ReplaySubject different from BehaviorSubject?**

**Level:** Intermediate · [Topic chapter](questions/09-rxjs-basics.md#q207)

It retains previously emitted values within a configured buffer size and time window and replays them to late subscribers, without requiring an initial value. Configure bounded retention rather than accepting an indefinitely growing buffer.

[↑ Back to question index](#question-index)

### Q208

**When would AsyncSubject be useful?**

**Level:** Intermediate · [Topic chapter](questions/09-rxjs-basics.md#q208)

It emits the most recent value only when the source completes, if a value exists. It models completion-dependent final results differently from continuously updating state.

[↑ Back to question index](#question-index)

### Q209

**What is the role of pipe()?**

**Level:** Intermediate · [Topic chapter](questions/09-rxjs-basics.md#q209)

It composes operators into a new observable without mutating the original source. Each operator transforms or manages notifications and subscription lifecycles.

[↑ Back to question index](#question-index)

### Q210

**How do map and tap differ?**

**Level:** Intermediate · [Topic chapter](questions/09-rxjs-basics.md#q210)

map transforms each value into a new output value; tap performs intended side effects while leaving the stream's values unchanged. Avoid mutation inside tap when consumers expect immutable objects.

[↑ Back to question index](#question-index)

### Q211

**What does filter do?**

**Level:** Intermediate · [Topic chapter](questions/09-rxjs-basics.md#q211)

It passes only values accepted by a predicate. A type-guard predicate can narrow output types, useful before mapping optional values.

[↑ Back to question index](#question-index)

### Q212

**How do take and first differ?**

**Level:** Intermediate · [Topic chapter](questions/09-rxjs-basics.md#q212)

take(n) completes after at most n values; first selects the first matching value and may error if the source completes without one unless a default is supplied.

[↑ Back to question index](#question-index)

### Q213

**What is distinctUntilChanged useful for?**

**Level:** Intermediate · [Topic chapter](questions/09-rxjs-basics.md#q213)

It suppresses adjacent equal emissions, commonly reducing duplicated search queries. It does not remove all historical duplicates; customize comparison carefully for object values.

[↑ Back to question index](#question-index)

### Q214

**How does scan differ from reduce?**

**Level:** Intermediate · [Topic chapter](questions/09-rxjs-basics.md#q214)

scan emits accumulated state as inputs arrive, while reduce emits its final accumulator when the source completes. A long-lived UI stream usually needs scan rather than awaiting completion.

[↑ Back to question index](#question-index)

### Q215

**What is startWith?**

**Level:** Intermediate · [Topic chapter](questions/09-rxjs-basics.md#q215)

It prepends specified initial emissions per subscription, allowing a view to show an initial state or a combineLatest group to emit after all sources provide values.

[↑ Back to question index](#question-index)

### Q216

**What is debounceTime used for?**

**Level:** Intermediate · [Topic chapter](questions/09-rxjs-basics.md#q216)

It waits for a quiet period and emits the latest value in a burst. It suits type-ahead input; use another timing operator if periodic updates are needed during uninterrupted activity.

[↑ Back to question index](#question-index)

### Q217

**How does throttleTime differ from debounceTime?**

**Level:** Intermediate · [Topic chapter](questions/09-rxjs-basics.md#q217)

Throttle limits emissions during windows according to leading/trailing settings; debounce waits for silence. Choose based on interaction requirements, not simply reducing event counts.

[↑ Back to question index](#question-index)

### Q218

**What does auditTime do?**

**Level:** Intermediate · [Topic chapter](questions/09-rxjs-basics.md#q218)

It emits the latest value after a time window starting in response to a value. It can cap rapid UI updates while still letting the latest observed position be delivered.

[↑ Back to question index](#question-index)

### Q219

**Why use finalize?**

**Level:** Intermediate · [Topic chapter](questions/09-rxjs-basics.md#q219)

It invokes cleanup when an observable completes, errors or is unsubscribed. Use it for lifecycle-bound bookkeeping; be careful with independent requests sharing a single loading flag.

[↑ Back to question index](#question-index)

### Q220

**What is the purpose of catchError?**

**Level:** Intermediate · [Topic chapter](questions/09-rxjs-basics.md#q220)

It transforms an error into a replacement observable or rethrows it. Placement determines how much of a larger composed stream ends; inner handling can let future user events continue.

[↑ Back to question index](#question-index)

### Q221

**A search stream stops permanently after one request fails. What might be wrong?**

**Level:** Scenario · [Topic chapter](questions/09-rxjs-basics.md#q221)

catchError may be outside the request-flattening operator, completing the outer stream after the fallback. Handle recoverable errors in each inner request and keep the outer interaction stream alive.

[↑ Back to question index](#question-index)

### Q222

**How does an RxJS Subscription end?**

**Level:** Intermediate · [Topic chapter](questions/09-rxjs-basics.md#q222)

Completion and error terminate it, while explicit unsubscribe invokes teardown without emitting a completion notification to that observer. Manage long-lived streams with lifecycle cleanup.

[↑ Back to question index](#question-index)

### Q223

**What is takeUntilDestroyed for?**

**Level:** Intermediate · [Topic chapter](questions/09-rxjs-basics.md#q223)

Angular's RxJS interop operator completes observation when the relevant DestroyRef is destroyed. Use it for manual component-owned subscriptions and pass a DestroyRef explicitly outside an active injection context.

[↑ Back to question index](#question-index)

### Q224

**Why not convert all observables into promises?**

**Level:** Advanced · [Topic chapter](questions/09-rxjs-basics.md#q224)

Doing so discards multi-emission behavior, synchronous cancellation handles and operator composition. Use firstValueFrom or lastValueFrom only when a one-value or completion-based contract is intentional and bounded.

[↑ Back to question index](#question-index)

### Q225

**A shared BehaviorSubject stays alive after leaving a feature. Is it necessarily a leak?**

**Level:** Scenario · [Topic chapter](questions/09-rxjs-basics.md#q225)

No: lifecycle depends on ownership and retained references. Investigate subscriptions, timers and captured resources; a deliberate root service may live for the app, while local consumers must release themselves.

[↑ Back to question index](#question-index)

## Answers · 10. RxJS concurrency, sharing and debugging

### Q226

**When is switchMap a suitable choice?**

**Level:** Intermediate · [Topic chapter](questions/10-rxjs-advanced.md#q226)

It subscribes to the newest inner observable and unsubscribes the previous one. This matches type-ahead results where old queries are irrelevant; it may be inappropriate for writes that must all finish.

[↑ Back to question index](#question-index)

### Q227

**When is concatMap a suitable choice?**

**Level:** Intermediate · [Topic chapter](questions/10-rxjs-advanced.md#q227)

It processes inner observables sequentially in input order, providing a controlled queue. A long-lived or non-completing inner stream can block subsequent items, so bound work appropriately.

[↑ Back to question index](#question-index)

### Q228

**When is mergeMap a suitable choice?**

**Level:** Intermediate · [Topic chapter](questions/10-rxjs-advanced.md#q228)

It runs multiple inner subscriptions concurrently, with optional concurrency limiting. Results can arrive out of order; use it for independent work rather than order-sensitive writes.

[↑ Back to question index](#question-index)

### Q229

**When is exhaustMap a suitable choice?**

**Level:** Intermediate · [Topic chapter](questions/10-rxjs-advanced.md#q229)

It ignores new source emissions while an active inner observable runs. It can suppress repeated form submits during a request, but ignored actions should be intentional and visible to users.

[↑ Back to question index](#question-index)

### Q230

**How can combineLatest derive a view model?**

**Level:** Intermediate · [Topic chapter](questions/10-rxjs-advanced.md#q230)

It emits tuples when any source changes after each source has emitted at least once. Add meaningful initial values where a source may otherwise never produce a value.

[↑ Back to question index](#question-index)

### Q231

**What is forkJoin designed for?**

**Level:** Intermediate · [Topic chapter](questions/10-rxjs-advanced.md#q231)

It waits for every source to complete and emits one result with each source's latest value, provided each emitted at least once. In RxJS 7 an empty-completing input prevents a combined emission; a non-completing stream prevents the result, and an error normally terminates the combined operation.

[↑ Back to question index](#question-index)

### Q232

**What does zip do in comparison with combineLatest?**

**Level:** Intermediate · [Topic chapter](questions/10-rxjs-advanced.md#q232)

zip matches corresponding emissions by index, potentially buffering faster inputs. combineLatest combines the latest available value per input whenever one changes; select based on domain semantics.

[↑ Back to question index](#question-index)

### Q233

**What is withLatestFrom useful for?**

**Level:** Intermediate · [Topic chapter](questions/10-rxjs-advanced.md#q233)

Only the primary source triggers new combined emissions, using the latest companion values after they have initialized. An example is a submit action paired with current filter state.

[↑ Back to question index](#question-index)

### Q234

**How does merge differ from concat?**

**Level:** Intermediate · [Topic chapter](questions/10-rxjs-advanced.md#q234)

merge subscribes to sources concurrently and interleaves notifications; concat subscribes sequentially after each previous source completes. Both preserve each individual source's emission order.

[↑ Back to question index](#question-index)

### Q235

**What is a multicast observable?**

**Level:** Intermediate · [Topic chapter](questions/10-rxjs-advanced.md#q235)

It shares an underlying execution with multiple consumers. Operators such as share coordinate subscription/reference behavior; a Subject can also distribute explicit emissions.

[↑ Back to question index](#question-index)

### Q236

**What should be considered when using shareReplay?**

**Level:** Advanced · [Topic chapter](questions/10-rxjs-advanced.md#q236)

Specify buffer size and refCount deliberately; sharing can prevent duplicate requests and replay latest values, but retained values or long-lived sources may consume memory. Define invalidation and reset policy for caches.

[↑ Back to question index](#question-index)

### Q237

**Why can refCount matter for shared streams?**

**Level:** Advanced · [Topic chapter](questions/10-rxjs-advanced.md#q237)

It determines whether a shared subscription with no downstream observers keeps running or disconnects according to operator configuration. Choose based on whether work must persist when all views leave.

[↑ Back to question index](#question-index)

### Q238

**How do you use retry responsibly?**

**Level:** Intermediate · [Topic chapter](questions/10-rxjs-advanced.md#q238)

Retry a bounded number of transient failures with suitable delay or backoff, and only repeat unsafe operations if idempotency is guaranteed. Authentication and validation failures generally require a different response.

[↑ Back to question index](#question-index)

### Q239

**What does timeout provide for a stream?**

**Level:** Intermediate · [Topic chapter](questions/10-rxjs-advanced.md#q239)

It reports a timeout or switches to a configured fallback when specified timing limits are missed. Combine it with user-friendly error states and cancel obsolete work; it does not fix the underlying server.

[↑ Back to question index](#question-index)

### Q240

**What is an RxJS scheduler?**

**Level:** Intermediate · [Topic chapter](questions/10-rxjs-advanced.md#q240)

It controls when scheduled actions are executed, allowing timing and execution context to be modeled. It is not a parallel worker by itself; virtual scheduler tests can avoid unreliable real-time sleeps.

[↑ Back to question index](#question-index)

### Q241

**How do subscribeOn and observeOn differ?**

**Level:** Advanced · [Topic chapter](questions/10-rxjs-advanced.md#q241)

subscribeOn schedules the subscription side of observable work, while observeOn schedules downstream notifications. Neither turns CPU-heavy processing into another thread automatically.

[↑ Back to question index](#question-index)

### Q242

**What is a higher-order observable?**

**Level:** Advanced · [Topic chapter](questions/10-rxjs-advanced.md#q242)

It emits observables as its values. Flattening operators define how inner subscriptions overlap, cancel or queue; choose by the intended request/state semantics.

[↑ Back to question index](#question-index)

### Q243

**A profile edit autosave must preserve ordering. Which operator fits and why?**

**Level:** Scenario · [Topic chapter](questions/10-rxjs-advanced.md#q243)

concatMap queues writes in order, but ensure queue growth is bounded and consider dropping intermediate edits only when the server protocol permits it. Add version/revision handling for concurrent edits from other clients.

[↑ Back to question index](#question-index)

### Q244

**A payment button double-submits. Is exhaustMap enough?**

**Level:** Scenario · [Topic chapter](questions/10-rxjs-advanced.md#q244)

It can ignore multiple clicks while one stream is active, but payments require server-side idempotency and a clear pending state. A refresh or network retry can still submit again.

[↑ Back to question index](#question-index)

### Q245

**A dashboard never displays despite several successful emissions. Why might forkJoin be wrong?**

**Level:** Scenario · [Topic chapter](questions/10-rxjs-advanced.md#q245)

One source may be a long-lived subject that never completes. Use combineLatest for continuously updated state or take a bounded emission where final-value semantics truly apply.

[↑ Back to question index](#question-index)

### Q246

**Two components call the same GET method; server logs two requests. What approach solves it?**

**Level:** Scenario · [Topic chapter](questions/10-rxjs-advanced.md#q246)

Place sharing at the service/request-cache boundary and reuse the same observable instance when appropriate. Merely applying shareReplay separately on each new call creates separate executions.

[↑ Back to question index](#question-index)

### Q247

**How can you test cancellation without depending on network timing?**

**Level:** Advanced · [Topic chapter](questions/10-rxjs-advanced.md#q247)

Use RxJS TestScheduler marble tests or controllable fake observables and assert subscription/unsubscription. For HTTP integration, test outstanding requests and cancellation behavior separately.

[↑ Back to question index](#question-index)

### Q248

**Why avoid nested subscribe calls?**

**Level:** Intermediate · [Topic chapter](questions/10-rxjs-advanced.md#q248)

They obscure error propagation, cancellation and ordering and easily leak inner subscriptions. Compose higher-order operators and keep one clear lifecycle boundary unless a deliberate imperative subscription is needed.

[↑ Back to question index](#question-index)

### Q249

**Where should catchError and finalize sit in a composed type-ahead?**

**Level:** Advanced · [Topic chapter](questions/10-rxjs-advanced.md#q249)

Handle each request's recoverable error inside the switched inner observable so new inputs continue. Attach cleanup at the scope whose lifecycle it represents; avoid turning every old cancellation into a visible error.

[↑ Back to question index](#question-index)

### Q250

**A shared cache returns yesterday's user profile after logout. How would you fix it?**

**Level:** Scenario · [Topic chapter](questions/10-rxjs-advanced.md#q250)

Partition or invalidate caches by verified user/session identity and avoid retaining authenticated data after logout. Ensure subscribers receive fresh state and network responses from older sessions cannot overwrite current state.

[↑ Back to question index](#question-index)

## Answers · 11. Reactive and template-driven forms

### Q251

**What is a reactive form?**

**Level:** Beginner · [Topic chapter](questions/11-forms.md#q251)

It models inputs and validation as explicit control objects in component/service code. The model provides state and change streams independently of template structure, supporting predictable testing.

[↑ Back to question index](#question-index)

### Q252

**What is a template-driven form?**

**Level:** Beginner · [Topic chapter](questions/11-forms.md#q252)

It builds form control behavior through template directives and two-way binding. It suits simple forms where little custom orchestration is needed; import FormsModule in the consuming scope.

[↑ Back to question index](#question-index)

### Q253

**What is FormControl?**

**Level:** Beginner · [Topic chapter](questions/11-forms.md#q253)

It represents an individual input value and related validation/status state. It provides changes, reset and update operations without requiring an actual DOM element in a unit test.

[↑ Back to question index](#question-index)

### Q254

**What is FormGroup?**

**Level:** Beginner · [Topic chapter](questions/11-forms.md#q254)

It aggregates named child controls into an object-shaped form and calculates their overall status. Group validators can express rules involving multiple fields.

[↑ Back to question index](#question-index)

### Q255

**What is FormArray?**

**Level:** Beginner · [Topic chapter](questions/11-forms.md#q255)

It represents an ordered dynamic collection of controls or groups, such as editable line items. Insert/remove through its supported methods rather than mutating the internal controls array.

[↑ Back to question index](#question-index)

### Q256

**What is FormRecord useful for?**

**Level:** Intermediate · [Topic chapter](questions/11-forms.md#q256)

It supports dynamically named controls of a consistent control type. It is appropriate when keys are unknown at compile time and fields share a type; FormGroup fits a fixed typed structure.

[↑ Back to question index](#question-index)

### Q257

**What is FormBuilder?**

**Level:** Intermediate · [Topic chapter](questions/11-forms.md#q257)

It provides shorthand methods for creating control structures. NonNullableFormBuilder is useful for intentional non-null control values, though disabled group fields can still be omitted from group values.

[↑ Back to question index](#question-index)

### Q258

**How does typed reactive form inference handle null?**

**Level:** Intermediate · [Topic chapter](questions/11-forms.md#q258)

A normal control may reset to null, so its inferred type often includes null. Configure nonNullable when reset should restore the initial value and make that behavior explicit.

[↑ Back to question index](#question-index)

### Q259

**How do setValue and patchValue differ?**

**Level:** Intermediate · [Topic chapter](questions/11-forms.md#q259)

setValue expects an exact compatible structure; patchValue accepts partial compatible updates for groups/arrays. Use exact updates when loading complete documents and partial updates deliberately for independent fields.

[↑ Back to question index](#question-index)

### Q260

**How do pristine and dirty describe input state?**

**Level:** Intermediate · [Topic chapter](questions/11-forms.md#q260)

Pristine indicates the control has not been changed through the UI by normal interaction; dirty indicates a change. Programmatic value changes do not automatically imply the user edited a field.

[↑ Back to question index](#question-index)

### Q261

**What does touched mean?**

**Level:** Intermediate · [Topic chapter](questions/11-forms.md#q261)

It commonly tracks whether the input has experienced blur/focus-leaving interaction. It is useful for showing errors after the user has visited a field; programmatic methods can mark it explicitly.

[↑ Back to question index](#question-index)

### Q262

**What is the difference between invalid and pending?**

**Level:** Intermediate · [Topic chapter](questions/11-forms.md#q262)

Invalid means validation produced errors, while pending indicates asynchronous validation is unresolved. Do not submit merely because invalid is false if a pending state also needs blocking.

[↑ Back to question index](#question-index)

### Q263

**How can updateOn affect validation?**

**Level:** Intermediate · [Topic chapter](questions/11-forms.md#q263)

The control can update according to change, blur or submit behavior. Choose based on UX and request cost, particularly for server-side validation; confirm when displayed errors become visible.

[↑ Back to question index](#question-index)

### Q264

**How does valueChanges differ from statusChanges?**

**Level:** Intermediate · [Topic chapter](questions/11-forms.md#q264)

valueChanges publishes control values after user or programmatic updates; enabling/disabling may also emit unless emitEvent is false. statusChanges reports status recalculation, not necessarily distinct statuses. Subscribe to the parent when reading aggregate values; manage the subscription lifetime.

[↑ Back to question index](#question-index)

### Q265

**What is getRawValue useful for?**

**Level:** Intermediate · [Topic chapter](questions/11-forms.md#q265)

It returns values including disabled child controls for relevant aggregate controls. Ordinary enabled-group value aggregation omits disabled children; do not implicitly treat omitted properties as null.

[↑ Back to question index](#question-index)

### Q266

**What happens when a control is disabled?**

**Level:** Intermediate · [Topic chapter](questions/11-forms.md#q266)

It is excluded from enabled parent value and validation calculations, and reports a disabled status. A disabled UI control is not an authorization mechanism; the server must independently validate.

[↑ Back to question index](#question-index)

### Q267

**Why should form submissions use ngSubmit?**

**Level:** Intermediate · [Topic chapter](questions/11-forms.md#q267)

It observes the form submission interaction, including appropriate keyboard behavior, and integrates with Angular form handling. Avoid binding only a button click when Enter key submission should work too.

[↑ Back to question index](#question-index)

### Q268

**How is a synchronous validator shaped?**

**Level:** Intermediate · [Topic chapter](questions/11-forms.md#q268)

It examines a control and returns null for success or a ValidationErrors object with named keys describing problems. Keep it pure and avoid altering unrelated control values.

[↑ Back to question index](#question-index)

### Q269

**What is an async validator?**

**Level:** Intermediate · [Topic chapter](questions/11-forms.md#q269)

It performs asynchronous validation and returns a suitable observable or promise of errors/null. Ensure it eventually resolves/completes appropriately and handles request errors intentionally.

[↑ Back to question index](#question-index)

### Q270

**How do built-in required and requiredTrue validators differ?**

**Level:** Intermediate · [Topic chapter](questions/11-forms.md#q270)

required checks that a value is present according to its semantics. requiredTrue specifically expects a boolean true, useful for a required agreement checkbox.

[↑ Back to question index](#question-index)

### Q271

**How do you compose field-level validators?**

**Level:** Intermediate · [Topic chapter](questions/11-forms.md#q271)

Supply an array of validators or a composition function; errors are collected by key. Keep keys distinct where needed to present specific messages rather than relying on error order.

[↑ Back to question index](#question-index)

### Q272

**A reset button clears fields to null instead of initial values. How do you address it?**

**Level:** Scenario · [Topic chapter](questions/11-forms.md#q272)

Configure nonNullable controls when appropriate or pass explicit reset values. Reset is a deliberate state operation; define whether it restores a loaded record or a new-form default.

[↑ Back to question index](#question-index)

### Q273

**A saved object misses a disabled field. How would you handle it?**

**Level:** Scenario · [Topic chapter](questions/11-forms.md#q273)

Determine whether the field should be persisted; if so use getRawValue or reconstruct the field from an authoritative model. Never rely on disabled controls to prevent malicious requests.

[↑ Back to question index](#question-index)

### Q274

**Why might changing FormArray controls by direct push not update the form correctly?**

**Level:** Scenario · [Topic chapter](questions/11-forms.md#q274)

The parent does not receive the expected registration and change lifecycle notifications. Use FormArray.push/insert/removeAt and test value/status propagation for dynamic rows.

[↑ Back to question index](#question-index)

### Q275

**How would you test a form with a cross-field and field-level validator?**

**Level:** Advanced · [Topic chapter](questions/11-forms.md#q275)

Create a typed form directly, vary individual and paired inputs, and assert errors at the owning control/group. Then use a view-level test to ensure meaningful messages, focus and submission behavior.

[↑ Back to question index](#question-index)

## Answers · 12. Advanced forms, CVA and signal forms

### Q276

**Where should a password-confirmation validator live?**

**Level:** Intermediate · [Topic chapter](questions/12-forms-advanced.md#q276)

Attach it to the group containing both controls so it can compare current values and report a mismatch error on the group. Avoid imperatively replacing child validation errors that belong to other rules.

[↑ Back to question index](#question-index)

### Q277

**How can server errors be associated with fields?**

**Level:** Intermediate · [Topic chapter](questions/12-forms-advanced.md#q277)

Map documented server error keys to relevant controls and show a separate form-level fallback. Clear stale errors when the pertinent value changes and preserve independent client validation.

[↑ Back to question index](#question-index)

### Q278

**How does setValidators affect existing rules?**

**Level:** Intermediate · [Topic chapter](questions/12-forms-advanced.md#q278)

It replaces synchronous validators for that control. To extend existing behavior use addValidators where appropriate, then updateValueAndValidity to recalculate status.

[↑ Back to question index](#question-index)

### Q279

**Why is updateValueAndValidity important after dynamic validator changes?**

**Level:** Intermediate · [Topic chapter](questions/12-forms-advanced.md#q279)

Changing the rule set does not automatically guarantee immediate recalculation for every path. Invoke the public method with intentional propagation/emit settings so parent and visible status are refreshed.

[↑ Back to question index](#question-index)

### Q280

**What is emitEvent: false used for?**

**Level:** Intermediate · [Topic chapter](questions/12-forms-advanced.md#q280)

It suppresses configured form change/status emissions during a programmatic update. Use it when synchronizing state to avoid feedback loops, and explicitly verify needed downstream derived state still updates.

[↑ Back to question index](#question-index)

### Q281

**When would onlySelf: true be useful?**

**Level:** Intermediate · [Topic chapter](questions/12-forms-advanced.md#q281)

It limits propagation of a form update to the targeted control temporarily. If batching work, explicitly reconcile parent status/value afterward; otherwise visible aggregate state may be stale.

[↑ Back to question index](#question-index)

### Q282

**What is ControlValueAccessor?**

**Level:** Intermediate · [Topic chapter](questions/12-forms-advanced.md#q282)

It bridges Angular form control APIs with a custom UI widget. The component implements value writes, change/touched registration and disabled handling, so the form can own state without knowing widget internals.

[↑ Back to question index](#question-index)

### Q283

**What should writeValue do in a custom value accessor?**

**Level:** Intermediate · [Topic chapter](questions/12-forms-advanced.md#q283)

It updates the widget from the form model without reporting a fresh user-originated change. Calling registered onChange during writeValue can create feedback loops.

[↑ Back to question index](#question-index)

### Q284

**When should a custom widget invoke registered onChange?**

**Level:** Intermediate · [Topic chapter](questions/12-forms-advanced.md#q284)

When the user commits a meaningful control value change according to interaction semantics. Do not invoke it on every external model write or before initialization has established a stable contract.

[↑ Back to question index](#question-index)

### Q285

**When should a custom widget invoke onTouched?**

**Level:** Intermediate · [Topic chapter](questions/12-forms-advanced.md#q285)

When it has experienced the relevant interaction boundary, commonly blur. Complex multi-element widgets should report touched when focus truly leaves the control, not merely moves inside it.

[↑ Back to question index](#question-index)

### Q286

**Why implement setDisabledState on a value accessor?**

**Level:** Intermediate · [Topic chapter](questions/12-forms-advanced.md#q286)

It propagates form-disabled status to every actionable widget control. Prevent focus/click interactions as appropriate, preserve accessible state and avoid treating disabled as backend security.

[↑ Back to question index](#question-index)

### Q287

**How is an NG_VALUE_ACCESSOR provider registered?**

**Level:** Intermediate · [Topic chapter](questions/12-forms-advanced.md#q287)

Register the custom widget as a multi-provider for the token. Use a reference pattern compatible with class declaration timing and avoid creating a separate instance that is not the rendered control.

[↑ Back to question index](#question-index)

### Q288

**A custom select displays a value but form validation sees null. What would you inspect?**

**Level:** Scenario · [Topic chapter](questions/12-forms-advanced.md#q288)

Check whether the widget registered and called the current change callback, whether its value accessor token points to the same instance, and whether the model value matches the option representation.

[↑ Back to question index](#question-index)

### Q289

**A custom checkbox toggles twice after writing an initial value. What might have caused it?**

**Level:** Scenario · [Topic chapter](questions/12-forms-advanced.md#q289)

writeValue may be emitting a change or the host plus child click handlers both toggle. Separate external writes from user events and test click and keyboard paths.

[↑ Back to question index](#question-index)

### Q290

**Why debounce an asynchronous availability validator?**

**Level:** Intermediate · [Topic chapter](questions/12-forms-advanced.md#q290)

A short debounce can avoid issuing requests for every character typed. Ensure the validator evaluates the intended committed value and old responses cannot overwrite newer validation states.

[↑ Back to question index](#question-index)

### Q291

**An async validator hangs forever in pending. What should you test?**

**Level:** Scenario · [Topic chapter](questions/12-forms-advanced.md#q291)

Verify that the observable or promise yields a validation result and terminates according to the form contract. Mock offline or timeout cases and show an appropriate retry/error message.

[↑ Back to question index](#question-index)

### Q292

**What are signal forms in modern Angular?**

**Level:** Intermediate · [Topic chapter](questions/12-forms-advanced.md#q292)

They offer a model-driven form approach based on signals and a field/schema model rather than traditional FormControl composition. Signal Forms are stable starting with Angular 22; use the exact installed version documentation when adopting or migrating them.

[↑ Back to question index](#question-index)

### Q293

**How should you evaluate migration from reactive forms to signal forms?**

**Level:** Advanced · [Topic chapter](questions/12-forms-advanced.md#q293)

Start with a contained form, verify current compatibility and feature stability, map value/validation/interaction contracts and rerun tests. Keep existing reactive forms where integrations or migration cost outweigh benefits.

[↑ Back to question index](#question-index)

### Q294

**What is a form schema useful for?**

**Level:** Intermediate · [Topic chapter](questions/12-forms-advanced.md#q294)

It centralizes declarative validation and relationships based on the model. In whichever forms approach is used, distinguish client UX validation from server authorization and enforce server business rules independently.

[↑ Back to question index](#question-index)

### Q295

**A multi-step registration must keep values from hidden steps. How should state be owned?**

**Level:** Scenario · [Topic chapter](questions/12-forms-advanced.md#q295)

Keep durable form/model state in a parent or feature service and render step-specific views. Decide whether hidden controls validate immediately and ensure navigation preserves expected data and focus behavior.

[↑ Back to question index](#question-index)

### Q296

**What strategy supports save-as-draft for incomplete forms?**

**Level:** Scenario · [Topic chapter](questions/12-forms-advanced.md#q296)

Create a separate draft representation and validation policy, including version and expiry. Do not use the final submission's strict validator to reject every draft; server still validates draft safety and permissions.

[↑ Back to question index](#question-index)

### Q297

**How can a dynamic questionnaire maintain strict types?**

**Level:** Advanced · [Topic chapter](questions/12-forms-advanced.md#q297)

Use a discriminated schema for question variants, instantiate appropriate typed controls, and map validation and view components by variant. Validate schema received from a remote server before using it.

[↑ Back to question index](#question-index)

### Q298

**A file upload field accepts a renamed executable as an image. Where must validation occur?**

**Level:** Scenario · [Topic chapter](questions/12-forms-advanced.md#q298)

Browser accept and MIME metadata are only hints. Validate upload size/content on the server, isolate storage and reject unauthorized files; expose useful client validation without treating it as a security boundary.

[↑ Back to question index](#question-index)

### Q299

**A form's error message is not announced by screen readers. What should change?**

**Level:** Scenario · [Topic chapter](questions/12-forms-advanced.md#q299)

Connect relevant input and error text with labels and aria-describedby, mark invalid state when appropriate, and use restrained live announcements. Test actual keyboard focus and screen reader behavior.

[↑ Back to question index](#question-index)

### Q300

**How do you prevent losing unsaved edits on accidental navigation?**

**Level:** Advanced · [Topic chapter](questions/12-forms-advanced.md#q300)

Track a meaningful saved-versus-current state and integrate a CanDeactivate confirmation where useful. Include browser-leave considerations and persist safe drafts where appropriate; do not rely on dirty alone for complex editing histories.

[↑ Back to question index](#question-index)

## Answers · 13. Routing, guards, lazy loading and navigation

### Q301

**How do you configure routing in a standalone application?**

**Level:** Beginner · [Topic chapter](questions/13-routing.md#q301)

Supply route definitions through provideRouter in application providers, import RouterOutlet into the shell, and use RouterLink in templates. The outlet displays the activated matched component.

[↑ Back to question index](#question-index)

### Q302

**What is a route parameter?**

**Level:** Beginner · [Topic chapter](questions/13-routing.md#q302)

It is a dynamic path segment declared in a route pattern, for example :id. Read it from ActivatedRoute or component input binding as configured, validate it and obtain corresponding data.

[↑ Back to question index](#question-index)

### Q303

**How do query parameters differ from path parameters?**

**Level:** Beginner · [Topic chapter](questions/13-routing.md#q303)

Path parameters identify positions in the matched path, while query parameters provide additional navigational state such as sorting and filters. Both are untrusted strings and should be validated.

[↑ Back to question index](#question-index)

### Q304

**What is the difference between snapshot and reactive route parameter reading?**

**Level:** Intermediate · [Topic chapter](questions/13-routing.md#q304)

A snapshot represents route information at one point; observables support updates when the component is reused for different parameter values. Use a reactive path if the route may change without component recreation.

[↑ Back to question index](#question-index)

### Q305

**How does route ordering affect matching?**

**Level:** Intermediate · [Topic chapter](questions/13-routing.md#q305)

Angular selects appropriate matches in declared order, following its recognition rules. Put specific routes before broad parameter/wildcard patterns; redirects and empty paths need intentional matching options.

[↑ Back to question index](#question-index)

### Q306

**What is pathMatch full used for?**

**Level:** Intermediate · [Topic chapter](questions/13-routing.md#q306)

It requires the whole URL portion to match for that route's path, particularly important for empty-path redirects. Prefix matching otherwise risks redirecting URLs intended for other routes.

[↑ Back to question index](#question-index)

### Q307

**What is a child route?**

**Level:** Intermediate · [Topic chapter](questions/13-routing.md#q307)

It nests routing under a parent route, often rendering another outlet within the parent layout. Nested route scopes can have distinct guards, providers and data.

[↑ Back to question index](#question-index)

### Q308

**What is a named router outlet?**

**Level:** Intermediate · [Topic chapter](questions/13-routing.md#q308)

It represents an auxiliary outlet identified by name so multiple route branches can be active simultaneously. Use it only when URL-addressable parallel views justify the complexity.

[↑ Back to question index](#question-index)

### Q309

**What does loadComponent enable?**

**Level:** Intermediate · [Topic chapter](questions/13-routing.md#q309)

It loads a standalone route component via a dynamic import when needed. This defers code for unopened features; avoid unintentionally importing the same feature eagerly elsewhere.

[↑ Back to question index](#question-index)

### Q310

**What does loadChildren enable?**

**Level:** Intermediate · [Topic chapter](questions/13-routing.md#q310)

It lazy-loads child route definitions or a compatible module arrangement. Feature-level route groups can expose smaller bundles and feature provider boundaries.

[↑ Back to question index](#question-index)

### Q311

**What is a router preloading strategy?**

**Level:** Intermediate · [Topic chapter](questions/13-routing.md#q311)

It decides which lazy routes are fetched after initial navigation, trading possible faster later navigation for network consumption. Choose based on usage and bandwidth constraints.

[↑ Back to question index](#question-index)

### Q312

**What is CanActivate used for?**

**Level:** Intermediate · [Topic chapter](questions/13-routing.md#q312)

It decides whether a route activation should proceed under client-side rules and may redirect through the documented return contract. Browser guards improve navigation UX but are not sufficient server authorization.

[↑ Back to question index](#question-index)

### Q313

**How does CanMatch differ from CanActivate?**

**Level:** Intermediate · [Topic chapter](questions/13-routing.md#q313)

CanMatch participates in route matching, allowing another configuration to be considered when a route does not match its condition. CanActivate handles activation of the selected route.

[↑ Back to question index](#question-index)

### Q314

**When would CanDeactivate be useful?**

**Level:** Intermediate · [Topic chapter](questions/13-routing.md#q314)

It controls leaving an activated view, for example to confirm unsaved work. Model the decision explicitly and avoid blocking navigation permanently on a failed network call.

[↑ Back to question index](#question-index)

### Q315

**What should a redirecting route guard return?**

**Level:** Intermediate · [Topic chapter](questions/13-routing.md#q315)

Return a UrlTree or documented RedirectCommand when appropriate, allowing the Router to coordinate the redirect. Prefer this to imperatively navigating and returning false in the same control flow.

[↑ Back to question index](#question-index)

### Q316

**What does a resolver do?**

**Level:** Intermediate · [Topic chapter](questions/13-routing.md#q316)

It retrieves data needed before route activation. It can produce a cleaner ready state for essential data, but it may delay navigation; secondary content can load after activation with visible loading state.

[↑ Back to question index](#question-index)

### Q317

**A slow API resolver makes a page feel frozen. What should you change?**

**Level:** Scenario · [Topic chapter](questions/13-routing.md#q317)

Keep only essential activation-blocking data in the resolver, handle errors intentionally and add navigation progress. Move independent requests to the rendered feature so users can see progress.

[↑ Back to question index](#question-index)

### Q318

**What does withComponentInputBinding offer?**

**Level:** Intermediate · [Topic chapter](questions/13-routing.md#q318)

It allows configured router data, parameters and related route state to bind to activated component inputs. Define typed inputs carefully, including defaults for missing values, and test navigations between parameter values.

[↑ Back to question index](#question-index)

### Q319

**How can a component build safe relative navigation?**

**Level:** Intermediate · [Topic chapter](questions/13-routing.md#q319)

Use RouterLink relative to its route context or Router.navigate with an explicit relativeTo route. Compose segments rather than concatenating untrusted strings or bypassing the router.

[↑ Back to question index](#question-index)

### Q320

**Why use router.navigateByUrl and navigate differently?**

**Level:** Intermediate · [Topic chapter](questions/13-routing.md#q320)

navigateByUrl accepts a URL string/UrlTree, useful for an exact URL; navigate takes commands and options for building route paths/query state. Use the method that matches intent and handles escaping.

[↑ Back to question index](#question-index)

### Q321

**How can navigation errors be diagnosed?**

**Level:** Intermediate · [Topic chapter](questions/13-routing.md#q321)

Observe Router events and look for navigation cancellation/error causes, failed lazy chunks, guard results and resolver errors. Angular's debug tracing can help in a controlled development environment.

[↑ Back to question index](#question-index)

### Q322

**Refreshing /orders/123 on hosting returns 404. Why?**

**Level:** Scenario · [Topic chapter](questions/13-routing.md#q322)

Client-side navigation worked, but the server does not rewrite application paths to the SPA entry or serve the appropriate SSR routes. Configure hosting fallback only for app routes and keep API/assets separate.

[↑ Back to question index](#question-index)

### Q323

**How does custom RouteReuseStrategy affect state?**

**Level:** Advanced · [Topic chapter](questions/13-routing.md#q323)

It can retain and reattach component trees rather than destroy them. This changes lifecycle and memory assumptions; define cache invalidation/limits and ensure sensitive states are not reused across accounts.

[↑ Back to question index](#question-index)

### Q324

**A link should keep the current search filters during pagination. What would you do?**

**Level:** Scenario · [Topic chapter](questions/13-routing.md#q324)

Encode meaningful filter state in query parameters and update the page parameter via Router while deliberately preserving relevant keys. Distinguish default values from absent parameters and test direct bookmarked links.

[↑ Back to question index](#question-index)

### Q325

**How do you protect an admin route end to end?**

**Level:** Advanced · [Topic chapter](questions/13-routing.md#q325)

Use client guards for convenient UI behavior, then authenticate and authorize every backend endpoint by verified capability/role. Test direct API access without the frontend, not just whether the route hides.

[↑ Back to question index](#question-index)

## Answers · 14. HttpClient, networking and APIs

### Q326

**How do you make HttpClient available to a standalone Angular app?**

**Level:** Beginner · [Topic chapter](questions/14-http.md#q326)

HttpClient is available for injection by default from Angular 21 onward. Call provideHttpClient in application providers when configuring features such as interceptors or XSRF; Angular 22 defaults to fetch. Older Angular setups often require explicit provider registration. Use a service to own request contracts.

[↑ Back to question index](#question-index)

### Q327

**What does HttpClient.get return?**

**Level:** Beginner · [Topic chapter](questions/14-http.md#q327)

It returns an observable of the configured response representation, usually the parsed body. Subscribing executes the request; passing a generic type does not validate the response payload.

[↑ Back to question index](#question-index)

### Q328

**How do responseType and observe affect an HTTP request?**

**Level:** Intermediate · [Topic chapter](questions/14-http.md#q328)

responseType controls representation such as JSON, text, blob or ArrayBuffer. observe selects the body, full response or event stream; literal option typing helps TypeScript select the correct return type.

[↑ Back to question index](#question-index)

### Q329

**Why are HttpParams and HttpHeaders treated as immutable?**

**Level:** Intermediate · [Topic chapter](questions/14-http.md#q329)

Methods add/set/delete return new instances rather than modifying the existing object. Save the returned instance or build parameters using a supported object option.

[↑ Back to question index](#question-index)

### Q330

**How can you send repeated query values?**

**Level:** Intermediate · [Topic chapter](questions/14-http.md#q330)

Use multiple parameter append operations or an approved query representation; configure server decoding explicitly. Avoid inventing a delimiter that conflicts with the backend's documented API contract.

[↑ Back to question index](#question-index)

### Q331

**What is an Angular HTTP interceptor?**

**Level:** Intermediate · [Topic chapter](questions/14-http.md#q331)

It handles requests/responses across clients, often adding authorized headers or tracking errors. Functional interceptors compose predictably; keep domain-specific decisions in the relevant API service.

[↑ Back to question index](#question-index)

### Q332

**How are functional interceptors configured?**

**Level:** Intermediate · [Topic chapter](questions/14-http.md#q332)

Pass them through withInterceptors as a feature of provideHttpClient. Order matters because each interceptor wraps the subsequent chain and may modify the request or resulting events.

[↑ Back to question index](#question-index)

### Q333

**Why must interceptors clone request metadata?**

**Level:** Intermediate · [Topic chapter](questions/14-http.md#q333)

HttpRequest and headers/params are immutable by design. Clone with specific changes to preserve the original and allow predictable retries; request body objects are not automatically deeply immutable.

[↑ Back to question index](#question-index)

### Q334

**What is HttpContext useful for?**

**Level:** Intermediate · [Topic chapter](questions/14-http.md#q334)

It carries per-request metadata through the interceptor chain without necessarily transmitting it to the server. Define typed context tokens for policies such as deliberate cache bypass or retry choices.

[↑ Back to question index](#question-index)

### Q335

**How might an auth interceptor avoid leaking credentials?**

**Level:** Intermediate · [Topic chapter](questions/14-http.md#q335)

Attach credentials only for known trusted API origins and intended requests. Do not send bearer tokens to arbitrary URLs or third-party image/analytics requests; verify user session and handling of cross-origin requests.

[↑ Back to question index](#question-index)

### Q336

**How does Angular handle an HTTP non-success response?**

**Level:** Intermediate · [Topic chapter](questions/14-http.md#q336)

The observable normally emits an HttpErrorResponse through its error channel. Distinguish server status, client/network failures and parsing errors before mapping them into domain-friendly messages.

[↑ Back to question index](#question-index)

### Q337

**How should an API service represent loading state?**

**Level:** Intermediate · [Topic chapter](questions/14-http.md#q337)

Expose state for the relevant request or operation rather than a shared boolean that any request can clear. A tagged loading/success/error model or request counter can express concurrent behavior.

[↑ Back to question index](#question-index)

### Q338

**How can an in-progress request be canceled?**

**Level:** Intermediate · [Topic chapter](questions/14-http.md#q338)

Unsubscribing from an active request usually aborts the browser-side transport. Server-side processing may already have started, so cancellation is not equivalent to rolling back a mutation.

[↑ Back to question index](#question-index)

### Q339

**What is an HTTP request idempotency requirement?**

**Level:** Intermediate · [Topic chapter](questions/14-http.md#q339)

Repeating an operation should not repeat unintended effects. Use server-supported idempotency keys for selected mutation workflows, especially payments and order creation, rather than trusting a frontend flag.

[↑ Back to question index](#question-index)

### Q340

**How are file uploads constructed?**

**Level:** Intermediate · [Topic chapter](questions/14-http.md#q340)

Create FormData with files and required metadata, then POST it to an authorized endpoint. Let the browser establish the multipart boundary rather than manually setting an incompatible content-type header.

[↑ Back to question index](#question-index)

### Q341

**Can every HttpClient backend observe upload progress?**

**Level:** Intermediate · [Topic chapter](questions/14-http.md#q341)

No: Angular 22's default fetch transport cannot report upload progress. For browser-only upload progress, configure provideHttpClient(withXhr()) and use observe: 'events' plus reportProgress. Avoid withXhr in SSR because of its server-side security and deprecation concerns; test real events before displaying a percentage.

[↑ Back to question index](#question-index)

### Q342

**What is a CORS error in browser applications?**

**Level:** Intermediate · [Topic chapter](questions/14-http.md#q342)

It is a browser cross-origin enforcement result, commonly because the response/preflight lacks allowed origin/header/method settings. Fix the server policy intentionally rather than disabling browser protections.

[↑ Back to question index](#question-index)

### Q343

**How can an API service support response validation?**

**Level:** Advanced · [Topic chapter](questions/14-http.md#q343)

Accept unknown at the network boundary, validate against runtime shape/constraints and convert to domain types. Treat malformed payloads as controlled failures and include representative contract tests.

[↑ Back to question index](#question-index)

### Q344

**Why avoid automatic token refresh retries for every HTTP error?**

**Level:** Advanced · [Topic chapter](questions/14-http.md#q344)

Only appropriate auth failures should initiate refresh, and refresh requests themselves must be excluded from recursive handling. Coordinate concurrent refreshes and clear session state if refresh fails.

[↑ Back to question index](#question-index)

### Q345

**Ten API calls return 401 simultaneously. What is the safe refresh design?**

**Level:** Scenario · [Topic chapter](questions/14-http.md#q345)

Perform one coordinated refresh where the protocol supports it, hold or retry eligible requests after success, and stop/clear session after failure. Never create uncapped refresh loops or replay unsafe requests without policy.

[↑ Back to question index](#question-index)

### Q346

**A GET endpoint returns success but the spinner never disappears. Where do you look?**

**Level:** Scenario · [Topic chapter](questions/14-http.md#q346)

Inspect subscription lifecycle, error/status mapping and finalization scope. A shared spinner may be held by another pending request or incorrect counter; test success, error and cancellation separately.

[↑ Back to question index](#question-index)

### Q347

**An API is returning 429. What should the client do?**

**Level:** Scenario · [Topic chapter](questions/14-http.md#q347)

Honor the documented retry-after/rate-limit policy where available, throttle user-triggered requests and show a clear recovery message. Avoid aggressive automatic retries that worsen contention.

[↑ Back to question index](#question-index)

### Q348

**How do ETags help a frontend?**

**Level:** Advanced · [Topic chapter](questions/14-http.md#q348)

Conditional requests can ask whether a cached representation changed, reducing transfer when content is identical. Handle cache keys, validators and authenticated-data partitioning correctly; the server defines the policy.

[↑ Back to question index](#question-index)

### Q349

**A page shows results from a previous signed-out user after login. What network-layer fix is needed?**

**Level:** Scenario · [Topic chapter](questions/14-http.md#q349)

Clear session-scoped state and caches on identity transition, cancel old requests or reject their stale completion, and authorize server responses by current identity. Avoid caching personalized data as cross-user shared content.

[↑ Back to question index](#question-index)

### Q350

**How would you test an Angular HTTP service without real external network calls?**

**Level:** Advanced · [Topic chapter](questions/14-http.md#q350)

Use provideHttpClient followed by provideHttpClientTesting with HttpTestingController; assert URL, method, params and headers, flush controlled outcomes, and verify no outstanding requests remain.

[↑ Back to question index](#question-index)

## Answers · 15. State management and application architecture

### Q351

**What is local component state?**

**Level:** Beginner · [Topic chapter](questions/15-state.md#q351)

State owned by one view, such as open/closed or selected tab. Keep it close to the view unless multiple features need a durable shared source.

[↑ Back to question index](#question-index)

### Q352

**What is application state versus server state?**

**Level:** Intermediate · [Topic chapter](questions/15-state.md#q352)

Application state represents client behavior and selected UI values; server state is an externally authoritative resource with freshness and synchronization requirements. Avoid treating every remote response as an indefinitely valid local truth.

[↑ Back to question index](#question-index)

### Q353

**What is a service-based state store?**

**Level:** Intermediate · [Topic chapter](questions/15-state.md#q353)

An injectable service privately owns state and exposes read-only signals/observables with intention-revealing methods. Scope the service according to its ownership and ensure consumers cannot mutate state references unexpectedly.

[↑ Back to question index](#question-index)

### Q354

**What is normalized state?**

**Level:** Intermediate · [Topic chapter](questions/15-state.md#q354)

It stores entities by stable IDs with explicit ordering/relationships elsewhere. It simplifies updates and reduces inconsistent duplicate copies, but may be overkill for small view models.

[↑ Back to question index](#question-index)

### Q355

**Why distinguish derived state from stored state?**

**Level:** Intermediate · [Topic chapter](questions/15-state.md#q355)

Derived state can be recomputed from authoritative values, reducing duplicate updates and synchronization mistakes. Persist only independent facts or intentional user choices.

[↑ Back to question index](#question-index)

### Q356

**What are state transitions?**

**Level:** Intermediate · [Topic chapter](questions/15-state.md#q356)

They describe valid changes from one state to another in response to actions or events. Explicit transition rules make loading, success, failure and cancellation behavior easier to test.

[↑ Back to question index](#question-index)

### Q357

**When is a reducer appropriate?**

**Level:** Intermediate · [Topic chapter](questions/15-state.md#q357)

It represents deterministic state updates as pure functions given previous state and actions. This suits complex inspectable workflows; simply changing a single input might not warrant reducer infrastructure.

[↑ Back to question index](#question-index)

### Q358

**What is NgRx Store's action model?**

**Level:** Intermediate · [Topic chapter](questions/15-state.md#q358)

Actions express domain events or intentions, reducers compute state changes, selectors derive values and effects coordinate side effects. Treat action payloads as explicit contracts; don't hide side effects in reducers.

[↑ Back to question index](#question-index)

### Q359

**What is a selector?**

**Level:** Intermediate · [Topic chapter](questions/15-state.md#q359)

A selector obtains a specific or derived part of state, often memoized depending on the library API. It reduces coupling between components and state shape and should remain pure.

[↑ Back to question index](#question-index)

### Q360

**What is an NgRx effect?**

**Level:** Intermediate · [Topic chapter](questions/15-state.md#q360)

It observes relevant events and coordinates external work, often producing further actions. Keep concurrency/operator choice aligned to domain semantics and map failures without terminating long-lived processing.

[↑ Back to question index](#question-index)

### Q361

**When does a signal store fit an Angular feature?**

**Level:** Intermediate · [Topic chapter](questions/15-state.md#q361)

When feature state benefits from signal-based derived values and encapsulated update methods without a full global action store. Choose based on debugging, team conventions, lifecycle and complexity.

[↑ Back to question index](#question-index)

### Q362

**Why should API caching have an explicit freshness policy?**

**Level:** Intermediate · [Topic chapter](questions/15-state.md#q362)

Server data may change outside the current client. Define TTL/revalidation, invalidation after writes, scope by user and error behavior to avoid presenting stale state as current.

[↑ Back to question index](#question-index)

### Q363

**What is optimistic updating?**

**Level:** Intermediate · [Topic chapter](questions/15-state.md#q363)

The UI applies an expected change before the server confirms it, then reconciles with the outcome. Include rollback or conflict recovery and preserve authoritative server versions where needed.

[↑ Back to question index](#question-index)

### Q364

**How do you handle conflicting updates from two browser tabs?**

**Level:** Advanced · [Topic chapter](questions/15-state.md#q364)

Consider backend revision/ETag checks and a deliberate conflict resolution policy. Browser communication may notify UI but cannot be the authoritative consistency mechanism for shared server records.

[↑ Back to question index](#question-index)

### Q365

**What is a facade service?**

**Level:** Intermediate · [Topic chapter](questions/15-state.md#q365)

It offers a stable feature-facing API that hides details of underlying state or API orchestration. It helps separate views from implementation, provided it does not become an unstructured global service.

[↑ Back to question index](#question-index)

### Q366

**What is a presentation component versus a container?**

**Level:** Intermediate · [Topic chapter](questions/15-state.md#q366)

Presentation components focus on view rendering and user interaction through inputs/outputs; containers coordinate data and feature state. The distinction is a guideline, not a mandatory component hierarchy.

[↑ Back to question index](#question-index)

### Q367

**When should URL state be preferred over global stores?**

**Level:** Intermediate · [Topic chapter](questions/15-state.md#q367)

When state changes navigation meaning or should survive reload/bookmark/share, such as a selected product, search or filters. Temporary dialog motion or secret data usually should not be stored in URLs.

[↑ Back to question index](#question-index)

### Q368

**What is the appropriate use of localStorage for Angular state?**

**Level:** Intermediate · [Topic chapter](questions/15-state.md#q368)

It can retain non-sensitive preferences or drafts on a device. Validate/version stored data and handle storage failure; avoid privileged credentials and private data that attackers/scripts or other local users could access.

[↑ Back to question index](#question-index)

### Q369

**What risks accompany persisted global stores?**

**Level:** Advanced · [Topic chapter](questions/15-state.md#q369)

Old serialized shapes, cross-account leakage, unbounded storage and sensitive data exposure can all outlive app releases. Use versioned allowlists, migrations and account isolation, and respect consent policies.

[↑ Back to question index](#question-index)

### Q370

**Two unrelated features both update the same global loading property. What design change helps?**

**Level:** Scenario · [Topic chapter](questions/15-state.md#q370)

Represent loading per feature/action or maintain an explicit request counter. Use selectors to compute a global busy view rather than letting competing requests blindly toggle a single boolean.

[↑ Back to question index](#question-index)

### Q371

**A notification badge is stale after a modal marks a message read. How do you fix the architecture?**

**Level:** Scenario · [Topic chapter](questions/15-state.md#q371)

Have both consumers derive from one appropriately scoped state owner; write through an explicit feature operation and reconcile server responses. Do not maintain two unrelated copies of the unread count.

[↑ Back to question index](#question-index)

### Q372

**How should an entity store handle deletion and references?**

**Level:** Advanced · [Topic chapter](questions/15-state.md#q372)

Remove or mark the entity according to domain rules, update related indexes/selections atomically, and define how missing references render safely. Use server transactions where cross-resource consistency requires them.

[↑ Back to question index](#question-index)

### Q373

**An app consumes data with an eventual-consistency backend and reads stale results immediately after writes. What can the UI do?**

**Level:** Scenario · [Topic chapter](questions/15-state.md#q373)

Display pending or acknowledged state, reconcile with revisions and retry/revalidate within a bounded policy. Avoid misleading users into thinking a write failed solely because one subsequent read lagged.

[↑ Back to question index](#question-index)

### Q374

**How do you compare NgRx, shared signals and component state in interviews?**

**Level:** Advanced · [Topic chapter](questions/15-state.md#q374)

Choose the simplest ownership suitable for the feature. Compare scale, concurrency/debugging, testing, ecosystem needs and team conventions rather than declaring a global store always necessary.

[↑ Back to question index](#question-index)

### Q375

**A service used by one route unexpectedly retains another route's account data. Where is the state boundary wrong?**

**Level:** Scenario · [Topic chapter](questions/15-state.md#q375)

Inspect provider scope and cache identity, and reset/partition identity-dependent state across changes. Verify navigation, logout and old in-flight response isolation.

[↑ Back to question index](#question-index)

## Answers · 16. Performance, deferrable views, builds and PWA

### Q376

**What is code splitting?**

**Level:** Beginner · [Topic chapter](questions/16-performance.md#q376)

It divides code into separately loadable chunks based on dynamic boundaries such as lazy routes. Users can fetch needed code first without loading every feature at startup.

[↑ Back to question index](#question-index)

### Q377

**How do deferrable views differ from lazy routes?**

**Level:** Intermediate · [Topic chapter](questions/16-performance.md#q377)

A defer block can postpone loading/rendering a portion of an existing route's template. Lazy routing defers a larger navigational feature; both can reduce startup cost if dependencies are eligible for splitting.

[↑ Back to question index](#question-index)

### Q378

**What can trigger an @defer block?**

**Level:** Intermediate · [Topic chapter](questions/16-performance.md#q378)

Supported triggers include combinations of idle, viewport, interaction, hover, timer, immediate or a when expression. Match triggers to user need and test keyboard/accessibility behavior.

[↑ Back to question index](#question-index)

### Q379

**What is a defer placeholder?**

**Level:** Intermediate · [Topic chapter](questions/16-performance.md#q379)

It renders while the deferred main content has not loaded. Use lightweight, stable-layout and accessible placeholder content that does not unexpectedly jump or hide essential text.

[↑ Back to question index](#question-index)

### Q380

**How do defer loading and error blocks improve experience?**

**Level:** Intermediate · [Topic chapter](questions/16-performance.md#q380)

Loading communicates pending deferred dependency retrieval; error provides a fallback if loading fails. Choose meaningful messages and retries according to the feature, not a blank layout.

[↑ Back to question index](#question-index)

### Q381

**Why might a deferred component still appear in the eager bundle?**

**Level:** Intermediate · [Topic chapter](questions/16-performance.md#q381)

It may be referenced eagerly outside a defer boundary or not meet lazy dependency criteria. Inspect actual generated chunks and imports rather than inferring splitting from template syntax alone.

[↑ Back to question index](#question-index)

### Q382

**What does prefetching deferred dependencies change?**

**Level:** Intermediate · [Topic chapter](questions/16-performance.md#q382)

It can fetch dependencies before the display trigger so the feature arrives sooner on demand. Extra speculative bandwidth may hurt limited connections; tune with measured usage.

[↑ Back to question index](#question-index)

### Q383

**What is NgOptimizedImage designed to improve?**

**Level:** Intermediate · [Topic chapter](questions/16-performance.md#q383)

It supplies image-loading and sizing guidance optimized for web performance, including priority/LCP handling and responsive configuration. Use explicit dimensions and appropriate loading settings rather than marking every image as priority.

[↑ Back to question index](#question-index)

### Q384

**Why should a team track Largest Contentful Paint?**

**Level:** Intermediate · [Topic chapter](questions/16-performance.md#q384)

It measures when the largest relevant content item becomes visible in a viewport. Investigate critical CSS, image loading, server latency and render work; one lab run does not represent all real users.

[↑ Back to question index](#question-index)

### Q385

**What are Interaction to Next Paint and Cumulative Layout Shift?**

**Level:** Intermediate · [Topic chapter](questions/16-performance.md#q385)

INP tracks responsiveness around user interactions; CLS reflects unexpected layout shifts. Reduce expensive callbacks and reserve layout space for dynamic assets, rather than optimizing network bytes alone.

[↑ Back to question index](#question-index)

### Q386

**Why virtualize a list?**

**Level:** Intermediate · [Topic chapter](questions/16-performance.md#q386)

Render only a window of visible items rather than thousands of DOM rows simultaneously. Use suitable scrolling/layout tools and test focus restoration, variable heights and accessibility as well as performance.

[↑ Back to question index](#question-index)

### Q387

**How do Angular CLI budgets help?**

**Level:** Intermediate · [Topic chapter](questions/16-performance.md#q387)

Build budgets can warn or fail based on configured asset sizes. They prevent unnoticed growth when monitored alongside user-centric measures; choose targets appropriate to the application and device audience.

[↑ Back to question index](#question-index)

### Q388

**Why can large third-party dependencies defeat tree shaking?**

**Level:** Intermediate · [Topic chapter](questions/16-performance.md#q388)

Side effects, broad imports or incompatible packaging may retain unused code. Import supported entry points and inspect bundle output; do not assume a shorter source line means a smaller bundle.

[↑ Back to question index](#question-index)

### Q389

**What is differential performance across devices?**

**Level:** Intermediate · [Topic chapter](questions/16-performance.md#q389)

Fast developer machines can conceal costly parsing, long tasks and memory use on low-end devices. Measure a representative mobile CPU/network and real-user data where available.

[↑ Back to question index](#question-index)

### Q390

**What is source-map handling in production?**

**Level:** Intermediate · [Topic chapter](questions/16-performance.md#q390)

Source maps help debug minified code but may expose source/structure. Configure publication and access deliberately according to security and monitoring requirements; never rely on minification to conceal secrets.

[↑ Back to question index](#question-index)

### Q391

**Why should API paging be considered for very large tables?**

**Level:** Intermediate · [Topic chapter](questions/16-performance.md#q391)

It limits transfer, parsing and client memory. Provide stable server sorting/filtering and clear pagination state; streaming or virtualization alone may not solve backend transfer cost.

[↑ Back to question index](#question-index)

### Q392

**When can a Web Worker help an Angular app?**

**Level:** Intermediate · [Topic chapter](questions/16-performance.md#q392)

It offloads expensive CPU work such as parsing or transformations from the main thread. Transfer and serialization have costs; workers cannot access ordinary DOM directly, and support SSR fallbacks where needed.

[↑ Back to question index](#question-index)

### Q393

**What does an Angular service worker offer?**

**Level:** Intermediate · [Topic chapter](questions/16-performance.md#q393)

It can cache configured app assets/data and coordinate version updates for supported HTTPS/browser deployments. It does not automatically provide correct offline semantics for every API or secure user-specific data.

[↑ Back to question index](#question-index)

### Q394

**How should a PWA cache private responses?**

**Level:** Advanced · [Topic chapter](questions/16-performance.md#q394)

Default to no shared persistent caching of sensitive or personalized responses unless a reviewed offline design isolates and removes data safely. Cache policy must match authentication and privacy obligations.

[↑ Back to question index](#question-index)

### Q395

**Why is atomic deployment of HTML and chunks important?**

**Level:** Advanced · [Topic chapter](questions/16-performance.md#q395)

Users running a previous entry point may still request old lazy chunks. Keep versioned assets available during rollout and ensure HTML points to a complete new build; handle failed lazy loads with an appropriate recovery path.

[↑ Back to question index](#question-index)

### Q396

**After deployment a lazy route fails with chunk-load errors. How would you diagnose?**

**Level:** Scenario · [Topic chapter](questions/16-performance.md#q396)

Check stale entry HTML, service worker versioning, deleted chunks and CDN availability. Restore compatible assets and correct deployment/cache policy rather than merely telling users to clear all browser data.

[↑ Back to question index](#question-index)

### Q397

**A signal-based search feature performs full sorting on each keystroke. What optimizations fit?**

**Level:** Scenario · [Topic chapter](questions/16-performance.md#q397)

Separate sorted data from the query so sorting happens only when its source changes. Debounce input with RxJS's debounceTime or, if evaluating an experimental API, Angular 22's debounced signal resource; its pending value may be the last resolved one. Measure CPU/latency and consider paging or workers.

[↑ Back to question index](#question-index)

### Q398

**An app becomes slower each time a component is opened. What do you investigate?**

**Level:** Scenario · [Topic chapter](questions/16-performance.md#q398)

Capture memory and performance snapshots across repeated mounts, look for retained DOM, listeners, subscriptions and timers. Verify teardown effects and state reuse; compare same interaction over several cycles.

[↑ Back to question index](#question-index)

### Q399

**How do you distinguish compile-time optimization from runtime optimization?**

**Level:** Advanced · [Topic chapter](questions/16-performance.md#q399)

Build optimization reduces delivered bytes and initialization costs; runtime optimization reduces work during real interactions. A smaller initial chunk can still render slowly, so measure each dimension separately.

[↑ Back to question index](#question-index)

### Q400

**A performance PR reduces screenshots by removing accessible labels and focus indicators. Is it acceptable?**

**Level:** Scenario · [Topic chapter](questions/16-performance.md#q400)

No. Preserve semantic and accessibility contracts, then optimize avoidable scripting, layout or bytes. Include representative keyboard flows in regression tests to catch harmful trade-offs.

[↑ Back to question index](#question-index)

## Answers · 17. SSR, prerendering, hydration and SEO

### Q401

**What is client-side rendering?**

**Level:** Beginner · [Topic chapter](questions/17-ssr.md#q401)

The browser loads scripts and builds the application view using client execution. It works well for many interactive screens but initial meaningful content may depend on script/network timing.

[↑ Back to question index](#question-index)

### Q402

**What is server-side rendering?**

**Level:** Intermediate · [Topic chapter](questions/17-ssr.md#q402)

A server renders HTML for a request so initial content can arrive before browser initialization. SSR needs environment-appropriate code, data/privacy policy, and client integration for subsequent interaction.

[↑ Back to question index](#question-index)

### Q403

**What is prerendering?**

**Level:** Intermediate · [Topic chapter](questions/17-ssr.md#q403)

It builds HTML for chosen routes ahead of time, often at build or generation time. It is effective for fixed public pages but cannot generate a live per-user state for later unknown requests.

[↑ Back to question index](#question-index)

### Q404

**How can hybrid rendering benefit an Angular app?**

**Level:** Intermediate · [Topic chapter](questions/17-ssr.md#q404)

Choose suitable render modes per route: static public content, server-rendered dynamic public pages and client-rendered private interactive areas where appropriate. Consider caching and infrastructure rather than using one mode blindly.

[↑ Back to question index](#question-index)

### Q405

**What is hydration?**

**Level:** Intermediate · [Topic chapter](questions/17-ssr.md#q405)

It lets client Angular reuse existing server-rendered DOM and connect its interactive state rather than discarding and recreating everything. Consistency between initial server and client rendering is essential.

[↑ Back to question index](#question-index)

### Q406

**What does incremental hydration change?**

**Level:** Intermediate · [Topic chapter](questions/17-ssr.md#q406)

It allows selected deferred parts of server-rendered content to become interactive at different times, based on supported triggers. Initial HTML can be present while certain JavaScript work waits; ensure users have clear interaction behavior.

[↑ Back to question index](#question-index)

### Q407

**Why can direct DOM manipulation create hydration mismatch errors?**

**Level:** Intermediate · [Topic chapter](questions/17-ssr.md#q407)

Hydration expects a compatible DOM structure that Angular rendered on the server. Unmanaged node insertion/removal can alter what the client expects; use declarative rendering or documented browser-only integration timing.

[↑ Back to question index](#question-index)

### Q408

**What is event replay useful for?**

**Level:** Intermediate · [Topic chapter](questions/17-ssr.md#q408)

It can capture relevant early user interactions before hydration and replay them once the app is ready, improving perceived responsiveness. It does not make an unhydrated app fully interactive or solve duplicated server mutation logic.

[↑ Back to question index](#question-index)

### Q409

**Why avoid referencing window and document blindly in a component?**

**Level:** Intermediate · [Topic chapter](questions/17-ssr.md#q409)

Server execution may not provide browser globals or equivalent behavior. Use platform-appropriate dependencies and browser-only render callbacks for actual DOM tasks.

[↑ Back to question index](#question-index)

### Q410

**When might isPlatformBrowser be useful?**

**Level:** Intermediate · [Topic chapter](questions/17-ssr.md#q410)

It distinguishes the browser platform for truly browser-specific behavior. Do not conditionally change initial markup in a way that breaks hydration unless the server/client rendering design explicitly supports that.

[↑ Back to question index](#question-index)

### Q411

**How should a browser-dependent third-party library be loaded for SSR?**

**Level:** Intermediate · [Topic chapter](questions/17-ssr.md#q411)

Avoid importing/evaluating browser-only code in server paths when unsafe. Dynamically load it in an appropriate browser lifecycle, then ensure fallback markup, teardown and hydration compatibility.

[↑ Back to question index](#question-index)

### Q412

**What is transfer state useful for?**

**Level:** Intermediate · [Topic chapter](questions/17-ssr.md#q412)

TransferState makes selected server-side data available from the initial HTML to the browser. Angular's HTTP transfer cache normally caches eligible GET, HEAD and QUERY reads; credentials and private/no-store/no-cache policies exclude requests in documented cases. Explicitly exclude personalized endpoints (for example transferCache: false), and never embed secrets or rely on this mechanism as a CDN privacy control.

[↑ Back to question index](#question-index)

### Q413

**What danger accompanies caching SSR HTML?**

**Level:** Intermediate · [Topic chapter](questions/17-ssr.md#q413)

A shared CDN cache could serve one user's personalized rendered content to another user. Use correct cache scope and no-store/private behavior for sensitive pages.

[↑ Back to question index](#question-index)

### Q414

**How do deterministic IDs and timestamps support hydration?**

**Level:** Intermediate · [Topic chapter](questions/17-ssr.md#q414)

Server and client first-rendered structure should match. Random IDs and local timestamps can produce mismatches; pass explicit stable data or defer browser-dependent output until an appropriate point.

[↑ Back to question index](#question-index)

### Q415

**How is SEO affected by rendering strategy?**

**Level:** Intermediate · [Topic chapter](questions/17-ssr.md#q415)

SSR or prerender can expose meaningful HTML sooner to crawlers and social previews; CSR can still be indexed in some contexts. Content quality, URLs, metadata, crawlability and real accessibility matter more than claiming SSR guarantees rankings.

[↑ Back to question index](#question-index)

### Q416

**How should page titles and meta descriptions change with routes?**

**Level:** Intermediate · [Topic chapter](questions/17-ssr.md#q416)

Set them using suitable Angular Router/Title/Meta mechanisms and ensure SSR outputs correct page-specific metadata. Provide genuine descriptive text, not keyword stuffing.

[↑ Back to question index](#question-index)

### Q417

**Why define canonical URLs on content pages?**

**Level:** Intermediate · [Topic chapter](questions/17-ssr.md#q417)

They identify the preferred address among duplicate or variant URLs. Keep canonical tags and sitemap/internal links consistent, especially with query states that do not represent unique content.

[↑ Back to question index](#question-index)

### Q418

**How is a sitemap related to Angular routing?**

**Level:** Intermediate · [Topic chapter](questions/17-ssr.md#q418)

The sitemap advertises relevant public canonical URLs to crawlers. Routes behind authentication, placeholders and parameterized variants do not all deserve entries; maintain verified reachable URLs.

[↑ Back to question index](#question-index)

### Q419

**The page visually flashes when hydration begins. What might be wrong?**

**Level:** Scenario · [Topic chapter](questions/17-ssr.md#q419)

The client may recreate or materially alter initial DOM/CSS or lack matching transferred data. Inspect hydration diagnostics, asset/style loading and server/client initial content.

[↑ Back to question index](#question-index)

### Q420

**SSR returns correct user data locally but another account gets it through a CDN. What is the first priority?**

**Level:** Scenario · [Topic chapter](questions/17-ssr.md#q420)

Stop shared caching of personalized HTML, invalidate affected caches and investigate the data exposure. Use request-scoped state and strict host/proxy/header trust for SSR; do not reconstruct trusted API destinations from arbitrary request headers. Verify two-account isolation before reenabling affected paths.

[↑ Back to question index](#question-index)

### Q421

**Why should server rendering reach a stable state before serializing?**

**Level:** Advanced · [Topic chapter](questions/17-ssr.md#q421)

It must know when required async render work is complete. Long-running background tasks or incorrect pending-task registration can delay or prevent output; scope necessary work and clean up correctly.

[↑ Back to question index](#question-index)

### Q422

**A route is prerendered at build yet its products must be current every minute. What should change?**

**Level:** Scenario · [Topic chapter](questions/17-ssr.md#q422)

Evaluate runtime SSR, periodic regeneration under the hosting platform, or an interactive refresh UI based on freshness requirements. Do not label build-time output as live server data.

[↑ Back to question index](#question-index)

### Q423

**How do hybrid deployments interact with GitHub Pages?**

**Level:** Advanced · [Topic chapter](questions/17-ssr.md#q423)

GitHub Pages serves static assets, including compatible static/prerendered outputs, but not an arbitrary Angular Node SSR process. Host required server rendering/API on an appropriate server platform or use static client functionality honestly.

[↑ Back to question index](#question-index)

### Q424

**An application reads localStorage during SSR and crashes. What is a better design?**

**Level:** Scenario · [Topic chapter](questions/17-ssr.md#q424)

Abstract storage behind a platform-aware service, supply safe server behavior and initialize browser-only preferences at the right lifecycle. Avoid changing server-rendered structure unexpectedly during hydration.

[↑ Back to question index](#question-index)

### Q425

**How would you verify SSR and hydration after migration?**

**Level:** Advanced · [Topic chapter](questions/17-ssr.md#q425)

Check actual initial HTML for meaningful content, capture hydration diagnostics and verify interactions before/after hydration. Test multiple routes, browser-only integrations, errors, cache isolation and production deployment, not just a local screenshot.

[↑ Back to question index](#question-index)

## Answers · 18. Testing, debugging and quality

### Q426

**What is a unit test in Angular development?**

**Level:** Beginner · [Topic chapter](questions/18-testing.md#q426)

It tests a focused behavior of a function, class or collaboration under controlled inputs. It should not depend on an external real API or on unrelated production services.

[↑ Back to question index](#question-index)

### Q427

**How does integration testing differ from unit testing?**

**Level:** Beginner · [Topic chapter](questions/18-testing.md#q427)

Integration tests prove selected pieces work together, for instance a real template with real child directives and mocked HTTP. They are broader than logic-only tests but narrower than a full deployed browser journey.

[↑ Back to question index](#question-index)

### Q428

**What is end-to-end testing?**

**Level:** Intermediate · [Topic chapter](questions/18-testing.md#q428)

It drives the user-facing application through realistic flows using browser automation and suitable backend/test data. It validates integrations, but use smaller tests for precise failure localization and fast feedback.

[↑ Back to question index](#question-index)

### Q429

**What is TestBed used for?**

**Level:** Intermediate · [Topic chapter](questions/18-testing.md#q429)

It configures an Angular testing environment with template imports, providers and overrides. It can instantiate tested services or components using Angular DI mechanisms instead of hand-constructing a complex dependency tree.

[↑ Back to question index](#question-index)

### Q430

**What does ComponentFixture provide?**

**Level:** Intermediate · [Topic chapter](questions/18-testing.md#q430)

It exposes a component instance plus test-oriented rendering/DOM and stabilization methods. It helps test behavior through visible interactions and lifecycle, not just class fields.

[↑ Back to question index](#question-index)

### Q431

**What should a component test assert first?**

**Level:** Intermediate · [Topic chapter](questions/18-testing.md#q431)

Prefer user-observable text, accessible names, disabled state and emitted actions for relevant interactions. Avoid overcoupling assertions to internal methods or incidental template structure.

[↑ Back to question index](#question-index)

### Q432

**How do you test standalone components in TestBed?**

**Level:** Intermediate · [Topic chapter](questions/18-testing.md#q432)

Include the component in imports and provide required services or test doubles; configure overrides before creating its fixture. Use a focused test setup representative of actual ownership.

[↑ Back to question index](#question-index)

### Q433

**What is a component harness?**

**Level:** Intermediate · [Topic chapter](questions/18-testing.md#q433)

It offers a supported way to interact with a UI component through a stable behavioral abstraction rather than brittle DOM selectors. It is useful for shared libraries and Angular Material/CDK tests.

[↑ Back to question index](#question-index)

### Q434

**Why is an accessibility role locator preferable to a CSS class in UI tests?**

**Level:** Intermediate · [Topic chapter](questions/18-testing.md#q434)

It often selects based on the actual user-facing semantic contract. CSS classes may change for styling without affecting behavior, making tests fragile and less accessible.

[↑ Back to question index](#question-index)

### Q435

**When should a test use a spy instead of a fake implementation?**

**Level:** Intermediate · [Topic chapter](questions/18-testing.md#q435)

A spy verifies calls or controls specific collaborator responses; a fake simulates meaningful behavior of a contract. Choose the smallest double that reveals user-visible correctness without overfitting invocation counts.

[↑ Back to question index](#question-index)

### Q436

**How can you verify an Angular service's error handling?**

**Level:** Intermediate · [Topic chapter](questions/18-testing.md#q436)

Inject or supply a controllable collaborator that returns failure, assert the resulting typed error state, and verify the service can recover if that is part of its contract.

[↑ Back to question index](#question-index)

### Q437

**How do HttpTestingController methods help?**

**Level:** Intermediate · [Topic chapter](questions/18-testing.md#q437)

expectOne/match locate outstanding request expectations, flush controls outcomes, and verify ensures no unhandled requests remain. Assert actual method/body/auth policy instead of allowing any matching URL.

[↑ Back to question index](#question-index)

### Q438

**How do you test a reactive form without rendering it?**

**Level:** Intermediate · [Topic chapter](questions/18-testing.md#q438)

Create its typed form controls or invoke a pure form factory, set values and check group/field errors and status. Add component tests for displayed messages and submission interactions.

[↑ Back to question index](#question-index)

### Q439

**How should RxJS timing be tested?**

**Level:** Intermediate · [Topic chapter](questions/18-testing.md#q439)

Use a virtual scheduler such as TestScheduler to control time, assert emissions and subscriptions, and cover cancellation/ordering. Avoid real sleeps that depend on machine/network speed.

[↑ Back to question index](#question-index)

### Q440

**How do you test signal computed values?**

**Level:** Intermediate · [Topic chapter](questions/18-testing.md#q440)

Change source signals and read the computed result, testing dynamic dependencies and invalidation behavior. Keep effect/component scheduler tests separate when behavior depends on Angular stabilization.

[↑ Back to question index](#question-index)

### Q441

**How should the Angular 22 test stack be selected?**

**Level:** Intermediate · [Topic chapter](questions/18-testing.md#q441)

Current Angular docs designate Vitest as the primary runner after its stable Angular 21 integration. Existing Jest/Karma setups may be encountered in migrations; use the project's supported configuration and verify version-specific capabilities.

[↑ Back to question index](#question-index)

### Q442

**Why is fixture.whenStable useful?**

**Level:** Intermediate · [Topic chapter](questions/18-testing.md#q442)

It waits for stability according to fixture/application scheduling. Await it when verifying scheduled rendering behavior instead of blindly assuming synchronous completion after an asynchronous event.

[↑ Back to question index](#question-index)

### Q443

**What is a zoneless testing caveat with fakeAsync?**

**Level:** Intermediate · [Topic chapter](questions/18-testing.md#q443)

Legacy fakeAsync utilities are tied to zone-based integration; verify the chosen runner/setup supports them. For modern tests prefer runner-controlled timers, async awaits and deterministic observable testing as appropriate.

[↑ Back to question index](#question-index)

### Q444

**What should code coverage percentages not be confused with?**

**Level:** Advanced · [Topic chapter](questions/18-testing.md#q444)

Execution coverage does not demonstrate good assertions, realistic edge cases or correct requirements. Combine coverage signals with branch cases, mutation/regression checks and representative user scenarios.

[↑ Back to question index](#question-index)

### Q445

**A flaky test passes after adding a two-second sleep. How do you fix it?**

**Level:** Scenario · [Topic chapter](questions/18-testing.md#q445)

Identify the true completion condition such as rendered state, resolved mocked request or navigation. Wait explicitly for that condition with a bounded timeout and remove wall-clock dependencies where possible.

[↑ Back to question index](#question-index)

### Q446

**A mocked API returns success for every request, hiding a broken URL. What should change?**

**Level:** Scenario · [Topic chapter](questions/18-testing.md#q446)

Assert the expected endpoint, request method, query/body details and response contract. Fail unexpected requests and exercise error cases so the test catches integration mistakes.

[↑ Back to question index](#question-index)

### Q447

**A component test accesses a private method to check a sorting algorithm. What would be better?**

**Level:** Scenario · [Topic chapter](questions/18-testing.md#q447)

Extract the algorithm as a pure function if it warrants independent logic testing, and verify sorted visible rows through the component API. Tests should allow internal refactoring without needless failure.

[↑ Back to question index](#question-index)

### Q448

**How should a CI pipeline verify Angular interview code samples?**

**Level:** Advanced · [Topic chapter](questions/18-testing.md#q448)

Pin compatible dependencies, run the lockfile install, compile templates strictly, execute deterministic tests and validate docs links/IDs. Clearly identify code samples that are illustrative only versus compiled and tested.

[↑ Back to question index](#question-index)

### Q449

**A production error only occurs in an optimized build. What is your next step?**

**Level:** Scenario · [Topic chapter](questions/18-testing.md#q449)

Reproduce with a production-like build and configuration, preserve stack traces/source-map policy and inspect differences in lazy assets, minification and environment values. Add a regression that covers the actual failure condition.

[↑ Back to question index](#question-index)

### Q450

**How do you decide which Angular bugs require browser tests?**

**Level:** Advanced · [Topic chapter](questions/18-testing.md#q450)

If behavior depends on actual focus, layout, network/SSR or hydration integration, use browser-level coverage. Pure calculations, state transitions and validator rules generally benefit from faster unit tests.

[↑ Back to question index](#question-index)

## Answers · 19. Security, accessibility and internationalization

### Q451

**What is cross-site scripting?**

**Level:** Beginner · [Topic chapter](questions/19-security-accessibility.md#q451)

It is execution of attacker-controlled code in a trusted browser origin. Keep untrusted data in safe bindings, avoid unnecessary HTML injection, apply server validation and deploy suitable defense-in-depth policies.

[↑ Back to question index](#question-index)

### Q452

**How does Angular reduce injection risk in ordinary bindings?**

**Level:** Intermediate · [Topic chapter](questions/19-security-accessibility.md#q452)

It treats interpolation as text and sanitizes supported security contexts in template bindings. That does not make every URL, DOM operation, direct third-party library or backend endpoint automatically safe.

[↑ Back to question index](#question-index)

### Q453

**What is DomSanitizer used for?**

**Level:** Intermediate · [Topic chapter](questions/19-security-accessibility.md#q453)

It helps enforce context-specific trust handling for values used in sensitive bindings. Bypass methods declare that a value is trusted rather than sanitizing untrusted content; use them only after documented review.

[↑ Back to question index](#question-index)

### Q454

**A user pastes HTML containing an event handler into a comment. How should it be displayed?**

**Level:** Scenario · [Topic chapter](questions/19-security-accessibility.md#q454)

Render it as ordinary escaped text by default or use a reviewed HTML sanitization policy if rich text is required. Never bypass trust checks to make arbitrary user-generated markup display.

[↑ Back to question index](#question-index)

### Q455

**Why is an arbitrary script/resource URL especially risky?**

**Level:** Intermediate · [Topic chapter](questions/19-security-accessibility.md#q455)

It can load executable code into the application's trusted browser context. Restrict resource origins and reviewed allowlists; do not promise sanitization can turn an arbitrary code URL into safe executable code.

[↑ Back to question index](#question-index)

### Q456

**How does a Content Security Policy improve defense in depth?**

**Level:** Intermediate · [Topic chapter](questions/19-security-accessibility.md#q456)

It limits allowed sources and execution patterns, reducing impact of some injection attacks. Test a carefully scoped policy with Angular build/runtime needs and avoid broad unsafe exemptions without justification.

[↑ Back to question index](#question-index)

### Q457

**What are Trusted Types useful for?**

**Level:** Advanced · [Topic chapter](questions/19-security-accessibility.md#q457)

Where browser support and policy configuration permit, they restrict dangerous DOM sinks to approved type-producing policies. Combine them with safer bindings and review any policy creation to prevent treating all strings as trusted.

[↑ Back to question index](#question-index)

### Q458

**What is cross-site request forgery?**

**Level:** Intermediate · [Topic chapter](questions/19-security-accessibility.md#q458)

It abuses a browser's automatically sent credentials to make unintended requests from another origin. Use server-protected XSRF controls such as validated tokens and appropriate cookie policy, with frontend cooperation.

[↑ Back to question index](#question-index)

### Q459

**How does Angular's XSRF support relate to backend protection?**

**Level:** Intermediate · [Topic chapter](questions/19-security-accessibility.md#q459)

Angular's default interceptor reads the XSRF-TOKEN cookie and attaches an X-XSRF-TOKEN header to eligible mutating relative or same-origin requests; GET, HEAD and QUERY do not receive it. The token cookie must be readable to the client, unlike an HttpOnly session cookie. The server must issue and validate the token, and cross-origin clients require an explicit security design.

[↑ Back to question index](#question-index)

### Q460

**What is an HttpOnly cookie useful for?**

**Level:** Intermediate · [Topic chapter](questions/19-security-accessibility.md#q460)

It restricts JavaScript access to a cookie, reducing certain token theft paths. It remains subject to cookie rules and CSRF considerations; use secure transport and appropriate SameSite settings.

[↑ Back to question index](#question-index)

### Q461

**Why is frontend role checking insufficient for authorization?**

**Level:** Intermediate · [Topic chapter](questions/19-security-accessibility.md#q461)

A user controls their browser and can invoke backend endpoints without Angular. Backend authorization must enforce verified user/resource permissions for every protected operation.

[↑ Back to question index](#question-index)

### Q462

**A route guard redirects non-admin users, but a direct API request succeeds. What is the defect?**

**Level:** Scenario · [Topic chapter](questions/19-security-accessibility.md#q462)

Server authorization is missing or incorrect. Fix endpoint access control, test unauthorized resource requests and review affected data access; guard changes alone do not correct the vulnerability.

[↑ Back to question index](#question-index)

### Q463

**A GitHub demo contains a real payment API secret inside environment.ts. What should happen?**

**Level:** Scenario · [Topic chapter](questions/19-security-accessibility.md#q463)

Treat the secret as exposed; revoke/rotate it through authorized channels and remove it from public output/repo history as appropriate. Use backend secrets for privileged calls and reviewed public/demo configuration only.

[↑ Back to question index](#question-index)

### Q464

**What is semantic HTML's role in accessibility?**

**Level:** Intermediate · [Topic chapter](questions/19-security-accessibility.md#q464)

Native buttons, headings, landmarks and labeled controls supply well-tested keyboard and assistive semantics. Prefer them before creating div-based equivalents with custom ARIA and event handlers.

[↑ Back to question index](#question-index)

### Q465

**How is a keyboard focus trap useful in modals?**

**Level:** Intermediate · [Topic chapter](questions/19-security-accessibility.md#q465)

It keeps Tab navigation within a truly modal dialog while open, then returns focus appropriately after closure. Include Escape/close behavior and an accessible name; do not trap focus in ordinary nonmodal content.

[↑ Back to question index](#question-index)

### Q466

**How can an input receive an accessible name?**

**Level:** Intermediate · [Topic chapter](questions/19-security-accessibility.md#q466)

Connect a visible label through for/id or use an appropriate accessible naming technique. Placeholder text alone is not a reliable label and should not replace instructions.

[↑ Back to question index](#question-index)

### Q467

**What is aria-live appropriate for?**

**Level:** Intermediate · [Topic chapter](questions/19-security-accessibility.md#q467)

It announces meaningful status changes that might otherwise be missed by assistive technology. Keep announcements concise and rate-limited, especially for frequent updates such as search results.

[↑ Back to question index](#question-index)

### Q468

**Why preserve visible focus indicators?**

**Level:** Intermediate · [Topic chapter](questions/19-security-accessibility.md#q468)

They show keyboard users where actions occur and support orientation. Style them with adequate contrast rather than removing outlines without an equivalent accessible replacement.

[↑ Back to question index](#question-index)

### Q469

**What does internationalization mean for Angular templates?**

**Level:** Intermediate · [Topic chapter](questions/19-security-accessibility.md#q469)

It prepares text and locale-sensitive formatting to support multiple languages and regions. Use the documented i18n tooling, extraction and locale data rather than joining translated fragments manually.

[↑ Back to question index](#question-index)

### Q470

**How can localization change layout?**

**Level:** Intermediate · [Topic chapter](questions/19-security-accessibility.md#q470)

Translations may be longer, text direction may differ, and date/currency/number formats vary. Test long strings, narrow screens and RTL rather than assuming English visual dimensions.

[↑ Back to question index](#question-index)

### Q471

**Why avoid building translatable sentences from word fragments?**

**Level:** Intermediate · [Topic chapter](questions/19-security-accessibility.md#q471)

Languages differ in word order, plural and gender rules. Translate complete message units with appropriate placeholders and ICU-style variants using documented tooling.

[↑ Back to question index](#question-index)

### Q472

**A custom button works by clicking but not pressing Enter or Space. How do you fix it?**

**Level:** Scenario · [Topic chapter](questions/19-security-accessibility.md#q472)

Prefer a native button with proper type; implement custom keyboard semantics only when necessary and test focus, activation and disabled behavior across input methods.

[↑ Back to question index](#question-index)

### Q473

**A role-sensitive navigation hides links but still flashes admin content on initial load. What improvements are necessary?**

**Level:** Scenario · [Topic chapter](questions/19-security-accessibility.md#q473)

Start from an unknown-auth state and render authorized data only after verified identity/capability. Protect SSR responses and backend access; ensure cached and previous-session state cannot leak through during transition.

[↑ Back to question index](#question-index)

### Q474

**How should analytics event payloads be designed?**

**Level:** Advanced · [Topic chapter](questions/19-security-accessibility.md#q474)

Send only needed, consent-appropriate fields, avoid raw credentials/private answers or sensitive identifiers, and follow retention/access policy. Client events are untrusted measurements and should not be authoritative for financial or permission decisions.

[↑ Back to question index](#question-index)

### Q475

**How would you verify accessibility and security beyond one automated scanner?**

**Level:** Advanced · [Topic chapter](questions/19-security-accessibility.md#q475)

Use automated checks plus keyboard/screen-reader walkthroughs, threat modeling, authorization tests, content-policy review and realistic error handling. Scanners help detect symptoms but cannot certify every behavior or privacy boundary.

[↑ Back to question index](#question-index)

## Answers · 20. Modern Angular, migration and maintainability

### Q476

**What role do NgModules still have in an Angular interview?**

**Level:** Intermediate · [Topic chapter](questions/20-architecture-migrations.md#q476)

Legacy applications and some libraries use declarations, imports, exports and module providers. Explain their purpose and standalone interoperability; modern standalone-first architecture need not construct new NgModules for ordinary features.

[↑ Back to question index](#question-index)

### Q477

**What is the role of NgModule declarations?**

**Level:** Intermediate · [Topic chapter](questions/20-architecture-migrations.md#q477)

They associate non-standalone component/directive/pipe definitions with a module. Standalone definitions are imported rather than declared; declarations belong to an appropriate owner.

[↑ Back to question index](#question-index)

### Q478

**What is an NgModule export?**

**Level:** Intermediate · [Topic chapter](questions/20-architecture-migrations.md#q478)

It makes selected declarables visible to consumers that import the module. It is not equivalent to arbitrary JavaScript exports or application-wide provider registration.

[↑ Back to question index](#question-index)

### Q479

**What are CommonModule and BrowserModule associated with?**

**Level:** Intermediate · [Topic chapter](questions/20-architecture-migrations.md#q479)

CommonModule supplies common template declarables in older or module-based code; BrowserModule historically provides browser app bootstrap essentials in the root module. In standalone applications use granular imports/provider APIs rather than importing BrowserModule everywhere.

[↑ Back to question index](#question-index)

### Q480

**What was the purpose of forRoot/forChild patterns?**

**Level:** Intermediate · [Topic chapter](questions/20-architecture-migrations.md#q480)

They distinguished root provider configuration from additional declarations/child route registrations in module designs. Current provider functions often express these boundaries without relying on a module convention.

[↑ Back to question index](#question-index)

### Q481

**How may importProvidersFrom help migration?**

**Level:** Intermediate · [Topic chapter](questions/20-architecture-migrations.md#q481)

It extracts providers from compatible NgModule-based configurations into an environment provider context. It does not make all module template declarables visible; use proper imports separately.

[↑ Back to question index](#question-index)

### Q482

**How can NgModule-based apps migrate to standalone?**

**Level:** Intermediate · [Topic chapter](questions/20-architecture-migrations.md#q482)

Use official migration tooling in small reviewed steps, convert declarations/import scopes, move bootstrap providers and test routes, DI scopes and library integration. Keep working hybrid code during transition where useful.

[↑ Back to question index](#question-index)

### Q483

**How should old structural directives be migrated to modern control-flow syntax?**

**Level:** Intermediate · [Topic chapter](questions/20-architecture-migrations.md#q483)

Use the official control-flow migration where supported, inspect tracking expressions, alias scopes and template references, and verify behavior. Follow each installed version's deprecation/removal policy rather than applying a blanket claim to every release.

[↑ Back to question index](#question-index)

### Q484

**How can old decorator inputs migrate to signal inputs?**

**Level:** Intermediate · [Topic chapter](questions/20-architecture-migrations.md#q484)

Use migration tools where appropriate, change consumers to read signal values, and inspect any code that wrote to input properties directly. Preserve public aliases/transforms and template compatibility during rollout.

[↑ Back to question index](#question-index)

### Q485

**How should an Angular 19 project be upgraded to 22?**

**Level:** Intermediate · [Topic chapter](questions/20-architecture-migrations.md#q485)

Use the official Update Guide and step through individual major versions with compatible dependency ranges, migrations and tests. Do not simply overwrite package versions or resolve incompatible peers by forcing install.

[↑ Back to question index](#question-index)

### Q486

**Why should Angular and TypeScript upgrades be planned together?**

**Level:** Advanced · [Topic chapter](questions/20-architecture-migrations.md#q486)

The Angular compiler supports a finite TypeScript range; independent newest releases may not be compatible. Consult the official version matrix and dependency lockfiles, then validate strict compilation and tests.

[↑ Back to question index](#question-index)

### Q487

**What is a deprecated API versus a removed API?**

**Level:** Intermediate · [Topic chapter](questions/20-architecture-migrations.md#q487)

Deprecated means supported for a transition period subject to the documented policy; removed means it is no longer available. Plan migrations while the deprecated API works rather than waiting for an urgent breaking release.

[↑ Back to question index](#question-index)

### Q488

**How do experimental and developer-preview APIs differ from stable APIs?**

**Level:** Intermediate · [Topic chapter](questions/20-architecture-migrations.md#q488)

Preview features can change before normal compatibility expectations apply. Check their exact maturity for the target Angular release and isolate integrations so later revisions do not require pervasive rewrites.

[↑ Back to question index](#question-index)

### Q489

**What is a library public API file?**

**Level:** Intermediate · [Topic chapter](questions/20-architecture-migrations.md#q489)

It defines intended public exports that consumers can import and rely upon. Avoid coupling customers to deep internal paths; changing or removing a published API may require versioned migration.

[↑ Back to question index](#question-index)

### Q490

**Why declare Angular framework packages as library peer dependencies?**

**Level:** Intermediate · [Topic chapter](questions/20-architecture-migrations.md#q490)

A reusable library should normally use the host application's compatible Angular instance rather than bundle a conflicting framework copy. Peer constraints communicate supported ranges and should be tested.

[↑ Back to question index](#question-index)

### Q491

**What is partial compilation for published Angular libraries?**

**Level:** Intermediate · [Topic chapter](questions/20-architecture-migrations.md#q491)

It emits a stable intermediate form intended for the consuming Angular build to complete. Use official library packaging tooling and verify current compatibility guarantees when distributing through npm.

[↑ Back to question index](#question-index)

### Q492

**What is a feature-first project structure?**

**Level:** Intermediate · [Topic chapter](questions/20-architecture-migrations.md#q492)

Group related views, state, services, types and tests around feature boundaries rather than spreading every file into global component/service directories. Add shared infrastructure only after clear reuse needs emerge.

[↑ Back to question index](#question-index)

### Q493

**How can a typed service boundary avoid tight component coupling?**

**Level:** Intermediate · [Topic chapter](questions/20-architecture-migrations.md#q493)

Expose domain-oriented data and operations with explicit state/error contracts. Components render and initiate actions without depending on implementation details such as raw transport or storage decisions.

[↑ Back to question index](#question-index)

### Q494

**What is micro-frontend complexity that Angular teams should consider?**

**Level:** Advanced · [Topic chapter](questions/20-architecture-migrations.md#q494)

Independent deployment may help large teams but introduces shared dependency, versioning, routing, authentication and design consistency concerns. Use it only when organizational boundaries justify operational cost.

[↑ Back to question index](#question-index)

### Q495

**A shared library bundles a second Angular copy and injection misbehaves. What should you inspect?**

**Level:** Scenario · [Topic chapter](questions/20-architecture-migrations.md#q495)

Check peer dependency configuration, package build output and dependency resolution. Align compatible framework versions and public entry points rather than masking injector errors with duplicates.

[↑ Back to question index](#question-index)

### Q496

**A lazy feature imports every shared UI component through one barrel. What is the risk?**

**Level:** Scenario · [Topic chapter](questions/20-architecture-migrations.md#q496)

Broad exports or side effects may cause extra code to load or hide accidental dependency cycles. Inspect actual bundles, use focused public entry points and enforce feature dependency rules.

[↑ Back to question index](#question-index)

### Q497

**A migration removes ZoneJS but a unit test passes even though the browser UI is stale. Why?**

**Level:** Scenario · [Topic chapter](questions/20-architecture-migrations.md#q497)

Manual fixture detection may hide missing notification paths that production needs. Test interactions with actual scheduling and awaited stabilization, then migrate affected field updates to supported notifications.

[↑ Back to question index](#question-index)

### Q498

**How should GitHub contributions to a question bank be reviewed?**

**Level:** Advanced · [Topic chapter](questions/20-architecture-migrations.md#q498)

Check correctness against official docs and target versions, require a minimal reproducible example when claiming behavior, prevent duplicate/filler entries and clarify sources/license. Review changes to published answers as carefully as code.

[↑ Back to question index](#question-index)

### Q499

**An interviewer asks whether Angular is always better than React. What is a balanced answer?**

**Level:** Scenario · [Topic chapter](questions/20-architecture-migrations.md#q499)

Angular integrates a prescribed application stack and conventions; React provides a different UI model with many ecosystem choices. Match team experience, project requirements and maintenance needs, not framework loyalty.

[↑ Back to question index](#question-index)

### Q500

**How can a senior engineer prove a migrated Angular feature is production-ready?**

**Level:** Advanced · [Topic chapter](questions/20-architecture-migrations.md#q500)

Demonstrate compatible dependency versions, passing targeted and broad tests, measured bundle/runtime behavior, correct accessibility and security, deployment/rollback readiness and monitoring. Separate tested evidence from planned work.

[↑ Back to question index](#question-index)

## Answers · 21. Angular 22 deep dive and version-specific interview scenarios

### Q501

**Why did Angular 22 rename ChangeDetectionStrategy.Default to Eager?**

**Level:** Intermediate · [Topic chapter](questions/21-angular-22.md#q501)

The old name no longer describes the default selection, which is OnPush in v22. Eager explicitly opts into eager view checking; the deprecated Default alias remains for migration where supported.

[↑ Back to question index](#question-index)

### Q502

**After an Angular 22 upgrade, how do you evaluate a component that relies on eager checking?**

**Level:** Scenario · [Topic chapter](questions/21-angular-22.md#q502)

Review notification paths and migration changes, verify whether an explicit Eager strategy is still needed, then replace implicit field mutation assumptions with tracked state or proper scheduling. Test interactions rather than assuming every old component has changed behavior.

[↑ Back to question index](#question-index)

### Q503

**What does the Angular 22 Service decorator provide?**

**Level:** Intermediate · [Topic chapter](questions/21-angular-22.md#q503)

The Service decorator introduced in Angular 22 is a concise way to declare a service that is automatically provided at the root unless configured otherwise. It is designed for dependencies resolved with inject(); use Injectable for constructor injection or specialized metadata.

[↑ Back to question index](#question-index)

### Q504

**When should a service be declared autoProvided false?**

**Level:** Intermediate · [Topic chapter](questions/21-angular-22.md#q504)

When ownership requires manual registration at a route/component or other chosen provider boundary rather than a globally available singleton. Consumers must then actually have a compatible provider in scope.

[↑ Back to question index](#question-index)

### Q505

**What does injectAsync do for a rarely used feature?**

**Level:** Advanced · [Topic chapter](questions/21-angular-22.md#q505)

It lets a service loader defer code loading through a dynamic import. After loading, the dependency resolves through normal Angular DI; the service needs appropriate auto-provision and callers await its availability.

[↑ Back to question index](#question-index)

### Q506

**A PDF-export service is imported eagerly in another feature. What will happen to lazy loading it with injectAsync?**

**Level:** Scenario · [Topic chapter](questions/21-angular-22.md#q506)

The eager import may pull the code into an already loaded bundle, undermining the split. Inspect emitted chunks and actual network loads; isolate uncommon dependencies behind dynamic boundaries when appropriate.

[↑ Back to question index](#question-index)

### Q507

**What is prefetching an injectAsync dependency useful for?**

**Level:** Intermediate · [Topic chapter](questions/21-angular-22.md#q507)

It can start loading before the first feature invocation, balancing responsiveness against speculative downloads. A user action before the prefetch still needs to await the service; provide an error/pending UI.

[↑ Back to question index](#question-index)

### Q508

**How does the current @switch support multiple labels sharing one output?**

**Level:** Intermediate · [Topic chapter](questions/21-angular-22.md#q508)

Adjacent @case labels can represent several matching values that render one block, reducing repeated branch markup. Keep branch meaning clear and ensure an explicit fallback if external state can be unknown.

[↑ Back to question index](#question-index)

### Q509

**What is the purpose of @default never in a template switch?**

**Level:** Advanced · [Topic chapter](questions/21-angular-22.md#q509)

It lets template type checking enforce exhaustiveness over suitable union discriminants. Extending that union with a missing case can then become a compile failure; follow documented restrictions for function-call expressions and nested discriminants.

[↑ Back to question index](#question-index)

### Q510

**What is a benefit of spread expressions in Angular 22 templates?**

**Level:** Intermediate · [Topic chapter](questions/21-angular-22.md#q510)

An expression can construct an array or object from existing entries inline or spread arguments. Avoid repeatedly allocating large new structures in hot templates; derive or memoize expensive transformations.

[↑ Back to question index](#question-index)

### Q511

**When are inline arrow functions reasonable in Angular 22 templates?**

**Level:** Intermediate · [Topic chapter](questions/21-angular-22.md#q511)

A short event handler such as a signal update can be readable inline. Put domain rules, asynchronous orchestration and expensive operations in clearly named class functions for testability.

[↑ Back to question index](#question-index)

### Q512

**Why is host-directive deduplication relevant to composed design systems?**

**Level:** Intermediate · [Topic chapter](questions/21-angular-22.md#q512)

When a directive matches a host through multiple composition paths, Angular 22 avoids duplicate instances in the documented cases. Explicit template matching takes precedence; check input/output aliases and conflicts during migration.

[↑ Back to question index](#question-index)

### Q513

**What is a signal-form FieldTree?**

**Level:** Intermediate · [Topic chapter](questions/21-angular-22.md#q513)

It exposes a field structure corresponding to the writable signal model. Field state supports typed values and validation/interaction information; templates bind appropriate fields with the FormField directive.

[↑ Back to question index](#question-index)

### Q514

**How does a signal form's source of truth differ from that of FormGroup?**

**Level:** Intermediate · [Topic chapter](questions/21-angular-22.md#q514)

The signal form is centered on the application-owned writable signal and a validation schema, while reactive forms maintain a control tree with value/status methods. Pick according to integration and lifecycle needs.

[↑ Back to question index](#question-index)

### Q515

**What benefit does signal-form submit coordination provide?**

**Level:** Intermediate · [Topic chapter](questions/21-angular-22.md#q515)

Its documented submit helper coordinates submission behavior and can reject a competing submit while one is active. Still enforce backend idempotency and authorization for any consequential operation.

[↑ Back to question index](#question-index)

### Q516

**What is Angular Aria in version 22 useful for?**

**Level:** Intermediate · [Topic chapter](questions/21-angular-22.md#q516)

It offers stable headless accessibility behavior primitives for common interaction patterns, such as listboxes and trees. The app still owns styling, content and meaningful usability testing; primitives are not a blanket compliance guarantee.

[↑ Back to question index](#question-index)

### Q517

**What differentiates HttpResource from creating an ordinary HttpClient GET observable?**

**Level:** Intermediate · [Topic chapter](questions/21-angular-22.md#q517)

HttpResource uses tracked request inputs to expose response, loading and error as signals through the resource model. Ordinary HttpClient returns an observable whose subscription/lifecycle the caller controls.

[↑ Back to question index](#question-index)

### Q518

**Why is resource intended primarily for reads?**

**Level:** Intermediate · [Topic chapter](questions/21-angular-22.md#q518)

Its cancellation lifecycle may abort obsolete work when inputs change or ownership is destroyed. That suits changing queries, but a mutation with required completion should use deliberate write orchestration and backend consistency controls.

[↑ Back to question index](#question-index)

### Q519

**What is rxResource useful for?**

**Level:** Intermediate · [Topic chapter](questions/21-angular-22.md#q519)

It offers the resource model with an RxJS-based loader, allowing existing observable-oriented service contracts to feed signal-based views. It is stable in Angular 22 along with resource and httpResource.

[↑ Back to question index](#question-index)

### Q520

**A resource's value throws while rendering its failed state. What should be changed?**

**Level:** Scenario · [Topic chapter](questions/21-angular-22.md#q520)

Check error and value availability through the resource's public status/hasValue APIs before reading the value in a template or computed expression. Render an intentional recovery branch rather than assuming a result exists after every completion.

[↑ Back to question index](#question-index)

### Q521

**What error categories does a template @boundary cover?**

**Level:** Advanced · [Topic chapter](questions/21-angular-22.md#q521)

The documented developer-preview API catches certain errors during rendering and change detection of child views. It is not a universal try/catch for unrelated asynchronous failures or arbitrary projected content.

[↑ Back to question index](#question-index)

### Q522

**What is the purpose of router error boundaries in Angular 22.3?**

**Level:** Advanced · [Topic chapter](questions/21-angular-22.md#q522)

The developer-preview router feature can isolate route rendering/activation failures into a configured fallback component. Treat preview behavior as version-specific and test nested outlets, retry and navigation before adopting it broadly.

[↑ Back to question index](#question-index)

### Q523

**A custom RouteReuseStrategy discards an opaque handle. What public API should be considered?**

**Level:** Scenario · [Topic chapter](questions/21-angular-22.md#q523)

Use the documented destroyDetachedRouteHandle utility when disposing cached handles rather than relying on private casts to retrieve component references. Track cache policies and provider teardown explicitly.

[↑ Back to question index](#question-index)

### Q524

**How should teams evaluate experimental platform navigation in Angular 22?**

**Level:** Advanced · [Topic chapter](questions/21-angular-22.md#q524)

It integrates with the browser Navigation API through an opt-in feature. Check browser support, history/scroll restoration, accessibility announcements and router behavior before using it; experimental features may change.

[↑ Back to question index](#question-index)

### Q525

**Why should a legacy webpack builder migration not be conflated with a TypeScript 7 migration?**

**Level:** Advanced · [Topic chapter](questions/21-angular-22.md#q525)

Angular 22 has deprecated older webpack-related builder paths; moving to the supported application builder has its own steps. TypeScript 7 compatibility work follows a separate compiler/tooling plan and does not override Angular 22's published compatibility range.

[↑ Back to question index](#question-index)

<!-- SAME-PAGE:ANSWERS:END -->
