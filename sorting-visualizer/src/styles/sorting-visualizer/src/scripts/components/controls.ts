// controls.ts
import { useState } from 'react';

const Controls = ({ onSpeedChange, onSizeChange }) => {
    const [speed, setSpeed] = useState(100);
    const [size, setSize] = useState(10);

    const handleSpeedChange = (event) => {
        const newSpeed = event.target.value;
        setSpeed(newSpeed);
        onSpeedChange(newSpeed);
    };

    const handleSizeChange = (event) => {
        const newSize = event.target.value;
        setSize(newSize);
        onSizeChange(newSize);
    };

    return (
        <div className="controls">
            <label>
                Speed:
                <input
                    type="range"
                    min="10"
                    max="1000"
                    value={speed}
                    onChange={handleSpeedChange}
                />
            </label>
            <label>
                Array Size:
                <input
                    type="number"
                    min="5"
                    max="100"
                    value={size}
                    onChange={handleSizeChange}
                />
            </label>
        </div>
    );
};

export default Controls;