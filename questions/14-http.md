# 14. HttpClient, networking and APIs

[Return to index](../README.md) · 25 questions

Official reading: [http](https://angular.dev/guide/http) · [making-requests](https://angular.dev/guide/http/making-requests) · [interceptors](https://angular.dev/guide/http/interceptors) · [testing](https://angular.dev/guide/http/testing)

<a name="q326"></a>

### 326. How do you make HttpClient available to a standalone Angular app?

**Beginner**

HttpClient is available for injection by default from Angular 21 onward. Call provideHttpClient in application providers when configuring features such as interceptors or XSRF; Angular 22 defaults to fetch. Older Angular setups often require explicit provider registration. Use a service to own request contracts.

<a name="q327"></a>

### 327. What does HttpClient.get return?

**Beginner**

It returns an observable of the configured response representation, usually the parsed body. Subscribing executes the request; passing a generic type does not validate the response payload.

<a name="q328"></a>

### 328. How do responseType and observe affect an HTTP request?

**Intermediate**

responseType controls representation such as JSON, text, blob or ArrayBuffer. observe selects the body, full response or event stream; literal option typing helps TypeScript select the correct return type.

<a name="q329"></a>

### 329. Why are HttpParams and HttpHeaders treated as immutable?

**Intermediate**

Methods add/set/delete return new instances rather than modifying the existing object. Save the returned instance or build parameters using a supported object option.

<a name="q330"></a>

### 330. How can you send repeated query values?

**Intermediate**

Use multiple parameter append operations or an approved query representation; configure server decoding explicitly. Avoid inventing a delimiter that conflicts with the backend's documented API contract.

<a name="q331"></a>

### 331. What is an Angular HTTP interceptor?

**Intermediate**

It handles requests/responses across clients, often adding authorized headers or tracking errors. Functional interceptors compose predictably; keep domain-specific decisions in the relevant API service.

<a name="q332"></a>

### 332. How are functional interceptors configured?

**Intermediate**

Pass them through withInterceptors as a feature of provideHttpClient. Order matters because each interceptor wraps the subsequent chain and may modify the request or resulting events.

<a name="q333"></a>

### 333. Why must interceptors clone request metadata?

**Intermediate**

HttpRequest and headers/params are immutable by design. Clone with specific changes to preserve the original and allow predictable retries; request body objects are not automatically deeply immutable.

<a name="q334"></a>

### 334. What is HttpContext useful for?

**Intermediate**

It carries per-request metadata through the interceptor chain without necessarily transmitting it to the server. Define typed context tokens for policies such as deliberate cache bypass or retry choices.

<a name="q335"></a>

### 335. How might an auth interceptor avoid leaking credentials?

**Intermediate**

Attach credentials only for known trusted API origins and intended requests. Do not send bearer tokens to arbitrary URLs or third-party image/analytics requests; verify user session and handling of cross-origin requests.

<a name="q336"></a>

### 336. How does Angular handle an HTTP non-success response?

**Intermediate**

The observable normally emits an HttpErrorResponse through its error channel. Distinguish server status, client/network failures and parsing errors before mapping them into domain-friendly messages.

<a name="q337"></a>

### 337. How should an API service represent loading state?

**Intermediate**

Expose state for the relevant request or operation rather than a shared boolean that any request can clear. A tagged loading/success/error model or request counter can express concurrent behavior.

<a name="q338"></a>

### 338. How can an in-progress request be canceled?

**Intermediate**

Unsubscribing from an active request usually aborts the browser-side transport. Server-side processing may already have started, so cancellation is not equivalent to rolling back a mutation.

<a name="q339"></a>

### 339. What is an HTTP request idempotency requirement?

**Intermediate**

Repeating an operation should not repeat unintended effects. Use server-supported idempotency keys for selected mutation workflows, especially payments and order creation, rather than trusting a frontend flag.

<a name="q340"></a>

### 340. How are file uploads constructed?

**Intermediate**

Create FormData with files and required metadata, then POST it to an authorized endpoint. Let the browser establish the multipart boundary rather than manually setting an incompatible content-type header.

<a name="q341"></a>

### 341. Can every HttpClient backend observe upload progress?

**Intermediate**

No: Angular 22's default fetch transport cannot report upload progress. For browser-only upload progress, configure provideHttpClient(withXhr()) and use observe: 'events' plus reportProgress. Avoid withXhr in SSR because of its server-side security and deprecation concerns; test real events before displaying a percentage.

<a name="q342"></a>

### 342. What is a CORS error in browser applications?

**Intermediate**

It is a browser cross-origin enforcement result, commonly because the response/preflight lacks allowed origin/header/method settings. Fix the server policy intentionally rather than disabling browser protections.

<a name="q343"></a>

### 343. How can an API service support response validation?

**Advanced**

Accept unknown at the network boundary, validate against runtime shape/constraints and convert to domain types. Treat malformed payloads as controlled failures and include representative contract tests.

<a name="q344"></a>

### 344. Why avoid automatic token refresh retries for every HTTP error?

**Advanced**

Only appropriate auth failures should initiate refresh, and refresh requests themselves must be excluded from recursive handling. Coordinate concurrent refreshes and clear session state if refresh fails.

<a name="q345"></a>

### 345. Ten API calls return 401 simultaneously. What is the safe refresh design?

**Scenario**

Perform one coordinated refresh where the protocol supports it, hold or retry eligible requests after success, and stop/clear session after failure. Never create uncapped refresh loops or replay unsafe requests without policy.

<a name="q346"></a>

### 346. A GET endpoint returns success but the spinner never disappears. Where do you look?

**Scenario**

Inspect subscription lifecycle, error/status mapping and finalization scope. A shared spinner may be held by another pending request or incorrect counter; test success, error and cancellation separately.

<a name="q347"></a>

### 347. An API is returning 429. What should the client do?

**Scenario**

Honor the documented retry-after/rate-limit policy where available, throttle user-triggered requests and show a clear recovery message. Avoid aggressive automatic retries that worsen contention.

<a name="q348"></a>

### 348. How do ETags help a frontend?

**Advanced**

Conditional requests can ask whether a cached representation changed, reducing transfer when content is identical. Handle cache keys, validators and authenticated-data partitioning correctly; the server defines the policy.

<a name="q349"></a>

### 349. A page shows results from a previous signed-out user after login. What network-layer fix is needed?

**Scenario**

Clear session-scoped state and caches on identity transition, cancel old requests or reject their stale completion, and authorize server responses by current identity. Avoid caching personalized data as cross-user shared content.

<a name="q350"></a>

### 350. How would you test an Angular HTTP service without real external network calls?

**Advanced**

Use provideHttpClient followed by provideHttpClientTesting with HttpTestingController; assert URL, method, params and headers, flush controlled outcomes, and verify no outstanding requests remain.
