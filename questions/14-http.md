# 14. HttpClient, networking and APIs

[Return to index](../README.md) · 25 questions

Official reading: [http](https://angular.dev/guide/http) · [making-requests](https://angular.dev/guide/http/making-requests) · [interceptors](https://angular.dev/guide/http/interceptors) · [testing](https://angular.dev/guide/http/testing)

<a name="q326"></a>

### 326. How do you make HttpClient available to a standalone Angular app?

**Beginner**

**English:** HttpClient is available for injection by default from Angular 21 onward. Call provideHttpClient in application providers when configuring features such as interceptors or XSRF; Angular 22 defaults to fetch. Older Angular setups often require explicit provider registration. Use a service to own request contracts.

**Hinglish:** Angular 21 se HttpClient default injectable hai. Feature configure karni ho to provideHttpClient use karo; Angular 22 default fetch backend use karta hai.

<a name="q327"></a>

### 327. What does HttpClient.get return?

**Beginner**

**English:** It returns an observable of the configured response representation, usually the parsed body. Subscribing executes the request; passing a generic type does not validate the response payload.

**Hinglish:** HttpClient.get configured Observable return karta hai, usually parsed body. Subscribe par request execute hoti hai; typed generic payload ka runtime check nahi.

<a name="q328"></a>

### 328. How do responseType and observe affect an HTTP request?

**Intermediate**

**English:** responseType controls representation such as JSON, text, blob or ArrayBuffer. observe selects the body, full response or event stream; literal option typing helps TypeScript select the correct return type.

**Hinglish:** responseType body ka representation select karta hai, jaise blob/text/JSON. observe decide karta hai body, full response ya events milenge; literal option types use karo.

<a name="q329"></a>

### 329. Why are HttpParams and HttpHeaders treated as immutable?

**Intermediate**

**English:** Methods add/set/delete return new instances rather than modifying the existing object. Save the returned instance or build parameters using a supported object option.

**Practical example (illustrative excerpt)**

```typescript
import { HttpParams } from '@angular/common/http';
let params = new HttpParams();
params.set('page','2'); // discarded returned value
console.log(params.has('page')); // false
params = params.set('page','2');
console.log(params.get('page')); // '2'
```

**Expected behavior:** Methods return new HttpParams; assignment preserves changes. [Deterministic behavior test](../examples/bilingual-snippets.test.ts).

**Hinglish:** HttpParams aur HttpHeaders immutable hain: set/append/delete new instance return karte hain. Returned object assign karna bhoologe to request options unchanged rahenge.

**Example samjho:** Original object mutate nahi hota.

<a name="q330"></a>

### 330. How can you send repeated query values?

**Intermediate**

**English:** Use multiple parameter append operations or an approved query representation; configure server decoding explicitly. Avoid inventing a delimiter that conflicts with the backend's documented API contract.

**Hinglish:** Repeated query keys ke liye append multiple values ya documented query representation use karo. Server decoding contract match karo; invented delimiter problems create kar sakta hai.

<a name="q331"></a>

### 331. What is an Angular HTTP interceptor?

**Intermediate**

**English:** It handles requests/responses across clients, often adding authorized headers or tracking errors. Functional interceptors compose predictably; keep domain-specific decisions in the relevant API service.

**Hinglish:** HTTP interceptor centralized request/response behavior manage karta hai, jaise headers aur error tracking. Domain specific business logic owning API service mein hi rakho.

<a name="q332"></a>

### 332. How are functional interceptors configured?

**Intermediate**

**English:** Pass them through withInterceptors as a feature of provideHttpClient. Order matters because each interceptor wraps the subsequent chain and may modify the request or resulting events.

**Practical example (exercise excerpt)**

```typescript
import { provideHttpClient, withInterceptors, HttpInterceptorFn } from '@angular/common/http';
const demoHeader: HttpInterceptorFn = (req, next) =>
  next(req.clone({setHeaders:{'X-Client':'interview-lab'}}));
export const providers = [provideHttpClient(withInterceptors([demoHeader]))];
```

**Expected behavior:** Cloned outgoing requests carry the demo header without modifying the original metadata. See [compiled example](../examples/http-api.ts).

**Hinglish:** Functional interceptors ko provideHttpClient(withInterceptors([...])) se configure kar sakte ho. Chain ka order matter karta hai kyunki har interceptor next request/response ko wrap karta hai.

**Example samjho:** Functional interceptor order configuration se clear hai.

<a name="q333"></a>

### 333. Why must interceptors clone request metadata?

**Intermediate**

**English:** HttpRequest and headers/params are immutable by design. Clone with specific changes to preserve the original and allow predictable retries; request body objects are not automatically deeply immutable.

**Hinglish:** HttpRequest metadata immutable hai, isliye req.clone se intended header/param update karo. Request body object automatically deep-immutable nahi, mutation se retries inconsistent ho sakti hain.

<a name="q334"></a>

### 334. What is HttpContext useful for?

**Intermediate**

**English:** It carries per-request metadata through the interceptor chain without necessarily transmitting it to the server. Define typed context tokens for policies such as deliberate cache bypass or retry choices.

**Hinglish:** HttpContext typed request-local metadata carry karta hai jo necessarily server ko transmit nahi hota. Cache bypass/retry policy jaise interceptor options ke liye useful hai.

<a name="q335"></a>

### 335. How might an auth interceptor avoid leaking credentials?

**Intermediate**

**English:** Attach credentials only for known trusted API origins and intended requests. Do not send bearer tokens to arbitrary URLs or third-party image/analytics requests; verify user session and handling of cross-origin requests.

**Hinglish:** Auth interceptor bearer token sirf approved API origin aur intended requests par attach kare. Arbitrary third-party analytics/image URLs par credentials leak mat hone do.

<a name="q336"></a>

### 336. How does Angular handle an HTTP non-success response?

**Intermediate**

**English:** The observable normally emits an HttpErrorResponse through its error channel. Distinguish server status, client/network failures and parsing errors before mapping them into domain-friendly messages.

**Hinglish:** Non-success HTTP result error channel mein HttpErrorResponse aata hai. Network/client parsing failure aur server status distinguish karo, domain-friendly error message return karo.

<a name="q337"></a>

### 337. How should an API service represent loading state?

**Intermediate**

**English:** Expose state for the relevant request or operation rather than a shared boolean that any request can clear. A tagged loading/success/error model or request counter can express concurrent behavior.

**Hinglish:** Concurrent calls ek shared loading boolean ko prematurely false kar sakti hain. Request-specific loading/success/error state ya active-request counter se manage karo.

<a name="q338"></a>

### 338. How can an in-progress request be canceled?

**Intermediate**

**English:** Unsubscribing from an active request usually aborts the browser-side transport. Server-side processing may already have started, so cancellation is not equivalent to rolling back a mutation.

**Hinglish:** Active HTTP Observable unsubscribe hone par browser transport generally abort hota hai. Server mutation already process kar chuka ho sakta hai; cancellation rollback nahi.

<a name="q339"></a>

### 339. What is an HTTP request idempotency requirement?

**Intermediate**

**English:** Repeating an operation should not repeat unintended effects. Use server-supported idempotency keys for selected mutation workflows, especially payments and order creation, rather than trusting a frontend flag.

**Hinglish:** Idempotency ensure karti hai repeat operation unintended duplicate effect na banaye. Payment/order ke liye backend-compatible idempotency keys use karo, frontend flag alone nahi.

<a name="q340"></a>

### 340. How are file uploads constructed?

**Intermediate**

**English:** Create FormData with files and required metadata, then POST it to an authorized endpoint. Let the browser establish the multipart boundary rather than manually setting an incompatible content-type header.

**Hinglish:** Upload ke liye file aur fields FormData mein add karke authorized endpoint POST karo. Multipart boundary browser ko set karne do, incompatible Content-Type manually mat set karo.

<a name="q341"></a>

### 341. Can every HttpClient backend observe upload progress?

**Intermediate**

**English:** No: Angular 22's default fetch transport cannot report upload progress. For browser-only upload progress, configure provideHttpClient(withXhr()) and use observe: 'events' plus reportProgress. Avoid withXhr in SSR because of its server-side security and deprecation concerns; test real events before displaying a percentage.

**Hinglish:** Angular 22 ka default fetch upload progress events nahi deta. Browser upload progress ke liye withXhr, events aur reportProgress consider karo; SSR mein XHR avoid karo.

<a name="q342"></a>

### 342. What is a CORS error in browser applications?

**Intermediate**

**English:** It is a browser cross-origin enforcement result, commonly because the response/preflight lacks allowed origin/header/method settings. Fix the server policy intentionally rather than disabling browser protections.

**Hinglish:** CORS browser ki cross-origin security enforcement hai. Allowed origin/method/header/preflight server policy correctly configure karo, browser protection disable karna fix nahi.

<a name="q343"></a>

### 343. How can an API service support response validation?

**Advanced**

**English:** Accept unknown at the network boundary, validate against runtime shape/constraints and convert to domain types. Treat malformed payloads as controlled failures and include representative contract tests.

**Hinglish:** API response unknown accept karke runtime schema/predicate se shape aur ranges verify karo. Malformed response ko explicit controlled failure banao, sirf generic cast mat karo.

<a name="q344"></a>

### 344. Why avoid automatic token refresh retries for every HTTP error?

**Advanced**

**English:** Only appropriate auth failures should initiate refresh, and refresh requests themselves must be excluded from recursive handling. Coordinate concurrent refreshes and clear session state if refresh fails.

**Hinglish:** Har HTTP error par token refresh karne se recursive loop ho sakta hai. Suitable auth failure par hi refresh, refresh request exclude aur failure par session reset karo.

<a name="q345"></a>

### 345. Ten API calls return 401 simultaneously. What is the safe refresh design?

**Scenario**

**English:** Perform one coordinated refresh where the protocol supports it, hold or retry eligible requests after success, and stop/clear session after failure. Never create uncapped refresh loops or replay unsafe requests without policy.

**Hinglish:** Multiple parallel 401 aayein to one coordinated refresh request use karo. Success ke baad eligible requests retry karo, failure par stop; unsafe write replay policy explicit honi chahiye.

<a name="q346"></a>

### 346. A GET endpoint returns success but the spinner never disappears. Where do you look?

**Scenario**

**English:** Inspect subscription lifecycle, error/status mapping and finalization scope. A shared spinner may be held by another pending request or incorrect counter; test success, error and cancellation separately.

**Hinglish:** Success ke baad spinner stuck hai to subscription terminal state, error mapping aur finalize scope check karo. Other pending request/counter ko bhi inspect aur cancellation test karo.

<a name="q347"></a>

### 347. An API is returning 429. What should the client do?

**Scenario**

**English:** Honor the documented retry-after/rate-limit policy where available, throttle user-triggered requests and show a clear recovery message. Avoid aggressive automatic retries that worsen contention.

**Hinglish:** 429 par server ka Retry-After/rate policy honor karo, user requests throttle karo aur recovery message show karo. Aggressive retries load aur badha sakti hain.

<a name="q348"></a>

### 348. How do ETags help a frontend?

**Advanced**

**English:** Conditional requests can ask whether a cached representation changed, reducing transfer when content is identical. Handle cache keys, validators and authenticated-data partitioning correctly; the server defines the policy.

**Hinglish:** ETag conditional request se unchanged content dobara transfer nahi karna pad sakta. Cache key, validator aur authorized user-specific partitioning server policy ke mutabik ho.

<a name="q349"></a>

### 349. A page shows results from a previous signed-out user after login. What network-layer fix is needed?

**Scenario**

**English:** Clear session-scoped state and caches on identity transition, cancel old requests or reject their stale completion, and authorize server responses by current identity. Avoid caching personalized data as cross-user shared content.

**Hinglish:** Logout/login ke baad old result dikh raha hai to session-specific caches clear aur old requests cancel/reject karo. Backend current identity se data authorize kare.

<a name="q350"></a>

### 350. How would you test an Angular HTTP service without real external network calls?

**Advanced**

**English:** Use provideHttpClient followed by provideHttpClientTesting with HttpTestingController; assert URL, method, params and headers, flush controlled outcomes, and verify no outstanding requests remain.

**Practical example (illustrative excerpt)**

```typescript
// Angular TestBed setup (service and endpoint are application files):
TestBed.configureTestingModule({
  providers:[provideHttpClient(),provideHttpClientTesting()]
});
const http = TestBed.inject(HttpClient);
const mock = TestBed.inject(HttpTestingController);
http.get('/api/items').subscribe(items => console.log(items));
mock.expectOne('/api/items').flush(['Angular']);
mock.verify();
```

**Expected behavior:** The subscriber receives ['Angular'] from the fake backend, with no real network call. Import TestBed and HTTP/testing APIs.

**Hinglish:** HTTP service unit test mein provideHttpClient ke baad provideHttpClientTesting register karo. HttpTestingController se actual method/URL/params check, fake result flush aur outstanding request verify karo.

**Example samjho:** Test controller request aur response control karta hai.
