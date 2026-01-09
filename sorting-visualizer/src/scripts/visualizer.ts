import { bubbleSort, Step } from './algorithms/bubbleSort';
import { selectionSort } from './algorithms/selectionSort';
import { Stats } from '../components/stats';

function delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export class Visualizer {
    private canvas: HTMLCanvasElement;
    private ctx: CanvasRenderingContext2D;
    private array: number[] = [];
    private stats: Stats;
    private speed = 100;

    constructor(canvasId = 'canvas', stats?: Stats) {
        const c = document.getElementById(canvasId) as HTMLCanvasElement;
        if (!c) throw new Error(`Canvas element '${canvasId}' not found`);
        this.canvas = c;
        const ctx = this.canvas.getContext('2d');
        if (!ctx) throw new Error('2D context not available');
        this.ctx = ctx;
        this.stats = stats ?? new Stats();
        window.addEventListener('resize', () => this.draw());
    }

    public setSpeed(ms: number) {
        this.speed = ms;
    }

    public generateRandomArray(size: number, maxValue = 100) {
        this.array = Array.from({ length: size }, () => Math.floor(Math.random() * maxValue) + 1);
        this.stats.reset();
        this.draw();
        return this.array.slice();
    }

    private draw(highlight: { indices: number[]; type: 'compare' | 'swap' } = null) {
        const ctx = this.ctx;
        const width = this.canvas.width = this.canvas.clientWidth;
        const height = this.canvas.height = this.canvas.clientHeight;
        const arr = this.array;
        ctx.clearRect(0, 0, width, height);
        if (arr.length === 0) return;
        const barWidth = width / arr.length;
        const maxVal = Math.max(...arr);
        for (let i = 0; i < arr.length; i++) {
            const value = arr[i];
            const h = (value / maxVal) * (height * 0.9);
            if (highlight && highlight.indices.includes(i)) {
                ctx.fillStyle = highlight.type === 'compare' ? '#f39c12' : '#e74c3c';
            } else {
                ctx.fillStyle = '#3498db';
            }
            ctx.fillRect(i * barWidth, height - h, Math.max(1, barWidth - 1), h);
        }
    }

    private async onStep(step: Step) {
        if (step.type === 'compare') {
            this.stats.incrementComparisons(step.comparisons ?? 1);
            this.draw({ indices: [step.indices[0], step.indices[1]], type: 'compare' });
            await delay(this.speed);
        } else if (step.type === 'swap') {
            if (step.array) this.array = step.array.slice();
            this.stats.incrementSwaps(step.swaps ?? 1);
            this.draw({ indices: [step.indices[0], step.indices[1]], type: 'swap' });
            await delay(this.speed);
        } else if (step.type === 'done') {
            if (step.array) this.array = step.array.slice();
            this.draw();
        }
    }

    public async visualize(algorithm: 'bubble' | 'selection') {
        if (algorithm === 'bubble') {
            await bubbleSort(this.array, this.onStep.bind(this));
        } else if (algorithm === 'selection') {
            await selectionSort(this.array, this.onStep.bind(this));
        }
    }

    public visualizeArray(arr: number[]) {
        this.array = arr.slice();
        this.draw();
    }
}