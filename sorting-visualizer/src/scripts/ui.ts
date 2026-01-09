// src/scripts/ui.ts

import { createControls } from '../components/controls';
import { createStats } from '../components/stats';

class UI {
    constructor() {
        this.controls = createControls(this.updateSettings.bind(this));
        this.stats = createStats();
        this.swapCount = 0;
        this.comparisonCount = 0;
        this.speed = 100; // Default speed
        this.arraySize = 10; // Default array size
    }

    updateSettings(speed, arraySize) {
        this.speed = speed;
        this.arraySize = arraySize;
        this.resetStats();
    }

    resetStats() {
        this.swapCount = 0;
        this.comparisonCount = 0;
        this.stats.update(this.swapCount, this.comparisonCount);
    }

    incrementSwap() {
        this.swapCount++;
        this.stats.update(this.swapCount, this.comparisonCount);
    }

    incrementComparison() {
        this.comparisonCount++;
        this.stats.update(this.swapCount, this.comparisonCount);
    }

    getSpeed() {
        return this.speed;
    }

    getArraySize() {
        return this.arraySize;
    }
}

const ui = new UI();
export default ui;