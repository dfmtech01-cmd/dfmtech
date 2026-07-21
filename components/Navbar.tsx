"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { name: "Home", href: "#" },
  { name: "Serviços", href: "#servicos" },
  { name: "Sobre", href: "#sobre" },
  { name: "FAQ", href: "#faq" },
  { name: "Contato", href: "#contato" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="container">
        <nav className="glass mt-5 rounded-2xl px-6 py-4 flex items-center justify-between">

          <a href="#" className="flex items-center gap-3">

            <Image
              src="/logo.png"
              alt="DFMTECH"
              width={50}
              height={50}
              priority
            />

            <div>
              <h1 className="text-xl font-black tracking-wide">
                DFMTECH
              </h1>

              <p className="text-xs text-sky-400">
                Soluções em Tecnologia
              </p>
            </div>

          </a>

          <ul className="hidden md:flex items-center gap-8">

            {links.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="hover:text-sky-400 transition"
                >
                  {item.name}
                </a>
              </li>
            ))}

          </ul>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden"
          >
            {open ? <X size={30} /> : <Menu size={30} />}
          </button>

        </nav>

        {open && (
          <div className="glass rounded-2xl mt-2 p-6 md:hidden">

            <ul className="space-y-5">

              {links.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block hover:text-sky-400"
                  >
                    {item.name}
                  </a>
                </li>
              ))}

            </ul>

          </div>
        )}

      </div>
    </header>
  );
}