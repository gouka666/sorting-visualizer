// selectionSort.ts
export function selectionSort(array: number[], update: (array: number[], swaps: number, comparisons: number) => void): void {
    let swaps = 0;
    let comparisons = 0;

    for (let i = 0; i < array.length - 1; i++) {
        let minIndex = i;
        for (let j = i + 1; j < array.length; j++) {
            comparisons++;
            if (array[j] < array[minIndex]) {
                minIndex = j;
            }
        }
        if (minIndex !== i) {
            [array[i], array[minIndex]] = [array[minIndex], array[i]];
            swaps++;
            update(array, swaps, comparisons);
        }
    }
}