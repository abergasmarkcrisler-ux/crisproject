"use client"

import Link from "next/link";
import {usePathname} from "next/navigation"

export default function Header() {
    const pathname = usePathname();

    const links = [
        { href: "/", label: "Home" },
        { href: "/about", label: "About" },
        { href: "/project", label: "Project" },
        { href: "/contact", label: "Contacts" }
    ]

    return (
        <div className="p-5">
            <div className="flex justify-between">
                <h1 className="text-3xl font-bold border-2 border-black bg-black text-white rounded-lg"> M </h1>
                <nav className="flex space-x-4">
                    {links.map((link) => (
                        <Link key={link.href} href={link.href} className={`mx-2 hover:text-blue-300 ${pathname === link.href ? "font-bold text-blue-500" : "font-normal"
                            }`}>
                            {link.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </div>
    )
}