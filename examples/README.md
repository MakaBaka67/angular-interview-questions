# Original Angular coding exercises

[Question library](../README.md)

Run from the repository root with the compatible Node/TS versions described there:

```bash
npm ci
npm test
```

## Exercise roadmap

| Exercise | Challenge | Reference solution and verification |
| --- | --- | --- |
| 1 | Track total quantity and price with signals without storing duplicated totals. | [cart.ts](cart.ts), [tests](models.test.ts) |
| 2 | Replace a signal array without altering a previously retained reference. | [cart.ts](cart.ts), [tests](models.test.ts) |
| 3 | Keep a user selection while it remains valid, fall back when removed. | [cart.ts](cart.ts), [tests](models.test.ts) |
| 4 | Reject negative/non-integer quantities and price conflicts. | [cart.ts](cart.ts), [tests](models.test.ts) |
| 5 | Implement a registration form with cross-field password validation. | [forms.ts](forms.ts), [tests](models.test.ts) |
| 6 | Respect required consent, non-null controls and disabled/raw values. | [forms.ts](forms.ts), [tests](models.test.ts) |
| 7 | Build a dynamic skills FormArray with whitespace validation. | [forms.ts](forms.ts), [tests](models.test.ts) |
| 8 | Model type-ahead with debounced input and cancellation of obsolete requests. | [search.ts](search.ts), [virtual-time tests](search.test.ts) |
| 9 | Recover after one request error while preserving future searches. | [search.ts](search.ts), [virtual-time tests](search.test.ts) |
| 10 | Suppress normalized duplicates and avoid making requests for an empty search. | [search.ts](search.ts), [virtual-time tests](search.test.ts) |
| 11 | Validate an unknown API payload instead of casting it. | [domain.ts](domain.ts), [tests](models.test.ts) |
| 12 | Safely encode a query and a domain path identifier, including dot-segment rejection. | [domain.ts](domain.ts), [providers.ts](providers.ts), [tests](models.test.ts) |
| 13 | Define a typed injection token with an injectable service. | [providers.ts](providers.ts), [tests](models.test.ts) |
| 14 | Write a pure initials pipe; build a host directive with accessible busy state. | [components.ts](components.ts), [tests](models.test.ts); directive compile-only |
| 15 | Compose standalone templates using required signal inputs, outputs, model binding, @if and @for. | [components.ts](components.ts); AOT compile with strictTemplates |
| 16 | Build a typed HTTP service and functional interceptor with no embedded credentials. | [http-api.ts](http-api.ts); compile-only, no external calls |
| 17 | Lazy-load a route and guard it for navigation UX. | [routes.ts](routes.ts); compile-only, backend authorization remains necessary |

These examples use fictitious data and do not perform real purchases or requests.
The browser-facing files compile against Angular 22.3.4 but have not been run as a hosted UI.
The automated tests exercise 43 cases in the non-DOM Node test harness.

## Bilingual question companion

- [bilingual-snippets.ts](bilingual-snippets.ts): six Angular 22 examples compiled with strict template checks, including signal input/model, template outlet and exhaustive switch.
- [bilingual-snippets.test.ts](bilingual-snippets.test.ts): twelve additional deterministic tests of signals, DI, RxJS, reactive forms and HTTP parameters appearing in the bilingual explanations.

These additions supplement the 17 exercise challenges above. An inline partial excerpt is not necessarily a standalone application.

### Try this next

Copy the component and route examples into a fresh compatible CLI application, then add relevant
providers (provideRouter, provideHttpClient, the sample injection token) and a root template
with RouterOutlet. Add browser tests for keyboard operation and navigation before deploying.
