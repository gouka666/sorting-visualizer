type OnStart = (algorithm: 'bubble' | 'selection') => void;

export class Controls {
    public container: HTMLElement;
    private algorithmSelect: HTMLSelectElement;
    private speedRange: HTMLInputElement;
    private sizeRange: HTMLInputElement;
    private startButton: HTMLButtonElement;
    private shuffleButton: HTMLButtonElement;

    constructor() {
        this.container = document.createElement('div');
        this.container.className = 'controls';

        this.algorithmSelect = document.createElement('select');
        const bOpt = document.createElement('option'); bOpt.value = 'bubble'; bOpt.text = 'Bubble Sort';
        const sOpt = document.createElement('option'); sOpt.value = 'selection'; sOpt.text = 'Selection Sort';
        this.algorithmSelect.add(bOpt); this.algorithmSelect.add(sOpt);

        this.speedRange = document.createElement('input');
        this.speedRange.type = 'range';
        this.speedRange.min = '5';
        this.speedRange.max = '500';
        this.speedRange.value = '100';

        this.sizeRange = document.createElement('input');
        this.sizeRange.type = 'range';
        this.sizeRange.min = '5';
        this.sizeRange.max = '200';
        this.sizeRange.value = '50';

        this.startButton = document.createElement('button');
        this.startButton.textContent = 'Start';

        this.shuffleButton = document.createElement('button');
        this.shuffleButton.textContent = 'Shuffle';

        const algoLabel = document.createElement('label'); algoLabel.textContent = 'Algorithm: ';
        const speedLabel = document.createElement('label'); speedLabel.textContent = 'Speed: ';
        const sizeLabel = document.createElement('label'); sizeLabel.textContent = 'Array Size: ';

        const controlsFragment = document.createElement('div');
        controlsFragment.appendChild(algoLabel);
        controlsFragment.appendChild(this.algorithmSelect);
        controlsFragment.appendChild(sizeLabel);
        controlsFragment.appendChild(this.sizeRange);
        controlsFragment.appendChild(speedLabel);
        controlsFragment.appendChild(this.speedRange);
        controlsFragment.appendChild(this.startButton);
        controlsFragment.appendChild(this.shuffleButton);

        this.container.appendChild(controlsFragment);
        document.body.appendChild(this.container);
    }

    public onStart(cb: OnStart) {
        this.startButton.addEventListener('click', () => {
            cb(this.algorithmSelect.value as 'bubble' | 'selection');
        });
    }

    public onShuffle(cb: (size: number) => void) {
        this.shuffleButton.addEventListener('click', () => cb(this.getArraySize()));
    }

    public onSpeedChange(cb: (ms: number) => void) {
        this.speedRange.addEventListener('input', () => cb(Number(this.getSpeed())));
    }

    public onSizeChange(cb: (size: number) => void) {
        this.sizeRange.addEventListener('input', () => cb(this.getArraySize()));
    }

    public getSpeed() {
        return Number(this.speedRange.value);
    }

    public getArraySize() {
        return Number(this.sizeRange.value);
    }
}

export default Controls;