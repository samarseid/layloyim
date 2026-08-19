import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import { ChevronDown, Heart, Sparkles, Smile, Eye, Coffee, Play } from "lucide-react";

import { StarField } from "@/components/StarField";
import { PasswordGate } from "@/components/PasswordGate";
import { MusicToggle } from "@/components/MusicToggle";
import { Reveal } from "@/components/Reveal";
import { Letter } from "@/components/Letter";
import { Gallery, type Shot } from "@/components/Gallery";

import p1 from "@/assets/photo_2026-08-19_15-21-56.jpg";
import p2 from "@/assets/photo_2026-08-19_15-21-53.jpg";
import p3 from "@/assets/photo_2026-08-19_15-24-54.jpg";
import p4 from "@/assets/photo_2026-08-19_15-24-50.jpg";
import p5 from "@/assets/photo_2026-08-19_15-24-41.jpg";
import p6 from "@/assets/photo_2026-08-19_15-22-13.jpg";
import p7 from "@/assets/photo_2026-08-19_15-22-02.jpg";
import v1 from "@/assets/2026-08-19-153346223.mp4";
import v2 from "@/assets/2026-08-19-153953323.mp4";
import poster1 from "@/assets/poster1.jpg.asset.json";
import poster2 from "@/assets/poster2.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bir sahifa" },
      { name: "description", content: "Bu sahifa faqat bitta odam uchun ochiladi." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Bir sahifa" },
      { property: "og:description", content: "Bu sahifa faqat bitta odam uchun." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LayloPage,
});

const START = new Date("2026-08-14T00:00:00");

const SHOTS: Shot[] = [
  { url: p2, caption: "Shu qarash — ilk bora esimda qolgani" },
  { url: p3, caption: "Lablaring va sochlaring meni o'ziga mahf etgandek" },
  { url: p1, caption: "Oyna oldida, shoshmasdan" },
  { url: p5, caption: "Gullar hatto sening go'zaliggina havas qiladi" },
  { url: p4, caption: "Oq-qora, lekin issiq" },
  { url: p6, caption: "Qovoqchalaringdannnn" },
  { url: p7, caption: "Nur ko'p, lekin sen ko'proq" },
];

const ABOUT = [
  { icon: Sparkles, text: "Jingalak sochlaring hech qachon sen aytgan tarafga yotmaydi. Ular o'zini shunday tutadiki, go'yo egasidan ko'ra ko'proq erkinlikni biladi. Men ularni to'g'rilashingga qaramay o'tirishim mumkin." },
  { icon: Smile, text: "Sen kulganingda avval ko'zlaring kuladi. Og'zing keyin yetib boradi. Buni sezganingdan xabaring bormi?" },
  { icon: Eye, text: "Ismimni aytganingda, u boshqacha eshitiladi. Xuddi shu ism menga endi berilgandek." },
  { icon: Coffee, text: "Ko'p odam gapirgani uchun yodda qoladi. Sen jim turganing uchun." },
  { icon: Heart, text: "'Laylo' — tun degani. Lekin g'alati: sen paydo bo'lganingdan beri hech narsa qorong'i emas." },
];

function useElapsed() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  if (!now) return null;
  const ms = Math.max(0, now.getTime() - START.getTime());
  const total = Math.floor(ms / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}
