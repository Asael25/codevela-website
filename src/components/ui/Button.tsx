import { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type Props = {
    href: string;
    children: ReactNode;
    variant?: "ink" | "garis" | "paper";
    className?: string;
    onClick?: () => void;
};

const VARIAN = {
    ink: "bg-ink text-paper border-ink hover:bg-coal",
    garis: "bg-transparent border-current hover:bg-ink hover:text-paper hover:border-ink",
    paper: "bg-paper text-ink border-paper hover:bg-line hover:border-line",
};

export default function Button({ href, children, variant = "ink", className = "", onClick }: Props) {
    const keluar = href.startsWith("http");
    return (
        <a
            href={href}
            onClick={onClick}
            {...(keluar && { target: "_blank", rel: "noopener noreferrer" })}
            className={`group inline-flex min-h-12 items-center justify-center gap-2.5 border px-6 py-3 text-[0.95rem] font-medium transition duration-200 active:scale-[0.98] ${VARIAN[variant]} ${className}`}
        >
            {children}
            {keluar && (
                <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-transform duration-300 ease-layar group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
            )}
        </a>
    );
}
