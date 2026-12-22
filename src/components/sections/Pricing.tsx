"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import { PRICING, PRICING_DISCLAIMER, waLink } from "@/lib/data";

function buatPesan(layanan: string, kebutuhan: string[]) {
    const daftar = kebutuhan.length ? `\n\nKebutuhan saya:\n${kebutuhan.map((k) => `- ${k}`).join("\n")}` : "";
    return `Halo Codevela, saya tertarik dengan layanan ${layanan}.${daftar}\n\nBisa bantu estimasi harga dan waktunya?`;
}

export default function Pricing() {
    // Company profile dipilih lebih dulu karena fokusnya klien bisnis
    const [pilihan, setPilihan] = useState(1);
    const [ditandai, setDitandai] = useState<Record<string, string[]>>({});

    const paket = PRICING[pilihan];
    const kebutuhan = ditandai[paket.title] ?? [];
    const kelompok = [
        { label: paket.floorLabel, isi: paket.floorItems },
        { label: paket.ceilingLabel, isi: paket.ceilingItems },
    ];

    const tandai = (item: string) =>
        setDitandai((lama) => {
            const kini = lama[paket.title] ?? [];
            return { ...lama, [paket.title]: kini.includes(item) ? kini.filter((k) => k !== item) : [...kini, item] };
        });

    return (
        <section id="layanan" className="kertas-kotak relative bg-mist py-20 lg:py-28">
            <div aria-hidden className="penggaris absolute inset-x-0 top-0" />
            <div className="wrap">
                <h2 className="judul">Layanan dan harga</h2>
                <p className="mt-4 max-w-[34rem] text-lg leading-relaxed text-mute">
                    Pilih layanan, tandai yang kamu butuhkan, lalu kirim ringkasannya ke WhatsApp kami.
                </p>

                <div className="mt-10 grid border border-ink bg-paper lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
                    <fieldset className="min-w-0 border-b border-ink lg:grid lg:grid-rows-3 lg:border-r lg:border-b-0">
                        <legend className="sr-only">Pilih layanan</legend>
                        {PRICING.map((p, i) => (
                            <label
                                key={p.title}
                                className={`relative flex cursor-pointer flex-col justify-center gap-1.5 px-5 py-5 transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 sm:px-8 lg:py-8 ${i > 0 ? "border-t border-line" : ""} ${i === pilihan ? "bg-ink text-paper" : "hover:bg-mist"}`}
                            >
                                <input
                                    type="radio"
                                    name="layanan"
                                    checked={i === pilihan}
                                    onChange={() => setPilihan(i)}
                                    className="sr-only"
                                />
                                <span className="font-serif text-xl leading-tight tracking-[-0.015em] lg:text-2xl">{p.title}</span>
                                <span className={`text-[0.95rem] ${i === pilihan ? "text-ash" : "text-mute"}`}>{p.priceRange}</span>
                            </label>
                        ))}
                    </fieldset>

                    <div className="flex min-w-0 flex-col px-5 py-7 sm:px-8 lg:px-12 lg:py-11">
                        <div aria-live="polite" className="overflow-hidden">
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.p
                                    key={paket.priceRange}
                                    initial={{ y: "100%" }}
                                    animate={{ y: 0 }}
                                    exit={{ y: "-100%" }}
                                    transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
                                    className="font-serif text-[clamp(1.45rem,3.4vw,3rem)] leading-[1.15] tracking-[-0.03em]"
                                >
                                    {paket.priceRange}
                                </motion.p>
                            </AnimatePresence>
                        </div>

                        <div className="mt-7 grid gap-7 sm:grid-cols-2 sm:gap-10">
                            {kelompok.map((k) => (
                                <fieldset key={k.label} className="min-w-0">
                                    <legend className="font-medium">{k.label}</legend>
                                    <div className="mt-2">
                                        {k.isi.map((item) => {
                                            const ya = kebutuhan.includes(item);
                                            return (
                                                <label
                                                    key={item}
                                                    className="group relative flex min-h-12 cursor-pointer items-center gap-3.5 border-b border-line py-2.5 text-[0.95rem] leading-snug has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
                                                >
                                                    <input type="checkbox" checked={ya} onChange={() => tandai(item)} className="sr-only" />
                                                    <span
                                                        aria-hidden
                                                        className={`grid size-5 shrink-0 place-items-center border transition-colors duration-200 ${ya ? "border-ink bg-ink text-paper" : "border-mute group-hover:bg-mist"}`}
                                                    >
                                                        <Check className={`size-3.5 transition-transform duration-200 ease-layar ${ya ? "scale-100" : "scale-0"}`} strokeWidth={3} />
                                                    </span>
                                                    {item}
                                                </label>
                                            );
                                        })}
                                    </div>
                                </fieldset>
                            ))}
                        </div>

                        <p className="mt-7 text-[0.95rem] leading-relaxed">
                            <span className="font-medium">Sudah termasuk:</span>{" "}
                            <span className="text-mute">{paket.benefits.join(", ")}.</span>
                        </p>

                        <div className="mt-8 flex flex-col gap-5 lg:mt-auto lg:flex-row lg:items-center lg:pt-9">
                            <Button href={waLink(buatPesan(paket.title, kebutuhan))} className="shrink-0">
                                {kebutuhan.length ? `Kirim ${kebutuhan.length} Kebutuhan` : "Minta Estimasi"}
                            </Button>
                            <p className="text-sm leading-relaxed text-mute">{PRICING_DISCLAIMER}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