function CustomVideo({ src, poster }: { src: string; poster?: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="group relative w-full overflow-hidden rounded-3xl border border-gold/30 bg-black/60 shadow-xl transition-all duration-300 hover:border-gold/60">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        preload="metadata" // Brauzerga video o'lchamlarini oldindan hisoblash imkonini beradi
        className="h-auto max-h-[70vh] w-full object-contain"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        controls={isPlaying} // Faqat pley qilingandan so'ng o'tkazish uchun standart controllarni yoqadi
      />

      {/* Chiroyli maxsus Play tugmasi ustki qatlami */}
      {!isPlaying && (
        <div
          className="absolute inset-0 flex cursor-pointer items-center justify-center bg-night/30 backdrop-blur-[2px] transition-all duration-500 group-hover:bg-night/10"
          onClick={handlePlayPause}
        >
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gold/90 text-night shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-1.5 h-10 w-10 fill-night" />
          </div>
        </div>
      )}
    </div>
  );
}
function LayloPage() {
  const [unlocked, setUnlocked] = useState(false);
  const elapsed = useElapsed();

  useEffect(() => {
    if (window.sessionStorage.getItem("laylo-open") === "1") setUnlocked(true);
  }, []);

  const unlock = () => {
    window.sessionStorage.setItem("laylo-open", "1");
    setUnlocked(true);
  };

  if (!unlocked) return <PasswordGate onUnlock={unlock} />;

  return (
    <main className="relative overflow-x-hidden bg-night">
      <StarField />
      <MusicToggle />

      {/* 01 — Hero */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-5 text-center">
        <div className="relative z-10 animate-rise">
          <p className="font-script text-2xl text-rose sm:text-3xl">
            Muhabbatning ikkinchi nomi Laylo ekan
          </p>
          <h1 className="mt-2 font-display text-6xl leading-none text-cream sm:text-8xl">
            Laylo
          </h1>
          <p className="mt-4 text-sm tracking-wide text-mist sm:text-base">
            <span className="text-gold">14.08.2026</span> — dunyom o'zgargan kun
          </p>

          <div className="mx-auto mt-10 grid max-w-md grid-cols-4 gap-2 sm:gap-3">
            {[
              { label: "kun", value: elapsed?.days },
              { label: "soat", value: elapsed?.hours },
              { label: "daqiqa", value: elapsed?.minutes },
              { label: "sekund", value: elapsed?.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-gold/20 bg-ink/50 px-2 py-3 backdrop-blur"
              >
                <div className="font-display text-2xl text-gold sm:text-3xl">
                  {item.value ?? "—"}
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-widest text-mist">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-mist">Biz tanishganimizga</p>
        </div>

        <a
          href="#boshlanish"
          className="absolute bottom-8 z-10 flex flex-col items-center gap-1 text-xs text-mist"
        >
          pastga siljit
          <ChevronDown className="h-5 w-5 animate-bounce text-gold" />
        </a>
      </section>

      {/* 02 — Qanday boshlangan */}
      <section id="boshlanish" className="relative bg-ink px-5 py-20 sm:py-28">
        <div className="relative z-10 mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="font-display text-3xl text-cream sm:text-4xl">
              Qanday boshlangan
            </h2>
            <p className="mt-5 text-base leading-relaxed text-mist sm:text-lg">
              14-avgust, oddiy Juma kuni edi. Hech qanday reja yo'q, hech
              qanday kutish yo'q. Keyin sen yozdingu — kun boshqa kunga
              o'xshamay qoldi.
            </p>
            <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">
              Men o'sha kuni, ilk birinchi marta hech narsani
              o'ylamasdan jilmayganimni sezdim. Beshinchi kun bo'ldi — va hali
              hamon shunday.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <img
              src={p2}
              alt="Tanishgan kunlar"
              className="w-full rounded-3xl border border-gold/25 object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* 03 — Galereya */}
      <section className="relative px-5 py-20 sm:py-28">
        <div className="relative z-10 mx-auto max-w-5xl">
          <Reveal>
            <h2 className="mb-10 text-center font-display text-3xl text-cream sm:text-4xl">
              Galereya
            </h2>
          </Reveal>
          <Gallery shots={SHOTS} />
        </div>
      </section>

      
     {/* 04 — Video */}
      <section className="relative bg-ink px-5 py-20 sm:py-28">
        <div className="relative z-10 mx-auto max-w-4xl">
          <Reveal>
            <h2 className="mb-10 text-center font-display text-3xl text-cream sm:text-4xl">
              Harakatdagi sen
            </h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {[
              { src: v1, poster: poster1.url },
              { src: v2, poster: poster2.url },
            ].map((video, idx) => (
              <Reveal key={video.src} delay={idx * 150}>
                <CustomVideo src={video.src} poster={video.poster} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Sen haqingda */}
      <section className="relative px-5 py-20 sm:py-28">
        <div className="relative z-10 mx-auto max-w-4xl">
          <Reveal>
            <h2 className="mb-10 text-center font-display text-3xl text-cream sm:text-4xl">
              Sen haqingda
            </h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {ABOUT.map((item, i) => (
              <Reveal key={item.text} delay={i * 80}>
                <div className="glow-gold flex min-h-full items-start gap-4 rounded-2xl border border-gold/20 bg-ink/60 p-5">
                  <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <p className="min-w-0 text-base leading-relaxed text-cream">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — Xat */}
      <Letter signature="Samar" />

      {/* 07 — Yakun */}
      <section className="relative bg-ink px-5 py-24 text-center">
        <div className="relative z-10 mx-auto max-w-xl">
          <Reveal>
            <h2 className="font-display text-3xl leading-snug text-cream sm:text-4xl">
              Bu faqat boshlanishi, Laylo.
            </h2>
            <a
              href="https://t.me/samarseid/share/url?url=&text=Sahifani%20ko'rdim..."
              target="_blank"
              rel="noreferrer"
              className="glow-gold mt-8 inline-flex h-12 items-center rounded-full bg-gold px-7 font-semibold text-night"
            >
              Menga javob yoz
            </a>
            <p className="mt-10 font-script text-xl text-mist">14.08.2026 → ∞</p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
