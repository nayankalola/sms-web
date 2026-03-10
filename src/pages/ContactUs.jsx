import { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const ContactUs = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 bg-[#F9F9F9]">
        <div className="max-w-md w-full bg-white p-12 text-center shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-neutral-100 flex flex-col items-center rounded-[2rem]">
          <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center mb-8 border border-neutral-100">
            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-serif mb-6 tracking-tight text-primary">Message Received</h2>
          <p className="text-neutral-500 font-light text-[13px] tracking-wide leading-relaxed mb-10">
            Thank you for reaching out to Shubh Mahalaxmi. Our team has received your inquiry and will be in touch shortly.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="text-[10px] uppercase tracking-[0.4em] font-bold border-b border-secondary pb-2 text-primary hover:text-secondary hover:border-secondary transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9F9F9] pt-32 pb-24 px-6 lg:px-12 overflow-hidden">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

        {/* Left Side: Info */}
        <div className="flex flex-col space-y-12">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-serif tracking-tight leading-tight text-primary">
              Let's Create <br /> Something Beautiful
            </h1>
            <p className="text-neutral-500 font-light text-lg tracking-wide max-w-lg">
              Have a specific requirement or a wholesale inquiry? Our team of experts is ready to assist you.
            </p>
          </div>

          <div className="space-y-6">
            {/* Call Us Card */}
            <div className="bg-white p-8 rounded-[2rem] flex items-center space-x-6 border border-neutral-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] transition-all group">
              <div className="w-14 h-14 bg-neutral-50 rounded-full flex items-center justify-center border border-neutral-100 group-hover:bg-secondary transition-colors duration-500">
                <Phone size={24} className="text-primary group-hover:text-white transition-colors duration-500" strokeWidth={1} />
              </div>
              <div>
                <h3 className="text-lg font-serif mb-1 uppercase tracking-wider text-primary">Call Us</h3>
                <p className="text-secondary font-bold text-sm">+91 7405045418 / +91 9374103408</p>
                <p className="text-neutral-400 text-[10px] uppercase tracking-widest mt-1">Mon-Sat, 10am-8pm</p>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-white p-8 rounded-[2rem] flex items-center space-x-6 border border-neutral-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.05)] transition-all group">
              <div className="w-14 h-14 bg-neutral-50 rounded-full flex items-center justify-center border border-neutral-100 group-hover:bg-secondary transition-colors duration-500">
                <Mail size={24} className="text-primary group-hover:text-white transition-colors duration-500" strokeWidth={1} />
              </div>
              <div>
                <h3 className="text-lg font-serif mb-1 uppercase tracking-wider text-primary">Email</h3>
                <p className="text-secondary font-bold text-sm">shubhmahalaxmisales24@gmail.com</p>
                <p className="text-neutral-400 text-[10px] uppercase tracking-widest mt-1">24/7 Support</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Form Card */}
        <div className="bg-white p-8 md:p-16 rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.04)] border border-neutral-100 relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          <form className="space-y-10 relative z-10" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-400 ml-4">Full Name</label>
                <input
                  type="text"
                  className="w-full bg-neutral-50 rounded-2xl px-6 py-4 text-sm font-light focus:outline-none focus:ring-1 focus:ring-secondary/20 transition-all border border-transparent focus:border-secondary/10"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-400 ml-4">Email Address</label>
                <input
                  type="email"
                  className="w-full bg-neutral-50 rounded-2xl px-6 py-4 text-sm font-light focus:outline-none focus:ring-1 focus:ring-secondary/20 transition-all border border-transparent focus:border-secondary/10"
                  placeholder="hello@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-400 ml-4">Mobile Number</label>
              <input
                type="tel"
                className="w-full bg-neutral-50 rounded-2xl px-6 py-4 text-sm font-light focus:outline-none focus:ring-1 focus:ring-secondary/20 transition-all border border-transparent focus:border-secondary/10"
                placeholder="+91 00000 00000"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-400 ml-4">Your Message</label>
              <textarea
                rows={5}
                className="w-full bg-neutral-50 rounded-[2rem] px-6 py-6 text-sm font-light focus:outline-none focus:ring-1 focus:ring-secondary/20 transition-all border border-transparent focus:border-secondary/10 resize-none"
                placeholder="Share your requirements with us..."
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-5 bg-primary text-white text-[11px] uppercase tracking-[0.4em] font-bold rounded-2xl hover:bg-secondary transition-all duration-500 shadow-xl shadow-primary/10"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
