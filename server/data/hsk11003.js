// Questions transcribed from the user-supplied H11003.pdf (booklet, listening script on pages 11–12 and answer key on page 13).
// Recording H11003.mp3 supplied by the user, converted to 64 kbps mono MP3 with ffmpeg.
// Pictures are cut out of the booklet for now (see docs/hsk1-papers-batch-2026-11-30.md).
const asset = name => `/hsk1/h11003/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 1, listeningText: '太热了', explanation: '太热了 means it’s too hot, but the girl is wrapped up in a woolly hat and scarf against the cold.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 0, listeningText: '三个杯子', explanation: '三个杯子 means three cups; the picture shows three cups of coffee.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 0, listeningText: '读书', explanation: '读书 means read a book; the father is reading a book with his son.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 1, listeningText: '吃菜', explanation: '吃菜 means eat food, but the woman is drinking water.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 1, listeningText: '在医院', explanation: '在医院 means at the hospital, but the students are sitting in a library.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 2, listeningText: '我会做饭。', explanation: '“I can cook.” C shows a woman in an apron chopping vegetables.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 0, listeningText: '你好，这个电视多少钱？', explanation: '“Hello, how much is this TV?” A shows a television.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 2, listeningText: '他妈妈是医生。', explanation: '“His mother is a doctor.” C shows a woman doctor with a stethoscope.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 1, listeningText: '我今天开车回家。', explanation: '“I’m driving home today.” B shows a woman at the wheel of a car.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 2, listeningText: '这个衣服太小了。', explanation: '“These clothes are too small.” C shows a man holding up a tiny T-shirt.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 4, listeningText: '男：这儿怎么了？\n女：这里很多年没下雨了。', explanation: '“What happened here?” — “It hasn’t rained here for years.” E shows dead trees in a dry desert.' },
      { number: 12, options: letters(6), correctIndex: 5, listeningText: '女：再见。\n男：好，星期日火车站见。', explanation: '“Goodbye.” — “See you at the station on Sunday.” F shows two people waving goodbye.' },
      { number: 13, options: letters(6), correctIndex: 0, listeningText: '男：这些字是你写的？很漂亮！\n女：谢谢你！', explanation: '“Did you write these characters? They’re beautiful!” A shows a woman writing characters.' },
      { number: 14, options: letters(6), correctIndex: 1, listeningText: '女：不能在这儿睡觉，去里面睡。\n女：五分钟，我睡五分钟。', explanation: '“You can’t sleep here.” — “Five minutes.” B shows a woman asleep at her desk.' },
      { number: 15, options: letters(6), correctIndex: 3, listeningText: '男：这一块钱不是你的吗？对不起。\n女：没关系。', explanation: '“Isn’t this one yuan yours?” D shows a hand holding a coin.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('狗', 'gǒu'), word('猫', 'māo'), word('猫和狗', 'māo hé gǒu')], correctIndex: 0, listeningText: '我喜欢狗，不太喜欢猫。\n问：他喜欢什么？', explanation: 'He likes dogs and doesn’t really like cats: A.' },
      { number: 17, options: [word('0', 'líng'), word('6年', 'liù nián'), word('7年', 'qī nián')], correctIndex: 2, listeningText: '小赵在那儿工作了七年，认识很多朋友。\n问：小赵在那儿工作了几年？', explanation: 'Xiao Zhao has worked there for seven years: C.' },
      { number: 18, options: [word('桌子上', 'zhuōzi shang'), word('椅子上', 'yǐzi shang'), word('电脑后面', 'diànnǎo hòumiàn')], correctIndex: 0, listeningText: '你的那本书？在桌子上。\n问：那本书在哪儿？', explanation: 'The book is on the table: A.' },
      { number: 19, options: [word('上午', 'shàngwǔ'), word('明天', 'míngtiān'), word('下个月', 'xià ge yuè')], correctIndex: 1, listeningText: '下午我不在家，你明天来好吗？\n问：他什么时候在家？', explanation: 'He’s out this afternoon and asks you to come tomorrow: B.' },
      { number: 20, options: [word('8岁', 'bā suì'), word('20岁', 'èrshí suì'), word('40岁', 'sìshí suì')], correctIndex: 1, listeningText: '他儿子今年二十岁，是个大学生。\n问：他儿子多大了？', explanation: 'His son is twenty: B.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '听', pinyin: 'tīng', image: asset('r1-21'), options: trueFalse, correctIndex: 1, explanation: '听 means listen, but the woman is reading a newspaper.' },
      { number: 22, text: '米饭', pinyin: 'mǐfàn', image: asset('r1-22'), options: trueFalse, correctIndex: 0, explanation: '米饭 means rice; the picture shows a bowl of rice and chopsticks.' },
      { number: 23, text: '高兴', pinyin: 'gāoxìng', image: asset('r1-23'), options: trueFalse, correctIndex: 0, explanation: '高兴 means happy; the girl is smiling.' },
      { number: 24, text: '九点', pinyin: 'jiǔ diǎn', image: asset('r1-24'), options: trueFalse, correctIndex: 0, explanation: '九点 means nine o’clock; the clock shows nine.' },
      { number: 25, text: '学习', pinyin: 'xuéxí', image: asset('r1-25'), options: trueFalse, correctIndex: 1, explanation: '学习 means study, but the child is asleep with a teddy bear.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '李老师在打电话呢。', pinyin: 'Lǐ lǎoshī zài dǎ diànhuà ne.', options: letters(6), correctIndex: 1, explanation: '“Teacher Li is on the phone.” B shows a woman on the phone at her desk.' },
      { number: 27, text: '家里有很多苹果。', pinyin: 'Jiā li yǒu hěn duō píngguǒ.', options: letters(6), correctIndex: 0, explanation: '“There are lots of apples at home.” A shows a basket full of apples.' },
      { number: 28, text: '我们去前面那个饭馆儿吃饭，怎么样？', pinyin: 'Wǒmen qù qiánmiàn nàge fànguǎnr chī fàn, zěnmeyàng?', options: letters(6), correctIndex: 5, explanation: '“Shall we eat at that restaurant ahead?” F shows two women in the street pointing ahead.' },
      { number: 29, text: '我和女儿都爱看电影。', pinyin: 'Wǒ hé nǚ’ér dōu ài kàn diànyǐng.', options: letters(6), correctIndex: 2, explanation: '“My daughter and I both love films.” C shows a mother and daughter in a cinema.' },
      { number: 30, text: '不客气，王先生，请坐。', pinyin: 'Bú kèqi, Wáng xiānsheng, qǐng zuò.', options: letters(6), correctIndex: 3, explanation: '“You’re welcome, Mr Wang, please sit down.” D shows a woman inviting someone to take a seat.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('没。', 'Méi.'), word('学校里。', 'Xuéxiào li.'), word('会说一些。', 'Huì shuō yìxiē.'), word('这个。', 'Zhège.'), word('我爸爸妈妈。', 'Wǒ bàba māma.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '哪个是你的同学？', pinyin: 'Nǎge shì nǐ de tóngxué?', options: letters(6), correctIndex: 3, explanation: '“Which one is your classmate?” — “This one.” Choose D.' },
      { number: 32, text: '你汉语怎么样？', pinyin: 'Nǐ Hànyǔ zěnmeyàng?', options: letters(6), correctIndex: 2, explanation: '“How is your Chinese?” — “I can speak a little.” Choose C.' },
      { number: 33, text: '你看见张小姐了吗？', pinyin: 'Nǐ kànjiàn Zhāng xiǎojiě le ma?', options: letters(6), correctIndex: 0, explanation: '“Did you see Miss Zhang?” — “No.” Choose A.' },
      { number: 34, text: '对不起，他们是谁？', pinyin: 'Duìbuqǐ, tāmen shì shéi?', options: letters(6), correctIndex: 4, explanation: '“Excuse me, who are they?” — “My mum and dad.” Choose E.' },
      { number: 35, text: '你现在住在哪儿？', pinyin: 'Nǐ xiànzài zhù zài nǎr?', options: letters(6), correctIndex: 1, explanation: '“Where do you live now?” — “At the school.” Choose B.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('冷', 'lěng'), word('多少', 'duōshao'), word('写', 'xiě'), word('名字', 'míngzi'), word('茶', 'chá'), word('东西', 'dōngxi')],
    questions: [
      { number: 36, text: '中国人喜欢喝（　）。', pinyin: 'Zhōngguórén xǐhuan hē ( ).', options: letters(6), correctIndex: 4, explanation: '“Chinese people like drinking tea.” 茶 means tea. Choose E.' },
      { number: 37, text: '喂，中午你买什么（　）了？', pinyin: 'Wéi, zhōngwǔ nǐ mǎi shénme ( ) le?', options: letters(6), correctIndex: 5, explanation: '“Hello, what did you buy at noon?” 东西 means things. Choose F.' },
      { number: 38, text: '他少（　）了一个零。', pinyin: 'Tā shǎo ( ) le yí ge líng.', options: letters(6), correctIndex: 2, explanation: '“He left out a zero when writing.” 写 means write. Choose C.' },
      { number: 39, text: '女：你开出租车（　）年了？\n男：十几年了。', pinyin: 'Nǚ: Nǐ kāi chūzūchē ( ) nián le?\nNán: Shíjǐ nián le.', options: letters(6), correctIndex: 1, explanation: '“How many years have you driven a taxi?” 多少 means how many. Choose B.' },
      { number: 40, text: '男：北京昨天天气怎么样？\n女：很（　）。', pinyin: 'Nán: Běijīng zuótiān tiānqì zěnmeyàng?\nNǚ: Hěn ( ).', options: letters(6), correctIndex: 0, explanation: '“What was the weather like in Beijing yesterday?” — “Very cold.” Choose A.' },
    ] },
];

module.exports = { id: 'h11003', addedAt: '2026-11-30T13:01:00+05:45', code: 'H11003', title: 'HSK 1 · H11003', audioUrl: '/hsk1/h11003/listening.mp3', listeningSeconds: 884, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
