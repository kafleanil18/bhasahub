// Questions transcribed from the user-supplied H11223试题.pdf; answers from H11223答案.pdf;
// listening text from H11223听力材料.pdf; recording HSK1 - H11223.mp3 supplied by the user, copied byte for byte.
// Pictures are cut out of the booklet for now (see docs/hsk1-papers-batch-2026-11-30.md).
const asset = name => `/hsk1/h11223/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 1, listeningText: '写字', explanation: '写字 means write, but the girl is listening to headphones.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 0, listeningText: '三块儿', explanation: '三块儿 means three pieces; the picture shows three slices of cake.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 1, listeningText: '十二点四十五', explanation: '十二点四十五 means 12:45, but the alarm clock shows about twelve o’clock.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 0, listeningText: '不想看', explanation: '不想看 means don’t want to look; the girl is covering her eyes.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 1, listeningText: '在饭馆儿', explanation: '在饭馆儿 means at a restaurant, but the woman is lifting dumbbells.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 1, listeningText: '我朋友是医生。', explanation: '“My friend is a doctor.” B shows a doctor in a mask and white coat.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 0, listeningText: '电脑怎么了？', explanation: '“What’s wrong with the computer?” A shows a man frowning at a laptop.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 2, listeningText: '我现在去吃饭，再见。', explanation: '“I’m going to eat now, bye.” C shows a girl with a backpack waving.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 2, listeningText: '你的猫在上面。', explanation: '“Your cat is up there.” C shows a woman pointing upwards.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 2, listeningText: '打电话的那个人你认识吗？', explanation: '“Do you know the person on the phone?” C shows a woman on the phone.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 5, listeningText: '男：能听见我说话吗？\n女：你说什么？', explanation: '“Can you hear me?” — “What did you say?” F shows two people with a tin-can telephone.' },
      { number: 12, options: letters(6), correctIndex: 3, listeningText: '女：太漂亮了，谢谢你。\n男：不客气。', explanation: '“It’s so pretty, thank you.” D shows a woman opening a present.' },
      { number: 13, options: letters(6), correctIndex: 0, listeningText: '男：你喜欢吃什么水果？\n女：我爱吃苹果。', explanation: '“What fruit do you like?” — “Apples.” A shows a girl biting an apple.' },
      { number: 14, options: letters(6), correctIndex: 1, listeningText: '女：你今天去北京？\n男：是，今天下午去北京。', explanation: '“Are you going to Beijing today?” B shows a man walking with a suitcase.' },
      { number: 15, options: letters(6), correctIndex: 4, listeningText: '男：你在做什么？\n女：我在学习做中国菜。', explanation: '“I’m learning to cook Chinese food.” E shows a woman chopping vegetables.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('很热', 'hěn rè'), word('很冷', 'hěn lěng'), word('下雨了', 'xià yǔ le')], correctIndex: 0, listeningText: '今天太热了，你多喝点儿水。\n问：今天天气怎么样？', explanation: 'It is too hot today: A.' },
      { number: 17, options: [word('钱小姐', 'Qián xiǎojiě'), word('钱先生', 'Qián xiānsheng'), word('李老师', 'Lǐ lǎoshī')], correctIndex: 1, listeningText: '我住六零七，钱先生住六零八。\n问：谁住在六零八？', explanation: 'Mr Qian lives in 608: B.' },
      { number: 18, options: [word('开车', 'kāi chē'), word('坐火车', 'zuò huǒchē'), word('坐飞机', 'zuò fēijī')], correctIndex: 0, listeningText: '没关系，我们明天开车去那儿。\n问：他们明天怎么去那儿？', explanation: 'They are driving there tomorrow: A.' },
      { number: 19, options: [word('喝茶', 'hē chá'), word('读书', 'dú shū'), word('看电视', 'kàn diànshì')], correctIndex: 2, listeningText: '爸爸没睡觉，看电视呢。\n问：爸爸在做什么？', explanation: 'Dad is watching TV: C.' },
      { number: 20, options: [word('前天', 'qiántiān'), word('昨天', 'zuótiān'), word('今天上午', 'jīntiān shàngwǔ')], correctIndex: 1, listeningText: '这些杯子都是我昨天买的。\n问：杯子是哪天买的？', explanation: 'The cups were bought yesterday: B.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '喝', pinyin: 'hē', image: asset('r1-21'), options: trueFalse, correctIndex: 0, explanation: '喝 means drink; the woman is drinking from a bottle.' },
      { number: 22, text: '椅子', pinyin: 'yǐzi', image: asset('r1-22'), options: trueFalse, correctIndex: 1, explanation: '椅子 means chair, but the picture shows a bicycle.' },
      { number: 23, text: '衣服', pinyin: 'yīfu', image: asset('r1-23'), options: trueFalse, correctIndex: 0, explanation: '衣服 means clothes; the picture shows a pile of shirts.' },
      { number: 24, text: '说话', pinyin: 'shuōhuà', image: asset('r1-24'), options: trueFalse, correctIndex: 1, explanation: '说话 means speak, but the woman is asleep.' },
      { number: 25, text: '狗', pinyin: 'gǒu', image: asset('r1-25'), options: trueFalse, correctIndex: 0, explanation: '狗 means dog; the picture shows a dog.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '请在这儿写名字。', pinyin: 'Qǐng zài zhèr xiě míngzi.', options: letters(6), correctIndex: 1, explanation: '“Please write your name here.” B shows a woman signing a clipboard.' },
      { number: 27, text: '她们买了很多东西。', pinyin: 'Tāmen mǎile hěn duō dōngxi.', options: letters(6), correctIndex: 5, explanation: '“They bought lots of things.” F shows three women holding up shopping bags.' },
      { number: 28, text: '我爱吃米饭。', pinyin: 'Wǒ ài chī mǐfàn.', options: letters(6), correctIndex: 3, explanation: '“I love rice.” D shows a girl eating from a rice bowl with chopsticks.' },
      { number: 29, text: '看见了吗？在那儿，在前面。', pinyin: 'Kànjiàn le ma? Zài nàr, zài qiánmiàn.', options: letters(6), correctIndex: 2, explanation: '“Can you see it? Over there, ahead.” C shows a young man pointing ahead.' },
      { number: 30, text: '喂，小月，我15分钟后回去。', pinyin: 'Wéi, Xiǎoyuè, wǒ shíwǔ fēnzhōng hòu huíqu.', options: letters(6), correctIndex: 0, explanation: '“Hello, Xiaoyue, I’ll be back in 15 minutes.” A shows a woman on the phone in her car.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('坐出租车。', 'Zuò chūzūchē.'), word('下星期日。', 'Xià xīngqīrì.'), word('太小了。', 'Tài xiǎo le.'), word('我。', 'Wǒ.'), word('9岁。', 'Jiǔ suì.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '你们谁会开车？', pinyin: 'Nǐmen shéi huì kāi chē?', options: letters(6), correctIndex: 3, explanation: '“Which of you can drive?” — “Me.” Choose D.' },
      { number: 32, text: '他女儿今年多大了？', pinyin: 'Tā nǚ’ér jīnnián duō dà le?', options: letters(6), correctIndex: 4, explanation: '“How old is his daughter?” — “Nine.” Choose E.' },
      { number: 33, text: '你下午怎么去火车站？', pinyin: 'Nǐ xiàwǔ zěnme qù huǒchēzhàn?', options: letters(6), correctIndex: 0, explanation: '“How are you getting to the station this afternoon?” — “By taxi.” Choose A.' },
      { number: 34, text: '这个桌子怎么样？', pinyin: 'Zhège zhuōzi zěnmeyàng?', options: letters(6), correctIndex: 2, explanation: '“What do you think of this table?” — “Too small.” Choose C.' },
      { number: 35, text: '妈妈什么时候回来？', pinyin: 'Māma shénme shíhou huílai?', options: letters(6), correctIndex: 1, explanation: '“When is Mum coming back?” — “Next Sunday.” Choose B.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('回', 'huí'), word('同学', 'tóngxué'), word('能', 'néng'), word('名字', 'míngzi'), word('汉语', 'Hànyǔ'), word('多少', 'duōshao')],
    questions: [
      { number: 36, text: '你看见我的（　）书了吗？', pinyin: 'Nǐ kànjiàn wǒ de ( ) shū le ma?', options: letters(6), correctIndex: 4, explanation: '“Have you seen my Chinese book?” 汉语书 means Chinese book. Choose E.' },
      { number: 37, text: '你们学校有（　）个学生？', pinyin: 'Nǐmen xuéxiào yǒu ( ) ge xuésheng?', options: letters(6), correctIndex: 5, explanation: '“How many students does your school have?” 多少 means how many. Choose F.' },
      { number: 38, text: '对不起，我今天不（　）和你看电影了。', pinyin: 'Duìbuqǐ, wǒ jīntiān bù ( ) hé nǐ kàn diànyǐng le.', options: letters(6), correctIndex: 2, explanation: '“Sorry, I can’t see the film with you today.” 能 means can. Choose C.' },
      { number: 39, text: '女：你那个（　）在哪儿工作？\n男：医院。', pinyin: 'Nǚ: Nǐ nàge ( ) zài nǎr gōngzuò?\nNán: Yīyuàn.', options: letters(6), correctIndex: 1, explanation: '“Where does that classmate of yours work?” 同学 means classmate. Choose B.' },
      { number: 40, text: '男：儿子说中午不（　）家吃饭了。\n女：好，那我们少做几个菜。', pinyin: 'Nán: Érzi shuō zhōngwǔ bù ( ) jiā chī fàn le.\nNǚ: Hǎo, nà wǒmen shǎo zuò jǐ ge cài.', options: letters(6), correctIndex: 0, explanation: '“Our son says he won’t come home for lunch.” 回家 means come home. Choose A.' },
    ] },
];

module.exports = { id: 'h11223', addedAt: '2026-11-30T13:10:00+05:45', code: 'H11223', title: 'HSK 1 · H11223', audioUrl: '/hsk1/h11223/listening.mp3', listeningSeconds: 910, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
