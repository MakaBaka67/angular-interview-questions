# 02. TypeScript for Angular

[Return to index](../README.md) · 25 questions

Official reading: [everyday-types.html](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) · [template-typecheck](https://angular.dev/tools/cli/template-typecheck) · [versions](https://angular.dev/reference/versions)

<!-- VISUAL:START -->

## Visual architecture: TypeScript Strict Compilation

```mermaid
flowchart LR
  A["TS Source + strictTemplates"] --> B["Type Checker"]
  B --> C["Angular ngtsc Compiler"]
  C --> D["Tree-Shakeable JS Bundle"]
```
<!-- VISUAL:END -->

<a name="q026"></a>

### 026. What does TypeScript add to JavaScript in an Angular project?

**Beginner**

**English:** It checks types before execution and supplies editor information. It does not validate network responses at runtime; use runtime checks when crossing external boundaries.

<!-- DEPTH:EN:START -->

**In practice:** Static typing catches incorrect property names or mismatched API contracts before execution. Runtime validation is still required for untrusted network payloads.

<!-- DEPTH:EN:END -->

**Hinglish:** TypeScript code chalne se pehle type errors pakadta aur autocomplete deta hai. API se aaya JSON runtime par validate karna alag kaam hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** TypeScript compile-time errors pakadta hai; network data runtime par validate karna still zaroori hai.

<!-- DEPTH:HI:END -->

<a name="q027"></a>

### 027. Why enable strictNullChecks?

**Beginner**

**English:** It requires code to handle the possibility of null and undefined, preventing accidental dereferences. In Angular templates, optional chaining or conditional branches can narrow unavailable data before display.

<!-- DEPTH:EN:START -->

**In practice:** An optional customer field can be missing while the page is loading. Narrow it before accessing nested properties and choose a deliberate empty-state behavior.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
function label(name: string | null) {
  return name ?? 'Guest';
}
```

**Expected behavior:** label(null) returns Guest rather than accessing null.

**Hinglish:** strictNullChecks compiler ko null aur undefined ignore nahi karne deta. Template mein guarded branch ya optional chaining se missing data safely handle karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Customer data load na hua ho to optional field null ho sakti hai; check aur meaningful fallback do.

<!-- DEPTH:HI:END -->

**Example samjho:** Null case handle karne se runtime crash nahi hota.

<a name="q028"></a>

### 028. How does an interface compare with a type alias?

**Beginner**

**English:** Interfaces describe object contracts and can merge declarations, while type aliases can express unions, tuples and conditional types. Both disappear at runtime, unlike classes and runtime values.

<!-- DEPTH:EN:START -->

**In practice:** Interfaces are useful for extendable object contracts, while aliases express unions, mapped types and primitives. Do not treat either as runtime validation.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
interface Course {
  title: string;
}
type Status = 'draft' | 'published';
```

**Expected behavior:** An interface models object shape; a type alias can model a union.

**Hinglish:** Interface object contract batata hai aur declaration merging kar sakta hai. Type alias unions, tuples aur conditional types bhi express karta hai; dono runtime se erase hote hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** Interface extensible object shape, type alias union/mapped type ke liye useful; runtime type nahi banta.

<!-- DEPTH:HI:END -->

**Example samjho:** Object shape interface se, possible status values union se define karo.

<a name="q029"></a>

### 029. Why cannot an interface be injected directly?

**Intermediate**

**English:** Interfaces are erased from JavaScript output, so an injector has no runtime token for them. Use an InjectionToken typed with that interface and configure a provider value or factory.

<!-- DEPTH:EN:START -->

**In practice:** TypeScript erases interfaces at runtime, so use an InjectionToken for a configurable repository contract. You can then supply production and test providers without changing consumers.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
import { inject, InjectionToken } from '@angular/core';
export interface Config {
  apiOrigin: string;
}
export const CONFIG = new InjectionToken<Config>('CONFIG');
export const providers = [
  { provide: CONFIG, useValue: { apiOrigin: 'https://api.example.invalid' } },
];
// Within an injection context:
const origin = inject(CONFIG).apiOrigin;
```

**Expected behavior:** origin is the configured URL even though Config disappears at runtime.

**Hinglish:** DI ko real runtime token chahiye, lekin interface compiled JS mein nahi hota. Interface se typed InjectionToken banao aur uska value ya factory provider register karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Interface compile-time erase hota hai; DI mein runtime InjectionToken se real/fake repository configure karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Interface erased hai, token runtime identity deta hai.

<a name="q030"></a>

### 030. What is the purpose of generics in a component or service?

**Beginner**

**English:** They keep relationships between input and output types while enabling reuse. A generic data service can return a typed observable rather than casting every response to any.

<!-- DEPTH:EN:START -->

**In practice:** A reusable list can accept Course or User records while keeping item callbacks typed. Generics preserve relationships rather than weakening errors to any.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
type Page<T> = { items: T[]; total: number };
const page: Page<string> = { items: ['Angular'], total: 1 };
```

**Expected behavior:** Page retains the item's concrete type rather than any.

**Hinglish:** Generics input-output types ka relation preserve karte hain. Generic service typed Observable de sakti hai bina har response ko any cast kiye.

<!-- DEPTH:HI:START -->

**Aur samjho:** Generic list Course/User dono handle karke callbacks ka exact type preserve karti hai.

<!-- DEPTH:HI:END -->

**Example samjho:** Generic Page mein item ka type preserve hota hai.

<a name="q031"></a>

### 031. What is a discriminated union and where is it useful?

**Intermediate**

**English:** It combines variants with a shared literal property, enabling safe narrowing. Represent loading, success and failure as tagged states so the view cannot confuse missing data with a real empty value.

<!-- DEPTH:EN:START -->

**In practice:** Represent loading, data and error as distinct tagged variants; rendering can switch on the tag without guessing which optional fields exist.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
type RequestState =
  | { kind: 'loading' }
  | { kind: 'success'; items: string[] }
  | { kind: 'error'; message: string };

function label(s: RequestState) {
  if (s.kind === 'success') return s.items.join(', ');
  if (s.kind === 'error') return s.message;
  return 'Loading...';
}
```

**Expected behavior:** Each branch narrows its fields; label({kind:'success',items:['Angular']}) returns Angular.

**Hinglish:** Discriminated union mein har variant ka common literal tag hota hai. Loading, success aur failure ko alag states rakhoge to impossible UI combinations kam honge.

<!-- DEPTH:HI:START -->

**Aur samjho:** Loading/success/error ko tagged union do; template tag check karke correct fields read kare.

<!-- DEPTH:HI:END -->

**Example samjho:** Success state mein compiler items ko valid samajhta hai.

<a name="q032"></a>

### 032. How does type narrowing work with an Angular HTTP response?

**Intermediate**

**English:** Use a predicate or schema parser at the API boundary to validate unknown data, then expose a properly narrowed domain object. HttpClient generic parameters describe expected data but do not change incoming JSON.

<!-- DEPTH:EN:START -->

**In practice:** Treat response values as unknown until runtime guards confirm their shape, then map them to the domain type. A generic HTTP annotation alone cannot reject malformed server data.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
function isName(x: unknown): x is string {
  return typeof x === 'string';
}
```

**Expected behavior:** A response field can be narrowed after a runtime check.

**Hinglish:** HTTP generic expected shape batata hai, guarantee nahi deta. Pehle unknown response ko predicate/schema se verify karo, phir domain type ke saath use karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Unknown response ko type guard se check karke domain object banao; HTTP generic validation nahi karta.

<!-- DEPTH:HI:END -->

**Example samjho:** API se aaya unknown data check hone ke baad string maana ja sakta hai.

<a name="q033"></a>

### 033. What is the difference between any and unknown?

**Beginner**

**English:** any suppresses type checking; unknown permits storage but requires narrowing before unsafe operations. Use unknown for untrusted responses, errors and external values before validating their shape.

<!-- DEPTH:EN:START -->

**In practice:** Any lets arbitrary operations compile, masking defects. Unknown forces a guard before property access, useful for exceptions, parsed JSON and boundary data.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
function format(x: unknown) {
  return typeof x === 'number' ? x.toFixed(2) : 'Invalid';
}
```

**Expected behavior:** format(4) returns 4.00; unsupported values are handled.

**Hinglish:** any type checking bypass karta hai, unknown ke saath operation karne se pehle narrowing karni padti hai. External input aur error ke liye unknown safer starting point hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** any type checks bypass karta hai; unknown se pehle guard lagana padta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** Unknown ko directly method call nahi kar sakte; type guard lagao.

<a name="q034"></a>

### 034. How do readonly properties help with OnPush views?

**Intermediate**

**English:** Readonly prevents type-checked reassignment of a property, encouraging immutable updates. It does not deep-freeze objects at runtime; when producing a changed list, send a new reference.

<!-- DEPTH:EN:START -->

**In practice:** Readonly prevents accidental edits at compile time, but does not deep-freeze runtime objects. Immutable updates create a new reference that OnPush input checks can observe.

<!-- DEPTH:EN:END -->

**Hinglish:** readonly property ko TS mein reassign karna rokta hai, par nested object freeze nahi karta. OnPush ke liye badla hua object/list nayi reference se bhejo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Readonly compile-time protection hai, deep freeze nahi; immutable reference update use karo.

<!-- DEPTH:HI:END -->

<a name="q035"></a>

### 035. Why avoid using non-null assertions everywhere?

**Intermediate**

**English:** The postfix exclamation tells the compiler to assume a nullable value exists without checking it. It can hide lifecycle assumptions or invalid data; prefer guarded access, required inputs or well-defined initialization.

<!-- DEPTH:EN:START -->

**In practice:** A non-null assertion removes the compiler warning without checking the value. If a required input or route value is genuinely guaranteed, document the invariant; otherwise guard it.

<!-- DEPTH:EN:END -->

**Hinglish:** Non-null assertion compiler ko chup kara deta hai, runtime value check nahi karta. Missing input ya lifecycle timing ko guard, required input ya proper initialization se fix karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Bang operator warning chupata hai, null eliminate nahi karta; guarantee na ho to condition check karo.

<!-- DEPTH:HI:END -->

<a name="q036"></a>

### 036. What does satisfies accomplish for typed constants?

**Intermediate**

**English:** It verifies a literal against a target shape while retaining narrower inferred types where possible. It is useful for configuration maps and route data to catch misspelled keys without broad assertions.

<!-- DEPTH:EN:START -->

**In practice:** Use satisfies for a config object to validate required fields while preserving literal types. This is useful for route-like declarations and strongly typed feature maps.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
type Status = 'pending' | 'done';
const labels = {
  pending: 'Waiting',
  done: 'Ready',
} satisfies Record<Status, string>;
```

**Expected behavior:** Removing done produces a type error; this catches an incomplete mapping.

**Hinglish:** satisfies kisi literal ko expected shape ke against check karta hai, par useful inferred specific types rakhta hai. Route configuration mein spelling errors pakadne mein madad milti hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** satisfies structure validate karta hai aur literal type preserve rehta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** Missing key compile time par pakdi jaati hai.

<a name="q037"></a>

### 037. How do utility types Partial and Required differ?

**Intermediate**

**English:** Partial makes all top-level properties optional; Required removes their optional markers. Neither performs runtime validation nor applies recursively to nested objects by default.

<!-- DEPTH:EN:START -->

**In practice:** Partial is useful for patch requests; Required expresses a complete shape. Runtime validation must still distinguish omitted keys from explicit invalid values.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
type Profile = { name: string; city?: string };
type Edit = Partial<Profile>;
type Complete = Required<Profile>;
```

**Expected behavior:** Edit allows both fields to be absent; Complete requires city too.

**Hinglish:** Partial top-level properties optional karta hai, Required optional markers hatata hai. Nested object par automatic recursive rule nahi lagta aur runtime validation bhi nahi hoti.

<!-- DEPTH:HI:START -->

**Aur samjho:** Partial edit payload ke liye, Required complete state ke liye; runtime missing values bhi check karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Partial optional banata hai, Required required.

<a name="q038"></a>

### 038. When is Pick preferable to passing a full domain model?

**Intermediate**

**English:** Pick creates a subset of properties at the type level, documenting the minimum data a view needs. This reduces coupling and accidental access, although it does not remove actual extra runtime properties by itself.

<!-- DEPTH:EN:START -->

**In practice:** Expose a list-row DTO containing name and ID rather than a whole Account model. This clarifies dependencies and reduces accidental display of private values.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
type Account = { name: string; id: number; secret: string };
type PublicCard = Pick<Account, 'name' | 'id'>;
```

**Expected behavior:** The public view contract only contains the chosen fields; type alone does not redact runtime data.

**Hinglish:** Pick domain type se required fields ka contract banata hai. View ko poore model se couple karne ki zaroorat nahi; actual JS object ke extra fields khud nahi hatte.

<!-- DEPTH:HI:START -->

**Aur samjho:** UI DTO sirf needed keys rakhe; complete Account object share karna zaroori nahi.

<!-- DEPTH:HI:END -->

**Example samjho:** Pick se narrow contract milta hai, runtime secret remove alag se karo.

<a name="q039"></a>

### 039. How does an index signature compare with Record?

**Intermediate**

**English:** An index signature describes values for general keys of a given type. Record creates a mapped shape over a specified key set, useful for exhaustive status-to-label mappings.

<!-- DEPTH:EN:START -->

**In practice:** Record with a finite union can enforce a key for every known category. An open string index signature describes dictionaries with dynamically named entries.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const scores: Record<'math' | 'english', number> = { math: 90, english: 88 };
```

**Expected behavior:** Both keys must be present with numeric values.

**Hinglish:** Index signature general key type ke values describe karti hai. Record fixed key union ko mapped type bana sakta hai, jaise har status ka display label.

<!-- DEPTH:HI:START -->

**Aur samjho:** Fixed key union wala Record completeness enforce karta hai; open dictionary dynamic keys handle karti hai.

<!-- DEPTH:HI:END -->

**Example samjho:** Record known keys par values ka type enforce karta hai.

<a name="q040"></a>

### 040. What does keyof produce?

**Intermediate**

**English:** It produces a union of allowed property keys for a type. A helper using a key constrained by keyof can access typed fields without arbitrary string assumptions.

<!-- DEPTH:EN:START -->

**In practice:** Use keyof for safe field names in a generic grid; changing the model changes the allowed keys. It does not enumerate actual runtime properties.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
type Book = { title: string; pages: number };
type BookKey = keyof Book; // 'title' | 'pages'
```

**Expected behavior:** Only the two declared keys belong to BookKey.

**Hinglish:** keyof type ke possible property keys ka union deta hai. Generic helper ko K extends keyof T se constrain karke valid key access kar sakte ho.

<!-- DEPTH:HI:START -->

**Aur samjho:** keyof generic grid ke allowed field names compile-time par check karta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** keyof properties ke names ka union deta hai.

<a name="q041"></a>

### 041. What is a conditional type?

**Advanced**

**English:** A type-level branch selects one result depending on whether a type extends another. It is useful for helper signatures but can make code harder to read; introduce it only when it clarifies the relationship.

<!-- DEPTH:EN:START -->

**In practice:** Conditional types model decisions based on type relationships, such as extracting an array element. Avoid excessively recursive definitions that harm inference and readability.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
type Item<T> = T extends (infer U)[] ? U : T;
type Example = Item<number[]>; // number
```

**Expected behavior:** The conditional type extracts an array element type.

**Hinglish:** Conditional type extends ke result par type-level branch choose karta hai. Powerful hai, par simple contract ko unnecessary complex mat banao.

<!-- DEPTH:HI:START -->

**Aur samjho:** Conditional type compile-time condition use karta hai; unnecessary complex recursive types avoid karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Conditional type array ho to item type nikalta hai.

<a name="q042"></a>

### 042. How does mapped type inference help reactive forms?

**Advanced**

**English:** Mapped types can model a domain object's fields as corresponding FormControl types. Account for optional fields and nullability explicitly instead of relying on casts that conceal disabled or missing controls.

<!-- DEPTH:EN:START -->

**In practice:** A mapped type can derive one FormControl for every property of a domain shape, but the control nullability and disabled-field semantics must still be handled.

<!-- DEPTH:EN:END -->

**Hinglish:** Mapped types se domain fields ko typed FormControl structure mein map kar sakte ho. Optional, nullable aur disabled field semantics ko casts se chhupana nahi chahiye.

<!-- DEPTH:HI:START -->

**Aur samjho:** Mapped type field-control relation maintain karta hai; null/disabled form rules alag samjho.

<!-- DEPTH:HI:END -->

<a name="q043"></a>

### 043. What is function overload resolution?

**Intermediate**

**English:** Multiple signatures describe supported call patterns, while the implementation handles them. Callers see the declared overload signatures, not an arbitrarily permissive implementation signature.

<!-- DEPTH:EN:START -->

**In practice:** Public overload signatures describe valid call shapes, while the implementation handles all cases. Test ambiguous unions rather than using casts to silence invalid calls.

<!-- DEPTH:EN:END -->

**Hinglish:** Overload signatures caller ko allowed call patterns batati hain. Implementation signature sabko handle karti hai, lekin caller ke liye arbitrary extra pattern automatically valid nahi hota.

<!-- DEPTH:HI:START -->

**Aur samjho:** Overloads valid calls describe karte hain, implementation sab cases handle kare; cast laga kar error mat chhupao.

<!-- DEPTH:HI:END -->

<a name="q044"></a>

### 044. Why might a union be better than an enum?

**Intermediate**

**English:** A string literal union requires no emitted object and works naturally with serialized data. An enum creates runtime values in common cases; prefer whichever expresses the model and interoperability clearly.

<!-- DEPTH:EN:START -->

**In practice:** A string literal union often maps directly to values already exchanged with an API, with no emitted enum object. Enums may be justified when named runtime constants are needed.

<!-- DEPTH:EN:END -->

**Hinglish:** String union runtime object emit nahi karti aur JSON se naturally match hoti hai. Enum runtime values de sakta hai; interoperability aur readability ke hisaab se choose karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Literal union API status ke liye simple hai; enum tab useful ho sakta hai jab runtime constants chahiye.

<!-- DEPTH:HI:END -->

<a name="q045"></a>

### 045. What is variance relevant to typed callback inputs?

**Advanced**

**English:** A consumer expecting a callback for all domain records cannot safely accept one limited to a subtype. Strict function checking helps expose such incompatibilities; avoid casting callback types to silence it.

<!-- DEPTH:EN:START -->

**In practice:** A callback accepting every Animal is not equivalent to one accepting only Dog. Strict function type checking avoids passing a value the narrower callback cannot handle.

<!-- DEPTH:EN:END -->

**Hinglish:** Jo callback sab records accept karni chahiye use sirf ek subtype handle karne wali callback se replace nahi kar sakte. Strict checking aisi mismatch pakadti hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Callback ke accepted arguments compatible hone chahiye; narrow function ko wider input mat do.

<!-- DEPTH:HI:END -->

<a name="q046"></a>

### 046. An API returns 42 in a field declared as string. Why does TypeScript not reject the response?

**Scenario**

**English:** TS types are erased and the generic HTTP type is an assertion about server data. Validate it at the boundary, report invalid responses and avoid rendering assumptions on unchecked payloads.

<!-- DEPTH:EN:START -->

**In practice:** The emitted application has no TypeScript runtime type table. Validate the returned object at the API boundary and surface a controlled error or fallback.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const raw: unknown = 42;
if (typeof raw !== 'string') throw new TypeError('Expected text');
```

**Expected behavior:** An incorrect network field is rejected at runtime.

**Hinglish:** Server ne number bheja ho aur TS type string likha ho to browser JSON ko reject nahi karega. Type erasure ke kaaran runtime shape validation explicitly karni hogi.

<!-- DEPTH:HI:START -->

**Aur samjho:** TS runtime mein missing hota hai; wrong API field ko boundary par parse/validate karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Generic HTTP type validation nahi karta; runtime check lagana padega.

<a name="q047"></a>

### 047. A template reports an optional item cannot be read. What is the right fix?

**Scenario**

**English:** Model the possible absence explicitly and guard the view with an appropriate conditional branch. Inside the branch the compiler can narrow the value; forcing a non-null assertion may hide a real rendering race.

<!-- DEPTH:EN:START -->

**In practice:** If a value is genuinely optional during loading, render conditionally or show a placeholder. Avoid asserting non-null solely to make the template compile.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
@if (course; as c) {
  <h2>{{ c.title }}</h2>
}
```

**Expected behavior:** The guarded branch only renders when course is truthy.

**Hinglish:** Optional item ka template error missing state ki sachchi possibility dikha sakta hai. @if se existence check karo; bina check non-null assertion mat lagao.

<!-- DEPTH:HI:START -->

**Aur samjho:** Optional data load hone tak fallback UI rakho, bang assertion se error hide mat karo.

<!-- DEPTH:HI:END -->

**Example samjho:** @if ke andar optional course ka valid value available hai.

<a name="q048"></a>

### 048. What does strictTemplates add to TypeScript checks?

**Advanced**

**English:** Angular generates template checking code so binding targets, input types and inferred template context can be checked. This catches invalid properties and incompatible values that TypeScript alone cannot see in HTML.

<!-- DEPTH:EN:START -->

**In practice:** Strict templates check bindings, events and inferred directive types, catching mistakes otherwise only seen after rendering. Keep it enabled in CI and test legacy migrations.

<!-- DEPTH:EN:END -->

**Hinglish:** strictTemplates Angular HTML bindings ko bhi type-check karta hai: property names, input values aur template context. Sirf TypeScript compiler JS code se ye sab errors nahi pakadta.

<!-- DEPTH:HI:START -->

**Aur samjho:** strictTemplates binding/event type mismatch build mein pakadta hai; CI mein enable rakho.

<!-- DEPTH:HI:END -->

<a name="q049"></a>

### 049. How should class member visibility be chosen?

**Intermediate**

**English:** Expose view-facing members in a way compatible with template checking; keep implementation state private and public contracts minimal. Use protected template-only members if project conventions support them.

<!-- DEPTH:EN:START -->

**In practice:** Expose only template-facing and public API members intentionally; use private for implementation details and protected where template access is intended. Prefer readable boundaries over indiscriminate public fields.

<!-- DEPTH:EN:END -->

**Hinglish:** Template ko jo members chahiye unhe compatible visibility do. Internal implementation private rakho, aur template-only member ko protected rakhna suitable ho sakta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Template API aur internal implementation separate rakho; har property public mat banao.

<!-- DEPTH:HI:END -->

<a name="q050"></a>

### 050. You have a domain timestamp returned as a string. Should a type annotation Date be enough?

**Scenario**

**English:** No. JSON does not create Date instances. Parse and validate the timestamp using an explicit timezone policy, handle invalid values and expose a Date or normalized representation only after conversion.

<!-- DEPTH:EN:START -->

**In practice:** Convert timestamps at a boundary and define timezone behavior. A Date annotation on a returned string does not construct an object or validate its date.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const date = new Date('2027-01-15T10:00:00Z');
if (Number.isNaN(date.valueOf())) throw new Error('Invalid date');
```

**Expected behavior:** Explicit parsing produces a Date object and rejects invalid input.

**Hinglish:** JSON date string ko Date object mein convert nahi karta. Timezone clear rakho, string parse aur validate karo, phir valid Date ya standardized format use karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Timestamp string ko explicitly Date mein parse karo aur timezone clear rakho.

<!-- DEPTH:HI:END -->

**Example samjho:** String type annotate karne se Date nahi banta; parse aur validate karo.
