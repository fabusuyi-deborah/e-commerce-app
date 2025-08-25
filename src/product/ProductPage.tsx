import ProductGallery from "./ProductGallery";
import ProductInfo from "./ProductInfo";

// Example images
import img1 from "../assets/icons/images/image-product-1.jpg";
import img2 from "../assets/icons/images/image-product-2.jpg";
import img3 from "../assets/icons/images/image-product-3.jpg";
import img4 from "../assets/icons/images/image-product-4.jpg";

const App = () => {
  const images = [img1, img2, img3, img4];

  return (
    <div className="grid lg:grid-cols-2 gap-12 p-12 lg:h-screen max-lg:items-start">
      {/* Gallery */}
      <div className="flex items-center justify-center">
        <ProductGallery images={images} />
      </div>

      {/* Info */}
      <div className="flex items-center">
        <ProductInfo
          title="Fall Limited Edition Sneakers"
          description="These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they’ll withstand everything the weather can offer."
          price={250}
          discount={50} id={""} image={""}        />
      </div>
    </div>
  );
};

export default App;
