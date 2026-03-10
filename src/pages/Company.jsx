const Company = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      {/* Header */}
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif text-primary mb-6">Company Information</h1>
        <div className="w-24 h-[1px] bg-secondary mx-auto"></div>
      </header>

      {/* Quality Control Section */}
      <section className="mb-20">
        <h2 className="text-2xl font-serif text-primary mb-8 border-l-4 border-secondary pl-4">Quality Control</h2>
        
        <div className="space-y-6 text-neutral-600 font-light leading-relaxed">
          <p>
            SHUBH MAHALAXMI SALES has an integrated own program of quality control systems to ensure products are designed and produced to meet or beyond customer requirements. We have experienced workers to control the whole product making process. SHUBH MAHALAXMI SALES has already won the admiration of domestic and overseas clients for its advanced devices, high technology, and trendy designs.
          </p>
          <p>
            Superior Quality is the motto of our firm and we make incessant efforts to improvise it on a regular basis. This is the primary reason behind the sustenance and increasing numbers of our clients. Regular quality checks at every level right from the initial stage of product making till the attainment of final output in the form of finished product assures that all our attempts pay off and enable us to live up to the expectations of our valued clients.
          </p>
          <p>
            Our team checks the authenticity of procured raw material, polishing, finishing & beads to ensure that our range is flawless.
          </p>
        </div>
      </section>

      {/* Privacy Policy Section */}
      <section>
        <h2 className="text-2xl font-serif text-primary mb-8 border-l-4 border-secondary pl-4">Privacy Policy</h2>
        
        <div className="space-y-8 text-neutral-600 font-light leading-relaxed">
          <p>
            SHUBH MAHALAXMI SALES recognizes the importance of protecting the privacy of all information provided by visitors of this Website. We have created the following policy guidelines with a fundamental respect for our visitors’ right to privacy to guide our relationships with our visitors.
          </p>

          <div>
            <h3 className="text-lg font-medium text-primary mb-3">Information Collected By US</h3>
            <p>
              SHUBH MAHALAXMI SALES collects information about visitors during their registration for this Website, their participation in certain activities, including contests and market research; and through the use of visitor’s information. When visitors request pages from our server, our Web server automatically collects some information about the visitors, including their IP addresses. These addresses are used by computers on the network to send the requested pages to visitors.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-primary mb-3">What Information Do We Collect?</h3>
            <p>
              We collect information from visitors to this website in order to improve our offering for members and visitors. We collect your details when you email or telephone us with an enquiry or complete our online contact form.
            </p>
            <p className="mt-4">
              In addition to the above, we collect information automatically about your visit to our website. Please see our Cookies Section for more details.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-medium text-primary mb-3">Use Of Information</h3>
            <div className="space-y-4">
              <p>SHUBH MAHALAXMI SALES will not reveal any personal information that visitors provide to us to any third party without their permission.</p>
              <p>SHUBH MAHALAXMI SALES uses visitors’ IP addresses to help diagnose problems with our server and to administer the Website. We also use it to gather broad demographic information about our visitors in general. This information does not contain anything that can identify visitors personally. We may combine demographic information supplied by a subscriber at registration with site usage data to provide profiles, in aggregate form, about our visitors and their preferences in the content of the site and advertising. We may share this composite information with our advertisers to help them better understands our services, but SHUBH MAHALAXMI SALES does not give advertisers information about individual visitors.</p>
              <p>Using e-mail addresses provided at registration or otherwise, SHUBH MAHALAXMI SALES periodically sends out e-mail newsletters and promotional e-mail to our visitors about services and publications offered by this Website and its advertisers. Visitors can indicate that they do not wish to receive e-mail information from SHUBH MAHALAXMI SALES or its advertisers.</p>
              <p>This Website uses visitor’s information to deliver content specific to visitors’ interests and to honor their preferences. This information is used to assist us in creating a site that will serve the needs of our visitors.</p>
              <p>Upon request, SHUBH MAHALAXMI SALES will remove visitors (and their information) from our database or permit them to “opt-out” of any further e-mail newsletters or contact.</p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-primary mb-3">General</h3>
            <div className="space-y-4">
              <p>SHUBH MAHALAXMI SALES is not responsible for the content or the privacy policies of websites to which it may provide links or the websites of its advertisers.</p>
              <p>SHUBH MAHALAXMI SALES uses all reasonable precautions to keep the personal information disclosed to us secure and to disclose such information only to responsible third parties after permission from the visitor.</p>
            </div>
          </div>

          <div className="bg-neutral-50 p-6 border border-neutral-100 mt-8">
            <h3 className="text-lg font-medium text-primary mb-3">Questions</h3>
            <p className="mb-0">
              If you have any questions about our Privacy Policy, please e-mail your questions to us at <a href="mailto:info@mahalaxmifancymala.com" className="text-secondary hover:underline font-medium">info@mahalaxmifancymala.com</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Company;
