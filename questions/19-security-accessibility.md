# 19. Security, accessibility and internationalization

[Return to index](../README.md) · 25 questions

Official reading: [security](https://angular.dev/best-practices/security) · [a11y](https://angular.dev/best-practices/a11y) · [i18n](https://angular.dev/guide/i18n) · [setup](https://angular.dev/guide/http/setup)

<a name="q451"></a>

### 451. What is cross-site scripting?

**Beginner**

**English:** It is execution of attacker-controlled code in a trusted browser origin. Keep untrusted data in safe bindings, avoid unnecessary HTML injection, apply server validation and deploy suitable defense-in-depth policies.

**Hinglish:** XSS mein attacker-controlled script trusted browser origin mein run kar sakti hai. Untrusted value safe text binding se render karo, reviewed policies aur server validation use karo.

<a name="q452"></a>

### 452. How does Angular reduce injection risk in ordinary bindings?

**Intermediate**

**English:** It treats interpolation as text and sanitizes supported security contexts in template bindings. That does not make every URL, DOM operation, direct third-party library or backend endpoint automatically safe.

**Practical example (illustrative excerpt)**

```html
<p>{{ userComment }}</p>
```

**Expected behavior:** A user-entered HTML tag is rendered as text, not executed.

**Hinglish:** Angular interpolation text escape karti aur supported sensitive binding contexts sanitize karti hai. Direct DOM, unsafe third-party library ya backend endpoints automatic secure nahi.

**Example samjho:** Interpolation untrusted comment ko text banata hai.

<a name="q453"></a>

### 453. What is DomSanitizer used for?

**Intermediate**

**English:** It helps enforce context-specific trust handling for values used in sensitive bindings. Bypass methods declare that a value is trusted rather than sanitizing untrusted content; use them only after documented review.

**Hinglish:** DomSanitizer sensitive binding context ki trust handling enforce karta hai. bypassSecurityTrust methods untrusted data sanitize nahi karte, use trusted declare karte hain.

<a name="q454"></a>

### 454. A user pastes HTML containing an event handler into a comment. How should it be displayed?

**Scenario**

**English:** Render it as ordinary escaped text by default or use a reviewed HTML sanitization policy if rich text is required. Never bypass trust checks to make arbitrary user-generated markup display.

**Practical example (illustrative excerpt)**

```html
<p>{{ commentFromUser }}</p>
```

**Expected behavior:** A string containing HTML appears as literal text instead of executable markup.

**Hinglish:** Comment mein HTML event handler aaya ho to by default escaped text show karo. Rich text requirement ho to reviewed sanitizer use karo, arbitrary HTML bypass mat karo.

**Example samjho:** Comment ke tags ko code ki tarah execute nahi karte.

<a name="q455"></a>

### 455. Why is an arbitrary script/resource URL especially risky?

**Intermediate**

**English:** It can load executable code into the application's trusted browser context. Restrict resource origins and reviewed allowlists; do not promise sanitization can turn an arbitrary code URL into safe executable code.

**Hinglish:** Arbitrary script/resource URL application origin ke context mein executable code load kar sakta hai. Approved origins restrict karo; sanitizer har URL ko safe code nahi bana sakta.

<a name="q456"></a>

### 456. How does a Content Security Policy improve defense in depth?

**Intermediate**

**English:** It limits allowed sources and execution patterns, reducing impact of some injection attacks. Test a carefully scoped policy with Angular build/runtime needs and avoid broad unsafe exemptions without justification.

**Hinglish:** CSP allowed resource sources aur execution rules limit karke injection ka impact reduce karti hai. Angular runtime needs ke saath policy test karo aur broad unsafe exceptions avoid karo.

<a name="q457"></a>

### 457. What are Trusted Types useful for?

**Advanced**

**English:** Where browser support and policy configuration permit, they restrict dangerous DOM sinks to approved type-producing policies. Combine them with safer bindings and review any policy creation to prevent treating all strings as trusted.

**Hinglish:** Trusted Types supported browsers/policy mein dangerous DOM sinks ko approved typed values tak restrict karti hain. All strings trusted mark karne wali policy protection khatam karegi.

<a name="q458"></a>

### 458. What is cross-site request forgery?

**Intermediate**

**English:** It abuses a browser's automatically sent credentials to make unintended requests from another origin. Use server-protected XSRF controls such as validated tokens and appropriate cookie policy, with frontend cooperation.

**Hinglish:** CSRF browser ki automatically attached credentials use karke unwanted request karwati hai. Server token validate kare, appropriate cookie policy rakhe aur frontend token mechanism follow kare.

<a name="q459"></a>

### 459. How does Angular's XSRF support relate to backend protection?

**Intermediate**

**English:** Angular's default interceptor reads the XSRF-TOKEN cookie and attaches an X-XSRF-TOKEN header to eligible mutating relative or same-origin requests; GET, HEAD and QUERY do not receive it. The token cookie must be readable to the client, unlike an HttpOnly session cookie. The server must issue and validate the token, and cross-origin clients require an explicit security design.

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

**Example samjho:** Frontend alone CSRF protection complete nahi karta.

<a name="q460"></a>

### 460. What is an HttpOnly cookie useful for?

**Intermediate**

**English:** It restricts JavaScript access to a cookie, reducing certain token theft paths. It remains subject to cookie rules and CSRF considerations; use secure transport and appropriate SameSite settings.

**Hinglish:** HttpOnly cookie JavaScript se read hona prevent karti hai, kuch token theft paths reduce hote hain. Browser sending rules aur CSRF risk phir bhi apply hote hain.

<a name="q461"></a>

### 461. Why is frontend role checking insufficient for authorization?

**Intermediate**

**English:** A user controls their browser and can invoke backend endpoints without Angular. Backend authorization must enforce verified user/resource permissions for every protected operation.

**Hinglish:** Browser user ke control mein hai, frontend role checks bypass ho sakte hain. Protected backend action par server verified resource/user permissions enforce kare.

<a name="q462"></a>

### 462. A route guard redirects non-admin users, but a direct API request succeeds. What is the defect?

**Scenario**

**English:** Server authorization is missing or incorrect. Fix endpoint access control, test unauthorized resource requests and review affected data access; guard changes alone do not correct the vulnerability.

**Hinglish:** Guard non-admin ko redirect kare par API direct request accept kare to actual backend authorization defect hai. Unauthorized endpoint requests test aur fix karo, guard-only change useless hai.

<a name="q463"></a>

### 463. A GitHub demo contains a real payment API secret inside environment.ts. What should happen?

**Scenario**

**English:** Treat the secret as exposed; revoke/rotate it through authorized channels and remove it from public output/repo history as appropriate. Use backend secrets for privileged calls and reviewed public/demo configuration only.

**Hinglish:** Real payment secret public environment.ts mein hai to exposed samjho. Authorized rotation/revocation aur history/output cleanup karo; privileged secrets server par hi rakho.

<a name="q464"></a>

### 464. What is semantic HTML's role in accessibility?

**Intermediate**

**English:** Native buttons, headings, landmarks and labeled controls supply well-tested keyboard and assistive semantics. Prefer them before creating div-based equivalents with custom ARIA and event handlers.

**Practical example (illustrative excerpt)**

```html
<nav aria-label="Main"><a routerLink="/courses">Courses</a></nav>
<main><h1>Courses</h1></main>
```

**Expected behavior:** Navigation, main region and heading provide meaningful structure.

**Hinglish:** Semantic HTML buttons, headings, landmarks aur labels native keyboard/assistive semantics dete hain. Div-based custom control banane se pehle native option use karo.

**Example samjho:** Semantic tags assistive technology ko context dete hain.

<a name="q465"></a>

### 465. How is a keyboard focus trap useful in modals?

**Intermediate**

**English:** It keeps Tab navigation within a truly modal dialog while open, then returns focus appropriately after closure. Include Escape/close behavior and an accessible name; do not trap focus in ordinary nonmodal content.

**Hinglish:** True modal dialog mein Tab focus uske andar rahe aur close par appropriate previous element restore ho. Accessible name aur Escape/close behavior bhi implement karo.

<a name="q466"></a>

### 466. How can an input receive an accessible name?

**Intermediate**

**English:** Connect a visible label through for/id or use an appropriate accessible naming technique. Placeholder text alone is not a reliable label and should not replace instructions.

**Practical example (illustrative excerpt)**

```html
<label for="email">Email address</label>
<input id="email" type="email" aria-describedby="email-help" />
<p id="email-help">Use the address for your account.</p>
```

**Expected behavior:** The input has a visible accessible label and associated instructions.

**Hinglish:** Input ko visible label for/id se connect kar sakte ho. Appropriate accessible naming alternative use karo; placeholder alone label ka reliable replacement nahi.

**Example samjho:** Screen reader field ka naam aur help text identify kar sakta hai.

<a name="q467"></a>

### 467. What is aria-live appropriate for?

**Intermediate**

**English:** It announces meaningful status changes that might otherwise be missed by assistive technology. Keep announcements concise and rate-limited, especially for frequent updates such as search results.

**Practical example (illustrative excerpt)**

```html
<p role="status">{{ uploadState }}</p>
```

**Expected behavior:** A status message can be announced without moving focus.

**Hinglish:** aria-live meaningful status updates screen reader ko announce kar sakta hai. Har keystroke par repeated long announcement avoid karo, concise aur relevant update do.

**Example samjho:** Status region screen reader ko nonurgent update batata hai.

<a name="q468"></a>

### 468. Why preserve visible focus indicators?

**Intermediate**

**English:** They show keyboard users where actions occur and support orientation. Style them with adequate contrast rather than removing outlines without an equivalent accessible replacement.

**Practical example (illustrative excerpt)**

```css
button:focus-visible {
  outline: 3px solid #245bd0;
  outline-offset: 3px;
}
```

**Expected behavior:** Keyboard focus remains visible.

**Hinglish:** Focus indicator keyboard user ko current control locate karne mein help karta hai. Adequate contrast ke saath visible equivalent rakho, outline remove karke user hide mat karo.

**Example samjho:** Focus-visible keyboard user ko current control dikhata hai.

<a name="q469"></a>

### 469. What does internationalization mean for Angular templates?

**Intermediate**

**English:** It prepares text and locale-sensitive formatting to support multiple languages and regions. Use the documented i18n tooling, extraction and locale data rather than joining translated fragments manually.

**Practical example (illustrative excerpt)**

```html
<h1 i18n>Interview practice</h1>
```

**Expected behavior:** The marked text is available for Angular's translation extraction.

**Hinglish:** Internationalization mein text/formatting ko locales ke hisaab se ready karte hain. Angular i18n extraction aur locale data use karo, translated fragments manually concatenate mat karo.

**Example samjho:** i18n marker translation workflow mein text include karta hai.

<a name="q470"></a>

### 470. How can localization change layout?

**Intermediate**

**English:** Translations may be longer, text direction may differ, and date/currency/number formats vary. Test long strings, narrow screens and RTL rather than assuming English visual dimensions.

**Hinglish:** Different language mein string length, RTL direction aur number/date format change ho sakte hain. Small screens aur long translations par layout test karo.

<a name="q471"></a>

### 471. Why avoid building translatable sentences from word fragments?

**Intermediate**

**English:** Languages differ in word order, plural and gender rules. Translate complete message units with appropriate placeholders and ICU-style variants using documented tooling.

**Hinglish:** Sentence fragments translate karne se different word order/plural/gender rules break ho sakte hain. Complete messages placeholders aur ICU variants ke saath translate karo.

<a name="q472"></a>

### 472. A custom button works by clicking but not pressing Enter or Space. How do you fix it?

**Scenario**

**English:** Prefer a native button with proper type; implement custom keyboard semantics only when necessary and test focus, activation and disabled behavior across input methods.

**Practical example (illustrative excerpt)**

```html
<button type="button" (click)="addItem()">Add item</button>
```

**Expected behavior:** A native button supports mouse and keyboard activation by default.

**Hinglish:** Custom button mouse se chale par Enter/Space se nahi to native button prefer karo. Custom behavior unavoidable ho to keyboard activation, focus aur disabled semantics implement/test karo.

**Example samjho:** Div par manually keyboard behavior banane ki zaroorat nahi.

<a name="q473"></a>

### 473. A role-sensitive navigation hides links but still flashes admin content on initial load. What improvements are necessary?

**Scenario**

**English:** Start from an unknown-auth state and render authorized data only after verified identity/capability. Protect SSR responses and backend access; ensure cached and previous-session state cannot leak through during transition.

**Hinglish:** Auth status unknown ho to admin data briefly render mat karo. Verified identity/capability ke baad view show karo; SSR cache aur previous-session state isolation protect karo.

<a name="q474"></a>

### 474. How should analytics event payloads be designed?

**Advanced**

**English:** Send only needed, consent-appropriate fields, avoid raw credentials/private answers or sensitive identifiers, and follow retention/access policy. Client events are untrusted measurements and should not be authoritative for financial or permission decisions.

**Hinglish:** Analytics mein sirf necessary, consent-appropriate event fields bhejo. Credentials/private answers aur sensitive IDs avoid karo; untrusted client event payment/permission ka proof nahi.

<a name="q475"></a>

### 475. How would you verify accessibility and security beyond one automated scanner?

**Advanced**

**English:** Use automated checks plus keyboard/screen-reader walkthroughs, threat modeling, authorization tests, content-policy review and realistic error handling. Scanners help detect symptoms but cannot certify every behavior or privacy boundary.

**Hinglish:** Automated scanner ke saath keyboard/screen-reader walkthrough, threat modeling aur server authorization/content policy tests bhi karo. Single scanner complete security/accessibility certify nahi karta.
