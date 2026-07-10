import { useState, useEffect, useCallback, useMemo } from "react";
import Searchbar from "./components/Searchbar";
import ImageGallery from "./components/ImageGallery";
import Button from "./components/Button";
import Loader from "./components/Loader";
import Modal from "./components/Modal";

const API_KEY = "53713089-e92b0a45b341877e182c56214";

export default function App() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [largeImage, setLargeImage] = useState(null);

  useEffect(() => {
    if (!query) return;

    const fetchImages = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `https://pixabay.com/api/?q=${query}&page=${page}&key=${API_KEY}&image_type=photo&orientation=horizontal&per_page=12`
        );
        const data = await response.json();
        setImages(prev => [...prev, ...data.hits]);
      } catch (error) {
        console.error("Error fetching images:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [query, page]);

  // ✅ мемоїзовані колбеки
  const handleSearch = useCallback(newQuery => {
    setQuery(newQuery);
    setImages([]);
    setPage(1);
  }, []);

  const openModal = useCallback(url => {
    setLargeImage(url);
    setShowModal(true);
  }, []);

  const closeModal = useCallback(() => {
    setShowModal(false);
    setLargeImage(null);
  }, []);

  const loadMore = useCallback(() => {
    setPage(prev => prev + 1);
  }, []);

  // ✅ мемоїзований список зображень
  const galleryItems = useMemo(() => images, [images]);

  return (
    <>
      <Searchbar onSubmit={handleSearch} />
      <ImageGallery images={galleryItems} onImageClick={openModal} />
      {loading && <Loader />}
      {galleryItems.length > 0 && !loading && <Button onClick={loadMore} />}
      {showModal && <Modal largeImage={largeImage} onClose={closeModal} />}
    </>
  );
}