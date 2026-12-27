import HeroSlider from "./HeroSlider";
import BoxRow from "./BoxRow";
import ProductSlider from "./ProductSlider";

const topBoxes = [
  { title: "Free international returns", image: `${import.meta.env.BASE_URL}assets/box1-1.jpg` },
  { title: "Lunar New Year", image: `${import.meta.env.BASE_URL}assets/box1-2.jpg` },
  { title: "Toy under $25", image: `${import.meta.env.BASE_URL}assets/box1-3.jpg` },
  { title: "Deals in PCs", image: `${import.meta.env.BASE_URL}assets/box1-4.jpg` },
];

const secondBoxes = [
  { title: "Grooming Products", image: `${import.meta.env.BASE_URL}assets/box2-1.jpg` },
  { title: "Latest Devices", image: `${import.meta.env.BASE_URL}assets/box2-2.jpg` },
  { title: "Pets Food", image: `${import.meta.env.BASE_URL}assets/box2-3.jpg` },
  { title: "Fashion Mart", image: `${import.meta.env.BASE_URL}assets/box2-4.jpg` },
];

const thirdBoxes = [
  { title: "Stationery", image: `${import.meta.env.BASE_URL}assets/box3-1.jpg` },
  { title: "Laptops for study", image: `${import.meta.env.BASE_URL}assets/box3-2.jpg` },
  { title: "Office chairs", image: `${import.meta.env.BASE_URL}assets/box3-3.jpg` },
  { title: "Gaming Monitor", image: `${import.meta.env.BASE_URL}assets/box3-4.jpg` },
];

const bestSellers = [
  { id: 1, title: "Pro Sports Gear", price: 18.99, img: `${import.meta.env.BASE_URL}assets/product1-1.jpg` },
  { id: 2, title: "Fitness Resistance Kit", price: 15.49, img: `${import.meta.env.BASE_URL}assets/product1-2.jpg` },
  { id: 3, title: "Insulated Bottle", price: 12.99, img: `${import.meta.env.BASE_URL}assets/product1-3.jpg` },
  { id: 4, title: "Sport Smart Watch", price: 24.99, img: `${import.meta.env.BASE_URL}assets/product1-4.jpg` },
  { id: 5, title: "Wireless Headset", price: 22.5, img: `${import.meta.env.BASE_URL}assets/product1-5.jpg` },
  { id: 6, title: "Running Sneakers", price: 29.99, img: `${import.meta.env.BASE_URL}assets/product1-6.jpg` },
  { id: 7, title: "Travel Backpack", price: 19.99, img: `${import.meta.env.BASE_URL}assets/product1-7.jpg` },
  { id: 8, title: "Yoga Exercise Mat", price: 14.99, img: `${import.meta.env.BASE_URL}assets/product1-8.jpg` },
  { id: 9, title: "Camping Lantern", price: 16.49, img: `${import.meta.env.BASE_URL}assets/product1-9.jpg` },
  { id: 10, title: "Outdoor Hydration Pack", price: 21.99, img: `${import.meta.env.BASE_URL}assets/product1-10.jpg` },
];

const dealsProducts = [
  { id: 101, title: "This product is the best for you", price: 14.49, listPrice: 19.95, img: `${import.meta.env.BASE_URL}assets/product2-1.jpg` },
  { id: 102, title: "Essential fitness bundle", price: 16.99, listPrice: 23.5, img: `${import.meta.env.BASE_URL}assets/product2-2.jpg` },
  { id: 103, title: "Stainless steel bottle", price: 11.99, listPrice: 16.99, img: `${import.meta.env.BASE_URL}assets/product2-3.jpg` },
  { id: 104, title: "Smart fitness tracker", price: 21.99, listPrice: 29.99, img: `${import.meta.env.BASE_URL}assets/product2-4.jpg` },
  { id: 105, title: "Noise isolating headset", price: 18.49, listPrice: 24.99, img: `${import.meta.env.BASE_URL}assets/product2-5.jpg` },
  { id: 106, title: "Lightweight running shoes", price: 23.99, listPrice: 32.99, img: `${import.meta.env.BASE_URL}assets/product2-6.jpg` },
  { id: 107, title: "Everyday laptop backpack", price: 17.99, listPrice: 24.5, img: `${import.meta.env.BASE_URL}assets/product2-7.jpg` },
  { id: 108, title: "Non-slip yoga mat", price: 13.49, listPrice: 18.99, img: `${import.meta.env.BASE_URL}assets/product2-8.jpg` },
  { id: 109, title: "Compact desk lamp", price: 15.99, listPrice: 21.99, img: `${import.meta.env.BASE_URL}assets/product2-9.jpg` },
  { id: 110, title: "Wireless mouse", price: 12.49, listPrice: 17.99, img: `${import.meta.env.BASE_URL}assets/product2-10.jpg` },
  { id: 111, title: "Portable speaker", price: 19.99, listPrice: 27.99, img: `${import.meta.env.BASE_URL}assets/product2-11.jpg` },
  { id: 112, title: "Travel organizer", price: 10.99, listPrice: 15.99, img: `${import.meta.env.BASE_URL}assets/product2-12.jpg` },
];

export default function Home() {
  return (
    <div className="w-full overflow-hidden pb-6">
      <HeroSlider />
      <BoxRow items={topBoxes} overlap />
      <BoxRow items={secondBoxes} />
      <ProductSlider
        title="Best Sellers in Sports & Outdoors"
        products={bestSellers}
      />
      <BoxRow items={thirdBoxes} />
      <ProductSlider
        title="Deals Under $25"
        products={dealsProducts}
        withDeals
      />
    </div>
  );
}
