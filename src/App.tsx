import React, { useState } from 'react';
import './App.scss';
import Carousel from './components/Carousel';

interface State {
  images: string[];
  animationDuration: number;
  itemWidth: number;
  frameSize: number;
  step: number;
  infinite: boolean;
}

class App extends React.Component<{}, State> {
  state = {
    images: [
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
    ],
    animationDuration: 1000,
    itemWidth: 130,
    frameSize: 3,
    step: 3,
    infinite: false,
  };

  render() {
    const { images, animationDuration, itemWidth, frameSize, step, infinite } =
      this.state;

    return (
      <div className="App">
        {/* eslint-disable-next-line */}
        <h1 data-cy="title">Carousel with {images.length} images</h1>

        <Carousel
          images={images}
          animationDuration={animationDuration}
          itemWidth={itemWidth}
          frameSize={frameSize}
          step={step}
          infinite={infinite}
        />
        <div className="Controls">
          <div>
            <label htmlFor="itemId">Item width</label>
            <input
              id="itemId"
              type="number"
              value={itemWidth}
              onChange={event =>
                this.setState({ itemWidth: Number(event.target.value) })
              }
            />
          </div>
          <div>
            <label htmlFor="frameId">FrameSize</label>
            <input
              id="frameId"
              type="number"
              value={frameSize}
              onChange={event =>
                this.setState({ frameSize: Number(event.target.value) })
              }
            />
          </div>
          <div>
            <label htmlFor="stepId">Step</label>
            <input
              id="stepId"
              type="number"
              value={step}
              onChange={event =>
                this.setState({ step: Number(event.target.value) })
              }
            />
          </div>
          <div>
            <label htmlFor="animationDurationId">animationDuration</label>
            <input
              id="animationDurationId"
              type="number"
              value={animationDuration}
              onChange={event =>
                this.setState({ animationDuration: Number(event.target.value) })
              }
            />
          </div>
          <div>
            <label htmlFor="infiniteId">infinite</label>
            <input
              id="infiniteId"
              type="checkbox"
              checked={infinite}
              onChange={event =>
                this.setState({ infinite: event.target.checked })
              }
            />
          </div>
        </div>
      </div>
    );
  }
}

export default App;
