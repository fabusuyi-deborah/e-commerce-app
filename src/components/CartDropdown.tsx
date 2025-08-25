// components/CartDropdown.tsx
import React from 'react';
import { useCart } from '../contexts/CartContext';
import deleteIcon from '../assets/icons/icon-delete.svg';

const CartDropdown: React.FC = () => {
  const { items, totalPrice, isOpen, removeItem, updateQuantity, setCartOpen, clearCart } = useCart();

  if (!isOpen) return null;

  const handleCheckout = () => {
    clearCart();
    // Optionally close the cart dropdown after checkout
    // setCartOpen(false);
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-40 lg:hidden" 
        onClick={() => setCartOpen(false)}
      />
      
      {/* Cart Dropdown */}
      <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-lg shadow-2xl border z-50 max-h-96 overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3 border-b border-gray-200">
          <h3 className="font-bold text-gray-900">Cart</h3>
        </div>

        {/* Cart Content */}
        <div className="max-h-80 overflow-y-auto">
          {items.length === 0 ? (
            <div className="px-4 py-16 text-center">
              <p className="text-gray-500 font-medium">Your cart is empty</p>
            </div>
          ) : (
            <div className="p-4 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm text-gray-600 truncate">{item.name}</h4>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">
                        ${(item.discountedPrice || item.price).toFixed(2)} x {item.quantity}
                      </span>
                      <span className="font-bold text-gray-900">
                        ${((item.discountedPrice || item.price) * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-2 h-2 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded text-orange-500 font-bold text-sm"
                    >
                      -
                    </button>
                    <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-2 h-2 flex items-center justify-center bg-gray-100 hover:bg-gray-200 rounded text-orange-500 font-bold text-sm"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-1 hover:bg-gray-100 rounded transition-colors"
                  >
                    <img src={deleteIcon} alt="Remove" className="w-4 h-4" />
                  </button>
                </div>
              ))}

              {/* Total */}
              <div className="border-t border-gray-200 pt-4 mt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-bold text-gray-900">Total:</span>
                  <span className="font-bold text-xl text-gray-900">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
                
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  Checkout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartDropdown;