import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  defer,
  map,
  Observable,
  of,
  SchedulerLike,
  switchMap,
} from 'rxjs';

export interface Item {
  readonly id: string;
  readonly title: string;
}
export type SearchState =
  | { kind: 'empty' }
  | { kind: 'success'; items: readonly Item[] }
  | { kind: 'failure'; reason: string };

export function searchResults(
  input: Observable<string>,
  search: (query: string) => Observable<readonly Item[]>,
  debounceMs = 250,
  scheduler?: SchedulerLike,
): Observable<SearchState> {
  return input.pipe(
    map((query) => query.trim()),
    debounceTime(debounceMs, scheduler),
    distinctUntilChanged(),
    switchMap((query) =>
      query.length === 0
        ? of<SearchState>({ kind: 'empty' })
        : defer(() => search(query)).pipe(
            map((items): SearchState => ({ kind: 'success', items })),
            catchError(() =>
              of<SearchState>({
                kind: 'failure',
                reason: 'Search unavailable; try again',
              }),
            ),
          ),
    ),
  );
}
