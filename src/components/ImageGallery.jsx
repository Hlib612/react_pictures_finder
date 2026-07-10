import ImageGalleryItem from "./ImageGalleryItem";
import { memo } from "react";

function ImageGallery({ images, onImageClick }) {
  return (
    <ul className="gallery">
      {images.map(({ id, webformatURL, largeImageURL }) => (
        <ImageGalleryItem
          key={id}
          small={webformatURL}
          large={largeImageURL}
          onClick={() => onImageClick(largeImageURL)}
        />
      ))}
    </ul>
  );
}

export default memo(ImageGallery);

