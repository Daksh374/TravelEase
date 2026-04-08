import { Link } from 'react-router-dom';
import { Plane, Hotel, Bus, Sparkles, Shield, Clock, HeadphonesIcon, Star, ArrowRight, MapPin, TrendingUp } from 'lucide-react';
import SearchBar from '../components/search/SearchBar';
import { useDispatch } from 'react-redux';
import { setSearchType } from '../store/searchSlice';

const destinations = [
  { name: 'Goa', country: 'India', emoji: '🏖️', price: '₹3,499', tag: 'Beaches' },
  { name: 'Kashmir', country: 'India', emoji: '🏔️', price: '₹5,999', tag: 'Mountains' },
  { name: 'Rajasthan', country: 'India', emoji: '🏰', price: '₹4,299', tag: 'Heritage' },
  { name: 'Kerala', country: 'India', emoji: '🌴', price: '₹3,799', tag: 'Backwaters' },
  { name: 'Manali', country: 'India', emoji: '⛷️', price: '₹4,499', tag: 'Adventure' },
  { name: 'Andaman', country: 'India', emoji: '🐠', price: '₹6,299', tag: 'Islands' },
];

const features = [
  { icon: Shield, title: 'Secure Booking', desc: 'All payments encrypted & protected', color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  { icon: Clock, title: 'Instant Confirmation', desc: 'Get e-tickets right after payment', color: 'text-blue-400', bg: 'bg-blue-400/10' },
  { icon: HeadphonesIcon, title: '24/7 Support', desc: 'Round-the-clock travel assistance', color: 'text-purple-400', bg: 'bg-purple-400/10' },
  { icon: TrendingUp, title: 'Best Prices', desc: 'Price match guarantee on all bookings', color: 'text-amber-400', bg: 'bg-amber-400/10' },
];

const stats = [
  { value: '10M+', label: 'Happy Travelers' },
  { value: '500+', label: 'Destinations' },
  { value: '4.9★', label: 'App Rating' },
  { value: '₹50Cr+', label: 'Saved by Users' },
];

const Home = () => {
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1A2744] to-[#0F172A] pt-16 pb-32">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#1A56DB]/15 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#FF6B35]/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#1A56DB]/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Badge */}
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#1A56DB]/20 border border-[#1A56DB]/40 rounded-full text-sm text-[#1A56DB] font-medium">
              <Sparkles size={14} />
              AI-Powered Travel Planning is Here
            </span>
          </div>

          {/* Heading */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
              Travel Smarter,
              <br />
              <span className="bg-gradient-to-r from-[#1A56DB] via-purple-400 to-[#FF6B35] bg-clip-text text-transparent">
                Live Bolder
              </span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Book flights, hotels & buses in seconds. Let AI plan your perfect itinerary while you focus on making memories.
            </p>
          </div>

          {/* Type Selector Quick Buttons */}
          <div className="flex justify-center gap-3 mb-8">
            {[
              { id: 'flights', icon: Plane, label: 'Flights' },
              { id: 'hotels', icon: Hotel, label: 'Hotels' },
              { id: 'buses', icon: Bus, label: 'Buses' },
            ].map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => dispatch(setSearchType(id))}
                className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-[#1A56DB]/20 border border-white/10 hover:border-[#1A56DB]/40 rounded-xl text-sm font-medium text-slate-300 hover:text-white transition-all"
              >
                <Icon size={15} />
                {label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <SearchBar />
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="glass p-6 text-center">
              <p className="text-3xl font-black text-white mb-1">{value}</p>
              <p className="text-slate-400 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-[#FF6B35] text-sm font-semibold mb-1 uppercase tracking-wider">Explore</p>
            <h2 className="section-title">Popular Destinations</h2>
          </div>
          <Link to="/search?type=flights" className="flex items-center gap-2 text-[#1A56DB] text-sm font-medium hover:gap-3 transition-all">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {destinations.map((dest) => (
            <Link
              key={dest.name}
              to={`/search?type=flights&to=${dest.name}`}
              className="card-hover p-4 text-center group cursor-pointer"
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{dest.emoji}</div>
              <div className="flex items-center justify-center gap-1 mb-1">
                <MapPin size={11} className="text-slate-500" />
                <span className="text-xs text-slate-500">{dest.country}</span>
              </div>
              <p className="font-bold text-white text-sm">{dest.name}</p>
              <span className="text-xs text-[#FF6B35] font-medium">{dest.tag}</span>
              <p className="text-xs text-slate-400 mt-2">from {dest.price}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center mb-12">
          <p className="text-[#FF6B35] text-sm font-semibold mb-1 uppercase tracking-wider">Why TravelEase</p>
          <h2 className="section-title">Travel with Confidence</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc, color, bg }) => (
            <div key={title} className="card-hover p-6">
              <div className={`w-12 h-12 ${bg} rounded-2xl flex items-center justify-center mb-4`}>
                <Icon size={22} className={color} />
              </div>
              <h3 className="font-bold text-white mb-2">{title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AI Planner CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#1A56DB] to-[#1447B8] p-10 md:p-16 text-center">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptNiA2djZoNnYtNmgtNnptLTEyIDB2NmgtNnYtNmg2em0wLTZ2Nmg2di02aC02em0tNiA2di02aC02djZoNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-white text-sm font-medium mb-6">
              <Sparkles size={16} className="text-amber-300" />
              Powered by AI
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
              Let AI Plan Your
              <br />
              Dream Trip ✨
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-lg mx-auto">
              Tell us your destination, budget & interests — get a personalized day-by-day itinerary in seconds.
            </p>
            <Link to="/trip-planner" className="inline-flex items-center gap-3 bg-[#FF6B35] hover:bg-[#E55A24] text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105 active:scale-95">
              <Sparkles size={20} />
              Try AI Trip Planner
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 pb-8">
        <div className="text-center mb-12">
          <p className="text-[#FF6B35] text-sm font-semibold mb-1 uppercase tracking-wider">Reviews</p>
          <h2 className="section-title">Loved by Travelers</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Priya Sharma', location: 'Mumbai', text: 'Booked my entire Goa trip in under 5 minutes. The AI planner is mind-blowing!', rating: 5, avatar: '👩' },
            { name: 'Rahul Verma', location: 'Delhi', text: 'Best prices I have found online. Instant confirmation and excellent customer support.', rating: 5, avatar: '👨' },
            { name: 'Ananya Singh', location: 'Bangalore', text: 'The seat selection UI is so smooth. Booked 3 trips now and never going back!', rating: 4, avatar: '👩‍💼' },
          ].map((t) => (
            <div key={t.name} className="card-hover p-6">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-5">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#334155] rounded-full flex items-center justify-center text-xl">{t.avatar}</div>
                <div>
                  <p className="font-semibold text-white text-sm">{t.name}</p>
                  <p className="text-xs text-slate-500 flex items-center gap-1"><MapPin size={10} />{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
