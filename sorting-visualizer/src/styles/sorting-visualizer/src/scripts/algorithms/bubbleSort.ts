// bubbleSort.ts
export function bubbleSort(array: number[], update: (array: number[], swaps: number, comparisons: number) => void): void {
    let n = array.length;
    let swaps = 0;
    let comparisons = 0;

    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            comparisons++;
            if (array[j] > array[j + 1]) {
                // Swap
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                swaps++;
                update(array, swaps, comparisons);
            }
        }
    }
}