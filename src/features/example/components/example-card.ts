import { customElement, property } from '@polymer/decorators';
import { html, PolymerElement } from '@polymer/polymer/polymer-element.js';
import '@polymer/polymer/lib/elements/dom-repeat.js';
import '@polymer/polymer/lib/elements/dom-if.js';
import { CheckCircle2, Circle, Plus, createElement } from 'lucide';
import '@/components/ui/app-button';
import '@/components/ui/app-input';
import { applySharedStyles } from '@/styles/shared-styles';
import { exampleService } from '../services/example.service';
import type { ExampleItem } from '../types';

@customElement('example-card')
export class ExampleCard extends PolymerElement {
  @property({ type: Array })
  items: ExampleItem[] = [];

  @property({ type: String })
  newTitle = '';

  @property({ type: String })
  newDescription = '';

  @property({ type: String })
  errorMessage = '';

  private unsubscribe?: () => void;

  static get template(): HTMLTemplateElement {
    return html`
      <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div class="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 class="text-2xl font-bold tracking-tight text-slate-900">
              Polymer 3 Production Template
            </h1>
            <p class="mt-1 text-sm text-slate-600">
              Feature-based architecture with Shadow DOM, Tailwind CSS v4, and Zod validation.
            </p>
          </div>
          <span
            id="plus-badge"
            class="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700"
          >
            Feature: Example
          </span>
        </div>

        <form on-submit="_handleSubmit" class="mb-6 grid gap-3 sm:grid-cols-[1fr_1.5fr_auto]">
          <app-input
            placeholder="Feature title..."
            value="[[newTitle]]"
            on-value-changed="_onTitleChanged"
          ></app-input>
          <app-input
            placeholder="Short description..."
            value="[[newDescription]]"
            on-value-changed="_onDescriptionChanged"
          ></app-input>
          <app-button type="submit" variant="primary">Add Item</app-button>
        </form>

        <template is="dom-if" if="[[errorMessage]]">
          <p class="mb-4 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">[[errorMessage]]</p>
        </template>

        <ul class="divide-y divide-slate-100">
          <template is="dom-repeat" items="[[items]]" as="item">
            <li class="flex items-start justify-between gap-4 py-3.5">
              <button
                type="button"
                on-click="_handleToggle"
                data-id$="[[item.id]]"
                class="flex flex-1 cursor-pointer items-start gap-3 text-left"
              >
                <span class$="[[_computeStatusBadge(item.completed)]]" aria-hidden="true">
                  [[_computeStatusLabel(item.completed)]]
                </span>
                <div>
                  <p class$="[[_computeTitleClass(item.completed)]]">[[item.title]]</p>
                  <p class="text-xs text-slate-500">[[item.description]]</p>
                </div>
              </button>
            </li>
          </template>
        </ul>
      </section>
    `;
  }

  override ready(): void {
    super.ready();
    applySharedStyles(this.shadowRoot);

    const badge = this.shadowRoot?.querySelector('#plus-badge');
    if (badge) {
      const icon = createElement(Plus, { class: 'h-3.5 w-3.5' });
      badge.prepend(icon);
    }
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.unsubscribe = exampleService.subscribe((items) => {
      this.items = items;
    });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unsubscribe?.();
  }

  protected _onTitleChanged(event: CustomEvent<{ value: string }>): void {
    this.newTitle = event.detail.value;
  }

  protected _onDescriptionChanged(event: CustomEvent<{ value: string }>): void {
    this.newDescription = event.detail.value;
  }

  protected _handleSubmit(event: Event): void {
    event.preventDefault();
    const result = exampleService.addItem({
      title: this.newTitle,
      description: this.newDescription,
    });

    if (!result.ok) {
      this.errorMessage = result.error;
      return;
    }

    this.errorMessage = '';
    this.newTitle = '';
    this.newDescription = '';
  }

  protected _handleToggle(event: Event): void {
    const target = event.currentTarget as HTMLElement | null;
    const id = target?.getAttribute('data-id');
    if (id) {
      exampleService.toggleItem(id);
    }
  }

  protected _computeTitleClass(completed: boolean): string {
    return completed
      ? 'text-sm font-medium text-slate-400 line-through'
      : 'text-sm font-medium text-slate-900';
  }

  protected _computeStatusBadge(completed: boolean): string {
    return completed
      ? 'mt-0.5 inline-flex shrink-0 rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700'
      : 'mt-0.5 inline-flex shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600';
  }

  protected _computeStatusLabel(completed: boolean): string {
    return completed ? 'Done' : 'Todo';
  }
}

// Keep lucide icons tree-shakable and typed
export { CheckCircle2, Circle };

declare global {
  interface HTMLElementTagNameMap {
    'example-card': ExampleCard;
  }
}
