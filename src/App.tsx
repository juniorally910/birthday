import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BadgeDollarSign,
  CakeSlice,
  ChevronUp,
  Flower2,
  Gift,
  Heart,
  HeartHandshake,
  HeartPulse,
  Laugh,
  Lightbulb,
  Map,
  Menu,
  Moon,
  Music,
  PartyPopper,
  ShieldCheck,
  Smile,
  Sparkles,
  Sprout,
  Star,
  Sunrise,
  Trophy,
  Users,
  Wind,
  X,
} from "lucide-react";
import type { ImgHTMLAttributes } from "react";
import photo1 from "./data/PAN_7955 copy 2.jpg.jpeg";
import photo2 from "./data/PAN_7968 copy.jpg.jpeg";
import photo3 from "./data/PAN_7976 copy.jpg.jpeg";

// ✏️ Change these two names — they're used across the whole page.
const HER_NAME = "Aimee";
const FROM_NAME = "Junior";

// Handwriting font used on the card and polaroids (loaded in App below).
const hand = { fontFamily: "'Caveat', 'Segoe Script', 'Bradley Hand', cursive" };

type Photo = {
  src: string;
  caption: string;
  position?: string; // focal point when cropped, e.g. "center top"
};

// 1–3 photos. The first is the hero background; the last is the closing card.
const photos: Photo[] = [
  { src: photo1, caption: "That famous smile", position: "center top" },
  { src: photo2, caption: "A heart of gold", position: "center top" },
  { src: photo3, caption: "Simply unforgettable", position: "center top" },
];

function ImageWithFallback({ src, alt, className = "", ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return <div className={`${className} grid place-items-center bg-[#D9B8C1] text-[#73505B]/60`} role="img" aria-label={alt}><Flower2 className="h-10 w-10" /></div>;
  }
  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} {...rest} />;
}

const navItems = [
  ["Home", "home"],
  ["Her Gallery", "gallery"],
  ["Our Story", "story"],
  ["Open When", "open-when"],
  ["Birthday Wishes", "wishes"],
  ["Make a Wish", "wish"],
  ["Your Card", "note"],
] as const;

const storyChapters = [
  { label: "Where it began", title: "Two paths, one friendship", icon: Sparkles,
    text: "Four years ago, our paths crossed. I had no idea I was meeting someone who would become one of the most important people in my life." },
  { label: "Our soundtrack", title: "Love songs on repeat", icon: Music,
    text: "We'd play our favorite love songs over and over, singing every word like we wrote them. To this day, I can't hear one without thinking of you." },
  { label: "After midnight", title: "Late-night talks", icon: Moon,
    text: "Conversations that started with \"just one more thing\" and ended hours later. Endless stories, big dreams, and sharing our souls without any fear." },
  { label: "Our favorite sound", title: "Laughing until it hurt", icon: Laugh,
    text: "Jokes nobody else understood and laughs so loud our stomachs ached. Some of my happiest moments sound exactly like us laughing together." },
  { label: "The hardest part", title: "Missing you after every goodbye", icon: HeartHandshake,
    text: "Somehow, even right after we said goodbye, we'd already miss each other. That's how I know this friendship is the real thing." },
  { label: "Four years later", title: "Still you and me", icon: Heart,
    text: "Four years of songs, stories and soul-deep talks, and I'm still so grateful it's you. Here's to every chapter we haven't written yet." },
];

const openWhenNotes = [
  {
    when: "you doubt yourself",
    icon: ShieldCheck,
    message: "Read this slowly: I've watched you work so hard for four years. You've done hard things before, even while unsure. Doubt is a feeling, not the truth. I believe in your big dreams, even on the days you can't.",
  },
  {
    when: "you need a smile",
    icon: Music,
    message: "Put on one of our love songs and sing it badly, the way we used to. Remember the laughs that made our stomachs hurt? That's still us. I'm smiling right now just thinking of you.",
  },
  {
    when: "you miss me",
    icon: HeartHandshake,
    message: "Then you know exactly how I feel after every goodbye. Text me, call me, send a voice note at midnight like old times. I promise I'm missing you right back.",
  },
  {
    when: "you feel tired",
    icon: Moon,
    message: "You work so hard, Aimee. Today, put something down, drink some water, and rest without apologizing. Your dreams will still be there tomorrow, and so will I.",
  },
  {
    when: "a big dream comes true",
    icon: Trophy,
    message: "I KNEW it! Call me right now so we can scream about it together. All those late-night talks about your dreams, and look at you now. I'm so proud of you.",
  },
  {
    when: "you forget how amazing you are",
    icon: Sparkles,
    message: "Let me remind you: you have the smile that lights up every room and a heart big enough for everyone in it. You brighten everyone around you. You are impossible to forget.",
  },
];

const affirmations = [
  {
    title: "Know your worth",
    message: "Your value is not something the world gets to measure for you. It exists in who you are, how you grow, and the care you bring to your own life.",
  },
  {
    title: "Believe in your abilities",
    message: "You are capable of learning what you do not know and becoming stronger through practice. Give yourself the chance to discover just how much you can do.",
  },
  {
    title: "Be proud of your progress",
    message: "Not every kind of progress is easy to see. Pause sometimes and notice the distance you have already traveled, including the quiet steps that only you know about.",
  },
  {
    title: "Choose courage",
    message: "The dreams that matter can feel intimidating. Courage does not require certainty; it simply asks you to take the next honest step even while you are still finding your way.",
  },
  {
    title: "Let growth take time",
    message: "You are not behind. Meaningful growth has its own rhythm, and becoming who you want to be is not a race. Be patient with the chapters that are still being written.",
  },
  {
    title: "Honor your own journey",
    message: "Someone else's timeline cannot define yours. Your path will unfold in its own way, and it does not need to look familiar to be worthwhile or beautiful.",
  },
  {
    title: "Expect kindness and respect",
    message: "You deserve relationships, spaces, and opportunities where your voice is valued. Never feel guilty for protecting your peace or asking to be treated with consideration.",
  },
  {
    title: "Trust your strength",
    message: "Difficult days may ask more of you than you expected, but they do not erase your strength. Take things one moment at a time and remember that asking for support is strength too.",
  },
  {
    title: "Celebrate the small wins",
    message: "A brave decision, a lesson learned, or one task completed can be worth celebrating. Small achievements are how meaningful changes quietly begin.",
  },
  {
    title: "Have confidence in tomorrow",
    message: "You do not need to see the entire road to trust that good things can meet you there. Keep preparing, keep hoping, and leave room for your future to surprise you.",
  },
  {
    title: "Give yourself permission to rest",
    message: "Rest is not a reward you have to earn. It is part of caring for your mind, body, and ambitions, so pause without guilt when you need to begin again with more energy.",
  },
  {
    title: "Embrace your individuality",
    message: "The way you think, learn, dream, and move through life belongs to you. You never need to become a copy of someone else to be worthy of being noticed.",
  },
  {
    title: "Stay with meaningful dreams",
    message: "Some dreams ask for repeated effort and more patience than expected. If a goal still matters deeply to you, allow yourself to adjust the route without abandoning the destination.",
  },
  {
    title: "Appreciate who you are becoming",
    message: "You are allowed to outgrow old expectations and discover new parts of yourself. Welcome the person you are becoming with curiosity rather than pressure.",
  },
  {
    title: "Remember your possibilities",
    message: "Your current circumstances are not the boundary of your future. There are skills to learn, people to meet, places to discover, and possibilities you have not imagined yet.",
  },
];

