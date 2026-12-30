"use client";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

/** Seconds as m:ss. */
const formatTime = (seconds: number) => {
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

/** Play/pause button for the recording in src/assets/who-am-i.mp3. */
export default function ListenButton() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [src, setSrc] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  // The bundler turns this into the file's public URL. It's resolved in the
  // browser only: on the server, import.meta.url is a file:// path, which would
  // make the server and browser HTML disagree.
  useEffect(() => {
    setSrc(new URL("../assets/who-am-i.mp3", import.meta.url).href);
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) audio.play().catch(() => setPlaying(false));
    else audio.pause();
  };

  const started = playing || current > 0;
  const Icon = playing ? Pause : Play;

  return (
    <>
      <button
        type='button'
        onClick={toggle}
        className='btn gap-2.5 self-start bg-ink text-paper'>
        <Icon aria-hidden size={16} fill='currentColor' strokeWidth={0} />
        {playing ? "Pause" : "Hear the longer version"}
        {playing && (
          <span aria-hidden className='bars flex h-3.5 items-center gap-[3px]'>
            {[0, 1, 2, 3].map((i) => (
              <i
                key={i}
                style={{ "--i": i } as CSSProperties}
                className='h-full w-[3px] rounded-full bg-link-dark'
              />
            ))}
          </span>
        )}
        {duration > 0 && (
          <span className='font-normal tabular-nums text-[#c7c7cc]'>
            {started && `${formatTime(current)} / `}
            {formatTime(duration)}
          </span>
        )}
      </button>
      <audio
        ref={audioRef}
        src={src}
        preload='metadata'
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={(e) => {
          // Rewind so the next press starts from the beginning.
          e.currentTarget.currentTime = 0;
        }}
      />
    </>
  );
}
