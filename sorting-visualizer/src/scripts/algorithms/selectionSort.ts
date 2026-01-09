import { Step } from './bubbleSort';

export async function selectionSort(array: number[], onStep: (step: Step) => Promise<void>) {
    let swaps = 0;
    let comparisons = 0;
    const n = array.length;

    for (let i = 0; i < n - 1; i++) {
        let minIndex = i;
        for (let j = i + 1; j < n; j++) {
            comparisons++;
            await onStep({ type: 'compare', indices: [minIndex, j], comparisons });
            if (array[j] < array[minIndex]) {
                minIndex = j;
            }
        }
        if (minIndex !== i) {
            [array[i], array[minIndex]] = [array[minIndex], array[i]];
            swaps++;
            await onStep({ type: 'swap', indices: [i, minIndex], array: array.slice(), swaps, comparisons });
        }
    }
    await onStep({ type: 'done', indices: [0, 0], array: array.slice(), swaps, comparisons });
    return { swaps, comparisons };
}