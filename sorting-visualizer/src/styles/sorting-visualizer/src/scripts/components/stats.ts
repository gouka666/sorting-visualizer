// stats.ts
import { createElement } from '../ui';

export class Stats {
    private swapCount: number;
    private comparisonCount: number;
    private swapCountElement: HTMLElement;
    private comparisonCountElement: HTMLElement;

    constructor() {
        this.swapCount = 0;
        this.comparisonCount = 0;
        this.swapCountElement = createElement('div', 'swap-count', `Swaps: ${this.swapCount}`);
        this.comparisonCountElement = createElement('div', 'comparison-count', `Comparisons: ${this.comparisonCount}`);
        this.render();
    }

    private render() {
        const statsContainer = document.getElementById('stats-container');
        if (statsContainer) {
            statsContainer.appendChild(this.swapCountElement);
            statsContainer.appendChild(this.comparisonCountElement);
        }
    }

    public incrementSwap() {
        this.swapCount++;
        this.updateSwapCount();
    }

    public incrementComparison() {
        this.comparisonCount++;
        this.updateComparisonCount();
    }

    private updateSwapCount() {
        this.swapCountElement.textContent = `Swaps: ${this.swapCount}`;
    }

    private updateComparisonCount() {
        this.comparisonCountElement.textContent = `Comparisons: ${this.comparisonCount}`;
    }

    public reset() {
        this.swapCount = 0;
        this.comparisonCount = 0;
        this.updateSwapCount();
        this.updateComparisonCount();
    }
}