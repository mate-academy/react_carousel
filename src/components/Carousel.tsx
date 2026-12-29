import React from 'react';
import './Carousel.scss';
type CarouselT = {
  images: string[];
  step?: number;
  itemWidth?: number;
  animationDuration?: number;
  frameSize?: number;
  infinite?: boolean;
};

export const Carousel: React.FC<CarouselT> = ({
  images,
  animationDuration = 1000,
  itemWidth = 130,
  frameSize = 3,
  step = 3,
  infinite = false,
}) => {
  const [startIndex, setstartIndex] = React.useState(0);
  const transformPos = startIndex * (itemWidth + 10) * -1;
  const isNextDisabled = infinite
    ? false
    : startIndex >= images.length - frameSize;
  const isPrevDisabled = infinite ? false : startIndex <= 0;

  return (
    <div
      className="Carousel"
      style={{
        width: `${frameSize * itemWidth + (frameSize - 1) * 10}px`,
      }}
    >
      <ul
        className="Carousel__list"
        style={{
          transition: `transform ${animationDuration}ms ease`,
          transform: `translateX(${transformPos}px)`,
        }}
      >
        {images.map((image, i) => {
          return (
            <li key={i}>
              <img src={image} alt={String(i)} width={itemWidth} />
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        data-cy="prev"
        disabled={isPrevDisabled}
        onClick={() => {
          setstartIndex(prev => {
            if (infinite && prev <= 0) {
              return images.length - frameSize;
            }

            return Math.max(0, prev - step);
          });
        }}
      >
        Prev
      </button>
      <button
        type="button"
        data-cy="next"
        disabled={isNextDisabled}
        onClick={() => {
          setstartIndex(prev => {
            if (infinite && prev >= images.length - frameSize) {
              return 0;
            }

            return Math.min(prev + step, images.length - frameSize);
          });
        }}
      >
        Next
      </button>
    </div>
  );
};

export default Carousel;
