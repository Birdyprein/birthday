import { useState, useEffect } from 'react';
import { useBirthdayCountup } from '@/hooks/useAge';
import { Heart, Sparkles, Shield, Sun, Mail, ChevronDown, Gift, TreePine, Star } from 'lucide-react';
import FloatingParticles from '@/components/FloatingParticles';

type ThemeName = 'blue' | 'rose' | 'green';

interface ThemeConfig {
  bgClass: string;
  bodyBg: string;
  selectionBg: string;
  textGradient: string;
  accentText: string;
  accentLightText: string;
  accentGradient: string;
  glow: string;
  ring: string;
  shadow: string;
  shadowStrong: string;
  divider: string;
  particleColors: string[];
  heroOrb1: string;
  heroOrb2: string;
  heroOrb3: string;
  sectionOrb1: string;
  sectionOrb2: string;
  cake: {
    candle: string;
    top: string;
    middle: string;
    bottom: string;
    dot: string;
  };
}

const themes: Record<ThemeName, ThemeConfig> = {
  blue: {
    bgClass: 'bg-gradient-animated',
    bodyBg: '#0a1628',
    selectionBg: 'rgba(100, 181, 246, 0.4)',
    textGradient: 'text-gradient-blue',
    accentText: 'text-blue-300',
    accentLightText: 'text-blue-200',
    accentGradient: 'from-blue-400 to-blue-600',
    glow: 'glow-blue',
    ring: 'ring-blue-400/50',
    shadow: 'shadow-blue-500/10',
    shadowStrong: 'shadow-blue-500/20',
    divider: 'from-blue-500/50 via-blue-500/30 to-amber-400/50',
    particleColors: ['#93c5fd', '#60a5fa', '#3b82f6', '#fbbf24', '#f59e0b', '#fde047'],
    heroOrb1: 'bg-blue-500/20',
    heroOrb2: 'bg-amber-400/20',
    heroOrb3: 'bg-blue-600/15',
    sectionOrb1: 'bg-blue-500/10',
    sectionOrb2: 'bg-amber-400/10',
    cake: {
      candle: 'from-blue-200 via-blue-300 to-blue-400',
      top: 'from-blue-300 via-blue-400 to-blue-600',
      middle: 'from-blue-200 via-blue-300 to-blue-400',
      bottom: 'from-amber-200 via-amber-300 to-amber-400',
      dot: 'bg-blue-400/60',
    },
  },
  rose: {
    bgClass: 'bg-gradient-animated-rose',
    bodyBg: '#1a0a1f',
    selectionBg: 'rgba(255, 182, 193, 0.4)',
    textGradient: 'text-gradient-rose',
    accentText: 'text-rose-300',
    accentLightText: 'text-rose-200',
    accentGradient: 'from-rose-400 to-rose-600',
    glow: 'glow-rose',
    ring: 'ring-rose-400/50',
    shadow: 'shadow-rose-500/10',
    shadowStrong: 'shadow-rose-500/20',
    divider: 'from-rose-500/50 via-pink-500/30 to-amber-400/50',
    particleColors: ['#FFB6C1', '#FF69B4', '#FF1493', '#FFD700', '#FFA500', '#FFC0CB', '#FFE4E1', '#FFB347'],
    heroOrb1: 'bg-rose-500/20',
    heroOrb2: 'bg-amber-400/20',
    heroOrb3: 'bg-pink-500/15',
    sectionOrb1: 'bg-rose-500/10',
    sectionOrb2: 'bg-pink-500/10',
    cake: {
      candle: 'from-pink-200 via-pink-300 to-pink-400',
      top: 'from-rose-300 via-rose-400 to-rose-600',
      middle: 'from-pink-200 via-pink-300 to-pink-400',
      bottom: 'from-amber-200 via-amber-300 to-amber-400',
      dot: 'bg-rose-400/60',
    },
  },
  green: {
    bgClass: 'bg-gradient-animated-green',
    bodyBg: '#052e16',
    selectionBg: 'rgba(134, 239, 172, 0.4)',
    textGradient: 'text-gradient-green',
    accentText: 'text-emerald-300',
    accentLightText: 'text-emerald-200',
    accentGradient: 'from-emerald-400 to-emerald-600',
    glow: 'glow-green',
    ring: 'ring-emerald-400/50',
    shadow: 'shadow-emerald-500/10',
    shadowStrong: 'shadow-emerald-500/20',
    divider: 'from-emerald-500/50 via-emerald-500/30 to-amber-400/50',
    particleColors: ['#86efac', '#4ade80', '#22c55e', '#fbbf24', '#f59e0b', '#fde047'],
    heroOrb1: 'bg-emerald-500/20',
    heroOrb2: 'bg-amber-400/20',
    heroOrb3: 'bg-green-600/15',
    sectionOrb1: 'bg-emerald-500/10',
    sectionOrb2: 'bg-green-500/10',
    cake: {
      candle: 'from-emerald-200 via-emerald-300 to-emerald-400',
      top: 'from-emerald-300 via-emerald-400 to-emerald-600',
      middle: 'from-emerald-200 via-emerald-300 to-emerald-400',
      bottom: 'from-amber-200 via-amber-300 to-amber-400',
      dot: 'bg-emerald-400/60',
    },
  },
};