const wishes = [
  { title: "Lasting Happiness", text: "May happiness find a home in your everyday life—not only on special occasions, but in ordinary mornings, peaceful evenings, and the moments in between.", icon: Smile },
  { title: "Earned Success", text: "May the care and effort you give to the things that matter lead to progress you can feel proud of and doors that are truly right for you.", icon: Trophy },
  { title: "Bold Courage", text: "May you have the courage to pursue ambitious dreams, speak up for what matters, and begin before every doubt has disappeared.", icon: Star },
  { title: "Peace of Mind", text: "May uncertain moments never take away your inner calm. I hope you find clarity, patience, and room to breathe whenever life feels complicated.", icon: Wind },
  { title: "Health & Strength", text: "May this year support your wellbeing, renew your energy, and give you the strength to enjoy the life you are working so thoughtfully to build.", icon: HeartPulse },
  { title: "Genuine Connection", text: "May you be surrounded by friendships that feel mutual, honest, encouraging, and safe—connections that make life richer simply by being real.", icon: Users },
  { title: "New Possibilities", text: "May unexpected opportunities introduce you to new interests, useful lessons, and exciting discoveries that broaden the world around you.", icon: Lightbulb },
  { title: "Quiet Confidence", text: "May you trust yourself when decisions are difficult, listen to your own wisdom, and move forward without needing everyone else's approval.", icon: ShieldCheck },
  { title: "Independence", text: "May your work bring growing financial stability, freedom of choice, and the confidence that comes from building a secure future on your own terms.", icon: BadgeDollarSign },
  { title: "Beautiful Adventures", text: "May you encounter places, conversations, and experiences that stay vivid in your memory and remind you how much there is to explore.", icon: Map },
  { title: "Personal Growth", text: "May you keep discovering what inspires you, what matters to you, and what kind of life feels most genuinely like your own.", icon: Sprout },
  { title: "Reasons to Smile", text: "May the next twelve months be generous with good news, gentle surprises, satisfying progress, and countless sincere reasons to smile.", icon: Sunrise },
];

// The page is designed for 1–3 photos. Anything beyond the third is ignored.
const galleryPhotos = photos.slice(0, 3);
const heroPhoto = galleryPhotos[0];
const closingPhoto = galleryPhotos[galleryPhotos.length - 1];
const cardPhoto = galleryPhotos[1] ?? galleryPhotos[0];
const frameCount = ["One frame", "Two frames", "Three frames"][galleryPhotos.length - 1] ?? "A few frames";

// Layout per photo count (mobile stacks; desktop uses a 12-column grid).
const galleryLayouts: Record<number, string[]> = {
  1: ["md:col-span-6 md:col-start-4 aspect-[4/5]"],
  2: ["md:col-span-6 aspect-[4/5]", "md:col-span-6 aspect-[4/5] md:mt-24"],
  3: [
    "md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto",
    "md:col-span-5 aspect-[4/3]",
    "md:col-span-5 aspect-[4/3]",
  ],
};

