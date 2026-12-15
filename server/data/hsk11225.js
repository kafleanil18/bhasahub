// Questions transcribed from the user-supplied scan 11225试题及答案.pdf (booklet, listening script on pages 11–13 and answer key on page 14; no text layer, read from the page images).
// Recording H11225.mp3 supplied by the user; it is AAC audio, copied byte for byte as listening.m4a.
// Pictures are cut out of the scanned booklet for now (see docs/hsk1-papers-batch-2026-11-30.md).
const asset = name => `/hsk1/h11225/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 1, listeningText: '吃苹果', explanation: '吃苹果 means eat an apple, but the girl is eating watermelon.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 1, listeningText: '九岁', explanation: '九岁 means nine years old, but the picture shows a grown man.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 1, listeningText: '很多桌子', explanation: '很多桌子 means lots of tables, but there is only one office chair.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 0, listeningText: '我的狗', explanation: '我的狗 means my dog; the picture shows a small fluffy dog.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 0, listeningText: '在睡觉', explanation: '在睡觉 means sleeping; the boy is asleep on the table.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 0, listeningText: '请在这儿写你的名字。', explanation: '“Please write your name here.” A shows a hand writing on a form.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 0, listeningText: '她在商店买衣服。', explanation: '“She is buying clothes in a shop.” A shows a woman holding up clothes.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 2, listeningText: '爸，我去学校了，再见。', explanation: '“Dad, I’m off to school, bye.” C shows a boy with a school bag.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 1, listeningText: '这个杯子十块钱。', explanation: '“This cup is ten yuan.” B shows a mug.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 2, listeningText: '我们中午做什么菜？', explanation: '“What shall we cook for lunch?” C shows a couple in the kitchen with vegetables.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 1, listeningText: '男：下雨了。\n女：没关系，我坐出租车回去。', explanation: '“It’s raining.” — “Never mind, I’ll take a taxi.” B shows a woman under an umbrella hailing a cab.' },
      { number: 12, options: letters(6), correctIndex: 4, listeningText: '女：你好，这本书多少钱？\n男：十七块。', explanation: '“How much is this book?” E shows a woman holding a book.' },
      { number: 13, options: letters(6), correctIndex: 3, listeningText: '男：喂，明天下午去看电影怎么样？\n女：好，几点去？', explanation: '“Hello, shall we see a film tomorrow afternoon?” D shows a man on the phone.' },
      { number: 14, options: letters(6), correctIndex: 0, listeningText: '女：你女儿在哪儿工作？\n男：医院，她是医生。', explanation: '“She works in a hospital; she’s a doctor.” A shows a woman doctor with a stethoscope.' },
      { number: 15, options: letters(6), correctIndex: 5, listeningText: '男：这是我昨天买的车。\n女：很漂亮。', explanation: '“This is the car I bought yesterday.” F shows a couple beside a car.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('他老师', 'tā lǎoshī'), word('他同学', 'tā tóngxué'), word('他的学生', 'tā de xuésheng')], correctIndex: 1, listeningText: '妈，他是我同学，叫李明。\n问：李明是谁？', explanation: 'Li Ming is his classmate: B.' },
      { number: 17, options: [word('星期二', 'xīngqī’èr'), word('星期四', 'xīngqīsì'), word('星期日', 'xīngqīrì')], correctIndex: 0, listeningText: '对不起，谢先生去北京了，下星期二回来。\n问：谢先生哪天回来？', explanation: 'Mr Xie comes back next Tuesday: A.' },
      { number: 18, options: [word('猫', 'māo'), word('电视', 'diànshì'), word('电脑', 'diànnǎo')], correctIndex: 2, listeningText: '儿子说，他喜欢那个电脑。\n问：儿子喜欢什么？', explanation: 'The son likes that computer: C.' },
      { number: 19, options: [word('机场', 'jīchǎng'), word('饭馆儿', 'fànguǎnr'), word('火车站', 'huǒchēzhàn')], correctIndex: 1, listeningText: '前面有家饭馆儿，我们去那儿吃。\n问：他们想去哪儿？', explanation: 'They want to go to the restaurant ahead: B.' },
      { number: 20, options: [word('很热', 'hěn rè'), word('下雨了', 'xià yǔ le'), word('太冷了', 'tài lěng le')], correctIndex: 2, listeningText: '今天太冷了，我不想去。\n问：天气怎么样？', explanation: 'It is too cold today: C.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '读', pinyin: 'dú', image: asset('r1-21'), options: trueFalse, correctIndex: 1, explanation: '读 means read, but the girl is wearing a headset.' },
      { number: 22, text: '电话', pinyin: 'diànhuà', image: asset('r1-22'), options: trueFalse, correctIndex: 0, explanation: '电话 means telephone; the picture shows a telephone.' },
      { number: 23, text: '茶', pinyin: 'chá', image: asset('r1-23'), options: trueFalse, correctIndex: 1, explanation: '茶 means tea, but the picture shows bananas.' },
      { number: 24, text: '三', pinyin: 'sān', image: asset('r1-24'), options: trueFalse, correctIndex: 0, explanation: '三 means three; there are three people.' },
      { number: 25, text: '那儿', pinyin: 'nàr', image: asset('r1-25'), options: trueFalse, correctIndex: 0, explanation: '那儿 means over there; the girl is pointing over there.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '儿子没学习，在看电视呢。', pinyin: 'Érzi méi xuéxí, zài kàn diànshì ne.', options: letters(6), correctIndex: 5, explanation: '“Our son isn’t studying, he’s watching TV.” F shows a boy holding a TV remote.' },
      { number: 27, text: '这里面是什么东西？', pinyin: 'Zhè lǐmiàn shì shénme dōngxi?', options: letters(6), correctIndex: 2, explanation: '“What’s inside this?” C shows hands holding a wrapped present.' },
      { number: 28, text: '我和妈妈都爱吃米饭。', pinyin: 'Wǒ hé māma dōu ài chī mǐfàn.', options: letters(6), correctIndex: 1, explanation: '“Mum and I both love rice.” B shows a bowl of rice.' },
      { number: 29, text: '你说什么？我听不见。', pinyin: 'Nǐ shuō shénme? Wǒ tīng bu jiàn.', options: letters(6), correctIndex: 3, explanation: '“What did you say? I can’t hear you.” D shows a girl straining to hear.' },
      { number: 30, text: '现在8:06，我们20分钟后见。', pinyin: 'Xiànzài bā diǎn líng liù, wǒmen èrshí fēnzhōng hòu jiàn.', options: letters(6), correctIndex: 0, explanation: '“It’s 8:06; see you in 20 minutes.” A shows a man checking his watch.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('我爸爸。', 'Wǒ bàba.'), word('上个月。', 'Shàng ge yuè.'), word('开车。', 'Kāi chē.'), word('不，很小。', 'Bù, hěn xiǎo.'), word('朋友家里。', 'Péngyou jiā li.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '你现在住哪儿？', pinyin: 'Nǐ xiànzài zhù nǎr?', options: letters(6), correctIndex: 4, explanation: '“Where do you live now?” — “At a friend’s.” Choose E.' },
      { number: 32, text: '她什么时候去中国的？', pinyin: 'Tā shénme shíhou qù Zhōngguó de?', options: letters(6), correctIndex: 1, explanation: '“When did she go to China?” — “Last month.” Choose B.' },
      { number: 33, text: '说话的那个人是谁？', pinyin: 'Shuōhuà de nàge rén shì shéi?', options: letters(6), correctIndex: 0, explanation: '“Who is the person talking?” — “My dad.” Choose A.' },
      { number: 34, text: '你怎么去学校？', pinyin: 'Nǐ zěnme qù xuéxiào?', options: letters(6), correctIndex: 2, explanation: '“How do you get to school?” — “I drive.” Choose C.' },
      { number: 35, text: '昨天的雨大吗？', pinyin: 'Zuótiān de yǔ dà ma?', options: letters(6), correctIndex: 3, explanation: '“Was yesterday’s rain heavy?” — “No, it was light.” Choose D.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('少', 'shǎo'), word('打', 'dǎ'), word('会', 'huì'), word('名字', 'míngzi'), word('很', 'hěn'), word('椅子', 'yǐzi')],
    questions: [
      { number: 36, text: '我们认识（　）多年了。', pinyin: 'Wǒmen rènshi ( ) duō nián le.', options: letters(6), correctIndex: 4, explanation: '“We have known each other for many years.” 很多 means many. Choose E.' },
      { number: 37, text: '小姐，这里不能（　）电话。', pinyin: 'Xiǎojiě, zhèli bù néng ( ) diànhuà.', options: letters(6), correctIndex: 1, explanation: '“Miss, you can’t make phone calls here.” 打电话 means make a call. Choose B.' },
      { number: 38, text: '坐后面，后面人（　）一点儿。', pinyin: 'Zuò hòumiàn, hòumiàn rén ( ) yìdiǎnr.', options: letters(6), correctIndex: 0, explanation: '“Sit at the back; there are fewer people there.” 少 means few. Choose A.' },
      { number: 39, text: '女：我的汉语书呢？\n男：在那儿，在（　）上。', pinyin: 'Nǚ: Wǒ de Hànyǔ shū ne?\nNán: Zài nàr, zài ( ) shang.', options: letters(6), correctIndex: 5, explanation: '“Over there, on the chair.” 椅子 means chair. Choose F.' },
      { number: 40, text: '男：谢谢你，我（　）写这个字了。\n女：不客气。', pinyin: 'Nán: Xièxie nǐ, wǒ ( ) xiě zhège zì le.\nNǚ: Bú kèqi.', options: letters(6), correctIndex: 2, explanation: '“Thank you, I can write this character now.” 会 means can. Choose C.' },
    ] },
];

module.exports = { id: 'h11225', addedAt: '2026-11-30T13:15:00+05:45', code: 'H11225', title: 'HSK 1 · H11225', audioUrl: '/hsk1/h11225/listening.m4a', listeningSeconds: 912, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
