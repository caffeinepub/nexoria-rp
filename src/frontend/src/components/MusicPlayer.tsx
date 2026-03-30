import { Slider } from "@/components/ui/slider";
import { Music, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const MUSIC_URL = "/assets/bg.mp4-019d3feb-4b50-765e-95e4-bed00591c533.mp3";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [expanded, setExpanded] = useState(false);
  const [muted, setMuted] = useState(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally run once on mount
  useEffect(() => {
    const audio = new Audio(MUSIC_URL);
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    // Try to autoplay immediately
    audio
      .play()
      .then(() => {
        setPlaying(true);
        setExpanded(true);
      })
      .catch(() => {
        // Autoplay blocked — start on first user interaction
        const startOnInteraction = () => {
          if (!audioRef.current) return;
          audioRef.current
            .play()
            .then(() => {
              setPlaying(true);
              setExpanded(true);
            })
            .catch(() => {});
          document.removeEventListener("click", startOnInteraction);
          document.removeEventListener("keydown", startOnInteraction);
          document.removeEventListener("scroll", startOnInteraction, true);
        };
        document.addEventListener("click", startOnInteraction);
        document.addEventListener("keydown", startOnInteraction);
        document.addEventListener("scroll", startOnInteraction, true);
      });

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = muted ? 0 : volume;
  }, [volume, muted]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setPlaying(true);
    }
  };

  const toggleMute = () => setMuted((m) => !m);

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2"
      data-ocid="music_player"
    >
      {expanded && playing && (
        <div className="bg-background/90 backdrop-blur-md border border-border rounded-xl px-4 py-3 flex items-center gap-3 shadow-lg min-w-[180px]">
          <button
            type="button"
            onClick={toggleMute}
            className="text-muted-foreground hover:text-primary transition-colors"
            title={muted ? "Unmute" : "Mute"}
          >
            {muted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
          <Slider
            min={0}
            max={1}
            step={0.01}
            value={[muted ? 0 : volume]}
            onValueChange={([v]) => {
              setMuted(false);
              setVolume(v);
            }}
            className="flex-1"
          />
          <span className="text-xs text-muted-foreground w-7 text-right">
            {Math.round((muted ? 0 : volume) * 100)}
          </span>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          if (!playing) {
            togglePlay();
            setExpanded(true);
          } else {
            setExpanded((e) => !e);
          }
        }}
        className={`relative flex items-center justify-center w-12 h-12 rounded-full border shadow-lg transition-all duration-300 ${
          playing
            ? "bg-primary border-primary text-primary-foreground glow-primary"
            : "bg-background/90 backdrop-blur-md border-border text-muted-foreground hover:text-primary hover:border-primary"
        }`}
        title={playing ? "Music is playing" : "Play background music"}
      >
        <Music className="h-5 w-5" />
        {playing && (
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
          </span>
        )}
      </button>

      {playing && (
        <button
          type="button"
          onClick={togglePlay}
          className="text-xs text-muted-foreground hover:text-destructive transition-colors"
          title="Stop music"
        >
          Stop
        </button>
      )}
    </div>
  );
}
