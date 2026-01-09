// src/scripts/ui.ts

import { updateStats } from './components/stats';
import { createControls } from './components/controls';

const ui = (() => {
    let speed = 100; // Default speed
    let arraySize = 10; // Default array size
    let swapCount = 0;
    let comparisonCount = 0;

    const init = () => {
        createControls(setSpeed, setArraySize);
        updateStats(swapCount, comparisonCount);
    };

    const setSpeed = (newSpeed) => {
        speed = newSpeed;
    };

    const setArraySize = (newSize) => {
        arraySize = newSize;
    };

    const incrementSwapCount = () => {
        swapCount++;
        updateStats(swapCount, comparisonCount);
    };

    const incrementComparisonCount = () => {
        comparisonCount++;
        updateStats(swapCount, comparisonCount);
    };

    return {
        init,
        setSpeed,
        setArraySize,
        incrementSwapCount,
        incrementComparisonCount,
    };
})();

export default ui;