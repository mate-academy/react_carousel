import React, { useState } from 'react';
import './Carousel.scss';

type Props = {
  images: string[];
  step?: number;
  frameSize?: number;
  itemWidth?: number;
  animationDuration?: number;
  infinite?: boolean;
};

export const Carousel: React.FC<Props> = ({
  images,
  step = 3,
  frameSize = 3,
  itemWidth = 130,
  animationDuration = 1000,
  infinite = false,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const maxIndex = Math.max(0, images.length - frameSize);
  const safeIndex = Math.min(currentIndex, maxIndex);

  const isPrevDisabled = !infinite && safeIndex === 0;
  const isNextDisabled = !infinite && safeIndex >= maxIndex;

  const handlePrev = () => {
    if (safeIndex === 0) {
      if (infinite) {
        setCurrentIndex(maxIndex);
      }

      return;
    }

    setCurrentIndex(Math.max(safeIndex - step, 0));
  };

  const handleNext = () => {
    if (safeIndex >= maxIndex) {
      if (infinite) {
        setCurrentIndex(0);
      }

      return;
    }

    setCurrentIndex(Math.min(safeIndex + step, maxIndex));
  };

  return (
    <div className="Carousel" style={{ width: `${frameSize * itemWidth}px` }}>
      <ul
        className="Carousel__list"
        style={{
          transform: `translateX(-${safeIndex * itemWidth}px)`,
          transition: `transform ${animationDuration}ms ease`,
        }}
      >
        {images.map((image, index) => (
          <li
            key={image}
            className="Carousel__item"
            style={{ width: `${itemWidth}px` }}
          >
            <img
              src={image}
              alt={`${index + 1}`}
              width={itemWidth}
              className="Carousel__image"
            />
          </li>
        ))}
      </ul>

      <div className="Carousel__controls">
        <button type="button" disabled={isPrevDisabled} onClick={handlePrev}>
          Prev
        </button>

        <button
          type="button"
          data-cy="next"
          disabled={isNextDisabled}
          onClick={handleNext}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Carousel;
