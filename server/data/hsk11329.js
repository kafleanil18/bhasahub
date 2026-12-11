// Questions transcribed from the user-supplied H11329.pdf; answers from H11329答案.pdf;
// listening text from H11329听力材料.pdf; recording H11329.wma supplied by the user, converted to 64 kbps mono MP3 with ffmpeg.
// Pictures are cut out of the booklet for now (see docs/hsk1-papers-batch-2026-11-30.md).
const asset = name => `/hsk1/h11329/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 0, listeningText: '看不见', explanation: '看不见 means can’t see; the woman is covering her eyes.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 1, listeningText: '一个电脑', explanation: '一个电脑 means a computer, but the picture shows a pocket watch.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 1, listeningText: '读书', explanation: '读书 means read, but the girl is dancing to music on her headphones.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 1, listeningText: '桌子和椅子', explanation: '桌子和椅子 means a table and chairs, but there is only a chair.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 0, listeningText: '在上面', explanation: '在上面 means up there; the woman is pointing upwards.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 2, listeningText: '不客气，喜欢吗？', explanation: '“You’re welcome, do you like it?” C shows a woman opening a present.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 1, listeningText: '你能听见我说话吗？', explanation: '“Can you hear me?” B shows a girl calling out with her hands round her mouth.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 2, listeningText: '你前面有几个人？', explanation: '“How many people are in front of you?” C shows people standing in a queue.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 0, listeningText: '他在睡觉呢。', explanation: '“He is sleeping.” A shows a boy asleep in bed.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 1, listeningText: '今天中午我们吃米饭。', explanation: '“We’re having rice for lunch today.” B shows a bowl of rice.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 1, listeningText: '男：你看见我的狗了吗？\n女：在那儿呢。', explanation: '“Have you seen my dog?” B shows a dog.' },
      { number: 12, options: letters(6), correctIndex: 4, listeningText: '女：菜什么时候能做好？\n男：五分钟后。', explanation: '“When will the food be ready?” E shows a man cooking.' },
      { number: 13, options: letters(6), correctIndex: 5, listeningText: '男：这里太漂亮了。\n女：那我们多住几天？', explanation: '“It’s so beautiful here.” F shows a couple taking photos on holiday.' },
      { number: 14, options: letters(6), correctIndex: 0, listeningText: '女：请在下面写上你的名字。\n男：好的，是这里吗？', explanation: '“Please write your name at the bottom.” A shows a hand signing a document.' },
      { number: 15, options: letters(6), correctIndex: 3, listeningText: '男：你在学习开车？\n女：是的，学了三个星期了。', explanation: '“Are you learning to drive?” D shows a woman at the wheel of a car.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('9:00', 'jiǔ diǎn'), word('11:00', 'shíyī diǎn'), word('19:00', 'shíjiǔ diǎn')], correctIndex: 0, listeningText: '小月，明天上午九点见，再见。\n问：他们明天几点见？', explanation: 'They are meeting at nine tomorrow morning: A.' },
      { number: 17, options: [word('茶', 'chá'), word('水果', 'shuǐguǒ'), word('热水', 'rè shuǐ')], correctIndex: 2, listeningText: '对不起，我不爱喝茶，有热水吗？\n问：他想喝什么？', explanation: 'He doesn’t like tea and asks for hot water: C.' },
      { number: 18, options: [word('不高兴', 'bù gāoxìng'), word('好多了', 'hǎo duō le'), word('很少说话', 'hěn shǎo shuōhuà')], correctIndex: 1, listeningText: '谢谢你，我现在好多了。\n问：他现在怎么样？', explanation: 'He feels much better now: B.' },
      { number: 19, options: [word('饭馆儿', 'fànguǎnr'), word('火车站', 'huǒchēzhàn'), word('电影院', 'diànyǐngyuàn')], correctIndex: 2, listeningText: '女儿没在家，她和同学去看电影了。\n问：女儿去哪儿了？', explanation: 'The daughter has gone to see a film: C.' },
      { number: 20, options: [word('王老师', 'Wáng lǎoshī'), word('王小姐', 'Wáng xiǎojiě'), word('他的学生', 'tā de xuésheng')], correctIndex: 0, listeningText: '王老师来了，他坐在后面。\n问：谁坐在后面？', explanation: 'Teacher Wang is sitting at the back: A.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '四', pinyin: 'sì', image: asset('r1-21'), options: trueFalse, correctIndex: 1, explanation: '四 means four, but there are only three bananas.' },
      { number: 22, text: '猫', pinyin: 'māo', image: asset('r1-22'), options: trueFalse, correctIndex: 0, explanation: '猫 means cat; the picture shows a kitten.' },
      { number: 23, text: '多', pinyin: 'duō', image: asset('r1-23'), options: trueFalse, correctIndex: 0, explanation: '多 means many; the boy is behind a big pile of presents.' },
      { number: 24, text: '喝', pinyin: 'hē', image: asset('r1-24'), options: trueFalse, correctIndex: 0, explanation: '喝 means drink; the woman is drinking from a bottle.' },
      { number: 25, text: '出租车', pinyin: 'chūzūchē', image: asset('r1-25'), options: trueFalse, correctIndex: 1, explanation: '出租车 means taxi, but the man is riding a bicycle.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '妈妈，这个字我会写了。', pinyin: 'Māma, zhège zì wǒ huì xiě le.', options: letters(6), correctIndex: 3, explanation: '“Mum, I can write this character now.” D shows a boy writing with his mother.' },
      { number: 27, text: '喂，你好，是李先生吗？', pinyin: 'Wéi, nǐ hǎo, shì Lǐ xiānsheng ma?', options: letters(6), correctIndex: 1, explanation: '“Hello, is that Mr Li?” B shows a woman on the phone.' },
      { number: 28, text: '这个衣服怎么样？', pinyin: 'Zhège yīfu zěnmeyàng?', options: letters(6), correctIndex: 5, explanation: '“What do you think of this jacket?” F shows a man trying on a jacket.' },
      { number: 29, text: '没关系，我这里有钱。', pinyin: 'Méi guānxi, wǒ zhèli yǒu qián.', options: letters(6), correctIndex: 0, explanation: '“It’s fine, I have money here.” A shows someone taking money from a purse.' },
      { number: 30, text: '下雨了，天气有点儿冷。', pinyin: 'Xià yǔ le, tiānqì yǒudiǎnr lěng.', options: letters(6), correctIndex: 2, explanation: '“It’s raining and a bit cold.” C shows a woman shivering under an umbrella.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('27块。', 'Èrshíqī kuài.'), word('很好。', 'Hěn hǎo.'), word('我同学。', 'Wǒ tóngxué.'), word('在这儿。', 'Zài zhèr.'), word('8月1日。', 'Bā yuè yī rì.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '打电话的那个人是谁？', pinyin: 'Dǎ diànhuà de nàge rén shì shéi?', options: letters(6), correctIndex: 2, explanation: '“Who is the person on the phone?” — “My classmate.” Choose C.' },
      { number: 32, text: '你什么时候去北京？', pinyin: 'Nǐ shénme shíhou qù Běijīng?', options: letters(6), correctIndex: 4, explanation: '“When are you going to Beijing?” — “On 1 August.” Choose E.' },
      { number: 33, text: '她的汉语怎么样？', pinyin: 'Tā de Hànyǔ zěnmeyàng?', options: letters(6), correctIndex: 1, explanation: '“How is her Chinese?” — “Very good.” Choose B.' },
      { number: 34, text: '我的杯子怎么不见了？', pinyin: 'Wǒ de bēizi zěnme bú jiàn le?', options: letters(6), correctIndex: 3, explanation: '“Why has my cup disappeared?” — “It’s here.” Choose D.' },
      { number: 35, text: '这些苹果多少钱？', pinyin: 'Zhèxiē píngguǒ duōshao qián?', options: letters(6), correctIndex: 0, explanation: '“How much are these apples?” — “27 yuan.” Choose A.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('上', 'shang'), word('爱', 'ài'), word('大', 'dà'), word('名字', 'míngzi'), word('朋友', 'péngyou'), word('工作', 'gōngzuò')],
    questions: [
      { number: 36, text: '我爸爸在医院（　），他是医生。', pinyin: 'Wǒ bàba zài yīyuàn ( ), tā shì yīshēng.', options: letters(6), correctIndex: 5, explanation: '“My dad works at a hospital; he’s a doctor.” 工作 means work. Choose F.' },
      { number: 37, text: '我在中国住了3年，认识了很多（　）。', pinyin: 'Wǒ zài Zhōngguó zhùle sān nián, rènshile hěn duō ( ).', options: letters(6), correctIndex: 4, explanation: '“I lived in China for 3 years and made many friends.” 朋友 means friend. Choose E.' },
      { number: 38, text: '椅子（　）的东西都是你的？', pinyin: 'Yǐzi ( ) de dōngxi dōu shì nǐ de?', options: letters(6), correctIndex: 0, explanation: '“Are all the things on the chair yours?” 上 means on. Choose A.' },
      { number: 39, text: '女：你儿子多（　）了？\n男：一岁零6个月。', pinyin: 'Nǚ: Nǐ érzi duō ( ) le?\nNán: Yí suì líng liù ge yuè.', options: letters(6), correctIndex: 2, explanation: '“How old is your son?” 多大 asks age. Choose C.' },
      { number: 40, text: '男：怎么买了这么多水果？\n女：我女儿昨天回来了，她（　）吃水果。', pinyin: 'Nán: Zěnme mǎile zhème duō shuǐguǒ?\nNǚ: Wǒ nǚ’ér zuótiān huílai le, tā ( ) chī shuǐguǒ.', options: letters(6), correctIndex: 1, explanation: '“My daughter came back yesterday; she loves fruit.” 爱 means love. Choose B.' },
    ] },
];

module.exports = { id: 'h11329', addedAt: '2026-11-30T13:11:00+05:45', code: 'H11329', title: 'HSK 1 · H11329', audioUrl: '/hsk1/h11329/listening.mp3', listeningSeconds: 904, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
