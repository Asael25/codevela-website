"use client";

import { useState, type CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
    SiDocker, SiFlutter, SiGithub, SiLaravel, SiMysql, SiNextdotjs, SiNodedotjs, SiPhp,
    SiPostgresql, SiPostman, SiPython, SiReact, SiSupabase, SiTailwindcss, SiTypescript,
} from "react-icons/si";
import { TECH_STACK } from "@/lib/data";

const IKON: Record<string, IconType> = {
    SiDocker, SiFlutter, SiGithub, SiLaravel, SiMysql, SiNextdotjs, SiNodedotjs, SiPhp,
    SiPostgresql, SiPostman, SiPython, SiReact, SiSupabase, SiTailwindcss, SiTypescript,
};

// Satu baris di desktop, tiga baris di HP, seperti potongan tabel periodik
export default function TechStack() {
    const [pilihan, setPilihan] = useState(0);
    const aktif = TECH_STACK[pilihan];

    return (
        <section id="teknologi" className="pb-16 lg:pb-24">
            <div className="wrap">
                <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
                    <h2 className="judul">Teknologi yang kami pakai</h2>
                    <p aria-live="polite" className="text-mute lg:pb-1.5 lg:text-right">
                        <span className="font-medium text-ink">{aktif.name}</span>, {aktif.category}
                    </p>
                </div>
                <ul className="mt-6 grid grid-cols-5 border-t border-l border-ink lg:mt-8 lg:grid-cols-15">
                    {TECH_STACK.map((t, i) => {
                        const Ikon = IKON[t.icon];
                        return (
                            <li key={t.name} className="border-r border-b border-ink">
                                <button
                                    type="button"
                                    aria-pressed={i === pilihan}
                                    onClick={() => setPilihan(i)}
                                    onMouseEnter={() => setPilihan(i)}
                                    onFocus={() => setPilihan(i)}
                                    style={{ "--warna": t.color } as CSSProperties}
                                    className={`flex h-full w-full flex-col items-center gap-2 px-0.5 pt-3.5 pb-2.5 transition-colors duration-200 focus-visible:-outline-offset-4 lg:pt-5 lg:pb-4 ${i === pilihan ? "bg-mist" : ""}`}
                                >
                                    {Ikon && (
                                        <Ikon aria-hidden className={`size-6 transition duration-300 ease-layar lg:size-7 ${i === pilihan ? "scale-110 text-(--warna)" : ""}`} />
                                    )}
                                    <span className="grid min-h-7 place-items-center text-center text-[0.6875rem] leading-tight font-medium sm:text-xs">{t.name}</span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
