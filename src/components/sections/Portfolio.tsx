"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import Button from "@/components/ui/Button";
import { PORTFOLIO, PORTFOLIO_CATEGORIES, PortfolioCategory, PortfolioItem, waLink } from "@/lib/data";

const LAYAR = [0.2, 0.8, 0.2, 1] as const;

function Gambar({ item }: { item: PortfolioItem }) {
    const daftar = item.images ?? (item.imageUrl ? [item.imageUrl] : []);
    const hp = daftar.find((src) => src.includes("phone"));
    const utama = daftar.find((src) => src !== hp);
    const tujuan = item.liveUrl ?? item.githubUrl;
    const zoom = "transition-transform duration-700 ease-layar group-hover/gambar:scale-[1.025]";

    // Proyek mobile: banner dan layar HP berdampingan supaya tidak saling menutupi
    const isi = hp && utama ? (
        <span className="grid gap-3 sm:grid-cols-[1.776fr_0.7fr]">
            <span className="relative block aspect-[993/559] overflow-hidden border border-line">
                <Image src={utama} alt={`Tampilan ${item.title}`} fill sizes="(max-width: 1024px) 92vw, 560px" className={`object-cover ${zoom}`} />
            </span>
            <span className="relative block h-80 overflow-hidden border border-line bg-mist sm:h-auto">
                <Image src={hp} alt={`Aplikasi ${item.title} di ponsel`} fill sizes="200px" className={`object-contain p-4 ${zoom}`} />
            </span>
        </span>
    ) : (
        <span className="block border border-line">
            {item.liveUrl && (
                <span className="flex items-center gap-3 border-b border-line bg-mist px-3 py-2 sm:px-4">
                    <span aria-hidden className="flex gap-1.5">
                        {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-ash" />)}
                    </span>
                    <span className="flex min-w-0 flex-1 items-center justify-between gap-3 bg-paper px-3 py-1.5 text-sm">
                        <span className="truncate">{new URL(item.liveUrl).host}</span>
                        <ArrowUpRight aria-hidden className="size-4 shrink-0 transition-transform duration-300 ease-layar group-hover/gambar:translate-x-0.5 group-hover/gambar:-translate-y-0.5" />
                    </span>
                </span>
            )}
            <span className="relative block aspect-[16/8.4] overflow-hidden">
                {utama && (
                    <Image src={utama} alt={`Tampilan ${item.title}`} fill sizes="(max-width: 1024px) 92vw, 760px" className={`object-cover object-left-top ${zoom}`} />
                )}
            </span>
        </span>
    );

    return tujuan ? (
        <a
            href={tujuan}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Buka ${item.title} di ${item.liveUrl ? new URL(item.liveUrl).host : "GitHub"}`}
            className="group/gambar block"
        >
            {isi}
        </a>
    ) : (
        <div className="group/gambar">{isi}</div>
    );
}

function Detail({ item }: { item: PortfolioItem }) {
    return (
        <div>
            <Gambar item={item} />
            <p className="mt-6 max-w-[38rem] font-serif text-xl leading-snug tracking-[-0.01em] sm:text-2xl">{item.tagline}</p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 sm:gap-8">
                <div>
                    <h3 className="font-medium">Tantangan</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-mute">{item.challenge}</p>
                </div>
                <div>
                    <h3 className="font-medium">Solusi</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-mute">{item.solution}</p>
                </div>
            </div>

            <ul className="mt-6 grid gap-x-8 gap-y-2 text-[0.95rem] sm:grid-cols-2">
                {item.highlights.map((h) => (
                    <li key={h} className="border-t border-line pt-2">{h}</li>
                ))}
            </ul>
            <p className="mt-5 text-sm text-mute">{item.stack.join(", ")}</p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button
                    href={waLink(`Halo Codevela, saya tertarik dengan proyek portofolio "${item.title}". Bisa konsultasi seputar proyek serupa?`)}
                >
                    Konsultasi Proyek Serupa
                </Button>
                {item.liveUrl && (
                    <a href={item.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">
                        <span className="tautan">Lihat Live Demo</span>
                    </a>
                )}
                {item.githubUrl && (
                    <a href={item.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">
                        <span className="tautan">GitHub</span>
                    </a>
                )}
            </div>
        </div>
    );
}

export default function Portfolio() {
    const [kategori, setKategori] = useState<PortfolioCategory>("Highlight");
    // Proyek klien bisnis dibuka pertama
    const [slug, setSlug] = useState<string | null>("chandra-kirana-indonesia");

    const daftar = kategori === "Highlight" ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === kategori);
    // Di desktop selalu ada proyek terbuka, di HP boleh tertutup semua
    const terbuka = daftar.find((p) => p.slug === slug) ?? daftar[0];

    const pilihKategori = (k: PortfolioCategory) => {
        setKategori(k);
        const baru = k === "Highlight" ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === k);
        if (!baru.some((p) => p.slug === slug)) setSlug(baru[0]?.slug ?? null);
    };

    return (
        <section id="portofolio" className="py-20 lg:py-28">
            <div className="wrap">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <h2 className="judul">Portofolio terpilih</h2>
                    <div role="group" aria-label="Saring portofolio" className="flex flex-wrap gap-1 lg:-mr-3.5">
                        {PORTFOLIO_CATEGORIES.map((k) => (
                            <button
                                key={k}
                                type="button"
                                aria-pressed={kategori === k}
                                onClick={() => pilihKategori(k)}
                                className={`min-h-11 px-3.5 text-[0.95rem] transition-colors duration-200 ${kategori === k ? "bg-ink text-paper" : "text-mute hover:bg-mist hover:text-ink"}`}
                            >
                                {k === "Highlight" ? "Semua" : k}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-10 lg:mt-14 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16">
                    <ul className="border-t border-ink lg:self-start">
                        {daftar.map((item) => {
                            const aktif = terbuka?.slug === item.slug;
                            const bukaHp = slug === item.slug;
                            return (
                                <li key={item.slug} className="border-b border-line">
                                    <button
                                        type="button"
                                        aria-expanded={bukaHp}
                                        onClick={() => {
                                            const desktop = window.matchMedia("(min-width: 64rem)").matches;
                                            setSlug(bukaHp && !desktop ? null : item.slug);
                                        }}
                                        className={`flex w-full items-start justify-between gap-4 py-5 text-left transition-[padding,color] duration-400 ease-layar hover:text-ink ${aktif ? "lg:pl-4" : "hover:pl-2 lg:text-mute"}`}
                                    >
                                        <span>
                                            <span className="block font-serif text-2xl leading-tight tracking-[-0.02em] lg:text-[1.7rem]">{item.title}</span>
                                            <span className="mt-1 block text-sm text-mute">{item.category}, {item.year}</span>
                                        </span>
                                        <Plus aria-hidden className={`mt-1 size-5 shrink-0 transition-transform duration-400 ease-layar lg:hidden ${bukaHp ? "rotate-45" : ""}`} />
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {bukaHp && (
                                            <motion.div
                                                initial={{ height: 0 }}
                                                animate={{ height: "auto" }}
                                                exit={{ height: 0 }}
                                                transition={{ duration: 0.45, ease: LAYAR }}
                                                className="overflow-hidden lg:hidden"
                                            >
                                                <div className="pb-8"><Detail item={item} /></div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Panggung desktop: proyek baru membentang dari kiri seperti layar */}
                    <div className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
                        <AnimatePresence mode="wait" initial={false}>
                            {terbuka && (
                                <motion.div
                                    key={terbuka.slug}
                                    initial={{ clipPath: "inset(0 100% 0 0)" }}
                                    animate={{ clipPath: "inset(0 0% 0 0)" }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.6, ease: LAYAR, opacity: { duration: 0.15 } }}
                                >
                                    <Detail item={terbuka} />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
