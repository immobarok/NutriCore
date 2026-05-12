"use client";

import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Send } from "lucide-react";
import { RippleButton } from "@/components/animate-ui/primitives/buttons/ripple";

const ContactForm = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full"
    >
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1a3c1a] tracking-tight">
          Get In Touch
        </h2>
        <p className="mt-2 text-muted-foreground">
          Have a project in mind? Fill out the form and we&apos;ll get back to
          you within 24 hours.
        </p>
      </div>

      <form
        className="flex flex-col gap-6"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="firstName" className="text-[#1a3c1a] font-medium">
              First Name
            </Label>
            <Input
              id="firstName"
              placeholder="Jane"
              className="h-12 rounded-xl border-[#1a3c1a]/10 bg-white/50 backdrop-blur-sm focus:border-[#1a3c1a]/30 focus:ring-[#1a3c1a]/20"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName" className="text-[#1a3c1a] font-medium">
              Last Name
            </Label>
            <Input
              id="lastName"
              placeholder="Doe"
              className="h-12 rounded-xl border-[#1a3c1a]/10 bg-white/50 backdrop-blur-sm focus:border-[#1a3c1a]/30 focus:ring-[#1a3c1a]/20"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-[#1a3c1a] font-medium">
            Email Address
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="jane@example.com"
            className="h-12 rounded-xl border-[#1a3c1a]/10 bg-white/50 backdrop-blur-sm focus:border-[#1a3c1a]/30 focus:ring-[#1a3c1a]/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="subject" className="text-[#1a3c1a] font-medium">
            Subject
          </Label>
          <Input
            id="subject"
            placeholder="Project inquiry"
            className="h-12 rounded-xl border-[#1a3c1a]/10 bg-white/50 backdrop-blur-sm focus:border-[#1a3c1a]/30 focus:ring-[#1a3c1a]/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="message" className="text-[#1a3c1a] font-medium">
            Message
          </Label>
          <Textarea
            id="message"
            rows={5}
            placeholder="Tell us about your project..."
            className="rounded-xl border-[#1a3c1a]/10 bg-white/50 backdrop-blur-sm resize-none focus:border-[#1a3c1a]/30 focus:ring-[#1a3c1a]/20"
          />
        </div>

        <RippleButton
          type="submit"
          className="justify-center px-6 w-full py-3 rounded-xl bg-primary text-white transition-colors duration-300 flex items-center"
        >
          <span>Send Message</span>
          <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </RippleButton>
      </form>
    </motion.div>
  );
};

export default ContactForm;
