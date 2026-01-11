
import React, { useState } from 'react';

interface LetterProps {
  name: string;
}

const Letter: React.FC<LetterProps> = ({ name }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="max-w-2xl mx-auto my-12 px-4">
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className={`relative cursor-pointer transition-all duration-1000 transform ${isOpen ? 'scale-105' : 'hover:scale-[1.02] rotate-[-1deg]'}`}
      >
        <div className={`bg-[#fffdfa] p-10 md:p-16 rounded-xl shadow-[0_40px_100px_rgba(126,34,206,0.1)] border-l-[12px] border-purple-600 transition-all duration-700 relative overflow-hidden`}>
          
          {!isOpen && (
            <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center text-center px-6">
              <div className="w-20 h-20 bg-purple-700 rounded-full shadow-2xl border-4 border-white flex items-center justify-center mb-6 animate-bounce">
                <span className="text-white font-serif text-3xl font-bold italic">D</span>
              </div>
              <p className="text-purple-900 font-black text-xl bg-white px-8 py-3 rounded-full shadow-lg">
                Toca para abrir tu regalo 💜
              </p>
            </div>
          )}

          <div className="text-center mb-10">
            <span className="inline-block px-5 py-2 rounded-full bg-purple-100 text-purple-700 text-xs font-black uppercase tracking-widest border border-purple-200">
              Solo para ojos de Darleni
            </span>
          </div>
          
          <h2 className="font-serif text-4xl md:text-5xl text-purple-950 text-center mb-10 font-bold italic tracking-tight">
            Querida Darleni...
          </h2>
          
          <div className={`transition-all duration-1000 ease-in-out ${isOpen ? 'max-h-[1500px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
            <div className="space-y-8 text-purple-900 font-medium leading-relaxed text-xl text-justify border-t border-purple-100 pt-10">
              <p>
                Darleni Mejia Cerrano, te escribo esto porque hay sentimientos que merecen ser celebrados. Eres, sin duda alguna, la mujer más <strong className="text-purple-600 font-black">hermosa</strong> que mis ojos han visto.
              </p>
              <p>
                Me gustas muchísimo. Me gusta tu forma de ser, cómo iluminas todo a tu paso y esa paz que transmites. No es solo lo increíble que eres por fuera, sino la magia que llevas dentro y que te hace ser única.
              </p>
              <p className="italic text-purple-700 bg-purple-50/80 p-6 rounded-2xl border-l-4 border-purple-400 text-2xl font-serif">
                "Si la belleza tuviera un nombre propio, definitivamente sería Darleni Mejia Serrano."
              </p>
              <p>
                Espero que este detalle te saque esa sonrisa que tanto me gusta. Nunca olvides lo especial que eres.
              </p>
            </div>
            <div className="text-right mt-16">
              <p className="font-cursive text-5xl text-purple-700">Con todo mi cariño,</p>
              <p className="text-purple-400 text-sm mt-3 font-black tracking-[0.3em] uppercase">Tu mayor admirador</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Letter;
