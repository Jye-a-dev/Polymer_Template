import { customElement } from '@polymer/decorators';
import { html, PolymerElement } from '@polymer/polymer/polymer-element.js';
import '@/layouts/main-layout';
import { initRouter } from '@/router';
import { applySharedStyles } from '@/styles/shared-styles';

@customElement('app-root')
export class AppRoot extends PolymerElement {
  static get template(): HTMLTemplateElement {
    return html`
      <main-layout>
        <div id="outlet"></div>
      </main-layout>
    `;
  }

  override ready(): void {
    super.ready();
    applySharedStyles(this.shadowRoot);

    const outlet = this.shadowRoot?.querySelector<HTMLElement>('#outlet');
    if (outlet) {
      initRouter(outlet);
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'app-root': AppRoot;
  }
}
