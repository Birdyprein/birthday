const timelineData = [
  {
    year: '1983',
    date: '6月6日',
    title: '您来到这个世界',
    description: '在一个夏日清晨，您呱呱坠地，成为这个世界上最珍贵的礼物。从那一刻起，一个温暖的家庭因您而更加完整。',
    icon: '🌟',
  },
  {
    year: '...',
    date: '成长岁月',
    title: '少年到青年的蜕变',
    description: '从懵懂孩童到意气风发的少年，您一步步成长，用努力和汗水书写属于自己的青春篇章。',
    icon: '🌲',
  },
  {
    year: '...',
    date: '爱的抉择',
    title: '组建了自己的小家',
    description: '您遇见了生命中的她，携手步入婚姻殿堂。从此，两个人的梦想汇聚成一个家的温暖。',
    icon: '🏠',
  },
  {
    year: '...',
    date: '爱的延续',
    title: '我来到了您的身边',
    description: '您成为了爸爸，这是您最伟大的角色。您用宽厚的手掌牵着我，教我认识这个广阔的世界。',
    icon: '👶',
  },
  {
    year: '今天',
    date: '6月6日',
    title: '生日快乐，爸爸',
    description: '岁月让您的背影更加厚重，却从未改变您对我们的爱。今天，让我为您庆祝，愿您永远安康、永远幸福。',
    icon: '🎂',
    highlight: true,
  },
];

export default function Timeline() {
  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-blue-300 text-sm tracking-[0.3em] mb-4 opacity-0-init animate-fade-in-up">TIMELINE</p>
          <h2 className="text-4xl md:text-5xl font-display text-white mb-6 opacity-0-init animate-fade-in-up animate-delay-200">
            <span className="text-gradient-blue">时光的印记</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto text-lg font-serif opacity-0-init animate-fade-in-up animate-delay-300">
            每一段岁月，都刻着您的爱与担当
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500/50 via-blue-500/30 to-amber-400/50 transform md:-translate-x-1/2" />

          {timelineData.map((item, index) => (
            <div
              key={index}
              className={`relative flex mb-12 md:mb-16 last:mb-0 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              <div className="flex-1 hidden md:block" />

              <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 transform -translate-x-1/2 mt-6 z-10 ring-4 ring-[#0a1628]">
                <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-40" />
              </div>

              <div className="flex-1 ml-16 md:ml-0">
                <div
                  className={`glass-card rounded-2xl p-6 md:p-8 transition-all duration-500 hover:scale-[1.02] ${
                    item.highlight ? 'ring-2 ring-blue-400/50 glow-blue' : ''
                  } ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{item.icon}</span>
                    <div>
                      <p className="text-blue-300 text-sm font-semibold">{item.year}</p>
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
