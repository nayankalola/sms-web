import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => {
  return (
    <Link to={`/blogs/${blog.id}`} className="group cursor-pointer block">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100 mb-6">
        <img 
          src={blog.image} 
          alt={blog.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Date Badge */}
        <div className="absolute top-4 right-4 bg-white rounded-full w-[3.25rem] h-[3.25rem] flex flex-col items-center justify-center text-primary shadow-sm z-10">
          <span className="text-lg font-sans font-bold leading-none">{blog.date.day}</span>
          <span className="text-[9px] uppercase font-bold tracking-[0.1em] mt-0.5">{blog.date.month}</span>
        </div>
      </div>

      {/* Content */}
      <div className="px-1 text-left">
        <h3 className="text-lg font-sans font-medium text-primary mb-3 leading-snug group-hover:text-secondary transition-colors line-clamp-2">
          {blog.title}
        </h3>
        <p className="text-[13px] text-neutral-500 font-light line-clamp-2 leading-relaxed">
          {blog.excerpt}
        </p>
      </div>
    </Link>
  );
};

export default BlogCard;
