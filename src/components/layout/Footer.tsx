import Image from "next/image";
import { SiInstagram, SiTiktok, SiWhatsapp } from "react-icons/si";
import { CONTACT, SOCIALS } from "@/lib/data";

const NAVIGASI = [
    { href: "#portofolio", label: "Portofolio" },
    { href: "#layanan", label: "Layanan & Harga" },
    { href: "#alur-kerja", label: "Alur Kerja" },
    { href: "#benefit", label: "Kenapa Codevela" },
    { href: "#faq", label: "FAQ" },
];

const SOSIAL = [
    { href: CONTACT.primaryWaLink, label: "WhatsApp", Ikon: SiWhatsapp },
    { href: SOCIALS.instagram, label: "Instagram", Ikon: SiInstagram },
    { href: SOCIALS.tiktok, label: "TikTok", Ikon: SiTiktok },
];

export default function Footer() {
    return (
        <footer className="bg-ink pb-8 text-paper">
            <div className="wrap">
                <div className="flex flex-col gap-10 border-t border-mute pt-10 lg:flex-row lg:items-center lg:justify-between">
                    <Image src="/logo-mark.png" alt="Codevela" width={406} height={183} className="h-14 w-auto self-start invert" />
                    <nav aria-label="Navigasi footer">
                        <ul className="flex flex-wrap gap-x-7">
                            {NAVIGASI.map((l) => (
                                <li key={l.href}>
                                    <a href={l.href} className="inline-flex min-h-11 min-w-11 items-center text-[0.95rem] text-ash transition-colors hover:text-paper">{l.label}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <ul className="-ml-3 flex gap-1 lg:-mr-3 lg:ml-0">
                        {SOSIAL.map(({ href, label, Ikon }) => (
                            <li key={label}>
                                <a
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    className="grid size-11 place-items-center text-ash transition-colors hover:text-paper"
                                >
                                    <Ikon aria-hidden className="size-5" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="mt-10 flex flex-col gap-1 text-sm text-ash sm:flex-row sm:justify-between">
                    <p>© {new Date().getFullYear()} Codevela. All rights reserved.</p>
                    <p>Clean Code · On-Time · Guaranteed</p>
                </div>
            </div>
        </footer>
    );
}
