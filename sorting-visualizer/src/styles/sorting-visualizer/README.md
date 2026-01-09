# Sorting Visualizer

This project is a sorting visualizer that demonstrates the workings of bubble sort and selection sort algorithms through an interactive user interface. The visualizer provides a graphical representation of the sorting process using bar charts, allowing users to see how the algorithms operate step-by-step.

## Features

- **Sorting Algorithms**: Implements bubble sort and selection sort with detailed statistics.
- **Visual Representation**: Displays the sorting process using animated bar charts.
- **User Controls**: Allows users to adjust the speed of the sorting and the size of the array.
- **Statistics Display**: Shows the number of swaps and comparisons made during the sorting process.

## Project Structure

```
sorting-visualizer
├── src
│   ├── index.html          # Main HTML file for the application
│   ├── paixu.html         # HTML file for sorting visualization
│   ├── styles
│   │   └── main.css       # Main stylesheet for the application
│   ├── scripts
│   │   ├── main.ts        # Entry point for the application
│   │   ├── algorithms
│   │   │   ├── bubbleSort.ts      # Implementation of bubble sort
│   │   │   └── selectionSort.ts    # Implementation of selection sort
│   │   ├── visualizer.ts   # Handles the visualization of sorting
│   │   ├── ui.ts           # Manages user interface logic
│   │   └── components
│   │       ├── controls.ts  # Control panel components
│   │       └── stats.ts     # Statistics display components
│   └── types
│       └── index.ts        # Type definitions and interfaces
├── package.json            # npm configuration file
├── tsconfig.json           # TypeScript configuration file
├── vite.config.ts          # Vite configuration file
└── README.md               # Project documentation
```

## Getting Started

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd sorting-visualizer
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Run the application**:
   ```
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:3000` to view the sorting visualizer.

## Usage

- Select the sorting algorithm you want to visualize (Bubble Sort or Selection Sort).
- Adjust the array size and speed using the provided controls.
- Click the "Start" button to begin the sorting process and watch the animation.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License. See the LICENSE file for details.