export default function Footer() {
  return (
    <footer className="bg-[#131921] text-white flex flex-col sm:flex-row justify-between items-center gap-4 px-[6%] py-5 mt-8">
      <img src={`${import.meta.env.BASE_URL}assets/amazon_logo.png`} alt="" className="w-[100px]" />
      <p className="text-xs sm:text-sm text-gray-300 text-center">
        © 1996-2026, Amazon.com, Inc. or its affiliates
      </p>
    </footer>
  );
}
