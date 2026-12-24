```react
import React, { useState } from 'react';
import { Sparkles, Globe, Plus, BarChart3, Lock, Phone, MessageCircle, CheckCircle, Trash2 } from 'lucide-react';

const INITIAL_ADS = [
  {
    id: 1,
    businessName: 'Mikocheni Coffee House',
    title: 'Ofa ya Asubuhi: Kahawa & Vitafunio',
    description: 'Punguzo la 20% kwa oda zote kabla ya saa 5 asubuhi.',
    location: 'Dar es Salaam, Tanzania',
    phone: '255711223344',
    imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=70',
    status: 'active',
  },
  {
    id: 2,
    businessName: 'Global Tech Store',
    title: 'Simu za 5G - Usafirishaji Popote',
    description: 'Simu mpya zenye warrantee ya kimataifa.',
    location: 'Worldwide / Global',
    phone: '447700900123',
    imageUrl: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=70',
    status: 'active',
  },
];

export default function App() {
  const [tab, setTab] = useState('feed');
  const [ads, setAds] = useState(INITIAL_ADS);
  const [biz, setBiz] = useState('');
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [loc, setLoc] = useState('Dar es Salaam, Tanzania');
  const [phone, setPhone] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!biz.trim() || !title.trim() || !phone.trim()) return;
    const newAd = {
      id: Date.now(),
      businessName: biz.trim(),
      title: title.trim(),
      description: desc.trim(),
      location: loc.trim(),
      phone: phone.replace(/\D/g, ''),
      imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=600&q=70',
      status: 'active',
    };
    setAds([newAd, ...ads]);
    setBiz(''); setTitle(''); setDesc(''); setPhone('');
    setMsg('Tangazo limewekwa hewani!');
    setTab('feed');
    setTimeout(() => setMsg(''), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center">
      <div className="w-full max-w-md bg-white min-h-screen shadow-xl flex flex-col pb-20">
        <header className="bg-indigo-600 text-white p-4 flex items-center gap-2 sticky top-0 z-10">
          <Sparkles className="w-5 h-5 text-yellow-300" />
          <div>
            <h1 className="font-bold text-base leading-tight">AdPulse Global</h1>
            <p className="text-[11px] text-indigo-100">Jukwaa la matangazo ya dunia nzima</p>
          </div>
        </header>

        {msg && (
          <div className="mx-4 mt-3 p-3 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-xl flex items-center gap-2 border border-emerald-200">
            <CheckCircle className="w-4 h-4" /> {msg}
          </div>
        )}

        <main className="flex-1 p-4 space-y-4">
          {tab === 'feed' && ads.map(ad => (
            <div key={ad.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
              <img src={ad.imageUrl} alt={ad.title} className="w-full h-44 object-cover" />
              <div className="p-3.5 space-y-2">
                <p className="text-xs font-bold text-indigo-600">{ad.businessName}</p>
                <h2 className="font-bold text-base text-slate-900">{ad.title}</h2>
                {ad.description && <p className="text-xs text-slate-600">{ad.description}</p>}
                <p className="text-[11px] text-slate-500">{ad.location}</p>
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <a href={`https://wa.me/${ad.phone}`} target="_blank" rel="noreferrer" className="bg-emerald-600 text-white py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1">
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </a>
                  <a href={`tel:${ad.phone}`} className="bg-indigo-600 text-white py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1">
                    <Phone className="w-4 h-4" /> Piga Simu
                  </a>
                </div>
              </div>
            </div>
          ))}

          {tab === 'create' && (
            <form onSubmit={handleSubmit} className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <h2 className="font-bold text-sm text-slate-900">Weka Tangazo Jipya</h2>
              <input value={biz} onChange={e => setBiz(e.target.value)} placeholder="Jina la Biashara *" className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white" required />
              <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Kichwa cha Tangazo *" className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white" required />
              <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Maelezo Mafupi" rows="2" className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white" />
              <input value={loc} onChange={e => setLoc(e.target.value)} placeholder="Mji / Nchi" className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white" />
              <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Namba ya Simu / WhatsApp *" className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white" required />
              <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold text-sm">Rusha Tangazo Hewani</button>
            </form>
          )}

          {tab === 'admin' && (
            <div className="space-y-3">
              <h2 className="font-bold text-sm text-slate-900">Matangazo Yote ({ads.length})</h2>
              {ads.map(ad => (
                <div key={ad.id} className="flex items-center justify-between p-3 bg-white border border-slate-200 rounded-xl">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{ad.title}</p>
                    <p className="text-[10px] text-slate-500">{ad.businessName}</p>
                  </div>
                  <button onClick={() => setAds(ads.filter(a => a.id !== ad.id))} className="text-red-600 p-1.5">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </main>

        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-slate-200 grid grid-cols-3 py-2 z-20">
          <button onClick={() => setTab('feed')} className={`flex flex-col items-center text-[11px] font-bold ${tab === 'feed' ? 'text-indigo-600' : 'text-slate-400'}`}>
            <Globe className="w-5 h-5" /> Feed
          </button>
          <button onClick={() => setTab('create')} className={`flex flex-col items-center text-[11px] font-bold ${tab === 'create' ? 'text-indigo-600' : 'text-slate-400'}`}>
            <Plus className="w-5 h-5" /> Weka
          </button>
          <button onClick={() => setTab('admin')} className={`flex flex-col items-center text-[11px] font-bold ${tab === 'admin' ? 'text-indigo-600' : 'text-slate-400'}`}>
            <Lock className="w-5 h-5" /> Admin
          </button>
        </nav>
      </div>
    </div>
  );
}
```
