import {
  Component,
  computed,
  input,
  model,
  Service,
  signal,
  output,
  booleanAttribute,
  ChangeDetectionStrategy,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

// Standalone versions of inline examples Q053, Q057, Q095, Q501, Q503, Q509.
@Component({ selector: 'app-bilingual-label', template: '{{ upper() }}' })
export class BilingualLabel {
  title = input.required<string>();
  upper = computed(() => this.title().toUpperCase());
}

@Component({
  selector: 'app-bilingual-stepper',
  template: '<button (click)="count.update(n => n + 1)">+</button> {{count()}}',
})
export class BilingualStepper {
  count = model(0);
}

@Component({
  selector: 'app-template-outlet-demo',
  imports: [NgTemplateOutlet, BilingualStepper, BilingualLabel],
  template: `<ng-template #empty let-name
      ><p>No results for {{ name }}</p></ng-template
    >
    <ng-container
      [ngTemplateOutlet]="empty"
      [ngTemplateOutletContext]="{ $implicit: query() }"
    />
    <app-bilingual-stepper [(count)]="quantity" />
    <app-bilingual-label [title]="query()" />`,
})
export class TemplateOutletDemo {
  query = signal('Angular');
  quantity = signal(0);
}

@Component({
  selector: 'app-eager-example',
  template: 'Example',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class EagerExample {}

@Service()
export class MessageService {
  getMessage() {
    return 'Hello';
  }
}

@Component({
  selector: 'app-exhaustive-state',
  template: `@let currentState = state();
    @switch (currentState) {
      @case ('loading') { <p>Loading</p> }
      @case ('ready') { <p>Ready</p> }
      @default never;
    }`,
})
export class ExhaustiveState {
  state = signal<'loading' | 'ready'>('loading');
}

// Strict-template companions to Q052, Q055, Q085, Q086, Q508 and Q510.
@Component({
  selector: 'app-interview-item',
  template: `<button (click)="picked.emit(id())">{{ options().label }}</button>`,
})
export class InterviewItem {
  id = input.required<number>();
  options = input.required<{ label: string; compact: boolean }>();
  active = input(false, { transform: booleanAttribute });
  picked = output<number>();
}
@Component({
  selector: 'app-interview-list',
  imports: [InterviewItem],
  template: `@for (item of items(); track item.id) {
      <app-interview-item
        [id]="item.id"
        [options]="{ ...defaults, label: item.title, compact: true }"
        active
        (picked)="selected.set($event)"
      />
    } @empty {
      <p>No items</p>
    }
    @switch (status()) {
      @case ('ready')
      @case ('cached') {
        <p>Available</p>
      }
      @default {
        <p>Waiting</p>
      }
    }`,
})
export class InterviewList {
  items = signal([{ id: 1, title: 'Angular' }]);
  selected = signal<number | null>(null);
  defaults = { label: 'Course', compact: false };
  status = signal<'ready' | 'cached' | 'loading'>('ready');
}
