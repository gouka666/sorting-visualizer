// This file defines the types and interfaces used in the sorting visualizer application.

export interface SortResult {
    sortedArray: number[];
    swapCount: number;
    comparisonCount: number;
}

export interface SortAlgorithm {
    (array: number[], update: (array: number[], swapIndex1?: number, swapIndex2?: number) => void): SortResult;
}

export interface VisualizationConfig {
    speed: number;
    arraySize: number;
}

export interface UIComponents {
    controls: HTMLElement;
    stats: HTMLElement;
}