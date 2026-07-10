import BirthdayPage from '@/components/BirthdayPage';

export default function Grandpa() {
  return (
    <BirthdayPage
      relation="外公"
      pageTitle="外公生日快乐"
      birthDate={new Date(1962, 2, 25)}
      theme="green"
      quote={{
        text: '外公的爱，像一棵大树，沉默地扎根，却为后辈遮风挡雨。',
        author: '致外公',
      }}
      heroSubtitle="您来到这个世界"
      countupLabel="您已经走过了"
      gratitudeCards={[
        {
          icon: 'tree',
          title: '感谢如山庇护',
          content: '您话不多，却总是用行动护着我们。小时候每次闯祸，您都站在我前面；每次委屈，您都用宽厚的手掌拍拍我的肩膀。',
          color: 'from-emerald-400 to-emerald-600',
          delay: 'animate-delay-100',
        },
        {
          icon: 'sparkles',
          title: '感谢辛劳付出',
          content: '您用一辈子的勤劳，撑起了整个家。早出晚归、省吃俭用，把最好的都留给了我们，自己却从不喊一声累。',
          color: 'from-amber-400 to-orange-500',
          delay: 'animate-delay-300',
        },
        {
          icon: 'star',
          title: '感谢人生智慧',
          content: '您教我做人的道理，告诉我做人要正直、做事要踏实。您的每一句话，都像种子一样种在我心里，长成了我立身之本。',
          color: 'from-emerald-300 to-emerald-500',
          delay: 'animate-delay-500',
        },
        {
          icon: 'heart',
          title: '祝愿松鹤延年',
          content: '愿您身体硬朗、精神矍铄，像青松一样长寿挺拔。往后换我做您的小拐杖，陪您喝茶下棋、晒太阳。',
          color: 'from-emerald-500 to-emerald-700',
          delay: 'animate-delay-700',
        },
      ]}
      letterTitle="给外公的一封信"
      letterSubtitle="平时少说的话，今天想写给最敬重的您"
      letterContent={[
        {
          text: '外公，生日快乐🎂。您总是家里最不爱表达感情的那个人，可我知道，您的爱都藏在那些沉默的瞬间里。小时候您骑车带我兜风，把我架在肩上看庙会，那些画面一直是我心里最踏实的温暖。',
        },
        {
          text: '您常说"做人要厚道"，"吃亏是福"。以前觉得这些话太老派，长大后才明白，那是您用一辈子总结出来的人生智慧。您不善言辞，却用行动告诉我什么是责任，什么是担当。',
        },
        {
          text: '现在您的背不如从前挺直了，走路也慢了些。每次看到这些，我都会想，时间过得真快啊。我多希望能多陪陪您，听您讲过去的故事，陪您喝一壶热茶，看您赢下一盘棋后得意的笑容。',
        },
        {
          text: '外公，生日快乐🎂。愿您健康长寿，天天都有好心情。您是我心中最高大的树，也是我永远的骄傲。爱您，不止今天。',
        },
        {
          text: '（下次回家，陪您好好喝一杯）',
          italic: true,
        },
      ]}
      timelineData={[
        {
          year: '1962',
          date: '3月25日',
          title: '您来到这个世界',
          description: '在春暖花开的三月，您来到这个世界。从那一刻起，一个家庭的脊梁渐渐成形。',
          icon: '🌳',
        },
        {
          year: '...',
          date: '成长岁月',
          title: '意气风发的少年',
          description: '从田间地头到学堂工厂，您用勤劳的双手和不服输的劲头，一步步走出了属于自己的路。',
          icon: '🌲',
        },
        {
          year: '...',
          date: '成家立业',
          title: '担起一个家',
          description: '您成了丈夫、成了父亲，用肩膀扛起了一家老小的生计。您的沉默里，是沉甸甸的责任。',
          icon: '🏠',
        },
        {
          year: '...',
          date: '天伦之乐',
          title: '我来到了您的身边',
          description: '您成为了外公，把对晚辈的爱都化作了宽厚的怀抱和无声的守护。在您身边，我总觉得特别安心。',
          icon: '👶',
        },
        {
          year: '今天',
          date: '3月25日',
          title: '生日快乐，外公',
          description: '岁月让您白发苍苍，但您在我们心中的形象依然高大。今天，愿您笑口常开，福寿安康。',
          icon: '🎂',
          highlight: true,
        },
      ]}
      cakeMessageAllBlown="🎉 愿望成真！祝外公生日快乐！"
      cakeMessageRemaining={(count) => `还剩 ${count} 根蜡烛，点击吹灭吧`}
      footerMessages={[
        '您用沉默的爱，撑起了我们整个家。',
        '愿您如青松不老、似翠柏常青，每天都舒心自在。',
        '往后的日子，换我们来陪您、敬您、爱您。',
      ]}
      footerSignOff="永远爱您的外孙/外孙女"
    />
  );
}
