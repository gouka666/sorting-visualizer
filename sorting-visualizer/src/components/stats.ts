export class Stats {
    private swapCount: number;
    private comparisonCount: number;
    private swapDisplay: HTMLElement;
    private comparisonDisplay: HTMLElement;

    constructor(containerId?: string) {
        this.swapCount = 0;
        this.comparisonCount = 0;
        // ensure displays exist
        if (containerId) {
            const container = document.getElementById(containerId);
            if (container) {
                this.swapDisplay = document.createElement('div');
                this.swapDisplay.id = 'swap-count';
                this.comparisonDisplay = document.createElement('div');
                this.comparisonDisplay.id = 'comparison-count';
                container.appendChild(this.swapDisplay);
                container.appendChild(this.comparisonDisplay);
            }
        }
        // fallback to page elements
        this.swapDisplay = this.swapDisplay || document.getElementById('swap-count') || this.makeDisplay('swap-count');
        this.comparisonDisplay = this.comparisonDisplay || document.getElementById('comparison-count') || this.makeDisplay('comparison-count');
        this.updateDisplay();
    }

    private makeDisplay(id: string) {
        const el = document.createElement('div');
        el.id = id;
        document.body.appendChild(el);
        return el;
    }

    public incrementSwaps(by = 1): void {
        this.swapCount += by;
        this.updateDisplay();
    }

    public incrementComparisons(by = 1): void {
        this.comparisonCount += by;
        this.updateDisplay();
    }

    private updateDisplay(): void {
        if (this.swapDisplay) this.swapDisplay.textContent = `Swaps: ${this.swapCount}`;
        if (this.comparisonDisplay) this.comparisonDisplay.textContent = `Comparisons: ${this.comparisonCount}`;
    }

    public reset(): void {
        this.swapCount = 0;
        this.comparisonCount = 0;
        this.updateDisplay();
    }
}