# 14. HttpClient, networking and APIs

[Return to index](../README.md) · 25 questions

Official reading: [http](https://angular.dev/guide/http) · [making-requests](https://angular.dev/guide/http/making-requests) · [interceptors](https://angular.dev/guide/http/interceptors) · [testing](https://angular.dev/guide/http/testing)

<!-- VISUAL:START -->

## Visual architecture: HttpClient Functional Interceptor Chain

```mermaid
flowchart LR
  C["HttpClient Call"] --> I1["Auth Interceptor"]
  I1 --> I2["Retry / Error Interceptor"]
  I2 --> B["Fetch / XHR Backend"]
```
<!-- VISUAL:END -->

<a name="q326"></a>

### 326. How do you make HttpClient available to a standalone Angular app?

**Beginner**

**English:** HttpClient is available for injection by default from Angular 21 onward. Call provideHttpClient in application providers when configuring features such as interceptors or XSRF; Angular 22 defaults to fetch. Older Angular setups often require explicit provider registration. Use a service to own request contracts.

<!-- DEPTH:EN:START -->

**In practice:** Register provideHttpClient in the appropriate application injector and explicitly configure interceptors or backend options. Services inject HttpClient rather than manually constructing transport objects.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
bootstrapApplication(App, { providers: [provideHttpClient()] });
```

**Expected behavior:** HttpClient becomes available from application DI.

**Hinglish:** Angular 21 se HttpClient default injectable hai. Feature configure karni ho to provideHttpClient use karo; Angular 22 default fetch backend use karta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** provideHttpClient bootstrap mein register karo; service HttpClient inject kare.

<!-- DEPTH:HI:END -->

**Example samjho:** provideHttpClient se service injectable hoti hai.

<a name="q327"></a>

### 327. What does HttpClient.get return?

**Beginner**

**English:** It returns an observable of the configured response representation, usually the parsed body. Subscribing executes the request; passing a generic type does not validate the response payload.

<!-- DEPTH:EN:START -->

**In practice:** HttpClient GET returns a cold Observable; the request generally starts on subscription and can be canceled by unsubscribing. The generic type describes expected data, not runtime validation.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const courses$ = this.http.get<Course[]>('/api/courses');
courses$.subscribe((courses) => console.log(courses.length));
```

**Expected behavior:** The subscribed request emits the typed response, without runtime schema validation.

**Hinglish:** HttpClient.get configured Observable return karta hai, usually parsed body. Subscribe par request execute hoti hai; typed generic payload ka runtime check nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** GET cold Observable subscribe pe call karta hai; generic server response validate nahi karta.

<!-- DEPTH:HI:END -->

**Example samjho:** GET Observable subscribe par request karta hai; type runtime verify nahi hota.

<a name="q328"></a>

### 328. How do responseType and observe affect an HTTP request?

**Intermediate**

**English:** responseType controls representation such as JSON, text, blob or ArrayBuffer. observe selects the body, full response or event stream; literal option typing helps TypeScript select the correct return type.

<!-- DEPTH:EN:START -->

**In practice:** TypeScript overloads infer a string body for responseType text and full response for observe response. Keep options literal/typed so overload inference remains accurate.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
this.http
  .get('/health', { responseType: 'text', observe: 'response' })
  .subscribe((r) => console.log(r.status, r.body));
```

**Expected behavior:** The full HTTP response includes status and a string body.

**Hinglish:** responseType body ka representation select karta hai, jaise blob/text/JSON. observe decide karta hai body, full response ya events milenge; literal option types use karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** responseType/observe options se return type infer hota hai; literal types preserve karo.

<!-- DEPTH:HI:END -->

**Example samjho:** observe response se status, body dono milte hain.

<a name="q329"></a>

### 329. Why are HttpParams and HttpHeaders treated as immutable?

**Intermediate**

**English:** Methods add/set/delete return new instances rather than modifying the existing object. Save the returned instance or build parameters using a supported object option.

<!-- DEPTH:EN:START -->

**In practice:** HttpParams and headers are immutable, allowing request construction without mutating a shared object. Assign the returned value after each append/set operation.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
import { HttpParams } from '@angular/common/http';
let params = new HttpParams();
params.set('page', '2'); // discarded returned value
console.log(params.has('page')); // false
params = params.set('page', '2');
console.log(params.get('page')); // '2'
```

**Expected behavior:** Methods return new HttpParams; assignment preserves changes. [Deterministic behavior test](../examples/bilingual-snippets.test.ts).

**Hinglish:** HttpParams aur HttpHeaders immutable hain: set/append/delete new instance return karte hain. Returned object assign karna bhoologe to request options unchanged rahenge.

<!-- DEPTH:HI:START -->

**Aur samjho:** HttpParams set/append new instance return karta hai, reassignment karna na bhulo.

<!-- DEPTH:HI:END -->

**Example samjho:** Original object mutate nahi hota.

<a name="q330"></a>

### 330. How can you send repeated query values?

**Intermediate**

**English:** Use multiple parameter append operations or an approved query representation; configure server decoding explicitly. Avoid inventing a delimiter that conflicts with the backend's documented API contract.

<!-- DEPTH:EN:START -->

**In practice:** Use append for multiple values of the same query name rather than repeatedly calling set, which replaces previous values. Let HttpParams encode reserved characters.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const params = new HttpParams().append('tag', 'angular').append('tag', 'rxjs');
```

**Expected behavior:** Serializes as tag=angular&tag=rxjs.

**Hinglish:** Repeated query keys ke liye append multiple values ya documented query representation use karo. Server decoding contract match karo; invented delimiter problems create kar sakta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Repeated query param ke liye append; set previous value replace karta hai.

<!-- DEPTH:HI:END -->

**Example samjho:** append repeated query keys preserve karta hai.

<a name="q331"></a>

### 331. What is an Angular HTTP interceptor?

**Intermediate**

**English:** It handles requests/responses across clients, often adding authorized headers or tracking errors. Functional interceptors compose predictably; keep domain-specific decisions in the relevant API service.

<!-- DEPTH:EN:START -->

**In practice:** Interceptors centralize cross-cutting concerns such as authentication, request IDs and scoped error handling. Avoid turning one interceptor into a broad domain-business service.

<!-- DEPTH:EN:END -->

**Hinglish:** HTTP interceptor centralized request/response behavior manage karta hai, jaise headers aur error tracking. Domain specific business logic owning API service mein hi rakho.

<!-- DEPTH:HI:START -->

**Aur samjho:** Interceptor reusable HTTP cross-cutting behavior handle karta hai; domain rules service mein rakho.

<!-- DEPTH:HI:END -->

<a name="q332"></a>

### 332. How are functional interceptors configured?

**Intermediate**

**English:** Pass them through withInterceptors as a feature of provideHttpClient. Order matters because each interceptor wraps the subsequent chain and may modify the request or resulting events.

<!-- DEPTH:EN:START -->

**In practice:** Register functional interceptors in clear intended order and test how they compose on requests and responses. Different injector configurations may create distinct chains.

<!-- DEPTH:EN:END -->

**Practical example (exercise excerpt)**

```typescript
import {
  provideHttpClient,
  withInterceptors,
  HttpInterceptorFn,
} from '@angular/common/http';
const demoHeader: HttpInterceptorFn = (req, next) =>
  next(req.clone({ setHeaders: { 'X-Client': 'interview-lab' } }));
export const providers = [provideHttpClient(withInterceptors([demoHeader]))];
```

**Expected behavior:** Cloned outgoing requests carry the demo header without modifying the original metadata. See [compiled example](../examples/http-api.ts).

**Hinglish:** Functional interceptors ko provideHttpClient(withInterceptors([...])) se configure kar sakte ho. Chain ka order matter karta hai kyunki har interceptor next request/response ko wrap karta hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** Functional interceptor order explicit rakho; request/response chain ka test karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Functional interceptor order configuration se clear hai.

<a name="q333"></a>

### 333. Why must interceptors clone request metadata?

**Intermediate**

**English:** HttpRequest and headers/params are immutable by design. Clone with specific changes to preserve the original and allow predictable retries; request body objects are not automatically deeply immutable.

<!-- DEPTH:EN:START -->

**In practice:** Requests and headers are immutable, making clone the supported way to modify metadata for the next handler. Mutating request bodies can still violate retry assumptions.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
export const trace: HttpInterceptorFn = (req, next) =>
  next(req.clone({ setHeaders: { 'X-Client': 'web' } }));
```

**Expected behavior:** The cloned request contains the header without mutating the original.

**Hinglish:** HttpRequest metadata immutable hai, isliye req.clone se intended header/param update karo. Request body object automatically deep-immutable nahi, mutation se retries inconsistent ho sakti hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** Request clone header/meta change karta hai; body direct mutate karne se retry issues ho sakte hain.

<!-- DEPTH:HI:END -->

**Example samjho:** Interceptor original immutable request clone karta hai.

<a name="q334"></a>

### 334. What is HttpContext useful for?

**Intermediate**

**English:** It carries per-request metadata through the interceptor chain without necessarily transmitting it to the server. Define typed context tokens for policies such as deliberate cache bypass or retry choices.

<!-- DEPTH:EN:START -->

**In practice:** HttpContext conveys client-side options consumed by interceptors, such as bypassing a cache. It does not send a header to the server unless an interceptor explicitly does so.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const SKIP_CACHE = new HttpContextToken(() => false);
const context = new HttpContext().set(SKIP_CACHE, true);
this.http.get('/api/items', { context });
```

**Expected behavior:** Interceptors can read the request-local option without adding an HTTP header.

**Hinglish:** HttpContext typed request-local metadata carry karta hai jo necessarily server ko transmit nahi hota. Cache bypass/retry policy jaise interceptor options ke liye useful hai.

<!-- DEPTH:HI:START -->

**Aur samjho:** HttpContext interceptor-only metadata hai; automatically server ko transmit nahi hota.

<!-- DEPTH:HI:END -->

**Example samjho:** Context sirf Angular request metadata hai; server header nahi.

<a name="q335"></a>

### 335. How might an auth interceptor avoid leaking credentials?

**Intermediate**

**English:** Attach credentials only for known trusted API origins and intended requests. Do not send bearer tokens to arbitrary URLs or third-party image/analytics requests; verify user session and handling of cross-origin requests.

<!-- DEPTH:EN:START -->

**In practice:** Attach credentials only for explicitly trusted same-origin or configured API URLs, not arbitrary absolute destinations. Validate the resolved origin and scope rather than relying on string prefixes.

<!-- DEPTH:EN:END -->

**Hinglish:** Auth interceptor bearer token sirf approved API origin aur intended requests par attach kare. Arbitrary third-party analytics/image URLs par credentials leak mat hone do.

<!-- DEPTH:HI:START -->

**Aur samjho:** Auth header sirf trusted API origin par lagao; arbitrary URL par token leak mat hone do.

<!-- DEPTH:HI:END -->

<a name="q336"></a>

### 336. How does Angular handle an HTTP non-success response?

**Intermediate**

**English:** The observable normally emits an HttpErrorResponse through its error channel. Distinguish server status, client/network failures and parsing errors before mapping them into domain-friendly messages.

<!-- DEPTH:EN:START -->

**In practice:** A non-success HTTP status is delivered through the error channel with HttpErrorResponse, while transport failures may use status zero. Distinguish retryable transport errors from validation or authorization failures.

<!-- DEPTH:EN:END -->

**Hinglish:** Non-success HTTP result error channel mein HttpErrorResponse aata hai. Network/client parsing failure aur server status distinguish karo, domain-friendly error message return karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** HTTP error status aur network error alag handle karo; har error par retry nahi.

<!-- DEPTH:HI:END -->

<a name="q337"></a>

### 337. How should an API service represent loading state?

**Intermediate**

**English:** Expose state for the relevant request or operation rather than a shared boolean that any request can clear. A tagged loading/success/error model or request counter can express concurrent behavior.

<!-- DEPTH:EN:START -->

**In practice:** Expose an explicit request-state model that distinguishes idle, loading, successful data and failure. Handle cancellation and concurrent requests without a single misleading global spinner.

<!-- DEPTH:EN:END -->

**Hinglish:** Concurrent calls ek shared loading boolean ko prematurely false kar sakti hain. Request-specific loading/success/error state ya active-request counter se manage karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Request-specific loading/error/success state banao; shared spinner race avoid karo.

<!-- DEPTH:HI:END -->

<a name="q338"></a>

### 338. How can an in-progress request be canceled?

**Intermediate**

**English:** Unsubscribing from an active request usually aborts the browser-side transport. Server-side processing may already have started, so cancellation is not equivalent to rolling back a mutation.

<!-- DEPTH:EN:START -->

**In practice:** Unsubscribing can cancel a pending HttpClient request, useful for route changes or search. Server-side work might already have started, especially for mutations.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
query$
  .pipe(switchMap((q) => this.http.get('/api/search', { params: { q } })))
  .subscribe();
```

**Expected behavior:** A newer query unsubscribes the previous request.

**Hinglish:** Active HTTP Observable unsubscribe hone par browser transport generally abort hota hai. Server mutation already process kar chuka ho sakta hai; cancellation rollback nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Unsubscribe pending client request cancel karta hai; server processing already start ho sakti hai.

<!-- DEPTH:HI:END -->

**Example samjho:** switchMap purani pending request cancel karta hai.

<a name="q339"></a>

### 339. What is an HTTP request idempotency requirement?

**Intermediate**

**English:** Repeating an operation should not repeat unintended effects. Use server-supported idempotency keys for selected mutation workflows, especially payments and order creation, rather than trusting a frontend flag.

<!-- DEPTH:EN:START -->

**In practice:** Safe retries require an operation whose repeated execution has an equivalent effect or an explicit idempotency protocol. Do not assume every POST or timed-out write is safe to repeat.

<!-- DEPTH:EN:END -->

**Hinglish:** Idempotency ensure karti hai repeat operation unintended duplicate effect na banaye. Payment/order ke liye backend-compatible idempotency keys use karo, frontend flag alone nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** Retry write me duplicate side effect ho sakta hai; idempotency contract verify karo.

<!-- DEPTH:HI:END -->

<a name="q340"></a>

### 340. How are file uploads constructed?

**Intermediate**

**English:** Create FormData with files and required metadata, then POST it to an authorized endpoint. Let the browser establish the multipart boundary rather than manually setting an incompatible content-type header.

<!-- DEPTH:EN:START -->

**In practice:** FormData lets the browser build multipart data with the correct boundary. Validate file size, contents and authorization on the server before storing or processing uploads.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
const body = new FormData();
body.append('resume', file);
this.http.post('/api/upload', body).subscribe();
```

**Expected behavior:** The browser supplies the multipart boundary; the server validates the file.

**Hinglish:** Upload ke liye file aur fields FormData mein add karke authorized endpoint POST karo. Multipart boundary browser ko set karne do, incompatible Content-Type manually mat set karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** FormData boundary browser banata hai; actual file validation server par zaroori.

<!-- DEPTH:HI:END -->

**Example samjho:** FormData mein file bhejo, Content-Type boundary manually mat set karo.

<a name="q341"></a>

### 341. Can every HttpClient backend observe upload progress?

**Intermediate**

**English:** No: Angular 22's default fetch transport cannot report upload progress. For browser-only upload progress, configure provideHttpClient(withXhr()) and use observe: 'events' plus reportProgress. Avoid withXhr in SSR because of its server-side security and deprecation concerns; test real events before displaying a percentage.

<!-- DEPTH:EN:START -->

**In practice:** Upload-progress events depend on the configured transport; Fetch does not expose upload progress in the same way as XHR. Choose the backend only when the user experience requires it.

<!-- DEPTH:EN:END -->

**Hinglish:** Angular 22 ka default fetch upload progress events nahi deta. Browser upload progress ke liye withXhr, events aur reportProgress consider karo; SSR mein XHR avoid karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Fetch/XHR upload progress support alag hai; required progress ke hisaab se backend choose karo.

<!-- DEPTH:HI:END -->

<a name="q342"></a>

### 342. What is a CORS error in browser applications?

**Intermediate**

**English:** It is a browser cross-origin enforcement result, commonly because the response/preflight lacks allowed origin/header/method settings. Fix the server policy intentionally rather than disabling browser protections.

<!-- DEPTH:EN:START -->

**In practice:** CORS is a browser-enforced cross-origin permission policy configured by server response headers. Do not try to disable browser security or solve it only by adding random client headers.

<!-- DEPTH:EN:END -->

**Hinglish:** CORS browser ki cross-origin security enforcement hai. Allowed origin/method/header/preflight server policy correctly configure karo, browser protection disable karna fix nahi.

<!-- DEPTH:HI:START -->

**Aur samjho:** CORS server access headers se solve hota hai, browser security bypass ya random header se nahi.

<!-- DEPTH:HI:END -->

<a name="q343"></a>

### 343. How can an API service support response validation?

**Advanced**

**English:** Accept unknown at the network boundary, validate against runtime shape/constraints and convert to domain types. Treat malformed payloads as controlled failures and include representative contract tests.

<!-- DEPTH:EN:START -->

**In practice:** Parse unknown response data using explicit guards or a schema validator before creating domain models. Reject or safely handle unexpected fields and log useful diagnostics.

<!-- DEPTH:EN:END -->

**Hinglish:** API response unknown accept karke runtime schema/predicate se shape aur ranges verify karo. Malformed response ko explicit controlled failure banao, sirf generic cast mat karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** API data unknown se schema validate karke map karo; TS type alone enough nahi.

<!-- DEPTH:HI:END -->

<a name="q344"></a>

### 344. Why avoid automatic token refresh retries for every HTTP error?

**Advanced**

**English:** Only appropriate auth failures should initiate refresh, and refresh requests themselves must be excluded from recursive handling. Coordinate concurrent refreshes and clear session state if refresh fails.

<!-- DEPTH:EN:START -->

**In practice:** Authentication refresh should respond only to relevant authorization failures for trusted APIs and avoid loops. Retry the original request at most under a controlled protocol.

<!-- DEPTH:EN:END -->

**Hinglish:** Har HTTP error par token refresh karne se recursive loop ho sakta hai. Suitable auth failure par hi refresh, refresh request exclude aur failure par session reset karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Har HTTP error auth refresh trigger na kare; scoped 401 handling aur retry loop prevent karo.

<!-- DEPTH:HI:END -->

<a name="q345"></a>

### 345. Ten API calls return 401 simultaneously. What is the safe refresh design?

**Scenario**

**English:** Perform one coordinated refresh where the protocol supports it, hold or retry eligible requests after success, and stop/clear session after failure. Never create uncapped refresh loops or replay unsafe requests without policy.

<!-- DEPTH:EN:START -->

**In practice:** Coordinate a single shared refresh operation and let waiting requests resume or fail together. Handle refresh failure, logout and stale account epochs without hanging subscribers.

<!-- DEPTH:EN:END -->

**Hinglish:** Multiple parallel 401 aayein to one coordinated refresh request use karo. Success ke baad eligible requests retry karo, failure par stop; unsafe write replay policy explicit honi chahiye.

<!-- DEPTH:HI:START -->

**Aur samjho:** Multiple 401 par single refresh coordinate karo; failure par waiting requests clear/error karo.

<!-- DEPTH:HI:END -->

<a name="q346"></a>

### 346. A GET endpoint returns success but the spinner never disappears. Where do you look?

**Scenario**

**English:** Inspect subscription lifecycle, error/status mapping and finalization scope. A shared spinner may be held by another pending request or incorrect counter; test success, error and cancellation separately.

<!-- DEPTH:EN:START -->

**In practice:** Check whether completion, error or cancellation paths all clear the request-specific loading state. Verify duplicate subscriptions and overlapping requests cannot leave a global flag stale.

<!-- DEPTH:EN:END -->

**Hinglish:** Success ke baad spinner stuck hai to subscription terminal state, error mapping aur finalize scope check karo. Other pending request/counter ko bhi inspect aur cancellation test karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** Spinner stuck par finalize/error/cancel paths inspect karo, concurrent request flag race check karo.

<!-- DEPTH:HI:END -->

<a name="q347"></a>

### 347. An API is returning 429. What should the client do?

**Scenario**

**English:** Honor the documented retry-after/rate-limit policy where available, throttle user-triggered requests and show a clear recovery message. Avoid aggressive automatic retries that worsen contention.

<!-- DEPTH:EN:START -->

**In practice:** Respect Retry-After where provided, bound retries and show a meaningful rate-limit message. Avoid flooding the service with immediate parallel retries.

<!-- DEPTH:EN:END -->

**Hinglish:** 429 par server ka Retry-After/rate policy honor karo, user requests throttle karo aur recovery message show karo. Aggressive retries load aur badha sakti hain.

<!-- DEPTH:HI:START -->

**Aur samjho:** 429 par Retry-After respect karo, bounded backoff aur user message rakho.

<!-- DEPTH:HI:END -->

<a name="q348"></a>

### 348. How do ETags help a frontend?

**Advanced**

**English:** Conditional requests can ask whether a cached representation changed, reducing transfer when content is identical. Handle cache keys, validators and authenticated-data partitioning correctly; the server defines the policy.

<!-- DEPTH:EN:START -->

**In practice:** ETags support conditional reads and can help detect conflicting writes with If-Match. Treat validators as representation-specific and clear sensitive data when authorization changes.

<!-- DEPTH:EN:END -->

**Practical example (conceptual diagram)**

```text
GET /profile → ETag: "v1"
GET /profile + If-None-Match: "v1" → 304 Not Modified
```

**Expected behavior:** A matching validator lets the client reuse a valid cached representation.

**Hinglish:** ETag conditional request se unchanged content dobara transfer nahi karna pad sakta. Cache key, validator aur authorized user-specific partitioning server policy ke mutabik ho.

<!-- DEPTH:HI:START -->

**Aur samjho:** ETag conditional cache/read aur version conflict manage karta hai; private cache invalidation zaroori.

<!-- DEPTH:HI:END -->

**Example samjho:** ETag match ho to server body dobara send nahi karta; freshness policy zaroori.

<a name="q349"></a>

### 349. A page shows results from a previous signed-out user after login. What network-layer fix is needed?

**Scenario**

**English:** Clear session-scoped state and caches on identity transition, cancel old requests or reject their stale completion, and authorize server responses by current identity. Avoid caching personalized data as cross-user shared content.

<!-- DEPTH:EN:START -->

**In practice:** Cancel previous-account requests, scope shared caches to identity and clear old data on session transitions. The backend must verify each request independently.

<!-- DEPTH:EN:END -->

**Hinglish:** Logout/login ke baad old result dikh raha hai to session-specific caches clear aur old requests cancel/reject karo. Backend current identity se data authorize kare.

<!-- DEPTH:HI:START -->

**Aur samjho:** Account change par stale request cancel, cache per-user key karo aur old data clear.

<!-- DEPTH:HI:END -->

<a name="q350"></a>

### 350. How would you test an Angular HTTP service without real external network calls?

**Advanced**

**English:** Use provideHttpClient followed by provideHttpClientTesting with HttpTestingController; assert URL, method, params and headers, flush controlled outcomes, and verify no outstanding requests remain.

<!-- DEPTH:EN:START -->

**In practice:** Use the HTTP testing provider with HttpTestingController to assert method, URL, body and headers, then flush success/failure responses. Verify no unmatched requests remain.

<!-- DEPTH:EN:END -->

**Practical example (illustrative excerpt)**

```typescript
// Angular TestBed setup (service and endpoint are application files):
TestBed.configureTestingModule({
  providers: [provideHttpClient(), provideHttpClientTesting()],
});
const http = TestBed.inject(HttpClient);
const mock = TestBed.inject(HttpTestingController);
http.get('/api/items').subscribe((items) => console.log(items));
mock.expectOne('/api/items').flush(['Angular']);
mock.verify();
```

**Expected behavior:** The subscriber receives ['Angular'] from the fake backend, with no real network call. Import TestBed and HTTP/testing APIs.

**Hinglish:** HTTP service unit test mein provideHttpClient ke baad provideHttpClientTesting register karo. HttpTestingController se actual method/URL/params check, fake result flush aur outstanding request verify karo.

<!-- DEPTH:HI:START -->

**Aur samjho:** HttpTestingController se real request contract assert karo, fixture flush aur unmatched verify karo.

<!-- DEPTH:HI:END -->

**Example samjho:** Test controller request aur response control karta hai.
