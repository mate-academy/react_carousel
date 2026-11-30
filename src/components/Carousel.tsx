import React from "react";
import "./Carousel.scss";

interface Props {
  images: string[];
  frameSize?: number;
  step?: number;
  itemWidth?: number;
  animationDuration?: number;
  infinite?: boolean;
}

const Carousel: React.FC<Props> = ({
  images,
  frameSize = 3,
  step = 3,
  itemWidth = 130,
  animationDuration = 1000,
  infinite = false,
}) => {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const maxIndex = images.length - frameSize;
  const handleNext = () => {
    if (currentIndex + step <= maxIndex) {
      setCurrentIndex(currentIndex + step);
    } else if (infinite) {
      setCurrentIndex(0);
    }
  };
  const handlePrev = () => {
    if (currentIndex >= step) {
      setCurrentIndex(currentIndex - step);
    } else if (infinite) {
      setCurrentIndex(maxIndex);
    }
  };
  return (
    <div
      className="Carousel"
      style={
        {
          "--animation-duration": `${animationDuration}ms`,
        } as React.CSSProperties
      }
    >
      <div
        className="Carousel__container"
        style={{ width: `${frameSize * itemWidth}px` }}
      >
        <ul
          className="Carousel__list"
          style={{ transform: `translateX(-${currentIndex * itemWidth}px)` }}
        >
          {images.map((image, index) => {
            return (
              <li key={index} style={{ flex: `0 0 ${itemWidth}px` }}>
                <img src={image} alt="carousel" width={itemWidth} />
              </li>
            );
          })}
        </ul>
      </div>

      <button type="button" onClick={handlePrev}>
        Prev
      </button>
      <button type="button" data-cy="next" onClick={handleNext}>
        Next
      </button>
    </div>
  );
};

export default Carousel;
