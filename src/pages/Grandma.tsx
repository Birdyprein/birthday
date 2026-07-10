import BirthdayPage from '@/components/BirthdayPage';

export default function Grandma() {
  return (
    <BirthdayPage
      relation="外婆"
      pageTitle="外婆生日快乐"
      birthDate={new Date(1966, 2, 7)}
      theme="rose"
      quote={{
        text: '外婆的爱，是世上最温柔的港湾；您的怀抱，是我童年最温暖的记忆。',
        author: '致外婆',
      }}
      heroSubtitle="您来到这个世界"
      countupLabel="您已经走过了"
      gratitudeCards={[
        {
          icon: 'heart',
          title: '感谢慈爱呵护',
          content: '您总是用慈祥的目光看着我，用柔软的手掌抚摸我的头。小时候每次去您家，都有好吃的零食和讲不完的故事，那是我最快乐的时光。',
          color: 'from-rose-400 to-pink-500',
          delay: 'animate-delay-100',
        },
        {
          icon: 'sparkles',
          title: '感谢无私付出',
          content: '您把一生都奉献给了这个家，操持家务、照顾儿孙，却从不计较回报。您的爱是那样细腻绵长，藏在每一顿饭、每一件针线活里。',
          color: 'from-amber-400 to-orange-500',
          delay: 'animate-delay-300',
        },
        {
          icon: 'sun',
          title: '感谢温暖陪伴',
          content: '无论我长多大，在您眼里我永远是那个需要疼爱的孩子。您的叮咛、您的牵挂，像阳光一样照进我生活的每个角落。',
          color: 'from-rose-300 to-red-400',
          delay: 'animate-delay-500',
        },
        {
          icon: 'gift',
          title: '祝愿福寿安康',
          content: '愿岁月对您格外温柔，愿您身体硬朗、笑口常开。愿往后的每一天，都有我们陪在您身边，把您给我们的爱加倍奉还。',
          color: 'from-pink-400 to-rose-500',
          delay: 'animate-delay-700',
        },
      ]}
      letterTitle="给外婆的一封信"
      letterSubtitle="藏在心底的话，想亲口对您说"
      letterContent={[
        {
          text: '外婆，生日快乐🎂。每次想到您，脑海里总会浮现您坐在藤椅上缝补衣物的样子，阳光洒在您的银发上，温暖又安详。您是我童年里最柔软的记忆，也是我心中最慈祥的存在。',
        },
        {
          text: '小时候最喜欢往您家跑，因为您总会变出各种好吃的。您做的红烧肉、蒸的鸡蛋羹，是这世上任何山珍海味都比不过的味道。您一边喂我吃饭，一边讲过去的故事，那些画面我至今都记得清清楚楚。',
        },
        {
          text: '现在我长大了，不能常陪在您身边，但您的牵挂我一直都感受得到。每次打电话，您总是问吃得好不好、穿得暖不暖，自己却从不提辛苦。我多希望能常常陪您散步、聊天，就像小时候您牵着我的手那样。',
        },
        {
          text: '外婆，生日快乐🎂。愿您健康长寿，每天都开开心心的。您陪我长大，以后让我陪您慢慢变老。您永远是我最爱的外婆。',
        },
        {
          text: '（想您了，改天去看您）',
          italic: true,
        },
      ]}
      timelineData={[
        {
          year: '1966',
          date: '3月7日',
          title: '您来到这个世界',
          description: '在一个春暖花开的季节，您来到这个世界。从那一刻起，世间多了一份温柔与善良。',
          icon: '🌸',
        },
        {
          year: '...',
          date: '成长岁月',
          title: '花一样的年华',
          description: '从扎着麻花辫的少女到亭亭玉立的大姑娘，您用勤劳和善良，把日子过得有滋有味。',
          icon: '🌺',
        },
        {
          year: '...',
          date: '成家立业',
          title: '组建了温馨的家',
          description: '您遇见了携手一生的人，生儿育女，把一个家打理得井井有条。您的温柔，是全家人最大的福气。',
          icon: '🏡',
        },
        {
          year: '...',
          date: '天伦之乐',
          title: '我来到了您的怀里',
          description: '您成为了外婆，把对我的爱都化作了怀抱和美食。在您身边，我永远是被宠爱的小孩。',
          icon: '👶',
        },
        {
          year: '今天',
          date: '3月7日',
          title: '生日快乐，外婆',
          description: '岁月染白了您的头发，却带不走您的慈祥和优雅。今天，愿所有的美好都属于您。',
          icon: '🎂',
          highlight: true,
        },
      ]}
      cakeMessageAllBlown="🎉 愿望成真！祝外婆生日快乐！"
      cakeMessageRemaining={(count) => `还剩 ${count} 根蜡烛，点击吹灭吧`}
      footerMessages={[
        '感谢您用一生的温柔，照亮了我们的家。',
        '愿您福如东海、寿比南山，笑容永远像花儿一样灿烂。',
        '往后的日子，换我们来守护您。',
      ]}
      footerSignOff="永远爱您的外孙/外孙女"
    />
  );
}
