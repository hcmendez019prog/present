
import React, { useState, useRef, useEffect, useImperativeHandle, forwardRef } from 'react';
import { Volume2, VolumeX, Play, Music as MusicIcon, Loader2 } from 'lucide-react';

export interface MusicPlayerHandle {
  playMusic: () => void;
  isReady: boolean;
}

const MusicPlayer = forwardRef<MusicPlayerHandle>((props, ref) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const playerRef = useRef<any>(null);

  useImperativeHandle(ref, () => ({
    isReady: isReady,
    playMusic: () => {
      if (playerRef.current && typeof playerRef.current.playVideo === 'function') {
        console.log("Intentando sonar Joan Sebastian...");
        playerRef.current.unMute();
        playerRef.current.setVolume(100);
        playerRef.current.playVideo();
        setIsPlaying(true);
      }
    }
  }));

  useEffect(() => {
    const loadPlayer = () => {
      if ((window as any).YT && (window as any).YT.Player) {
        // Si ya existe un player, no lo creamos de nuevo
        if (playerRef.current) return;

        playerRef.current = new (window as any).YT.Player('youtube-player', {
          height: '1',
          width: '1',
          videoId: 'S-h7p8VpY38', // Nueva versión de la canción (más compatible)
          playerVars: {
            autoplay: 0,
            controls: 0,
            modestbranding: 1,
            loop: 1,
            playlist: 'S-h7p8VpY38',
            playsinline: 1,
            enablejsapi: 1,
            origin: window.location.origin
          },
          events: {
            onReady: () => {
              console.log("Sistema de audio listo");
              setIsReady(true);
            },
            onStateChange: (event: any) => {
              if (event.data === 1) { // PLAYING
                setIsPlaying(true);
                event.target.unMute();
                event.target.setVolume(100);
              }
              if (event.data === 2) setIsPlaying(false); // PAUSED
            },
            onError: (e: any) => {
              console.warn("Aviso de reproductor (Code: " + e.data + "). Ajustando...");
              // Si el video falla, intentamos reproducirlo de nuevo forzadamente
              if (e.data === 150 || e.data === 153 || e.data === 101) {
                 // Intentar cargar el video anterior como respaldo si este falla
                 playerRef.current.loadVideoById('TFnvRCOjmC8');
              }
            }
          }
        });
      }
    };

    if (!(window as any).YT) {
      const tag = document.createElement('script');
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
      (window as any).onYouTubeIframeAPIReady = loadPlayer;
    } else {
      loadPlayer();
    }

    return () => {
      // No destruimos el player para mantener la música sonando durante la navegación
    };
  }, []);

  const toggleMusic = () => {
    if (playerRef.current) {
      if (isPlaying) {
        playerRef.current.pauseVideo();
      } else {
        playerRef.current.unMute();
        playerRef.current.setVolume(100);
        playerRef.current.playVideo();
      }
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end gap-3 pb-safe pr-safe">
      <div id="youtube-player" className="opacity-0 pointer-events-none absolute"></div>
      
      {isPlaying && (
        <div className="bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl shadow-2xl border-2 border-red-100 mb-2 animate-fade-in flex items-center gap-4">
          <div className="w-10 h-10 bg-gradient-to-tr from-red-500 to-pink-600 rounded-full flex items-center justify-center animate-spin-slow shadow-lg">
            <MusicIcon className="text-white w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-red-600 text-[10px] font-black uppercase tracking-widest">Para Darleni</span>
            <span className="text-gray-900 text-sm font-bold truncate max-w-[150px]">Me Gustas - Joan Sebastian</span>
          </div>
        </div>
      )}

      <button
        onClick={toggleMusic}
        className={`group p-6 rounded-full shadow-[0_20px_50px_rgba(220,38,38,0.3)] transition-all transform active:scale-90 flex items-center justify-center ${
          isPlaying 
            ? 'bg-red-600 text-white' 
            : 'bg-white text-red-600 border-2 border-red-100'
        }`}
      >
        {!isReady && !isPlaying ? (
          <Loader2 className="w-8 h-8 animate-spin" />
        ) : (
          isPlaying ? <Volume2 className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />
        )}
      </button>

      <style>{`
        .animate-spin-slow { animation: spin 6s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
});

export default MusicPlayer;
