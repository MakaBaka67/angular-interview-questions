# 04. Templates, binding and control flow

[Return to index](../README.md) · 25 questions

Official reading: [templates](https://angular.dev/guide/templates) · [binding](https://angular.dev/guide/templates/binding) · [control-flow](https://angular.dev/guide/templates/control-flow) · [variables](https://angular.dev/guide/templates/variables)

<a name="q076"></a>

### 076. What does interpolation render?

**Beginner**

Double braces evaluate a template expression and render its string representation in text. Angular escapes normal text interpolation so untrusted strings are not executed as markup.

<a name="q077"></a>

### 077. What is property binding?

**Beginner**

Square brackets pass an expression value to a DOM property or directive/component input. Unlike plain HTML attributes, property binding can pass booleans, objects and other typed values.

<a name="q078"></a>

### 078. How is attribute binding different from property binding?

**Beginner**

Use attr bindings for attributes without matching DOM properties, such as some ARIA attributes. Setting an attribute to null removes it; setting a property updates the live element property.

<a name="q079"></a>

### 079. What does event binding do?

**Beginner**

Parentheses subscribe a handler to a DOM or component event. The expression can receive the event value via the event variable; keep complex logic in the class rather than inside a long template statement.

<a name="q080"></a>

### 080. What is the meaning of banana-in-a-box syntax?

**Intermediate**

Two-way binding combines property and matching change-event bindings. It can target ngModel or a model input, but it does not make every arbitrary property automatically two-way.

<a name="q081"></a>

### 081. Why use a class binding instead of string concatenation for conditional styles?

**Intermediate**

A class binding clearly expresses a condition and lets Angular manage the chosen classes. Reserve style interpolation for values that genuinely depend on model data and avoid generating unchecked CSS.

<a name="q082"></a>

### 082. How do style bindings support units?

**Intermediate**

A binding such as [style.width.px] appends the unit to a numeric value. It is more explicit than repeatedly building strings and makes null removal behavior clearer.

<a name="q083"></a>

### 083. How does the @if block improve conditional rendering?

**Beginner**

It conditionally includes a branch of the template and can introduce an alias for a condition result. Unlike hiding with CSS, an absent branch does not maintain the rendered child view.

<a name="q084"></a>

### 084. What is @else if useful for?

**Intermediate**

It chooses one branch among ordered conditions. Use it for distinct display states such as loading, error and ready; avoid overlapping flags that can represent impossible UI states.

<a name="q085"></a>

### 085. How does @for use track to update rendered rows?

**Intermediate**

A track expression identifies each item so Angular can reuse views across updates. Prefer a stable unique domain identifier for reorderable collections instead of object identity or array index.

<a name="q086"></a>

### 086. What does @empty show?

**Beginner**

It supplies markup when an @for iterable has no items. It does not distinguish loading from a legitimate empty list, so render loading/error states separately when needed.

<a name="q087"></a>

### 087. When is tracking by index acceptable?

**Intermediate**

It is appropriate for stable lists whose ordering and membership never change unexpectedly. For editable or sortable collections, a stable item ID avoids associating local UI state with a different record.

<a name="q088"></a>

### 088. What is @switch suited to?

**Intermediate**

It renders cases for a discriminant value and can include a default branch. It works well with tagged state unions; current Angular also supports exhaustive-check features per release documentation.

<a name="q089"></a>

### 089. What does @let provide?

**Intermediate**

It binds the result of a template expression to a local variable, reducing repetition and improving readability. The value is updated through the rendering model rather than being assignable like a normal JavaScript let.

<a name="q090"></a>

### 090. What is a template reference variable?

**Intermediate**

A reference variable names an element, exported directive or template instance for use in its view. It is not general component state and its scope depends on where it is declared.

<a name="q091"></a>

### 091. How do local template variables differ from component properties?

**Intermediate**

Locals belong to an embedded template/view and may shadow component properties. Component properties are accessible through the component instance; explicit naming prevents confusing similarly named values.

<a name="q092"></a>

### 092. What are angular template expressions allowed to do?

**Advanced**

They evaluate values and supported operators rather than arbitrary JavaScript programs; event statements have somewhat different syntax. Consult the current expression-syntax docs instead of expecting assignment or declaration syntax to match JavaScript.

<a name="q093"></a>

### 093. How does safe navigation differ in a template?

**Intermediate**

Optional chaining prevents a property read from throwing when its receiver is absent. Angular template optional chaining yields null in that case, unlike JavaScript's undefined result; handle both where appropriate.

<a name="q094"></a>

### 094. Why avoid repeated heavy calculations in a template expression?

**Intermediate**

The view may reevaluate expressions across checks, multiplying work by row count. Compute a cached signal, pure transform or derived view model when inputs change rather than sorting in the template.

<a name="q095"></a>

### 095. What does NgTemplateOutlet enable?

**Intermediate**

It renders a TemplateRef with a supplied context at another location. Import the directive and document context keys so reusable rows or slots receive well-defined values.

<a name="q096"></a>

### 096. Why can two repeated async bindings trigger duplicate requests?

**Scenario**

Each subscription to a cold observable can start its own work. Bind once into a local template value when possible, or deliberately share the stream and define its lifecycle.

<a name="q097"></a>

### 097. A form label disappears when a checkbox is unchecked. Would CSS or @if be better?

**Scenario**

Choose @if when the control and its child state should cease to exist; use CSS visibility/display when preserving the DOM and state is deliberate. Consider screen-reader and focus behavior in both cases.

<a name="q098"></a>

### 098. A list reorders but text from one input appears on another row. What should you inspect?

**Scenario**

Check for index or unstable key tracking and mutable records. Give each record a unique persistent ID; use that ID for row identity and keep input state tied to its domain object.

<a name="q099"></a>

### 099. How do template type checking and pipes affect inferred types?

**Advanced**

The compiler checks the pipe's transform signature and binds its result to the destination expression or input. A broadly typed pipe obscures type safety; use meaningful parameter and return types.

<a name="q100"></a>

### 100. A button receives disabled="false" but remains disabled. Why?

**Scenario**

Boolean HTML attributes are true by presence, even when their text is false. Use property binding [disabled]="isBusy" so the button's boolean property changes correctly.
