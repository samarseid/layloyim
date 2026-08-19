import { useRef, useState } from "react";
import { Music, Pause } from "lucide-react";

// Musiqa fayli qo'shilganda shu manzilni almashtirasiz (masalan CDN asset URL).
const TRACK_URL = "";

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    if (!TRACK_URL) return;
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      void audio.play();
      setPlaying(true);
    }
  };

  return (
    <div className="fixed right-3 top-3 z-40 flex items-center gap-2 sm:right-5 sm:top-5">
      <span className="hidden text-xs text-mist sm:inline">
      
      </span>
      
      {TRACK_URL && <audio ref={audioRef} src={TRACK_URL} loop preload="none" />}
    </div>
  );
}
