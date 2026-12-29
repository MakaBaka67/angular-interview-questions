import { Component, computed, input, model, Service, signal, ChangeDetectionStrategy } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

// Standalone versions of inline examples Q053, Q057, Q095, Q501, Q503, Q509.
@Component({selector:'app-bilingual-label', template:'{{ upper() }}'})
export class BilingualLabel {
  title = input.required<string>();
  upper = computed(() => this.title().toUpperCase());
}

@Component({selector:'app-bilingual-stepper',
  template:'<button (click)="count.update(n => n + 1)">+</button> {{count()}}'})
export class BilingualStepper { count = model(0); }

@Component({
  selector:'app-template-outlet-demo',
  imports:[NgTemplateOutlet, BilingualStepper, BilingualLabel],
  template:`<ng-template #empty let-name><p>No results for {{name}}</p></ng-template>
    <ng-container [ngTemplateOutlet]="empty" [ngTemplateOutletContext]="{$implicit: query()}" />
    <app-bilingual-stepper [(count)]="quantity" />
    <app-bilingual-label [title]="query()" />`,
})
export class TemplateOutletDemo {
  query=signal('Angular');
  quantity=signal(0);
}

@Component({
  selector:'app-eager-example', template:'Example',
  changeDetection:ChangeDetectionStrategy.Eager,
})
export class EagerExample {}

@Service()
export class MessageService {
  getMessage() {return 'Hello';}
}

@Component({
  selector:'app-exhaustive-state',
  template:`@let currentState = state();
    @switch (currentState) {
      @case ('loading') { <p>Loading</p> }
      @case ('ready') { <p>Ready</p> }
      @default never;
    }`
})
export class ExhaustiveState {
  state=signal<'loading'|'ready'>('loading');
}
