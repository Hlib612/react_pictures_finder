export default function ImageGalleryItem({ small, large, onClick }) {
  return (
    <li className="gallery-item" onClick={onClick}>
      <img src={small} alt="" />
    </li>
  );
}
