
import React, { useState, useEffect, useRef } from 'react';
import { Heart, Sparkles, Stars, Music, Quote, Camera, Zap, Play, Gift, MapPin, Calendar, CheckCircle2, User, Crown, Info, Flower, Sun, Smile, PartyPopper, Loader2 } from 'lucide-react';
import BackgroundEffects from './components/BackgroundEffects';
import Letter from './components/Letter';
import MusicPlayer, { MusicPlayerHandle } from './components/MusicPlayer';
import { generateCompliment } from './services/geminiService';

const App: React.FC = () => {
  const [compliment, setCompliment] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [showIntro, setShowIntro] = useState(true);
  const [isStarting, setIsStarting] = useState(false);
  const [destinyMsg, setDestinyMsg] = useState("Toca el corazón...");
  const [bouquetCount, setBouquetCount] = useState(0);
  const musicPlayerRef = useRef<MusicPlayerHandle>(null);
  const name = "Darleni Mejia Serrano";

  const fetchNewCompliment = async () => {
    setLoading(true);
    const text = await generateCompliment(name);
    setCompliment(text);
    setLoading(false);
  };

  const handleStart = () => {
    if (musicPlayerRef.current) {
      musicPlayerRef.current.playMusic();
    }
    
    setIsStarting(true);
    setTimeout(() => {
      setShowIntro(false);
    }, 1000);
  };

  const generateDestiny = () => {
    const options = [
      "Me gustas de pies a cabeza 🌹",
      "Tu sonrisa es mi parte favorita del día ☀️",
      "Darleni, eres la mujer más hermosa 👑",
      "Tenerte cerca es un regalo ✨",
      "Cada detalle de ti es perfecto 💍",
      "Eres mi pensamiento constante 💭"
    ];
    setDestinyMsg(options[Math.floor(Math.random() * options.length)]);
  };

  useEffect(() => {
    fetchNewCompliment();
  }, []);

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-red-100 selection:text-red-900 bg-[#fffcfc] pt-safe pb-safe">
      {/* El reproductor se monta UNA SOLA VEZ aquí para que no se interrumpa */}
      <MusicPlayer ref={musicPlayerRef} />
      
      {showIntro ? (
        <div className={`fixed inset-0 z-[100] bg-gradient-to-br from-[#450a0a] via-[#7f1d1d] to-[#dc2626] flex flex-col items-center justify-center p-8 text-center overflow-hidden transition-all duration-1000 ${isStarting ? 'opacity-0 scale-110 blur-2xl pointer-events-none' : 'opacity-100'}`}>
          <div className="absolute inset-0 opacity-40">
             <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_20%,_#f87171_0%,_transparent_40%)]"></div>
          </div>
          
          <div className="relative z-10 max-w-sm">
            <div className="bg-white/10 backdrop-blur-3xl p-12 rounded-[5rem] border border-white/20 shadow-[0_30px_100px_rgba(0,0,0,0.5)] mb-14 transform hover:scale-105 transition-all duration-500">
              <div className="bg-white rounded-full w-28 h-28 flex items-center justify-center mx-auto mb-10 shadow-2xl border-4 border-red-200">
                <Heart className="w-14 h-14 text-red-600 animate-[heartbeat_1s_infinite] fill-red-600" />
              </div>
              <h2 className="text-white font-serif text-5xl mb-6 font-bold italic tracking-tight">Darleni</h2>
              <p className="text-red-50 text-xl font-medium leading-relaxed mb-6">
                He preparado algo que nace del corazón solo para ti.
              </p>
              <div className="text-white/50 text-xs font-black tracking-widest uppercase flex items-center justify-center gap-2">
                <Music className="w-3 h-3" /> Sube el volumen <Music className="w-3 h-3" />
              </div>
            </div>
            
            <button 
              onClick={handleStart}
              disabled={isStarting}
              className={`group relative bg-white text-red-600 px-16 py-8 rounded-full font-black text-2xl transition-all active:scale-95 shadow-[0_25px_80px_rgba(255,255,255,0.3)] ${isStarting ? 'scale-90 opacity-50' : 'hover:scale-110'}`}
            >
              {isStarting ? <Loader2 className="w-8 h-8 animate-spin mx-auto" /> : "ABRIR MI REGALO 🌹"}
            </button>
          </div>
        </div>
      ) : (
        <div className="animate-fade-in-global">
          <BackgroundEffects />

          {/* Hero Section */}
          <header className="relative h-screen flex flex-col items-center justify-center text-center px-6 z-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#fff1f1_0%,_transparent_80%)] -z-10"></div>
            
            <div className="relative mb-14">
               <div className="absolute -inset-24 bg-red-400/10 rounded-full blur-[120px] animate-pulse"></div>
               <div className="relative bg-white p-12 rounded-[5rem] shadow-[0_40px_100px_rgba(220,38,38,0.1)] border border-red-50">
                 <Heart className="text-red-600 w-40 h-40 fill-red-600 animate-[heartbeat_1.2s_ease-in-out_infinite] drop-shadow-2xl" />
               </div>
               <Crown className="absolute -top-16 left-1/2 -translate-x-1/2 text-yellow-500 w-24 h-24 -rotate-12 animate-bounce" />
            </div>

            <h1 className="font-serif text-8xl md:text-[14rem] text-transparent bg-clip-text bg-gradient-to-br from-red-700 via-gray-900 to-red-900 mb-8 font-black tracking-tighter leading-none px-4">
              Darleni
            </h1>
            
            <p className="font-cursive text-5xl md:text-9xl text-red-600 mb-20 max-w-5xl mx-auto italic drop-shadow-sm px-4">
              Me gustas de pies a cabeza ✨
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-8 mt-4 w-full max-w-xl px-6">
              <button 
                onClick={() => document.getElementById('letter-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex-1 bg-white text-gray-900 px-10 py-7 rounded-[3rem] font-black shadow-xl border-2 border-red-50 flex items-center justify-center gap-4 text-2xl active:scale-95 transition-all"
              >
                <Stars className="w-8 h-8 text-yellow-500" /> Mi Carta
              </button>
              
              <button 
                onClick={() => document.getElementById('gallery-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex-1 bg-red-600 text-white px-10 py-7 rounded-[3rem] font-black shadow-2xl flex items-center justify-center gap-4 text-2xl active:scale-95 transition-all hover:bg-red-700"
              >
                <Camera className="w-8 h-8" /> Tus Fotos
              </button>
            </div>

            <div className="absolute bottom-12 flex flex-col items-center gap-4 opacity-50">
               <span className="text-xs uppercase tracking-[0.8em] font-black text-red-400">Desliza con amor</span>
               <div className="w-[2px] h-20 bg-gradient-to-b from-red-600 to-transparent rounded-full animate-bounce"></div>
            </div>
          </header>

          <section className="relative z-10 max-w-2xl mx-auto px-6 py-24">
            <div className="bg-white/95 backdrop-blur-3xl rounded-[5rem] p-16 shadow-[0_50px_150px_rgba(220,38,38,0.1)] border border-red-50 text-center">
              <div className="relative inline-block mb-12">
                <Flower className={`w-28 h-28 text-red-500 transition-all duration-300 ${bouquetCount > 0 ? 'scale-125 rotate-12' : ''}`} />
                {bouquetCount > 0 && (
                  <span className="absolute -top-6 -right-6 bg-red-600 text-white w-14 h-14 rounded-full border-4 border-white flex items-center justify-center font-bold text-xl shadow-xl animate-bounce">
                    {bouquetCount}
                  </span>
                )}
              </div>
              <h4 className="font-black text-gray-900 text-4xl mb-6">Flores para Darleni</h4>
              <p className="text-gray-600 mb-12 font-medium text-xl leading-relaxed">Te envío una flor por cada vez que me haces sonreír (son infinitas) 🌹</p>
              <button 
                onClick={() => setBouquetCount(c => c + 1)}
                className="bg-gradient-to-r from-red-600 to-pink-600 text-white px-16 py-7 rounded-full font-black text-2xl shadow-xl active:scale-90 transition-all hover:scale-105"
              >
                ¡Recibir Flor! 🌻
              </button>
            </div>
          </section>

          <section id="letter-section" className="relative z-10 py-32 px-4 bg-gradient-to-b from-transparent via-red-50/20 to-transparent">
            <Letter name={name} />
          </section>

          <section id="gallery-section" className="relative z-10 max-w-7xl mx-auto px-6 py-40">
            <div className="text-center mb-32">
              <h2 className="font-serif text-8xl md:text-[12rem] text-gray-900 mb-10 font-black italic tracking-tighter leading-none">Bella Darleni</h2>
              <p className="text-red-500 font-black uppercase tracking-[1.5em] text-sm md:text-lg">Toda una obra de arte</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
              {[
                { img: "img/WhatsApp Image 2026-01-10 at 3.14.41 PM.jpeg", text: "Me gustas tú", rot: "-rotate-6" },
                { img: "img/WhatsApp Image 2026-01-10 at 3.14.43 PM (1).jpeg", text: "Eres perfecta", rot: "rotate-4 md:translate-y-32" },
                { img: "img/WhatsApp Image 2026-01-10 at 3.14.43 PM.jpeg", text: "Mi gran amor", rot: "-rotate-2" }
              ].map((photo, i) => (
                <div key={i} className={`group bg-white p-10 shadow-[0_80px_200px_rgba(0,0,0,0.15)] transition-all duration-1000 hover:scale-105 ${photo.rot} rounded-[3rem] border-[12px] border-white`}>
                  <div className="overflow-hidden bg-gray-50 aspect-[3/4] rounded-3xl mb-12 shadow-inner">
                    <img src={photo.img} alt={`Darleni ${i}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]" />
                  </div>
                  <p className="font-cursive text-6xl text-gray-900 text-center pb-8 italic font-bold">{photo.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="relative z-10 max-w-6xl mx-auto px-6 py-40 text-center">
             <div className="bg-gradient-to-br from-[#450a0a] to-[#7f1d1d] text-white rounded-[6rem] p-20 md:p-36 shadow-[0_100px_250px_rgba(69,10,10,0.4)] relative overflow-hidden border-4 border-white/10 group">
                <div className="absolute top-0 right-0 p-24 opacity-10 scale-150 rotate-45 group-hover:rotate-90 transition-transform duration-[4s]"><Sun className="w-96 h-96" /></div>
                <Crown className="w-24 h-24 mx-auto mb-16 text-yellow-500 animate-bounce" />
                <h3 className="font-serif text-7xl mb-20 italic font-black tracking-tight leading-none">Mi Suerte es Conocerte...</h3>
                <div className="bg-white/5 backdrop-blur-3xl rounded-[4rem] p-20 mb-24 border border-white/10 min-h-[250px] flex items-center justify-center shadow-inner">
                   <p className="text-5xl md:text-[6.5rem] font-cursive italic text-red-50 drop-shadow-2xl leading-tight">{destinyMsg}</p>
                </div>
                <button onClick={generateDestiny} className="bg-white text-red-900 px-24 py-9 rounded-full font-black text-3xl hover:scale-110 active:scale-95 transition-all shadow-2xl">
                   PROBAR MI SUERTE ✨
                </button>
             </div>
          </section>

          <footer className="relative z-10 py-80 text-center pb-safe">
            <div className="max-w-6xl mx-auto px-6">
              <p className="text-gray-900 font-serif text-8xl md:text-[15rem] mb-12 font-black italic tracking-tighter leading-none">{name}</p>
              <p className="text-red-600 text-3xl md:text-5xl uppercase tracking-[1.5em] font-black mb-40 opacity-90">Mi única Darleni</p>
              <div className="flex justify-center gap-28 text-red-200">
                 <Camera className="w-20 h-20 hover:text-red-600 scale-150 hover:scale-[1.8]" />
                 <Music className="w-20 h-20 hover:text-red-600 scale-150 hover:scale-[1.8]" />
                 <Stars className="w-20 h-20 hover:text-red-600 scale-150 hover:scale-[1.8]" />
              </div>
            </div>
          </footer>
        </div>
      )}

      <style>{`
        @keyframes heartbeat {
          0% { transform: scale(1); }
          14% { transform: scale(1.15); }
          28% { transform: scale(1); }
          42% { transform: scale(1.35); }
          70% { transform: scale(1); }
        }
        .animate-fade-in-global { animation: fadeInGlobal 1.5s ease-out forwards; }
        @keyframes fadeInGlobal { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </div>
  );
};

export default App;
