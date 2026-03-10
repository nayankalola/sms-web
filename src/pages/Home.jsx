import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

const HERO_IMAGES = [
  "https://images.pexels.com/photos/1413420/pexels-photo-1413420.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
  "https://images.pexels.com/photos/1857375/pexels-photo-1857375.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
];

const BEST_SELLERS = [
  {
    id: 1,
    name: "Phoenix Chain Necklace",
    price: "1,380.00",
    image: "https://images.pexels.com/photos/1458867/pexels-photo-1458867.jpeg?auto=compress&cs=tinysrgb&w=800",
    modelImage: "https://images.pexels.com/photos/1857375/pexels-photo-1857375.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 2,
    name: "Porcelain Charm Hoops",
    price: "1,280.00",
    image: "https://images.pexels.com/photos/10983783/pexels-photo-10983783.jpeg?auto=compress&cs=tinysrgb&w=800",
    modelImage: "https://images.pexels.com/photos/1413420/pexels-photo-1413420.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 3,
    name: "Crystal Sculptural Ring",
    price: "680.00",
    image: "https://images.pexels.com/photos/177332/pexels-photo-177332.jpeg?auto=compress&cs=tinysrgb&w=800",
    modelImage: "https://images.pexels.com/photos/2085118/pexels-photo-2085118.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 4,
    name: "Abstract Gold Earrings",
    price: "1,280.00",
    image: "https://images.pexels.com/photos/12145058/pexels-photo-12145058.jpeg?_gl=1*1etj3zb*_ga*MTUwNzg5NzM3Mi4xNzczMDYxNTY4*_ga_8JE65Q40S6*czE3NzMwNjE1NjckbzEkZzEkdDE3NzMwNjE2MjUkajIkbDAkaDA.",
    modelImage: "https://images.pexels.com/photos/1446161/pexels-photo-1446161.jpeg?auto=compress&cs=tinysrgb&w=800"
  }
];

const Home = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % HERO_IMAGES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-neutral-100">
        {HERO_IMAGES.map((image, index) => (
          <div
            key={image}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-[1.5s] ease-in-out ${index === currentImageIndex ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-110 invisible'
              }`}
            style={{
              backgroundImage: `url("${image}")`,
              backgroundPosition: 'center 20%' // Adjust to prevent cutting high subjects
            }}
          />
        ))}

        <div className="absolute inset-0 bg-black/15 z-10 backdrop-grayscale-[0.2]"></div>
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <span className="uppercase tracking-[0.6em] text-[9px] font-bold mb-8 text-white/90 drop-shadow-sm">ESTABLISHED 2004</span>
          <h1 className="text-6xl md:text-8xl font-serif text-white mb-12 leading-[1.1] tracking-tight">
            The Art of <br /> Fine Jewellery
          </h1>
          <Link to="/products">
            <button className="group relative px-12 py-4 overflow-hidden border border-white text-white text-[11px] uppercase tracking-[0.3em] font-bold transition-all duration-500 hover:text-primary">
              <span className="absolute inset-0 w-0 h-full bg-white transition-all duration-500 group-hover:w-full"></span>
              <span className="relative z-10 transition-colors duration-500">Explore Collection</span>
            </button>
          </Link>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <div className="max-w-3xl mx-auto">
          <span className="text-[10px] uppercase tracking-[0.4em] text-secondary font-bold mb-6 block">OUR PHILOSOPHY</span>
          <h2 className="section-title !mb-10">Where Tradition Meets <br /> Modern Luxury</h2>
          <p className="text-neutral-500 leading-relaxed mb-10 font-light text-base tracking-wide">
            JEWELCCA represents a legacy of excellence in imitation jewellery. Our pieces are more than just accessories; they are meticulously crafted embodiments of grace, designed to empower and inspire the modern woman while honoring age-old craftsmanship.
          </p>
          <div className="w-16 h-[1px] bg-secondary/30 mx-auto mb-10"></div>
          <p className="text-neutral-400 leading-relaxed font-light text-[11px] italic tracking-[0.3em] uppercase">
            Timeless Elegance, Contemporary Spirit
          </p>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 space-y-4 md:space-y-0 text-center md:text-left">
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] text-neutral-400 block mb-3 font-bold">CURATED SELECTION</span>
              <h2 className="text-4xl font-serif">Most Coveted Pieces</h2>
            </div>
            <Link to="/products" className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-secondary pb-1.5 hover:text-secondary transition-all">
              Discover All
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 md:gap-x-12 gap-y-16">
            {BEST_SELLERS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Collection Grid */}
      <section className="py-32 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="relative aspect-[4/3] overflow-hidden group cursor-pointer shadow-2xl">
              <img src="https://images.pexels.com/photos/1458867/pexels-photo-1458867.jpeg?auto=compress&cs=tinysrgb&w=1260" alt="Necklaces" className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-700"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-white">
                <span className="text-[9px] uppercase tracking-[0.5em] mb-4 opacity-0 translate-y-4 transition-all duration-700 group-hover:opacity-100 group-hover:translate-y-0">HAND-CRAFTED</span>
                <h3 className="text-4xl md:text-5xl font-serif mb-8 tracking-wide">Necklaces</h3>
                <Link to="/products" className="px-8 py-3 text-[10px] uppercase tracking-[0.3em] font-bold border border-white/50 hover:bg-white hover:text-primary transition-all duration-500 backdrop-blur-sm">
                  View Selection
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden group cursor-pointer shadow-2xl">
              <img src="https://images.pexels.com/photos/10983783/pexels-photo-10983783.jpeg?auto=compress&cs=tinysrgb&w=1260" alt="Earrings" className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-700"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-white">
                <span className="text-[9px] uppercase tracking-[0.5em] mb-4 opacity-0 translate-y-4 transition-all duration-700 group-hover:opacity-100 group-hover:translate-y-0">ARTISANAL</span>
                <h3 className="text-4xl md:text-5xl font-serif mb-8 tracking-wide">Earrings</h3>
                <Link to="/products" className="px-8 py-3 text-[10px] uppercase tracking-[0.3em] font-bold border border-white/50 hover:bg-white hover:text-primary transition-all duration-500 backdrop-blur-sm">
                  View Selection
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
