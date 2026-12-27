export default function BoxRow({ items, overlap = false }) {
  return (
    <section
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mx-4 md:mx-[30px] relative z-10 ${
        overlap ? "-mt-16 sm:-mt-28 md:-mt-44" : "mt-5"
      }`}
    >
      {items.map((box) => (
        <div
          key={box.title}
          className="flex flex-col gap-3 p-5 bg-white shadow-xs"
        >
          <h3 className="text-lg font-bold text-black">{box.title}</h3>
          <img
            src={box.image}
            alt=""
            className="w-full h-[220px] object-cover rounded"
          />
          <a
            href="#deals"
            className="text-[13px] text-[#009999] hover:text-[#c7511f] font-medium no-underline mt-1"
          >
            Shop More
          </a>
        </div>
      ))}
    </section>
  );
}
