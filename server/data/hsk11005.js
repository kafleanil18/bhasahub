// Questions transcribed from the user-supplied H11005.pdf (booklet, listening script on pages 11–12 and answer key on page 13).
// Recording H11005.mp3 supplied by the user, converted to 64 kbps mono MP3 with ffmpeg.
// Pictures are cut out of the booklet for now (see docs/hsk1-papers-batch-2026-11-30.md).
const asset = name => `/hsk1/h11005/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 0, listeningText: '一块儿苹果', explanation: '一块儿苹果 means a piece of apple; the picture shows half an apple.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 0, listeningText: '写字', explanation: '写字 means write; the woman is writing in a notebook.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 1, listeningText: '开出租车', explanation: '开出租车 means drive a taxi, but the man is riding a motorbike.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 1, listeningText: '做饭', explanation: '做饭 means cook, but the woman is doing the laundry.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 1, listeningText: '没关系', explanation: '没关系 means it doesn’t matter, but the man is giving a thumbs-up.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 0, listeningText: '她喜欢上午喝杯茶。', explanation: '“She likes a cup of tea in the morning.” A shows a woman drinking from a cup.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 0, listeningText: '狗狗，你看电脑里是什么？', explanation: '“Doggy, look what’s on the computer!” A shows a girl with a puppy at a laptop.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 1, listeningText: '我今年十六岁了。', explanation: '“I’m sixteen this year.” B shows a teenage schoolgirl with a bag and books.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 1, listeningText: '这是小猫爱吃的东西。', explanation: '“This is what kittens love to eat.” B shows some fish.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 2, listeningText: '这些书你都读了吗？', explanation: '“Have you read all these books?” C shows a woman carrying a pile of books.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 0, listeningText: '男：能看见儿子在哪儿吗？\n女：在那儿，我看见他了。', explanation: '“Can you see where our son is?” A shows a woman looking through binoculars.' },
      { number: 12, options: letters(6), correctIndex: 1, listeningText: '女：太漂亮了！谢谢你！\n男：不客气。', explanation: '“They’re beautiful! Thank you!” B shows a woman delighted with a bunch of flowers.' },
      { number: 13, options: letters(6), correctIndex: 3, listeningText: '男：现在几点了？\n女：现在六点三十五。', explanation: '“What time is it?” D shows a woman checking her watch.' },
      { number: 14, options: letters(6), correctIndex: 4, listeningText: '女：喂，你好，是小李吗？\n男：小李？对不起，我不是小李。', explanation: '“Hello, is that Xiao Li?” — “Sorry, I’m not.” E shows a man on two phones.' },
      { number: 15, options: letters(6), correctIndex: 5, listeningText: '男：这上面没有我的名字。\n女：有，在这儿呢，下面。', explanation: '“My name isn’t on here.” — “Yes it is, down here.” F shows a man and a woman looking at a document.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('医生', 'yīshēng'), word('学生', 'xuésheng'), word('爸爸', 'bàba')], correctIndex: 2, listeningText: '在飞机上，爸爸听见后面有人叫他。\n问：谁在飞机上？', explanation: 'Dad is on the plane: C.' },
      { number: 17, options: [word('9270', 'jiǔ èr qī líng'), word('2790', 'èr qī jiǔ líng'), word('7290', 'qī èr jiǔ líng')], correctIndex: 1, listeningText: '我的电话是二七九零。\n问：他的电话是多少？', explanation: 'His number is 2790: B.' },
      { number: 18, options: [word('书', 'shū'), word('苹果', 'píngguǒ'), word('杯子', 'bēizi')], correctIndex: 0, listeningText: '我要这几本书，多少钱？\n问：他在买什么？', explanation: 'He is buying books: A.' },
      { number: 19, options: [word('北京', 'Běijīng'), word('饭馆儿', 'fànguǎnr'), word('火车站', 'huǒchēzhàn')], correctIndex: 2, listeningText: '下午我们去火车站，有个朋友来北京住几天。\n问：他们下午去哪儿？', explanation: 'They are going to the railway station this afternoon: C.' },
      { number: 20, options: [word('1点', 'yī diǎn'), word('7点', 'qī diǎn'), word('11点', 'shíyī diǎn')], correctIndex: 2, listeningText: '现在是十一月十一日十一点十一分。\n问：现在几点了？', explanation: 'It is eleven minutes past eleven: C.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '先生', pinyin: 'xiānsheng', image: asset('r1-21'), options: trueFalse, correctIndex: 1, explanation: '先生 means Mr / gentleman, but the picture shows a woman.' },
      { number: 22, text: '坐', pinyin: 'zuò', image: asset('r1-22'), options: trueFalse, correctIndex: 1, explanation: '坐 means sit, but the man is standing and stretching.' },
      { number: 23, text: '喝', pinyin: 'hē', image: asset('r1-23'), options: trueFalse, correctIndex: 0, explanation: '喝 means drink; the woman is drinking a glass of water.' },
      { number: 24, text: '衣服', pinyin: 'yīfu', image: asset('r1-24'), options: trueFalse, correctIndex: 0, explanation: '衣服 means clothes; the picture shows a shirt.' },
      { number: 25, text: '请', pinyin: 'qǐng', image: asset('r1-25'), options: trueFalse, correctIndex: 0, explanation: '请 means please / invite; the woman is gesturing someone in.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '我想睡觉了，再见。', pinyin: 'Wǒ xiǎng shuìjiào le, zàijiàn.', options: letters(6), correctIndex: 1, explanation: '“I want to go to bed, goodbye.” B shows a woman yawning.' },
      { number: 27, text: '这是我买的桌子和椅子。', pinyin: 'Zhè shì wǒ mǎi de zhuōzi hé yǐzi.', options: letters(6), correctIndex: 0, explanation: '“This is the table and chairs I bought.” A shows a table with two chairs.' },
      { number: 28, text: '他今天很不高兴。', pinyin: 'Tā jīntiān hěn bù gāoxìng.', options: letters(6), correctIndex: 5, explanation: '“He is very unhappy today.” F shows a glum young man.' },
      { number: 29, text: '现在十点多了。', pinyin: 'Xiànzài shí diǎn duō le.', options: letters(6), correctIndex: 2, explanation: '“It’s after ten o’clock.” C shows a clock at just after ten.' },
      { number: 30, text: '王小姐，是你的电话。', pinyin: 'Wáng xiǎojiě, shì nǐ de diànhuà.', options: letters(6), correctIndex: 3, explanation: '“Miss Wang, there’s a call for you.” D shows someone holding out a phone receiver.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('一个星期。', 'Yí ge xīngqī.'), word('明天中午。', 'Míngtiān zhōngwǔ.'), word('没有。', 'Méiyǒu.'), word('我女儿。', 'Wǒ nǚ’ér.'), word('84个。', 'Bāshísì ge.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '谁会说汉语？', pinyin: 'Shéi huì shuō Hànyǔ?', options: letters(6), correctIndex: 3, explanation: '“Who can speak Chinese?” — “My daughter.” Choose D.' },
      { number: 32, text: '你们学校有多少老师？', pinyin: 'Nǐmen xuéxiào yǒu duōshao lǎoshī?', options: letters(6), correctIndex: 4, explanation: '“How many teachers does your school have?” — “84.” Choose E.' },
      { number: 33, text: '昨天下雨了吗？', pinyin: 'Zuótiān xià yǔ le ma?', options: letters(6), correctIndex: 2, explanation: '“Did it rain yesterday?” — “No.” Choose C.' },
      { number: 34, text: '他们什么时候回来？', pinyin: 'Tāmen shénme shíhou huílai?', options: letters(6), correctIndex: 1, explanation: '“When are they coming back?” — “Tomorrow at noon.” Choose B.' },
      { number: 35, text: '你去北京学习几天？', pinyin: 'Nǐ qù Běijīng xuéxí jǐ tiān?', options: letters(6), correctIndex: 0, explanation: '“How many days are you studying in Beijing?” — “A week.” Choose A.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('怎么样', 'zěnmeyàng'), word('认识', 'rènshi'), word('菜', 'cài'), word('名字', 'míngzi'), word('热', 'rè'), word('工作', 'gōngzuò')],
    questions: [
      { number: 36, text: '我妈妈喜欢吃中国（　）。', pinyin: 'Wǒ māma xǐhuan chī Zhōngguó ( ).', options: letters(6), correctIndex: 2, explanation: '“My mother likes Chinese food.” 菜 means dishes. Choose C.' },
      { number: 37, text: '我朋友在前面那个商店（　）。', pinyin: 'Wǒ péngyou zài qiánmiàn nàge shāngdiàn ( ).', options: letters(6), correctIndex: 5, explanation: '“My friend works in that shop ahead.” 工作 means work. Choose F.' },
      { number: 38, text: '天气很冷，喝点儿（　）水吧。', pinyin: 'Tiānqì hěn lěng, hē diǎnr ( ) shuǐ ba.', options: letters(6), correctIndex: 4, explanation: '“It’s cold, have some hot water.” 热 means hot. Choose E.' },
      { number: 39, text: '女：你们是怎么（　）的？\n男：她是我大学同学。', pinyin: 'Nǚ: Nǐmen shì zěnme ( ) de?\nNán: Tā shì wǒ dàxué tóngxué.', options: letters(6), correctIndex: 1, explanation: '“How did you get to know each other?” 认识 means know. Choose B.' },
      { number: 40, text: '男：昨天的电影（　）？\n女：我没去看电影，我在家看电视了。', pinyin: 'Nán: Zuótiān de diànyǐng ( )?\nNǚ: Wǒ méi qù kàn diànyǐng, wǒ zài jiā kàn diànshì le.', options: letters(6), correctIndex: 0, explanation: '“How was yesterday’s film?” 怎么样 means how. Choose A.' },
    ] },
];

module.exports = { id: 'h11005', addedAt: '2026-11-30T13:03:00+05:45', code: 'H11005', title: 'HSK 1 · H11005', audioUrl: '/hsk1/h11005/listening.mp3', listeningSeconds: 923, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
