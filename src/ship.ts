import { Rect } from "fabric";

export function getShip(width: number, height: number) {
    return drawShip(width, height)
}

function drawShip(width: number, height: number) {
    // Example: Add a rectangle to the canvas
    const rect = new Rect({
        left: 100,
        top: 100,
        width: width,
        height: height,
        fill: 'transparent',
        stroke: 'black',
        strokeWidth: 1,
        selectable: false,
        hoverCursor: 'cursor'
    });



    return rect
}