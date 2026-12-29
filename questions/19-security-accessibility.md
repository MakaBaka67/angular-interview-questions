# 19. Security, accessibility and internationalization

[Return to index](../README.md) · 25 questions

Official reading: [security](https://angular.dev/best-practices/security) · [a11y](https://angular.dev/best-practices/a11y) · [i18n](https://angular.dev/guide/i18n) · [setup](https://angular.dev/guide/http/setup)

<a name="q451"></a>

### 451. What is cross-site scripting?

**Beginner**

It is execution of attacker-controlled code in a trusted browser origin. Keep untrusted data in safe bindings, avoid unnecessary HTML injection, apply server validation and deploy suitable defense-in-depth policies.

<a name="q452"></a>

### 452. How does Angular reduce injection risk in ordinary bindings?

**Intermediate**

It treats interpolation as text and sanitizes supported security contexts in template bindings. That does not make every URL, DOM operation, direct third-party library or backend endpoint automatically safe.

<a name="q453"></a>

### 453. What is DomSanitizer used for?

**Intermediate**

It helps enforce context-specific trust handling for values used in sensitive bindings. Bypass methods declare that a value is trusted rather than sanitizing untrusted content; use them only after documented review.

<a name="q454"></a>

### 454. A user pastes HTML containing an event handler into a comment. How should it be displayed?

**Scenario**

Render it as ordinary escaped text by default or use a reviewed HTML sanitization policy if rich text is required. Never bypass trust checks to make arbitrary user-generated markup display.

<a name="q455"></a>

### 455. Why is an arbitrary script/resource URL especially risky?

**Intermediate**

It can load executable code into the application's trusted browser context. Restrict resource origins and reviewed allowlists; do not promise sanitization can turn an arbitrary code URL into safe executable code.

<a name="q456"></a>

### 456. How does a Content Security Policy improve defense in depth?

**Intermediate**

It limits allowed sources and execution patterns, reducing impact of some injection attacks. Test a carefully scoped policy with Angular build/runtime needs and avoid broad unsafe exemptions without justification.

<a name="q457"></a>

### 457. What are Trusted Types useful for?

**Advanced**

Where browser support and policy configuration permit, they restrict dangerous DOM sinks to approved type-producing policies. Combine them with safer bindings and review any policy creation to prevent treating all strings as trusted.

<a name="q458"></a>

### 458. What is cross-site request forgery?

**Intermediate**

It abuses a browser's automatically sent credentials to make unintended requests from another origin. Use server-protected XSRF controls such as validated tokens and appropriate cookie policy, with frontend cooperation.

<a name="q459"></a>

### 459. How does Angular's XSRF support relate to backend protection?

**Intermediate**

Angular's default interceptor reads the XSRF-TOKEN cookie and attaches an X-XSRF-TOKEN header to eligible mutating relative or same-origin requests; GET, HEAD and QUERY do not receive it. The token cookie must be readable to the client, unlike an HttpOnly session cookie. The server must issue and validate the token, and cross-origin clients require an explicit security design.

<a name="q460"></a>

### 460. What is an HttpOnly cookie useful for?

**Intermediate**

It restricts JavaScript access to a cookie, reducing certain token theft paths. It remains subject to cookie rules and CSRF considerations; use secure transport and appropriate SameSite settings.

<a name="q461"></a>

### 461. Why is frontend role checking insufficient for authorization?

**Intermediate**

A user controls their browser and can invoke backend endpoints without Angular. Backend authorization must enforce verified user/resource permissions for every protected operation.

<a name="q462"></a>

### 462. A route guard redirects non-admin users, but a direct API request succeeds. What is the defect?

**Scenario**

Server authorization is missing or incorrect. Fix endpoint access control, test unauthorized resource requests and review affected data access; guard changes alone do not correct the vulnerability.

<a name="q463"></a>

### 463. A GitHub demo contains a real payment API secret inside environment.ts. What should happen?

**Scenario**

Treat the secret as exposed; revoke/rotate it through authorized channels and remove it from public output/repo history as appropriate. Use backend secrets for privileged calls and reviewed public/demo configuration only.

<a name="q464"></a>

### 464. What is semantic HTML's role in accessibility?

**Intermediate**

Native buttons, headings, landmarks and labeled controls supply well-tested keyboard and assistive semantics. Prefer them before creating div-based equivalents with custom ARIA and event handlers.

<a name="q465"></a>

### 465. How is a keyboard focus trap useful in modals?

**Intermediate**

It keeps Tab navigation within a truly modal dialog while open, then returns focus appropriately after closure. Include Escape/close behavior and an accessible name; do not trap focus in ordinary nonmodal content.

<a name="q466"></a>

### 466. How can an input receive an accessible name?

**Intermediate**

Connect a visible label through for/id or use an appropriate accessible naming technique. Placeholder text alone is not a reliable label and should not replace instructions.

<a name="q467"></a>

### 467. What is aria-live appropriate for?

**Intermediate**

It announces meaningful status changes that might otherwise be missed by assistive technology. Keep announcements concise and rate-limited, especially for frequent updates such as search results.

<a name="q468"></a>

### 468. Why preserve visible focus indicators?

**Intermediate**

They show keyboard users where actions occur and support orientation. Style them with adequate contrast rather than removing outlines without an equivalent accessible replacement.

<a name="q469"></a>

### 469. What does internationalization mean for Angular templates?

**Intermediate**

It prepares text and locale-sensitive formatting to support multiple languages and regions. Use the documented i18n tooling, extraction and locale data rather than joining translated fragments manually.

<a name="q470"></a>

### 470. How can localization change layout?

**Intermediate**

Translations may be longer, text direction may differ, and date/currency/number formats vary. Test long strings, narrow screens and RTL rather than assuming English visual dimensions.

<a name="q471"></a>

### 471. Why avoid building translatable sentences from word fragments?

**Intermediate**

Languages differ in word order, plural and gender rules. Translate complete message units with appropriate placeholders and ICU-style variants using documented tooling.

<a name="q472"></a>

### 472. A custom button works by clicking but not pressing Enter or Space. How do you fix it?

**Scenario**

Prefer a native button with proper type; implement custom keyboard semantics only when necessary and test focus, activation and disabled behavior across input methods.

<a name="q473"></a>

### 473. A role-sensitive navigation hides links but still flashes admin content on initial load. What improvements are necessary?

**Scenario**

Start from an unknown-auth state and render authorized data only after verified identity/capability. Protect SSR responses and backend access; ensure cached and previous-session state cannot leak through during transition.

<a name="q474"></a>

### 474. How should analytics event payloads be designed?

**Advanced**

Send only needed, consent-appropriate fields, avoid raw credentials/private answers or sensitive identifiers, and follow retention/access policy. Client events are untrusted measurements and should not be authoritative for financial or permission decisions.

<a name="q475"></a>

### 475. How would you verify accessibility and security beyond one automated scanner?

**Advanced**

Use automated checks plus keyboard/screen-reader walkthroughs, threat modeling, authorization tests, content-policy review and realistic error handling. Scanners help detect symptoms but cannot certify every behavior or privacy boundary.
