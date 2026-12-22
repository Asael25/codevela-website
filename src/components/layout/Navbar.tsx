"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { CONTACT } from "@/lib/data";

const NAV_LINKS = [
    { href: "#portofolio", label: "Portofolio" },
    { href: "#layanan", label: "Layanan" },
    { href: "#alur-kerja", label: "Alur Kerja" },
    { href: "#benefit", label: "Kenapa Codevela" },
    { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [aktif, setAktif] = useState("");
    const tombolMenu = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const cekScroll = () => setScrolled(window.scrollY > 12);
        cekScroll();
        window.addEventListener("scroll", cekScroll, { passive: true });

        // Menu menyala saat section-nya melewati tengah layar
        const pengamat = new IntersectionObserver(
            (entri) => entri.forEach((e) => {
                if (e.isIntersecting) setAktif(`#${e.target.id}`);
            }),
            { rootMargin: "-45% 0px -50% 0px" },
        );
        document.querySelectorAll("main > section[id]").forEach((el) => pengamat.observe(el));

        return () => {
            window.removeEventListener("scroll", cekScroll);
            pengamat.disconnect();
        };
    }, []);

    useEffect(() => {
        if (!menuOpen) return;
        document.body.style.overflow = "hidden";
        const tutup = (e: KeyboardEvent) => {
            if (e.key !== "Escape") return;
            setMenuOpen(false);
            tombolMenu.current?.focus();
        };
        // Kalau layar melebar, menu mobile harus ikut tertutup
        const lebar = window.matchMedia("(min-width: 64rem)");
        const cekLebar = () => lebar.matches && setMenuOpen(false);
        window.addEventListener("keydown", tutup);
        lebar.addEventListener("change", cekLebar);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", tutup);
            lebar.removeEventListener("change", cekLebar);
        };
    }, [menuOpen]);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${scrolled || menuOpen ? "border-line bg-paper" : "border-transparent"}`}
        >
            <nav aria-label="Navigasi utama" className="wrap flex h-18 items-center justify-between">
                <a href="#beranda" onClick={() => setMenuOpen(false)} className="relative z-10 py-2">
                    <Image src="/logo-mark.png" alt="Codevela, kembali ke atas" width={406} height={183} loading="eager" className="h-10 w-auto" />
                </a>

                <ul className="hidden items-center gap-8 lg:flex">
                    {NAV_LINKS.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                aria-current={aktif === link.href ? "location" : undefined}
                                className="group relative block py-3 text-[0.95rem]"
                            >
                                {link.label}
                                <span
                                    aria-hidden
                                    className={`absolute inset-x-0 bottom-2 h-px origin-left bg-ink transition-transform duration-400 ease-layar group-hover:scale-x-100 ${aktif === link.href ? "scale-x-100" : "scale-x-0"}`}
                                />
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="hidden lg:block">
                    <Button href={CONTACT.primaryWaLink}>Konsultasi Gratis</Button>
                </div>

                <button
                    ref={tombolMenu}
                    type="button"
                    aria-expanded={menuOpen}
                    aria-controls="menu-mobile"
                    aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
                    onClick={() => setMenuOpen((v) => !v)}
                    className="relative z-10 -mr-3 grid size-12 place-items-center lg:hidden"
                >
                    <span aria-hidden className={`absolute h-0.5 w-6 bg-ink transition-transform duration-300 ease-layar ${menuOpen ? "rotate-45" : "-translate-y-1"}`} />
                    <span aria-hidden className={`absolute h-0.5 w-6 bg-ink transition-transform duration-300 ease-layar ${menuOpen ? "-rotate-45" : "translate-y-1"}`} />
                </button>
            </nav>

            <div
                id="menu-mobile"
                inert={!menuOpen}
                className={`fixed inset-x-0 top-18 bottom-0 overflow-y-auto bg-paper transition-[clip-path,visibility] duration-500 ease-layar lg:hidden ${menuOpen ? "visible [clip-path:inset(0)]" : "invisible [clip-path:inset(0_0_100%_0)]"}`}
            >
                <div className="wrap flex min-h-full flex-col justify-between gap-10 pt-6 pb-8">
                    <ul>
                        {NAV_LINKS.map((link) => (
                            <li key={link.href} className="border-b border-line">
                                <a href={link.href} onClick={() => setMenuOpen(false)} className="block py-4 font-serif text-3xl tracking-tight">
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <Button href={CONTACT.primaryWaLink} onClick={() => setMenuOpen(false)} className="w-full">
                        Konsultasi Gratis
                    </Button>
                </div>
            </div>
        </header>
    );
}
