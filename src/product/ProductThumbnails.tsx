import React from "react";

interface ProductThumbnailsProps {
  images: string[];
  selectedImage: string;
  onSelectImage: (image: string) => void;
}

const ProductThumbnails: React.FC<ProductThumbnailsProps> = ({
  images,
  selectedImage,
  onSelectImage,
}) => {
  return (
    <div className="flex gap-4 justify-center">
      {images.map((img) => (
        <button
          key={img}
          onClick={() => onSelectImage(img)}
          className={`rounded-xl overflow-hidden border-2 transition ${
            selectedImage === img ? "border-orange-500" : "border-transparent"
          }`}
        >
          <img
            src={img}
            alt="Product thumbnail"
            className={`w-25 h-25 object-cover hover:opacity-75 ${
              selectedImage === img ? "opacity-70" : "opacity-100"
            }`}
          />
        </button>
      ))}
    </div>
  );
};

export default ProductThumbnails;
