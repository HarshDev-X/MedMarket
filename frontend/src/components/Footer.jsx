
import { Link } from 'react-router-dom';
import { Pill, Play, Smartphone } from 'lucide-react';

const Footer = () => {
  const linkCls = "hover:text-lime-accent transition";
  const headingCls = "font-semibold text-white mb-4 text-base";

  const whatsappMessage = encodeURIComponent(
    "Hello Harsh! 👋 I visited MedMarket and need some assistance. Could you please help me?"
  );

  const whatsappLink = `https://wa.me/918923356413?text=${whatsappMessage}`;

  const socialLinks = [
    {
      label: 'IG',
      name: 'Instagram',
      url: 'https://www.instagram.com/its.mr__verma__ji_0047/',
    },
    {
      label: 'WA',
      name: 'WhatsApp',
      url: whatsappLink,
    },
    {
      label: 'X',
      name: 'X',
      url: '#',
    },
    {
      label: 'IN',
      name: 'LinkedIn',
      url: '#',
    },
  ];

  return (
    <footer className="mt-auto font-sans px-3 sm:px-6 lg:px-8 pb-4 pt-12">
      <div className="max-w-7xl mx-auto bg-brand-800 rounded-[28px] px-6 sm:px-10 lg:px-14 pt-14 pb-8 text-brand-100/80 relative overflow-hidden">
        <div className="absolute -top-40 -left-24 w-[420px] h-[420px] bg-brand-600/40 rounded-full blur-3xl pointer-events-none" />

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

          {/* Column 1: Company Info */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="bg-lime-accent p-1.5 rounded-lg">
                <Pill className="w-5 h-5 text-brand-800" />
              </div>
              <span className="text-white font-extrabold text-xl tracking-tight">
                MedMarket<span className="text-lime-accent">.</span>
              </span>
            </Link>

            <h3 className={headingCls}>Company</h3>
            <ul className="space-y-3 text-sm">
  	    <li><Link to="/about" className={linkCls}>About Us</Link></li>
            <li><Link to="/health-articles" className={linkCls}>Health Articles</Link></li>
 	    <li><Link to="/diseases" className={linkCls}>Diseases & Health Conditions</Link></li>
 	    <li><Link to="/generic-medicines" className={linkCls}>Understanding Generic Medicines</Link></li>
  	    <li><Link to="/brands" className={linkCls}>All Brands</Link></li>
  	    <li><Link to="/faq" className={linkCls}>FAQ & Help</Link></li>
	  </ul>
          </div>

          {/* Column 2: Social & Legal */}
          <div>
            <h3 className={headingCls}>Social</h3>

            <div className="flex gap-3 mb-8">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 text-white rounded-full flex items-center justify-center hover:bg-lime-accent hover:text-brand-900 transition font-bold text-sm"
                >
                  {social.label}
                </a>
              ))}
            </div>

            <h3 className={headingCls}>Legal</h3>
            <ul className="space-y-3 text-sm">
  	    <li><Link to="/terms" className={linkCls}>Terms & Conditions</Link></li>
  	    <li><Link to="/privacy" className={linkCls}>Privacy Policy</Link></li>
 	    <li><Link to="/editorial-policy" className={linkCls}>Editorial Policy</Link></li>
  	    <li><Link to="/returns" className={linkCls}>Returns & Cancellations</Link></li>
  	    <li><Link to="/price-guarantee" className={linkCls}>Lowest Price Guarantee T&C</Link></li>
            </ul>
          </div>

          {/* Column 3: Subscribe & Address */}
          <div>
            <h3 className={headingCls}>Subscribe</h3>
            <p className="text-sm mb-4 leading-relaxed">
              Claim your complimentary health tips subscription and stay updated on our promotions.
            </p>

            <div className="flex mb-8 bg-white rounded-full p-1">
              <input
                type="email"
                placeholder="Enter your email ID"
                className="w-full px-4 bg-transparent outline-none text-sm text-slate-800 placeholder-slate-400"
              />
              <button className="bg-lime-accent text-brand-900 px-5 py-2 rounded-full font-bold text-sm hover:bg-lime-accent-dark transition">
                Subscribe
              </button>
            </div>

            <h3 className="font-semibold text-white mb-3 text-base">
              Registered Office Address
            </h3>
            <p className="text-sm leading-relaxed mb-4">
              MedMarket Solutions Private Limited<br />
              Software Technology Park, Sector 62,<br />
              Noida, Uttar Pradesh, India, 201309.
            </p>

            <h3 className="font-semibold text-white mb-2 text-base">
              Grievance Officer
            </h3>
            <div className="text-sm">
              <p>Name: Harsh Verma</p>
              <p>
                Email:{' '}
                <a
                  href="mailto:aiwithharshverma@gmail.com"
                  className="text-lime-accent hover:underline"
                >
                  aiwithharshverma@gmail.com
                </a>
              </p>
            </div>
          </div>

          {/* Column 4: App Download & Contact */}
          <div>
            <h3 className={headingCls}>Download MedMarket App</h3>
            <p className="text-sm mb-4 leading-relaxed">
              Manage your health with ease. Download our app now and start taking control of your health.
            </p>

            <div className="flex gap-3 mb-8">
              <button className="flex items-center gap-2 bg-white/10 border border-white/10 text-white px-3 py-2 rounded-xl hover:bg-white/20 transition flex-1">
                <Play className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-[9px] uppercase leading-none text-brand-100/70">
                    Get it on
                  </div>
                  <div className="text-sm font-bold leading-none mt-1">
                    Google Play
                  </div>
                </div>
              </button>

              <button className="flex items-center gap-2 bg-white/10 border border-white/10 text-white px-3 py-2 rounded-xl hover:bg-white/20 transition flex-1">
                <Smartphone className="w-6 h-6" />
                <div className="text-left">
                  <div className="text-[9px] uppercase leading-none text-brand-100/70">
                    Download on the
                  </div>
                  <div className="text-sm font-bold leading-none mt-1">
                    App Store
                  </div>
                </div>
              </button>
            </div>

            <h3 className={headingCls}>Contact Us</h3>
            <p className="text-sm mb-4 leading-relaxed">
              Our customer representative team is available 7 days a week from 8:00 am - 10:00 pm.
            </p>

            <div className="space-y-2 text-sm font-semibold text-white">
              <p className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span>Support:</span>
                <a
                  href="mailto:aiwithharshverma@gmail.com"
                  className="text-lime-accent font-medium hover:underline"
                >
                  aiwithharshverma@gmail.com
                </a>
              </p>

              <p className="flex justify-between">
                <span>Phone:</span>
                <a
                  href="tel:+918923356413"
                  className="font-medium text-lime-accent hover:underline"
                >
                  +91 8923356413
                </a>
              </p>

              <p className="pt-2">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full bg-green-600 hover:bg-green-700 text-white rounded-full px-4 py-2 transition"
                >
                  Chat with us on WhatsApp
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs text-brand-100/60 text-center md:text-left max-w-2xl">
            © 2026 - MedMarket. All rights reserved. Our content is for informational purposes only.{' '}
            <a href="#" className="underline hover:text-white">
              See additional information
            </a>.
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-brand-100/60 mr-2">
              Our Payment Partners
            </span>
            <div className="flex gap-2">
              <span className="px-2.5 py-1 bg-white rounded text-[10px] font-black text-blue-800">VISA</span>
              <span className="px-2.5 py-1 bg-white rounded text-[10px] font-black text-red-600">MasterCard</span>
              <span className="px-2.5 py-1 bg-white rounded text-[10px] font-black text-slate-800">UPI</span>
              <span className="px-2.5 py-1 bg-white rounded text-[10px] font-black text-sky-600">Paytm</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
