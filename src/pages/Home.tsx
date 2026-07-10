import BirthdayPage from '@/components/BirthdayPage';

export default function Home() {
  return (
    <BirthdayPage
      relation="爸爸"
      pageTitle="爸爸生日快乐"
      birthDate={new Date(1983, 5, 6)}
      theme="blue"
      quote={{
        text: '父爱如山，沉稳而厚重；您的肩膀，是我看世界的瞭望台。',
        author: '致爸爸',
      }}
      heroSubtitle="您来到这个世界"
      countupLabel="您已经走过了"
      gratitudeCards={[
        {
          icon: 'shield',
          title: '感谢如山守护',
          content: '您从不把爱挂在嘴边，却用宽厚的肩膀为我撑起一片天。从小到大，您总是默默地站在我身后，让我知道无论发生什么，都有您可以依靠。',
          color: 'from-blue-400 to-blue-600',
          delay: 'animate-delay-100',
        },
        {
          icon: 'sparkles',
          title: '感谢无言付出',
          content: '您把辛劳藏进早出晚归的背影里，把牵挂放在每一通电话中。您从不说累，却把所有的重担都自己扛下，只为让我过得更好。',
          color: 'from-amber-400 to-orange-500',
          delay: 'animate-delay-300',
        },
        {
          icon: 'sun',
          title: '感谢人生指引',
          content: '您教我正直做人，踏实做事；在我迷茫时给我方向，在我跌倒时教我站起。您的言传身教，是我一生最宝贵的财富。',
          color: 'from-blue-300 to-blue-500',
          delay: 'animate-delay-500',
        },
        {
          icon: 'heart',
          title: '祝愿安康顺遂',
          content: '愿岁月对您温柔以待，愿您身体健康、笑口常开。往后的日子，换我做您的依靠，陪您慢慢变老，看更多风景。',
          color: 'from-blue-500 to-blue-700',
          delay: 'animate-delay-700',
        },
      ]}
      letterTitle="给爸爸的一封信"
      letterSubtitle="平时说不出口的话，今天想写给最爱的您"
      letterContent={[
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
      ]}
      timelineData={[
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
      ]}
      cakeMessageAllBlown="🎉 愿望成真！祝爸爸生日快乐！"
      cakeMessageRemaining={(count) => `还剩 ${count} 根蜡烛，点击吹灭吧`}
      footerMessages={[
        '您从不说爱，却给了我世上最深沉的爱。',
        '愿您身体康健、心情舒畅，愿您的笑容永远那样温暖有力。',
        '往后的日子，换我来守护您。',
      ]}
      footerSignOff="永远爱您的孩子"
    />
  );
}
