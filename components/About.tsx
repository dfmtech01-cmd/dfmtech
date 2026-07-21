"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const items = [
  "Atendimento residencial e empresarial",
  "Manutenção de Computadores",
  "Manutenção de Notebooks",
  "Infraestrutura de Redes",
  "Limpeza Técnica",
  "Suporte Especializado",
];

export default function About() {
  return (
    <section id="sobre" className="py-24">
      <div className="container grid lg:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sky-400 uppercase tracking-[6px] font-bold">
            SOBRE A DFMTECH
          </span>

          <h2 className="title mt-4">
            Tecnologia com qualidade e confiança.
          </h2>

          <p className="subtitle mt-6">
            Meu nome é Danilo e sou especialista em manutenção de computadores,
            notebooks e infraestrutura de redes. A DFMTECH nasceu para oferecer
            um atendimento rápido, transparente e com qualidade, tanto para
            clientes residenciais quanto empresariais.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-10">
            {items.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 className="text-sky-400 w-6 h-6" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <Image
            src="/eu.jpg"
            alt="Danilo - DFMTECH"
            width={450}
            height={650}
            className="rounded-3xl border border-sky-500/30 shadow-2xl shadow-sky-500/20"
          />
        </motion.div>

      </div>
    </section>
  );
}