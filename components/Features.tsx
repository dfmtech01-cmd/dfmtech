"use client";

import { motion } from "framer-motion";
import {
  Clock3,
  ShieldCheck,
  BadgeCheck,
  House,
  Building2,
  Wrench,
} from "lucide-react";

const features = [
  {
    icon: Clock3,
    title: "Atendimento Rápido",
    text: "Agilidade no atendimento para resolver seu problema o quanto antes.",
  },
  {
    icon: ShieldCheck,
    title: "Garantia dos Serviços",
    text: "Todos os serviços executados possuem garantia.",
  },
  {
    icon: BadgeCheck,
    title: "Técnicos Especializados",
    text: "Profissionais experientes e capacitados em tecnologia.",
  },
  {
    icon: House,
    title: "Atendimento Residencial",
    text: "Vamos até você para maior comodidade.",
  },
  {
    icon: Building2,
    title: "Atendimento Empresarial",
    text: "Suporte completo para empresas e escritórios.",
  },
  {
    icon: Wrench,
    title: "Equipamentos Profissionais",
    text: "Ferramentas adequadas para um serviço de alta qualidade.",
  },
];

export default function Features() {
  return (
    <section className="py-24">
      <div className="container">

        <div className="text-center mb-16">
          <span className="text-sky-400 uppercase tracking-[6px] font-bold">
            DIFERENCIAIS
          </span>

          <h2 className="title mt-4">
            Por que escolher a DFMTECH?
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="card p-8"
              >
                <div className="mb-5 inline-flex rounded-xl bg-sky-500/10 p-4">
                  <Icon className="h-8 w-8 text-sky-400" />
                </div>

                <h3 className="text-xl font-bold mb-3">
                  {item.title}
                </h3>

                <p className="text-slate-400">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}