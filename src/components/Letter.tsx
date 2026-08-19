import { useEffect, useState } from "react";
import { useInView } from "./Reveal";

const TEXT = `Laylo,

Beshinchi kun. Buni sanayotganimni bilaman, biroz kulgili.

Senga katta gaplar aytmoqchi emasman — hali erta, ikkalamiz ham buni bilamiz. Faqat bir narsani aytay: men odamlarga tez ko'nikmayman. Umuman. Shuning uchun ham hozir bu yerda o'tirib, sen uchun sahifa yasayotganim — men uchun ham kutilmagan.

Sendan hech narsa so'ramayman. Va'da ham bermayman.

Shunchaki bilib qo'y: seni tanishim — bu yilning eng yaxshi tasodifi bo'ldi.

Va men tasodiflarga ishonmasdim.`;

export function Letter({ signature = "Sening do'sting" }: { signature?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const id = window.setInterval(() => {
      setCount((c) => {
        if (c >= TEXT.length) {
          window.clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, 40);
    return () => window.clearInterval(id);
  }, [inView]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center justify-center bg-night px-5 py-24"
    >
      <div className="relative z-10 mx-auto max-w-2xl">
        <p className="whitespace-pre-line font-display text-lg leading-relaxed text-cream sm:text-2xl">
          {TEXT.slice(0, count)}
          {count < TEXT.length && <span className="text-gold">|</span>}
        </p>
        <p className="mt-10 font-script text-3xl text-gold">{signature}</p>
        <p className="mt-1 text-sm text-mist">19.08.2026</p>
      </div>
    </section>
  );
}
