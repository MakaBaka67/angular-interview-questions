# 05. Directives, pipes and DOM integration

[Return to index](../README.md) · 25 questions

Official reading: [directives](https://angular.dev/guide/directives) · [pipes](https://angular.dev/guide/templates/pipes) · [host-elements](https://angular.dev/guide/components/host-elements) · [dom-apis](https://angular.dev/guide/components/dom-apis)

<a name="q101"></a>

### 101. What is an Angular directive?

**Beginner**

A directive attaches reusable behavior to matching template nodes. A component is a directive with its own template; other directives can change host behavior without supplying a new view.

<a name="q102"></a>

### 102. What is an attribute directive?

**Beginner**

It attaches behavior to an existing element or component, for example changing styling or keyboard interaction. It uses a selector and is imported into the consuming template scope.

<a name="q103"></a>

### 103. How does a structural directive differ from an attribute directive?

**Intermediate**

A structural directive manages embedded views through template/container mechanisms rather than simply modifying an existing host. Modern built-in control-flow blocks are compiler syntax, not custom structural directives.

<a name="q104"></a>

### 104. How is the asterisk structural directive shorthand represented?

**Intermediate**

Angular desugars the shorthand into an ng-template with the relevant directive and bindings. Multiple shorthand structural directives cannot share the same host because one shorthand introduces one template.

<a name="q105"></a>

### 105. What does TemplateRef represent?

**Intermediate**

It is the definition of an embedded template that can create views with a context. It is not a direct copy of a live DOM subtree.

<a name="q106"></a>

### 106. What is ViewContainerRef used for?

**Intermediate**

It manages ordered attached views at a container location, allowing creation, insertion, detachment or clearing. It can also create dynamic components within a managed view lifecycle.

<a name="q107"></a>

### 107. What does ng-container render?

**Intermediate**

It groups template constructs without adding an ordinary DOM wrapper. It is useful around template-only control flow, outlets or directives where an extra layout element would be undesirable.

<a name="q108"></a>

### 108. How do host bindings help a custom directive?

**Intermediate**

They connect directive state to host classes, attributes and properties without imperative DOM updates. This integrates with Angular rendering and improves the declarative behavior contract.

<a name="q109"></a>

### 109. What is a host event listener?

**Intermediate**

A host listener reacts to a relevant event on the directive/component host and may support documented global event targets. Keep handlers short and ensure cleanup for any independent browser listener.

<a name="q110"></a>

### 110. What are host directives?

**Advanced**

Directive composition attaches reusable directive behavior to a component or another directive. Explicitly expose only the composed inputs and outputs you want as part of the host API.

<a name="q111"></a>

### 111. Why avoid directly reading nativeElement for ordinary styling?

**Intermediate**

It couples a component to browser implementation and can bypass rendering abstractions. Prefer bindings or public rendering integration; direct DOM access may be justified for APIs such as focus but must account for SSR.

<a name="q112"></a>

### 112. What does Renderer2 offer?

**Intermediate**

It exposes rendering operations such as setting properties and listeners. It is not automatic sanitization and does not make all DOM manipulation safe for SSR or hydration; use declarative templates when possible.

<a name="q113"></a>

### 113. What is a pipe?

**Beginner**

It converts a value for display in the template, for example numbers and dates. It should not secretly change application state or hide expensive side effects.

<a name="q114"></a>

### 114. How does a pure pipe decide when to rerun?

**Intermediate**

Angular calls a pure pipe when relevant primitive inputs change or object reference inputs change. Mutating an array in place may leave its output unchanged until a new reference is supplied.

<a name="q115"></a>

### 115. What is an impure pipe and its performance tradeoff?

**Intermediate**

It is eligible for checks even when input references remain unchanged. This can be useful for selected dynamic work, but it may run frequently and should avoid heavy computation or side effects.

<a name="q116"></a>

### 116. What does DatePipe support beyond basic date formatting?

**Beginner**

It accepts a format, timezone and locale options. It changes display representation, not underlying domain state; use explicit timezone policies for cross-region dates.

<a name="q117"></a>

### 117. How can CurrencyPipe represent Indian rupees?

**Beginner**

Pass the currency code INR and configure the appropriate locale for display conventions. Currency formatting is presentation; use integer minor units or a decimal strategy for financial calculation.

<a name="q118"></a>

### 118. What does the async pipe manage?

**Intermediate**

It subscribes to an asynchronous value source, updates the view on emitted/resolved values, and releases an observable subscription as appropriate when replaced or destroyed. It does not automatically share independent subscriptions.

<a name="q119"></a>

### 119. How can chained pipes improve readability?

**Intermediate**

Apply small composable transformations when their intermediate types make sense. Avoid complicated chains that hide business logic or duplicate expensive work; derive a view model instead.

<a name="q120"></a>

### 120. Why should sort/filter pipes not mutate caller-owned inputs?

**Intermediate**

Mutations make rendering behavior depend on evaluation order and can corrupt shared state. Return a new result or use an immutable algorithm, especially under OnPush and signal-based updates.

<a name="q121"></a>

### 121. What is the risk of using a pipe to fetch remote data?

**Advanced**

Pure pipe execution is intended as a transformation and impure pipes may run often; fetching creates uncontrolled side effects and subscriptions. Own requests explicitly in a service/stream and render results.

<a name="q122"></a>

### 122. A custom directive appears inert. What should you check?

**Scenario**

Confirm selector matching, template imports and whether input values actually change. Inspect host attributes/classes and test the directive in an isolated host instead of assuming its constructor is never invoked.

<a name="q123"></a>

### 123. A custom date pipe formats a timestamp differently after deployment. What should you inspect?

**Scenario**

Verify input timezone interpretation, locale registration and formatting settings on client/server. An ISO timestamp with explicit offset avoids ambiguous local-time parsing.

<a name="q124"></a>

### 124. A drag-and-drop directive leaks listeners. How should it own cleanup?

**Scenario**

Use a supported directive/CDK API and register termination for pointer interactions. Release global listeners on drag end and destruction and test cancel plus navigation paths.

<a name="q125"></a>

### 125. When does a custom directive outperform a shared component for reuse?

**Advanced**

Use a directive when enhancing behavior of an existing semantic element without imposing layout. Use a component when you need a stable rendered structure and explicit content slots; keep accessibility invariants either way.
