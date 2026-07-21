"use client";

import { motion } from "framer-motion";
import {
  Laptop,
  Monitor,
  Cpu,
  Wrench,
  ShieldCheck,
  HardDrive,
  Wifi,
  Network,
  Printer,
  Database,
  Cable,
  Building2,
  BrushCleaning,
  Bug,
  Settings,
  Gamepad2,
} from "lucide-react";

const services = [
  { icon: Monitor, title: "Manutenção de Computadores" },
  { icon: Laptop, title: "Manutenção de Notebooks" },
  { icon: BrushCleaning, title: "Limpeza Técnica" },
  { icon: Cpu, title: "Troca de Pasta Térmica" },
  { icon: Gamepad2, title: "Montagem de PC Gamer" },
  { icon: HardDrive, title: "Upgrade de Hardware" },
  { icon: Wifi, title: "Amplificação de Sinal Wi-Fi" },
  { icon: Cable, title: "Organização de Cabos" },
  { icon: Network, title: "Instalação de Redes" },
  { icon: Building2, title: "Preparação de Escritórios" },
  { icon: Settings, title: "Instalação de Windows" },
  { icon: Wrench, title: "Formatação" },
  { icon: Database, title: "Backup" },
  { icon: Bug, title: "Remoção de Vírus" },
  { icon: Printer, title: "Configuração de Impressoras" },
  { icon: ShieldCheck, title: "Suporte Técnico" },
];

export default function Services() {
  return (
    <section id="servicos">
      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sky-400 uppercase tracking-[6px] font-bold">
            SERVIÇOS
          </span>

          <h2 className="title mt-4">
            Soluções completas em tecnologia
          </h2>

          <p className="subtitle mx-auto mt-6">
            Atendimento residencial e empresarial com equipamentos profissionais
            e técnicos especializados.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="card p-8"
              >
                <div className="mb-6 inline-flex rounded-2xl bg-sky-500/10 p-4">
                  <Icon className="h-8 w-8 text-sky-400" />
                </div>

                <h3 className="mb-3 text-xl font-bold">
                  {service.title}
                </h3>

                <p className="text-slate-400">
                  Atendimento rápido, equipamentos profissionais e garantia dos
                  serviços prestados.
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}