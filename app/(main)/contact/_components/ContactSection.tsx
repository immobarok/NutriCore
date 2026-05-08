"use client";

import { Card } from "@/components/ui/card";
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

const ContactSection = () => {
  return (
    <section className="relative w-full bg-[#0f2a0f] py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)] bg-[length:24px_24px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <ContactInfo />

          <div className="relative">
            <Card className="border-0 shadow-2xl shadow-black/20 bg-white/95 backdrop-blur-xl rounded-3xl p-6 md:p-10">
              <ContactForm />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
