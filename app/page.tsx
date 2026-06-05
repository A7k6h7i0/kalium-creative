"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Check,
  Eye,
  Grid3X3,
  Layers3,
  Menu,
  MonitorSmartphone,
  MousePointer2,
  Play,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Zap
} from "lucide-react";

const demos = [
  {
    title: "Portfolio Studio",
    type: "WordPress",
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1100&q=80",
    accent: "bg-coral"
  },
  {
    title: "Architecture Lab",
    type: "HTML",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1100&q=80",
    accent: "bg-moss"
  },
  {
    title: "Fashion Editorial",
    type: "Shop",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1100&q=80",
    accent: "bg-citron"
  },
  {
    title: "Product Agency",
    type: "Next.js",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1100&q=80",
    accent: "bg-ink"
  },
  {
    title: "Creative Magazine",
    type: "WordPress",
    image: "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1100&q=80",
    accent: "bg-coral"
  },
  {
    title: "Minimal Store",
    type: "WooCommerce",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=80",
    accent: "bg-moss"
  }
];

const features = [
  ["Animated demo imports", "One-click installs with motion-rich first impressions."],
  ["ThemeForest ready", "Conversion sections, ratings, proof and purchase prompts."],
  ["Responsive layouts", "Desktop, tablet and mobile views are designed together."],
  ["Modern stack", "Next.js, TypeScript, Tailwind and Framer Motion."]
];

