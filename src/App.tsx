import { useState, type ReactElement } from 'react';
import { motion } from 'motion/react';
import { Heart, Star, Smile, Sparkles, Calendar, MapPin, Camera } from 'lucide-react';
import { ImageWithFallback } from './components/ImageWithFallback';
import image1 from "./assets/1.jpeg";
import image2 from "./assets/2.jpeg";
import image3 from "./assets/3.jpeg";
import image4 from "./assets/4.jpeg";
import image5 from "./assets/5.jpeg";
import image6 from "./assets/6.jpeg";
import image7 from "./assets/7.jpeg";
import image8 from "./assets/8.jpeg";
import image9 from "./assets/9.jpeg";
import image10 from "./assets/10.jpeg";
import image11 from "./assets/11.jpeg";





interface MemoryItem {
  img: string;
  caption: string;
  delay: number;
}

interface TimelineMilestone {
  icon: ReactElement;
  title: string;
  date: string;
  description: string;
  align: 'left' | 'right';
}

interface LoveReason {
  icon: ReactElement;
  title: string;
  description: string;
  color: string;
}

export default function App(): ReactElement {
  const [surpriseRevealed, setSurpriseRevealed] = useState<boolean>(false);
  const [showConfetti, setShowConfetti] = useState<boolean>(false);

  const scrollToSection = (id: string): void => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    if (id === 'love-letter') {
      setSurpriseRevealed(true);
    }
  };

  const handleFinalSurprise = (): void => {
    setShowConfetti(true);
  };

  const memories: MemoryItem[] = [
    { 
      img: image1,
      caption: "Serving looks like this should honestly be illegal 😌🔥",
      delay: 0.1
    },
    { 
      img: image2,
      caption: "How are you this cute?",
      delay: 0.2
    },
    { 
      img:image3,
      caption: "Main character energy. Always.",
      delay: 0.3
    },
    { 
      img:image4,
      caption: "Me pretending I’m calm when I’m actually proud to stand next to you.",
      delay: 0.4
    },
    { 
      img:image5,
      caption: 'The outfit? The confidence? The danger? 😍',
      delay: 0.5
    },
    { 
      img: image6,
      caption: 'Proof that you don’t need color to steal ones heart.',
      delay: 0.6
    },
    { 
      img: image7,
      caption: 'Cute, focused, and unknowingly breaking my heart again.',
      delay: 0.6
    },
    { 
      img: image8,
      caption: 'If beauty were a place, this would be it.',
      delay: 0.6
    },
    { 
      img: image9,
      caption: 'Every step you take reminds me how lucky I am.',
      delay: 0.6
    },
    { 
      img: image10,
      caption: 'I swear you get more beautiful every time I look.',
      delay: 0.6
    },
    { 
      img: image11,
      caption: 'This smile should come with a warning label.',
      delay: 0.6
    },
  ];

  const milestones: TimelineMilestone[] = [
    {
      icon: <Heart size={24} fill="currentColor" />,
      title: "The Day We Met",
      date: "When everything changed",
      description: "The moment I saw you, something inside me shifted. I didn't know it then, but you would become the most important person in my life.",
      align: "left"
    },
    {
      icon: <Sparkles size={24} />,
      title: "Getting to Know You",
      date: "Discovering your magic",
      description: "Every conversation, every smile, every moment spent together made me realize how extraordinary you are.",
      align: "right"
    },
    {
      icon: <Star size={24} fill="currentColor" />,
      title: "You Changed Me",
      date: "From lonely to joyful",
      description: "You brought light into my darkness. Your presence transformed my loneliness into happiness, and I became someone who smiles again.",
      align: "left"
    },
    {
      icon: <Calendar size={24} />,
      title: "Cherished Moments",
      date: "Building memories",
      description: "Every laugh we shared, every conversation, every time you made my day better - these are treasures I hold close to my heart.",
      align: "right"
    },
    {
      icon: <MapPin size={24} />,
      title: "Today & Forever",
      date: "My heart longs to you",
      description: "Now and always, you are the one I think about, the one who makes my world brighter, the one I truly appreciate.",
      align: "left"
    },
  ];

  const loveReasons: LoveReason[] = [
   {
      icon: <Heart size={40} fill="currentColor" />,
      title: "You Healed My Loneliness",
      description: "Before you, I was lost in solitude. You brought warmth, companionship, and showed me I'm not alone anymore.",
      color: "from-rose-400 to-pink-500"
    },
    {
      icon: <Star size={40} fill="currentColor" />,
      title: "Your Radiant Smile",
      description: "Your smile has the power to turn my worst days into the best ones. It's my favorite sight in the world.",
      color: "from-amber-400 to-orange-500"
    },
    {
      icon: <Smile size={40} />,
      title: "You Made Me Cheerful",
      description: "You transformed me from a lonely person into someone who smiles, laughs, and looks forward to tomorrow.",
      color: "from-purple-400 to-pink-500"
    },
    {
      icon: <Sparkles size={40} />,
      title: "Your Beautiful Soul",
      description: "Everything about you is extraordinary - your kindness, your spirit, the way you light up every room you enter.",
      color: "from-pink-400 to-rose-500"
    },
    {
      icon: <Heart size={40} />,
      title: "A Gift From Heaven",
      description: "You are one of the best gifts I've ever received in my life. Meeting you changed everything for the better.",
      color: "from-red-400 to-rose-500"
    },
    {
      icon: <Star size={40} />,
      title: "Simply You",
      description: "I love you for being exactly who you are. You don't need to change anything - you're perfect to me.",
      color: "from-violet-400 to-purple-500"
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-pink-50 via-rose-50 to-purple-50">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
        {/* Animated floating hearts background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-pink-300/30"
              initial={{ 
                x: Math.random() * window.innerWidth,
                y: window.innerHeight + 50,
                scale: Math.random() * 0.5 + 0.5
              }}
              animate={{ 
                y: -100,
                x: Math.random() * window.innerWidth,
              }}
              transition={{
                duration: Math.random() * 10 + 15,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 5
              }}
            >
              <Heart size={30 + Math.random() * 20} fill="currentColor" />
            </motion.div>
          ))}
          
          {/* Sparkles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={`sparkle-${i}`}
              className="absolute text-yellow-300/40"
              initial={{ 
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                scale: 0,
                rotate: 0
              }}
              animate={{ 
                scale: [0, 1, 0],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: Math.random() * 3
              }}
            >
              <Sparkles size={20} />
            </motion.div>
          ))}
        </div>

        {/* Hero Content */}
        <motion.div 
          className="relative z-10 text-center max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.8, delay: 0.2 }}
          >
            <h1 style={{ fontFamily: 'Playfair Display, serif' }} className="text-6xl md:text-8xl text-rose-600 mb-6">
              Happy Birthday, Dear Nelly 🎂
            </h1>
          </motion.div>
          
          <motion.p 
            style={{ fontFamily: 'Great Vibes, cursive' }}
            className="text-3xl md:text-4xl text-pink-700 mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            To the most beautiful soul who makes every day brighter
          </motion.p>

          <motion.button
            onClick={() => scrollToSection('love-letter')}
            className="group relative px-10 py-5 bg-linear-to-r from-pink-500 to-rose-500 text-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <span className="relative z-10 flex items-center gap-2">
              <span style={{ fontFamily: 'Inter, sans-serif' }}>Open Your Surprise</span>
              <Heart size={20} fill="currentColor" className="group-hover:animate-pulse" />
            </span>
            <motion.div
              className="absolute inset-0 bg-linear-to-r from-rose-600 to-pink-600"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </motion.div>
      </section>

      {/* Love Letter Section */}
      <section id="love-letter" className="py-20 px-6">
        <motion.div 
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-linear-to-br from-amber-50 to-orange-50 rounded-3xl shadow-2xl p-10 md:p-16 relative overflow-hidden border-2 border-rose-200">
            {/* Paper texture overlay */}
            <div className="absolute inset-0 opacity-10 bg-repeat" style={{ 
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' /%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`
            }} />
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: surpriseRevealed ? 1 : 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative z-10"
            >
              <div className="flex items-center justify-center mb-8">
                <Heart size={40} className="text-rose-500" fill="currentColor" />
              </div>

              <h2 style={{ fontFamily: 'Playfair Display, serif' }} className="text-4xl text-rose-700 text-center mb-10">
                A Letter From My Heart
              </h2>

              <div style={{ fontFamily: 'Great Vibes, cursive' }} className="text-2xl leading-relaxed text-gray-800 space-y-6">
                <p>My Dearest,</p>
                
                <p>
                  On this special day, I want you to know that you are one of the most precious gifts 
                  life has ever given me. Before you came into my life, I was lost in loneliness, 
                  wandering through days that felt empty and colorless.
                </p>

                <p>
                  Then you appeared, like a ray of sunshine breaking through the clouds. Your presence 
                  transformed everything. You turned my loneliness into joy, my silence into laughter, 
                  and my darkness into light. Because of you, I became a cheerful person who looks forward 
                  to each new day.
                </p>

                <p>
                  Your smile has the power to brighten my darkest moments. Your kindness showed me what 
                  it means to truly care. Your friendship became the greatest blessing I never knew I needed. 
                  You didn't just enter my life - you changed it completely, for the better.
                </p>

                <p>
                  Today, as we celebrate your birthday, I want you to know how deeply grateful I am for you. 
                  You are amazing, beautiful, and incredibly special. My feelings for you run deeper than 
                  I can express in words, but I hope you can feel how much you mean to me.
                </p>
                <p>
                  Thank you for being the light in my life, for making me smile, for being you. 
                  You deserve all the happiness this world has to offer, and I hope this birthday 
                  brings you as much joy as you've brought into my life.
                </p>

                <p className="text-center mt-10">
                  With all my heart ❤️
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Memory Gallery Section */}
      <section className="py-20 px-6 bg-white/50">
        <motion.div 
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <Camera className="w-12 h-12 text-pink-500 mx-auto mb-4" />
            <h2 style={{ fontFamily: 'Playfair Display, serif' }} className="text-5xl text-rose-700 mb-4">
              Your Beautiful Memories
            </h2>
            <p style={{ fontFamily: 'Inter, sans-serif' }} className="text-xl text-gray-600">
              Moments that make me wish to go back in time just to share them with you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {memories.map((memory, index) => (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: memory.delay }}
                whileHover={{ y: -10 }}
              >
                <div className="bg-white p-4 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 transform rotate-1 group-hover:rotate-0">
                  <div className="relative aspect-square overflow-hidden rounded-xl mb-4">
                    <ImageWithFallback 
                      src={memory.img}
                      alt={memory.caption}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p style={{ fontFamily: 'Great Vibes, cursive' }} className="text-2xl text-center text-gray-700">
                    {memory.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Our Story Timeline */}
      <section className="py-20 px-6">
        <motion.div 
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <h2 style={{ fontFamily: 'Playfair Display, serif' }} className="text-5xl text-rose-700 mb-4">
              Our Story
            </h2>
            <p style={{ fontFamily: 'Inter, sans-serif' }} className="text-xl text-gray-600">
              Every moment has been a chapter in our beautiful story
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-pink-300 via-rose-400 to-purple-400" />

            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                className={`relative mb-12 flex ${
                  milestone.align === 'right' ? 'md:flex-row-reverse' : ''
                } items-center`}
                initial={{ opacity: 0, x: milestone.align === 'left' ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                {/* Timeline node */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    className="w-16 h-16 bg-linear-to-br from-pink-400 to-rose-500 rounded-full flex items-center justify-center text-white shadow-lg"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    {milestone.icon}
                  </motion.div>
                </div>

                {/* Content card */}
                <div className={`ml-32 md:ml-0 md:w-5/12 ${milestone.align === 'right' ? 'md:mr-auto md:ml-0' : 'md:ml-auto'}`}>
                  <motion.div
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow"
                    whileHover={{ y: -5 }}
                  >
                    <h3 style={{ fontFamily: 'Playfair Display, serif' }} className="text-2xl text-rose-600 mb-2">
                      {milestone.title}
                    </h3>
                    <p style={{ fontFamily: 'Great Vibes, cursive' }} className="text-xl text-pink-500 mb-3">
                      {milestone.date}
                    </p>
                    <p style={{ fontFamily: 'Inter, sans-serif' }} className="text-gray-600">
                      {milestone.description}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Why I Love You Section */}
      <section className="py-20 px-6 bg-linear-to-br from-pink-50 to-purple-100">
        <motion.div 
          className="max-w-6xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <h2 style={{ fontFamily: 'Playfair Display, serif' }} className="text-5xl text-rose-700 mb-4">
              Why I Like You
            </h2>
            <p style={{ fontFamily: 'Inter, sans-serif' }} className="text-xl text-gray-600">
              There are countless reasons, but here are just a few...
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {loveReasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotate: 2 }}
              >
                <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all h-full">
                  <div className={`w-20 h-20 rounded-full bg-linear-to-br ${reason.color} flex items-center justify-center text-white mb-6 mx-auto`}>
                    {reason.icon}
                  </div>
                  <h3 style={{ fontFamily: 'Playfair Display, serif' }} className="text-2xl text-rose-700 text-center mb-4">
                    {reason.title}
                  </h3>
                  <p style={{ fontFamily: 'Inter, sans-serif' }} className="text-gray-600 text-center leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Final Surprise Section */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-rose-200 via-pink-200 to-purple-200" />
        
        {/* Confetti animation */}
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 rounded-full"
                style={{
                  background: ['#ff69b4', '#ff1493', '#ff69b4', '#da70d6', '#ffd700'][i % 5],
                  left: `${Math.random() * 100}%`,
                  top: '-20px'
                }}
                animate={{
                  y: window.innerHeight + 100,
                  x: [0, (Math.random() - 0.5) * 200],
                  rotate: Math.random() * 360,
                  opacity: [1, 0]
                }}
                transition={{
                  duration: Math.random() * 2 + 2,
                  ease: "easeOut",
                  delay: Math.random() * 0.5
                }}
              />
            ))}
          </div>
        )}

        <motion.div 
          className="relative z-10 text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            animate={{ 
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <h2 style={{ fontFamily: 'Playfair Display, serif' }} className="text-6xl md:text-8xl text-rose-600 mb-8">
              You Changed My World
            </h2>
          </motion.div>

          <p style={{ fontFamily: 'Great Vibes, cursive' }} className="text-3xl md:text-5xl text-pink-700 mb-12">
            In ways I never knew were possible
          </p>

          <motion.p 
            style={{ fontFamily: 'Inter, sans-serif' }}
            className="text-xl text-gray-700 mb-12 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            On your birthday, I just want you to know how deeply you matter to me.
            Since you came into my life, everything feels warmer, brighter, and more meaningful.
            You are my happiness, my peace, and my favorite place to be.
            I hope today reminds you of how truly special you are.
          </motion.p>

          <motion.button
            onClick={handleFinalSurprise}
            className="group relative px-12 py-6 bg-linear-to-r from-rose-500 via-pink-500 to-purple-500 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <span className="relative z-10 flex items-center gap-3 text-xl">
              <Heart size={24} fill="currentColor" className="group-hover:animate-pulse" />
              <span style={{ fontFamily: 'Playfair Display, serif' }}>Forever With You</span>
              <Heart size={24} fill="currentColor" className="group-hover:animate-pulse" />
            </span>
            <motion.div
              className="absolute inset-0 bg-linear-to-r from-purple-600 via-rose-600 to-pink-600"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>

          <motion.div
            className="mt-16 flex items-center justify-center gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
          >
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2
                }}
              >
                <Heart 
                  size={30} 
                  fill="currentColor" 
                  className="text-rose-500"
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}