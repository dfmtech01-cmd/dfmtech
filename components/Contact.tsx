"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contato" className="py-24">
      <div className="container">

        <div className="text-center mb-16">
          <span className="text-sky-400 uppercase tracking-[6px] font-bold">
            CONTATO
          </span>

          <h2 className="title mt-4">
            Entre em contato
          </h2>

          <p className="subtitle mt-6">
            Solicite um orçamento sem compromisso.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-3 gap-8"
        >
          <div className="card p-8 text-center">
            <Phone className="mx-auto text-sky-400 w-10 h-10 mb-5" />
            <h3 className="text-xl font-bold mb-3">
              Telefone / WhatsApp
            </h3>
            <p>(11) 91506-7114</p>
          </div>

          <div className="card p-8 text-center">
            <Mail className="mx-auto text-sky-400 w-10 h-10 mb-5" />
            <h3 className="text-xl font-bold mb-3">
              E-mail
            </h3>
            <p>contato@dfmtech.com.br</p>
          </div>

          <div className="card p-8 text-center">
            <MapPin className="mx-auto text-sky-400 w-10 h-10 mb-5" />
            <h3 className="text-xl font-bold mb-3">
              Atendimento
            </h3>
            <p>São Paulo e Região Metropolitana</p>
          </div>

        </motion.div>

      </div>
    </section>
  );
}