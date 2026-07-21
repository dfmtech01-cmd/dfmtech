"use client";

import { motion } from "framer-motion";
import { Monitor, Laptop, Network } from "lucide-react";

const specialties = [
  {
    icon: Monitor,
    title: "Manutenção de PCs",
    description:
      "Diagnóstico, limpeza, troca de peças, formatação, upgrades e manutenção preventiva para computadores.",
  },
  {
    icon: Laptop,
    title: "Notebooks",
    description:
      "Reparo de notebooks, troca de tela, teclado, SSD, memória, pasta térmica e instalação de Windows.",
  },
  {
    icon: Network,
    title: "Redes",
    description:
      "Instalação e configuração de redes Wi-Fi, cabeamento, roteadores, switches e infraestrutura para empresas.",
  },
];

export default function Specialties() {
  return (
    <section className="py-24">
      <div className="container">

        <div className="text-center mb-16">
          <span className="text-sky-400 uppercase tracking-[6px] font-bold">
            ESPECIALIDADES
          </span>

          <h2 className="title mt-4">
            O que fazemos de melhor
          </h2>

          <p className="subtitle mx-auto mt-6">
            Trabalhamos com soluções completas em tecnologia para residências e empresas.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">

          {specialties.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="card p-8 text-center"
              >
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-sky-500/10">
                  <Icon className="h-10 w-10 text-sky-400" />
                </div>

                <h3 className="mb-4 text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="text-slate-400 leading-7">
                  {item.description}
                </p>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}