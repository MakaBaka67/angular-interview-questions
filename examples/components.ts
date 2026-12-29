import {
  Component,
  computed,
  Directive,
  input,
  model,
  output,
  Pipe,
  PipeTransform,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';

@Pipe({ name: 'initials', standalone: true })
export class InitialsPipe implements PipeTransform {
  transform(value: string): string {
    return value
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((x) => x[0]?.toUpperCase() ?? '')
      .join('');
  }
}
@Directive({
  selector: '[appBusy]',
  standalone: true,
  host: { '[attr.aria-busy]': 'busy()', '[class.is-busy]': 'busy()' },
})
export class BusyDirective {
  busy = input<boolean>(false, { alias: 'appBusy' });
}
@Component({
  selector: 'app-rating-stepper',
  standalone: true,
  template: `<button
      type="button"
      aria-label="Decrease rating"
      [disabled]="rating() <= 0"
      (click)="dec()"
    >
      −
    </button>
    <output aria-label="Current rating">{{ rating() }}</output>
    <button
      type="button"
      aria-label="Increase rating"
      [disabled]="rating() >= 5"
      (click)="inc()"
    >
      +
    </button>`,
})
export class RatingStepper {
  rating = model(0);
  dec() {
    this.rating.update((x) => Math.max(0, x - 1));
  }
  inc() {
    this.rating.update((x) => Math.min(5, x + 1));
  }
}
@Component({
  selector: 'app-card',
  standalone: true,
  imports: [InitialsPipe, BusyDirective],
  template: `<article [appBusy]="busy()">
    <h2>{{ title() }}</h2>
    <p>Initials: {{ title() | initials }}</p>
    <button type="button" [disabled]="busy()" (click)="picked.emit(title())">
      Select
    </button>
    <ng-content />
  </article>`,
})
export class CourseCard {
  title = input.required<string>();
  busy = input(false);
  picked = output<string>();
}
@Component({
  selector: 'app-interview-lab',
  standalone: true,
  imports: [CourseCard, RatingStepper, ReactiveFormsModule],
  template: `<label for="filter">Search</label
    ><input id="filter" [formControl]="filter" />
    <app-rating-stepper [(rating)]="rating" />
    @if (filtered().length > 0) {
      <ul>
        @for (course of filtered(); track course.id) {
          <li>
            <app-card [title]="course.title" (picked)="selected.set($event)" />
          </li>
        }
      </ul>
    } @else {
      <p>No matches</p>
    }
    @if (selected(); as choice) {
      <p>Selected: {{ choice }}</p>
    }`,
})
export class InterviewLab {
  readonly courses = signal([
    { id: 'angular-core', title: 'Angular Core' },
    { id: 'rxjs', title: 'RxJS Streams' },
  ]);
  readonly filter = new FormControl('', {
    nonNullable: true,
    validators: [Validators.maxLength(60)],
  });
  readonly query = signal('');
  readonly rating = signal(0);
  readonly selected = signal('');
  readonly filtered = computed(() =>
    this.courses().filter((x) =>
      x.title.toLowerCase().includes(this.query().toLowerCase()),
    ),
  );
  constructor() {
    // Filter uses explicit lifecycle-managed bridge in a realistic Angular instance.
    this.filter.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((value) => this.query.set(value));
  }
}
