import Controls from '../components/controls';
import { Stats } from '../components/stats';
import { Visualizer } from './visualizer';

document.addEventListener('DOMContentLoaded', () => {
    // ensure a canvas exists
    let canvas = document.getElementById('canvas') as HTMLCanvasElement;
    if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.id = 'canvas';
        canvas.style.width = '100%';
        canvas.style.height = '400px';
        document.body.appendChild(canvas);
    }

    const controls = new Controls();
    const stats = new Stats();
    const visualizer = new Visualizer('canvas', stats);

    // initial array
    visualizer.generateRandomArray(controls.getArraySize());

    controls.onShuffle((size) => {
        visualizer.generateRandomArray(size);
    });

    controls.onSizeChange((size) => {
        visualizer.generateRandomArray(size);
    });

    controls.onSpeedChange((ms) => {
        visualizer.setSpeed(ms);
    });

    controls.onStart(async (algo) => {
        // lock controls UI while running
        controls.container.querySelectorAll('button, input, select').forEach((el: any) => el.disabled = true);
        await visualizer.visualize(algo);
        controls.container.querySelectorAll('button, input, select').forEach((el: any) => el.disabled = false);
    });
});