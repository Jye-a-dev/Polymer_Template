import { customElement, property } from '@polymer/decorators';
import { html, PolymerElement } from '@polymer/polymer/polymer-element.js';
import { applySharedStyles } from '@/styles/shared-styles';

@customElement('app-input')
export class AppInput extends PolymerElement {
  @property({ type: String })
  label = '';

  @property({ type: String, notify: true })
  value = '';

  @property({ type: String })
  placeholder = '';

  @property({ type: String })
  type = 'text';

  @property({ type: Boolean })
  disabled = false;

  static get template(): HTMLTemplateElement {
    return html`
      <div class="flex flex-col gap-1.5">
        <template is="dom-if" if="[[label]]">
          <label class="text-sm font-medium text-slate-700">[[label]]</label>
        </template>
        <input
          type$="[[type]]"
          value="[[value]]"
          placeholder$="[[placeholder]]"
          disabled$="[[disabled]]"
          on-input="_handleInput"
          class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-xs transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-100"
        />
      </div>
    `;
  }

  override ready(): void {
    super.ready();
    applySharedStyles(this.shadowRoot);
  }

  protected _handleInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.dispatchEvent(
      new CustomEvent('value-changed', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'app-input': AppInput;
  }
}
