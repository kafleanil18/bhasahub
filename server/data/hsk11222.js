// Questions transcribed from the user-supplied H11222试题.pdf; answers from H11222答案.pdf;
// listening text from H11222听力材料.pdf; recording HSK1 - H11222.mp3 supplied by the user, copied byte for byte.
// Pictures are cut out of the booklet for now (see docs/hsk1-papers-batch-2026-11-30.md).
const asset = name => `/hsk1/h11222/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 0, listeningText: '三本', explanation: '三本 means three (books); the picture shows three books.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 1, listeningText: '吃米饭', explanation: '吃米饭 means eat rice, but the boy is drinking from a glass.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 0, listeningText: '打电话', explanation: '打电话 means make a phone call; the girl is on the phone.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 1, listeningText: '不想听', explanation: '不想听 means don’t want to listen, but the girl is covering her eyes, not her ears.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 0, listeningText: '在学习', explanation: '在学习 means studying; the girl is writing over her books.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 2, listeningText: '你看，这儿少一个零。', explanation: '“Look, there’s a zero missing here.” C shows two colleagues checking a document.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 2, listeningText: '太多了，我不想吃这么多。', explanation: '“That’s too much, I don’t want to eat so much.” C shows a woman with a huge plate of food.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 1, listeningText: '能听见我说话吗？', explanation: '“Can you hear me?” B shows two girls talking through a tin-can telephone.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 1, listeningText: '没关系，哪个字不会写？', explanation: '“Never mind, which character can’t you write?” B shows a mother helping her daughter write.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 2, listeningText: '苹果在桌子上。', explanation: '“The apples are on the table.” C shows apples and a basket on a table.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 3, listeningText: '男：钱小姐，你的电话。\n女：好的，谢谢。', explanation: '“Miss Qian, phone for you.” D shows a man holding out a phone receiver.' },
      { number: 12, options: letters(6), correctIndex: 5, listeningText: '女：你看这个衣服怎么样？\n男：很漂亮。', explanation: '“What do you think of these clothes?” F shows a woman holding up clothes for a man.' },
      { number: 13, options: letters(6), correctIndex: 4, listeningText: '男：你买什么东西了？\n女：都是你爱吃的东西。', explanation: '“What did you buy?” — “All things you love to eat.” E shows a trolley of groceries.' },
      { number: 14, options: letters(6), correctIndex: 0, listeningText: '女：我们去哪儿吃饭？\n男：前面有个饭馆儿，我们去那儿。', explanation: '“There’s a restaurant ahead, let’s go there.” A shows a man pointing ahead to a woman.' },
      { number: 15, options: letters(6), correctIndex: 1, listeningText: '男：这个字谁会读？\n女：老师，我会。', explanation: '“Who can read this character?” — “Teacher, I can.” B shows a student raising her hand.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('6岁', 'liù suì'), word('8岁', 'bā suì'), word('9岁', 'jiǔ suì')], correctIndex: 0, listeningText: '我女儿今年六岁，她喜欢吃中国菜。\n问：他女儿几岁了？', explanation: 'His daughter is six: A.' },
      { number: 17, options: [word('很热', 'hěn rè'), word('很冷', 'hěn lěng'), word('下雨了', 'xià yǔ le')], correctIndex: 0, listeningText: '昨天很热，他没去学校。\n问：昨天天气怎么样？', explanation: 'Yesterday was very hot: A.' },
      { number: 18, options: [word('儿子', 'érzi'), word('老师', 'lǎoshī'), word('同学', 'tóngxué')], correctIndex: 2, listeningText: '我同学下个月来北京，在我家住几天。\n问：下个月谁来北京？', explanation: 'A classmate is coming next month: C.' },
      { number: 19, options: [word('看电视', 'kàn diànshì'), word('看电影', 'kàn diànyǐng'), word('买电脑', 'mǎi diànnǎo')], correctIndex: 1, listeningText: '明天星期日，去看电影怎么样？\n问：他明天想做什么？', explanation: 'He wants to see a film tomorrow: B.' },
      { number: 20, options: [word('打车', 'dǎ chē'), word('开车', 'kāi chē'), word('坐飞机', 'zuò fēijī')], correctIndex: 0, listeningText: '我们坐出租车去那儿，不开车了。\n问：他们怎么去那儿？', explanation: 'They are taking a taxi (打车): A.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '高兴', pinyin: 'gāoxìng', image: asset('r1-21'), options: trueFalse, correctIndex: 1, explanation: '高兴 means happy, but the woman is holding her head with a headache.' },
      { number: 22, text: '猫', pinyin: 'māo', image: asset('r1-22'), options: trueFalse, correctIndex: 0, explanation: '猫 means cat; the picture shows a fluffy cat.' },
      { number: 23, text: '先生', pinyin: 'xiānsheng', image: asset('r1-23'), options: trueFalse, correctIndex: 1, explanation: '先生 means Mr / gentleman, but the picture shows a woman.' },
      { number: 24, text: '中午', pinyin: 'zhōngwǔ', image: asset('r1-24'), options: trueFalse, correctIndex: 1, explanation: '中午 means noon, but the clock shows nine o’clock.' },
      { number: 25, text: '看', pinyin: 'kàn', image: asset('r1-25'), options: trueFalse, correctIndex: 0, explanation: '看 means look; the woman is looking through binoculars.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '再见，星期一见。', pinyin: 'Zàijiàn, xīngqīyī jiàn.', options: letters(6), correctIndex: 5, explanation: '“Goodbye, see you on Monday.” F shows a man waving from a car.' },
      { number: 27, text: '下面那个大，上面那个小。', pinyin: 'Xiàmiàn nàge dà, shàngmiàn nàge xiǎo.', options: letters(6), correctIndex: 3, explanation: '“The one underneath is big, the one on top is small.” D shows a small present on top of a big one.' },
      { number: 28, text: '现在是10点10分。', pinyin: 'Xiànzài shì shí diǎn shí fēn.', options: letters(6), correctIndex: 2, explanation: '“It’s ten past ten.” C shows a woman holding a clock at ten past ten.' },
      { number: 29, text: '对不起，我想去睡觉了。', pinyin: 'Duìbuqǐ, wǒ xiǎng qù shuìjiào le.', options: letters(6), correctIndex: 1, explanation: '“Sorry, I want to go to bed.” B shows a woman yawning.' },
      { number: 30, text: '他是医生，在医院工作。', pinyin: 'Tā shì yīshēng, zài yīyuàn gōngzuò.', options: letters(6), correctIndex: 0, explanation: '“He’s a doctor and works in a hospital.” A shows a male doctor.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('20分钟后。', 'Èrshí fēnzhōng hòu.'), word('在这儿。', 'Zài zhèr.'), word('没。', 'Méi.'), word('我。', 'Wǒ.'), word('17块。', 'Shíqī kuài.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '上午谁去火车站？', pinyin: 'Shàngwǔ shéi qù huǒchēzhàn?', options: letters(6), correctIndex: 3, explanation: '“Who is going to the station this morning?” — “Me.” Choose D.' },
      { number: 32, text: '你什么时候来？', pinyin: 'Nǐ shénme shíhou lái?', options: letters(6), correctIndex: 0, explanation: '“When are you coming?” — “In 20 minutes.” Choose A.' },
      { number: 33, text: '我的汉语书呢？', pinyin: 'Wǒ de Hànyǔ shū ne?', options: letters(6), correctIndex: 1, explanation: '“Where’s my Chinese book?” — “Here.” Choose B.' },
      { number: 34, text: '你们那儿下雨了吗？', pinyin: 'Nǐmen nàr xià yǔ le ma?', options: letters(6), correctIndex: 2, explanation: '“Has it rained where you are?” — “No.” Choose C.' },
      { number: 35, text: '这个杯子多少钱？', pinyin: 'Zhège bēizi duōshao qián?', options: letters(6), correctIndex: 4, explanation: '“How much is this cup?” — “17 yuan.” Choose E.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('和', 'hé'), word('后面', 'hòumiàn'), word('几', 'jǐ'), word('名字', 'míngzi'), word('学生', 'xuésheng'), word('谢谢', 'xièxie')],
    questions: [
      { number: 36, text: '那个人是我的（　）。', pinyin: 'Nàge rén shì wǒ de ( ).', options: letters(6), correctIndex: 4, explanation: '“That person is my student.” 学生 means student. Choose E.' },
      { number: 37, text: '我看见了，小狗在椅子（　）。', pinyin: 'Wǒ kànjiàn le, xiǎo gǒu zài yǐzi ( ).', options: letters(6), correctIndex: 1, explanation: '“I see it, the puppy is behind the chair.” 后面 means behind. Choose B.' },
      { number: 38, text: '喂，妈，我（　）爸爸坐明天下午5点的飞机回去。', pinyin: 'Wéi, mā, wǒ ( ) bàba zuò míngtiān xiàwǔ wǔ diǎn de fēijī huíqu.', options: letters(6), correctIndex: 0, explanation: '“Mum, Dad and I are flying back at 5 tomorrow.” 和 means and. Choose A.' },
      { number: 39, text: '女：小朋友，你（　）岁了？\n男：我今年4岁了。', pinyin: 'Nǚ: Xiǎo péngyou, nǐ ( ) suì le?\nNán: Wǒ jīnnián sì suì le.', options: letters(6), correctIndex: 2, explanation: '“How old are you, little one?” 几岁 asks a child’s age. Choose C.' },
      { number: 40, text: '男：（　）你请我喝茶。\n女：不客气。', pinyin: 'Nán: ( ) nǐ qǐng wǒ hē chá.\nNǚ: Bú kèqi.', options: letters(6), correctIndex: 5, explanation: '“Thank you for the tea.” — “You’re welcome.” Choose F.' },
    ] },
];

module.exports = { id: 'h11222', addedAt: '2026-11-30T13:09:00+05:45', code: 'H11222', title: 'HSK 1 · H11222', audioUrl: '/hsk1/h11222/listening.mp3', listeningSeconds: 929, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
