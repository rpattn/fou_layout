import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { Canvas, Point, Rect } from 'fabric';
import { getShip } from './ship';
import { FOU } from './fou';

export const fous: Array<FOU> = []

const fouLenRange = {min: 100, max: 300}
const footingRadius = 25;

@customElement('fabric-canvas')
export class FabricCanvas extends LitElement {
    static styles = css`
        canvas {
        border: 1px solid #ccc;
        display: block;
        margin: 0px 10px;
        }
    `;

    @property({ type: Object })
    public canvas: Canvas | undefined = undefined

    @property({ type: Number })
    public shipWidth: number = 1000
    @property({ type: Number })
    public shipHeight: number = 400

    @property({ type: Number })
    public fouLen: number = fouLenRange.min + 20

    @property({attribute: false})
    private ship: Rect | undefined = undefined

    render() {
        return html`
            <label for='ship-width'>Width: ${this.shipWidth}</label>
            <input id="ship-width" type='range' min=1 max=1000 value=${this.shipWidth} />
            <label for='ship-height'>Height: ${this.shipHeight}</label>
            <input id="ship-height" type='range' min=1 max=1000 value=${this.shipHeight} />
            <label for='fou-len'>FOU C-C: ${this.fouLen}</label>
            <input id="fou-len" type='range' min=${fouLenRange.min} max=${fouLenRange.max} value=${this.fouLen} />
            <button id="add-fou">Add FOU</button>
            <canvas id="fabricCanvas" width="1200" height="700"></canvas>
        `;
    }

    firstUpdated() {
        const canvasElement = this.shadowRoot!.getElementById('fabricCanvas') as HTMLCanvasElement;
        if (!canvasElement) return
        this.canvas = new Canvas(canvasElement);

        this.ship = getShip(this.shipWidth, this.shipHeight)
        this.canvas.add(this.ship);

        let fou = new FOU(this.fouLen, new Point(150, 150), footingRadius)
        this.canvas.add(fou)
        fous.push(fou)

        this.addEventListeners();
    }

    private addEventListeners() {
        const shipWidthSlider = this.shadowRoot!.getElementById('ship-width') as HTMLInputElement;
        const shipHeightSlider = this.shadowRoot!.getElementById('ship-height') as HTMLInputElement;
        const fouLenSlider = this.shadowRoot!.getElementById('fou-len') as HTMLInputElement;
        const addFouButton = this.shadowRoot!.getElementById('add-fou') as HTMLButtonElement;

        shipWidthSlider.addEventListener('input', (e: any) => {
            const scale = this.ship!.getObjectScaling();
            if (!e.target.value) { return; }
            this.shipWidth = parseInt(e.target.value);

            this.ship!.set('width', (this.shipWidth) / scale.x);
            this.ship!.setCoords();
            this.canvas!.requestRenderAll();
        });

        shipHeightSlider.addEventListener('input', (e: any) => {
            const scale = this.ship!.getObjectScaling();
            if (!e.target.value) { return; }
            this.shipHeight = parseInt(e.target.value);

            this.ship!.set('height', (this.shipHeight) / scale.y);
            this.ship!.setCoords();
            this.canvas!.requestRenderAll();
        });

        fouLenSlider.addEventListener('input', (e: any) => {
            if (!e.target.value) { return; }
            this.fouLen = parseInt(e.target.value);
            fous?.forEach((fou: FOU) => {
                fou.setFouLen(this.fouLen)
            });
            this.canvas!.requestRenderAll();
        });

        addFouButton.addEventListener('click', () => {
            let fou = new FOU(this.fouLen, new Point(150, 150), footingRadius);
            this.canvas!.add(fou);
            this.canvas?.setActiveObject(fou)
            fous?.push(fou);
        });
    }
}