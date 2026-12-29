# 03. Components, lifecycle and composition

[Return to index](../README.md) · 25 questions

Official reading: [components](https://angular.dev/guide/components) · [lifecycle](https://angular.dev/guide/components/lifecycle) · [inputs](https://angular.dev/guide/components/inputs) · [outputs](https://angular.dev/guide/components/outputs)

<a name="q051"></a>

### 051. How does a parent provide values to a child component?

**Beginner**

Bind its input property in the parent template. The child declares an input contract; it should treat incoming objects as owned by the parent unless the API explicitly describes mutable shared state.

<a name="q052"></a>

### 052. How does a child announce an event?

**Beginner**

Declare an output, emit a meaningful value and let the parent choose how to react. Output events are component API contracts, not native DOM events that bubble automatically.

<a name="q053"></a>

### 053. What is a signal-based input?

**Intermediate**

The input function defines a read-only signal whose value Angular updates from a bound consumer. Read it with parentheses, and use a computed signal to transform or combine it.

<a name="q054"></a>

### 054. How does input.required differ from an optional input?

**Intermediate**

It requires a consumer to supply a binding, enabling template diagnostics and a nonoptional inferred signal type. Do not read it prematurely during class construction before Angular has set the value.

<a name="q055"></a>

### 055. What are input transforms?

**Intermediate**

A transform normalizes incoming values when Angular writes the input. Keep it pure and statically analyzable, for instance coercing a boolean or parsing an accepted value shape.

<a name="q056"></a>

### 056. How does output() compare with EventEmitter?

**Intermediate**

output() declares a typed component output reference, while traditional decorator-based EventEmitter still exists for older code. Do not use EventEmitter as an application-wide event bus; use an explicit RxJS or state API.

<a name="q057"></a>

### 057. What does model() provide?

**Intermediate**

A model input exposes writable signal state and a matching change output for two-way binding. It works well for truly controlled values; a child should not silently mutate unrelated parent state.

<a name="q058"></a>

### 058. When is the constructor invoked compared to ngOnInit?

**Intermediate**

The constructor initializes the instance and injected dependencies; ngOnInit runs once when initial inputs have been set. Avoid accessing input-dependent values in constructor initializers.

<a name="q059"></a>

### 059. What information can ngOnChanges expose?

**Intermediate**

It receives SimpleChanges for changed inputs with previous/current values and firstChange information. It does not automatically observe mutation inside an object when its bound reference stays the same.

<a name="q060"></a>

### 060. When would ngDoCheck be appropriate?

**Intermediate**

It allows custom checks during change detection when needed by legacy integration. Because it can run often, prefer clear signal or immutable input updates rather than embedding expensive comparison logic in it.

<a name="q061"></a>

### 061. What is a view query?

**Intermediate**

It finds elements, directives or components declared in the component's own template. Modern signal queries update when matching views change; decorator queries have lifecycle timing that must be respected.

<a name="q062"></a>

### 062. How does a content query differ from a view query?

**Intermediate**

A content query searches projected content supplied by a consumer, whereas a view query searches within the declaring component's view. Encapsulation prevents arbitrary searching across nested component views.

<a name="q063"></a>

### 063. What is ngAfterViewInit used for?

**Intermediate**

It is called once after the component's view initializes. Use it to coordinate with initialized view children, but avoid writes that change already-checked template values in that same detection pass.

<a name="q064"></a>

### 064. What is ngAfterContentInit used for?

**Intermediate**

It runs once after projected content initialization; content queries are available by this stage. Use it for content-dependent integration rather than generic data fetching.

<a name="q065"></a>

### 065. What does ngOnDestroy handle?

**Intermediate**

It runs as Angular destroys the instance. Release non-Angular resources, timers and manual subscriptions; DestroyRef offers scope-bound cleanup registration closer to setup code.

<a name="q066"></a>

### 066. What do afterNextRender and afterEveryRender allow?

**Advanced**

They schedule browser-side callbacks after Angular's rendering work. They do not execute during server rendering or prerendering, and rendering completion alone does not prove a particular deferred component has hydrated. Use the read/write phases for layout, and consider afterRenderEffect for reactive DOM integrations.

<a name="q067"></a>

### 067. How should DOM-dependent libraries be integrated with a component?

**Advanced**

Initialize on browser render when the target exists, update via explicit inputs, and dispose in DestroyRef. Keep the dependency out of server evaluation paths and ensure repeated mount/unmount does not duplicate listeners.

<a name="q068"></a>

### 068. What is multi-slot content projection?

**Beginner**

ng-content selectors assign supplied nodes to specific projection slots, such as header and body. Angular processes projection at compile time; it is not the same as dynamically inserting an arbitrary template.

<a name="q069"></a>

### 069. How can a component offer a custom rendering slot?

**Intermediate**

Accept or query a TemplateRef and render it through NgTemplateOutlet with a documented context. This lets consumers provide a view while the wrapper owns list layout and behavior.

<a name="q070"></a>

### 070. When would dynamic component creation be useful?

**Intermediate**

A dashboard may need a different component for each approved widget type. Use the public dynamic creation API with an injector and explicit input updates; avoid dynamically evaluating arbitrary component code.

<a name="q071"></a>

### 071. How does style encapsulation affect a component?

**Intermediate**

Emulated encapsulation scopes selectors using generated markers. Shadow DOM uses browser boundaries when selected; none makes styles global. Global styles, inherited properties and specificity still matter.

<a name="q072"></a>

### 072. A component mutates an input array and the parent unexpectedly changes. How would you fix it?

**Scenario**

Expose an immutable input contract and compute a new array on user action, then emit the requested change. Parent state remains the authority; test that original items are not mutated.

<a name="q073"></a>

### 073. A dialog remains subscribed after being closed. What is the likely issue?

**Scenario**

A manual subscription outlives the component. Bind it to DestroyRef through takeUntilDestroyed or use the async pipe where appropriate; also tear down event listeners and timers owned by the dialog.

<a name="q074"></a>

### 074. A child output never reaches the parent. What would you check?

**Scenario**

Verify the exact output name and parent event binding, ensure emit occurs, and inspect whether the child is a different rendered instance. Angular outputs do not bubble through arbitrary DOM ancestors.

<a name="q075"></a>

### 075. What makes a component API suitable for a shared design library?

**Advanced**

Prefer explicit typed inputs, meaningful outputs, controlled state, accessibility contracts, predictable styling and a small stable surface. Include examples and tests for expected consumer behavior, not internal implementation.
