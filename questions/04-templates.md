# 04. Templates, binding and control flow

[Return to index](../README.md) · 25 questions

Official reading: [templates](https://angular.dev/guide/templates) · [binding](https://angular.dev/guide/templates/binding) · [control-flow](https://angular.dev/guide/templates/control-flow) · [variables](https://angular.dev/guide/templates/variables)

<a name="q076"></a>

### 076. What does interpolation render?

**Beginner**

**English:** Double braces evaluate a template expression and render its string representation in text. Angular escapes normal text interpolation so untrusted strings are not executed as markup.

**Practical example (illustrative excerpt)**

```html
<h2>{{ course.title }}</h2>
```

**Expected behavior:** A title containing markup is displayed as text through interpolation.

**Hinglish:** Interpolation {{ value }} expression ko text mein dikhata hai. Normal text interpolation untrusted string ko executable HTML ki tarah treat nahi karta.

**Example samjho:** Interpolation text safely render karta hai.

<a name="q077"></a>

### 077. What is property binding?

**Beginner**

**English:** Square brackets pass an expression value to a DOM property or directive/component input. Unlike plain HTML attributes, property binding can pass booleans, objects and other typed values.

**Practical example (illustrative excerpt)**

```html
<button [disabled]="isBusy">Save</button>
<button (click)="save()">Submit</button>
```

**Expected behavior:** The first button follows the boolean property; the second invokes save on activation.

**Hinglish:** Property binding [property] expression ka typed value DOM property ya component input ko deta hai. Object aur boolean plain HTML string attribute ki tarah nahi banne chahiye.

**Example samjho:** Disabled ka string attribute nahi, real boolean bind hota hai.

<a name="q078"></a>

### 078. How is attribute binding different from property binding?

**Beginner**

**English:** Use attr bindings for attributes without matching DOM properties, such as some ARIA attributes. Setting an attribute to null removes it; setting a property updates the live element property.

**Practical example (illustrative excerpt)**

```html
<button [attr.aria-label]="label">Save</button>
```

**Expected behavior:** ARIA label is written as an attribute and removed when bound to null.

**Hinglish:** attr binding un HTML attributes ke liye achchi hai jinka corresponding DOM property nahi hai. Null se attribute remove hota hai, property binding live element state badalti hai.

**Example samjho:** ARIA property nahi, attribute binding se SET ya remove hota hai.

<a name="q079"></a>

### 079. What does event binding do?

**Beginner**

**English:** Parentheses subscribe a handler to a DOM or component event. The expression can receive the event value via the event variable; keep complex logic in the class rather than inside a long template statement.

**Practical example (illustrative excerpt)**

```html
<button (click)="save()">Save</button>
```

**Expected behavior:** Click invokes the component's save method.

**Hinglish:** Event binding (click) handler ko DOM ya component event ke saath connect karti hai. Event value $event se milti hai; complex rule class function mein rakho.

**Example samjho:** click event par component ka method call hota hai.

<a name="q080"></a>

### 080. What is the meaning of banana-in-a-box syntax?

**Intermediate**

**English:** Two-way binding combines property and matching change-event bindings. It can target ngModel or a model input, but it does not make every arbitrary property automatically two-way.

**Practical example (illustrative excerpt)**

```html
<input [(ngModel)]="name" name="name" />
```

**Expected behavior:** With FormsModule imported, editing and model updates synchronize.

**Hinglish:** [(...)] property binding aur matching change event ka combination hai. ngModel ya model input two-way ho sakta hai; arbitrary property automatic two-way nahi banti.

**Example samjho:** FormsModule mein ngModel two-way bind karta hai.

<a name="q081"></a>

### 081. Why use a class binding instead of string concatenation for conditional styles?

**Intermediate**

**English:** A class binding clearly expresses a condition and lets Angular manage the chosen classes. Reserve style interpolation for values that genuinely depend on model data and avoid generating unchecked CSS.

**Practical example (illustrative excerpt)**

```html
<p [class.error]="hasError">Status</p>
```

**Expected behavior:** The error class follows the boolean expression.

**Hinglish:** Conditional class binding directly batati hai kis condition mein class active hai. Manually long strings concatenate karne se readability aur unchecked CSS ka risk badhta hai.

**Example samjho:** Boolean true par class add, false par remove.

<a name="q082"></a>

### 082. How do style bindings support units?

**Intermediate**

**English:** A binding such as [style.width.px] appends the unit to a numeric value. It is more explicit than repeatedly building strings and makes null removal behavior clearer.

**Practical example (illustrative excerpt)**

```html
<div [style.width.px]="width">Preview</div>
```

**Expected behavior:** For width 150, Angular applies width: 150px.

**Hinglish:** [style.width.px] number ke saath px unit lagata hai. Har baar number ko string mein convert karna zaroori nahi, aur null se style remove ho sakti hai.

**Example samjho:** Unit suffix se numeric value px style banti hai.

<a name="q083"></a>

### 083. How does the @if block improve conditional rendering?

**Beginner**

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

<a name="q084"></a>

### 084. What is @else if useful for?

**Intermediate**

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

<a name="q085"></a>

### 085. How does @for use track to update rendered rows?

**Intermediate**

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

<a name="q086"></a>

### 086. What does @empty show?

**Beginner**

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

<a name="q087"></a>

### 087. When is tracking by index acceptable?

**Intermediate**

**English:** It is appropriate for stable lists whose ordering and membership never change unexpectedly. For editable or sortable collections, a stable item ID avoids associating local UI state with a different record.

**Hinglish:** Index tracking fixed list ke liye theek hai jiska order/membership nahi badlega. Editable ya sortable rows mein domain ID use karo, warna input state wrong row ko mil sakti hai.

<a name="q088"></a>

### 088. What is @switch suited to?

**Intermediate**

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

<a name="q089"></a>

### 089. What does @let provide?

**Intermediate**

**English:** It binds the result of a template expression to a local variable, reducing repetition and improving readability. The value is updated through the rendering model rather than being assignable like a normal JavaScript let.

**Practical example (illustrative excerpt)**

```html
@let fullName = firstName() + ' ' + lastName();
<p>Hello, {{ fullName }}</p>
```

**Expected behavior:** The local value stays derived from its inputs.

**Hinglish:** @let template expression ko local naam deta hai. Repeated expression readable banta hai, lekin JS let ki tarah us variable ko assign nahi karte.

**Example samjho:** Template mein repetition kam hoti hai; local variable assign nahi karte.

<a name="q090"></a>

### 090. What is a template reference variable?

**Intermediate**

**English:** A reference variable names an element, exported directive or template instance for use in its view. It is not general component state and its scope depends on where it is declared.

**Practical example (illustrative excerpt)**

```html
<input #search /> <button (click)="find(search.value)">Find</button>
```

**Expected behavior:** The reference exposes the input value to the template.

**Hinglish:** Template reference variable kisi element, exported directive ya TemplateRef ko view mein naam deta hai. Ye component ki general state nahi aur iska scope declaration par depend karta hai.

**Example samjho:** Template reference se input value read kar sakte ho.

<a name="q091"></a>

### 091. How do local template variables differ from component properties?

**Intermediate**

**English:** Locals belong to an embedded template/view and may shadow component properties. Component properties are accessible through the component instance; explicit naming prevents confusing similarly named values.

**Hinglish:** Template local apne embedded view mein available hota hai aur component property ko shadow kar sakta hai. Clear naming se pata chalega kaunsi value read ho rahi hai.

<a name="q092"></a>

### 092. What are angular template expressions allowed to do?

**Advanced**

**English:** They evaluate values and supported operators rather than arbitrary JavaScript programs; event statements have somewhat different syntax. Consult the current expression-syntax docs instead of expecting assignment or declaration syntax to match JavaScript.

**Hinglish:** Angular template expressions limited supported syntax evaluate karti hain, poora JavaScript program nahi. Event statements ka syntax bhi thoda alag hai; current docs check karo.

<a name="q093"></a>

### 093. How does safe navigation differ in a template?

**Intermediate**

**English:** Optional chaining avoids dereferencing an absent receiver. In Angular 22, ordinary template optional chaining follows JavaScript and returns undefined for a nullish receiver. Older Angular templates returned null; the legacy compatibility mechanism may preserve that behavior during migration. Check values that flow into strict inputs or pipes.

**Practical example (illustrative excerpt)**

```html
<p>{{ student?.address?.city ?? 'Unknown' }}</p>
```

**Expected behavior:** Absent student or address displays Unknown.

**Hinglish:** Angular 22 mein ordinary template optional chaining JavaScript jaisi hai: nullish receiver par undefined milta hai. Purane Angular templates null return karte the; migration mein purani semantics preserve ho sakti hain, isliye strict inputs/pipes par value check karo.

**Example samjho:** Safe navigation missing object par crash se bachata hai.

<a name="q094"></a>

### 094. Why avoid repeated heavy calculations in a template expression?

**Intermediate**

**English:** The view may reevaluate expressions across checks, multiplying work by row count. Compute a cached signal, pure transform or derived view model when inputs change rather than sorting in the template.

**Hinglish:** Har change detection par heavy sorting/filtering expression repeat ho sakti hai. Input badalne par cached computed ya derived view model banao.

<a name="q095"></a>

### 095. What does NgTemplateOutlet enable?

**Intermediate**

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

**Expected behavior:** Import NgTemplateOutlet in the host. The displayed name comes from the outlet context. [Strict-template compiled companion](../examples/bilingual-snippets.ts).

**Hinglish:** NgTemplateOutlet ek TemplateRef ko dusri jagah provided context ke saath instantiate karta hai. Directive import karo aur context keys ka contract clear rakho.

**Example samjho:** Consumer context se reusable template data leta hai.

<a name="q096"></a>

### 096. Why can two repeated async bindings trigger duplicate requests?

**Scenario**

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

<a name="q097"></a>

### 097. A form label disappears when a checkbox is unchecked. Would CSS or @if be better?

**Scenario**

**English:** Choose @if when the control and its child state should cease to exist; use CSS visibility/display when preserving the DOM and state is deliberate. Consider screen-reader and focus behavior in both cases.

**Hinglish:** Control ki state delete karni ho to @if suitable hai. DOM/state preserve karna ho to CSS hide consider karo, focus aur screen reader behavior ke saath.

<a name="q098"></a>

### 098. A list reorders but text from one input appears on another row. What should you inspect?

**Scenario**

**English:** Check for index or unstable key tracking and mutable records. Give each record a unique persistent ID; use that ID for row identity and keep input state tied to its domain object.

**Hinglish:** Reorder ke baad input galat row mein aa raha hai to index tracking/stale identity check karo. Persistent unique ID se record aur UI state ko align rakho.

<a name="q099"></a>

### 099. How do template type checking and pipes affect inferred types?

**Advanced**

**English:** The compiler checks the pipe's transform signature and binds its result to the destination expression or input. A broadly typed pipe obscures type safety; use meaningful parameter and return types.

**Hinglish:** Template compiler pipe transform ke input/return types check karta hai. Broad any return type downstream binding ka check weak bana deta hai; meaningful type use karo.

<a name="q100"></a>

### 100. A button receives disabled="false" but remains disabled. Why?

**Scenario**

**English:** Boolean HTML attributes are true by presence, even when their text is false. Use property binding [disabled]="isBusy" so the button's boolean property changes correctly.

**Practical example (illustrative excerpt)**

```html
<button disabled="false">Always disabled</button>
<button [disabled]="false">Enabled button</button>
```

**Expected behavior:** First: disabled; second: enabled.

**Hinglish:** disabled boolean HTML attribute ki presence hi true hoti hai, disabled="false" bhi disabled karega. [disabled]="isBusy" se real boolean DOM property bind karo.

**Example samjho:** Boolean HTML attribute ki presence aur DOM property binding alag hain.
