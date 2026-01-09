# Sorting Visualizer

## Overview
The Sorting Visualizer is an interactive web application that demonstrates the sorting algorithms Bubble Sort and Selection Sort. Users can visualize the sorting process through a dynamic bar chart, which illustrates the swaps and comparisons made during the sorting.

## Features
- **Interactive Visualization**: Watch the sorting algorithms in action with real-time updates.
- **Control Panel**: Adjust the speed of the sorting and the size of the array.
- **Statistics Display**: View the number of swaps and comparisons made during the sorting process.

## File Structure
```
sorting-visualizer
├── src
│   ├── paixu.html
│   ├── index.html
│   ├── styles
│   │   └── main.css
│   ├── scripts
│   │   ├── main.ts
│   │   ├── algorithms
│   │   │   ├── bubbleSort.ts
│   │   │   └── selectionSort.ts
│   │   ├── visualizer.ts
│   │   └── ui.ts
│   └── components
│       ├── controls.ts
│       └── stats.ts
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites
- Node.js and npm installed on your machine.

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd sorting-visualizer
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application
To start the development server, run:
```
npm run dev
```
Open your browser and navigate to `http://localhost:3000` to view the application.

## Usage
- Use the control panel to set the size of the array and the speed of the sorting.
- Click the "Start" button to begin the sorting process.
- Observe the bar chart as it updates in real-time, showing the sorting progress.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.