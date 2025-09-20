
import React, { useEffect, useRef } from 'react';
import { Music, Music2 } from 'lucide-react';

export default function Layout({ children }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = React.useState(false);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Autoplay music on first user interaction
  useEffect(() => {
    const handleFirstInteraction = () => {
        if (audioRef.current && !isPlaying) {
            audioRef.current.volume = 0.5; // Set a reasonable starting volume
            audioRef.current.play().then(() => {
                setIsPlaying(true);
            }).catch(error => {
                console.log("O autoplay foi bloqueado pelo navegador, o usuário precisa interagir com o botão.");
            });
        }
        // Clean up listeners after first interaction attempt
        document.removeEventListener('click', handleFirstInteraction);
        document.removeEventListener('keydown', handleFirstInteraction);
    };

    document.addEventListener('click', handleFirstInteraction);
    document.addEventListener('keydown', handleFirstInteraction);

    return () => {
        document.removeEventListener('click', handleFirstInteraction);
        document.removeEventListener('keydown', handleFirstInteraction);
    };
  }, [isPlaying]); // Adicionada a dependência ausente

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap');
        
        :root {
          --background: 0 0% 100%;
          --foreground: 222.2 84% 4.9%;
          --primary: 262.1 83.3% 57.8%;
          --primary-foreground: 210 40% 98%;
          --card: 0 0% 100%;
          --card-foreground: 222.2 84% 4.9%;
          --popover: 0 0% 100%;
          --popover-foreground: 222.2 84% 4.9%;
          --secondary: 210 40% 96.1%;
          --secondary-foreground: 224.3 76.3% 48%;
          --muted: 210 40% 96.1%;
          --muted-foreground: 215.4 16.3% 46.9%;
          --accent: 210 40% 96.1%;
          --accent-foreground: 224.3 76.3% 48%;
          --destructive: 0 84.2% 60.2%;
          --destructive-foreground: 210 40% 98%;
          --border: 214.3 31.8% 91.4%;
          --input: 214.3 31.8% 91.4%;
          --ring: 262.1 83.3% 57.8%;
        }

        body {
          font-family: 'Inter', sans-serif;
        }

      `}</style>
      <main className="min-h-screen bg-gray-900 text-white selection:bg-purple-500 selection:text-white">
        {children}
        <audio ref={audioRef} src="https://files.freemusicarchive.org/storage-freemusicarchive-org/music/no_curator/Kie_Loframes/TRG_Aid_-_lofi_hip_hop_mix/Kie_Loframes_-_03_-_TRG_Aid_2.mp3" loop />
        <button 
          onClick={toggleMusic}
          className="fixed bottom-5 right-5 z-50 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all"
          aria-label="Tocar ou pausar música"
        >
          {isPlaying ? <Music2 className="animate-pulse"/> : <Music />}
        </button>
      </main>
    </>
  );
}

