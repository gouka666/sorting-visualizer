// src/scripts/main.ts

import { bubbleSort } from './algorithms/bubbleSort';
import { selectionSort } from './algorithms/selectionSort';
import { Visualizer } from './visualizer';
import { UI } from './ui';

const visualizer = new Visualizer();
const ui = new UI(visualizer);

function init() {
    ui.setupEventListeners();
    visualizer.render();
}

init();