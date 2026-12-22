"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQS, FAQ_CATEGORIES, FAQCategory, waLink } from "@/lib/data";

export default function FAQ() {
    const [kategori, setKategori] = useState<FAQCategory>("Semua");
    const [buka, setBuka] = useState<string | null>(FAQS[0].question);
    const daftar = kategori === "Semua" ? FAQS : FAQS.filter((f) => f.category === kategori);

    return (
        <section id="faq" className="py-20 lg:py-28">
            <div className="wrap lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16">
                <div className="lg:sticky lg:top-28 lg:self-start">
                    <h2 className="judul">Tanya jawab</h2>
                    <p className="mt-4 max-w-[26rem] leading-relaxed text-mute">
                        Seputar garansi, kepemilikan source code, sistem pembayaran DP, dan alur pengerjaan.
                    </p>
                    <div role="group" aria-label="Saring pertanyaan" className="mt-7 flex flex-wrap gap-1 lg:flex-col lg:items-start">
                        {FAQ_CATEGORIES.map((k) => (
                            <button
                                key={k}
                                type="button"
                                aria-pressed={kategori === k}
                                onClick={() => setKategori(k)}
                                className={`min-h-11 px-3.5 text-[0.95rem] transition-colors duration-200 ${kategori === k ? "bg-ink text-paper" : "text-mute hover:bg-mist hover:text-ink"}`}
                            >
                                {k}
                            </button>
                        ))}
                    </div>
                </div>

                <ul className="mt-10 border-t border-ink lg:mt-2">
                    {daftar.map((f) => {
                        const terbuka = buka === f.question;
                        const id = `faq-${FAQS.indexOf(f)}`;
                        return (
                            <li key={f.question} className="border-b border-line">
                                <h3>
                                    <button
                                        type="button"
                                        aria-expanded={terbuka}
                                        aria-controls={id}
                                        onClick={() => setBuka(terbuka ? null : f.question)}
                                        className="flex w-full items-start justify-between gap-6 py-5 text-left font-serif text-xl leading-snug tracking-[-0.01em] transition-[padding] duration-400 ease-layar hover:pl-2 lg:text-2xl"
                                    >
                                        {f.question}
                                        <Plus aria-hidden className={`mt-1 size-5 shrink-0 transition-transform duration-400 ease-layar ${terbuka ? "rotate-45" : ""}`} />
                                    </button>
                                </h3>
                                <div id={id}>
                                    <AnimatePresence initial={false}>
                                        {terbuka && (
                                            <motion.div
                                                initial={{ height: 0 }}
                                                animate={{ height: "auto" }}
                                                exit={{ height: 0 }}
                                                transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                                                className="overflow-hidden"
                                            >
                                                <div className="max-w-[42rem] pb-8">
                                                    <p className="leading-relaxed text-mute">{f.answer}</p>
                                                    {f.keyPoints && (
                                                        <ul className="mt-5 list-disc space-y-1.5 pl-5 text-[0.95rem]">
                                                            {f.keyPoints.map((k) => <li key={k}>{k}</li>)}
                                                        </ul>
                                                    )}
                                                    <a
                                                        href={waLink(`Halo Codevela, saya ingin tanya lebih lanjut mengenai: "${f.question}"`)}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="mt-4 inline-flex min-h-11 items-center font-medium"
                                                    >
                                                        <span className="tautan">Tanya topik ini via WhatsApp</span>
                                                    </a>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
