import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, Apple, Play } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#F9F9F9] border-t border-neutral-100 pt-24 pb-12 mt-20">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-24">

          {/* Column 1: Branding */}
          <div className="flex flex-col space-y-8 lg:col-span-2 pr-0 lg:pr-12 text-center md:text-left">
            <h3 className="text-2xl font-serif font-bold tracking-[0.2em] text-primary">JEWELCCA</h3>
            <p className="text-neutral-500 text-sm leading-relaxed font-light max-w-md mx-auto md:mx-0">
              Experience the pinnacle of luxury with Jewelcca's curated collection of fine imitation jewellery. Craftsmanship and elegance since 2004.
            </p>
            <div className="flex justify-center md:justify-start space-x-8">
              <a href="#" className="text-neutral-400 hover:text-secondary transition-colors"><Instagram size={20} strokeWidth={1} /></a>
              <a href="#" className="text-neutral-400 hover:text-secondary transition-colors"><Facebook size={20} strokeWidth={1} /></a>
              <a href="#" className="text-neutral-400 hover:text-secondary transition-colors"><Twitter size={20} strokeWidth={1} /></a>
            </div>
          </div>

          {/* Column 2: Customer Care (Old Detail) */}
          <div className="flex flex-col space-y-8">
            <h4 className="text-secondary font-serif text-lg tracking-wide uppercase text-[12px] font-bold">Customer Care</h4>
            <ul className="space-y-4">
              <li><Link to="/contact" className="text-neutral-600 hover:text-primary transition-colors text-sm font-light tracking-wide">Contact Us</Link></li>
              <li><Link to="/about" className="text-neutral-600 hover:text-primary transition-colors text-sm font-light tracking-wide">Shipping & Returns</Link></li>
              <li><Link to="/about" className="text-neutral-600 hover:text-primary transition-colors text-sm font-light tracking-wide">Gift Services</Link></li>
              <li><Link to="/about" className="text-neutral-600 hover:text-primary transition-colors text-sm font-light tracking-wide">Care Guide</Link></li>
            </ul>
          </div>

          {/* Column 3: Collections (Old Detail) */}
          <div className="flex flex-col space-y-8">
            <h4 className="text-secondary font-serif text-lg tracking-wide uppercase text-[12px] font-bold">Collections</h4>
            <ul className="space-y-4">
              <li><Link to="/products" className="text-neutral-600 hover:text-primary transition-colors text-sm font-light tracking-wide">New Arrivals</Link></li>
              <li><Link to="/products" className="text-neutral-600 hover:text-primary transition-colors text-sm font-light tracking-wide">Best Sellers</Link></li>
              <li><Link to="/products" className="text-neutral-600 hover:text-primary transition-colors text-sm font-light tracking-wide">Necklaces</Link></li>
              <li><Link to="/products" className="text-neutral-600 hover:text-primary transition-colors text-sm font-light tracking-wide">Earrings</Link></li>
            </ul>
          </div>

          {/* Column 4: Our World + App (Old Detail + Design Ref) */}
          <div className="flex flex-col space-y-8">
            <h4 className="text-secondary font-serif text-lg tracking-wide uppercase text-[12px] font-bold">Our World</h4>
            <ul className="space-y-4 mb-4">
              <li><Link to="/about" className="text-neutral-600 hover:text-primary transition-colors text-sm font-light tracking-wide">Our Heritage</Link></li>
              <li><Link to="/blogs" className="text-neutral-600 hover:text-primary transition-colors text-sm font-light tracking-wide">Journal</Link></li>
              <li><Link to="/about" className="text-neutral-600 hover:text-primary transition-colors text-sm font-light tracking-wide">Sustainability</Link></li>
            </ul>

            <div className="pt-4 border-t border-neutral-100">
              <h5 className="text-secondary text-[11px] font-serif mb-6 tracking-wide italic">Experience App</h5>
              <div className="flex flex-col space-y-3">
                <button className="flex items-center space-x-3 bg-white border border-neutral-100 hover:bg-neutral-50 transition-all rounded-lg px-4 py-2 w-full shadow-sm group">
                  <Apple size={20} className="text-primary group-hover:text-secondary transition-colors" />
                  <div className="text-left">
                    <p className="text-neutral-400 text-[8px] uppercase tracking-widest leading-none">Download on</p>
                    <p className="text-xs font-bold text-primary tracking-tight mt-0.5">App Store</p>
                  </div>
                </button>
                <button className="flex items-center space-x-3 bg-white border border-neutral-100 hover:bg-neutral-50 transition-all rounded-lg px-4 py-2 w-full shadow-sm group">
                  <Play size={16} className="text-primary fill-primary group-hover:text-secondary group-hover:fill-secondary transition-colors ml-0.5" />
                  <div className="text-left">
                    <p className="text-neutral-400 text-[8px] uppercase tracking-widest leading-none">Get it on</p>
                    <p className="text-xs font-bold text-primary tracking-tight mt-0.5">Google Play</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-neutral-200 text-center">
          <p className="text-neutral-400 text-[10px] uppercase tracking-[0.4em] font-light">
            © {new Date().getFullYear()} Jewelcca Luxury. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
