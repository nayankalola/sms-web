import BlogCard from '../components/BlogCard';

export const MOCK_BLOGS = [
  {
    id: 'lab-grown-diamonds',
    title: 'Lab-Grown Diamonds: Styling & Care for the Modern Indian Woman',
    excerpt: 'If jewellery had a reality check, lab-grown diamonds would be it. Real, pretty, and completely low-drama. They offer the same brilliance without the ethical concerns.',
    date: { day: '03', month: 'MAR' },
    image: 'https://images.pexels.com/photos/177332/pexels-photo-177332.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'womens-day-guide',
    title: 'The Women\'s Day Jewellery Guide Nobody Asked For, But Everybody Needed',
    excerpt: 'Beyoncé told us who runs the world. Legally Blonde proved that a woman can ace Harvard Law in pink. Inspector...',
    date: { day: '02', month: 'MAR' },
    image: 'https://images.pexels.com/photos/10983783/pexels-photo-10983783.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'gold-vs-silver',
    title: 'Gold vs Silver Jewellery: How to Choose What Suits You Best',
    excerpt: 'The great debate is always on - gold or silver? That\'s like asking, chai or coffee, Friends or Seinfeld, or...',
    date: { day: '01', month: 'MAR' },
    image: 'https://images.pexels.com/photos/1458867/pexels-photo-1458867.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'everyday-elegance',
    title: 'Everyday Elegance: Subtle Pieces for Office Wear',
    excerpt: 'Discover how to elevate your daily corporate look without going overboard. Minimalist rings and delicate chains are the secret to looking put together effortlessly.',
    date: { day: '28', month: 'FEB' },
    image: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'wedding-trousseau',
    title: 'Building Your Timeless Wedding Trousseau on a Modern Budget',
    excerpt: 'Getting married doesn\'t mean you need to buy heavy sets you will never wear again. Learn how to select versatile, statement pieces instead.',
    date: { day: '25', month: 'FEB' },
    image: 'https://images.pexels.com/photos/2735970/pexels-photo-2735970.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'colored-gemstones',
    title: 'The Rise of Colored Gemstones in Engagement Rings',
    excerpt: 'Move over, classic solitaires. Sapphires, emeralds, and rubies are taking center stage for modern Indian brides who want a pop of color and personality.',
    date: { day: '21', month: 'FEB' },
    image: 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'layering-necklaces',
    title: 'Mastering the Art of Layering Necklaces',
    excerpt: 'From chokers to long lariats, mastering the necklace stack is an art form. Here are three simple rules to ensure your layers never look messy.',
    date: { day: '18', month: 'FEB' },
    image: 'https://images.pexels.com/photos/1458867/pexels-photo-1458867.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'vintage-revival',
    title: 'Vintage Revival: Antique Designs Making a Comeback',
    excerpt: 'Heirloom-inspired temple jewellery and intricate filigree work are seeing a massive resurgence among Gen Z fashion enthusiasts.',
    date: { day: '14', month: 'FEB' },
    image: 'https://images.pexels.com/photos/10983783/pexels-photo-10983783.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'sustainable-jewellery',
    title: 'What Does Sustainable Jewellery Actually Mean?',
    excerpt: 'Breaking down the buzzwords. From recycled gold to conflict-free stones, here is what you need to look for when shopping consciously.',
    date: { day: '10', month: 'FEB' },
    image: 'https://images.pexels.com/photos/177332/pexels-photo-177332.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'caring-for-pearls',
    title: 'Preserving Perfection: How to Care for Your Pearls',
    excerpt: 'Pearls are delicate and require special attention. Never spray perfume directly on them, and always wipe them down after wearing.',
    date: { day: '05', month: 'FEB' },
    image: 'https://images.pexels.com/photos/1191531/pexels-photo-1191531.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

const BlogList = () => {
  return (
    <div className="w-full">
      {/* Header Section */}
      <section className="pt-12 pb-8 border-b border-neutral-200 text-center">
        <h1 className="text-3xl md:text-4xl font-sans font-light text-primary uppercase tracking-widest">
          Blogs
        </h1>
      </section>

      {/* Blog Grid Section */}
      <section className="pt-12 pb-24 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {MOCK_BLOGS.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default BlogList;
