import { customElement, property } from '@polymer/decorators';
import { html, PolymerElement } from '@polymer/polymer/polymer-element.js';
import { applySharedStyles } from '@/styles/shared-styles';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

@customElement('app-button')
export class AppButton extends PolymerElement {
  @property({ type: String })
  variant: ButtonVariant = 'primary';

  @property({ type: Boolean })
  disabled = false;

  @property({ type: String })
  type: 'button' | 'submit' | 'reset' = 'button';

  static get template(): HTMLTemplateElement {
    return html`
      <button
        type$="[[type]]"
        disabled$="[[disabled]]"
        class$="[[_computeClasses(variant, disabled)]]"
      >
        <slot></slot>
      </button>
    `;
  }

  override ready(): void {
    super.ready();
    applySharedStyles(this.shadowRoot);
  }

  protected _computeClasses(variant: ButtonVariant, disabled: boolean): string {
    const base =
      'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 cursor-pointer';
    const variants: Record<ButtonVariant, string> = {
      primary: 'bg-indigo-600 text-white hover:bg-indigo-700',
      secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200 border border-slate-200',
      ghost: 'bg-transparent text-slate-700 hover:bg-slate-100',
    };
    const disabledCls = disabled ? 'opacity-50 pointer-events-none' : '';
    return cn(base, variants[variant] ?? variants.primary, disabledCls);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'app-button': AppButton;
  }
}
