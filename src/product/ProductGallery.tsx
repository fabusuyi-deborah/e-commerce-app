import React, { useState } from "react";
import ProductThumbnails from "./ProductThumbnails";
import prevIcon from "../assets/icons/icon-previous.svg";
import nextIcon from "../assets/icons/icon-next.svg";

interface ProductGalleryProps {
  images: string[];
}

const ProductGallery: React.FC<ProductGalleryProps> = ({ images }) => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  const prevImage = () => {
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="flex flex-col gap-4 relative items-center">
      {/* Main Image */}
      <div className="w-full lg:w-[450px] relative">
        <img
          src={images[selectedIndex]}
          alt="Selected product"
          className="w-full rounded lg:rounded-2xl object-cover"
        />

        {/* Mobile Prev/Next Buttons */}
        <div className="absolute inset-0 flex items-center justify-between px-4 lg:hidden">
          <button
            onClick={prevImage}
            className="bg-white p-3 rounded-full "
          >
            <img src={prevIcon} alt="previous" />
          </button>
          <button
            onClick={nextImage}
            className="bg-white p-3 rounded-full"
          >
            <img src={nextIcon} alt="next" />
          </button>
        </div>
      </div>

      {/* Thumbnails - only on desktop */}
      <div className="hidden lg:block">
        <ProductThumbnails
          images={images}
          selectedImage={images[selectedIndex]}
          onSelectImage={(img) =>
            setSelectedIndex(images.findIndex((i) => i === img))
          }
        />
      </div>
    </div>
  );
};

export default ProductGallery;
