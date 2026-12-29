# 17. SSR, prerendering, hydration and SEO

[Return to index](../README.md) · 25 questions

Additional reading: [Angular security](https://angular.dev/best-practices/security) · [HTTP transfer cache options](https://angular.dev/api/common/http/HttpTransferCacheOptions)

Official reading: [ssr](https://angular.dev/guide/ssr) · [hydration](https://angular.dev/guide/hydration) · [incremental-hydration](https://angular.dev/guide/incremental-hydration) · [prerendering](https://angular.dev/guide/prerendering)

<a name="q401"></a>

### 401. What is client-side rendering?

**Beginner**

The browser loads scripts and builds the application view using client execution. It works well for many interactive screens but initial meaningful content may depend on script/network timing.

<a name="q402"></a>

### 402. What is server-side rendering?

**Intermediate**

A server renders HTML for a request so initial content can arrive before browser initialization. SSR needs environment-appropriate code, data/privacy policy, and client integration for subsequent interaction.

<a name="q403"></a>

### 403. What is prerendering?

**Intermediate**

It builds HTML for chosen routes ahead of time, often at build or generation time. It is effective for fixed public pages but cannot generate a live per-user state for later unknown requests.

<a name="q404"></a>

### 404. How can hybrid rendering benefit an Angular app?

**Intermediate**

Choose suitable render modes per route: static public content, server-rendered dynamic public pages and client-rendered private interactive areas where appropriate. Consider caching and infrastructure rather than using one mode blindly.

<a name="q405"></a>

### 405. What is hydration?

**Intermediate**

It lets client Angular reuse existing server-rendered DOM and connect its interactive state rather than discarding and recreating everything. Consistency between initial server and client rendering is essential.

<a name="q406"></a>

### 406. What does incremental hydration change?

**Intermediate**

It allows selected deferred parts of server-rendered content to become interactive at different times, based on supported triggers. Initial HTML can be present while certain JavaScript work waits; ensure users have clear interaction behavior.

<a name="q407"></a>

### 407. Why can direct DOM manipulation create hydration mismatch errors?

**Intermediate**

Hydration expects a compatible DOM structure that Angular rendered on the server. Unmanaged node insertion/removal can alter what the client expects; use declarative rendering or documented browser-only integration timing.

<a name="q408"></a>

### 408. What is event replay useful for?

**Intermediate**

It can capture relevant early user interactions before hydration and replay them once the app is ready, improving perceived responsiveness. It does not make an unhydrated app fully interactive or solve duplicated server mutation logic.

<a name="q409"></a>

### 409. Why avoid referencing window and document blindly in a component?

**Intermediate**

Server execution may not provide browser globals or equivalent behavior. Use platform-appropriate dependencies and browser-only render callbacks for actual DOM tasks.

<a name="q410"></a>

### 410. When might isPlatformBrowser be useful?

**Intermediate**

It distinguishes the browser platform for truly browser-specific behavior. Do not conditionally change initial markup in a way that breaks hydration unless the server/client rendering design explicitly supports that.

<a name="q411"></a>

### 411. How should a browser-dependent third-party library be loaded for SSR?

**Intermediate**

Avoid importing/evaluating browser-only code in server paths when unsafe. Dynamically load it in an appropriate browser lifecycle, then ensure fallback markup, teardown and hydration compatibility.

<a name="q412"></a>

### 412. What is transfer state useful for?

**Intermediate**

TransferState makes selected server-side data available from the initial HTML to the browser. Angular's HTTP transfer cache normally caches eligible GET, HEAD and QUERY reads; credentials and private/no-store/no-cache policies exclude requests in documented cases. Explicitly exclude personalized endpoints (for example transferCache: false), and never embed secrets or rely on this mechanism as a CDN privacy control.

<a name="q413"></a>

### 413. What danger accompanies caching SSR HTML?

**Intermediate**

A shared CDN cache could serve one user's personalized rendered content to another user. Use correct cache scope and no-store/private behavior for sensitive pages.

<a name="q414"></a>

### 414. How do deterministic IDs and timestamps support hydration?

**Intermediate**

Server and client first-rendered structure should match. Random IDs and local timestamps can produce mismatches; pass explicit stable data or defer browser-dependent output until an appropriate point.

<a name="q415"></a>

### 415. How is SEO affected by rendering strategy?

**Intermediate**

SSR or prerender can expose meaningful HTML sooner to crawlers and social previews; CSR can still be indexed in some contexts. Content quality, URLs, metadata, crawlability and real accessibility matter more than claiming SSR guarantees rankings.

<a name="q416"></a>

### 416. How should page titles and meta descriptions change with routes?

**Intermediate**

Set them using suitable Angular Router/Title/Meta mechanisms and ensure SSR outputs correct page-specific metadata. Provide genuine descriptive text, not keyword stuffing.

<a name="q417"></a>

### 417. Why define canonical URLs on content pages?

**Intermediate**

They identify the preferred address among duplicate or variant URLs. Keep canonical tags and sitemap/internal links consistent, especially with query states that do not represent unique content.

<a name="q418"></a>

### 418. How is a sitemap related to Angular routing?

**Intermediate**

The sitemap advertises relevant public canonical URLs to crawlers. Routes behind authentication, placeholders and parameterized variants do not all deserve entries; maintain verified reachable URLs.

<a name="q419"></a>

### 419. The page visually flashes when hydration begins. What might be wrong?

**Scenario**

The client may recreate or materially alter initial DOM/CSS or lack matching transferred data. Inspect hydration diagnostics, asset/style loading and server/client initial content.

<a name="q420"></a>

### 420. SSR returns correct user data locally but another account gets it through a CDN. What is the first priority?

**Scenario**

Stop shared caching of personalized HTML, invalidate affected caches and investigate the data exposure. Use request-scoped state and strict host/proxy/header trust for SSR; do not reconstruct trusted API destinations from arbitrary request headers. Verify two-account isolation before reenabling affected paths.

<a name="q421"></a>

### 421. Why should server rendering reach a stable state before serializing?

**Advanced**

It must know when required async render work is complete. Long-running background tasks or incorrect pending-task registration can delay or prevent output; scope necessary work and clean up correctly.

<a name="q422"></a>

### 422. A route is prerendered at build yet its products must be current every minute. What should change?

**Scenario**

Evaluate runtime SSR, periodic regeneration under the hosting platform, or an interactive refresh UI based on freshness requirements. Do not label build-time output as live server data.

<a name="q423"></a>

### 423. How do hybrid deployments interact with GitHub Pages?

**Advanced**

GitHub Pages serves static assets, including compatible static/prerendered outputs, but not an arbitrary Angular Node SSR process. Host required server rendering/API on an appropriate server platform or use static client functionality honestly.

<a name="q424"></a>

### 424. An application reads localStorage during SSR and crashes. What is a better design?

**Scenario**

Abstract storage behind a platform-aware service, supply safe server behavior and initialize browser-only preferences at the right lifecycle. Avoid changing server-rendered structure unexpectedly during hydration.

<a name="q425"></a>

### 425. How would you verify SSR and hydration after migration?

**Advanced**

Check actual initial HTML for meaningful content, capture hydration diagnostics and verify interactions before/after hydration. Test multiple routes, browser-only integrations, errors, cache isolation and production deployment, not just a local screenshot.
