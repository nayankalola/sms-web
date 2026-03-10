import { useParams } from 'react-router-dom';
import BlogCard from '../components/BlogCard';
import { MOCK_BLOGS } from './BlogList';

const BLOG_CONTENT = {
  'lab-grown-diamonds': {
    title: 'Lab-Grown Diamonds: Styling & Care for the Modern Indian Woman',
    subtitle: 'Diamonds that shine bright, with a conscience',
    author: 'Editorial Team',
    date: 'March 03, 2026',
    heroImage: 'https://images.pexels.com/photos/177332/pexels-photo-177332.jpeg?auto=compress&cs=tinysrgb&w=2000',
    sections: [
      {
        content: `If jewellery had a reality check, lab-grown diamonds would be it. Real, pretty, and completely low-drama. They offer the same brilliance and chemical composition as mined diamonds without the ethical concerns or the hefty price tag.`,
      },
      {
        title: 'Why Indian Women Are Choosing Lab-Grown Diamonds Today',
        image: 'https://images.pexels.com/photos/10983783/pexels-photo-10983783.jpeg?auto=compress&cs=tinysrgb&w=1200',
        content: `From everyday office wear to grand wedding trousseaus, the modern Indian woman is pragmatic. She wants the sparkle, but she also wants value. Lab-grown diamonds provide exactly that—an opportunity to own larger carat weights and more intricate designs within the same budget.
        
This shift isn't just about cost. It's a conscious choice. Environmental impact and ethical sourcing are becoming primary concerns for millennial and Gen Z buyers in India's metropolitan cities.`
      },
      {
        title: 'Everyday Styling: Jewellery That Works as Hard as You Do',
        image: 'https://images.pexels.com/photos/1458867/pexels-photo-1458867.jpeg?auto=compress&cs=tinysrgb&w=1200',
        content: `Gone are the days when diamonds were kept locked away in safes, only to be worn at weddings. The modern philosophy is simple: if you own it, you should wear it.
        
For the office, think minimal. A pair of lab-grown diamond stud earrings or a delicate tennis bracelet adds just enough polish to a tailored suit or a crisp cotton sari without being distracting.
        
Layering is key for an evening transition. Stack a delicate diamond pendant with a longer gold chain, or add a statement cocktail ring to instantly elevate your day look for post-work dinners.`
      },
      {
        title: 'How to Clean and Care for Lab-Grown Diamonds',
        content: `Because lab-grown diamonds are structurally identical to mined diamonds, their care routine is exactly the same. They are still the hardest material on earth.
        
Here is a simple routine:
• Soak your jewellery in warm water with a few drops of mild dish soap.
• Use a soft toothbrush (a baby toothbrush works perfectly) to gently scrub behind the stone where lotions and oils accumulate.
• Rinse thoroughly with warm water.
• Dry with a lint-free cloth.`
      }
    ]
  }
};

const BlogDetail = () => {
  const { id } = useParams();
  const blog = BLOG_CONTENT[id] || BLOG_CONTENT['lab-grown-diamonds']; // Fallback for mock

  return (
    <div className="w-full bg-white pb-20">
      {/* Article Header */}
      <header className="pt-16 pb-12 max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-5xl font-serif text-primary mb-6 leading-tight">
          {blog.title}
        </h1>
        <div className="flex items-center justify-center space-x-4 text-sm text-neutral-500 font-light mt-8">
          <span>By {blog.author}</span>
          <span>&mdash;</span>
          <span>{blog.date}</span>
        </div>
      </header>

      {/* Hero Image Section */}
      <section className="w-full h-[60vh] md:h-[70vh] relative mb-16 bg-neutral-100">
        <img 
          src={blog.heroImage} 
          alt={blog.title} 
          className="w-full h-full object-cover"
        />
        {/* Caption Overlay */}
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center md:justify-end md:pr-32">
          <div className="text-center md:text-right px-4">
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-2 drop-shadow-md">
              {blog.subtitle}
            </h2>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 mb-24">
        <div className="space-y-12 text-neutral-600 font-light leading-relaxed text-lg">
          {blog.sections.map((section, idx) => (
            <section key={idx} className="space-y-6">
              {section.title && (
                <h3 className="text-2xl font-serif text-primary mb-6 pt-4 border-t border-neutral-100">
                  {section.title}
                </h3>
              )}
              {section.image && (
                <div className="my-10">
                  <img 
                    src={section.image} 
                    alt={section.title} 
                    className="w-full aspect-[21/9] object-cover bg-neutral-100 mb-2"
                  />
                </div>
              )}
              {section.content.split('\n\n').map((paragraph, pIdx) => (
                <p key={pIdx} className="mb-4">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        {/* Share / Footer */}
        <div className="mt-16 pt-8 border-t border-neutral-200 text-center">
          <p className="text-sm font-serif italic text-neutral-400 mb-4">Share this article</p>
          <div className="flex justify-center space-x-6 text-primary">
            {/* Simple mock social icons */}
            <span className="cursor-pointer hover:text-secondary uppercase text-xs tracking-widest font-semibold">Instagram</span>
            <span className="cursor-pointer hover:text-secondary uppercase text-xs tracking-widest font-semibold">Facebook</span>
            <span className="cursor-pointer hover:text-secondary uppercase text-xs tracking-widest font-semibold">Pinterest</span>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="bg-neutral-50 py-20 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-serif text-primary text-center mb-16">
            Related Articles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MOCK_BLOGS.map((relatedBlog) => (
              <BlogCard key={relatedBlog.id} blog={relatedBlog} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogDetail;
