//NOT USED

canvas.on({
    'object:moving': onChange,
    'object:scaling': onChange,
    'object:rotating': onChange,
    'object:skewing': onChange,
});

const hit = new Circle({
    radius: 5,
    originX: 'center',
    originY: 'center',
    opacity: 0.5,
});

function onChange({ target }) {
    target.setCoords();
    const ctx = canvas.getTopContext();
    canvas.clearContext(ctx);
    canvas.forEachObject((obj) => {
        if (obj === target) {
            obj.set('opacity', 1);
            return;
        }
        const intersection = Intersection.intersectPolygonPolygon(
            target.getCoords(true),
            obj.getCoords(true)
        );

        hit.set({ fill: obj.fill });
        if (
            intersection.status === 'Intersection' ||
            intersection.status === 'Coincident' ||
            obj.isContainedWithinObject(target, true) ||
            target.isContainedWithinObject(obj, true)
        ) {
            obj.set('opacity', 0.5);
            ctx.save();
            ctx.transform(...canvas.viewportTransform);
            hit.transform(ctx);
            intersection.points.forEach(({ x, y }) => {
                ctx.save();
                ctx.translate(x, y);
                hit._render(ctx);
                ctx.restore();
            });
            ctx.restore();
        } else {
            obj.set('opacity', 1);
        }
    });
}