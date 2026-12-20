"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Pause, Play } from "lucide-react";
import Button from "@/components/ui/Button";
import { CONTACT } from "@/lib/data";

// Pengganti saat WebGL tidak tersedia
function LayarStatis({ className }: { className: string }) {
    return (
        <svg
            viewBox="0 0 560 620"
            aria-hidden
            className={className}
        >
            <path d="M232 10h5v560h-5zM245 30C330 170 470 330 520 530 420 510 330 515 245 530zM224 70C190 250 110 420 20 530c80-22 140-18 204-8z" fill="#0b0b0b" />
            <path d="M10 560c180 18 360 10 540-8-50 50-120 62-240 62-130 0-230-14-300-54z" fill="#0b0b0b" />
        </svg>
    );
}

export default function Hero() {
    const section = useRef<HTMLElement>(null);
    const wadah = useRef<HTMLDivElement>(null);
    const teks = useRef<HTMLDivElement>(null);
    const adegan = useRef<{ hancurkan: () => void; jeda: (nilai: boolean) => void } | null>(null);
    const [dijeda, setDijeda] = useState(false);
    const [status, setStatus] = useState<"muat" | "siap" | "gagal">("muat");

    const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
    // Rentang ditulis penuh 0 sampai 1 supaya nilai akhirnya bertahan di scroll timeline bawaan browser
    const teksOpacity = useTransform(scrollYProgress, [0, 0.03, 0.16, 1], [1, 1, 0, 0]);
    const teksY = useTransform(scrollYProgress, [0, 0.16, 1], [0, -60, -60]);
    const teksTampil = useTransform(teksOpacity, (v) => (v < 0.02 ? "hidden" : "visible"));
    const akhirOpacity = useTransform(scrollYProgress, [0, 0.68, 0.84, 1], [0, 0, 1, 1]);
    const akhirY = useTransform(scrollYProgress, [0, 0.68, 0.84, 1], [24, 24, 0, 0]);
    const akhirTampil = useTransform(akhirOpacity, (v) => (v < 0.02 ? "hidden" : "visible"));

    useEffect(() => {
        let batal = false;

        (async () => {
            try {
                const fontMono = getComputedStyle(document.documentElement)
                    .getPropertyValue("--font-jetbrains-mono")
                    .trim() || "monospace";
                const [{ buatSailScene }] = await Promise.all([
                    import("@/components/hero/sailScene"),
                    document.fonts.load(`500 31px ${fontMono}`).catch(() => undefined),
                ]);
                if (batal || !wadah.current || !section.current || !teks.current) return;
                adegan.current = buatSailScene({
                    wadah: wadah.current,
                    section: section.current,
                    teks: teks.current,
                    fontMono,
                    diam: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
                    onSiap: () => setStatus("siap"),
                });
            } catch {
                if (!batal) setStatus("gagal");
            }
        })();

        return () => {
            batal = true;
            adegan.current?.hancurkan();
            adegan.current = null;
        };
    }, []);

    return (
        <section
            ref={section}
            id="beranda"
            className={`relative ${status === "gagal" ? "h-svh" : "h-[230svh] motion-reduce:h-svh"}`}
        >
            <div className="sticky top-0 h-svh min-h-[36rem] overflow-hidden">
                <div
                    ref={wadah}
                    aria-hidden
                    className={`absolute inset-0 transition-opacity duration-700 ${status === "siap" ? "opacity-100" : "opacity-0"}`}
                />
                {status === "gagal" && <LayarStatis className="absolute right-[6%] bottom-[10%] h-[74%] max-lg:hidden" />}

                <motion.div
                    style={status === "gagal" ? undefined : { opacity: teksOpacity, y: teksY, visibility: teksTampil }}
                    className="wrap pointer-events-none relative flex h-full flex-col justify-start pt-24 motion-reduce:visible! motion-reduce:transform-none! motion-reduce:opacity-100! sm:pt-28 lg:justify-center lg:pt-16"
                >
                    <div ref={teks}>
                        <h1 className="text-[clamp(2.3rem,5.3vw,5.4rem)] leading-[1.02] tracking-[-0.035em]">
                            <span className="hero-baris">
                                <span>Dari Codevela,</span>
                            </span>{" "}
                            <span className="font-serif font-[450] tracking-[-0.03em] lg:block lg:pl-[1.1em]">
                                <span className="hero-baris">
                                    <span style={{ animationDelay: "90ms" }}>untuk bisnismu</span>
                                </span>{" "}
                                <span className="inline-block">
                                    <span className="hero-baris">
                                        <span style={{ animationDelay: "180ms" }}>yang</span>
                                    </span>
                                </span>{" "}
                                <span className="relative inline-block">
                                    <span className="hero-baris">
                                        <span style={{ animationDelay: "180ms" }}>melaju.</span>
                                    </span>
                                    {/* Garis bawah pena, seperti menandai jawaban di buku catatan */}
                                    <svg viewBox="0 0 240 22" aria-hidden className="absolute top-[94%] left-0 w-full overflow-visible">
                                        <path
                                            d="M4 10C52 3 128 2 234 7 160 8 88 12 46 19"
                                            pathLength={1}
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="3.5"
                                            strokeLinecap="round"
                                            className="garis-pena"
                                        />
                                    </svg>
                                </span>
                            </span>
                        </h1>

                        <p
                            className="hero-muncul mt-7 max-w-[30rem] text-base leading-relaxed text-mute lg:mt-11 lg:text-lg"
                            style={{ animationDelay: "380ms" }}
                        >
                            Jasa pembuatan website dan aplikasi untuk bisnis, kebutuhan pribadi, dan tugas kuliah. Dikerjakan profesional, lengkap dengan dokumentasinya.
                        </p>

                        <div
                            className="hero-muncul pointer-events-auto mt-6 flex w-fit flex-wrap gap-2.5 max-sm:[&>a]:px-4 max-sm:[&>a]:text-sm sm:gap-3 lg:mt-9"
                            style={{ animationDelay: "480ms" }}
                        >
                            <Button href={CONTACT.primaryWaLink}>Konsultasi Gratis</Button>
                            <Button href="#portofolio" variant="garis" className="bg-paper">
                                Lihat Portofolio
                            </Button>
                        </div>

                        <p
                            className="hero-muncul mt-8 hidden text-sm text-mute lg:block"
                            style={{ animationDelay: "580ms" }}
                        >
                            10+ proyek selesai, respons cepat, garansi bug.
                        </p>
                    </div>
                    {status === "gagal" && <LayarStatis className="mx-auto min-h-0 w-full flex-1 py-6 lg:hidden" />}
                </motion.div>

                {status === "siap" && (
                    <button
                        type="button"
                        aria-label={dijeda ? "Putar animasi layar" : "Jeda animasi layar"}
                        onClick={() => {
                            adegan.current?.jeda(!dijeda);
                            setDijeda(!dijeda);
                        }}
                        className="absolute right-3 bottom-3 z-10 grid size-11 place-items-center bg-paper text-mute transition-colors hover:bg-ink hover:text-paper motion-reduce:hidden lg:right-6 lg:bottom-6"
                    >
                        {dijeda ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
                    </button>
                )}

                {status !== "gagal" && (
                    <motion.div
                        style={{ opacity: akhirOpacity, y: akhirY, visibility: akhirTampil }}
                        className="wrap absolute inset-x-0 bottom-[5svh] flex flex-col items-center gap-2 text-center motion-reduce:hidden"
                    >
                        <p className="font-serif text-[clamp(1.6rem,3vw,2.75rem)] leading-tight tracking-[-0.025em] text-balance">
                            Dari baris kode ke produk siap pakai.
                        </p>
                        <p className="max-w-[17rem] text-sm text-balance text-mute sm:max-w-none sm:text-base">
                            Contoh tampilan website bisnis dan aplikasi tugas akhir.
                        </p>
                    </motion.div>
                )}
            </div>
        </section>
    );
}
