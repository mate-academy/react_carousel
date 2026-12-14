import React, { useState } from 'react';
import './App.scss';
import Carousel from './components/Carousel';

const images = [
  './img/1.png',
  './img/2.png',
  './img/3.png',
  './img/4.png',
  './img/5.png',
  './img/6.png',
  './img/7.png',
  './img/8.png',
  './img/9.png',
  './img/10.png',
];

export const App: React.FC = () => {
  const [itemWidth, setItemWidth] = useState(130);
  const [frameSize, setFrameSize] = useState(3);
  const [step, setStep] = useState(3);
  const [animationDuration, setAnimationDuration] = useState(1000);
  const [infinite, setInfinite] = useState(false);

  return (
    <div className="App">
      <h1 data-cy="title">Carousel with {images.length} images</h1>

      <Carousel
        images={images}
        step={step}
        frameSize={frameSize}
        itemWidth={itemWidth}
        animationDuration={animationDuration}
        infinite={infinite}
      />

      <div className="App__controls">
        <label htmlFor="itemId" className="App__field">
          <span>Item width:</span>
          <input
            id="itemId"
            type="number"
            value={itemWidth}
            min={50}
            max={500}
            step={10}
            onChange={event => setItemWidth(Number(event.target.value))}
          />
        </label>

        <label htmlFor="frameId" className="App__field">
          <span>Frame size:</span>
          <input
            id="frameId"
            type="number"
            value={frameSize}
            min={1}
            max={images.length}
            onChange={event => setFrameSize(Number(event.target.value))}
          />
        </label>

        <label htmlFor="stepId" className="App__field">
          <span>Step:</span>
          <input
            id="stepId"
            type="number"
            value={step}
            min={1}
            max={images.length}
            onChange={event => setStep(Number(event.target.value))}
          />
        </label>

        <label htmlFor="animationId" className="App__field">
          <span>Animation duration:</span>
          <input
            id="animationId"
            type="number"
            value={animationDuration}
            min={0}
            max={5000}
            step={100}
            onChange={event => setAnimationDuration(Number(event.target.value))}
          />
        </label>

        <label htmlFor="infiniteId" className="App__field">
          <span>Infinite:</span>
          <input
            id="infiniteId"
            type="checkbox"
            checked={infinite}
            onChange={event => setInfinite(event.target.checked)}
          />
        </label>
      </div>
    </div>
  );
};

export default App;
