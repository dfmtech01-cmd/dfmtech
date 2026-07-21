"use client";

import { motion } from "framer-motion";
import {
  Users,
  MonitorSmartphone,
  Wifi,
  Award,
} from "lucide-react";

const counters = [
  {
    icon: Users,
    number: "200+",
    label: "Clientes Atendidos",
  },
  {
    icon: MonitorSmartphone,
    number: "120+",
    label: "Computadores Reparados",
  },
  {
    icon: Wifi,
    number: "30+",
    label: "Limpezas Técnicas",
  },
  {
    icon: Award,
    number: "80+",
    label: "Redes Configuradas",
  },
];

export default function Counters() {
  return (
    <section className="py-24 bg-slate-950/40">
      <div className="container">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {counters.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card p-8 text-center"
              >
                <div className="flex justify-center mb-5">
                  <div className="rounded-full bg-sky-500/10 p-4">
                    <Icon className="w-10 h-10 text-sky-400" />
                  </div>
                </div>

                <h3 className="text-5xl font-black text-sky-400">
                  {item.number}
                </h3>

                <p className="mt-3 text-slate-400">
                  {item.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}