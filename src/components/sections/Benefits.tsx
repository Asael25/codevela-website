import { BENEFITS, GUARANTEES } from "@/lib/data";

// Motif guilloche seperti pada sertifikat, dihitung sekali saat build
function roset(dasar: number, ayun: number, kelopak: number, fase: number) {
    const titik: string[] = [];
    for (let i = 0; i <= 360; i += 2) {
        const a = (i * Math.PI) / 180;
        const r = dasar + ayun * Math.sin(kelopak * a + fase);
        titik.push(`${(200 + r * Math.cos(a)).toFixed(1)} ${(200 + r * Math.sin(a)).toFixed(1)}`);
    }
    return `M${titik.join("L")}Z`;
}
const ROSET = [
    ...Array.from({ length: 12 }, (_, i) => roset(152, 34, 12, (i * Math.PI) / 6)),
    ...Array.from({ length: 10 }, (_, i) => roset(80, 30, 8, (i * Math.PI) / 5)),
];

export default function Benefits() {
    return (
        <section id="benefit" className="py-20 lg:py-28">
            <div className="wrap grid gap-16 lg:grid-cols-2 lg:gap-20">
                <div>
                    <h2 className="judul">Kenapa memilih Codevela</h2>
                    <dl className="mt-10 border-t border-ink lg:mt-14">
                        {BENEFITS.map((b) => (
                            <div key={b.title} className="border-b border-line py-7">
                                <dt className="font-serif text-2xl leading-tight tracking-[-0.02em] lg:text-[1.75rem]">{b.title}</dt>
                                <dd className="mt-2 max-w-[30rem] leading-relaxed text-mute">{b.description.replace("H-1", "H\u20111")}</dd>
                            </div>
                        ))}
                    </dl>
                </div>

                {/* Garansi dibingkai seperti sertifikat */}
                <div className="group overflow-hidden bg-ink p-3 text-paper">
                    <div className="relative flex h-full flex-col overflow-hidden border border-ash/60 px-6 py-9 sm:px-10 sm:py-11">
                        <svg
                            viewBox="0 0 400 400"
                            aria-hidden
                            className="absolute -top-28 -right-28 size-[22rem] transition-transform duration-[2.4s] ease-layar group-hover:rotate-45 sm:size-[26rem]"
                        >
                            <g fill="none" stroke="#fff" strokeWidth="0.6" opacity="0.5">
                                {ROSET.map((d, i) => <path key={i} d={d} />)}
                            </g>
                        </svg>
                        <h3 className="relative mt-48 font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.05] tracking-[-0.025em] sm:mt-56">
                            Garansi Codevela
                        </h3>
                        <dl className="relative mt-auto pt-8">
                            {GUARANTEES.map((g) => (
                                <div key={g.title} className="border-t border-ash/40 py-5 last:pb-0 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-6">
                                    <dt className="font-medium">{g.title}</dt>
                                    <dd className="mt-1 text-[0.95rem] leading-relaxed text-ash sm:mt-0">{g.description}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>
        </section>
    );
}
