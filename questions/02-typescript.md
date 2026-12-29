# 02. TypeScript for Angular

[Return to index](../README.md) · 25 questions

Official reading: [everyday-types.html](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) · [template-typecheck](https://angular.dev/tools/cli/template-typecheck) · [versions](https://angular.dev/reference/versions)

<a name="q026"></a>

### 026. What does TypeScript add to JavaScript in an Angular project?

**Beginner**

It checks types before execution and supplies editor information. It does not validate network responses at runtime; use runtime checks when crossing external boundaries.

<a name="q027"></a>

### 027. Why enable strictNullChecks?

**Beginner**

It requires code to handle the possibility of null and undefined, preventing accidental dereferences. In Angular templates, optional chaining or conditional branches can narrow unavailable data before display.

<a name="q028"></a>

### 028. How does an interface compare with a type alias?

**Beginner**

Interfaces describe object contracts and can merge declarations, while type aliases can express unions, tuples and conditional types. Both disappear at runtime, unlike classes and runtime values.

<a name="q029"></a>

### 029. Why cannot an interface be injected directly?

**Intermediate**

Interfaces are erased from JavaScript output, so an injector has no runtime token for them. Use an InjectionToken typed with that interface and configure a provider value or factory.

<a name="q030"></a>

### 030. What is the purpose of generics in a component or service?

**Beginner**

They keep relationships between input and output types while enabling reuse. A generic data service can return a typed observable rather than casting every response to any.

<a name="q031"></a>

### 031. What is a discriminated union and where is it useful?

**Intermediate**

It combines variants with a shared literal property, enabling safe narrowing. Represent loading, success and failure as tagged states so the view cannot confuse missing data with a real empty value.

<a name="q032"></a>

### 032. How does type narrowing work with an Angular HTTP response?

**Intermediate**

Use a predicate or schema parser at the API boundary to validate unknown data, then expose a properly narrowed domain object. HttpClient generic parameters describe expected data but do not change incoming JSON.

<a name="q033"></a>

### 033. What is the difference between any and unknown?

**Beginner**

any suppresses type checking; unknown permits storage but requires narrowing before unsafe operations. Use unknown for untrusted responses, errors and external values before validating their shape.

<a name="q034"></a>

### 034. How do readonly properties help with OnPush views?

**Intermediate**

Readonly prevents type-checked reassignment of a property, encouraging immutable updates. It does not deep-freeze objects at runtime; when producing a changed list, send a new reference.

<a name="q035"></a>

### 035. Why avoid using non-null assertions everywhere?

**Intermediate**

The postfix exclamation tells the compiler to assume a nullable value exists without checking it. It can hide lifecycle assumptions or invalid data; prefer guarded access, required inputs or well-defined initialization.

<a name="q036"></a>

### 036. What does satisfies accomplish for typed constants?

**Intermediate**

It verifies a literal against a target shape while retaining narrower inferred types where possible. It is useful for configuration maps and route data to catch misspelled keys without broad assertions.

<a name="q037"></a>

### 037. How do utility types Partial and Required differ?

**Intermediate**

Partial makes all top-level properties optional; Required removes their optional markers. Neither performs runtime validation nor applies recursively to nested objects by default.

<a name="q038"></a>

### 038. When is Pick preferable to passing a full domain model?

**Intermediate**

Pick creates a subset of properties at the type level, documenting the minimum data a view needs. This reduces coupling and accidental access, although it does not remove actual extra runtime properties by itself.

<a name="q039"></a>

### 039. How does an index signature compare with Record?

**Intermediate**

An index signature describes values for general keys of a given type. Record creates a mapped shape over a specified key set, useful for exhaustive status-to-label mappings.

<a name="q040"></a>

### 040. What does keyof produce?

**Intermediate**

It produces a union of allowed property keys for a type. A helper using a key constrained by keyof can access typed fields without arbitrary string assumptions.

<a name="q041"></a>

### 041. What is a conditional type?

**Advanced**

A type-level branch selects one result depending on whether a type extends another. It is useful for helper signatures but can make code harder to read; introduce it only when it clarifies the relationship.

<a name="q042"></a>

### 042. How does mapped type inference help reactive forms?

**Advanced**

Mapped types can model a domain object's fields as corresponding FormControl types. Account for optional fields and nullability explicitly instead of relying on casts that conceal disabled or missing controls.

<a name="q043"></a>

### 043. What is function overload resolution?

**Intermediate**

Multiple signatures describe supported call patterns, while the implementation handles them. Callers see the declared overload signatures, not an arbitrarily permissive implementation signature.

<a name="q044"></a>

### 044. Why might a union be better than an enum?

**Intermediate**

A string literal union requires no emitted object and works naturally with serialized data. An enum creates runtime values in common cases; prefer whichever expresses the model and interoperability clearly.

<a name="q045"></a>

### 045. What is variance relevant to typed callback inputs?

**Advanced**

A consumer expecting a callback for all domain records cannot safely accept one limited to a subtype. Strict function checking helps expose such incompatibilities; avoid casting callback types to silence it.

<a name="q046"></a>

### 046. An API returns 42 in a field declared as string. Why does TypeScript not reject the response?

**Scenario**

TS types are erased and the generic HTTP type is an assertion about server data. Validate it at the boundary, report invalid responses and avoid rendering assumptions on unchecked payloads.

<a name="q047"></a>

### 047. A template reports an optional item cannot be read. What is the right fix?

**Scenario**

Model the possible absence explicitly and guard the view with an appropriate conditional branch. Inside the branch the compiler can narrow the value; forcing a non-null assertion may hide a real rendering race.

<a name="q048"></a>

### 048. What does strictTemplates add to TypeScript checks?

**Advanced**

Angular generates template checking code so binding targets, input types and inferred template context can be checked. This catches invalid properties and incompatible values that TypeScript alone cannot see in HTML.

<a name="q049"></a>

### 049. How should class member visibility be chosen?

**Intermediate**

Expose view-facing members in a way compatible with template checking; keep implementation state private and public contracts minimal. Use protected template-only members if project conventions support them.

<a name="q050"></a>

### 050. You have a domain timestamp returned as a string. Should a type annotation Date be enough?

**Scenario**

No. JSON does not create Date instances. Parse and validate the timestamp using an explicit timezone policy, handle invalid values and expose a Date or normalized representation only after conversion.
