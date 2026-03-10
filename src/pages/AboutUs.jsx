const AboutUs = () => {
  return (
    <div className="bg-white">
      {/* Hero Section: The Narrative Header */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.pexels.com/photos/1458867/pexels-photo-1458867.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Jewelcca Luxury Background"
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
          />
          <div className="absolute inset-0 bg-primary/10 backdrop-blur-[2px]"></div>
        </div>
        <div className="relative z-10 text-center px-6">
          <span className="text-[11px] uppercase tracking-[0.6em] text-white opacity-80 mb-6 block font-bold">The Narrative</span>
          <h1 className="text-6xl md:text-8xl font-serif text-white tracking-tighter leading-tight drop-shadow-2xl">
            Our Story.
          </h1>
        </div>
      </section>

      {/* Heritage Section: Alternating Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-10 order-2 lg:order-1">
            <div className="space-y-4">
              <span className="text-secondary text-[10px] uppercase tracking-[0.4em] font-bold">Est. 2004</span>
              <h2 className="text-4xl md:text-5xl font-serif text-primary leading-tight">A Legacy of <br /> Craftsmanship</h2>
            </div>
            <div className="space-y-6 text-neutral-500 font-light leading-relaxed text-lg">
              <p>
                Experience the pinnacle of luxury with Jewelcca's curated collection of fine imitation jewellery. Since 2004, at the corner of trade and tradition, our family has worked with a singular focus: to redefine the artificial jewellery experience.
              </p>
              <p>
                We believe that jewellery is more than an accessory; it is a personal statement of elegance. Every piece in our collection is curated with a heart for design and a commitment to extraordinary service that lasts a lifetime.
              </p>
            </div>
          </div>
          <div className="relative order-1 lg:order-2">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10">
              <img
                src="https://images.pexels.com/photos/2085118/pexels-photo-2085118.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Jewelcca Heritage"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute top-10 -right-10 w-full h-full border border-neutral-100 rounded-[3rem] -z-10 bg-[#F9F9F9]"></div>
          </div>
        </div>
      </section>

      {/* Workshop Section: Dark/Moody Inversion */}
      <section className="bg-primary text-white py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="aspect-[16/10] lg:aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/4354613/pexels-photo-4354613.jpeg?_gl=1*1y28tm3*_ga*MTUwNzg5NzM3Mi4xNzczMDYxNTY4*_ga_8JE65Q40S6*czE3NzMwNjE1NjckbzEkZzEkdDE3NzMwNjE4NDMkajkkbDAkaDA."
                alt="The Artisan Workshop"
                className="w-full h-full object-cover opacity-80"
              />
            </div>
            <div className="space-y-10">
              <div className="space-y-4">
                <span className="text-secondary text-[10px] uppercase tracking-[0.4em] font-bold">Atelier Jewelcca</span>
                <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">The Artisan's <br /> Touch</h2>
              </div>
              <div className="space-y-6 text-neutral-400 font-light leading-relaxed text-lg">
                <p>
                  At Jewelcca, we are designers at heart. Every piece is handcrafted in our Rajkot workshop, blending traditional metalwork with innovative, modern aesthetics. We avoid mass-produced designs, choosing instead to create individual pieces that reflect our clients' distinctive tastes.
                </p>
                <p>
                  Our workshop is a sanctuary for Solitaire craftsmanship, where metal meets imagination to create unique, exclusive pieces that perfectly complement your most significant moments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founders & Philosophy */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-32">
        <div className="text-center mb-20 space-y-4">
          <span className="text-secondary text-[10px] uppercase tracking-[0.4em] font-bold">The Visionaries</span>
          <h2 className="text-4xl font-serif text-primary">Our Philosophy</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
          <div className="bg-neutral-50 p-12 rounded-[2.5rem] border border-neutral-100 space-y-8">
            <h3 className="text-2xl font-serif text-primary">The Founders</h3>
            <p className="text-neutral-500 font-light leading-relaxed">
              Mr. Yashvant Thakkar and Mr. Hetang Thakkar, the visionaries behind Jewelcca, bring over 19 years of profound knowledge in metalwork and jewellery design. Their journey began with a desire to transform traditional patterns into individual pieces as unique as their owners.
            </p>
          </div>
          <div className="bg-neutral-50 p-12 rounded-[2.5rem] border border-neutral-100 space-y-8">
            <h3 className="text-2xl font-serif text-primary">Our Promise</h3>
            <p className="text-neutral-500 font-light leading-relaxed">
              Serving both our heritage clients and new collectors with the highest level of transparency. We welcome your suggestions and aim for 'Customer Satisfaction' as the ultimate priority of our policy.
            </p>
          </div>
        </div>

        {/* Vision Statement: High-End Quote */}
        <div className="relative py-20 px-12 bg-secondary/5 rounded-[4rem] border border-secondary/10 text-center overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 text-9xl text-secondary/10 font-serif leading-none italic">
            "
          </div>
          <p className="text-2xl md:text-3xl font-serif text-primary italic max-w-4xl mx-auto leading-relaxed relative z-10">
            To become a pioneer innovator in the Artificial Jewellery segment, combining transparency and professionalism to make premium quality jewellery a personal luxury for everyone.
          </p>
          <div className="mt-10 h-[1px] w-24 bg-secondary mx-auto"></div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
