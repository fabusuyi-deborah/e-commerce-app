import React, { useState } from "react";
import { useCart } from "../contexts/CartContext";
import cartIcon from "../assets/icons/icon-cart.svg";

interface ProductInfoProps {
  id: string; // Add this for cart item identification
  title: string;
  description: string;
  price: number;
  discount?: number;
  image: string; // Add this for cart item image
}

const ProductInfo: React.FC<ProductInfoProps> = ({
  id,
  title,
  description,
  price,
  discount,
  image,
}) => {
  const [quantity, setQuantity] = useState<number>(1);
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const { addItem } = useCart();

  const discountedPrice = discount ? price - (price * discount) / 100 : price;

  const increaseQty = () => setQuantity((q) => q + 1);
  const decreaseQty = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const handleAddToCart = async () => {
    setIsAdding(true);
    
    // Add item to cart
    addItem({
      id,
      name: title,
      price,
      discountedPrice: discount ? discountedPrice : undefined,
      quantity,
      image,
    });

    // Visual feedback
    setTimeout(() => {
      setIsAdding(false);
      setQuantity(1); // Reset quantity after adding
    }, 500);
  };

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
          <span className="line-through text-gray-300 font-bold mt-4">
            ${price.toFixed(2)}
          </span>
        )}
      </div>

      {/* Quantity Selector + Add to Cart */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Quantity Selector */}
        <div className="flex items-center justify-between bg-gray-100 rounded-lg px-4 py-2 w-full lg:w-40">
          <button
            onClick={decreaseQty}
            className="text-orange-500 font-bold text-xl hover:text-orange-600 transition-colors"
            disabled={isAdding}
          >
            -
          </button>
          <span className="font-semibold">{quantity}</span>
          <button
            onClick={increaseQty}
            className="text-orange-500 font-bold text-xl hover:text-orange-600 transition-colors"
            disabled={isAdding}
          >
            +
          </button>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={isAdding}
          className={`flex items-center justify-center gap-3 font-semibold py-2 rounded-lg shadow-lg w-full lg:flex-1 transition-all duration-200 ${
            isAdding
              ? 'bg-green-500 text-white'
              : 'bg-orange-500 hover:bg-orange-600 text-black hover:shadow-xl'
          }`}
        >
          <img 
            src={cartIcon} 
            alt="cart" 
            className={`w-5 h-5 transition-all duration-200 ${
              isAdding ? 'text-white' : 'text-black'
            }`} 
          />
          {isAdding ? 'Added!' : 'Add to cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductInfo;