# 03. Components, lifecycle and composition

[Return to index](../README.md) · 25 questions

Official reading: [components](https://angular.dev/guide/components) · [lifecycle](https://angular.dev/guide/components/lifecycle) · [inputs](https://angular.dev/guide/components/inputs) · [outputs](https://angular.dev/guide/components/outputs)

<a name="q051"></a>

### 051. How does a parent provide values to a child component?

**Beginner**

**English:** Bind its input property in the parent template. The child declares an input contract; it should treat incoming objects as owned by the parent unless the API explicitly describes mutable shared state.

**Practical example (exercise excerpt)**

```html
<app-card [title]="course.title" (picked)="selected.set($event)" />
```

**Expected behavior:** The parent supplies the title and reacts to the child's typed event. See [compiled component](../examples/components.ts).

**Hinglish:** Parent template mein child input bind karta hai. Child ko value read karni chahiye; shared mutable contract na ho to parent ke object ko directly badalna galat hai.

**Example samjho:** Parent data bhejta hai aur picked event par selection set karta hai.

<a name="q052"></a>

### 052. How does a child announce an event?

**Beginner**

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

<a name="q053"></a>

### 053. What is a signal-based input?

**Intermediate**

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

**Expected behavior:** A bound title of Angular renders ANGULAR; a required input has to be supplied by its consumer. [Strict-template compiled companion](../examples/bilingual-snippets.ts).

**Hinglish:** input() read-only signal input banata hai jise Angular parent binding se update karta hai. Value ko inputName() se padho aur combined value computed mein nikalo.

**Example samjho:** Parent ka title badle to computed display update hota hai.

<a name="q054"></a>

### 054. How does input.required differ from an optional input?

**Intermediate**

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

<a name="q055"></a>

### 055. What are input transforms?

**Intermediate**

**English:** A transform normalizes incoming values when Angular writes the input. Keep it pure and statically analyzable, for instance coercing a boolean or parsing an accepted value shape.

**Practical example (illustrative excerpt)**

```typescript
// Component member; import booleanAttribute from @angular/core
active = input(false, { transform: booleanAttribute });
```

**Expected behavior:** An empty active attribute becomes true; the string false becomes false.

**Hinglish:** Input transform binding se aayi value normalize karta hai, jaise boolean coercion. Transform pure aur statically analyzable ho; usmein side effect mat rakho.

**Example samjho:** Transform input ko boolean mein normalize karta hai.

<a name="q056"></a>

### 056. How does output() compare with EventEmitter?

**Intermediate**

**English:** output() declares a typed component output reference, while traditional decorator-based EventEmitter still exists for older code. Do not use EventEmitter as an application-wide event bus; use an explicit RxJS or state API.

**Hinglish:** output() typed output reference deta hai, traditional @Output EventEmitter legacy code mein milta hai. App-wide event bus ke liye service ya RxJS API use karo.

<a name="q057"></a>

### 057. What does model() provide?

**Intermediate**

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

**Expected behavior:** Clicking + changes the child's model and the parent's matching bound signal/property. See [compiled rating example](../examples/components.ts). [Strict-template compiled companion](../examples/bilingual-snippets.ts).

**Hinglish:** model() writable signal input aur matching change output together deta hai. Two-way controlled component mein suitable hai, unrelated parent state modify karne ke liye nahi.

**Example samjho:** Dono taraf count sync hota hai.

<a name="q058"></a>

### 058. When is the constructor invoked compared to ngOnInit?

**Intermediate**

**English:** The constructor initializes the instance and injected dependencies; ngOnInit runs once when initial inputs have been set. Avoid accessing input-dependent values in constructor initializers.

**Hinglish:** Constructor instance aur DI setup ke liye hai. ngOnInit initial inputs set hone ke baad ek baar run hota hai; input-dependent logic constructor mein prematurely mat chalao.

<a name="q059"></a>

### 059. What information can ngOnChanges expose?

**Intermediate**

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

<a name="q060"></a>

### 060. When would ngDoCheck be appropriate?

**Intermediate**

**English:** It allows custom checks during change detection when needed by legacy integration. Because it can run often, prefer clear signal or immutable input updates rather than embedding expensive comparison logic in it.

**Hinglish:** ngDoCheck custom checking integration ke liye use ho sakta hai. Frequently run hota hai, isliye heavy comparisons ki jagah supported signals ya immutable inputs prefer karo.

<a name="q061"></a>

### 061. What is a view query?

**Intermediate**

**English:** It finds elements, directives or components declared in the component's own template. Modern signal queries update when matching views change; decorator queries have lifecycle timing that must be respected.

**Practical example (illustrative excerpt)**

```typescript
// Query member in a component with #search template reference
search = viewChild<ElementRef<HTMLInputElement>>('search');
```

**Expected behavior:** The query is undefined until the matching view element is available.

**Hinglish:** View query apne component template ke element, directive ya child ko locate karti hai. Signal queries matching view badalne par update hoti hain; decorator query ki timing samjho.

**Example samjho:** View query apne template ke element ko find karti hai.

<a name="q062"></a>

### 062. How does a content query differ from a view query?

**Intermediate**

**English:** A content query searches projected content supplied by a consumer, whereas a view query searches within the declaring component's view. Encapsulation prevents arbitrary searching across nested component views.

**Practical example (illustrative excerpt)**

```typescript
// Child component content query
heading = contentChild(HeadingComponent);
```

**Expected behavior:** The query finds projected heading content, not a heading inside the child's own view.

**Hinglish:** Content query consumer se projected content mein search karti hai. View query component ke apne template mein search karti hai; nested component boundaries arbitrarily cross nahi hoti.

**Example samjho:** Projected content ka query contentChild se hota hai.

<a name="q063"></a>

### 063. What is ngAfterViewInit used for?

**Intermediate**

**English:** It is called once after the component's view initializes. Use it to coordinate with initialized view children, but avoid writes that change already-checked template values in that same detection pass.

**Hinglish:** ngAfterViewInit apna view initialize hone ke baad ek baar run hota hai. View child integration kar sakte ho, par same pass mein already-checked binding ko badalne se error aa sakta hai.

<a name="q064"></a>

### 064. What is ngAfterContentInit used for?

**Intermediate**

**English:** It runs once after projected content initialization; content queries are available by this stage. Use it for content-dependent integration rather than generic data fetching.

**Hinglish:** ngAfterContentInit projected content initialize hone par ek baar run hota hai. Content query dependent behavior ke liye useful hai, general API fetch ke liye default hook nahi.

<a name="q065"></a>

### 065. What does ngOnDestroy handle?

**Intermediate**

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

<a name="q066"></a>

### 066. What do afterNextRender and afterEveryRender allow?

**Advanced**

**English:** They schedule browser-side callbacks after Angular's rendering work. They do not execute during server rendering or prerendering, and rendering completion alone does not prove a particular deferred component has hydrated. Use the read/write phases for layout, and consider afterRenderEffect for reactive DOM integrations.

**Hinglish:** afterNextRender/afterEveryRender browser ke rendering ke baad callbacks dete hain; SSR mein nahi chalte. Hydration complete maan lena galat hoga; DOM reads/writes aur reactive integration carefully plan karo.

<a name="q067"></a>

### 067. How should DOM-dependent libraries be integrated with a component?

**Advanced**

**English:** Initialize on browser render when the target exists, update via explicit inputs, and dispose in DestroyRef. Keep the dependency out of server evaluation paths and ensure repeated mount/unmount does not duplicate listeners.

**Hinglish:** DOM widget ko browser mein target ready hone par initialize karo. Inputs se update aur DestroyRef se teardown karo; browser-only import server par evaluate nahi hona chahiye.

<a name="q068"></a>

### 068. What is multi-slot content projection?

**Beginner**

**English:** ng-content selectors assign supplied nodes to specific projection slots, such as header and body. Angular processes projection at compile time; it is not the same as dynamically inserting an arbitrary template.

**Practical example (illustrative excerpt)**

```html
<header><ng-content select="[card-title]" /></header>
<main><ng-content /></main>
```

**Expected behavior:** Nodes marked card-title enter the header; the rest enter the default slot.

**Hinglish:** ng-content ke selectors projected header/body jaise alag slots mein nodes baant sakte hain. Projection compile-time mechanism hai, arbitrary runtime template insertion nahi.

**Example samjho:** Selected content header mein, baki default slot mein jata hai.

<a name="q069"></a>

### 069. How can a component offer a custom rendering slot?

**Intermediate**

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

<a name="q070"></a>

### 070. When would dynamic component creation be useful?

**Intermediate**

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

<a name="q071"></a>

### 071. How does style encapsulation affect a component?

**Intermediate**

**English:** Emulated encapsulation scopes selectors using generated markers. Shadow DOM uses browser boundaries when selected; none makes styles global. Global styles, inherited properties and specificity still matter.

**Hinglish:** Emulated encapsulation generated markers se style scope karta hai. Shadow DOM browser boundary use karta hai, None global styles deta hai; inheritance aur specificity phir bhi matter karte hain.

<a name="q072"></a>

### 072. A component mutates an input array and the parent unexpectedly changes. How would you fix it?

**Scenario**

**English:** Expose an immutable input contract and compute a new array on user action, then emit the requested change. Parent state remains the authority; test that original items are not mutated.

**Hinglish:** Child parent input array mutate kar raha hai to immutable contract rakho. Nayi array calculate karke change emit karo aur test karo ki original unchanged hai.

<a name="q073"></a>

### 073. A dialog remains subscribed after being closed. What is the likely issue?

**Scenario**

**English:** A manual subscription outlives the component. Bind it to DestroyRef through takeUntilDestroyed or use the async pipe where appropriate; also tear down event listeners and timers owned by the dialog.

**Hinglish:** Dialog close ke baad subscription active hai to ownership/lifecycle check karo. takeUntilDestroyed ya AsyncPipe use karo; independent event listeners aur timers bhi release karo.

<a name="q074"></a>

### 074. A child output never reaches the parent. What would you check?

**Scenario**

**English:** Verify the exact output name and parent event binding, ensure emit occurs, and inspect whether the child is a different rendered instance. Angular outputs do not bubble through arbitrary DOM ancestors.

**Hinglish:** Output event nahi mil raha ho to exact binding name, emit call aur actual rendered instance check karo. DOM ancestors tak automatic bubbling expect mat karo.

<a name="q075"></a>

### 075. What makes a component API suitable for a shared design library?

**Advanced**

**English:** Prefer explicit typed inputs, meaningful outputs, controlled state, accessibility contracts, predictable styling and a small stable surface. Include examples and tests for expected consumer behavior, not internal implementation.

**Hinglish:** Shared component API mein typed inputs, meaningful outputs, controlled state, accessibility aur predictable styling honi chahiye. Test consumer behavior ko karo, private implementation ko nahi.
