import globalCss from './global.css?inline';

export const sharedStyleSheet = new CSSStyleSheet();
sharedStyleSheet.replaceSync(globalCss);

/**
 * Adopts the compiled Tailwind CSS v4 stylesheet into a component's ShadowRoot.
 */
export function applySharedStyles(shadowRoot: ShadowRoot | null): void {
  if (!shadowRoot) {
    return;
  }

  if (!shadowRoot.adoptedStyleSheets.includes(sharedStyleSheet)) {
    shadowRoot.adoptedStyleSheets = [...shadowRoot.adoptedStyleSheets, sharedStyleSheet];
  }
}
