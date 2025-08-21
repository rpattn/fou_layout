import { LitElement, html } from 'lit'
import { customElement } from 'lit/decorators.js'
import { FabricCanvas } from './fabric-canvas';

@customElement('page-root')
export class MyElement extends LitElement {

  render() {
    return html`
      <div>
        <p>Canvas</p>
        <fabric-canvas></fabric-canvas>
      </div>
    `
  }

}

declare global {
  interface HTMLElementTagNameMap {
    'page-root': MyElement,
    'fabric-canvas': FabricCanvas
  }
}
