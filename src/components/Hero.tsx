const Hero = () => {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-velmora-purple/10 to-transparent"></div>
      <div className="relative z-10 text-center px-4">
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-velmora-purple">
          VELMORA
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10 font-light tracking-wide">
          Hand-crafted crochet wears designed for the bold.
          Where tradition meets the deep aesthetic of the night.
        </p>
        <button className="bg-velmora-purple hover:bg-velmora-purple-dark text-white px-10 py-4 rounded-full text-lg font-bold transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(139,92,246,0.5)]">
          SHOP COLLECTION
        </button>
      </div>
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[150%] h-96 bg-velmora-purple/5 blur-[120px] rounded-full"></div>
    </section>
  );
};

export default Hero;
