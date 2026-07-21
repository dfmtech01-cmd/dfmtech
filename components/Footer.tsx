"use client";

import { Cpu } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 py-10">
      <div className="container">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div className="flex items-center gap-3">
            <Cpu className="w-8 h-8 text-sky-400" />

            <div>
              <h3 className="text-xl font-bold">
                <span className="text-sky-400">DFM</span>TECH
              </h3>

              <p className="text-slate-500 text-sm">
                Tecnologia que conecta, protege e acelera.
              </p>
            </div>
          </div>

          <div className="text-slate-500 text-center md:text-right">
            © 2026 DFMTECH
            <br />
            Todos os direitos reservados.
          </div>

        </div>

      </div>
    </footer>
  );
}