const stats = [
  ["50+", "Curated demos"],
  ["4.9", "Buyer rating"],
  ["180k", "Happy users"],
  ["12", "Niche packs"]
];

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.35], [0, -120]);
  const heroScale = useTransform(scrollYProgress, [0, 0.35], [1, 0.94]);

  return (
    <main className="min-h-screen overflow-hidden text-ink">
      <div className="noise" />

      <header className="fixed left-0 right-0 top-0 z-50 border-b border-black/10 bg-paper/82 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a className="font-display text-xl font-bold tracking-normal" href="#top">
            Kalium
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#demos">Demos</a>
            <a href="#features">Features</a>
            <a href="#showcase">Showcase</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <div className="flex items-center gap-2">
            <button className="hidden h-10 items-center gap-2 rounded-full border border-black/15 px-4 text-sm font-semibold sm:flex">
              <Search size={16} />
              Explore
            </button>
            <button className="flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-white shadow-soft">
              <ShoppingBag size={16} />
              Buy
            </button>
            <button className="grid h-10 w-10 place-items-center rounded-full border border-black/15 md:hidden" aria-label="Open menu">
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      <section id="top" className="relative min-h-screen pt-16">
        <motion.div style={{ y: heroY, scale: heroScale }} className="absolute inset-x-0 top-16 h-[calc(100vh-4rem)]">
          <Image
            src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=2200&q=85"
            alt="Creative architecture and design preview"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/76 via-black/36 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-paper via-transparent to-transparent" />
        </motion.div>

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl items-center px-4 pb-24 pt-10 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-white">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/14 px-4 py-2 text-sm font-semibold backdrop-blur"
            >
              <Sparkles size={16} />
              Creative themes for professionals
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="font-display text-5xl font-bold leading-[0.96] tracking-normal sm:text-7xl lg:text-8xl"
            >
              Kalium Creative Themes
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="mt-6 max-w-2xl text-base leading-8 text-white/84 sm:text-xl"
            >
              A premium marketplace presentation for WordPress, HTML and modern app templates, built to make buyers stop, preview and purchase with confidence.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <a className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-ink" href="#demos">
                View demos <ArrowRight size={17} />
              </a>
              <a className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/40 px-6 text-sm font-bold text-white backdrop-blur" href="#showcase">
                <Play size={17} /> Watch preview
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="-mt-20 pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-3 rounded-[2rem] border border-black/10 bg-paper/88 p-3 shadow-soft backdrop-blur md:grid-cols-4">
            {stats.map(([value, label]) => (
              <div key={label} className="rounded-[1.4rem] bg-white/70 p-6">
                <p className="font-display text-4xl font-bold">{value}</p>
                <p className="mt-1 text-sm font-semibold text-black/55">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-y border-black/10 bg-ink py-4 text-paper">
        <div className="mask-fade flex whitespace-nowrap">
          <div className="marquee flex gap-12 pr-12 font-display text-2xl font-bold">
            {Array.from({ length: 2 }).map((_, loop) =>
              ["Portfolio", "Agency", "Shop", "Architecture", "Blog", "Photography", "Studio", "SaaS"].map((item) => (
                <span key={`${loop}-${item}`} className="inline-flex items-center gap-12">
                  {item}
                  <Star className="fill-citron text-citron" size={18} />
                </span>
              ))
            )}
          </div>
        </div>
      </section>

      <section id="demos" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-coral">Demo library</p>
              <h2 className="font-display text-4xl font-bold tracking-normal sm:text-6xl">Choose the theme that sells the idea first.</h2>
            </div>
            <div className="flex w-full max-w-md items-center gap-2 rounded-full border border-black/10 bg-white p-2">
              <Search className="ml-3 text-black/45" size={18} />
              <span className="flex-1 text-sm font-semibold text-black/45">Search demos, layouts, niches</span>
              <button className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white" aria-label="Search demos">
                <ArrowRight size={17} />
              </button>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {demos.map((demo, index) => (
              <motion.article
                key={demo.title}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: index * 0.04 }}
                whileHover={{ y: -8 }}
                className="group overflow-hidden rounded-[1.6rem] border border-black/10 bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={demo.image} alt={demo.title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent opacity-80" />
                  <span className={`absolute left-4 top-4 rounded-full ${demo.accent} px-3 py-1 text-xs font-bold text-white`}>{demo.type}</span>
                  <button className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-white text-ink opacity-0 shadow-soft transition group-hover:opacity-100" aria-label={`Preview ${demo.title}`}>
                    <Eye size={18} />
                  </button>
                </div>
                <div className="flex items-center justify-between p-5">
                  <h3 className="font-display text-xl font-bold">{demo.title}</h3>
                  <ArrowRight className="transition group-hover:translate-x-1" size={18} />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-moss">Built for buyers</p>
            <h2 className="font-display text-4xl font-bold tracking-normal sm:text-6xl">Everything feels ready before they click buy.</h2>
            <p className="mt-5 text-lg leading-8 text-black/60">
              The page combines rich visual previews, fast scanning, proof points and smooth movement so theme shoppers can compare options quickly.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map(([title, text], index) => {
              const icons = [Zap, ShoppingBag, MonitorSmartphone, Layers3];
              const Icon = icons[index];
              return (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="rounded-[1.4rem] border border-black/10 bg-paper p-6"
                >
                  <div className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-ink text-white">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-2xl font-bold">{title}</h3>
                  <p className="mt-3 leading-7 text-black/60">{text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="showcase" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-ink p-4 text-white shadow-soft sm:p-8">
            <div className="absolute right-6 top-6 hidden gap-2 sm:flex">
              <span className="h-3 w-3 rounded-full bg-coral" />
              <span className="h-3 w-3 rounded-full bg-citron" />
              <span className="h-3 w-3 rounded-full bg-moss" />
            </div>
            <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
              <div className="p-2 sm:p-4">
                <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-citron">Live preview</p>
                <h2 className="font-display text-4xl font-bold sm:text-5xl">Interactive screens that behave like the product.</h2>
                <p className="mt-5 leading-8 text-white/66">
                  Smooth hover states, pinned visual rhythm and compact controls make the preview feel premium without slowing the buyer down.
                </p>
                <div className="mt-8 flex gap-3">
                  <button className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink" aria-label="Open grid">
                    <Grid3X3 size={19} />
                  </button>
                  <button className="grid h-12 w-12 place-items-center rounded-full border border-white/20 text-white" aria-label="Select">
                    <MousePointer2 size={19} />
                  </button>
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0, rotateX: 8, y: 30 }}
                whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                viewport={{ once: true }}
                className="relative aspect-[16/10] overflow-hidden rounded-[1.35rem] bg-paper"
              >
                <Image
                  src="https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1800&q=85"
                  alt="Website design workspace"
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 grid gap-3 rounded-[1rem] bg-white/88 p-3 text-ink backdrop-blur sm:grid-cols-3">
                  {["Header", "Gallery", "Checkout"].map((item) => (
                    <div key={item} className="rounded-xl border border-black/10 p-3">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-black/40">{item}</p>
                      <div className="mt-3 h-2 rounded-full bg-black/12" />
                      <div className="mt-2 h-2 w-2/3 rounded-full bg-black/12" />
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-ink py-20 text-white sm:py-28">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.22em] text-citron">Launch offer</p>
          <h2 className="font-display text-4xl font-bold sm:text-6xl">Put the strongest theme first.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/68">
            A polished ThemeForest-ready showcase for creative templates, complete with demo browsing, proof, responsive layouts and purchase-focused CTAs.
          </p>
          <div className="mx-auto mt-10 max-w-xl rounded-[1.7rem] border border-white/12 bg-white/8 p-6 text-left backdrop-blur">
            {["Next.js + TypeScript setup", "Tailwind design system", "Framer Motion interactions", "Responsive marketplace sections"].map((item) => (
              <div key={item} className="flex items-center gap-3 border-b border-white/10 py-4 last:border-0">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-citron text-ink">
                  <Check size={16} />
                </span>
                <span className="font-semibold">{item}</span>
              </div>
            ))}
            <button className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-coral px-6 py-4 font-bold text-white">
              Start selling <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
