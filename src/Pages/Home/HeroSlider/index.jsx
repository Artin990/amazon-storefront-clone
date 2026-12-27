import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  `${import.meta.env.BASE_URL}assets/header1.jpg`,
  `${import.meta.env.BASE_URL}assets/header2.jpg`,
  `${import.meta.env.BASE_URL}assets/header3.jpg`,
  `${import.meta.env.BASE_URL}assets/header4.jpg`,
  `${import.meta.env.BASE_URL}assets/header5.jpg`,
  `${import.meta.env.BASE_URL}assets/header6.jpg`,
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev > 0 ? prev - 1 : slides.length - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev < slides.length - 1 ? prev + 1 : 0));
  };

  return (
    <section id="hero" className="relative w-full overflow-hidden">
      <div className="relative w-full">
        <img
          src={slides[current]}
          alt=""
          className="w-full h-[220px] sm:h-[360px] md:h-[480px] object-cover block"
        />
        <div className="absolute inset-x-0 bottom-0 h-28 md:h-44 bg-gradient-to-t from-[#dadada] to-transparent pointer-events-none" />
      </div>

      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute top-[22%] left-2 z-10 px-2.5 py-6 bg-white/75 hover:bg-white text-black rounded cursor-pointer transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute top-[22%] right-2 z-10 px-2.5 py-6 bg-white/75 hover:bg-white text-black rounded cursor-pointer transition-colors"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </section>
  );
}
