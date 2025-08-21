import { Circle, Control, Group, Point, Triangle, type Transform } from 'fabric'; // browser
import { cloneImg, deleteImg, deleteObject, flipImg, renderIcon } from './helpers';
import { fous } from './fabric-canvas';

export class FOU extends Group {

    private _fouLen : number;
    private _base : Triangle;
    private _footings : Array<Circle>;
    private _loc : Point;
    private _footingRadius : number;

    constructor(fouLen: number, fouPos: Point, footingRadius: number) {
        super([]) //creates empty group 
        this._loc = fouPos
        this._fouLen = fouLen
        this._footingRadius = footingRadius
        this._base = this.createBase()
        this._footings = this.createFootings()

        this.addFOUObjects()
        this.addControls()
    }

    public setFouLen(fouLen: number) {
        this._fouLen = fouLen
        this.resizeFOU()
    }

    public getFouLen() {
        return this._fouLen
    }

    public getClone() {
        let _newFOU = new FOU(this._fouLen, this._loc, this._footingRadius)
        return _newFOU
    }

    private resizeFOU() {
        this._base.set('width', this._fouLen)
        this._base.set('height', this._fouLen * Math.sqrt(3) * 0.5)
        this._loc = this._base.getXY()

        let _points = this.calculateCorners()
        this._footings.map((circle, i) => circle.setXY(_points[i]))
        this.triggerLayout()
    }

    private addFOUObjects() {
        this.add(this._base, ...this._footings)
    }

    private createBase() {
        const tri: Triangle = new Triangle({
            left: this._loc.x,
            top: this._loc.y,
            fill: 'yellow',
            width: this._fouLen,
            height: this._fouLen * Math.sqrt(3) * 0.5,
            objectCaching: false,
            stroke: '#ccc',
            strokeWidth: 2,

        });
        return tri
    }

    private createFootings() {
        const _points = this.calculateCorners()
        console.log(_points)
        const _footings = _points.map(point => createCircle(point, this._footingRadius));
        return _footings

        function createCircle(point: Point, radius: number) {
            const circle: Circle = new Circle({
                left: point.x,
                top: point.y,
                radius: radius,
                fill: 'yellow',
                objectCaching: false,
                stroke: '#ccc',
                strokeWidth: 2,
            });
            console.log(circle.get('left'))
            return circle;
        }
    }

    private calculateCorners() {
        let w = this._fouLen
        let h = this._fouLen * Math.sqrt(3) * 0.5
        let f = this.flipY? -1 : 1
        let r = this._footingRadius

        let c1 = new Point(this._loc.x - r, this._loc.y + (f*(h - r)))
        let c2 = new Point(this._loc.x + (w/2) - r, this._loc.y + (f*(-r)))
        let c3 = new Point(this._loc.x + w - r, this._loc.y + (f*(h - r)))

        return [c1, c2, c3]
    }

    private addControls() {
        this.controls.deleteControl = new Control({
            x: 0.5,
            y: -0.5,
            offsetY: -16,
            offsetX: 16,
            cursorStyle: 'pointer',
            mouseUpHandler: deleteObject,
            render: renderIcon(deleteImg),
        });

        this.controls.cloneControl = new Control({
            x: -0.5,
            y: -0.5,
            offsetY: -16,
            offsetX: -16,
            cursorStyle: 'pointer',
            mouseUpHandler: cloneFOU,
            render: renderIcon(cloneImg),

        });

        this.controls.flipControl = new Control({
            x: 0.5,
            y: 0.5,
            offsetY: 0,
            offsetX: 16,
            cursorStyle: 'pointer',
            mouseUpHandler: flipObject,
            render: renderIcon(flipImg),
        });

        this.lockScalingX = true
        this.lockScalingY = true
    }
}

export async function cloneFOU(_eventData: Event, transform: Transform) {
    const canvas = transform.target.canvas;
    const _fou = transform.target as FOU
    //let fou = await cloneObject(_eventData, transform)
    //TODO: implement custom copy finction
    let fou = _fou.getClone()
    canvas!.add(fou)
    canvas!.setActiveObject(fou)
    fous?.push(fou)
}


function flipObject(_eventData: Event, transform: Transform) {
    const canvas = transform.target.canvas;
    //transform.target.scaleY = -1 * transform.target.scaleY;
    transform.target.toggle('flipY')
    canvas!.requestRenderAll();
}