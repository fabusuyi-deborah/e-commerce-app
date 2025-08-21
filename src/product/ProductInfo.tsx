import React, { useState } from "react";
import cartIcon from "../assets/icons/icon-cart.svg";

interface ProductInfoProps {
  title: string;
  description: string;
  price: number;
  discount?: number;
}

const ProductInfo: React.FC<ProductInfoProps> = ({
  title,
  description,
  price,
  discount,
}) => {
  const [quantity, setQuantity] = useState<number>(1);

  const discountedPrice = discount ? price - (price * discount) / 100 : price;

  const increaseQty = () => setQuantity((q) => q + 1);
  const decreaseQty = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  return (
    <div className="flex flex-col justify-center gap-4 px-2 lg:h-full">
      {/* Company Tag */}
      <h2 className="text-gray-500 uppercase text-sm font-bold tracking-widest">
        Sneaker Company
      </h2>

      {/* Title */}
      <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
        {title}
      </h1>

      {/* Description */}
      <p className="text-gray-600 leading-relaxed text-base lg:text-lg">
        {description}
      </p>

      {/* Pricing Section */}
      <div>
        <div className="flex items-center gap-4">
          <span className="text-2xl font-bold text-gray-900">
            ${discountedPrice.toFixed(2)}
          </span>
          {discount && (
            <span className="bg-black text-white font-bold px-2 py-1 rounded-md text-sm">
              {discount}%
            </span>
          )}
        </div>
        {discount && (
          <span className="line-through text-gray-300 font-bold mt-4">${price.toFixed(2)}</span>
        )}
      </div>

      {/* Quantity Selector + Add to Cart */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Quantity Selector */}
        <div className="flex items-center justify-between bg-gray-100 rounded-lg px-4 py-2 w-full lg:w-40">
          <button
            onClick={decreaseQty}
            className="text-orange-500 font-bold text-xl"
          >
            -
          </button>
          <span className="font-semibold">{quantity}</span>
          <button
            onClick={increaseQty}
            className="text-orange-500 font-bold text-xl"
          >
            +
          </button>
        </div>

        {/* Add to Cart Button */}
        <button className="flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-black font-semibold py-2 rounded-lg shadow-lg w-full lg:flex-1 transition">
          <img src={cartIcon} alt="cart" className="w-5 h-5 text-black" />
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductInfo;
