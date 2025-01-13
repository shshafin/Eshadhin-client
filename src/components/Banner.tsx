const Banner = () => {
  return (
    <div className="mt-3 bg-gradient-to-r from-indigo-700 via-purple-600 to-pink-500 text-white py-20 px-6 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-40 pointer-events-none"></div>
      <div className="container mx-auto relative z-10">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 drop-shadow-lg leading-tight">
          Welcome to <span className="text-yellow-300">Eshadhin</span>
        </h1>
        <p className="text-lg md:text-2xl mb-10 drop-shadow-lg max-w-3xl mx-auto">
          Discover quality products and enjoy exceptional service, all in one
          place.
        </p>
        <a
          href="/products"
          className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold py-3 px-8 rounded-full hover:from-orange-500 hover:to-yellow-400 hover:scale-105 transition-transform duration-300 shadow-2xl">
          Shop Now
        </a>
      </div>
      <div className="absolute top-0 left-0 w-32 h-32 bg-purple-400 rounded-full blur-3xl opacity-30 animate-bounce"></div>
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-pink-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
    </div>
  );
};

export default Banner;
