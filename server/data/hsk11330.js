// Questions transcribed from the user-supplied H11330.pdf; answers from H11330答案.pdf;
// listening text from H11330听力材料.pdf; recording H11330.wma supplied by the user, converted to 64 kbps mono MP3 with ffmpeg.
// Pictures are cut out of the booklet for now (see docs/hsk1-papers-batch-2026-11-30.md).
const asset = name => `/hsk1/h11330/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 1, listeningText: '四岁', explanation: '四岁 means four years old, but the picture shows a grown man.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 0, listeningText: '写字', explanation: '写字 means write; a hand is writing on paper.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 0, listeningText: '很冷', explanation: '很冷 means very cold; the girl is wrapped up in a woolly hat and gloves.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 1, listeningText: '吃米饭', explanation: '吃米饭 means eat rice, but the picture shows bananas.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 0, listeningText: '没有钱', explanation: '没有钱 means have no money; the hands are holding open an empty wallet.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 0, listeningText: '谢谢你请我喝茶。', explanation: '“Thank you for the tea.” A shows a girl drinking from a cup.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 0, listeningText: '那是王小姐的狗。', explanation: '“That is Miss Wang’s dog.” A shows a puppy.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 1, listeningText: '他在学习开车。', explanation: '“He is learning to drive.” B shows a man at the wheel of a car.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 2, listeningText: '这些东西都是你买的？', explanation: '“Did you buy all these things?” C shows a woman carrying lots of shopping bags.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 2, listeningText: '喂，我十五分钟后回去。', explanation: '“Hello, I’ll be back in fifteen minutes.” C shows a woman on the phone.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 5, listeningText: '男：你喜欢哪个电脑？\n女：这些我都喜欢。', explanation: '“Which computer do you like?” F shows a woman trying out laptops.' },
      { number: 12, options: letters(6), correctIndex: 1, listeningText: '女：你那儿有多少个椅子？\n男：五个。', explanation: '“How many chairs have you got?” — “Five.” B shows five chairs.' },
      { number: 13, options: letters(6), correctIndex: 0, listeningText: '男：来，王医生，这块儿是你的。\n女：好，谢谢。', explanation: '“Here, Dr Wang, this piece is yours.” A shows a slice of cake being served.' },
      { number: 14, options: letters(6), correctIndex: 3, listeningText: '女：你一个人去中国？\n男：不，和我爸妈，我们三个人。', explanation: '“Are you going to China alone?” D shows a man with a suitcase.' },
      { number: 15, options: letters(6), correctIndex: 4, listeningText: '男：在哪儿？\n女：在上面，看见了吗？', explanation: '“Where is it?” — “Up there, see?” E shows a woman pointing upwards.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('星期二', 'xīngqī’èr'), word('星期四', 'xīngqīsì'), word('星期六', 'xīngqīliù')], correctIndex: 0, listeningText: '明天是九月八号，星期二。\n问：明天星期几？', explanation: 'Tomorrow is Tuesday: A.' },
      { number: 17, options: [word('读书', 'dú shū'), word('打电话', 'dǎ diànhuà'), word('看电视', 'kàn diànshì')], correctIndex: 2, listeningText: '儿子在看电视呢，我去叫他。\n问：儿子在做什么？', explanation: 'The son is watching TV: C.' },
      { number: 18, options: [word('他同学', 'tā tóngxué'), word('他朋友', 'tā péngyou'), word('他的学生', 'tā de xuésheng')], correctIndex: 1, listeningText: '这是我朋友，他是小学老师。\n问：谁是老师？', explanation: 'His friend is a teacher: B.' },
      { number: 19, options: [word('昨天', 'zuótiān'), word('中午', 'zhōngwǔ'), word('下午', 'xiàwǔ')], correctIndex: 2, listeningText: '上午我不在家，你下午来好吗？\n问：他什么时候在家？', explanation: 'He will be home in the afternoon: C.' },
      { number: 20, options: [word('很小', 'hěn xiǎo'), word('很漂亮', 'hěn piàoliang'), word('太大了', 'tài dà le')], correctIndex: 1, listeningText: '这个杯子很漂亮，我喜欢。\n问：那个杯子怎么样？', explanation: 'The cup is very pretty: B.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '她', pinyin: 'tā', image: asset('r1-21'), options: trueFalse, correctIndex: 1, explanation: '她 means she, but the picture shows a man.' },
      { number: 22, text: '听', pinyin: 'tīng', image: asset('r1-22'), options: trueFalse, correctIndex: 0, explanation: '听 means listen; the woman is listening to headphones.' },
      { number: 23, text: '衣服', pinyin: 'yīfu', image: asset('r1-23'), options: trueFalse, correctIndex: 1, explanation: '衣服 means clothes, but the picture shows shoes.' },
      { number: 24, text: '对不起', pinyin: 'duìbuqǐ', image: asset('r1-24'), options: trueFalse, correctIndex: 1, explanation: '对不起 means sorry, but the father and daughter are waving.' },
      { number: 25, text: '坐', pinyin: 'zuò', image: asset('r1-25'), options: trueFalse, correctIndex: 0, explanation: '坐 means sit; the man is sitting in a chair.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '你今天做什么菜？', pinyin: 'Nǐ jīntiān zuò shénme cài?', options: letters(6), correctIndex: 1, explanation: '“What are you cooking today?” B shows a couple preparing vegetables.' },
      { number: 27, text: '对不起，我想去睡觉了。', pinyin: 'Duìbuqǐ, wǒ xiǎng qù shuìjiào le.', options: letters(6), correctIndex: 3, explanation: '“Sorry, I want to go to bed.” D shows a woman yawning.' },
      { number: 28, text: '妈妈，你能看见我吗？', pinyin: 'Māma, nǐ néng kànjiàn wǒ ma?', options: letters(6), correctIndex: 0, explanation: '“Mum, can you see me?” A shows a boy peeking out from behind a tree.' },
      { number: 29, text: '现在是13:17。', pinyin: 'Xiànzài shì shísān diǎn shíqī fēn.', options: letters(6), correctIndex: 5, explanation: '“It’s 13:17 now.” F shows a man checking his watch.' },
      { number: 30, text: '不客气，你好点儿了吗？', pinyin: 'Bú kèqi, nǐ hǎo diǎnr le ma?', options: letters(6), correctIndex: 2, explanation: '“You’re welcome, are you feeling better?” C shows a visitor bringing flowers to a patient.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('坐出租车。', 'Zuò chūzūchē.'), word('下雨了。', 'Xià yǔ le.'), word('桌子下面。', 'Zhuōzi xiàmiàn.'), word('没有。', 'Méiyǒu.'), word('苹果。', 'Píngguǒ.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '你爱吃什么水果？', pinyin: 'Nǐ ài chī shénme shuǐguǒ?', options: letters(6), correctIndex: 4, explanation: '“What fruit do you like?” — “Apples.” Choose E.' },
      { number: 32, text: '你们怎么去医院？', pinyin: 'Nǐmen zěnme qù yīyuàn?', options: letters(6), correctIndex: 0, explanation: '“How are you getting to the hospital?” — “By taxi.” Choose A.' },
      { number: 33, text: '北京今天天气怎么样？', pinyin: 'Běijīng jīntiān tiānqì zěnmeyàng?', options: letters(6), correctIndex: 1, explanation: '“What’s the weather like in Beijing today?” — “It’s raining.” Choose B.' },
      { number: 34, text: '小猫在哪儿？', pinyin: 'Xiǎo māo zài nǎr?', options: letters(6), correctIndex: 2, explanation: '“Where is the kitten?” — “Under the table.” Choose C.' },
      { number: 35, text: '他女儿工作了吗？', pinyin: 'Tā nǚ’ér gōngzuò le ma?', options: letters(6), correctIndex: 3, explanation: '“Has his daughter started working?” — “No.” Choose D.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('没关系', 'méi guānxi'), word('说', 'shuō'), word('在', 'zài'), word('名字', 'míngzi'), word('不', 'bù'), word('学校', 'xuéxiào')],
    questions: [
      { number: 36, text: '她今天怎么（　）高兴？', pinyin: 'Tā jīntiān zěnme ( ) gāoxìng?', options: letters(6), correctIndex: 4, explanation: '“Why is she unhappy today?” 不 means not. Choose E.' },
      { number: 37, text: '妈妈，我去（　）了，再见。', pinyin: 'Māma, wǒ qù ( ) le, zàijiàn.', options: letters(6), correctIndex: 5, explanation: '“Mum, I’m off to school, bye.” 学校 means school. Choose F.' },
      { number: 38, text: '我（　）这里住了8年了。', pinyin: 'Wǒ ( ) zhèli zhùle bā nián le.', options: letters(6), correctIndex: 2, explanation: '“I have lived here for 8 years.” 在 means at / in. Choose C.' },
      { number: 39, text: '女：这家饭店人太多了。\n男：（　），我们去前面那家，那儿人少。', pinyin: 'Nǚ: Zhè jiā fàndiàn rén tài duō le.\nNán: ( ), wǒmen qù qiánmiàn nà jiā, nàr rén shǎo.', options: letters(6), correctIndex: 0, explanation: '“Never mind, let’s go to the one ahead.” Choose A.' },
      { number: 40, text: '男：李先生会（　）汉语吗？\n女：会一点儿。', pinyin: 'Nán: Lǐ xiānsheng huì ( ) Hànyǔ ma?\nNǚ: Huì yìdiǎnr.', options: letters(6), correctIndex: 1, explanation: '“Can Mr Li speak Chinese?” 说 means speak. Choose B.' },
    ] },
];

module.exports = { id: 'h11330', addedAt: '2026-11-30T13:12:00+05:45', code: 'H11330', title: 'HSK 1 · H11330', audioUrl: '/hsk1/h11330/listening.mp3', listeningSeconds: 900, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
