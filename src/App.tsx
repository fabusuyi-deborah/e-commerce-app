// App.tsx
import React from 'react';
import { CartProvider } from './contexts/CartContext';
import NavBar from './layout/navbar';
import ProductGallery from './product/ProductGallery';
import ProductInfo from './product/ProductInfo';
// Import your product images
// import product1 from './assets/images/image-product-1.jpg';
// import product2 from './assets/images/image-product-2.jpg';
// etc...
import img1 from "./assets/icons/images/image-product-1.jpg";
import img2 from "./assets/icons/images/image-product-2.jpg";
import img3 from "./assets/icons/images/image-product-3.jpg";
import img4 from "./assets/icons/images/image-product-4.jpg";


const App: React.FC = () => {
  // Sample product data - replace with your actual data
  const productImages = [
    // Add your actual image imports here
    img1,
    img2,
    img3,
    img4,
  ];

  const productData = {
    id: 'sneaker-1',
    title: 'Fall Limited Edition Sneakers',
    description: 'These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they\'ll withstand everything the weather can offer.',
    price: 250.00,
    discount: 50,
    image: productImages[0], // Main product image for cart
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <NavBar />
        
        <main className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Product Gallery */}
            <div>
              <ProductGallery images={productImages} />
            </div>
            
            {/* Product Info */}
            <div>
              <ProductInfo
                id={productData.id}
                title={productData.title}
                description={productData.description}
                price={productData.price}
                discount={productData.discount}
                image={productData.image}
              />
            </div>
          </div>
        </main>
      </div>
    </CartProvider>
  );
};

export default App;