import { Link } from 'react-router-dom';
import { Plane, Mail, Phone, MapPin, Globe, Share2, Link2, Rss } from 'lucide-react';

const Footer = () => (
  <footer className="bg-[#0A1628] border-t border-[#1E293B] mt-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <Link to="/" className="flex items-center gap-2 mb-5">
            <div className="w-9 h-9 bg-gradient-to-br from-[#1A56DB] to-[#FF6B35] rounded-xl flex items-center justify-center">
              <Plane size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold text-white">Travel<span className="text-[#FF6B35]">Ease</span></span>
          </Link>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            Your one-stop destination for flights, hotels, and buses. Travel smarter with AI-powered trip planning.
          </p>
          <div className="flex gap-3">
            {[Globe, Share2, Link2, Rss].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 bg-[#1E293B] border border-[#334155] rounded-xl flex items-center justify-center text-slate-400 hover:text-[#1A56DB] hover:border-[#1A56DB]/50 transition-all">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-white font-semibold mb-5">Quick Links</h4>
          <ul className="space-y-3">
            {['Home', 'Flights', 'Hotels', 'Buses', 'AI Trip Planner'].map((item) => (
              <li key={item}>
                <Link to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                  className="text-slate-400 text-sm hover:text-white transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-white font-semibold mb-5">Support</h4>
          <ul className="space-y-3">
            {['Help Center', 'Cancellation Policy', 'Refund Policy', 'Privacy Policy', 'Terms of Service'].map((item) => (
              <li key={item}>
                <a href="#" className="text-slate-400 text-sm hover:text-white transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-5">Contact Us</h4>
          <ul className="space-y-4">
            {[
              { icon: MapPin, text: 'Gurugram' },
              { icon: Phone, text: '+91 7011820076' },
              { icon: Mail, text: 'support@travelease.in' },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <Icon size={16} className="text-[#1A56DB] mt-0.5 flex-shrink-0" />
                <span className="text-slate-400 text-sm">{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
    <div className="border-t border-[#1E293B] py-6">
      <p className="text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} TravelEase. All rights reserved. Built with ❤️ in India.
      </p>
    </div>
  </footer>
);

export default Footer;
