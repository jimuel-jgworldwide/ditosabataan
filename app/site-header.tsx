"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/story", label: "Know our story" },
  { href: "/explore", label: "Explore Bataan" },
  { href: "/churches", label: "Heritage & sanctuary" },
  { href: "/stories", label: "Read stories" },
  { href: "/contact", label: "Get in touch" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="container header-inner">
    <Link href="/" className="brand" aria-label="Dito Sa Bataan home" onClick={() => setOpen(false)}><Image src="/dito-sa-bataan-logo.png" alt="" width={1800} height={546} className="brand-image" preload /></Link>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}<span aria-hidden="true">{open ? "×" : "☰"}</span></button>
    <nav id="main-nav" aria-label="Main navigation" className={open ? "nav-links nav-open" : "nav-links"}>{links.map(link => <Link key={link.href} href={link.href} className={pathname === link.href || pathname.startsWith(`${link.href}/`) ? "nav-active" : ""} onClick={() => setOpen(false)}>{link.label}</Link>)}</nav>
  </div></header>;
}
