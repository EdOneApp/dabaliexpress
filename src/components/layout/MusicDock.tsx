"use client";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Bande-son « Légendes » (fichier du client), coupée pour démarrer à la 19e seconde, en boucle.
 * Les navigateurs bloquent le son sans geste de l'utilisateur : on tente la lecture à la fin du loader,
 * puis au premier clic / toucher / touche. Le choix « couper le son » est mémorisé.
 */
export default function MusicDock() {
  const audio = useRef<HTMLAudioElement>(null);
  const wanted = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    el.volume = 0.35;
    try {
      wanted.current = localStorage.getItem("dabali-sound") !== "off";
    } catch {}
    let disposed = false;
    const events = ["pointerdown", "keydown", "touchstart"] as const;
    const remove = () => events.forEach((e) => window.removeEventListener(e, gesture));
    const start = () => {
      if (!wanted.current || !el.paused) return;
      el.play()
        .then(() => {
          if (!disposed) remove();
        })
        .catch(() => {});
    };
    function gesture(event: Event) {
      if ((event.target as HTMLElement)?.closest?.(".dx-music")) return;
      start();
    }
    if (wanted.current) {
      start();
      window.addEventListener("dx:loaded", start);
      events.forEach((e) => window.addEventListener(e, gesture, { passive: true }));
    }
    return () => {
      disposed = true;
      remove();
      window.removeEventListener("dx:loaded", start);
    };
  }, []);

  function toggle() {
    const el = audio.current;
    if (!el) return;
    wanted.current = el.paused;
    try {
      localStorage.setItem("dabali-sound", wanted.current ? "on" : "off");
    } catch {}
    if (wanted.current) el.play().catch(() => {});
    else el.pause();
  }

  return (
    <div className="dx-music">
      <audio
        ref={audio}
        src="/audio/dabali.mp3"
        loop
        autoPlay
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button type="button" onClick={toggle} disabled={failed} aria-label={playing ? "Couper le son" : "Activer le son"} aria-pressed={playing}>
        {playing ? <Volume2 size={16} className="text-yellow" /> : <VolumeX size={16} />}
        <span className="lbl">{failed ? "Son indisponible" : playing ? "Couper le son" : "Activer le son"}</span>
        <span className={`dx-eq ${playing ? "on" : ""}`} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
    </div>
  );
}
