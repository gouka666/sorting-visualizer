export type Step = {
    type: 'compare' | 'swap' | 'done',
    indices: [number, number],
    array?: number[],
    swaps?: number,
    comparisons?: number
};

// Async bubble sort that calls `onStep` for each compare/swap and awaits it.
export async function bubbleSort(arr: number[], onStep: (step: Step) => Promise<void>) {
    let swaps = 0;
    let comparisons = 0;
    const n = arr.length;

    for (let pass = 0; pass < n - 1; pass++) {
        let swapped = false;
        for (let i = 0; i < n - 1 - pass; i++) {
            comparisons++;
            await onStep({ type: 'compare', indices: [i, i + 1], comparisons });
            if (arr[i] > arr[i + 1]) {
                [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
                swaps++;
                swapped = true;
                await onStep({ type: 'swap', indices: [i, i + 1], array: arr.slice(), swaps, comparisons });
            }
        }
        if (!swapped) break;
    }
    await onStep({ type: 'done', indices: [0, 0], array: arr.slice(), swaps, comparisons });
    return { swaps, comparisons };
}