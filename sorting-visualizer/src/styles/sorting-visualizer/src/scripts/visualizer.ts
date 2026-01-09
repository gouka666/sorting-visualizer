// visualizer.ts
import { bubbleSort } from './algorithms/bubbleSort';
import { selectionSort } from './algorithms/selectionSort';
import { updateStats } from './components/stats';
import { createBarChart } from './components/barChart';

const arrayContainer = document.getElementById('array-container') as HTMLElement;
const speedInput = document.getElementById('speed-input') as HTMLInputElement;
const sizeInput = document.getElementById('size-input') as HTMLInputElement;
const sortButton = document.getElementById('sort-button') as HTMLButtonElement;

let array: number[] = [];
let speed: number = 100;

function generateRandomArray(size: number) {
    array = Array.from({ length: size }, () => Math.floor(Math.random() * 100));
    renderArray();
}

function renderArray() {
    arrayContainer.innerHTML = '';
    array.forEach(value => {
        const bar = document.createElement('div');
        bar.style.height = `${value * 3}px`;
        bar.className = 'bar';
        arrayContainer.appendChild(bar);
    });
}

async function visualizeSorting(algorithm: 'bubble' | 'selection') {
    updateStats(0, 0);
    const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
    
    if (algorithm === 'bubble') {
        await bubbleSort(array, delay, updateStats);
    } else if (algorithm === 'selection') {
        await selectionSort(array, delay, updateStats);
    }
    
    renderArray();
}

sortButton.addEventListener('click', () => {
    const size = parseInt(sizeInput.value);
    speed = parseInt(speedInput.value);
    generateRandomArray(size);
    visualizeSorting('bubble'); // Change to 'selection' for selection sort
});

speedInput.addEventListener('input', (event) => {
    speed = parseInt((event.target as HTMLInputElement).value);
});

sizeInput.addEventListener('input', (event) => {
    const size = parseInt((event.target as HTMLInputElement).value);
    generateRandomArray(size);
});

// Initial setup
generateRandomArray(10); // Default size
