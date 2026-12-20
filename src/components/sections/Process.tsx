"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/data";

// Rute pelayaran dengan empat persinggahan, satu di awal tiap kolom
const RUTE = "M8 92 C90 20 200 20 308 78 S500 150 608 84 S800 18 908 70 S1110 120 1192 62";
const SINGGAH = [
    { x: 8, y: 92 },
    { x: 308, y: 78 },
    { x: 608, y: 84 },
    { x: 908, y: 70 },
];

// "KONSULTASI & BRIEFING" menjadi "Konsultasi & briefing"
const rapikan = (judul: string) => judul.charAt(0) + judul.slice(1).toLowerCase();

// Coretan "ACC" seperti tanda setuju dosen, ditulis saat perahu sampai di langkah terakhir
const GORESAN = [
    "M12 68C20 46 28 28 35 14 40 30 46 50 53 67",
    "M20 49C31 45 42 43 52 44",
    "M90 25C75 14 60 30 60 47 61 64 78 69 91 57",
    "M128 23C113 12 98 28 98 45 99 62 115 67 128 55",
    "M8 84C52 75 102 73 150 79 122 81 98 86 86 94",
];

function CoretanAcc({ tampil, className }: { tampil: boolean; className: string }) {
    return (
        <svg viewBox="0 0 158 100" aria-hidden className={className}>
            {GORESAN.map((d, i) => (
                <motion.path
                    key={d}
                    d={d}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={false}
                    animate={{ pathLength: tampil ? 1 : 0, opacity: tampil ? 1 : 0 }}
                    transition={{
                        pathLength: { duration: 0.28, delay: tampil ? i * 0.2 : 0, ease: "easeInOut" },
                        opacity: { duration: 0.01, delay: tampil ? i * 0.2 : 0.28 },
                    }}
                />
            ))}
        </svg>
    );
}

export default function Process() {
    const section = useRef<HTMLElement>(null);
    const jalur = useRef<SVGPathElement>(null);
    const perahu = useRef<SVGGElement>(null);
    const [sampai, setSampai] = useState(0);

    const { scrollYProgress } = useScroll({ target: section, offset: ["start 0.6", "end 0.95"] });
    const progres = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });

    useMotionValueEvent(progres, "change", (nilai) => {
        const p = Math.min(Math.max(nilai, 0), 1);
        setSampai(Math.min(3, Math.floor(p * 4 + 0.02)));
        if (!jalur.current || !perahu.current) return;
        const { x, y } = jalur.current.getPointAtLength(jalur.current.getTotalLength() * p);
        perahu.current.setAttribute("transform", `translate(${x} ${y})`);
    });

    return (
        <section ref={section} id="alur-kerja" className="bg-ink py-20 text-paper lg:py-32">
            <div className="wrap">
                <div className="flex items-end justify-between gap-10">
                    <h2 className="judul">Empat langkah sampai proyekmu selesai</h2>
                    <CoretanAcc tampil={sampai === 3} className="hidden w-32 shrink-0 -rotate-6 lg:block" />
                </div>

                <svg viewBox="-6 0 1206 170" aria-hidden className="mt-14 hidden w-full overflow-visible lg:block">
                    {/* Jalur polos dipakai menghitung posisi perahu */}
                    <path ref={jalur} d={RUTE} fill="none" stroke="#5a5a5a" strokeWidth="1.5" strokeDasharray="3 8" strokeLinecap="round" />
                    <motion.path d={RUTE} fill="none" stroke="#fff" strokeWidth="2" style={{ pathLength: progres }} />
                    {SINGGAH.map((s, i) => (
                        <circle
                            key={s.x}
                            cx={s.x}
                            cy={s.y}
                            r="7"
                            stroke="#fff"
                            strokeWidth="2"
                            className={`transition-[fill] duration-500 ${i <= sampai ? "fill-paper" : "fill-ink"}`}
                        />
                    ))}
                    <g ref={perahu} transform="translate(8 92)">
                        <g transform="translate(0 -14)" fill="#fff">
                            <path d="M2 -46C16 -32 27 -16 31 -2 20 -5 11 -5 2 -2zM-2 -38C-7 -22 -14 -10 -23 -2c8-2 14-2 21 0z" />
                            <path d="M-26 4C-6 8 16 7 36 4 30 13 20 15 8 15-8 15-20 12-26 4z" />
                        </g>
                    </g>
                </svg>

                <div className="relative mt-12 lg:mt-6">
                    {/* Versi HP: garis rute vertikal */}
                    <div aria-hidden className="absolute top-2 bottom-2 left-[5px] w-px bg-mute lg:hidden">
                        <motion.div style={{ scaleY: progres }} className="h-full w-px origin-top bg-paper" />
                    </div>
                    <ol className="lg:grid lg:grid-cols-4">
                        {PROCESS_STEPS.map((langkah, i) => (
                            <li key={langkah.number} className="relative pb-10 pl-9 last:pb-0 lg:pr-10 lg:pb-0 lg:pl-0">
                                <span
                                    aria-hidden
                                    className={`absolute top-2 left-0 size-[11px] rounded-full border-2 border-paper transition-colors duration-500 lg:hidden ${i <= sampai ? "bg-paper" : "bg-ink"}`}
                                />
                                <h3 className="font-serif text-2xl leading-tight tracking-[-0.015em]">{rapikan(langkah.title)}</h3>
                                <p className={`mt-3 leading-relaxed transition-colors duration-500 ${i <= sampai ? "text-paper" : "text-ash"}`}>
                                    {langkah.description}
                                </p>
                                {i === PROCESS_STEPS.length - 1 && (
                                    <CoretanAcc tampil={sampai === 3} className="mt-5 w-28 -rotate-6 lg:hidden" />
                                )}
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
