"use client";

import AnimatedBackground from "./AnimatedBackground";
import { ArrowRight, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      <AnimatedBackground />

      <div className="container relative z-10">

        <div className="max-w-3xl">

          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .5 }}
            className="inline-block rounded-full border border-sky-500/30 bg-sky-500/10 px-5 py-2 text-sm text-sky-400"
          >
            DFMTECH • Soluções em Tecnologia
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8 }}
            className="mt-8 text-5xl font-black leading-tight md:text-7xl"
          >
            Tecnologia que
            <span className="text-sky-400"> conecta</span>,
            <br />
            protege e acelera
            <br />
            seu dia a dia.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .4 }}
            className="subtitle mt-8 text-lg"
          >
            Especialistas em manutenção de computadores,
            notebooks, montagem de PCs Gamer,
            upgrades, redes Wi-Fi,
            suporte técnico e soluções completas
            para empresas e residências.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .7 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="https://wa.me/5511915067114"
              target="_blank"
              className="btn btn-primary"
            >
              Solicitar Orçamento

              <ArrowRight
                size={20}
                className="ml-2"
              />
            </a>

            <a
              href="https://wa.me/5511915067114"
              target="_blank"
              className="btn btn-outline"
            >
              <MessageCircle
                size={20}
                className="mr-2"
              />

              WhatsApp
            </a>

          </motion.div>

          <div className="mt-16 flex flex-wrap gap-8">

            <div>
              <h2 className="text-4xl font-black text-sky-400">
                +200
              </h2>

              <p className="text-slate-400">
                Clientes atendidos
              </p>
            </div>

            <div>
              <h2 className="text-4xl font-black text-green-400">
                +190
              </h2>

              <p className="text-slate-400">
                Equipamentos reparados
              </p>
            </div>

            <div>
              <h2 className="text-4xl font-black text-yellow-400">
                03+
              </h2>

              <p className="text-slate-400">
                Anos de experiência
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}