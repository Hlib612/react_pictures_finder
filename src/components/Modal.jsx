import { useEffect } from "react";

export default function Modal({ largeImage, onClose }) {
  useEffect(() => {
    const handleEsc = e => {
      if (e.code === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const handleOverlayClick = e => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="overlay" onClick={handleOverlayClick}>
      <div className="modal">
        <img src={largeImage} alt="" />
      </div>
    </div>
  );
}
