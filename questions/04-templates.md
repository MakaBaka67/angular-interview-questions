# 04. Templates, binding and control flow

[Return to index](../README.md) · 25 questions

Official reading: [templates](https://angular.dev/guide/templates) · [binding](https://angular.dev/guide/templates/binding) · [control-flow](https://angular.dev/guide/templates/control-flow) · [variables](https://angular.dev/guide/templates/variables)

<!-- VISUAL:START -->

## Visual architecture: Modern Control Flow & Binding

```mermaid
flowchart LR
  A["Signal / Input"] --> B["@if / @for (track) / @switch"]
  B --> C["Incremental DOM Update"]
```
<!-- VISUAL:END -->

<a name="q076"></a>

### 076. What does interpolation render?

**Beginner**

**English:** Double braces evaluate a template expression and render its string representation in text. Angular escapes normal text interpolation so untrusted strings are not executed as markup.

<!-- DEPTH:EN:START -->

**In practice:** Interpolation converts a value to display text and handles escaping through Angular rendering, so untrusted text is not interpreted as markup. Use property binding for behavior or structured values.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<h2>{{ course.title }}</h2>
```

**Expected behavior:** A title containing markup is displayed as text through interpolation.

**Hinglish:** Interpolation {{ value }} expression ko text mein dikhata hai. Normal text interpolation untrusted string ko executable HTML ki tarah treat nahi karta.

<!-- DEPTH:HI:START -->

**Aur samjho:** Interpolation text dikhata aur escape karta hai; behavior ya object ke liye property binding use karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Interpolation text safely render karta hai.

<a name="q077"></a>

### 077. What is property binding?

**Beginner**

**English:** Square brackets pass an expression value to a DOM property or directive/component input. Unlike plain HTML attributes, property binding can pass booleans, objects and other typed values.

<!-- DEPTH:EN:START -->

**In practice:** Property binding evaluates expressions and writes a DOM property or component input. A boolean disabled property must receive a boolean rather than a string literal.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<button [disabled]="isBusy">Save</button>
<button (click)="save()">Submit</button>
```

**Expected behavior:** The first button follows the boolean property; the second invokes save on activation.

**Hinglish:** Property binding [property] expression ka typed value DOM property ya component input ko deta hai. Object aur boolean plain HTML string attribute ki tarah nahi banne chahiye.

<!-- DEPTH:HI:START -->

**Aur samjho:** Property binding actual DOM property/child input update karta hai; disabled boolean value de.

<!-- DEPTH:HI:END -->

**Example samjho:** Disabled ka string attribute nahi, real boolean bind hota hai.

<a name="q078"></a>

### 078. How is attribute binding different from property binding?

**Beginner**

**English:** Use attr bindings for attributes without matching DOM properties, such as some ARIA attributes. Setting an attribute to null removes it; setting a property updates the live element property.

<!-- DEPTH:EN:START -->

**In practice:** Attributes are needed for metadata without a matching writable property, such as aria-describedby. Binding null removes an attribute, useful for conditional accessibility metadata.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<button [attr.aria-label]="label">Save</button>
```

**Expected behavior:** ARIA label is written as an attribute and removed when bound to null.

**Hinglish:** attr binding un HTML attributes ke liye achchi hai jinka corresponding DOM property nahi hai. Null se attribute remove hota hai, property binding live element state badalti hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** ARIA jaise attributes property binding se nahi, attr binding se update karo; null remove karta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** ARIA property nahi, attribute binding se SET ya remove hota hai.

<a name="q079"></a>

### 079. What does event binding do?

**Beginner**

**English:** Parentheses subscribe a handler to a DOM or component event. The expression can receive the event value via the event variable; keep complex logic in the class rather than inside a long template statement.

<!-- DEPTH:EN:START -->

**In practice:** Bind events to small named handlers and use the event object when necessary. Validate domain commands before mutating state; avoid embedding lengthy business logic in templates.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<button (click)="save()">Save</button>
```

**Expected behavior:** Click invokes the component's save method.

**Hinglish:** Event binding (click) handler ko DOM ya component event ke saath connect karti hai. Event value $event se milti hai; complex rule class function mein rakho.

<!-- DEPTH:HI:START -->

**Aur samjho:** Event handler mein meaningful method call karo, template mein complex business logic mat rakho.

<!-- DEPTH:HI:END -->

**Example samjho:** click event par component ka method call hota hai.

<a name="q080"></a>

### 080. What is the meaning of banana-in-a-box syntax?

**Intermediate**

**English:** Two-way binding combines property and matching change-event bindings. It can target ngModel or a model input, but it does not make every arbitrary property automatically two-way.

<!-- DEPTH:EN:START -->

**In practice:** Two-way syntax combines property binding with a matching change output; ngModel coordinates this for template-driven controls. For custom modern components, model() supplies a corresponding output.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<input [(ngModel)]="name" name="name" />
```

**Expected behavior:** With FormsModule imported, editing and model updates synchronize.

**Hinglish:** [(...)] property binding aur matching change event ka combination hai. ngModel ya model input two-way ho sakta hai; arbitrary property automatic two-way nahi banti.

<!-- DEPTH:HI:START -->

**Aur samjho:** Banana syntax input aur change output combine karta hai; ngModel ya model() use karo.

<!-- DEPTH:HI:END -->

**Example samjho:** FormsModule mein ngModel two-way bind karta hai.

<a name="q081"></a>

### 081. Why use a class binding instead of string concatenation for conditional styles?

**Intermediate**

**English:** A class binding clearly expresses a condition and lets Angular manage the chosen classes. Reserve style interpolation for values that genuinely depend on model data and avoid generating unchecked CSS.

<!-- DEPTH:EN:START -->

**In practice:** Class binding tracks each condition independently. String-concatenated class lists can accidentally erase static styles or cause needless allocations on frequently checked views.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<p [class.error]="hasError">Status</p>
```

**Expected behavior:** The error class follows the boolean expression.

**Hinglish:** Conditional class binding directly batati hai kis condition mein class active hai. Manually long strings concatenate karne se readability aur unchecked CSS ka risk badhta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Conditional class binding independent style toggle karta hai aur static classes preserve rehti hain.

<!-- DEPTH:HI:END -->

**Example samjho:** Boolean true par class add, false par remove.

<a name="q082"></a>

### 082. How do style bindings support units?

**Intermediate**

**English:** A binding such as [style.width.px] appends the unit to a numeric value. It is more explicit than repeatedly building strings and makes null removal behavior clearer.

<!-- DEPTH:EN:START -->

**In practice:** A numeric value with px, percent or em suffix is converted into the requested CSS length. Validate user-derived dimensions to avoid malformed or absurd layouts.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<div [style.width.px]="width">Preview</div>
```

**Expected behavior:** For width 150, Angular applies width: 150px.

**Hinglish:** [style.width.px] number ke saath px unit lagata hai. Har baar number ko string mein convert karna zaroori nahi, aur null se style remove ho sakti hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Style binding mein numeric unit suffix use karo; invalid input se layout distort na ho.

<!-- DEPTH:HI:END -->

**Example samjho:** Unit suffix se numeric value px style banti hai.

<a name="q083"></a>

### 083. How does the @if block improve conditional rendering?

**Beginner**

**English:** It conditionally includes a branch of the template and can introduce an alias for a condition result. Unlike hiding with CSS, an absent branch does not maintain the rendered child view.

<!-- DEPTH:EN:START -->

**In practice:** Modern block syntax narrows types within branches and can alias a resolved expression. It creates and destroys views, so hidden form controls may lose their DOM-local state.

<!-- DEPTH:EN:END -->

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

<!-- DEPTH:HI:START -->

**Aur samjho:** @if view create/destroy karta hai, hidden state preserve karna ho to owner alag rakho.

<!-- DEPTH:HI:END -->

**Example samjho:** Loading aur empty separate UI hain.

<a name="q084"></a>

### 084. What is @else if useful for?

**Intermediate**

**English:** It chooses one branch among ordered conditions. Use it for distinct display states such as loading, error and ready; avoid overlapping flags that can represent impossible UI states.

<!-- DEPTH:EN:START -->

**In practice:** Use ordered branches for mutually exclusive states like loading, failure and ready; conditions are evaluated from top to bottom until one matches.

<!-- DEPTH:EN:END -->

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

<!-- DEPTH:HI:START -->

**Aur samjho:** @else if multiple UI states ko ordered branch deta hai; first true branch render hoti hai.

<!-- DEPTH:HI:END -->

**Example samjho:** Pehli matching branch hi render hoti hai.

<a name="q085"></a>

### 085. How does @for use track to update rendered rows?

**Intermediate**

**English:** A track expression identifies each item so Angular can reuse views across updates. Prefer a stable unique domain identifier for reorderable collections instead of object identity or array index.

<!-- DEPTH:EN:START -->

**In practice:** Track a stable entity identifier rather than a display value or mutable object reference. Angular can reuse row DOM and preserve input focus during collection updates.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
@for (student of students(); track student.id) {
  <p>{{ student.name }}</p>
}
```

**Expected behavior:** Stable IDs preserve row identity across reordering.

**Hinglish:** @for track expression row identity batata hai, jisse Angular views reuse kar sake. Sort/reorder list mein stable unique ID index se behtar hoti hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Stable entity ID track se rows reuse hoti hain aur reorder par input focus/state preserve hoti hai.

<!-- DEPTH:HI:END -->

**Example samjho:** ID track karne se existing row reuse hoti hai.

<a name="q086"></a>

### 086. What does @empty show?

**Beginner**

**English:** It supplies markup when an @for iterable has no items. It does not distinguish loading from a legitimate empty list, so render loading/error states separately when needed.

<!-- DEPTH:EN:START -->

**In practice:** A zero-length array is a distinct view from loading or server failure. Use @empty for legitimate empty output and a separate error or loading branch.

<!-- DEPTH:EN:END -->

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

<!-- DEPTH:HI:START -->

**Aur samjho:** @empty empty collection ke liye hai, loading aur error alag state handle karo.

<!-- DEPTH:HI:END -->

**Example samjho:** List empty ho to fallback message dikhta hai.

<a name="q087"></a>

### 087. When is tracking by index acceptable?

**Intermediate**

**English:** It is appropriate for stable lists whose ordering and membership never change unexpectedly. For editable or sortable collections, a stable item ID avoids associating local UI state with a different record.

<!-- DEPTH:EN:START -->

**In practice:** Index tracking is suitable for truly static lists or append-only items where identity never shifts. Sorting/removing rows with index tracking can bind local input state to the wrong item.

<!-- DEPTH:EN:END -->

**Hinglish:** Index tracking fixed list ke liye theek hai jiska order/membership nahi badlega. Editable ya sortable rows mein domain ID use karo, warna input state wrong row ko mil sakti hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Index track static/append-only list mein theek; reorder/delete mein stable ID chahiye.

<!-- DEPTH:HI:END -->

<a name="q088"></a>

### 088. What is @switch suited to?

**Intermediate**

**English:** It renders cases for a discriminant value and can include a default branch. It works well with tagged state unions; current Angular also supports exhaustive-check features per release documentation.

<!-- DEPTH:EN:START -->

**In practice:** Use @switch to display finite status variants instead of complex chained booleans. Include an appropriate fallback or exhaustive check so new statuses are noticed.

<!-- DEPTH:EN:END -->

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

<!-- DEPTH:HI:START -->

**Aur samjho:** Status union ke liye @switch readable hai; missing case ke liye fallback/exhaustiveness rakho.

<!-- DEPTH:HI:END -->

**Example samjho:** Status ke hisaab se ek branch render hoti hai.

<a name="q089"></a>

### 089. What does @let provide?

**Intermediate**

**English:** It binds the result of a template expression to a local variable, reducing repetition and improving readability. The value is updated through the rendering model rather than being assignable like a normal JavaScript let.

<!-- DEPTH:EN:START -->

**In practice:** An @let variable evaluates a template expression once for its local use and can reduce repeated async bindings. It is scoped to its view, not reassignable component state.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
@let fullName = firstName() + ' ' + lastName();
<p>Hello, {{ fullName }}</p>
```

**Expected behavior:** The local value stays derived from its inputs.

**Hinglish:** @let template expression ko local naam deta hai. Repeated expression readable banta hai, lekin JS let ki tarah us variable ko assign nahi karte.

<!-- DEPTH:HI:START -->

**Aur samjho:** @let scoped template value hai; repeated binding kam hoti hai, global state nahi banta.

<!-- DEPTH:HI:END -->

**Example samjho:** Template mein repetition kam hoti hai; local variable assign nahi karte.

<a name="q090"></a>

### 090. What is a template reference variable?

**Intermediate**

**English:** A reference variable names an element, exported directive or template instance for use in its view. It is not general component state and its scope depends on where it is declared.

<!-- DEPTH:EN:START -->

**In practice:** Reference variables point to template elements, directives or components exported in that view. Their lifetime follows the view, so a conditional element may not exist.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<input #search /> <button (click)="find(search.value)">Find</button>
```

**Expected behavior:** The reference exposes the input value to the template.

**Hinglish:** Template reference variable kisi element, exported directive ya TemplateRef ko view mein naam deta hai. Ye component ki general state nahi aur iska scope declaration par depend karta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Template ref apne view tak scoped hai; @if condition false ho to element missing ho sakta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** Template reference se input value read kar sakte ho.

<a name="q091"></a>

### 091. How do local template variables differ from component properties?

**Intermediate**

**English:** Locals belong to an embedded template/view and may shadow component properties. Component properties are accessible through the component instance; explicit naming prevents confusing similarly named values.

<!-- DEPTH:EN:START -->

**In practice:** Template locals such as $index are generated for their block and can shadow component properties. Keep names meaningful and explicitly use component members when shadowing matters.

<!-- DEPTH:EN:END -->

**Hinglish:** Template local apne embedded view mein available hota hai aur component property ko shadow kar sakta hai. Clear naming se pata chalega kaunsi value read ho rahi hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Local template variable block scope mein hota hai; same name component property ko shadow kar sakta hai.

<!-- DEPTH:HI:END -->

<a name="q092"></a>

### 092. What are angular template expressions allowed to do?

**Advanced**

**English:** They evaluate values and supported operators rather than arbitrary JavaScript programs; event statements have somewhat different syntax. Consult the current expression-syntax docs instead of expecting assignment or declaration syntax to match JavaScript.

<!-- DEPTH:EN:START -->

**In practice:** Template expressions are a restricted Angular expression language, not arbitrary JavaScript programs. Put complex loops, declarations and side effects into component functions or computed values.

<!-- DEPTH:EN:END -->

**Hinglish:** Angular template expressions limited supported syntax evaluate karti hain, poora JavaScript program nahi. Event statements ka syntax bhi thoda alag hai; current docs check karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Template full JavaScript execution nahi; complex logic TS class mein rakho.

<!-- DEPTH:HI:END -->

<a name="q093"></a>

### 093. How does safe navigation differ in a template?

**Intermediate**

**English:** Optional chaining avoids dereferencing an absent receiver. In Angular 22, ordinary template optional chaining follows JavaScript and returns undefined for a nullish receiver. Older Angular templates returned null; the legacy compatibility mechanism may preserve that behavior during migration. Check values that flow into strict inputs or pipes.

<!-- DEPTH:EN:START -->

**In practice:** Safe navigation stops access when an intermediate value is nullish. Pair it with a meaningful fallback and distinguish empty strings or zero from missing data using nullish coalescing.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<p>{{ student?.address?.city ?? 'Unknown' }}</p>
```

**Expected behavior:** Absent student or address displays Unknown.

**Hinglish:** Angular 22 mein ordinary template optional chaining JavaScript jaisi hai: nullish receiver par undefined milta hai. Purane Angular templates null return karte the; migration mein purani semantics preserve ho sakti hain, isliye strict inputs/pipes par value check karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Safe navigation nullish chain protect karta hai; ?? se zero/empty string preserve rehte hain.

<!-- DEPTH:HI:END -->

**Example samjho:** Safe navigation missing object par crash se bachata hai.

<a name="q094"></a>

### 094. Why avoid repeated heavy calculations in a template expression?

**Intermediate**

**English:** The view may reevaluate expressions across checks, multiplying work by row count. Compute a cached signal, pure transform or derived view model when inputs change rather than sorting in the template.

<!-- DEPTH:EN:START -->

**In practice:** Templates may be evaluated many times depending on change notifications. Memoize a stable expensive transformation using computed signals or carefully designed pure pipes.

<!-- DEPTH:EN:END -->

**Hinglish:** Har change detection par heavy sorting/filtering expression repeat ho sakti hai. Input badalne par cached computed ya derived view model banao.

<!-- DEPTH:HI:START -->

**Aur samjho:** Heavy work har template check mein repeat na karo; computed/pure pipe mein derive karo.

<!-- DEPTH:HI:END -->

<a name="q095"></a>

### 095. What does NgTemplateOutlet enable?

**Intermediate**

**English:** It renders a TemplateRef with a supplied context at another location. Import the directive and document context keys so reusable rows or slots receive well-defined values.

<!-- DEPTH:EN:START -->

**In practice:** Pass context explicitly to the rendered template, typically a row object and index. The outlet renders only what the supplied TemplateRef describes, preserving consumer customization.

<!-- DEPTH:EN:END -->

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

<!-- DEPTH:HI:START -->

**Aur samjho:** NgTemplateOutlet context mein row/index pass karo; consumer custom markup control karta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** Consumer context se reusable template data leta hai.

<a name="q096"></a>

### 096. Why can two repeated async bindings trigger duplicate requests?

**Scenario**

**English:** Each subscription to a cold observable can start its own work. Bind once into a local template value when possible, or deliberately share the stream and define its lifecycle.

<!-- DEPTH:EN:START -->

**In practice:** Multiple async pipes on a cold HTTP Observable can create separate subscriptions and requests. Share a deliberate stream or bind once with @let/@if and reuse the result.

<!-- DEPTH:EN:END -->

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

<!-- DEPTH:HI:START -->

**Aur samjho:** Cold HTTP par multiple async subscriptions duplicate request kar sakti hain; single async binding/share use karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Single async binding duplicate cold HTTP subscription se bachata hai.

<a name="q097"></a>

### 097. A form label disappears when a checkbox is unchecked. Would CSS or @if be better?

**Scenario**

**English:** Choose @if when the control and its child state should cease to exist; use CSS visibility/display when preserving the DOM and state is deliberate. Consider screen-reader and focus behavior in both cases.

<!-- DEPTH:EN:START -->

**In practice:** CSS hiding preserves DOM state and can be useful for temporarily concealed controls; @if removes the view and subscriptions. Ensure labels and controls stay accessible when hidden.

<!-- DEPTH:EN:END -->

**Hinglish:** Control ki state delete karni ho to @if suitable hai. DOM/state preserve karna ho to CSS hide consider karo, focus aur screen reader behavior ke saath.

<!-- DEPTH:HI:START -->

**Aur samjho:** CSS hide state preserve karta hai, @if destroy karta hai; accessibility aur lifecycle ke hisaab se choice karo.

<!-- DEPTH:HI:END -->

<a name="q098"></a>

### 098. A list reorders but text from one input appears on another row. What should you inspect?

**Scenario**

**English:** Check for index or unstable key tracking and mutable records. Give each record a unique persistent ID; use that ID for row identity and keep input state tied to its domain object.

<!-- DEPTH:EN:START -->

**In practice:** Inspect @for tracking and ensure each record uses a stable unique identifier. Index tracking during reorder can reuse a DOM row for a different record.

<!-- DEPTH:EN:END -->

**Hinglish:** Reorder ke baad input galat row mein aa raha hai to index tracking/stale identity check karo. Persistent unique ID se record aur UI state ko align rakho.

<!-- DEPTH:HI:START -->

**Aur samjho:** Reorder bug mein track key inspect karo; stable ID use karne se wrong row state avoid hoti hai.

<!-- DEPTH:HI:END -->

<a name="q099"></a>

### 099. How do template type checking and pipes affect inferred types?

**Advanced**

**English:** The compiler checks the pipe's transform signature and binds its result to the destination expression or input. A broadly typed pipe obscures type safety; use meaningful parameter and return types.

<!-- DEPTH:EN:START -->

**In practice:** A properly typed pipe returns a specific type that the template checker can use for subsequent bindings. Pipes returning any can conceal errors in chained expressions.

<!-- DEPTH:EN:END -->

**Hinglish:** Template compiler pipe transform ke input/return types check karta hai. Broad any return type downstream binding ka check weak bana deta hai; meaningful type use karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Pipe return type specific rakho, any se template errors miss ho sakte hain.

<!-- DEPTH:HI:END -->

<a name="q100"></a>

### 100. A button receives disabled="false" but remains disabled. Why?

**Scenario**

**English:** Boolean HTML attributes are true by presence, even when their text is false. Use property binding [disabled]="isBusy" so the button's boolean property changes correctly.

<!-- DEPTH:EN:START -->

**In practice:** Boolean HTML attributes are enabled by presence, even when the attribute text is false. Bind the disabled property using a boolean condition.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<button disabled="false">Always disabled</button>
<button [disabled]="false">Enabled button</button>
```

**Expected behavior:** First: disabled; second: enabled.

**Hinglish:** disabled boolean HTML attribute ki presence hi true hoti hai, disabled="false" bhi disabled karega. [disabled]="isBusy" se real boolean DOM property bind karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** disabled attribute presence se true maana jata hai; [disabled] boolean binding use karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Boolean HTML attribute ki presence aur DOM property binding alag hain.
