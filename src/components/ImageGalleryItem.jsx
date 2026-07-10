import { memo } from "react";

function ImageGalleryItem({ small, large, onClick }) {
  return (
    <li className="gallery-item" onClick={onClick}>
      <img src={small} alt="" />
    </li>
  );
}

export default memo(ImageGalleryItem);
