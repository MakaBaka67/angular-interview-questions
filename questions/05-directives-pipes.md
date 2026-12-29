# 05. Directives, pipes and DOM integration

[Return to index](../README.md) · 25 questions

Official reading: [directives](https://angular.dev/guide/directives) · [pipes](https://angular.dev/guide/templates/pipes) · [host-elements](https://angular.dev/guide/components/host-elements) · [dom-apis](https://angular.dev/guide/components/dom-apis)

<a name="q101"></a>

### 101. What is an Angular directive?

**Beginner**

**English:** A directive attaches reusable behavior to matching template nodes. A component is a directive with its own template; other directives can change host behavior without supplying a new view.

**Hinglish:** Directive matching template node par reusable behavior attach karti hai. Component bhi directive hai, bas uska apna template hota hai.

<a name="q102"></a>

### 102. What is an attribute directive?

**Beginner**

**English:** It attaches behavior to an existing element or component, for example changing styling or keyboard interaction. It uses a selector and is imported into the consuming template scope.

**Hinglish:** Attribute directive existing element ya component ko enhance karti hai, jaise keyboard behavior ya styling. Selector match aur consuming template import zaroori hain.

<a name="q103"></a>

### 103. How does a structural directive differ from an attribute directive?

**Intermediate**

**English:** A structural directive manages embedded views through template/container mechanisms rather than simply modifying an existing host. Modern built-in control-flow blocks are compiler syntax, not custom structural directives.

**Hinglish:** Structural directive template/container ke through embedded views manage karti hai; attribute directive existing host ko enhance karti hai. Built-in @if/@for compiler syntax hain.

<a name="q104"></a>

### 104. How is the asterisk structural directive shorthand represented?

**Intermediate**

**English:** Angular desugars the shorthand into an ng-template with the relevant directive and bindings. Multiple shorthand structural directives cannot share the same host because one shorthand introduces one template.

**Practical example (illustrative excerpt)**

```html
<!-- Legacy shorthand desugaring -->
<ng-template [ngIf]="visible"><p>Hello</p></ng-template>
```

**Expected behavior:** NgIf creates the embedded view only when visible is truthy; modern apps use @if.

**Hinglish:** Asterisk shorthand Angular internally ng-template aur directive bindings mein badalta hai. Ek host par multiple structural shorthands se ambiguous template nesting hoti hai; wrapper use karo.

**Example samjho:** Legacy asterisk syntax ng-template mein expand hota hai.

<a name="q105"></a>

### 105. What does TemplateRef represent?

**Intermediate**

**English:** It is the definition of an embedded template that can create views with a context. It is not a direct copy of a live DOM subtree.

**Hinglish:** TemplateRef embedded template ki definition represent karta hai jo given context ke saath view create kar sakta hai. Ye live DOM node ka clone nahi.

<a name="q106"></a>

### 106. What is ViewContainerRef used for?

**Intermediate**

**English:** It manages ordered attached views at a container location, allowing creation, insertion, detachment or clearing. It can also create dynamic components within a managed view lifecycle.

**Hinglish:** ViewContainerRef ordered attached views manage karta hai. Create, insert, detach ya clear kar sakte ho aur managed lifecycle mein dynamic component bhi create hota hai.

<a name="q107"></a>

### 107. What does ng-container render?

**Intermediate**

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

<a name="q108"></a>

### 108. How do host bindings help a custom directive?

**Intermediate**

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

**Expected behavior:** Applying [appBusy] to a host updates its accessible busy attribute. See [compiled directive](../examples/components.ts).

**Hinglish:** Host binding directive state ko host property, attribute ya class se connect karta hai. Imperative DOM manipulation ki jagah declarative rendering maintain hoti hai.

**Example samjho:** Signal input se host attribute declaratively change hota hai.

<a name="q109"></a>

### 109. What is a host event listener?

**Intermediate**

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

<a name="q110"></a>

### 110. What are host directives?

**Advanced**

**English:** Directive composition attaches reusable directive behavior to a component or another directive. Explicitly expose only the composed inputs and outputs you want as part of the host API.

**Hinglish:** Host directives reusable behaviors component/directive par compose karti hain. Consumer contract mein sirf zaroori composed inputs aur outputs explicitly expose karo.

<a name="q111"></a>

### 111. Why avoid directly reading nativeElement for ordinary styling?

**Intermediate**

**English:** It couples a component to browser implementation and can bypass rendering abstractions. Prefer bindings or public rendering integration; direct DOM access may be justified for APIs such as focus but must account for SSR.

**Hinglish:** nativeElement ke through routine styling browser implementation se tightly couple karti hai. Bindings prefer karo; focus jaise direct API mein SSR aur lifecycle ka dhyaan rakho.

<a name="q112"></a>

### 112. What does Renderer2 offer?

**Intermediate**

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

<a name="q113"></a>

### 113. What is a pipe?

**Beginner**

**English:** It converts a value for display in the template, for example numbers and dates. It should not secretly change application state or hide expensive side effects.

**Hinglish:** Pipe template mein display value transform karti hai, jaise date/number formatting. Application state silently mutate karna ya network side effect pipe ka kaam nahi.

<a name="q114"></a>

### 114. How does a pure pipe decide when to rerun?

**Intermediate**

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

**Expected behavior:** Mohit Decodes becomes MD. A pure pipe reevaluates for changed input values. See [compiled pipe and tests](../examples/components.ts).

**Hinglish:** Pure pipe primitive value ya object reference badalne par reevaluate hoti hai. Same array mein push karne se purana output reh sakta hai; nayi reference do.

**Example samjho:** Changed input par transformation update hota hai.

<a name="q115"></a>

### 115. What is an impure pipe and its performance tradeoff?

**Intermediate**

**English:** It is eligible for checks even when input references remain unchanged. This can be useful for selected dynamic work, but it may run frequently and should avoid heavy computation or side effects.

**Hinglish:** Impure pipe unchanged reference ke saath bhi checking mein run ho sakti hai. Frequently execution ka cost hota hai, isliye heavy computation ya side effects se bacho.

<a name="q116"></a>

### 116. What does DatePipe support beyond basic date formatting?

**Beginner**

**English:** It accepts a format, timezone and locale options. It changes display representation, not underlying domain state; use explicit timezone policies for cross-region dates.

**Practical example (illustrative excerpt)**

```html
{{ timestamp | date: 'yyyy-MM-dd' : 'UTC' }}
```

**Expected behavior:** The date is formatted with an explicit UTC timezone.

**Hinglish:** DatePipe date ko format, timezone aur locale ke mutabik display karta hai. Original timestamp change nahi hota; cross-region data ka timezone rule explicit rakho.

**Example samjho:** Date pipe mein timezone specify karne se consistent display milta hai.

<a name="q117"></a>

### 117. How can CurrencyPipe represent Indian rupees?

**Beginner**

**English:** Pass the currency code INR and configure the appropriate locale for display conventions. Currency formatting is presentation; use integer minor units or a decimal strategy for financial calculation.

**Practical example (illustrative excerpt)**

```html
{{ 499 | currency: 'INR' : 'symbol' : '1.0-0' }}
```

**Expected behavior:** With an appropriate locale, the formatted currency includes ₹ and no decimal places.

**Hinglish:** CurrencyPipe mein INR code aur suitable locale pass karo. Ye display formatting hai; actual financial calculation ke liye integer paise ya reliable decimal representation use karo.

**Example samjho:** INR code rupee symbol aur digit format control karta hai.

<a name="q118"></a>

### 118. What does the async pipe manage?

**Intermediate**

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

<a name="q119"></a>

### 119. How can chained pipes improve readability?

**Intermediate**

**English:** Apply small composable transformations when their intermediate types make sense. Avoid complicated chains that hide business logic or duplicate expensive work; derive a view model instead.

**Practical example (illustrative excerpt)**

```html
{{ name | lowercase | slice: 0 : 5 }}
```

**Expected behavior:** ANGULAR becomes angul.

**Hinglish:** Chhote composable pipes chain karna readable hai agar intermediate types match karein. Complicated business rules aur repeated expensive transformations derived model mein better hain.

**Example samjho:** Pipes left to right transformation lagate hain.

<a name="q120"></a>

### 120. Why should sort/filter pipes not mutate caller-owned inputs?

**Intermediate**

**English:** Mutations make rendering behavior depend on evaluation order and can corrupt shared state. Return a new result or use an immutable algorithm, especially under OnPush and signal-based updates.

**Practical example (illustrative excerpt)**

```typescript
const sorted = [...courses].sort((a, b) => a.title.localeCompare(b.title));
```

**Expected behavior:** Sorting changes the copy, not the caller's array.

**Hinglish:** Sort/filter pipe caller-owned array mutate kare to shared state corrupt ho sakti hai. Nayi result array banao, khaaskar OnPush ya signal consumers ke liye.

**Example samjho:** Spread se copy banakar sort karo; source mutate nahi hoga.

<a name="q121"></a>

### 121. What is the risk of using a pipe to fetch remote data?

**Advanced**

**English:** Pure pipe execution is intended as a transformation and impure pipes may run often; fetching creates uncontrolled side effects and subscriptions. Own requests explicitly in a service/stream and render results.

**Hinglish:** Pipe rendering ke dauran repeat ho sakti hai, isliye remote fetch subscriptions uncontrollable ho jayengi. Request service/stream mein own karo aur result render karo.

<a name="q122"></a>

### 122. A custom directive appears inert. What should you check?

**Scenario**

**English:** Confirm selector matching, template imports and whether input values actually change. Inspect host attributes/classes and test the directive in an isolated host instead of assuming its constructor is never invoked.

**Hinglish:** Directive ka effect nahi dikh raha ho to selector, template imports aur input value change verify karo. Host attributes/class inspect karke isolated host test banao.

<a name="q123"></a>

### 123. A custom date pipe formats a timestamp differently after deployment. What should you inspect?

**Scenario**

**English:** Verify input timezone interpretation, locale registration and formatting settings on client/server. An ISO timestamp with explicit offset avoids ambiguous local-time parsing.

**Hinglish:** Server aur browser ke date output mismatch mein input timezone, locale registration aur format options check karo. Explicit offset wala ISO timestamp ambiguity kam karta hai.

<a name="q124"></a>

### 124. A drag-and-drop directive leaks listeners. How should it own cleanup?

**Scenario**

**English:** Use a supported directive/CDK API and register termination for pointer interactions. Release global listeners on drag end and destruction and test cancel plus navigation paths.

**Hinglish:** Drag end aur cancellation par global pointer listeners release karo; directive destruction par bhi cleanup hona chahiye. CDK API ya controlled pointer lifecycle use karo.

<a name="q125"></a>

### 125. When does a custom directive outperform a shared component for reuse?

**Advanced**

**English:** Use a directive when enhancing behavior of an existing semantic element without imposing layout. Use a component when you need a stable rendered structure and explicit content slots; keep accessibility invariants either way.

**Hinglish:** Existing semantic element ko reusable behavior dena ho to directive fit hai. Stable layout/content aur explicit slots chahiye to component better; accessibility dono mein zaroori hai.
