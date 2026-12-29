# 13. Routing, guards, lazy loading and navigation

[Return to index](../README.md) · 25 questions

Official reading: [routing](https://angular.dev/guide/routing) · [route-guards](https://angular.dev/guide/routing/route-guards) · [data-resolvers](https://angular.dev/guide/routing/data-resolvers) · [define-routes](https://angular.dev/guide/routing/define-routes)

<a name="q301"></a>

### 301. How do you configure routing in a standalone application?

**Beginner**

Supply route definitions through provideRouter in application providers, import RouterOutlet into the shell, and use RouterLink in templates. The outlet displays the activated matched component.

<a name="q302"></a>

### 302. What is a route parameter?

**Beginner**

It is a dynamic path segment declared in a route pattern, for example :id. Read it from ActivatedRoute or component input binding as configured, validate it and obtain corresponding data.

<a name="q303"></a>

### 303. How do query parameters differ from path parameters?

**Beginner**

Path parameters identify positions in the matched path, while query parameters provide additional navigational state such as sorting and filters. Both are untrusted strings and should be validated.

<a name="q304"></a>

### 304. What is the difference between snapshot and reactive route parameter reading?

**Intermediate**

A snapshot represents route information at one point; observables support updates when the component is reused for different parameter values. Use a reactive path if the route may change without component recreation.

<a name="q305"></a>

### 305. How does route ordering affect matching?

**Intermediate**

Angular selects appropriate matches in declared order, following its recognition rules. Put specific routes before broad parameter/wildcard patterns; redirects and empty paths need intentional matching options.

<a name="q306"></a>

### 306. What is pathMatch full used for?

**Intermediate**

It requires the whole URL portion to match for that route's path, particularly important for empty-path redirects. Prefix matching otherwise risks redirecting URLs intended for other routes.

<a name="q307"></a>

### 307. What is a child route?

**Intermediate**

It nests routing under a parent route, often rendering another outlet within the parent layout. Nested route scopes can have distinct guards, providers and data.

<a name="q308"></a>

### 308. What is a named router outlet?

**Intermediate**

It represents an auxiliary outlet identified by name so multiple route branches can be active simultaneously. Use it only when URL-addressable parallel views justify the complexity.

<a name="q309"></a>

### 309. What does loadComponent enable?

**Intermediate**

It loads a standalone route component via a dynamic import when needed. This defers code for unopened features; avoid unintentionally importing the same feature eagerly elsewhere.

<a name="q310"></a>

### 310. What does loadChildren enable?

**Intermediate**

It lazy-loads child route definitions or a compatible module arrangement. Feature-level route groups can expose smaller bundles and feature provider boundaries.

<a name="q311"></a>

### 311. What is a router preloading strategy?

**Intermediate**

It decides which lazy routes are fetched after initial navigation, trading possible faster later navigation for network consumption. Choose based on usage and bandwidth constraints.

<a name="q312"></a>

### 312. What is CanActivate used for?

**Intermediate**

It decides whether a route activation should proceed under client-side rules and may redirect through the documented return contract. Browser guards improve navigation UX but are not sufficient server authorization.

<a name="q313"></a>

### 313. How does CanMatch differ from CanActivate?

**Intermediate**

CanMatch participates in route matching, allowing another configuration to be considered when a route does not match its condition. CanActivate handles activation of the selected route.

<a name="q314"></a>

### 314. When would CanDeactivate be useful?

**Intermediate**

It controls leaving an activated view, for example to confirm unsaved work. Model the decision explicitly and avoid blocking navigation permanently on a failed network call.

<a name="q315"></a>

### 315. What should a redirecting route guard return?

**Intermediate**

Return a UrlTree or documented RedirectCommand when appropriate, allowing the Router to coordinate the redirect. Prefer this to imperatively navigating and returning false in the same control flow.

<a name="q316"></a>

### 316. What does a resolver do?

**Intermediate**

It retrieves data needed before route activation. It can produce a cleaner ready state for essential data, but it may delay navigation; secondary content can load after activation with visible loading state.

<a name="q317"></a>

### 317. A slow API resolver makes a page feel frozen. What should you change?

**Scenario**

Keep only essential activation-blocking data in the resolver, handle errors intentionally and add navigation progress. Move independent requests to the rendered feature so users can see progress.

<a name="q318"></a>

### 318. What does withComponentInputBinding offer?

**Intermediate**

It allows configured router data, parameters and related route state to bind to activated component inputs. Define typed inputs carefully, including defaults for missing values, and test navigations between parameter values.

<a name="q319"></a>

### 319. How can a component build safe relative navigation?

**Intermediate**

Use RouterLink relative to its route context or Router.navigate with an explicit relativeTo route. Compose segments rather than concatenating untrusted strings or bypassing the router.

<a name="q320"></a>

### 320. Why use router.navigateByUrl and navigate differently?

**Intermediate**

navigateByUrl accepts a URL string/UrlTree, useful for an exact URL; navigate takes commands and options for building route paths/query state. Use the method that matches intent and handles escaping.

<a name="q321"></a>

### 321. How can navigation errors be diagnosed?

**Intermediate**

Observe Router events and look for navigation cancellation/error causes, failed lazy chunks, guard results and resolver errors. Angular's debug tracing can help in a controlled development environment.

<a name="q322"></a>

### 322. Refreshing /orders/123 on hosting returns 404. Why?

**Scenario**

Client-side navigation worked, but the server does not rewrite application paths to the SPA entry or serve the appropriate SSR routes. Configure hosting fallback only for app routes and keep API/assets separate.

<a name="q323"></a>

### 323. How does custom RouteReuseStrategy affect state?

**Advanced**

It can retain and reattach component trees rather than destroy them. This changes lifecycle and memory assumptions; define cache invalidation/limits and ensure sensitive states are not reused across accounts.

<a name="q324"></a>

### 324. A link should keep the current search filters during pagination. What would you do?

**Scenario**

Encode meaningful filter state in query parameters and update the page parameter via Router while deliberately preserving relevant keys. Distinguish default values from absent parameters and test direct bookmarked links.

<a name="q325"></a>

### 325. How do you protect an admin route end to end?

**Advanced**

Use client guards for convenient UI behavior, then authenticate and authorize every backend endpoint by verified capability/role. Test direct API access without the frontend, not just whether the route hides.
