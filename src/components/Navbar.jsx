import { Link } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-neutral-100/50">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-16 md:h-24">

          {/* Logo - Left Side */}
          <div className="flex-shrink-0 flex items-center pr-8">
            <Link to="/" className="text-xl md:text-2xl font-serif font-bold tracking-[0.25em] text-primary transition-all duration-500 hover:tracking-[0.3em]">
              JEWELCCA
            </Link>
          </div>

          {/* Navigation - Right Side */}
          <div className="hidden md:flex items-center justify-end flex-grow">
            <nav className="flex items-center space-x-12">
              <Link to="/" className="nav-link text-primary hover:text-secondary relative group">
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-secondary transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link to="/products" className="nav-link text-primary hover:text-secondary relative group">
                Collections
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-secondary transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link to="/about" className="nav-link text-primary hover:text-secondary relative group">
                Our Story
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-secondary transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link to="/blogs" className="nav-link text-primary hover:text-secondary relative group">
                Journal
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-secondary transition-all duration-300 group-hover:w-full"></span>
              </Link>
              <Link to="/contact" className="nav-link text-primary hover:text-secondary relative group">
                Contact
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-secondary transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </nav>
          </div>

          {/* Mobile menu icon */}
          <div className="flex md:hidden">
            <button className="text-primary p-2">
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