interface TimelineItem {
  year: string;
  date: string;
  title: string;
  description: string;
  icon: string;
  highlight?: boolean;
}

interface LetterParagraph {
  text: string;
  italic?: boolean;
}

interface GratitudeCard {
  icon: 'heart' | 'sparkles' | 'shield' | 'sun' | 'gift' | 'tree' | 'star';
  title: string;
  content: string;
  color: string;
  delay: string;
}

interface BirthdayPageProps {
  relation: string;
  pageTitle: string;
  birthDate: Date;
  theme: ThemeName;
  quote: { text: string; author?: string };
  heroSubtitle: string;
  countupLabel: string;
  gratitudeCards: GratitudeCard[];
  letterTitle: string;
  letterSubtitle: string;
  letterContent: LetterParagraph[];
  timelineData: TimelineItem[];
  cakeMessageAllBlown: string;
  cakeMessageRemaining: (count: number) => string;
  footerMessages: string[];
  footerSignOff: string;
}

const iconMap = {
  heart: Heart,
  sparkles: Sparkles,
  shield: Shield,
  sun: Sun,
  gift: Gift,
  tree: TreePine,
  star: Star,
};

function HeroSection({
  relation,
  pageTitle,
  birthDate,
  theme,
  quote,
  heroSubtitle,
  countupLabel,
}: Pick<BirthdayPageProps, 'relation' | 'pageTitle' | 'birthDate' | 'theme' | 'quote' | 'heroSubtitle' | 'countupLabel'>) {
  const t = themes[theme];
  const { years, days, hours, minutes, seconds } = useBirthdayCountup(birthDate);
  const dateStr = `${birthDate.getFullYear()}年${birthDate.getMonth() + 1}月${birthDate.getDate()}日`;

  return (
    <section className={`min-h-screen flex flex-col items-center justify-center relative px-4 py-20 ${t.bgClass}`}>
      <div className="text-center z-10 max-w-4xl mx-auto">
        <div className="opacity-0-init animate-fade-in-up">
          <p className={`${t.accentText} text-lg md:text-xl mb-4 tracking-[0.3em] font-serif`}>
            HAPPY BIRTHDAY
          </p>
        </div>

        <h1 className={`opacity-0-init animate-fade-in-up animate-delay-200 font-display text-5xl md:text-7xl lg:text-8xl mb-6 ${t.textGradient} leading-tight`}>
          {relation}，生日快乐
        </h1>

        <div className="opacity-0-init animate-fade-in-up animate-delay-400 mb-8">
          <p className="text-white/70 text-lg md:text-xl font-serif">
            {dateStr} · {heroSubtitle}
          </p>
        </div>

        <div className="opacity-0-init animate-fade-in-up animate-delay-600 glass-card-strong rounded-3xl p-8 md:p-10 mb-10 max-w-2xl mx-auto">
          <p className={`${t.accentLightText} text-sm tracking-widest mb-6`}>{countupLabel}</p>
          <div className="grid grid-cols-5 gap-2 md:gap-4">
            {[
              { value: years, label: '年' },
              { value: days, label: '天' },
              { value: hours, label: '时' },
              { value: minutes, label: '分' },
              { value: seconds, label: '秒' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl md:text-4xl lg:text-5xl font-bold text-gradient-gold font-display mb-2">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div className="text-white/60 text-xs md:text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="opacity-0-init animate-fade-in-up animate-delay-800">
          <p className="text-white/80 text-base md:text-lg leading-relaxed max-w-xl mx-auto font-serif italic">
            "{quote.text}"
          </p>
          {quote.author && <p className="text-white/50 text-sm mt-4">— {quote.author}</p>}
        </div>

        <div className="opacity-0-init animate-fade-in-up animate-delay-1000 mt-16 animate-bounce-slow">
          <div className="text-white/40 text-sm mb-2">向下滑动</div>
          <svg className="w-6 h-6 mx-auto text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>

      <div className={`absolute top-20 left-10 w-32 h-32 md:w-48 md:h-48 ${t.heroOrb1} rounded-full blur-3xl animate-float`} />
      <div className={`absolute top-40 right-16 w-24 h-24 md:w-40 md:h-40 ${t.heroOrb2} rounded-full blur-3xl animate-float-slow`} />
      <div className={`absolute bottom-40 left-1/4 w-40 h-40 md:w-56 md:h-56 ${t.heroOrb3} rounded-full blur-3xl animate-float-fast`} />
    </section>
  );
}

function GratitudeCards({ cards, theme }: { cards: GratitudeCard[]; theme: ThemeName }) {
  const t = themes[theme];

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className={`${t.accentText} text-sm tracking-[0.3em] mb-4 opacity-0-init animate-fade-in-up`}>GRATITUDE</p>
          <h2 className={`text-4xl md:text-5xl font-display text-white mb-6 opacity-0-init animate-fade-in-up animate-delay-200`}>
            <span className={t.textGradient}>想对您说</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto text-lg font-serif opacity-0-init animate-fade-in-up animate-delay-300">
            千言万语，道不尽的感恩
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {cards.map((card, index) => {
            const Icon = iconMap[card.icon];
            return (
              <div
                key={index}
                className={`opacity-0-init animate-fade-in-up ${card.delay} glass-card rounded-2xl p-8 md:p-10 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:${t.shadow} group cursor-default`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-display text-white mb-4">{card.title}</h3>
                <p className="text-white/70 leading-relaxed font-serif text-base md:text-lg">
                  {card.content}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className={`absolute top-1/3 right-0 w-64 h-64 ${t.sectionOrb1} rounded-full blur-3xl pointer-events-none`} />
      <div className={`absolute bottom-1/4 left-0 w-72 h-72 ${t.sectionOrb2} rounded-full blur-3xl pointer-events-none`} />
    </section>
  );
}

function LoveLetter({
  letterTitle,
  letterSubtitle,
  letterContent,
  theme,
}: Pick<BirthdayPageProps, 'letterTitle' | 'letterSubtitle' | 'letterContent' | 'theme'>) {
  const t = themes[theme];
  const [isOpen, setIsOpen] = useState(false);
  const [currentParagraph, setCurrentParagraph] = useState(0);

  const handleOpen = () => {
    setIsOpen(true);
    let index = 0;
    const interval = setInterval(() => {
      if (index < letterContent.length) {
        setCurrentParagraph(index);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 1500);
    return () => clearInterval(interval);
  };

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className={`${t.accentText} text-sm tracking-[0.3em] mb-4`}>LOVE LETTER</p>
          <h2 className="text-4xl md:text-5xl font-display text-white mb-6">
            <span className={t.textGradient}>{letterTitle}</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto text-lg font-serif">
            {letterSubtitle}
          </p>
        </div>

        {!isOpen ? (
          <div 
            onClick={handleOpen}
            className={`glass-card-strong rounded-3xl p-12 md:p-16 cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:${t.shadowStrong} group`}
          >
            <div className="flex flex-col items-center text-center">
              <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${t.accentGradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                <Mail className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-display text-white mb-4">点击打开信封</h3>
              <p className="text-white/60 font-serif">里面有我想对您说的话...</p>
              <div className={`mt-8 flex items-center gap-2 ${t.accentText} animate-bounce`}>
                <span className="text-sm">点击阅读</span>
                <ChevronDown className="w-5 h-5" />
              </div>
            </div>
          </div>
        ) : (
          <div className="glass-card-strong rounded-3xl p-8 md:p-12 relative">
            <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${t.accentGradient} to-amber-400 rounded-t-3xl`} />
            
            <div className="flex items-center gap-3 mb-8">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.accentGradient} flex items-center justify-center`}>
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-display text-white">{letterTitle}</h3>
                <p className="text-white/50 text-sm">爱您的孩子</p>
              </div>
            </div>

            <div className="space-y-6">
              {letterContent.map((paragraph, index) => (
                <p
                  key={index}
                  className={`text-white/80 leading-relaxed font-serif text-base md:text-lg transition-all duration-700 ${
                    index <= currentParagraph 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-4'
                  } ${paragraph.italic ? 'italic text-white/60 text-center' : ''}`}
                  style={{ transitionDelay: `${(index - currentParagraph + 1) * 100}ms` }}
                >
                  {paragraph.text}
                </p>
              ))}
            </div>

            <div className="mt-10 flex items-center justify-center gap-2">
              <div className={`w-12 h-px bg-gradient-to-r from-transparent ${theme === 'blue' ? 'to-blue-400/50' : theme === 'rose' ? 'to-rose-400/50' : 'to-emerald-400/50'}`} />
              <Sparkles className="w-5 h-5 text-amber-400" />
              <div className={`w-12 h-px bg-gradient-to-l from-transparent ${theme === 'blue' ? 'to-blue-400/50' : theme === 'rose' ? 'to-rose-400/50' : 'to-emerald-400/50'}`} />
            </div>
          </div>
        )}
      </div>

      <div className={`absolute top-1/4 right-0 w-64 h-64 ${t.sectionOrb1} rounded-full blur-3xl pointer-events-none`} />
      <div className={`absolute bottom-1/4 left-0 w-72 h-72 ${t.sectionOrb1} rounded-full blur-3xl pointer-events-none`} />
    </section>
  );
}

function Timeline({ data, theme }: { data: TimelineItem[]; theme: ThemeName }) {
  const t = themes[theme];

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <p className={`${t.accentText} text-sm tracking-[0.3em] mb-4 opacity-0-init animate-fade-in-up`}>TIMELINE</p>
          <h2 className="text-4xl md:text-5xl font-display text-white mb-6 opacity-0-init animate-fade-in-up animate-delay-200">
            <span className={t.textGradient}>时光的印记</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto text-lg font-serif opacity-0-init animate-fade-in-up animate-delay-300">
            每一段岁月，都是爱的痕迹
          </p>
        </div>

        <div className="relative">
          <div className={`absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b ${t.divider} transform md:-translate-x-1/2`} />

          {data.map((item, index) => (
            <div
              key={index}
              className={`relative flex mb-12 md:mb-16 last:mb-0 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              <div className="flex-1 hidden md:block" />

              <div
                className={`absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-br ${t.accentGradient} transform -translate-x-1/2 mt-6 z-10 ring-4`}
                style={{ '--tw-ring-color': t.bodyBg } as React.CSSProperties}
              >
                <div className={`absolute inset-0 rounded-full ${theme === 'blue' ? 'bg-blue-400' : theme === 'rose' ? 'bg-rose-400' : 'bg-emerald-400'} animate-ping opacity-40`} />
              </div>

              <div className="flex-1 ml-16 md:ml-0">
                <div
                  className={`glass-card rounded-2xl p-6 md:p-8 transition-all duration-500 hover:scale-[1.02] ${
                    item.highlight ? `ring-2 ${t.ring} ${t.glow}` : ''
                  } ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{item.icon}</span>
                    <div>
                      <p className={`${t.accentText} text-sm font-semibold`}>{item.year}</p>
                      <p className="text-white/50 text-xs">{item.date}</p>
                    </div>
                  </div>
                  <h3 className="text-xl md:text-2xl font-display text-white mb-3">{item.title}</h3>
                  <p className="text-white/70 leading-relaxed font-serif">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BirthdayCake({ theme, messageAllBlown, messageRemaining }: { theme: ThemeName; messageAllBlown: string; messageRemaining: (count: number) => string }) {
  const t = themes[theme];
  const [candlesLit, setCandlesLit] = useState([true, true, true, true, true]);
  const [allBlown, setAllBlown] = useState(false);
  const [confetti, setConfetti] = useState<{ id: number; x: number; color: string; delay: number; duration: number; size: number }[]>([]);

  const blowCandle = (index: number) => {
    if (!candlesLit[index]) return;
    const newCandles = [...candlesLit];
    newCandles[index] = false;
    setCandlesLit(newCandles);

    if (newCandles.every(c => !c)) {
      setAllBlown(true);
      const newConfetti = [];
      for (let i = 0; i < 80; i++) {
        newConfetti.push({
          id: i,
          x: Math.random() * 100,
          color: t.particleColors[Math.floor(Math.random() * t.particleColors.length)],
          delay: Math.random() * 1,
          duration: 2 + Math.random() * 2,
          size: 6 + Math.random() * 10,
        });
      }
      setConfetti(newConfetti);
    }
  };

  const relightCandles = () => {
    setCandlesLit([true, true, true, true, true]);
    setAllBlown(false);
    setConfetti([]);
  };

  const litCount = candlesLit.filter(Boolean).length;

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className={`${t.accentText} text-sm tracking-[0.3em] mb-4`}>BIRTHDAY CAKE</p>
          <h2 className="text-4xl md:text-5xl font-display text-white mb-6">
            <span className="text-gradient-gold">许个愿吧</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto text-lg font-serif">
            点击蜡烛，吹灭它们，许下您的心愿
          </p>
        </div>

        <div className="relative flex flex-col items-center">
          {confetti.map((c) => (
            <div
              key={c.id}
              className="absolute top-0 z-20 rounded-sm"
              style={{
                left: `${c.x}%`,
                width: `${c.size}px`,
                height: `${c.size}px`,
                backgroundColor: c.color,
                animation: `confettiFall ${c.duration}s ease-out ${c.delay}s forwards`,
                opacity: 0,
              }}
            />
          ))}

          <div className="relative" style={{ perspective: '800px' }}>
            <div className="relative cursor-pointer transform hover:scale-105 transition-transform duration-500">
              <div className="flex justify-center gap-3 md:gap-4 mb-0 relative z-10">
                {candlesLit.map((lit, index) => (
                  <div
                    key={index}
                    onClick={() => blowCandle(index)}
                    className="flex flex-col items-center"
                  >
                    {lit && (
                      <div className="relative mb-1">
                        <div 
                          className="w-3 h-5 md:w-4 md:h-6 rounded-full bg-gradient-to-t from-orange-500 via-yellow-400 to-yellow-200 animate-candle-flicker"
                          style={{ filter: 'blur(1px)' }}
                        />
                        <div 
                          className="absolute -inset-2 rounded-full bg-orange-400/30 animate-candle-flicker"
                          style={{ filter: 'blur(8px)' }}
                        />
                      </div>
                    )}
                    <div className={`w-2 h-12 md:h-14 bg-gradient-to-b ${t.cake.candle} rounded-full relative`}>
                      <div className="absolute inset-x-0 top-1/4 h-px bg-white/30" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative mt-0">
                <div className={`w-64 md:w-80 h-16 md:h-20 bg-gradient-to-b ${t.cake.top} rounded-t-2xl relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 h-4 bg-white/10" />
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 flex gap-2">
                    {[...Array(7)].map((_, i) => (
                      <div key={i} className="w-3 h-3 rounded-full bg-white/40" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className={`w-72 md:w-96 h-20 md:h-24 bg-gradient-to-b ${t.cake.middle} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 h-6 bg-white/10" />
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 flex gap-3">
                    {[...Array(9)].map((_, i) => (
                      <div key={i} className="w-4 h-4 rounded-full bg-white/50" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className={`w-80 md:w-[28rem] h-24 md:h-28 bg-gradient-to-b ${t.cake.bottom} rounded-b-2xl relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-4">
                    {[...Array(11)].map((_, i) => (
                      <div key={i} className="w-5 h-5 rounded-full bg-white/40" />
                    ))}
                  </div>
                  <div className="absolute bottom-4 left-6 right-6 flex justify-between">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className={`w-8 h-8 rounded-full ${t.cake.dot}`} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="w-[28rem] md:w-[32rem] h-6 bg-gradient-to-b from-amber-600 to-amber-700 rounded-b-lg mx-auto -mt-1 shadow-lg" />
              <div className="w-[30rem] md:w-[34rem] h-4 bg-gradient-to-b from-amber-700 to-amber-800 rounded-b-xl mx-auto shadow-xl" />
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-white/70 mb-4 font-serif">
              {allBlown ? messageAllBlown : messageRemaining(litCount)}
            </p>
            {allBlown && (
              <button
                onClick={relightCandles}
                className="glass-button px-8 py-3 rounded-full text-white font-semibold"
              >
                再点一次 ✨
              </button>
            )}
          </div>
        </div>
      </div>

      <div className={`absolute top-1/2 left-10 w-40 h-40 ${t.sectionOrb1} rounded-full blur-3xl pointer-events-none animate-float-slow`} />
      <div className={`absolute bottom-20 right-16 w-48 h-48 ${t.heroOrb2} rounded-full blur-3xl pointer-events-none animate-float`} />
    </section>
  );
}

function FooterBlessing({
  relation,
  footerMessages,
  footerSignOff,
  theme,
}: Pick<BirthdayPageProps, 'relation' | 'footerMessages' | 'footerSignOff' | 'theme'>) {
  const t = themes[theme];

  return (
    <section className="py-32 px-4 relative">
      <div className="max-w-3xl mx-auto text-center">
        <div className="glass-card-strong rounded-3xl p-10 md:p-16 relative overflow-hidden">
          <div className={`absolute top-0 left-1/4 w-32 h-32 ${theme === 'blue' ? 'bg-blue-400/20' : theme === 'rose' ? 'bg-rose-400/20' : 'bg-emerald-400/20'} rounded-full blur-3xl`} />
          <div className={`absolute bottom-0 right-1/4 w-40 h-40 ${t.heroOrb2} rounded-full blur-3xl`} />
          
          <div className="relative z-10">
            <p className={`${t.accentText} text-sm tracking-[0.3em] mb-6 opacity-0-init animate-fade-in-up`}>WITH LOVE</p>
            
            <h2 className="text-4xl md:text-6xl font-display text-white mb-8 leading-tight opacity-0-init animate-fade-in-up animate-delay-200">
              <span className={t.textGradient}>生日快乐，</span>
              <br />
              <span className="text-gradient-gold">我最爱的{relation}</span>
            </h2>

            <div className="space-y-6 mb-10 opacity-0-init animate-fade-in-up animate-delay-400">
              {footerMessages.map((message, index) => (
                <p key={index} className="text-white/80 text-lg md:text-xl font-serif leading-relaxed">
                  {message}
                </p>
              ))}
            </div>

            <div className={`flex items-center justify-center gap-4 opacity-0-init animate-fade-in-up animate-delay-600`}>
              <div className={`w-16 h-px bg-gradient-to-r from-transparent ${theme === 'blue' ? 'to-blue-400/50' : theme === 'rose' ? 'to-rose-400/50' : 'to-emerald-400/50'}`} />
              <span className="text-3xl">❤️</span>
              <div className={`w-16 h-px bg-gradient-to-l from-transparent ${theme === 'blue' ? 'to-blue-400/50' : theme === 'rose' ? 'to-rose-400/50' : 'to-emerald-400/50'}`} />
            </div>

            <div className="mt-10 opacity-0-init animate-fade-in-up animate-delay-800">
              <p className="text-white/60 font-serif italic text-lg">
                {footerSignOff}
              </p>
              <p className="text-white/40 text-sm mt-2">
                {new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-white/40 text-sm opacity-0-init animate-fade-in-up animate-delay-1000">
          Made with ❤️ for the best {relation} in the world
        </div>
      </div>
    </section>
  );
}

export default function BirthdayPage(props: BirthdayPageProps) {
  const { relation } = props;
  const t = themes[props.theme];

  useEffect(() => {
    document.title = `${relation}生日快乐 ❤️`;
    document.body.style.background = t.bodyBg;
    return () => {
      document.body.style.background = '';
    };
  }, [t.bodyBg, relation]);

  return (
    <div className={`min-h-screen ${t.bgClass} text-white relative overflow-hidden`}>
      <FloatingParticles colors={t.particleColors} />
      
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className={`absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_rgba(${props.theme === 'blue' ? '59,130,246' : props.theme === 'rose' ? '255,105,180' : '74,222,128'},0.1),_transparent_50%)]`} />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom,_rgba(251,191,36,0.08),_transparent_50%)]" />
      </div>

      <main className="relative z-10">
        <HeroSection {...props} />
        <GratitudeCards cards={props.gratitudeCards} theme={props.theme} />
        <LoveLetter {...props} />
        <Timeline data={props.timelineData} theme={props.theme} />
        <BirthdayCake
          theme={props.theme}
          messageAllBlown={props.cakeMessageAllBlown}
          messageRemaining={props.cakeMessageRemaining}
        />
        <FooterBlessing {...props} />
      </main>
    </div>
  );
}
