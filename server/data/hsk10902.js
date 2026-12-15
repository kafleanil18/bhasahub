// Questions transcribed from the user-supplied H10902.pdf (booklet, listening script on pages 11–12 and answer key on page 13).
// Recording H10902.mp3 supplied by the user, converted to 64 kbps mono MP3 with ffmpeg.
// Pictures are cut out of the booklet for now (see docs/hsk1-papers-batch-2026-11-30.md).
const asset = name => `/hsk1/h10902/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 1, listeningText: '她的猫', explanation: '她的猫 means her cat, but the girl is stroking a dog.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 1, listeningText: '吃东西', explanation: '吃东西 means eat something, but the woman is drinking water from a bottle.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 1, listeningText: '在商店里', explanation: '在商店里 means in a shop, but the picture shows two doctors looking at an X-ray.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 0, listeningText: '再见', explanation: '再见 means goodbye; the family is waving goodbye.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 0, listeningText: '请喝茶', explanation: '请喝茶 means please have some tea; the picture shows a teapot and a cup of tea.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 1, listeningText: '儿子爱吃米饭。', explanation: '“My son loves eating rice.” B shows a bowl of rice with chopsticks.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 0, listeningText: '我喜欢这个电脑。', explanation: '“I like this computer.” A shows a man holding a laptop.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 2, listeningText: '我看见她买衣服了。', explanation: '“I saw her buying clothes.” C shows a woman carrying shopping bags.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 0, listeningText: '苹果在桌子上。', explanation: '“The apples are on the table.” A shows a bowl of apples on a table.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 1, listeningText: '北京一年中有三个月很冷。', explanation: '“Beijing is very cold for three months of the year.” B shows a child in a warm winter hat and coat.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 4, listeningText: '男：上午去医院看同学的时候，你没买些水果？\n女：我买了不少。', explanation: '“Didn’t you buy some fruit when you visited your classmate in hospital?” — “I bought plenty.” E shows a basket of fruit.' },
      { number: 12, options: letters(6), correctIndex: 5, listeningText: '女：你是哪年来中国的？\n男：我？今年，2009年。', explanation: '“Which year did you come to China?” F shows a man and a woman chatting.' },
      { number: 13, options: letters(6), correctIndex: 3, listeningText: '男：你的大狗叫什么名字？\n女：叫多多。多多是我的好朋友。', explanation: '“What’s your big dog called?” D shows a girl hugging a big dog.' },
      { number: 14, options: letters(6), correctIndex: 1, listeningText: '女：李老师的女儿今年二十岁了？\n男：是。她很漂亮。', explanation: '“Teacher Li’s daughter is twenty this year?” — “Yes, she’s very pretty.” B shows a young woman.' },
      { number: 15, options: letters(6), correctIndex: 0, listeningText: '男：现在几点了？\n女：十点十分。', explanation: '“What time is it?” — “Ten past ten.” A shows a clock at ten past ten.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('7块', 'qī kuài'), word('8块', 'bā kuài'), word('18块', 'shíbā kuài')], correctIndex: 2, listeningText: '你好，这个杯子十八块钱。\n问：那个杯子多少钱？', explanation: 'The cup costs 18 yuan: C.' },
      { number: 17, options: [word('饭店', 'fàndiàn'), word('家里', 'jiā li'), word('朋友家', 'péngyou jiā')], correctIndex: 0, listeningText: '中午我不回家吃饭了，和朋友在饭店吃。\n问：我在哪儿吃午饭？', explanation: 'He is eating lunch at a restaurant with friends: A.' },
      { number: 18, options: [word('写字', 'xiě zì'), word('看电视', 'kàn diànshì'), word('打电话', 'dǎ diànhuà')], correctIndex: 2, listeningText: '喂？是王先生吗？\n问：他在做什么？', explanation: '“Hello? Is that Mr Wang?” He is making a phone call: C.' },
      { number: 19, options: [word('星期五', 'xīngqīwǔ'), word('星期六', 'xīngqīliù'), word('星期日', 'xīngqīrì')], correctIndex: 2, listeningText: '明天星期一，我去学校。\n问：今天星期几？', explanation: 'Tomorrow is Monday, so today is Sunday: C.' },
      { number: 20, options: [word('开车', 'kāi chē'), word('坐飞机', 'zuò fēijī'), word('坐火车', 'zuò huǒchē')], correctIndex: 1, listeningText: '他不想坐火车，我们坐飞机去。\n问：他们怎么去？', explanation: 'He doesn’t want to take the train, so they are flying: B.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '水', pinyin: 'shuǐ', image: asset('r1-21'), options: trueFalse, correctIndex: 1, explanation: '水 means water, but the glass is full of milk.' },
      { number: 22, text: '读', pinyin: 'dú', image: asset('r1-22'), options: trueFalse, correctIndex: 0, explanation: '读 means read; the girl is reading a book.' },
      { number: 23, text: '工作', pinyin: 'gōngzuò', image: asset('r1-23'), options: trueFalse, correctIndex: 1, explanation: '工作 means work, but the children are playing in the snow.' },
      { number: 24, text: '睡觉', pinyin: 'shuìjiào', image: asset('r1-24'), options: trueFalse, correctIndex: 0, explanation: '睡觉 means sleep; the girl is asleep.' },
      { number: 25, text: '椅子', pinyin: 'yǐzi', image: asset('r1-25'), options: trueFalse, correctIndex: 0, explanation: '椅子 means chair; the picture shows a chair.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '这些都是张小姐的。', pinyin: 'Zhèxiē dōu shì Zhāng xiǎojiě de.', options: letters(6), correctIndex: 0, explanation: '“These are all Miss Zhang’s.” A shows a row of nail-polish bottles.' },
      { number: 27, text: '没关系，不会做没关系。', pinyin: 'Méi guānxi, bú huì zuò méi guānxi.', options: letters(6), correctIndex: 1, explanation: '“Never mind, it’s fine if you can’t do it.” B shows a girl stuck on her homework while her friend helps.' },
      { number: 28, text: '10月前我回来，再见。', pinyin: 'Shí yuè qián wǒ huílai, zàijiàn.', options: letters(6), correctIndex: 2, explanation: '“I’ll be back before October, goodbye.” C shows a man on the phone with a plane flying overhead.' },
      { number: 29, text: '对不起，今天天气太热了。', pinyin: 'Duìbuqǐ, jīntiān tiānqì tài rè le.', options: letters(6), correctIndex: 3, explanation: '“Sorry, it’s too hot today.” D shows a man fanning himself with a sheet of paper.' },
      { number: 30, text: '妈妈，我不爱吃这个菜。', pinyin: 'Māma, wǒ bú ài chī zhège cài.', options: letters(6), correctIndex: 5, explanation: '“Mum, I don’t like this dish.” F shows a mother feeding her little girl.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('都很好。', 'Dōu hěn hǎo.'), word('昨天下午。', 'Zuótiān xiàwǔ.'), word('那儿。', 'Nàr.'), word('听你的。', 'Tīng nǐ de.'), word('后面的人。', 'Hòumian de rén.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '医生！医生在哪儿？', pinyin: 'Yīshēng! Yīshēng zài nǎr?', options: letters(6), correctIndex: 2, explanation: '“Doctor! Where is the doctor?” — “Over there.” Choose C.' },
      { number: 32, text: '谁在说话？', pinyin: 'Shéi zài shuōhuà?', options: letters(6), correctIndex: 4, explanation: '“Who is talking?” — “The person behind.” Choose E.' },
      { number: 33, text: '李先生是什么时候来的？', pinyin: 'Lǐ xiānsheng shì shénme shíhou lái de?', options: letters(6), correctIndex: 1, explanation: '“When did Mr Li come?” — “Yesterday afternoon.” Choose B.' },
      { number: 34, text: '我们去下面吃？', pinyin: 'Wǒmen qù xiàmiàn chī?', options: letters(6), correctIndex: 3, explanation: '“Shall we go downstairs to eat?” — “Whatever you say.” Choose D.' },
      { number: 35, text: '那几本书怎么样？', pinyin: 'Nà jǐ běn shū zěnmeyàng?', options: letters(6), correctIndex: 0, explanation: '“How are those books?” — “They’re all good.” Choose A.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('能', 'néng'), word('住', 'zhù'), word('认识', 'rènshi'), word('名字', 'míngzi'), word('坐', 'zuò'), word('谢谢', 'xièxie')],
    questions: [
      { number: 36, text: '我在中国（　）了4年了。', pinyin: 'Wǒ zài Zhōngguó ( ) le sì nián le.', options: letters(6), correctIndex: 1, explanation: '“I have lived in China for 4 years.” 住 means live. Choose B.' },
      { number: 37, text: '爸爸，下雨了，我们怎么回家？（　）出租车吗？', pinyin: 'Bàba, xià yǔ le, wǒmen zěnme huí jiā? ( ) chūzūchē ma?', options: letters(6), correctIndex: 4, explanation: '“It’s raining; shall we take a taxi?” 坐出租车 means take a taxi. Choose E.' },
      { number: 38, text: '（　）来这儿学习汉语，我很高兴。', pinyin: '( ) lái zhèr xuéxí Hànyǔ, wǒ hěn gāoxìng.', options: letters(6), correctIndex: 0, explanation: '“I’m very happy that I can come here to study Chinese.” 能 means can. Choose A.' },
      { number: 39, text: '女：（　）你请我看电影。\n男：不客气。', pinyin: 'Nǚ: ( ) nǐ qǐng wǒ kàn diànyǐng.\nNán: Bú kèqi.', options: letters(6), correctIndex: 5, explanation: '“Thank you for taking me to the film.” — “You’re welcome.” Choose F.' },
      { number: 40, text: '男：你（　）他？他是谁？\n女：他是我的学生。', pinyin: 'Nán: Nǐ ( ) tā? Tā shì shéi?\nNǚ: Tā shì wǒ de xuésheng.', options: letters(6), correctIndex: 2, explanation: '“Do you know him? Who is he?” 认识 means know. Choose C.' },
    ] },
];

module.exports = { id: 'h10902', addedAt: '2026-11-30T13:00:00+05:45', code: 'H10902', title: 'HSK 1 · H10902', audioUrl: '/hsk1/h10902/listening.mp3', listeningSeconds: 867, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
