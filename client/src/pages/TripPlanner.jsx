import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import {
  Sparkles, MapPin, Clock, DollarSign, Heart, Loader2, Sun, Sunset, Moon,
  Utensils, Lightbulb, Package, ChevronDown, ChevronUp, AlertCircle
} from 'lucide-react';

const TripPlanner = () => {
  const { user } = useSelector((s) => s.auth);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    destination: '',
    days: 5,
    budget: 'moderate',
    interests: [],
    travelStyle: 'balanced',
  });
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [expandedDay, setExpandedDay] = useState(null);

  const interestOptions = ['Sightseeing', 'Food & Cuisine', 'Adventure', 'Culture', 'Shopping', 'Beaches', 'Nightlife', 'Nature', 'History', 'Art'];
  const budgetOptions = [
    { val: 'budget', label: 'Budget', icon: '💰', desc: 'Under ₹5,000/day' },
    { val: 'moderate', label: 'Moderate', icon: '💳', desc: '₹5,000–15,000/day' },
    { val: 'luxury', label: 'Luxury', icon: '💎', desc: '₹15,000+/day' },
  ];
  const styleOptions = ['balanced', 'relaxed', 'intensive', 'adventure'];

  const toggleInterest = (interest) => {
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(interest)
        ? f.interests.filter((i) => i !== interest)
        : [...f.interests, interest],
    }));
  };

  const handleGenerate = async () => {
    if (!user) { toast.error('Please login to use AI Trip Planner'); navigate('/login'); return; }
    if (!form.destination) { toast.error('Please enter a destination'); return; }
    setLoading(true);
    setItinerary(null);
    try {
      const { data } = await api.post('/ai/trip-planner', {
        destination: form.destination,
        days: form.days,
        budget: form.budget,
        interests: form.interests.join(', '),
        travelStyle: form.travelStyle,
      });
      setItinerary(data.data);
      setExpandedDay(1);
      toast.success('Your itinerary is ready! ✨');
    } catch (err) {
      const msg = err.response?.data?.message || 'AI service error';
      if (msg.includes('not configured')) {
        toast.error('Add GROQ_API_KEY to server/.env to enable AI features', { duration: 5000 });
      } else {
        toast.error(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const periodIcon = { morning: <Sun size={16} className="text-amber-400" />, afternoon: <Sunset size={16} className="text-orange-400" />, evening: <Moon size={16} className="text-indigo-400" /> };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF6B35]/10 border border-[#FF6B35]/30 rounded-full text-sm text-[#FF6B35] font-medium mb-6">
          <Sparkles size={14} /> Powered by AI
        </div>
        <h1 className="text-5xl font-black text-white mb-4">
          AI Trip Planner ✨
        </h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          Tell us about your dream trip and get a personalized day-by-day itinerary crafted by AI.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form Panel */}
        <div className="lg:col-span-2">
          <div className="card p-6 space-y-6 sticky top-20">
            {/* Destination */}
            <div>
              <label className="label"><MapPin size={12} className="inline" /> Destination</label>
              <div className="relative">
                <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input className="input-field pl-9" placeholder="e.g., Goa, Paris, Tokyo..."
                  value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })}
                />
              </div>
            </div>

            {/* Days */}
            <div>
              <label className="label"><Clock size={12} className="inline" /> Trip Duration: {form.days} days</label>
              <input type="range" min={1} max={15} step={1} className="w-full accent-[#1A56DB]"
                value={form.days} onChange={(e) => setForm({ ...form, days: +e.target.value })} />
              <div className="flex justify-between text-xs text-slate-500 mt-1">
                <span>1 day</span><span>15 days</span>
              </div>
            </div>

            {/* Budget */}
            <div>
              <label className="label"><DollarSign size={12} className="inline" /> Budget</label>
              <div className="grid grid-cols-3 gap-2">
                {budgetOptions.map((b) => (
                  <button key={b.val} onClick={() => setForm({ ...form, budget: b.val })}
                    className={`p-3 rounded-xl border-2 text-center transition-all ${
                      form.budget === b.val
                        ? 'border-[#1A56DB] bg-[#1A56DB]/10'
                        : 'border-[#334155] hover:border-[#1A56DB]/40'
                    }`}>
                    <div className="text-xl mb-1">{b.icon}</div>
                    <div className="text-xs font-semibold text-white">{b.label}</div>
                    <div className="text-xs text-slate-500">{b.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Travel Style */}
            <div>
              <label className="label">Travel Style</label>
              <div className="flex flex-wrap gap-2">
                {styleOptions.map((s) => (
                  <button key={s} onClick={() => setForm({ ...form, travelStyle: s })}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border capitalize transition-all ${
                      form.travelStyle === s ? 'bg-[#1A56DB]/20 border-[#1A56DB]/60 text-[#1A56DB]' : 'border-[#334155] text-slate-400 hover:border-[#334155]/80'
                    }`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div>
              <label className="label"><Heart size={12} className="inline" /> Interests (select multiple)</label>
              <div className="flex flex-wrap gap-2">
                {interestOptions.map((interest) => (
                  <button key={interest} onClick={() => toggleInterest(interest)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                      form.interests.includes(interest) ? 'bg-[#FF6B35]/20 border-[#FF6B35]/60 text-[#FF6B35]' : 'border-[#334155] text-slate-400 hover:border-[#334155]/80'
                    }`}>
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="btn-accent w-full flex items-center justify-center gap-2 py-4 text-base disabled:opacity-60"
            >
              {loading ? (
                <><Loader2 size={18} className="animate-spin" /> Generating your trip...</>
              ) : (
                <><Sparkles size={18} /> Generate Itinerary</>
              )}
            </button>

            {!user && (
              <div className="flex items-center gap-2 p-3 bg-amber-400/5 border border-amber-400/20 rounded-xl">
                <AlertCircle size={16} className="text-amber-400 flex-shrink-0" />
                <p className="text-xs text-amber-200/80">Login required to generate itinerary</p>
              </div>
            )}
          </div>
        </div>

        {/* Itinerary Output */}
        <div className="lg:col-span-3">
          {loading && (
            <div className="card p-16 text-center">
              <Loader2 size={48} className="text-[#1A56DB] mx-auto mb-4 animate-spin" />
              <h3 className="text-xl font-bold text-white mb-2">Crafting your perfect trip...</h3>
              <p className="text-slate-400">Our AI is planning your {form.days}-day adventure in {form.destination || 'your chosen destination'}</p>
            </div>
          )}

          {!loading && !itinerary && (
            <div className="card p-16 text-center">
              <div className="text-6xl mb-6">🗺️</div>
              <h3 className="text-2xl font-bold text-white mb-3">Your itinerary will appear here</h3>
              <p className="text-slate-400 max-w-sm mx-auto">Fill in your trip details and click "Generate Itinerary" to get started.</p>
            </div>
          )}

          {itinerary && (
            <div className="space-y-6">
              {/* Summary */}
              <div className="card p-6">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <h2 className="text-3xl font-black text-white mb-1">{itinerary.destination}</h2>
                    <p className="text-slate-400">{itinerary.totalDays}-day itinerary</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-400">Est. Budget</p>
                    <p className="text-xl font-bold text-[#FF6B35]">{itinerary.estimatedBudget}</p>
                  </div>
                </div>
                {itinerary.bestTimeToVisit && (
                  <p className="text-sm text-slate-400 mt-4 pt-4 border-t border-[#334155]">
                    🗓️ <strong className="text-white">Best time to visit:</strong> {itinerary.bestTimeToVisit}
                  </p>
                )}
                {itinerary.highlights?.length > 0 && (
                  <div className="mt-4 flex gap-2 flex-wrap">
                    {itinerary.highlights.map((h, i) => (
                      <span key={i} className="badge bg-[#1A56DB]/15 text-[#1A56DB] text-xs px-3 py-1.5">✦ {h}</span>
                    ))}
                  </div>
                )}
              </div>

              {/* Day-by-Day */}
              {itinerary.days?.map((day) => (
                <div key={day.day} className="card overflow-hidden">
                  <button
                    className="w-full flex items-center justify-between p-5 hover:bg-white/5 transition-colors"
                    onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#1A56DB] to-[#FF6B35] rounded-xl flex items-center justify-center text-white font-black text-sm flex-shrink-0">
                        {day.day}
                      </div>
                      <div className="text-left">
                        <p className="font-bold text-white">Day {day.day}</p>
                        <p className="text-sm text-slate-400">{day.theme}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {day.estimatedCost && <span className="text-sm text-[#FF6B35] font-medium">{day.estimatedCost}</span>}
                      {expandedDay === day.day ? (
                        <ChevronUp size={18} className="text-slate-400" />
                      ) : (
                        <ChevronDown size={18} className="text-slate-400" />
                      )}
                    </div>
                  </button>

                  {expandedDay === day.day && (
                    <div className="border-t border-[#334155] p-5 space-y-5">
                      {['morning', 'afternoon', 'evening'].map((period) => {
                        const p = day[period];
                        if (!p) return null;
                        return (
                          <div key={period} className="flex gap-4">
                            <div className="flex-shrink-0 mt-0.5">{periodIcon[period]}</div>
                            <div className="flex-1">
                              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 capitalize mb-2">{period}</p>
                              <div className="bg-[#334155]/20 rounded-xl p-4">
                                <p className="font-semibold text-white mb-1">{p.activity}</p>
                                {p.location && <p className="text-sm text-[#1A56DB] mb-2 flex items-center gap-1"><MapPin size={12} />{p.location}</p>}
                                {p.duration && <p className="text-xs text-slate-500 mb-2">⏱ {p.duration}</p>}
                                {p.tips && <p className="text-xs text-slate-400 italic">💡 {p.tips}</p>}
                              </div>
                            </div>
                          </div>
                        );
                      })}

                      {day.meals && (
                        <div className="flex gap-4">
                          <Utensils size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Meals</p>
                            <div className="grid grid-cols-3 gap-2">
                              {['breakfast', 'lunch', 'dinner'].map((m) => day.meals[m] && (
                                <div key={m} className="bg-[#334155]/20 rounded-lg p-3">
                                  <p className="text-xs text-slate-500 capitalize mb-1">{m}</p>
                                  <p className="text-xs text-white">{day.meals[m]}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {/* Packing & Tips */}
              {(itinerary.packingList?.length > 0 || itinerary.localTips?.length > 0) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {itinerary.packingList?.length > 0 && (
                    <div className="card p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <Package size={18} className="text-[#FF6B35]" />
                        <h3 className="font-bold text-white">Packing List</h3>
                      </div>
                      <ul className="space-y-2">
                        {itinerary.packingList.map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-slate-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35] flex-shrink-0" /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {itinerary.localTips?.length > 0 && (
                    <div className="card p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <Lightbulb size={18} className="text-amber-400" />
                        <h3 className="font-bold text-white">Local Tips</h3>
                      </div>
                      <ul className="space-y-2">
                        {itinerary.localTips.map((tip, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0 mt-1.5" /> {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TripPlanner;
