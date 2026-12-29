# 19. Security, accessibility and internationalization

[Return to index](../README.md) · 25 questions

Official reading: [security](https://angular.dev/best-practices/security) · [a11y](https://angular.dev/best-practices/a11y) · [i18n](https://angular.dev/guide/i18n) · [setup](https://angular.dev/guide/http/setup)

<!-- VISUAL:START -->

## Visual architecture: Template Sanitization & A11y

```mermaid
flowchart LR
  U["Untrusted HTML/URL"] --> S["DomSanitizer Contextual Escaping"]
  S --> A["ARIA Roles & Keyboard Focus"]
```
<!-- VISUAL:END -->

<a name="q451"></a>

### 451. What is cross-site scripting?

**Beginner**

**English:** It is execution of attacker-controlled code in a trusted browser origin. Keep untrusted data in safe bindings, avoid unnecessary HTML injection, apply server validation and deploy suitable defense-in-depth policies.

<!-- DEPTH:EN:START -->

**In practice:** XSS occurs when untrusted input becomes executable browser content, potentially stealing session data or acting as a user. Avoid unsafe DOM insertion and treat all external input as untrusted.

<!-- DEPTH:EN:END -->

**Hinglish:** XSS mein attacker-controlled script trusted browser origin mein run kar sakti hai. Untrusted value safe text binding se render karo, reviewed policies aur server validation use karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** XSS untrusted input browser code bana deta hai; unsafe DOM insertion avoid karo.

<!-- DEPTH:HI:END -->

<a name="q452"></a>

### 452. How does Angular reduce injection risk in ordinary bindings?

**Intermediate**

**English:** It treats interpolation as text and sanitizes supported security contexts in template bindings. That does not make every URL, DOM operation, direct third-party library or backend endpoint automatically safe.

<!-- DEPTH:EN:START -->

**In practice:** Angular uses escaping/sanitization according to binding context, reducing common injection risks. Direct DOM manipulation and trust-bypass APIs can bypass that protection; use them cautiously.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<p>{{ userComment }}</p>
```

**Expected behavior:** A user-entered HTML tag is rendered as text, not executed.

**Hinglish:** Angular interpolation text escape karti aur supported sensitive binding contexts sanitize karti hai. Direct DOM, unsafe third-party library ya backend endpoints automatic secure nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Angular ordinary bindings sanitize/escape karte hain; direct DOM aur bypass APIs risk badhate hain.

<!-- DEPTH:HI:END -->

**Example samjho:** Interpolation untrusted comment ko text banata hai.

<a name="q453"></a>

### 453. What is DomSanitizer used for?

**Intermediate**

**English:** It helps enforce context-specific trust handling for values used in sensitive bindings. Bypass methods declare that a value is trusted rather than sanitizing untrusted content; use them only after documented review.

<!-- DEPTH:EN:START -->

**In practice:** DomSanitizer applies context-specific protection to potentially unsafe bound values. Do not call bypassSecurityTrust methods on arbitrary user strings just to remove warnings.

<!-- DEPTH:EN:END -->

**Hinglish:** DomSanitizer sensitive binding context ki trust handling enforce karta hai. bypassSecurityTrust methods untrusted data sanitize nahi karte, use trusted declare karte hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** Sanitizer context-specific safe values banata hai; user input ko bypass trust mat do.

<!-- DEPTH:HI:END -->

<a name="q454"></a>

### 454. A user pastes HTML containing an event handler into a comment. How should it be displayed?

**Scenario**

**English:** Render it as ordinary escaped text by default or use a reviewed HTML sanitization policy if rich text is required. Never bypass trust checks to make arbitrary user-generated markup display.

<!-- DEPTH:EN:START -->

**In practice:** Render the submitted comment as plain text unless rich content is explicitly required. For rich text, apply approved sanitization and avoid reintroducing unsafe event attributes.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<p>{{ commentFromUser }}</p>
```

**Expected behavior:** A string containing HTML appears as literal text instead of executable markup.

**Hinglish:** Comment mein HTML event handler aaya ho to by default escaped text show karo. Rich text requirement ho to reviewed sanitizer use karo, arbitrary HTML bypass mat karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Comment interpolation plain text dikhata hai; rich HTML chahiye to approved sanitizer use karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Comment ke tags ko code ki tarah execute nahi karte.

<a name="q455"></a>

### 455. Why is an arbitrary script/resource URL especially risky?

**Intermediate**

**English:** It can load executable code into the application's trusted browser context. Restrict resource origins and reviewed allowlists; do not promise sanitization can turn an arbitrary code URL into safe executable code.

<!-- DEPTH:EN:START -->

**In practice:** Executable resource URLs can load active code into an application context. Restrict them to explicit allowed origins and avoid marking arbitrary URLs trusted.

<!-- DEPTH:EN:END -->

**Hinglish:** Arbitrary script/resource URL application origin ke context mein executable code load kar sakta hai. Approved origins restrict karo; sanitizer har URL ko safe code nahi bana sakta.

<!-- DEPTH:HI:START -->

**Aur samjho:** Resource URL executable content load kar sakti hai; trusted origin restrict karo.

<!-- DEPTH:HI:END -->

<a name="q456"></a>

### 456. How does a Content Security Policy improve defense in depth?

**Intermediate**

**English:** It limits allowed sources and execution patterns, reducing impact of some injection attacks. Test a carefully scoped policy with Angular build/runtime needs and avoid broad unsafe exemptions without justification.

<!-- DEPTH:EN:START -->

**In practice:** CSP limits permitted script/style/resource sources and can reduce damage from injection; deploy with a documented nonce/hash policy and monitor violations. It is defense in depth, not input validation replacement.

<!-- DEPTH:EN:END -->

**Hinglish:** CSP allowed resource sources aur execution rules limit karke injection ka impact reduce karti hai. Angular runtime needs ke saath policy test karo aur broad unsafe exceptions avoid karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** CSP allowed sources restrict karta hai; nonce/hash policy monitor karo, sanitization phir bhi needed.

<!-- DEPTH:HI:END -->

<a name="q457"></a>

### 457. What are Trusted Types useful for?

**Advanced**

**English:** Where browser support and policy configuration permit, they restrict dangerous DOM sinks to approved type-producing policies. Combine them with safer bindings and review any policy creation to prevent treating all strings as trusted.

<!-- DEPTH:EN:START -->

**In practice:** Trusted Types can constrain dangerous DOM sinks to approved policies and reduce arbitrary string insertion. Use a compatible policy rather than disabling protections for convenience.

<!-- DEPTH:EN:END -->

**Hinglish:** Trusted Types supported browsers/policy mein dangerous DOM sinks ko approved typed values tak restrict karti hain. All strings trusted mark karne wali policy protection khatam karegi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Trusted Types risky DOM sinks restrict karta hai; compatible safe policy define karo.

<!-- DEPTH:HI:END -->

<a name="q458"></a>

### 458. What is cross-site request forgery?

**Intermediate**

**English:** It abuses a browser's automatically sent credentials to make unintended requests from another origin. Use server-protected XSRF controls such as validated tokens and appropriate cookie policy, with frontend cooperation.

<!-- DEPTH:EN:START -->

**In practice:** CSRF occurs when a browser sends an authenticated cross-site request the user did not intend, commonly with ambient cookies. Protect state-changing endpoints and verify server-side token/origin policy.

<!-- DEPTH:EN:END -->

**Hinglish:** CSRF browser ki automatically attached credentials use karke unwanted request karwati hai. Server token validate kare, appropriate cookie policy rakhe aur frontend token mechanism follow kare.

<!-- DEPTH:HI:START -->

**Aur samjho:** CSRF authenticated browser se unwanted cross-site request karwata hai; server token/origin check.

<!-- DEPTH:HI:END -->

<a name="q459"></a>

### 459. How does Angular's XSRF support relate to backend protection?

**Intermediate**

**English:** Angular's default interceptor reads the XSRF-TOKEN cookie and attaches an X-XSRF-TOKEN header to eligible mutating relative or same-origin requests; GET, HEAD and QUERY do not receive it. The token cookie must be readable to the client, unlike an HttpOnly session cookie. The server must issue and validate the token, and cross-origin clients require an explicit security design.

<!-- DEPTH:EN:START -->

**In practice:** Angular's built-in XSRF token support helps with suitable same-origin requests, but the server must issue and validate the token and enforce its cookie/session policy. It cannot secure arbitrary cross-origin writes alone.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
import { provideHttpClient, withXsrfConfiguration } from '@angular/common/http';
export const providers = [
  provideHttpClient(
    withXsrfConfiguration({
      cookieName: 'APP-XSRF',
      headerName: 'X-APP-XSRF',
    }),
  ),
];
```

**Expected behavior:** The configured interceptor uses these names on eligible requests; the server must set and validate the corresponding token.

**Hinglish:** Default XSRF interceptor readable XSRF-TOKEN cookie se X-XSRF-TOKEN header eligible relative/same-origin mutating requests par bhejta hai; GET/HEAD/QUERY nahi. Backend validation essential hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Angular XSRF header helper deta hai, backend token verify kare; cross-origin security separate.

<!-- DEPTH:HI:END -->

**Example samjho:** Frontend alone CSRF protection complete nahi karta.

<a name="q460"></a>

### 460. What is an HttpOnly cookie useful for?

**Intermediate**

**English:** It restricts JavaScript access to a cookie, reducing certain token theft paths. It remains subject to cookie rules and CSRF considerations; use secure transport and appropriate SameSite settings.

<!-- DEPTH:EN:START -->

**In practice:** HttpOnly restricts JavaScript from directly reading a cookie, reducing exposure through XSS. Secure/SameSite settings and server-side session policy are still important.

<!-- DEPTH:EN:END -->

**Hinglish:** HttpOnly cookie JavaScript se read hona prevent karti hai, kuch token theft paths reduce hote hain. Browser sending rules aur CSRF risk phir bhi apply hote hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** HttpOnly JS cookie read block karta hai; Secure/SameSite aur server policy bhi chahiye.

<!-- DEPTH:HI:END -->

<a name="q461"></a>

### 461. Why is frontend role checking insufficient for authorization?

**Intermediate**

**English:** A user controls their browser and can invoke backend endpoints without Angular. Backend authorization must enforce verified user/resource permissions for every protected operation.

<!-- DEPTH:EN:START -->

**In practice:** Users can alter frontend state or send API requests directly, so a hidden link is not authorization. Enforce server resource and role checks independently for every protected action.

<!-- DEPTH:EN:END -->

**Hinglish:** Browser user ke control mein hai, frontend role checks bypass ho sakte hain. Protected backend action par server verified resource/user permissions enforce kare.

<!-- DEPTH:HI:START -->

**Aur samjho:** Frontend role hide security nahi; backend request-level authorization zaroori.

<!-- DEPTH:HI:END -->

<a name="q462"></a>

### 462. A route guard redirects non-admin users, but a direct API request succeeds. What is the defect?

**Scenario**

**English:** Server authorization is missing or incorrect. Fix endpoint access control, test unauthorized resource requests and review affected data access; guard changes alone do not correct the vulnerability.

<!-- DEPTH:EN:START -->

**In practice:** The backend allows an unauthorized operation, even though client navigation appears protected. Fix server endpoint and resource authorization, then test direct requests against it.

<!-- DEPTH:EN:END -->

**Hinglish:** Guard non-admin ko redirect kare par API direct request accept kare to actual backend authorization defect hai. Unauthorized endpoint requests test aur fix karo, guard-only change useless hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Direct API success backend auth defect hai; route guard se secure nahi hota.

<!-- DEPTH:HI:END -->

<a name="q463"></a>

### 463. A GitHub demo contains a real payment API secret inside environment.ts. What should happen?

**Scenario**

**English:** Treat the secret as exposed; revoke/rotate it through authorized channels and remove it from public output/repo history as appropriate. Use backend secrets for privileged calls and reviewed public/demo configuration only.

<!-- DEPTH:EN:START -->

**In practice:** Revoke and rotate exposed credentials immediately, remove them from public source/builds and audit usage. Proxy secret-requiring operations through a protected backend; repository cleanup alone is insufficient.

<!-- DEPTH:EN:END -->

**Hinglish:** Real payment secret public environment.ts mein hai to exposed samjho. Authorized rotation/revocation aur history/output cleanup karo; privileged secrets server par hi rakho.

<!-- DEPTH:HI:START -->

**Aur samjho:** Secret public ho to rotate/revoke first, history/build clean aur usage audit; frontend mein secret mat rakho.

<!-- DEPTH:HI:END -->

<a name="q464"></a>

### 464. What is semantic HTML's role in accessibility?

**Intermediate**

**English:** Native buttons, headings, landmarks and labeled controls supply well-tested keyboard and assistive semantics. Prefer them before creating div-based equivalents with custom ARIA and event handlers.

<!-- DEPTH:EN:START -->

**In practice:** Semantic headings, landmarks, links and buttons communicate purpose and keyboard behavior to assistive technology. Prefer native elements before adding ARIA to generic divs.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<nav aria-label="Main"><a routerLink="/courses">Courses</a></nav>
<main><h1>Courses</h1></main>
```

**Expected behavior:** Navigation, main region and heading provide meaningful structure.

**Hinglish:** Semantic HTML buttons, headings, landmarks aur labels native keyboard/assistive semantics dete hain. Div-based custom control banane se pehle native option use karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Native semantic HTML context/keyboard behavior deta hai; unnecessary div+ARIA avoid karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Semantic tags assistive technology ko context dete hain.

<a name="q465"></a>

### 465. How is a keyboard focus trap useful in modals?

**Intermediate**

**English:** It keeps Tab navigation within a truly modal dialog while open, then returns focus appropriately after closure. Include Escape/close behavior and an accessible name; do not trap focus in ordinary nonmodal content.

<!-- DEPTH:EN:START -->

**In practice:** A modal should trap focus inside while active, support Escape when appropriate and restore focus to the opener when closed. Use proven accessible primitives and test keyboard navigation.

<!-- DEPTH:EN:END -->

**Hinglish:** True modal dialog mein Tab focus uske andar rahe aur close par appropriate previous element restore ho. Accessible name aur Escape/close behavior bhi implement karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Modal focus trap, Escape aur close par opener focus restore test karo.

<!-- DEPTH:HI:END -->

<a name="q466"></a>

### 466. How can an input receive an accessible name?

**Intermediate**

**English:** Connect a visible label through for/id or use an appropriate accessible naming technique. Placeholder text alone is not a reliable label and should not replace instructions.

<!-- DEPTH:EN:START -->

**In practice:** A visible label associated through for/id or supported accessible labeling gives screen readers a reliable name. Placeholder text alone disappears and is not a sufficient label.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<label for="email">Email address</label>
<input id="email" type="email" aria-describedby="email-help" />
<p id="email-help">Use the address for your account.</p>
```

**Expected behavior:** The input has a visible accessible label and associated instructions.

**Hinglish:** Input ko visible label for/id se connect kar sakte ho. Appropriate accessible naming alternative use karo; placeholder alone label ka reliable replacement nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Input ko linked label do; placeholder proper accessible name nahi.

<!-- DEPTH:HI:END -->

**Example samjho:** Screen reader field ka naam aur help text identify kar sakta hai.

<a name="q467"></a>

### 467. What is aria-live appropriate for?

**Intermediate**

**English:** It announces meaningful status changes that might otherwise be missed by assistive technology. Keep announcements concise and rate-limited, especially for frequent updates such as search results.

<!-- DEPTH:EN:START -->

**In practice:** Use polite status announcements for updates such as saved progress or search result counts, and urgent announcements only when warranted. Avoid repeatedly announcing large changing regions.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<p role="status">{{ uploadState }}</p>
```

**Expected behavior:** A status message can be announced without moving focus.

**Hinglish:** aria-live meaningful status updates screen reader ko announce kar sakta hai. Har keystroke par repeated long announcement avoid karo, concise aur relevant update do.

<!-- DEPTH:HI:START -->

**Aur samjho:** aria-live useful status announce karta hai; unnecessary frequent loud announcement avoid.

<!-- DEPTH:HI:END -->

**Example samjho:** Status region screen reader ko nonurgent update batata hai.

<a name="q468"></a>

### 468. Why preserve visible focus indicators?

**Intermediate**

**English:** They show keyboard users where actions occur and support orientation. Style them with adequate contrast rather than removing outlines without an equivalent accessible replacement.

<!-- DEPTH:EN:START -->

**In practice:** Keyboard users need an obvious visual indicator of the focused control. Keep or improve focus-visible styling with sufficient contrast instead of removing browser outlines.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```css
button:focus-visible {
  outline: 3px solid #245bd0;
  outline-offset: 3px;
}
```

**Expected behavior:** Keyboard focus remains visible.

**Hinglish:** Focus indicator keyboard user ko current control locate karne mein help karta hai. Adequate contrast ke saath visible equivalent rakho, outline remove karke user hide mat karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Focus-visible keyboard navigation ke liye essential hai; accessible contrast rakho.

<!-- DEPTH:HI:END -->

**Example samjho:** Focus-visible keyboard user ko current control dikhata hai.

<a name="q469"></a>

### 469. What does internationalization mean for Angular templates?

**Intermediate**

**English:** It prepares text and locale-sensitive formatting to support multiple languages and regions. Use the documented i18n tooling, extraction and locale data rather than joining translated fragments manually.

<!-- DEPTH:EN:START -->

**In practice:** Internationalization marks translatable content and locale-sensitive formats so applications can support different languages consistently. Plan pluralization and contextual translations, not simple string replacement.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<h1 i18n>Interview practice</h1>
```

**Expected behavior:** The marked text is available for Angular's translation extraction.

**Hinglish:** Internationalization mein text/formatting ko locales ke hisaab se ready karte hain. Angular i18n extraction aur locale data use karo, translated fragments manually concatenate mat karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** i18n translation strings aur locale formats manage karta hai; plurals/context consider karo.

<!-- DEPTH:HI:END -->

**Example samjho:** i18n marker translation workflow mein text include karta hai.

<a name="q470"></a>

### 470. How can localization change layout?

**Intermediate**

**English:** Translations may be longer, text direction may differ, and date/currency/number formats vary. Test long strings, narrow screens and RTL rather than assuming English visual dimensions.

<!-- DEPTH:EN:START -->

**In practice:** Translated text may be longer and languages may use right-to-left direction. Test flexible layout, wrapping, logical CSS properties and actual translations.

<!-- DEPTH:EN:END -->

**Hinglish:** Different language mein string length, RTL direction aur number/date format change ho sakte hain. Small screens aur long translations par layout test karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Localization text length/RTL layout change kar sakti hai; responsive/logical CSS test.

<!-- DEPTH:HI:END -->

<a name="q471"></a>

### 471. Why avoid building translatable sentences from word fragments?

**Intermediate**

**English:** Languages differ in word order, plural and gender rules. Translate complete message units with appropriate placeholders and ICU-style variants using documented tooling.

<!-- DEPTH:EN:START -->

**In practice:** Words reordered across languages make concatenated sentence fragments difficult to translate correctly. Use full messages with interpolation and pluralization placeholders.

<!-- DEPTH:EN:END -->

**Hinglish:** Sentence fragments translate karne se different word order/plural/gender rules break ho sakte hain. Complete messages placeholders aur ICU variants ke saath translate karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Sentence fragments translate karna difficult; full sentence message aur placeholders rakho.

<!-- DEPTH:HI:END -->

<a name="q472"></a>

### 472. A custom button works by clicking but not pressing Enter or Space. How do you fix it?

**Scenario**

**English:** Prefer a native button with proper type; implement custom keyboard semantics only when necessary and test focus, activation and disabled behavior across input methods.

<!-- DEPTH:EN:START -->

**In practice:** Replace the custom clickable element with a semantic button when possible; native controls supply keyboard behavior and focus. Otherwise implement full keyboard/ARIA semantics and test them.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```html
<button type="button" (click)="addItem()">Add item</button>
```

**Expected behavior:** A native button supports mouse and keyboard activation by default.

**Hinglish:** Custom button mouse se chale par Enter/Space se nahi to native button prefer karo. Custom behavior unavoidable ho to keyboard activation, focus aur disabled semantics implement/test karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** div click ki jagah native button use karo; Enter/Space/focus behavior built-in milta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** Div par manually keyboard behavior banane ki zaroorat nahi.

<a name="q473"></a>

### 473. A role-sensitive navigation hides links but still flashes admin content on initial load. What improvements are necessary?

**Scenario**

**English:** Start from an unknown-auth state and render authorized data only after verified identity/capability. Protect SSR responses and backend access; ensure cached and previous-session state cannot leak through during transition.

<!-- DEPTH:EN:START -->

**In practice:** Resolve the current authorization state before rendering restricted sections and show a neutral loading state. Backend checks remain mandatory even if the UI avoids flashes.

<!-- DEPTH:EN:END -->

**Hinglish:** Auth status unknown ho to admin data briefly render mat karo. Verified identity/capability ke baad view show karo; SSR cache aur previous-session state isolation protect karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Role resolve hone tak neutral loading UI; backend authorization mandatory rahe.

<!-- DEPTH:HI:END -->

<a name="q474"></a>

### 474. How should analytics event payloads be designed?

**Advanced**

**English:** Send only needed, consent-appropriate fields, avoid raw credentials/private answers or sensitive identifiers, and follow retention/access policy. Client events are untrusted measurements and should not be authoritative for financial or permission decisions.

<!-- DEPTH:EN:START -->

**In practice:** Send only necessary product event data rather than raw form values, tokens or sensitive personal information. Respect consent, retention policy, and an explicit schema.

<!-- DEPTH:EN:END -->

**Hinglish:** Analytics mein sirf necessary, consent-appropriate event fields bhejo. Credentials/private answers aur sensitive IDs avoid karo; untrusted client event payment/permission ka proof nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Analytics payload minimal rakho, secrets/personal input transmit mat karo; consent schema follow karo.

<!-- DEPTH:HI:END -->

<a name="q475"></a>

### 475. How would you verify accessibility and security beyond one automated scanner?

**Advanced**

**English:** Use automated checks plus keyboard/screen-reader walkthroughs, threat modeling, authorization tests, content-policy review and realistic error handling. Scanners help detect symptoms but cannot certify every behavior or privacy boundary.

<!-- DEPTH:EN:START -->

**In practice:** Combine automated checks with manual keyboard/screen-reader workflows and security tests at API and data boundaries. No single scanner can establish complete compliance.

<!-- DEPTH:EN:END -->

**Hinglish:** Automated scanner ke saath keyboard/screen-reader walkthrough, threat modeling aur server authorization/content policy tests bhi karo. Single scanner complete security/accessibility certify nahi karta.

<!-- DEPTH:HI:START -->

**Aur samjho:** Automated scanner alone enough nahi; keyboard/screen reader aur actual server security test karo.

<!-- DEPTH:HI:END -->
