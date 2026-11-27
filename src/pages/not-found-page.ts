import { customElement } from '@polymer/decorators';
import { html, PolymerElement } from '@polymer/polymer/polymer-element.js';
import { applySharedStyles } from '@/styles/shared-styles';

@customElement('not-found-page')
export class NotFoundPage extends PolymerElement {
  static get template(): HTMLTemplateElement {
    return html`
      <section class="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <p class="text-sm font-semibold text-indigo-600">404</p>
        <h1 class="mt-2 text-2xl font-bold text-slate-900">Page not found</h1>
        <p class="mt-2 text-sm text-slate-600">
          The page you are looking for does not exist or has been moved.
        </p>
        <a
          href="/"
          class="mt-6 inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          Back to Home
        </a>
      </section>
    `;
  }

  override ready(): void {
    super.ready();
    applySharedStyles(this.shadowRoot);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'not-found-page': NotFoundPage;
  }
}
