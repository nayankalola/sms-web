import { useState } from 'react';
import ProductCard from '../components/ProductCard';

const CATEGORIES = ['All', 'Necklaces', 'Earrings', 'Bracelets', 'Rings', 'Pendants'];

// Mock data with HD Jewelery images + Model photos
const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Phoenix Chain Necklace",
    category: "Necklaces",
    price: "1,380.00",
    image: "https://images.pexels.com/photos/1458867/pexels-photo-1458867.jpeg?auto=compress&cs=tinysrgb&w=800",
    modelImage: "https://images.pexels.com/photos/1857375/pexels-photo-1857375.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 2,
    name: "Porcelain Charm Hoops",
    category: "Earrings",
    price: "1,280.00",
    image: "https://images.pexels.com/photos/10983783/pexels-photo-10983783.jpeg?auto=compress&cs=tinysrgb&w=800",
    modelImage: "https://images.pexels.com/photos/1413420/pexels-photo-1413420.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 3,
    name: "Crystal Sculptural Ring",
    category: "Rings",
    price: "680.00",
    image: "https://images.pexels.com/photos/177332/pexels-photo-177332.jpeg?auto=compress&cs=tinysrgb&w=800",
    modelImage: "https://images.pexels.com/photos/2085118/pexels-photo-2085118.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 4,
    name: "Abstract Gold Earrings",
    category: "Earrings",
    price: "1,280.00",
    image: "https://images.pexels.com/photos/12145058/pexels-photo-12145058.jpeg?_gl=1*1etj3zb*_ga*MTUwNzg5NzM3Mi4xNzczMDYxNTY4*_ga_8JE65Q40S6*czE3NzMwNjE1NjckbzEkZzEkdDE3NzMwNjE2MjUkajIkbDAkaDA.",
    modelImage: "https://images.pexels.com/photos/1446161/pexels-photo-1446161.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 5,
    name: "Pearl & Crystal Open Ring",
    category: "Rings",
    price: "1,180.00",
    image: "https://images.pexels.com/photos/248077/pexels-photo-248077.jpeg?auto=compress&cs=tinysrgb&w=800",
    modelImage: "https://images.pexels.com/photos/1395306/pexels-photo-1395306.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 6,
    name: "Bold Dome Hair Clip",
    category: "Pendants",
    price: "1,140.00",
    image: "https://images.pexels.com/photos/10983774/pexels-photo-10983774.jpeg?auto=compress&cs=tinysrgb&w=800",
    modelImage: "https://images.pexels.com/photos/1857375/pexels-photo-1857375.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 7,
    name: "Double Row Tennis Bangle",
    category: "Bracelets",
    price: "1,250.00",
    image: "https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=800",
    modelImage: "https://images.pexels.com/photos/1460838/pexels-photo-1460838.jpeg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 8,
    name: "Delicate Y-Lariat Necklace",
    category: "Necklaces",
    price: "1,380.00",
    image: "https://images.pexels.com/photos/1458867/pexels-photo-1458867.jpeg?auto=compress&cs=tinysrgb&w=800",
    modelImage: "https://images.pexels.com/photos/1857375/pexels-photo-1857375.jpeg?auto=compress&cs=tinysrgb&w=800"
  }
];

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = selectedCategory === 'All'
    ? MOCK_PRODUCTS
    : MOCK_PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif text-primary mb-6">Our Collection</h1>
        <p className="text-neutral-500 max-w-2xl mx-auto font-light text-sm tracking-wide">
          Meticulously crafted for perfection, discovering our exquisite range of imitation jewellery.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-20">
        {CATEGORIES.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`text-[10px] uppercase tracking-[0.2em] font-bold pb-2 border-b transition-all duration-300 ${selectedCategory === category
              ? 'border-primary text-primary'
              : 'border-transparent text-neutral-400 hover:text-primary'
              }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-12">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20 text-neutral-400 font-light text-sm">
          No products found in this category.
        </div>
      )}
    </div>
  );
};

export default Products;
