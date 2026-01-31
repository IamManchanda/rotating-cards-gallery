import { images, baseUrlsMap } from "./constants";
import "./RotatingCards.scss";

const cardWidth = 280;

export default function RotatingCards() {
  return (
    <div className="wrapper">
      <div
        className="container"
        style={{ "--n": `${images.length}`, "--card-width": `${cardWidth}px` }}
      >
        {images.map((item, i) => {
          const src = `${baseUrlsMap[item.type]}${item.id}?w=${cardWidth}`;
          const alt = `Rotating card ${i + 1}`;
          const key = `${item.type}-${item.id}`;

          return (
            <img
              key={key}
              className="card"
              src={src}
              alt={alt}
              style={{ "--i": `${i}` }}
            />
          );
        })}
      </div>
    </div>
  );
}
