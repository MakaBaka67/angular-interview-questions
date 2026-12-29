# 03. Components, lifecycle and composition

[Return to index](../README.md) · 25 questions

Official reading: [components](https://angular.dev/guide/components) · [lifecycle](https://angular.dev/guide/components/lifecycle) · [inputs](https://angular.dev/guide/components/inputs) · [outputs](https://angular.dev/guide/components/outputs)

<!-- VISUAL:START -->

## Visual architecture: Component Lifecycle Order

```mermaid
flowchart LR
  A["constructor"] --> B["ngOnChanges"]
  B --> C["ngOnInit"]
  C --> D["afterNextRender"]
  D --> E["ngOnDestroy / DestroyRef"]
```

## Quick comparison cheat sheet

| Hook / API | Runs When | Typical Use |
|---|---|---|
| `constructor` | Class instantiation | `inject()` dependencies |
| `ngOnInit` | After first input binding | Initial component setup |
| `afterNextRender` | Browser DOM committed once | Third-party DOM/chart libs |
<!-- VISUAL:END -->

<a name="q051"></a>

### 051. How does a parent provide values to a child component?

**Beginner**

**English:** Bind its input property in the parent template. The child declares an input contract; it should treat incoming objects as owned by the parent unless the API explicitly describes mutable shared state.

<!-- DEPTH:EN:START -->

**In practice:** Define a typed input and output contract so the parent remains the source of truth. Avoid deeply mutating an object that other components still reference.

<!-- DEPTH:EN:END -->

**Practical example (exercise excerpt)**

```html
<app-card [title]="course.title" (picked)="selected.set($event)" />
```

**Expected behavior:** The parent supplies the title and reacts to the child's typed event. See [compiled component](../examples/components.ts).

**Hinglish:** Parent template mein child input bind karta hai. Child ko value read karni chahiye; shared mutable contract na ho to parent ke object ko directly badalna galat hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Typed input/output se parent source of truth banta hai; shared object child mein mutate mat karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Parent data bhejta hai aur picked event par selection set karta hai.

<a name="q052"></a>

### 052. How does a child announce an event?

**Beginner**

**English:** Declare an output, emit a meaningful value and let the parent choose how to react. Output events are component API contracts, not native DOM events that bubble automatically.

<!-- DEPTH:EN:START -->

**In practice:** Emit a selected ID or intentional event rather than leaking the child component instance. Output naming should describe meaning, not mimic an unrelated DOM event.

<!-- DEPTH:EN:END -->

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

<!-- DEPTH:HI:START -->

**Aur samjho:** Output mein selected ID jaise meaningful data bhejo, child instance expose mat karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Child output se ID bhejta hai; parent handler decide karta hai.

<a name="q053"></a>

### 053. What is a signal-based input?

**Intermediate**

**English:** The input function defines a read-only signal whose value Angular updates from a bound consumer. Read it with parentheses, and use a computed signal to transform or combine it.

<!-- DEPTH:EN:START -->

**In practice:** Read input signals inside a computed or the template so Angular tracks changes. They are not writable from the receiving component.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
import { Component, computed, input } from '@angular/core';

@Component({ selector: 'app-label', template: '{{ upper() }}' })
export class Label {
  title = input.required<string>();
  upper = computed(() => this.title().toUpperCase());
}
```

**Expected behavior:** A bound title of Angular renders ANGULAR; a required input has to be supplied by its consumer. [Strict-template compiled companion](../examples/bilingual-snippets.ts).

**Hinglish:** input() read-only signal input banata hai jise Angular parent binding se update karta hai. Value ko inputName() se padho aur combined value computed mein nikalo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Input signal ko computed/template mein read karo; child uspar set nahi kar sakta.

<!-- DEPTH:HI:END -->

**Example samjho:** Parent ka title badle to computed display update hota hai.

<a name="q054"></a>

### 054. How does input.required differ from an optional input?

**Intermediate**

**English:** It requires a consumer to supply a binding, enabling template diagnostics and a nonoptional inferred signal type. Do not read it prematurely during class construction before Angular has set the value.

<!-- DEPTH:EN:START -->

**In practice:** Required means callers must bind the value; it does not guarantee it exists during construction. Read it after initialization or in a lazy computed/template.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
// Component members
name = input.required<string>();
city = input('Delhi');
```

**Expected behavior:** Name must be bound; city has a default.

**Hinglish:** input.required binding mandatory karta hai aur nonoptional inferred signal deta hai. Initial constructor mein input padhne se pehle Angular ne value set ki hai ya nahi, dhyaan rakho.

<!-- DEPTH:HI:START -->

**Aur samjho:** Required input mandatory binding hai, constructor ke time value available hona guaranteed nahi.

<!-- DEPTH:HI:END -->

**Example samjho:** name binding mandatory hai, city optional default Delhi.

<a name="q055"></a>

### 055. What are input transforms?

**Intermediate**

**English:** A transform normalizes incoming values when Angular writes the input. Keep it pure and statically analyzable, for instance coercing a boolean or parsing an accepted value shape.

<!-- DEPTH:EN:START -->

**In practice:** Coercion prevents different consumers interpreting the same input differently. Transform inputs when Angular sets them, not through side-effectful asynchronous operations.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
// Component member; import booleanAttribute from @angular/core
active = input(false, { transform: booleanAttribute });
```

**Expected behavior:** An empty active attribute becomes true; the string false becomes false.

**Hinglish:** Input transform binding se aayi value normalize karta hai, jaise boolean coercion. Transform pure aur statically analyzable ho; usmein side effect mat rakho.

<!-- DEPTH:HI:START -->

**Aur samjho:** Transform pure value normalization ke liye hai, network call/side effect ke liye nahi.

<!-- DEPTH:HI:END -->

**Example samjho:** Transform input ko boolean mein normalize karta hai.

<a name="q056"></a>

### 056. How does output() compare with EventEmitter?

**Intermediate**

**English:** output() declares a typed component output reference, while traditional decorator-based EventEmitter still exists for older code. Do not use EventEmitter as an application-wide event bus; use an explicit RxJS or state API.

<!-- DEPTH:EN:START -->

**In practice:** Choose output() for modern standalone components; decorator outputs are still encountered in older repositories. Neither is a replacement for shared application event streams.

<!-- DEPTH:EN:END -->

**Hinglish:** output() typed output reference deta hai, traditional @Output EventEmitter legacy code mein milta hai. App-wide event bus ke liye service ya RxJS API use karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Modern component mein output use karo; app-wide event bus ke liye explicit service/RxJS rakho.

<!-- DEPTH:HI:END -->

<a name="q057"></a>

### 057. What does model() provide?

**Intermediate**

**English:** A model input exposes writable signal state and a matching change output for two-way binding. It works well for truly controlled values; a child should not silently mutate unrelated parent state.

<!-- DEPTH:EN:START -->

**In practice:** A model input is appropriate for a value naturally controlled by parent and child, such as a stepper count. For business commands, explicit outputs are clearer.

<!-- DEPTH:EN:END -->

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

**Expected behavior:** Clicking + changes the child's model and the parent's matching bound signal/property. See [compiled rating example](../examples/components.ts). [Strict-template compiled companion](../examples/bilingual-snippets.ts).

**Hinglish:** model() writable signal input aur matching change output together deta hai. Two-way controlled component mein suitable hai, unrelated parent state modify karne ke liye nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Stepper count two-way model se sync ho sakta hai; complex business event output se express karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Dono taraf count sync hota hai.

<a name="q058"></a>

### 058. When is the constructor invoked compared to ngOnInit?

**Intermediate**

**English:** The constructor initializes the instance and injected dependencies; ngOnInit runs once when initial inputs have been set. Avoid accessing input-dependent values in constructor initializers.

<!-- DEPTH:EN:START -->

**In practice:** Constructor receives injected dependencies while ngOnInit runs after the first bound inputs are available. Avoid reading required input values while constructing the class.

<!-- DEPTH:EN:END -->

**Hinglish:** Constructor instance aur DI setup ke liye hai. ngOnInit initial inputs set hone ke baad ek baar run hota hai; input-dependent logic constructor mein prematurely mat chalao.

<!-- DEPTH:HI:START -->

**Aur samjho:** Constructor DI setup ke liye, ngOnInit bound inputs ke baad; required input early mat padho.

<!-- DEPTH:HI:END -->

<a name="q059"></a>

### 059. What information can ngOnChanges expose?

**Intermediate**

**English:** It receives SimpleChanges for changed inputs with previous/current values and firstChange information. It does not automatically observe mutation inside an object when its bound reference stays the same.

<!-- DEPTH:EN:START -->

**In practice:** Use changes to compare previous/current values and detect first initialization. Prefer a computed for simple derived signal inputs rather than manually mirroring state.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
ngOnChanges(changes: SimpleChanges) {
  if (changes['title']) console.log(changes['title'].previousValue);
}
```

**Expected behavior:** A changed title records its earlier value in the lifecycle hook.

**Hinglish:** ngOnChanges changed input ka previous/current value aur firstChange deta hai. Same reference ke nested object ko mutate karne par automatic deep comparison nahi hota.

<!-- DEPTH:HI:START -->

**Aur samjho:** ngOnChanges previous/current value batata hai; derived state computed mein better hai.

<!-- DEPTH:HI:END -->

**Example samjho:** ngOnChanges mein previous aur current value milti hai.

<a name="q060"></a>

### 060. When would ngDoCheck be appropriate?

**Intermediate**

**English:** It allows custom checks during change detection when needed by legacy integration. Because it can run often, prefer clear signal or immutable input updates rather than embedding expensive comparison logic in it.

<!-- DEPTH:EN:START -->

**In practice:** Custom checking is useful only for unusual mutable external integration where ordinary signal or input notifications are unavailable. Frequent ngDoCheck can be expensive.

<!-- DEPTH:EN:END -->

**Hinglish:** ngDoCheck custom checking integration ke liye use ho sakta hai. Frequently run hota hai, isliye heavy comparisons ki jagah supported signals ya immutable inputs prefer karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** ngDoCheck rare external mutation case mein useful, regular data flow ke liye signal/immutable updates use karo.

<!-- DEPTH:HI:END -->

<a name="q061"></a>

### 061. What is a view query?

**Intermediate**

**English:** It finds elements, directives or components declared in the component's own template. Modern signal queries update when matching views change; decorator queries have lifecycle timing that must be respected.

<!-- DEPTH:EN:START -->

**In practice:** A view query accesses elements or component instances in the component's own rendered template. Queries may be absent when a conditional block is not rendered.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
// Query member in a component with #search template reference
search = viewChild<ElementRef<HTMLInputElement>>('search');
```

**Expected behavior:** The query is undefined until the matching view element is available.

**Hinglish:** View query apne component template ke element, directive ya child ko locate karti hai. Signal queries matching view badalne par update hoti hain; decorator query ki timing samjho.

<!-- DEPTH:HI:START -->

**Aur samjho:** ViewChild own template ka element find karta hai; @if false ho to query missing ho sakti hai.

<!-- DEPTH:HI:END -->

**Example samjho:** View query apne template ke element ko find karti hai.

<a name="q062"></a>

### 062. How does a content query differ from a view query?

**Intermediate**

**English:** A content query searches projected content supplied by a consumer, whereas a view query searches within the declaring component's view. Encapsulation prevents arbitrary searching across nested component views.

<!-- DEPTH:EN:START -->

**In practice:** A projected heading belongs to the component's content, not its owned view. Choose the query matching where the node is declared.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
// Child component content query
heading = contentChild(HeadingComponent);
```

**Expected behavior:** The query finds projected heading content, not a heading inside the child's own view.

**Hinglish:** Content query consumer se projected content mein search karti hai. View query component ke apne template mein search karti hai; nested component boundaries arbitrarily cross nahi hoti.

<!-- DEPTH:HI:START -->

**Aur samjho:** Projected node content query se milta hai, child ke own template ka node view query se.

<!-- DEPTH:HI:END -->

**Example samjho:** Projected content ka query contentChild se hota hai.

<a name="q063"></a>

### 063. What is ngAfterViewInit used for?

**Intermediate**

**English:** It is called once after the component's view initializes. Use it to coordinate with initialized view children, but avoid writes that change already-checked template values in that same detection pass.

<!-- DEPTH:EN:START -->

**In practice:** Use ngAfterViewInit for initial view query availability, but modifying checked bindings immediately can cause development-mode errors. Prefer render callbacks for DOM-specific work.

<!-- DEPTH:EN:END -->

**Hinglish:** ngAfterViewInit apna view initialize hone ke baad ek baar run hota hai. View child integration kar sakte ho, par same pass mein already-checked binding ko badalne se error aa sakta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** View init ke baad query available hoti hai; checked binding mutate karne se error aa sakta hai.

<!-- DEPTH:HI:END -->

<a name="q064"></a>

### 064. What is ngAfterContentInit used for?

**Intermediate**

**English:** It runs once after projected content initialization; content queries are available by this stage. Use it for content-dependent integration rather than generic data fetching.

<!-- DEPTH:EN:START -->

**In practice:** Content queries become available when projected content is initialized. Do not use that moment to rewrite parent-owned state unexpectedly.

<!-- DEPTH:EN:END -->

**Hinglish:** ngAfterContentInit projected content initialize hone par ek baar run hota hai. Content query dependent behavior ke liye useful hai, general API fetch ke liye default hook nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Projected content initialize hone par content query read karo, parent data side effect se na badlo.

<!-- DEPTH:HI:END -->

<a name="q065"></a>

### 065. What does ngOnDestroy handle?

**Intermediate**

**English:** It runs as Angular destroys the instance. Release non-Angular resources, timers and manual subscriptions; DestroyRef offers scope-bound cleanup registration closer to setup code.

<!-- DEPTH:EN:START -->

**In practice:** Clean up subscriptions, observer registrations and timers when a component is destroyed. DestroyRef or takeUntilDestroyed expresses the lifetime directly.

<!-- DEPTH:EN:END -->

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

<!-- DEPTH:HI:START -->

**Aur samjho:** Component destroy par timer, subscriptions aur listeners cleanup karo; DestroyRef lifetime clear rakhta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** Scope khatam hone par owned resource cancel hota hai.

<a name="q066"></a>

### 066. What do afterNextRender and afterEveryRender allow?

**Advanced**

**English:** They schedule browser-side callbacks after Angular's rendering work. They do not execute during server rendering or prerendering, and rendering completion alone does not prove a particular deferred component has hydrated. Use the read/write phases for layout, and consider afterRenderEffect for reactive DOM integrations.

<!-- DEPTH:EN:START -->

**In practice:** Render callbacks let DOM-dependent measurements wait for rendering and coordinate writes/reads. They do not run during SSR, so keep server-safe initialization separate.

<!-- DEPTH:EN:END -->

**Hinglish:** afterNextRender/afterEveryRender browser ke rendering ke baad callbacks dete hain; SSR mein nahi chalte. Hydration complete maan lena galat hoga; DOM reads/writes aur reactive integration carefully plan karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** DOM measurement render ke baad karo; SSR mein callbacks nahi chalte.

<!-- DEPTH:HI:END -->

<a name="q067"></a>

### 067. How should DOM-dependent libraries be integrated with a component?

**Advanced**

**English:** Initialize on browser render when the target exists, update via explicit inputs, and dispose in DestroyRef. Keep the dependency out of server evaluation paths and ensure repeated mount/unmount does not duplicate listeners.

<!-- DEPTH:EN:START -->

**In practice:** Initialize external widgets only after their host exists, update them through documented APIs, and dispose their callbacks on destroy. Keep global DOM reads out of server execution.

<!-- DEPTH:EN:END -->

**Hinglish:** DOM widget ko browser mein target ready hone par initialize karo. Inputs se update aur DestroyRef se teardown karo; browser-only import server par evaluate nahi hona chahiye.

<!-- DEPTH:HI:START -->

**Aur samjho:** Third-party widget host render ke baad initialize aur destroy par dispose karo.

<!-- DEPTH:HI:END -->

<a name="q068"></a>

### 068. What is multi-slot content projection?

**Beginner**

**English:** ng-content selectors assign supplied nodes to specific projection slots, such as header and body. Angular processes projection at compile time; it is not the same as dynamically inserting an arbitrary template.

<!-- DEPTH:EN:START -->

**In practice:** Slots enable a reusable card layout without prescribing consumer content. Give slot selectors predictable names and document the default slot.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<header><ng-content select="[card-title]" /></header>
<main><ng-content /></main>
```

**Expected behavior:** Nodes marked card-title enter the header; the rest enter the default slot.

**Hinglish:** ng-content ke selectors projected header/body jaise alag slots mein nodes baant sakte hain. Projection compile-time mechanism hai, arbitrary runtime template insertion nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Named content projection se card layout reusable rehta hai, consumer heading/body supply karta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** Selected content header mein, baki default slot mein jata hai.

<a name="q069"></a>

### 069. How can a component offer a custom rendering slot?

**Intermediate**

**English:** Accept or query a TemplateRef and render it through NgTemplateOutlet with a documented context. This lets consumers provide a view while the wrapper owns list layout and behavior.

<!-- DEPTH:EN:START -->

**In practice:** A TemplateRef with an explicit context gives consumers precise rendering control while the parent maintains item identity and row behavior.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<ng-container
  [ngTemplateOutlet]="rowTemplate"
  [ngTemplateOutletContext]="{ $implicit: item }"
/>
```

**Expected behavior:** The consumer's TemplateRef renders with item as its implicit context.

**Hinglish:** TemplateRef accept ya query karo, phir NgTemplateOutlet se typed/documented context do. Wrapper layout manage karega aur consumer custom row/slot markup dega.

<!-- DEPTH:HI:START -->

**Aur samjho:** TemplateRef se custom row render hoti hai, parent item data aur behavior control karta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** Custom row template item context ke saath render hota hai.

<a name="q070"></a>

### 070. When would dynamic component creation be useful?

**Intermediate**

**English:** A dashboard may need a different component for each approved widget type. Use the public dynamic creation API with an injector and explicit input updates; avoid dynamically evaluating arbitrary component code.

<!-- DEPTH:EN:START -->

**In practice:** Dynamic creation is useful for runtime-selected widgets or dialogs; track the ComponentRef and use setInput rather than mutating fields. Dispose it when its lifetime ends.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
// Inside a component; outlet is a ViewContainerRef
const ref = this.outlet.createComponent(NoticeComponent);
ref.setInput('message', 'Saved');
```

**Expected behavior:** Angular creates a dynamic component and sets its declared input.

**Hinglish:** Dashboard mein approved widget type ke hisaab se dynamic component create karna useful hai. Public creation API, injector aur explicit input use karo; arbitrary supplied code run mat karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Dynamic component ka ref track karo, setInput aur destroy sahi lifecycle se handle karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Container mein component create karke input set karte hain.

<a name="q071"></a>

### 071. How does style encapsulation affect a component?

**Intermediate**

**English:** Emulated encapsulation scopes selectors using generated markers. Shadow DOM uses browser boundaries when selected; none makes styles global. Global styles, inherited properties and specificity still matter.

<!-- DEPTH:EN:START -->

**In practice:** Use component styles locally unless intentional global styling is required. Shadow DOM and emulated encapsulation differ in how external styles and inherited properties interact.

<!-- DEPTH:EN:END -->

**Hinglish:** Emulated encapsulation generated markers se style scope karta hai. Shadow DOM browser boundary use karta hai, None global styles deta hai; inheritance aur specificity phir bhi matter karte hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** Encapsulation styling boundaries deta hai; global design tokens ke liye intentional inheritance use karo.

<!-- DEPTH:HI:END -->

<a name="q072"></a>

### 072. A component mutates an input array and the parent unexpectedly changes. How would you fix it?

**Scenario**

**English:** Expose an immutable input contract and compute a new array on user action, then emit the requested change. Parent state remains the authority; test that original items are not mutated.

<!-- DEPTH:EN:START -->

**In practice:** Emit the requested change and let the owner replace the array. An immutable update prevents siblings observing accidental shared mutation and works with OnPush.

<!-- DEPTH:EN:END -->

**Hinglish:** Child parent input array mutate kar raha hai to immutable contract rakho. Nayi array calculate karke change emit karo aur test karo ki original unchanged hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Child event emit kare, parent array copy update kare; sibling side effects avoid hote hain.

<!-- DEPTH:HI:END -->

<a name="q073"></a>

### 073. A dialog remains subscribed after being closed. What is the likely issue?

**Scenario**

**English:** A manual subscription outlives the component. Bind it to DestroyRef through takeUntilDestroyed or use the async pipe where appropriate; also tear down event listeners and timers owned by the dialog.

<!-- DEPTH:EN:START -->

**In practice:** Tie subscriptions to the dialog's lifecycle rather than a root service or unbounded timer. Closing the dialog should release every owned resource.

<!-- DEPTH:EN:END -->

**Hinglish:** Dialog close ke baad subscription active hai to ownership/lifecycle check karo. takeUntilDestroyed ya AsyncPipe use karo; independent event listeners aur timers bhi release karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Dialog close par uske subscriptions, observers aur timers terminate karo; reopen par duplicate listeners nahi rehne chahiye.

<!-- DEPTH:HI:END -->

<a name="q074"></a>

### 074. A child output never reaches the parent. What would you check?

**Scenario**

**English:** Verify the exact output name and parent event binding, ensure emit occurs, and inspect whether the child is a different rendered instance. Angular outputs do not bubble through arbitrary DOM ancestors.

<!-- DEPTH:EN:START -->

**In practice:** Check exact output name and alias, whether the defining component is instantiated, and that parent listens on the correct selector. Outputs do not automatically bubble through wrappers.

<!-- DEPTH:EN:END -->

**Hinglish:** Output event nahi mil raha ho to exact binding name, emit call aur actual rendered instance check karo. DOM ancestors tak automatic bubbling expect mat karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Output binding ka naam, component instance aur wrapper forwarding check karo; native event bubbling assume mat karo.

<!-- DEPTH:HI:END -->

<a name="q075"></a>

### 075. What makes a component API suitable for a shared design library?

**Advanced**

**English:** Prefer explicit typed inputs, meaningful outputs, controlled state, accessibility contracts, predictable styling and a small stable surface. Include examples and tests for expected consumer behavior, not internal implementation.

<!-- DEPTH:EN:START -->

**In practice:** A design component should have a focused typed contract, semantic markup, predictable accessibility and configurable styling, without assumptions about application services.

<!-- DEPTH:EN:END -->

**Hinglish:** Shared component API mein typed inputs, meaningful outputs, controlled state, accessibility aur predictable styling honi chahiye. Test consumer behavior ko karo, private implementation ko nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Shared component focused API, accessible semantics aur styling options rakhe; app-specific services depend na kare.

<!-- DEPTH:HI:END -->
