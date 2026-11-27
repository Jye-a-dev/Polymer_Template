import { customElement, property } from '@polymer/decorators';
import { html, PolymerElement } from '@polymer/polymer/polymer-element.js';
import { appStore } from '@/stores/app-store';
import { applySharedStyles } from '@/styles/shared-styles';

@customElement('main-layout')
export class MainLayout extends PolymerElement {
  @property({ type: String })
  appName = appStore.getState().appName;

  private unsubscribe?: () => void;

  static get template(): HTMLTemplateElement {
    return html`
      <div class="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <header class="border-b border-slate-200 bg-white/80 backdrop-blur">
          <div class="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <a href="/" class="flex items-center gap-2.5 text-base font-semibold text-slate-900">
              <span
                class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white"
              >
                P3
              </span>
              <span>[[appName]]</span>
            </a>
            <nav class="flex items-center gap-4 text-sm font-medium text-slate-600">
              <a href="/" class="transition hover:text-indigo-600">Home</a>
              <a href="/not-found-demo" class="transition hover:text-indigo-600">404 Demo</a>
            </nav>
          </div>
        </header>

        <main class="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
          <slot></slot>
        </main>

        <footer class="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
          Polymer 3 + Vite + Tailwind CSS v4 Production Template
        </footer>
      </div>
    `;
  }

  override ready(): void {
    super.ready();
    applySharedStyles(this.shadowRoot);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.unsubscribe = appStore.subscribe((state) => {
      this.appName = state.appName;
    });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.unsubscribe?.();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'main-layout': MainLayout;
  }
}
