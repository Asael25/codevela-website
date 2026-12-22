import Button from "@/components/ui/Button";
import { CONTACT } from "@/lib/data";

export default function CtaBanner() {
    return (
        <section id="kontak" className="bg-ink pt-24 pb-20 text-paper lg:pt-36 lg:pb-28">
            <div className="wrap">
                <h2 className="text-[clamp(2.6rem,7.4vw,7rem)] leading-[0.98] tracking-[-0.04em]">
                    Siap wujudkan
                    <span className="block font-serif font-[450] lg:pl-[1.1em]">proyek atau tugas kamu?</span>
                </h2>
                <div className="mt-10 flex flex-col gap-8 lg:mt-16 lg:flex-row lg:items-end lg:justify-between">
                    <p className="max-w-[30rem] text-lg leading-relaxed text-ash">
                        Diskusikan detail fitur, harga, dan deadline langsung dengan tim kami. Tanpa komitmen di awal.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        {CONTACT.admins.map((admin) => (
                            <Button key={admin.phone} href={admin.waLink} variant="paper">
                                WhatsApp {admin.name}
                            </Button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
