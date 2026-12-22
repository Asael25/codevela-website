import { TESTIMONIALS } from "@/lib/data";

const ASLI = TESTIMONIALS.filter((t) => t.asli);

export default function Testimonials() {
    return (
        <section id="testimoni" className="bg-mist py-20 lg:py-28">
            <div className="wrap">
                <h2 className="judul">Kata mereka</h2>
                <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-2 lg:gap-20">
                    {/* Testimoni pertama tampil lebih besar dan selebar penuh, sisanya berdampingan */}
                    {ASLI.map((t, i) => (
                        <figure key={t.name} className={`flex flex-col justify-between gap-8 border-t border-ink pt-7 ${i === 0 ? "lg:col-span-2" : ""}`}>
                            <blockquote className={`font-serif tracking-[-0.02em] text-pretty ${i === 0 ? "max-w-[26em] text-[clamp(1.8rem,3.6vw,3.4rem)] leading-[1.12]" : "text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.2]"}`}>
                                “{t.quote.trim()}”
                            </blockquote>
                            <figcaption>
                                <span className="font-medium">{t.name}</span>
                                <span className="text-mute">, {t.role}</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
