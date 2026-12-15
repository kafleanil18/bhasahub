// Questions transcribed from the user-supplied H11006试题.pdf; answers from H11006答案.pdf;
// listening text from H11006听力文本.pdf; recording HSK1 - H11006.mp3 supplied by the user, copied byte for byte.
// Pictures are cut out of the booklet for now (see docs/hsk1-papers-batch-2026-11-30.md).
const asset = name => `/hsk1/h11006/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 1, listeningText: '对不起', explanation: '对不起 means sorry, but the man is making an OK sign.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 1, listeningText: '很热', explanation: '很热 means very hot, but the woman is huddled up against the cold.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 0, listeningText: '一个杯子', explanation: '一个杯子 means one cup; the picture shows a single teacup.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 1, listeningText: '吃米饭', explanation: '吃米饭 means eat rice, but the woman is biting an apple.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 0, listeningText: '看不见', explanation: '看不见 means can’t see; the man is covering his eyes.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 0, listeningText: '小狗住在那里面。', explanation: '“The puppy lives in there.” A shows a dog kennel.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 2, listeningText: '喂，十分钟后见。', explanation: '“Hello, see you in ten minutes.” C shows a woman on the phone.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 1, listeningText: '女儿爱吃我做的菜。', explanation: '“My daughter loves the food I cook.” B shows a plate of cooked food.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 2, listeningText: '你喜欢哪块儿？', explanation: '“Which piece do you like?” C shows a woman holding two cakes.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 0, listeningText: '读什么呢？吃点儿东西？', explanation: '“What are you reading? Want something to eat?” A shows a man reading at the table while a woman leans over him.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 4, listeningText: '男：这些衣服怎么样？\n女：都太大了，我不喜欢。', explanation: '“How are these clothes?” E shows a woman looking through a clothes rail.' },
      { number: 12, options: letters(6), correctIndex: 3, listeningText: '女：你看见我的书了吗？\n男：在电脑那儿。', explanation: '“Have you seen my book?” — “By the computer.” D shows a laptop with books beside it.' },
      { number: 13, options: letters(6), correctIndex: 0, listeningText: '男：对不起，没有茶了。\n女：没关系，我喝水。', explanation: '“Sorry, there’s no tea left.” — “Never mind, I’ll have water.” A shows a woman holding a glass of water.' },
      { number: 14, options: letters(6), correctIndex: 5, listeningText: '女：坐车时，我爱坐前面。\n男：我爱坐后面。', explanation: '“In the car I like to sit in front.” F shows people sitting in a car.' },
      { number: 15, options: letters(6), correctIndex: 1, listeningText: '男：那个饭馆儿人很少。\n女：好，那我们去那儿吃。', explanation: '“That restaurant isn’t busy.” — “Let’s eat there.” B shows a man pointing something out to a woman.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('星期三', 'xīngqīsān'), word('星期五', 'xīngqīwǔ'), word('星期六', 'xīngqīliù')], correctIndex: 1, listeningText: '今天是二零一零年八月七日，星期六。\n问：昨天星期几？', explanation: 'Today is Saturday, so yesterday was Friday: B.' },
      { number: 17, options: [word('桌子上', 'zhuōzi shang'), word('桌子下', 'zhuōzi xia'), word('椅子上', 'yǐzi shang')], correctIndex: 0, listeningText: '桌子上的钱是你的吗？\n问：钱在哪儿呢？', explanation: 'The money is on the table: A.' },
      { number: 18, options: [word('上午', 'shàngwǔ'), word('中午', 'zhōngwǔ'), word('下午', 'xiàwǔ')], correctIndex: 1, listeningText: '中午的时候，北京下小雨了。\n问：北京什么时候下雨了？', explanation: 'It drizzled in Beijing at noon: B.' },
      { number: 19, options: [word('儿子的老师', 'érzi de lǎoshī'), word('儿子的学生', 'érzi de xuésheng'), word('儿子的同学', 'érzi de tóngxué')], correctIndex: 2, listeningText: '我和儿子在饭店看见了他的同学。\n问：他们看见谁了？', explanation: 'They saw the son’s classmate: C.' },
      { number: 20, options: [word('学习', 'xuéxí'), word('开车', 'kāi chē'), word('打电话', 'dǎ diànhuà')], correctIndex: 2, listeningText: '对不起，先生，这里不能打电话。\n问：这儿不能做什么？', explanation: 'You can’t make phone calls here: C.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '高兴', pinyin: 'gāoxìng', image: asset('r1-21'), options: trueFalse, correctIndex: 0, explanation: '高兴 means happy; the girl is laughing.' },
      { number: 22, text: '下午', pinyin: 'xiàwǔ', image: asset('r1-22'), options: trueFalse, correctIndex: 1, explanation: '下午 means afternoon, but the picture only shows a man holding a clock over his face.' },
      { number: 23, text: '猫', pinyin: 'māo', image: asset('r1-23'), options: trueFalse, correctIndex: 0, explanation: '猫 means cat; the picture shows two kittens in a basket.' },
      { number: 24, text: '医生', pinyin: 'yīshēng', image: asset('r1-24'), options: trueFalse, correctIndex: 0, explanation: '医生 means doctor; the woman is a doctor with a stethoscope.' },
      { number: 25, text: '睡觉', pinyin: 'shuìjiào', image: asset('r1-25'), options: trueFalse, correctIndex: 1, explanation: '睡觉 means sleep, but the man is on the phone.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '10点了，我现在去学校。', pinyin: 'Shí diǎn le, wǒ xiànzài qù xuéxiào.', options: letters(6), correctIndex: 3, explanation: '“It’s ten o’clock, I’m going to school now.” D shows a woman with bags checking her watch.' },
      { number: 27, text: '这个字我不会写。', pinyin: 'Zhège zì wǒ bú huì xiě.', options: letters(6), correctIndex: 2, explanation: '“I can’t write this character.” C shows a puzzled boy doing homework with his mother.' },
      { number: 28, text: '你能听见我说话吗？', pinyin: 'Nǐ néng tīngjiàn wǒ shuōhuà ma?', options: letters(6), correctIndex: 1, explanation: '“Can you hear me?” B shows a woman calling out with her hands round her mouth.' },
      { number: 29, text: '怎么样？漂亮吗？', pinyin: 'Zěnmeyàng? Piàoliang ma?', options: letters(6), correctIndex: 5, explanation: '“What do you think? Is it nice?” F shows a couple at the door of their new place.' },
      { number: 30, text: '他是坐火车来的。', pinyin: 'Tā shì zuò huǒchē lái de.', options: letters(6), correctIndex: 0, explanation: '“He came by train.” A shows a train at a platform.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('苹果。', 'Píngguǒ.'), word('我24岁。', 'Wǒ èrshísì suì.'), word('王小姐。', 'Wáng xiǎojiě.'), word('火车站。', 'Huǒchēzhàn.'), word('坐出租车。', 'Zuò chūzūchē.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '他爸爸在哪儿工作？', pinyin: 'Tā bàba zài nǎr gōngzuò?', options: letters(6), correctIndex: 3, explanation: '“Where does his dad work?” — “At the railway station.” Choose D.' },
      { number: 32, text: '你想买什么？', pinyin: 'Nǐ xiǎng mǎi shénme?', options: letters(6), correctIndex: 0, explanation: '“What do you want to buy?” — “Apples.” Choose A.' },
      { number: 33, text: '明天你怎么去医院？', pinyin: 'Míngtiān nǐ zěnme qù yīyuàn?', options: letters(6), correctIndex: 4, explanation: '“How are you getting to the hospital tomorrow?” — “By taxi.” Choose E.' },
      { number: 34, text: '你今年多大了？', pinyin: 'Nǐ jīnnián duō dà le?', options: letters(6), correctIndex: 1, explanation: '“How old are you?” — “I’m 24.” Choose B.' },
      { number: 35, text: '谁会说汉语？', pinyin: 'Shéi huì shuō Hànyǔ?', options: letters(6), correctIndex: 2, explanation: '“Who can speak Chinese?” — “Miss Wang.” Choose C.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('回', 'huí'), word('朋友', 'péngyou'), word('多少', 'duōshao'), word('名字', 'míngzi'), word('谢谢', 'xièxie'), word('冷', 'lěng')],
    questions: [
      { number: 36, text: '今天天气很（　）。', pinyin: 'Jīntiān tiānqì hěn ( ).', options: letters(6), correctIndex: 5, explanation: '“It’s very cold today.” 冷 means cold. Choose F.' },
      { number: 37, text: '你家的电话是（　）呢？', pinyin: 'Nǐ jiā de diànhuà shì ( ) ne?', options: letters(6), correctIndex: 2, explanation: '“What is your home phone number?” 多少 asks for a number. Choose C.' },
      { number: 38, text: '我认识她，她是我妈妈的（　）。', pinyin: 'Wǒ rènshi tā, tā shì wǒ māma de ( ).', options: letters(6), correctIndex: 1, explanation: '“I know her, she’s my mother’s friend.” 朋友 means friend. Choose B.' },
      { number: 39, text: '女：（　）你请我看电影。\n男：不客气。再见，明天见。', pinyin: 'Nǚ: ( ) nǐ qǐng wǒ kàn diànyǐng.\nNán: Bú kèqi. Zàijiàn, míngtiān jiàn.', options: letters(6), correctIndex: 4, explanation: '“Thank you for taking me to the film.” Choose E.' },
      { number: 40, text: '男：你什么时候（　）中国？\n女：9月。', pinyin: 'Nán: Nǐ shénme shíhou ( ) Zhōngguó?\nNǚ: Jiǔ yuè.', options: letters(6), correctIndex: 0, explanation: '“When are you going back to China?” 回 means return. Choose A.' },
    ] },
];

module.exports = { id: 'h11006', addedAt: '2026-11-30T13:04:00+05:45', code: 'H11006', title: 'HSK 1 · H11006', audioUrl: '/hsk1/h11006/listening.mp3', listeningSeconds: 903, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
