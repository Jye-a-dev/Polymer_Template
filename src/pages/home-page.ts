import { customElement } from '@polymer/decorators';
import { html, PolymerElement } from '@polymer/polymer/polymer-element.js';
import '@/features/example/components/example-card';
import { applySharedStyles } from '@/styles/shared-styles';

@customElement('home-page')
export class HomePage extends PolymerElement {
  static get template(): HTMLTemplateElement {
    return html`<example-card></example-card>`;
  }

  override ready(): void {
    super.ready();
    applySharedStyles(this.shadowRoot);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'home-page': HomePage;
  }
}
