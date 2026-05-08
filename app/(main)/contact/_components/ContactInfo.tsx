"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

import { IoMdMailOpen } from "react-icons/io";
import {
  FaMapMarked,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";
import {
  MdWifiCalling3,
  MdOutlineKeyboardDoubleArrowRight,
} from "react-icons/md";
import { FaSquareFacebook, FaXTwitter } from "react-icons/fa6";
import { LuCalendarClock } from "react-icons/lu";
import { HiOutlineLocationMarker } from "react-icons/hi";

const ContactInfo = () => {
  const contactDetails = [
    {
      icon: FaMapMarked,
      label: "Visit Us",
      value: "123 Botanical Lane, Green District",
      sub: "Portland, OR 97204",
    },
    {
      icon: IoMdMailOpen,
      label: "Email Us",
      value: "hello@studio.com",
      sub: "support@studio.com",
    },
    {
      icon: MdWifiCalling3,
      label: "Call Us",
      value: "+1 (555) 123-4567",
      sub: "Mon-Fri from 8am to 6pm",
    },
    {
      icon: LuCalendarClock,
      label: "Working Hours",
      value: "Monday — Friday",
      sub: "8:00 AM — 6:00 PM PST",
    },
  ];

  const socials = [
    { icon: FaInstagram, label: "Instagram", href: "#" },
    { icon: FaXTwitter, label: "Twitter", href: "#" },
    { icon: FaLinkedin, label: "LinkedIn", href: "#" },
    { icon: FaSquareFacebook, label: "Facebook", href: "#" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full"
    >
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-primary tracking-tight">
          Let&apos;s Talk
        </h2>
        <p className="mt-2 text-muted-foreground">
          Prefer to reach out directly? Here&apos;s how you can find us.
        </p>
      </div>

      <div className="space-y-4">
        {contactDetails.map((item, idx) => (
          <Card
            key={idx}
            className="group bg-card border-border backdrop-blur-md hover:bg-secondary transition-colors duration-300"
          >
            <CardContent className="flex items-start gap-4 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <item.icon className="h-5 w-5" />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                  {item.label}
                </p>
                <p className="text-foreground font-medium leading-snug">
                  {item.value}
                </p>
                <p className="text-muted-foreground text-sm">{item.sub}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Separator className="my-8 bg-border" />

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
          Follow Us
        </p>

        <div className="flex gap-3">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="flex h-12 w-12 items-center justify-center rounded-xl bg-card border border-border text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <social.icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>

      {/* <div className="mt-8 rounded-2xl overflow-hidden border border-border bg-card h-48 relative group">
        <div className="absolute inset-0 flex items-center justify-center text-primary/40">
          <HiOutlineLocationMarker className="h-8 w-8" />
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <Button
            variant="outline"
            size="sm"
            className="w-full rounded-lg border-border bg-secondary text-primary hover:bg-primary hover:text-primary-foreground"
          >
            Open in Google Maps
            <MdOutlineKeyboardDoubleArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div> */}
    </motion.div>
  );
};

export default ContactInfo;
