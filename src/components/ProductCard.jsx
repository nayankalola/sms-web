import { useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const ProductCard = ({ product, className }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={cn("group cursor-pointer flex flex-col", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-50 mb-4 group-hover:bg-neutral-100 transition-colors">
        {product.image ? (
          <>
            <img
              src={product.image}
              alt={product.name}
              className={cn(
                "absolute inset-0 w-full h-full object-cover transition-opacity duration-700",
                isHovered && product.modelImage ? "opacity-0" : "opacity-100"
              )}
              loading="lazy"
            />
            {product.modelImage && (
              <img
                src={product.modelImage}
                alt={`${product.name} on model`}
                className={cn(
                  "absolute inset-0 w-full h-full object-cover transition-opacity duration-700",
                  isHovered ? "opacity-100" : "opacity-0"
                )}
                loading="lazy"
              />
            )}
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-neutral-200">
            <span className="font-serif italic text-lg tracking-widest uppercase">Jewelcca</span>
          </div>
        )}

        {/* Quick Add Button */}
        <div className={cn(
          "absolute inset-x-0 bottom-4 px-4 transition-all duration-500",
          isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}>
          <button className="w-full py-2.5 text-[10px] uppercase font-bold tracking-widest bg-white text-primary border border-primary hover:bg-primary hover:text-white transition-all">
            Quick Add
          </button>
        </div>
      </div>

      <div className="flex flex-col flex-grow">
        <h3 className="text-[11px] uppercase tracking-[0.15em] font-medium text-primary mb-1.5">{product.name}</h3>
        <p className="text-sm font-medium text-primary">₹{product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
