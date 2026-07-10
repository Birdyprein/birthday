import { useState } from 'react';
import { Heart, Sparkles, Mail, ChevronDown } from 'lucide-react';

const letterContent = [
  {
    text: '爸爸，生日快乐🎂。今天是您的生日，想对您说一些平时不好意思说出口的话。您总是家里最安静的那一个，却用行动把爱填满了每一个角落。谢谢您，用双手撑起这个家，用沉默给了我最大的安全感。',
  },
  {
    text: '小时候总觉得您严厉，做错事时您皱起的眉头让我害怕。后来才明白，那些严厉背后都是担心与期盼。您不擅长说"我爱你"，却会记得我喜欢吃的菜，会在我深夜回家时留一盏灯，会在我需要帮助时二话不说地站在我这边。',
  },
  {
    text: '随着我长大，您鬓角的白发也渐渐藏不住了。我多希望时间能慢一些，让我有更多机会陪您喝茶、聊天、散步。以前您牵着我的手教我走路，以后让我搀着您的手，陪您慢慢走。',
  },
  {
    text: '爸爸，生日快乐🎂。愿您身体健康，少操心、多休息；愿您的每一天都安稳舒心。您是我永远的骄傲，也是我心里最坚实的靠山。爱您，不止今天。',
  },
  {
    text: '（以后换我来照顾您）',
    italic: true,
  },
];

export default function LoveLetter() {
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
          <p className="text-blue-300 text-sm tracking-[0.3em] mb-4">LOVE LETTER</p>
          <h2 className="text-4xl md:text-5xl font-display text-white mb-6">
            <span className="text-gradient-blue">给爸爸的一封信</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto text-lg font-serif">
            平时说不出口的话，今天想写给最爱的您
          </p>
        </div>

        {!isOpen ? (
          <div 
            onClick={handleOpen}
            className="glass-card-strong rounded-3xl p-12 md:p-16 cursor-pointer transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/20 group"
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <Mail className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-display text-white mb-4">点击打开信封</h3>
              <p className="text-white/60 font-serif">里面有我想对您说的话...</p>
              <div className="mt-8 flex items-center gap-2 text-blue-300 animate-bounce">
                <span className="text-sm">点击阅读</span>
                <ChevronDown className="w-5 h-5" />
              </div>
            </div>
          </div>
        ) : (
          <div className="glass-card-strong rounded-3xl p-8 md:p-12 relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-400 via-blue-500 to-amber-400 rounded-t-3xl" />
            
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-display text-white">给爸爸的一封信</h3>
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
              <div className="w-12 h-px bg-gradient-to-r from-transparent to-blue-400/50" />
              <Sparkles className="w-5 h-5 text-amber-400" />
              <div className="w-12 h-px bg-gradient-to-l from-transparent to-blue-400/50" />
            </div>
          </div>
        )}
      </div>

      <div className="absolute top-1/4 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
}
