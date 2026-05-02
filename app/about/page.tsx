"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
  Variants,
} from "framer-motion";
import {
  Leaf,
  FlaskConical,
  HeartPulse,
  Award,
  ArrowRight,
  CheckCircle2,
  Microscope,
  Globe,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

/* -------------------------------------------------------------------------- */
/*                               ANIMATION UTILS                              */
/* -------------------------------------------------------------------------- */

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

/* -------------------------------------------------------------------------- */
/*                                COUNTER COMPONENT                           */
/* -------------------------------------------------------------------------- */

function Counter({
  from,
  to,
  suffix = "",
}: {
  from: number;
  to: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, to, { duration: 2, ease: "easeOut" });
      return controls.stop;
    }
  }, [isInView, count, to]);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  HERO SECTION                              */
/* -------------------------------------------------------------------------- */

function HeroSection() {
  const heroImages = [
    {
      src: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80",
      alt: "Fresh botanical ingredients",
    },
    {
      src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
      alt: "Lab research preparation",
    },
    {
      src: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=900&q=80",
      alt: "Balanced nutrition and wellness",
    },
  ];

  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-background px-6 py-24">
      <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#1c3a13_1px,transparent_1px)] [background-size:24px_24px]" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <motion.div
          variants={fadeInUp}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-sm font-medium text-primary"
        >
          <Leaf className="h-4 w-4" />
          Science-Led Nutrition
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl"
        >
          We exist to make <span className="text-primary">optimal health</span>{" "}
          accessible.
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground"
        >
          NutriCore was born from a simple belief: nutrition should be rooted in
          rigorous science, not marketing hype. We bridge the gap between
          clinical research and daily wellness.
        </motion.p>

        <motion.div
          variants={fadeInUp}
          className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3"
        >
          {heroImages.map((image) => (
            <div
              key={image.alt}
              className="relative h-40 overflow-hidden rounded-2xl border border-border bg-muted shadow-sm"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 MISSION SECTION                            */
/* -------------------------------------------------------------------------- */

function MissionSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto grid container items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative aspect-4/3 overflow-hidden rounded-2xl bg-muted"
        >
          <Image
            src="https://i.ibb.co.com/wZgDsHX8/Screenshot-2026-04-24-062451.png"
            alt="Research lab workspace"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-linear-to-tr from-primary/30 to-transparent" />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Formulated at the intersection of nature and evidence.
          </motion.h2>

          <motion.p
            variants={fadeInUp}
            className="mt-6 text-lg text-muted-foreground"
          >
            Every ingredient in our portfolio is selected based on peer-reviewed
            studies, bioavailability data, and real-world efficacy. We
            don&apos;t follow trends; we follow the research.
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-8 space-y-4">
            {[
              "Clinically studied dosages in every formula",
              "Third-party tested for purity and potency",
              "Transparent sourcing from certified suppliers",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <span className="text-foreground/80">{item}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}


function StatsSection() {
  const stats = [
    { icon: FlaskConical, value: 12, suffix: "+", label: "Years of Research" },
    { icon: Microscope, value: 50, suffix: "+", label: "Clinical Studies" },
    { icon: Globe, value: 30, suffix: "K+", label: "Customers Worldwide" },
    { icon: ShieldCheck, value: 100, suffix: "%", label: "Transparency" },
  ];

  return (
    <section className="border-y border-border bg-background px-6 py-20">
      <div className="mx-auto container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="group relative overflow-hidden rounded-2xl border border-border bg-secondary/30 p-8 text-center transition-colors hover:border-primary/20 hover:bg-secondary/60"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary transition-transform group-hover:scale-110">
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="text-4xl font-bold text-foreground">
                <Counter from={0} to={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-2 text-sm font-medium text-muted-foreground">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                               FOUNDER SECTION                              */
/* -------------------------------------------------------------------------- */

function FounderSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="relative overflow-hidden rounded-3xl bg-primary text-primary-foreground"
        >
          <div className="grid lg:grid-cols-2">
            {/* Image Side */}
            <motion.div
              variants={fadeInUp}
              className="relative aspect-4/3 lg:aspect-auto"
            >
              <Image
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80"
                alt="Founder portrait"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-linear-to-r from-primary/70 via-transparent to-transparent lg:bg-gradient-to-t" />
            </motion.div>

            {/* Content Side */}
            <div className="flex flex-col justify-center p-10 lg:p-16">
              <motion.div variants={fadeInUp} className="mb-6">
                <span className="inline-block rounded-full bg-background/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-secondary">
                  Meet the Founder
                </span>
              </motion.div>

              <motion.h2
                variants={fadeInUp}
                className="text-3xl font-bold tracking-tight sm:text-4xl"
              >
                Dr. Elena Voss
              </motion.h2>
              <motion.p variants={fadeInUp} className="mt-2 text-secondary">
                PhD Nutritional Biochemistry, Stanford
              </motion.p>

              <motion.blockquote
                variants={fadeInUp}
                className="mt-8 border-l-2 border-secondary pl-6 italic text-primary-foreground/80"
              >
                &quot;I started NutriCore because I was tired of seeing people
                waste money on supplements with no scientific backing. The body
                is a complex system; it deserves solutions designed with
                precision, not guesswork.&quot;
              </motion.blockquote>

              <motion.div
                variants={fadeInUp}
                className="mt-8 flex flex-wrap gap-4"
              >
                <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
                  <Award className="h-4 w-4 text-secondary" />
                  <span>15+ Patents Filed</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
                  <HeartPulse className="h-4 w-4 text-secondary" />
                  <span>Former NIH Research Lead</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                VALUES SECTION                              */
/* -------------------------------------------------------------------------- */

function ValuesSection() {
  const values = [
    {
      icon: Microscope,
      title: "Evidence First",
      desc: "Every formulation begins with a review of the latest peer-reviewed literature. No ingredient is included without a clear mechanistic rationale.",
    },
    {
      icon: ShieldCheck,
      title: "Radical Transparency",
      desc: "We publish our certificates of analysis, source our raw materials from named suppliers, and never hide behind proprietary blends.",
    },
    {
      icon: Globe,
      title: "Sustainable Impact",
      desc: "From recyclable packaging to carbon-neutral shipping, we design our operations to respect both human health and planetary health.",
    },
  ];

  const valueImages = [
    {
      src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
      alt: "Colorful nutrient-rich foods",
    },
    {
      src: "https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?auto=format&fit=crop&w=900&q=80",
      alt: "Sustainable packaging and delivery",
    },
  ];

  return (
    <section className="bg-secondary/30 px-6 py-24">
      <div className="mx-auto container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="mb-16 text-center"
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            What drives us
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground"
          >
            Our principles are non-negotiable. They shape every decision we
            make, from the lab to your doorstep.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid gap-8 md:grid-cols-3"
        >
          {values.map((val, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-border bg-background p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-5 inline-flex rounded-lg bg-primary/15 p-3 text-primary">
                <val.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                {val.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {val.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {valueImages.map((image) => (
            <div
              key={image.alt}
              className="relative h-56 overflow-hidden rounded-2xl border border-border bg-muted shadow-sm"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 CTA SECTION                                */
/* -------------------------------------------------------------------------- */

function CTASection() {
  return (
    <section className="px-6 py-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-primary px-6 py-16 text-center text-primary-foreground sm:px-16"
      >
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Ready to rethink your nutrition?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
          Join thousands who have switched to supplements that actually work.
          Backed by science, crafted with care.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-background px-8 py-3.5 text-sm font-semibold text-primary transition-transform hover:scale-105"
          >
            Explore the Shop
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="/science"
            className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/80"
          >
            Read the Research
          </a>
        </div>
      </motion.div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  MAIN PAGE                                 */
/* -------------------------------------------------------------------------- */

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <MissionSection />
      <StatsSection />
      <FounderSection />
      <ValuesSection />
      <CTASection />
    </main>
  );
}
