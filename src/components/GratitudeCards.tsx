import { Heart, Sparkles, Shield, Sun } from 'lucide-react';

const cards = [
  {
    icon: Shield,
    title: '感谢如山守护',
    content: '您从不把爱挂在嘴边，却用宽厚的肩膀为我撑起一片天。从小到大，您总是默默地站在我身后，让我知道无论发生什么，都有您可以依靠。',
    color: 'from-blue-400 to-blue-600',
    delay: 'animate-delay-100',
  },
  {
    icon: Sparkles,
    title: '感谢无言付出',
    content: '您把辛劳藏进早出晚归的背影里，把牵挂放在每一通电话中。您从不说累，却把所有的重担都自己扛下，只为让我过得更好。',
    color: 'from-amber-400 to-orange-500',
    delay: 'animate-delay-300',
  },
  {
    icon: Sun,
    title: '感谢人生指引',
    content: '您教我正直做人，踏实做事；在我迷茫时给我方向，在我跌倒时教我站起。您的言传身教，是我一生最宝贵的财富。',
    color: 'from-blue-300 to-blue-500',
    delay: 'animate-delay-500',
  },
  {
    icon: Heart,
    title: '祝愿安康顺遂',
    content: '愿岁月对您温柔以待，愿您身体健康、笑口常开。往后的日子，换我做您的依靠，陪您慢慢变老，看更多风景。',
    color: 'from-blue-500 to-blue-700',
    delay: 'animate-delay-700',
  },
];

export default function GratitudeCards() {
  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-300 text-sm tracking-[0.3em] mb-4 opacity-0-init animate-fade-in-up">GRATITUDE</p>
          <h2 className="text-4xl md:text-5xl font-display text-white mb-6 opacity-0-init animate-fade-in-up animate-delay-200">
            <span className="text-gradient-blue">想对您说</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto text-lg font-serif opacity-0-init animate-fade-in-up animate-delay-300">
            不善言辞，但这份感恩一直放在心里
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={index}
                className={`opacity-0-init animate-fade-in-up ${card.delay} glass-card rounded-2xl p-8 md:p-10 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/10 group cursor-default`}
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

      <div className="absolute top-1/3 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