function buzz(pattern: number | number[]) {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    /* not supported, that's fine */
  }
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function DecorativeSprigs({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute text-[#A96D7C]/35 ${className}`} aria-hidden="true">
      <Flower2 className="h-12 w-12 stroke-[1.2]" />
      <Sparkles className="absolute -right-5 -top-4 h-5 w-5" />
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#73505B]/10 bg-[#FBF0F2]/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-18 max-w-[1380px] items-center justify-between px-5 md:px-10" aria-label="Main navigation">
        <button
          onClick={() => scrollTo("home")}
          className="flex items-center gap-2 font-serif text-lg tracking-tight text-[#73505B] transition-opacity hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A96D7C]"
          aria-label="Return home"
        >
          <Flower2 className="h-5 w-5 text-[#A96D7C]" />
          <span>A little world</span>
        </button>
        <div className="hidden items-center gap-7 lg:flex">
          {navItems.map(([label, id]) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#73505B]/70 transition-colors hover:text-[#A96D7C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A96D7C]"
            >
              {label}
            </button>
          ))}
        </div>
        <button
          onClick={() => setOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center rounded-full border border-[#73505B]/15 text-[#73505B] lg:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-[#73505B]/10 bg-[#FBF0F2] px-6 py-5 lg:hidden"
        >
          {navItems.map(([label, id]) => (
            <button
              key={id}
              onClick={() => {
                scrollTo(id);
                setOpen(false);
              }}
              className="block w-full border-b border-[#73505B]/10 py-4 text-left font-serif text-xl text-[#73505B]"
            >
              {label}
            </button>
          ))}
        </motion.div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-svh overflow-hidden bg-[#5B3646]">
      {/* Soft, blurred version of her photo as the backdrop — never crops her face */}
      {heroPhoto && (
        <div
          className="absolute inset-0 scale-125 bg-cover bg-center opacity-60 blur-3xl"
          style={{ backgroundImage: `url("${heroPhoto.src}")` }}
          aria-hidden="true"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-br from-[#3E2230]/88 via-[#6E3E53]/70 to-[#C08499]/45" />
      <div
        className="absolute inset-0 opacity-[.07]"
        style={{ backgroundImage: "radial-gradient(#FAF4EF 1px, transparent 1px)", backgroundSize: "26px 26px" }}
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {["left-[6%] top-[20%]", "left-[44%] top-[14%]", "right-[6%] top-[18%]", "right-[40%] bottom-[12%]", "left-[10%] bottom-[14%]"].map(
          (position, index) => (
            <motion.span
              key={position}
              initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
              animate={{ opacity: [0.25, 0.85, 0.25], scale: [0.8, 1.08, 0.8], rotate: [0, 18, 0] }}
              transition={{ duration: 4 + index * 0.4, delay: index * 0.35, repeat: Infinity, ease: "easeInOut" }}
              className={`absolute ${position} text-[#FAF4EF]/70`}
            >
              {index % 2 === 0 ? <Sparkles className="h-5 w-5 md:h-6 md:w-6" /> : <Flower2 className="h-5 w-5 stroke-[1.2] md:h-7 md:w-7" />}
            </motion.span>
          ),
        )}
      </div>

      <div className="relative z-10 mx-auto grid min-h-svh max-w-[1280px] items-center gap-12 px-5 pb-20 pt-28 md:px-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-16 lg:pb-16 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="order-2 text-center lg:order-1 lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mb-6 flex items-center justify-center gap-3 lg:justify-start"
          >
            <span className="hidden h-px w-10 bg-[#EFD9DC] sm:block" />
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#FAF4EF]/85">Four years of friendship &amp; counting</p>
            <span className="hidden h-px w-10 bg-[#EFD9DC] sm:block lg:hidden" />
          </motion.div>

          <h1 className="font-serif text-[clamp(3.4rem,7.2vw,7.4rem)] leading-[.88] tracking-[-0.05em] text-[#FAF4EF]">
            Happy Birthday,
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="mt-3 block italic text-[#EFD9DC]"
            >
              {HER_NAME}!
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mx-auto mt-7 max-w-xl font-serif text-xl italic leading-relaxed text-[#FAF4EF]/90 md:text-2xl lg:mx-0"
          >
            To the girl with the brightest smile and the biggest heart. Four years of love songs, late-night talks and endless stories, and today is all about you.
          </motion.p>

          <motion.button
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            onClick={() => scrollTo("gallery")}
            whileTap={{ scale: 0.95 }}
            className="group mt-9 inline-flex items-center gap-4 rounded-full bg-[#FAF4EF] px-7 py-4 text-sm font-semibold text-[#73505B] shadow-[0_16px_45px_rgba(20,10,14,.35)] transition-all hover:-translate-y-1 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF4EF]"
          >
            Open Your Birthday Surprise
            <motion.span
              animate={{ rotate: [0, -16, 14, -8, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, repeatDelay: 2.4 }}
              className="inline-flex"
            >
              <Gift className="h-4 w-4" />
            </motion.span>
          </motion.button>
        </motion.div>

        {heroPhoto && (
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: 2.5 }}
            transition={{ duration: 1.1, delay: 0.2, ease: "easeOut" }}
            className="relative order-1 mx-auto w-[min(66vw,420px)] lg:order-2"
          >
            <div className="absolute -inset-12 rounded-full bg-[#D9B8C1]/25 blur-3xl" aria-hidden="true" />
            <div className="absolute -inset-3 rounded-[2.4rem] border border-[#EFD9DC]/30 md:-inset-5" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[2rem] bg-[#D9B8C1] shadow-[0_40px_90px_rgba(20,10,14,.55)] ring-1 ring-white/20">
              <ImageWithFallback
                src={heroPhoto.src}
                alt={`Portrait of ${HER_NAME}`}
                style={{ objectPosition: heroPhoto.position }}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              className="absolute -bottom-5 -left-3 flex items-center gap-2 rounded-full bg-[#FAF4EF] px-4 py-2.5 text-xs font-semibold text-[#73505B] shadow-xl md:-left-8"
            >
              <Heart className="h-4 w-4 fill-[#A96D7C] text-[#A96D7C]" />
              4 years of us ♡
            </motion.div>
          </motion.div>
        )}
      </div>

      <button
        onClick={() => scrollTo("gallery")}
        className="absolute bottom-7 right-10 z-10 hidden flex-col items-center gap-2 text-[9px] font-bold uppercase tracking-[.25em] text-[#FAF4EF]/65 md:flex"
        aria-label="Scroll to gallery"
      >
        Explore
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </button>
    </section>
  );
}

function Lightbox({
  photo,
  index,
  onClose,
  onMove,
}: {
  photo: Photo;
  index: number;
  onClose: () => void;
  onMove: (direction: number) => void;
}) {
  const canMove = galleryPhotos.length > 1;
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (canMove && event.key === "ArrowRight") onMove(1);
      if (canMove && event.key === "ArrowLeft") onMove(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose, onMove, canMove]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] grid place-items-center bg-[#2E2025]/95 p-4 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${galleryPhotos.length}`}
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close lightbox">
        <X />
      </button>
      {canMove && (
        <button onClick={(event) => { event.stopPropagation(); onMove(-1); }} className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:left-8" aria-label="Previous photo">
          <ArrowLeft />
        </button>
      )}
      <motion.figure
        key={photo.src}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        drag={canMove ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.5}
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) onMove(1);
          else if (info.offset.x > 60) onMove(-1);
        }}
        className="max-w-[min(85vw,900px)] touch-pan-y"
        onClick={(event) => event.stopPropagation()}
      >
        <ImageWithFallback src={photo.src} alt={photo.caption} className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl" />
        <figcaption className="mt-4 flex items-center justify-between text-[#FAF4EF]">
          <span className="font-serif text-xl italic">{photo.caption}</span>
          {canMove && <span className="text-[10px] uppercase tracking-[.2em] text-white/45 md:hidden">Swipe</span>}
          {canMove && <span className="text-xs tracking-[.18em] text-white/55">{String(index + 1).padStart(2, "0")} / {String(galleryPhotos.length).padStart(2, "0")}</span>}
        </figcaption>
      </motion.figure>
      {canMove && (
        <button onClick={(event) => { event.stopPropagation(); onMove(1); }} className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20 md:right-8" aria-label="Next photo">
          <ArrowRight />
        </button>
      )}
    </motion.div>
  );
}

function PhotoGallery() {
  const [active, setActive] = useState<number | null>(null);
  const count = galleryPhotos.length;
  const move = useCallback(
    (direction: number) => setActive((current) => current === null ? 0 : (current + direction + count) % count),
    [count],
  );
  const close = useCallback(() => setActive(null), []);
  if (count === 0) return null;
  const layout = galleryLayouts[count];
  return (
    <section id="gallery" className="relative bg-[#73505B] px-5 py-24 text-[#FAF4EF] md:px-10 md:py-32">
      <div className="mx-auto max-w-[1380px]">
        <div className="mb-14 grid items-end gap-7 md:grid-cols-[1fr_.8fr]">
          <div>
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[.3em] text-[#EFD9DC]">{frameCount} · one remarkable person</p>
            <h2 className="font-serif text-5xl leading-none tracking-tight md:text-7xl">Beautifully, <span className="italic text-[#EFD9DC]">you.</span></h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-[#FAF4EF]/65 md:justify-self-end">
            That smile that lights up every room, and the big heart behind it. A few frames of a girl who is impossible to forget.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {galleryPhotos.map((photo, index) => (
            <motion.button
              key={photo.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.65, delay: index * 0.12 }}
              onClick={() => setActive(index)}
              whileTap={{ scale: 0.97 }}
              className={`group relative block w-full overflow-hidden rounded-[1.4rem] bg-[#D9B8C1] text-left shadow-[0_18px_50px_rgba(30,15,20,.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFD9DC] ${layout[index]}`}
              aria-label={`Open ${photo.caption}`}
            >
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1.15 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.8, ease: "easeOut", delay: index * 0.12 }}
              >
                <ImageWithFallback
                  src={photo.src}
                  alt={photo.caption}
                  loading={index === 0 ? "eager" : "lazy"}
                  style={{ objectPosition: photo.position }}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#39242D]/80 via-transparent to-transparent opacity-75 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 md:p-6">
                <span className="font-serif text-lg italic md:text-xl">{photo.caption}</span>
                {count > 1 && <span className="text-[9px] font-bold tracking-[.18em]">{String(index + 1).padStart(2, "0")}</span>}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
      {active !== null && <Lightbox photo={galleryPhotos[active]} index={active} onClose={close} onMove={move} />}
    </section>
  );
}

function CelebrationMessage() {
  return (
    <section className="relative overflow-hidden px-5 py-24 md:px-10 md:py-36">
      <DecorativeSprigs className="right-[7%] top-20 rotate-12" />
      <div className="mx-auto grid max-w-[1180px] gap-10 md:grid-cols-[.42fr_1fr]">
        <div className="pt-3 text-[10px] font-bold uppercase tracking-[.3em] text-[#A96D7C]">All about her</div>
        <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <h2 className="font-serif text-5xl leading-[.95] tracking-tight text-[#73505B] md:text-7xl">
            Today, we celebrate <span className="italic text-[#A96D7C]">you, {HER_NAME}.</span>
          </h2>
          <div className="mt-10 grid gap-7 border-t border-[#73505B]/15 pt-8 md:grid-cols-[auto_1fr]">
            <span className="font-serif text-6xl leading-none text-[#D9B8C1]">“</span>
            <div className="max-w-3xl space-y-6 text-base leading-8 text-[#73505B]/80 md:text-lg md:leading-9">
              <p>
                A birthday is a moment to celebrate the person you are today. And the person you are, {HER_NAME}, deserves to
                be celebrated loudly.
              </p>
              <p>
                You are a hard-working girl with big dreams, and you chase them with a quiet determination that inspires
                everyone who knows you. You have a smile that can turn an ordinary day into a good one, and a heart so big it
                somehow always has room for one more person.
              </p>
              <p>
                You light up everyone around you, often without even realizing it. You are the kind of person people carry with
                them long after they've said goodbye: difficult to forget, and impossible to leave the mind.
              </p>
              <p className="font-serif text-xl italic text-[#A96D7C] md:text-2xl">
                Today is for celebrating your life, your dreams, and everything still possible from here.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function OurStory() {
  return (
    <section id="story" className="relative overflow-hidden bg-gradient-to-b from-[#FBF0F2] to-[#F6E2E7] px-5 py-24 md:px-10 md:py-32">
      <DecorativeSprigs className="right-[6%] top-24 rotate-12" />
      <div className="mx-auto max-w-[1080px]">
        <div className="mb-16 text-center">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[.3em] text-[#A96D7C]">Our story · four years &amp; counting</p>
          <h2 className="font-serif text-5xl tracking-tight text-[#73505B] md:text-7xl">
            Four years <span className="italic text-[#A96D7C]">of us.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#73505B]/60">
            Love songs, late nights, endless stories, and a friendship that never really says goodbye.
          </p>
        </div>
        <div className="relative">
          <div className="absolute bottom-0 left-6 top-0 w-px bg-gradient-to-b from-transparent via-[#D9B8C1] to-transparent md:left-1/2" aria-hidden="true" />
          <div className="space-y-10 md:space-y-6">
            {storyChapters.map((chapter, index) => {
              const Icon = chapter.icon;
              const right = index % 2 === 1;
              return (
                <motion.div
                  key={chapter.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6 }}
                  className="relative grid md:grid-cols-2 md:gap-20"
                >
                  <div className="absolute left-6 top-6 z-10 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full bg-[#A96D7C] text-[#FAF4EF] shadow-lg ring-8 ring-[#F9EBEE] md:left-1/2">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div
                    className={`ml-16 rounded-[1.5rem] border border-[#D9B8C1]/60 bg-white/75 p-7 shadow-[0_14px_40px_rgba(115,80,91,.1)] md:ml-0 ${right ? "md:col-start-2" : "md:col-start-1 md:text-right"}`}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#A96D7C]">
                      {String(index + 1).padStart(2, "0")} · {chapter.label}
                    </p>
                    <h3 className="mt-3 font-serif text-3xl text-[#73505B]">{chapter.title}</h3>
                    <p className="mt-3 text-[15px] leading-7 text-[#73505B]/70">{chapter.text}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
          <p style={hand} className="relative mt-16 text-center text-4xl text-[#A96D7C] md:text-5xl">
            …and our story is still being written ♡
          </p>
        </div>
      </div>
    </section>
  );
}

function AffirmationCards() {
  const [revealed, setRevealed] = useState<number[]>([]);
  const toggle = (index: number) => setRevealed((items) => items.includes(index) ? items.filter((item) => item !== index) : [...items, index]);
  return (
    <section className="bg-[#EFD9DC]/50 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-12 text-center">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[.3em] text-[#A96D7C]">Keep these close</p>
          <h2 className="font-serif text-4xl tracking-tight text-[#73505B] md:text-6xl">A few things worth remembering</h2>
          <p className="mt-4 text-sm text-[#73505B]/60">Tap each card to unfold a little reminder.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {affirmations.map((affirmation, index) => {
            const isOpen = revealed.includes(index);
            return (
              <button
                key={affirmation.title}
                onClick={() => toggle(index)}
                aria-expanded={isOpen}
                className={`group min-h-72 rounded-[1.5rem] border p-7 text-left transition-all duration-500 active:scale-[.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A96D7C] ${isOpen ? "border-[#A96D7C] bg-[#73505B] text-[#FAF4EF] shadow-xl" : "border-[#73505B]/10 bg-[#FAF4EF] text-[#73505B] hover:-translate-y-1 hover:shadow-lg"}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[.2em] opacity-55">{String(index + 1).padStart(2, "0")}</span>
                  {isOpen ? <Sparkles className="h-5 w-5 text-[#EFD9DC]" /> : <motion.span
                      animate={{ rotate: [0, -14, 12, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 3 + (index % 4) }}
                      className="inline-flex"
                    >
                      <Gift className="h-5 w-5 text-[#A96D7C]" />
                    </motion.span>}
                </div>
                <div className="flex min-h-48 flex-col justify-end pt-7">
                  <h3 className={`font-serif leading-snug transition-all duration-300 ${isOpen ? "text-xl text-[#EFD9DC]" : "text-2xl"}`}>
                    {affirmation.title}
                  </h3>
                  <div className={`grid transition-all duration-500 ${isOpen ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <p className="overflow-hidden text-sm leading-6 text-[#FAF4EF]/78">
                      {affirmation.message}
                    </p>
                  </div>
                  {!isOpen && <p className="mt-4 text-[10px] font-bold uppercase tracking-[.2em] text-[#A96D7C]">Open reminder</p>}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function BirthdayWishes() {
  return (
    <section id="wishes" className="px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[.3em] text-[#A96D7C]">One for every month ahead</p>
          <h2 className="font-serif text-5xl leading-none tracking-tight text-[#73505B] md:text-7xl">12 Wishes for Your <span className="italic text-[#A96D7C]">New Chapter.</span></h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-[#73505B]/60">
            A collection of hopes for the days ahead—made to revisit whenever a new month, new plan, or new possibility begins.
          </p>
        </div>
        <div className="border-t border-[#73505B]/15">
          {wishes.map((wish, index) => {
            const Icon = wish.icon;
            return (
              <motion.div
                key={wish.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group grid items-center gap-5 border-b border-[#73505B]/15 py-7 md:grid-cols-[80px_1fr_1fr]"
              >
                <span className="text-xs tracking-[.15em] text-[#73505B]/45">{String(index + 1).padStart(2, "0")}</span>
                <div className="flex items-center gap-5">
                  <motion.span
                    initial={{ scale: 0.6, rotate: -20 }}
                    whileInView={{ scale: [0.6, 1.18, 1], rotate: [-20, 8, 0] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: index * 0.08 + 0.2 }}
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#EFD9DC] text-[#A96D7C]"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.span>
                  <h3 className="font-serif text-3xl text-[#73505B]">{wish.title}</h3>
                </div>
                <p className="text-sm leading-7 text-[#73505B]/65 md:text-base">{wish.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Confetti({ active }: { active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const [height, setHeight] = useState(800);
  useEffect(() => {
    if (ref.current) setHeight(ref.current.offsetHeight);
  }, [active, inView]);
  const colors = ["#EFD9DC", "#D9B8C1", "#A96D7C", "#F2C76E", "#FAF4EF"];
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
      {active &&
        inView &&
        Array.from({ length: 42 }).map((_, index) => (
          <motion.span
            key={index}
            className="absolute top-[-20px] h-3 w-2 rounded-sm"
            style={{ left: `${(index * 37) % 100}%`, backgroundColor: colors[index % colors.length] }}
            initial={{ y: -30, rotate: 0, opacity: 1 }}
            animate={{ y: height + 40, x: ((index % 7) - 3) * 22, rotate: 540, opacity: [1, 1, 0] }}
            transition={{ duration: 2.8 + (index % 5) * 0.3, delay: (index % 9) * 0.1, ease: "easeIn" }}
          />
        ))}
    </div>
  );
}

function BirthdayCake() {
  const [wished, setWished] = useState(false);
  return (
    <section id="wish" className="relative overflow-hidden bg-[#73505B] px-5 py-24 text-[#FAF4EF] md:px-10 md:py-32">
      <Confetti active={wished} />
      <div className="absolute inset-0 opacity-[.08]" style={{ backgroundImage: "radial-gradient(#FAF4EF 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
      <div className="relative z-10 mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-[.8fr_1fr]">
        <div>
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[.3em] text-[#EFD9DC]">Close your eyes</p>
          <h2 className="font-serif text-5xl leading-[.95] tracking-tight md:text-7xl">Make a birthday <span className="italic text-[#EFD9DC]">wish.</span></h2>
          <p className="mt-7 max-w-md leading-8 text-[#FAF4EF]/65">
            Take a breath, think of something beautiful, and let this new chapter begin.
          </p>
          <motion.button
            onClick={() => {
              setWished(true);
              buzz([40, 60, 40]);
            }}
            whileTap={{ scale: 0.94 }}
            disabled={wished}
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#FAF4EF] px-7 py-4 text-sm font-semibold text-[#73505B] transition-all hover:-translate-y-1 disabled:cursor-default disabled:translate-y-0 disabled:bg-[#EFD9DC]"
          >
            {wished ? "Your wish is on its way" : "Make a Wish"}
            {wished ? <Sparkles className="h-4 w-4" /> : <CakeSlice className="h-4 w-4" />}
          </motion.button>
          {wished && (
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6 font-serif text-xl italic text-[#EFD9DC]">
              May it find you at exactly the right moment.
            </motion.p>
          )}
        </div>
        <div className="relative mx-auto flex h-[420px] w-full max-w-[500px] items-end justify-center">
          <div className="absolute bottom-3 h-5 w-[88%] rounded-[50%] bg-black/25 blur-md" />
          <div className="relative mb-8 w-[82%]">
            <div className="absolute -top-36 left-1/2 flex -translate-x-1/2 items-end gap-6 sm:gap-8">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="relative h-28 w-3 rounded-t-full bg-gradient-to-r from-[#EFD9DC] via-white to-[#D9B8C1]">
                  <span className="absolute inset-x-0 top-5 h-1 bg-[#A96D7C]/40" />
                  <span className="absolute inset-x-0 top-10 h-1 bg-[#A96D7C]/40" />
                  <span className="absolute inset-x-0 top-15 h-1 bg-[#A96D7C]/40" />
                  {!wished && (
                    <motion.span
                      animate={{ scale: [1, 1.12, .94, 1], rotate: [-3, 4, -2] }}
                      transition={{ repeat: Infinity, duration: 1.1, delay: index * 0.14 }}
                      className="absolute -top-8 left-1/2 h-9 w-5 -translate-x-1/2 rounded-[55%_45%_60%_40%] bg-[#F5C76B] shadow-[0_0_22px_8px_rgba(245,199,107,.35)]"
                    />
                  )}
                  {wished && <motion.span initial={{ opacity: 0, y: 0 }} animate={{ opacity: [0, .45, 0], y: -35, x: 10 }} className="absolute -top-5 left-1/2 h-8 w-4 rounded-full bg-white/40 blur-sm" />}
                </div>
              ))}
            </div>
            <div className="h-24 rounded-t-[2rem] bg-[#EFD9DC] shadow-[inset_0_-10px_0_rgba(169,109,124,.12)]">
              <div className="h-8 rounded-[2rem_2rem_45%_45%] bg-[#FAF4EF] shadow-md" />
              <div className="mx-auto mt-5 flex w-[70%] justify-around">
                {[0, 1, 2, 3, 4].map((item) => <Flower2 key={item} className="h-5 w-5 text-[#A96D7C]/60" />)}
              </div>
            </div>
            <div className="mx-auto h-24 w-[116%] -translate-x-[7%] rounded-t-2xl rounded-b-[2.5rem] bg-[#D9B8C1] shadow-[inset_0_-12px_0_rgba(115,80,91,.12),0_24px_40px_rgba(0,0,0,.22)]">
              <div className="flex h-full items-center justify-center gap-5">
                <span className="h-3 w-3 rounded-full bg-[#FAF4EF]/70" /><span className="h-3 w-3 rounded-full bg-[#FAF4EF]/70" /><span className="h-3 w-3 rounded-full bg-[#FAF4EF]/70" /><span className="h-3 w-3 rounded-full bg-[#FAF4EF]/70" />
              </div>
            </div>
            <div className="mx-auto h-4 w-[135%] -translate-x-[13%] rounded-[50%] bg-[#FAF4EF]/80" />
          </div>
        </div>
      </div>
    </section>
  );
}

function BirthdayLetter() {
  const [stage, setStage] = useState<"closed" | "opening" | "open">("closed");
  const opening = stage === "opening";
  const openCard = () => {
    if (stage !== "closed") return;
    setStage("opening");
    buzz(30);
    window.setTimeout(() => setStage("open"), 1300);
  };

  return (
    <section id="note" className="relative overflow-hidden px-5 py-24 md:px-10 md:py-36">
      <DecorativeSprigs className="left-[4%] top-28 -rotate-12" />
      <DecorativeSprigs className="right-[6%] bottom-24 rotate-12" />
      <div className="mx-auto max-w-[930px]">
        <div className="mb-12 text-center">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[.3em] text-[#A96D7C]">Sealed with love</p>
          <h2 className="font-serif text-5xl tracking-tight text-[#73505B] md:text-7xl">
            A card, <span className="italic text-[#A96D7C]">just for you.</span>
          </h2>
        </div>

        <AnimatePresence mode="wait">
          {stage !== "open" ? (
            <motion.div
              key="envelope"
              exit={{ opacity: 0, y: 30, scale: 0.96 }}
              transition={{ duration: 0.45 }}
              className="mx-auto max-w-[620px] pt-24 md:pt-44"
            >
              <motion.button
                onClick={openCard}
                animate={opening ? { y: 0, rotate: 0 } : { y: [0, -8, 0], rotate: [0, -1, 0] }}
                transition={opening ? { duration: 0.3 } : { duration: 3, repeat: Infinity, ease: "easeInOut" }}
                whileTap={{ scale: 0.97 }}
                aria-label="Open your birthday card"
                className="relative block aspect-[16/10] w-full cursor-pointer [perspective:1400px] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#A96D7C]"
              >
                {/* Back of the envelope */}
                <div className="absolute inset-0 rounded-2xl bg-[#C1909D] shadow-[0_30px_60px_rgba(115,80,91,.3)]" />

                {/* The card inside, which slides out */}
                <motion.div
                  animate={opening ? { y: "-46%" } : { y: "0%" }}
                  transition={{ duration: 0.75, delay: 0.5, ease: "easeOut" }}
                  className="absolute inset-x-[7%] bottom-[6%] top-[7%] z-10 rounded-lg bg-[#FFFDF8] px-6 py-5 text-left shadow-md"
                >
                  <p style={hand} className="text-3xl text-[#A96D7C] md:text-4xl">Happy Birthday!</p>
                  <div className="mt-3 space-y-2.5" aria-hidden="true">
                    <div className="h-1.5 w-4/5 rounded bg-[#EFD9DC]" />
                    <div className="h-1.5 w-3/5 rounded bg-[#EFD9DC]" />
                    <div className="h-1.5 w-2/3 rounded bg-[#EFD9DC]" />
                  </div>
                </motion.div>

                {/* Front pockets of the envelope */}
                <div className="absolute inset-0 z-20 rounded-2xl bg-[#DDB3BE]" style={{ clipPath: "polygon(0 0, 52% 56%, 0 100%)" }} />
                <div className="absolute inset-0 z-20 rounded-2xl bg-[#D5A9B5]" style={{ clipPath: "polygon(100% 0, 48% 56%, 100% 100%)" }} />
                <div className="absolute inset-0 z-20 rounded-2xl bg-[#E7C6CE]" style={{ clipPath: "polygon(0 100%, 50% 44%, 100% 100%)" }} />

                {/* Top flap */}
                <motion.div
                  animate={opening ? { rotateX: 180, zIndex: 5 } : { rotateX: 0, zIndex: 40 }}
                  transition={{ rotateX: { duration: 0.6, ease: "easeInOut" }, zIndex: { delay: opening ? 0.3 : 0, duration: 0 } }}
                  className="absolute inset-x-0 top-0 h-[60%] rounded-t-2xl bg-[#CB9AA7]"
                  style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", transformOrigin: "top" }}
                />

                {/* "To" label + wax seal */}
                <motion.p
                  animate={{ opacity: opening ? 0 : 1 }}
                  style={hand}
                  className="absolute inset-x-0 bottom-[9%] z-30 text-center text-2xl text-[#73505B] md:text-3xl"
                >
                  For {HER_NAME}
                </motion.p>
                <div className="absolute left-1/2 top-[56%] z-50 -translate-x-1/2 -translate-y-1/2">
                  <motion.div
                    animate={opening ? { opacity: 0, scale: 0.4 } : { opacity: 1, scale: [1, 1.07, 1] }}
                    transition={opening ? { duration: 0.3 } : { repeat: Infinity, duration: 2.2 }}
                    className="grid h-16 w-16 place-items-center rounded-full bg-[#9B5568] shadow-[0_6px_18px_rgba(80,30,45,.45)] ring-4 ring-[#9B5568]/30 md:h-20 md:w-20"
                  >
                    <Heart className="h-7 w-7 fill-[#FAF4EF] text-[#FAF4EF] md:h-8 md:w-8" />
                  </motion.div>
                </div>
              </motion.button>
              <motion.p
                animate={{ opacity: opening ? 0 : [0.5, 1, 0.5] }}
                transition={{ repeat: opening ? 0 : Infinity, duration: 2.4 }}
                className="mt-8 text-center text-[11px] font-bold uppercase tracking-[.25em] text-[#A96D7C]"
              >
                Tap the envelope to open your card
              </motion.p>
            </motion.div>
          ) : (
            <motion.article
              key="card"
              initial={{ opacity: 0, y: 70, rotate: -2, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
              transition={{ duration: 0.85, ease: "easeOut" }}
              className="relative rounded-[1.4rem] bg-[#FFFDF8] p-3 shadow-[0_35px_80px_rgba(115,80,91,.22)] md:p-4"
            >
              <div
                className="relative overflow-hidden rounded-[1rem] border border-[#D9B8C1] px-6 py-12 md:px-16 md:py-16"
                style={{ backgroundImage: "radial-gradient(circle at 15% 10%, rgba(239,217,220,.55), transparent 45%), radial-gradient(circle at 90% 95%, rgba(239,217,220,.45), transparent 40%)" }}
              >
                {/* Corner flourishes */}
                <Flower2 className="absolute left-4 top-4 h-7 w-7 stroke-[1.2] text-[#D9B8C1]" aria-hidden="true" />
                <Flower2 className="absolute right-4 top-4 h-7 w-7 stroke-[1.2] text-[#D9B8C1]" aria-hidden="true" />
                <Flower2 className="absolute bottom-4 left-4 h-7 w-7 stroke-[1.2] text-[#D9B8C1]" aria-hidden="true" />

                {cardPhoto && (
                  <motion.figure
                    initial={{ opacity: 0, rotate: 10, y: -10 }}
                    animate={{ opacity: 1, rotate: 4, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="relative mx-auto mb-10 w-48 bg-white p-2.5 pb-10 shadow-[0_12px_30px_rgba(115,80,91,.2)] md:float-right md:mb-6 md:ml-10 md:mt-2 md:w-52"
                  >
                    <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 bg-[#EFD9DC]/85 shadow-sm" aria-hidden="true" />
                    <ImageWithFallback src={cardPhoto.src} alt={`${HER_NAME}, smiling`} style={{ objectPosition: cardPhoto.position }} className="aspect-square w-full object-cover" />
                    <figcaption style={hand} className="absolute inset-x-0 bottom-2 text-center text-xl text-[#73505B]">
                      one of a kind ♡
                    </figcaption>
                  </motion.figure>
                )}

                <div className="relative space-y-6 font-serif text-lg leading-8 text-[#73505B]/90 md:text-xl md:leading-9">
                  <p style={hand} className="text-4xl text-[#A96D7C] md:text-5xl">Dear {HER_NAME},</p>
                  <p>
                    Happy birthday to my girl, my friend of four beautiful years. I tried to find the right words for this, and I
                    realized no single sentence is big enough to hold what you mean to me. So I made you this instead: a little
                    world of our own.
                  </p>
                  <p>
                    When our paths first crossed, I had no idea I was meeting someone who would become such a big part of my life.
                    Four years later, I can't picture my story without you in it.
                  </p>
                  <p>
                    Our love songs on repeat, singing every word like we wrote them. The late-night talks that started with "just
                    one more thing" and ended hours later. The endless stories, the laughs that made our stomachs hurt, and the
                    moments we shared our whole souls without any fear. Those are some of my favorite memories in the world.
                  </p>
                  <p>
                    And somehow, even right after we said goodbye, we'd already miss each other. I think that's how you know a
                    friendship is real: it doesn't end when the conversation does.
                  </p>
                  <p>
                    {HER_NAME}, you are one of the hardest-working people I know. You dream big, and you work for those dreams
                    faithfully, even when no one is watching. Never doubt that they are on their way to you.
                  </p>
                  <p>
                    You have the kind of smile that changes a room, and a heart big enough for everyone in it. You light up the
                    people around you without even trying. You are, truly, a person impossible to forget.
                  </p>
                  <p>
                    On the days you forget how special you are, come back here and read this again. Whatever this year brings, you
                    won't face it alone. I'll be right here, cheering the loudest.
                  </p>
                  <div className="clear-both border-t border-[#A96D7C]/20 pt-7">
                    <p className="text-2xl italic text-[#A96D7C] md:text-3xl">
                      Happy birthday, {HER_NAME}. Here's to your big dreams, your beautiful heart, and many more years of love songs
                      and late-night talks.
                    </p>
                  </div>
                  <div className="pt-2 text-right">
                    <p style={hand} className="text-3xl text-[#73505B]">Your friend, always,</p>
                    <p style={hand} className="text-5xl text-[#A96D7C]">{FROM_NAME}</p>
                  </div>
                  <p style={hand} className="text-2xl text-[#73505B]/80">
                    P.S. Put on our song today. Wherever I am, I'll be singing along with you. ♡
                  </p>
                </div>
<PartyPopper className="absolute bottom-6 right-6 h-9 w-9 -rotate-12 text-[#D9B8C1]" aria-hidden="true" />
              </div>
              <div className="py-4 text-center">
                <button
                  onClick={() => setStage("closed")}
                  className="text-[11px] font-bold uppercase tracking-[.22em] text-[#A96D7C] hover:text-[#73505B]"
                >
                  Fold it back into the envelope
                </button>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function OpenWhenNotes() {
  const [opened, setOpened] = useState<number[]>([]);
  const toggle = (index: number) =>
    setOpened((items) => (items.includes(index) ? items.filter((item) => item !== index) : [...items, index]));
  return (
    <section id="open-when" className="relative overflow-hidden px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-14 text-center">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[.3em] text-[#A96D7C]">For the days after today</p>
          <h2 className="font-serif text-5xl tracking-tight text-[#73505B] md:text-7xl">
            Open when<span className="italic text-[#A96D7C]">…</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#73505B]/60">
            Little notes for the moments a birthday can't reach. Come back and open one whenever you need it.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {openWhenNotes.map((note, index) => {
            const isOpen = opened.includes(index);
            const Icon = note.icon;
            return (
              <motion.button
                key={note.when}
                onClick={() => {
                  toggle(index);
                  buzz(15);
                }}
                whileTap={{ scale: 0.97 }}
                aria-pressed={isOpen}
                aria-label={`Open when ${note.when}`}
                className="h-[23rem] text-left [perspective:1200px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A96D7C]"
              >
                <motion.div
                  animate={{ rotateY: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.7, ease: [0.4, 0.2, 0.2, 1] }}
                  className="relative h-full w-full [transform-style:preserve-3d] [-webkit-transform-style:preserve-3d]"
                >
                  {/* Front: a little envelope */}
                  <div className="absolute inset-0 overflow-hidden rounded-[1.5rem] bg-[#EFD9DC] shadow-[0_14px_35px_rgba(115,80,91,.14)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]">
                    <div className="absolute inset-x-0 top-0 h-1/2 bg-[#E3C2CA]" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }} />
                    <div className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#A96D7C] shadow-md">
                      <Heart className="h-5 w-5 fill-[#FAF4EF] text-[#FAF4EF]" />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-6 text-center">
                      <p className="text-[10px] font-bold uppercase tracking-[.25em] text-[#A96D7C]">Open when</p>
                      <p style={hand} className="mt-1 text-3xl leading-tight text-[#73505B]">{note.when}</p>
                    </div>
                  </div>
                  {/* Back: the note */}
                  <div className="absolute inset-0 flex flex-col rounded-[1.5rem] bg-[#73505B] p-7 text-[#FAF4EF] shadow-xl [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <div className="flex items-center justify-between">
                      <Icon className="h-5 w-5 text-[#EFD9DC]" />
                      <span className="text-[9px] font-bold uppercase tracking-[.2em] text-[#EFD9DC]/70">Tap to close</span>
                    </div>
                    <p className="mt-auto text-[15px] leading-7 text-[#FAF4EF]/90">{note.message}</p>
                    <p style={hand} className="mt-4 text-2xl text-[#EFD9DC]">— {FROM_NAME} ♡</p>
                  </div>
                </motion.div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCelebration() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-[#EFD9DC] px-5 py-24 md:px-10">
      <Confetti active />
      <div className="relative z-10 mx-auto grid max-w-[1180px] items-center gap-16 lg:grid-cols-[1fr_.85fr]">
        <div>
          <p className="mb-5 text-[10px] font-bold uppercase tracking-[.3em] text-[#A96D7C]">One more time, Aimee, because you deserve it</p>
          <h2 className="font-serif text-6xl leading-[.88] tracking-[-.04em] text-[#73505B] md:text-8xl">
            Once again,
            <br />
            <span className="italic text-[#A96D7C]">Happy Birthday!</span>
          </h2>
          <p className="mt-8 max-w-lg text-lg leading-8 text-[#73505B]/70">
            Here's to your big dreams, your beautiful heart, and many more years of love songs, late-night talks and endless stories together.
          </p>
          <button
            onClick={() => scrollTo("home")}
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#73505B] px-7 py-4 text-sm font-semibold text-[#FAF4EF] transition-transform hover:-translate-y-1"
          >
            Back to the beginning <ChevronUp className="h-4 w-4" />
          </button>
        </div>
        {closingPhoto && (
          <motion.figure
            initial={{ opacity: 0, rotate: -6, y: 30 }}
            whileInView={{ opacity: 1, rotate: 3, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[440px] bg-[#FFFDF8] p-4 pb-24 shadow-[0_30px_70px_rgba(115,80,91,.25)]"
          >
            <span className="absolute -top-4 left-8 h-8 w-28 -rotate-6 bg-[#FAF4EF]/80 shadow-sm ring-1 ring-[#D9B8C1]/40" aria-hidden="true" />
            <span className="absolute -top-4 right-8 h-8 w-28 rotate-6 bg-[#FAF4EF]/80 shadow-sm ring-1 ring-[#D9B8C1]/40" aria-hidden="true" />
            <ImageWithFallback
              src={closingPhoto.src}
              alt="A final birthday portrait"
              loading="lazy"
              style={{ objectPosition: closingPhoto.position }}
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-6 text-center">
              <span style={hand} className="text-3xl text-[#73505B]">4 years &amp; forever ♡</span>
            </figcaption>
            <div className="absolute -bottom-6 -right-6 grid h-16 w-16 rotate-12 place-items-center rounded-full bg-[#A96D7C] shadow-lg">
              <Heart className="h-7 w-7 fill-[#FAF4EF] text-[#FAF4EF]" />
            </div>
          </motion.figure>
        )}
      </div>
    </section>
  );
}

export default function App() {
  useEffect(() => {
    if (document.getElementById("caveat-font")) return;
    const link = document.createElement("link");
    link.id = "caveat-font";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap";
    document.head.appendChild(link);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FBF0F2] [-webkit-tap-highlight-color:transparent] font-sans text-foreground selection:bg-[#D9B8C1] selection:text-[#73505B]">
      <Navbar />
      <main>
        <Hero />
        <PhotoGallery />
        <OurStory />
        <CelebrationMessage />
        <AffirmationCards />
        <OpenWhenNotes />
        <BirthdayWishes />
        <BirthdayCake />
        <BirthdayLetter />
        <FinalCelebration />
      </main>
      <footer className="border-t border-[#FAF4EF]/15 bg-[#73505B] px-6 py-8 text-center text-[10px] font-semibold uppercase tracking-[.24em] text-[#FAF4EF]/55">
        Made with love for Aimee · four years &amp; counting
      </footer>
    </div>
  );
}
