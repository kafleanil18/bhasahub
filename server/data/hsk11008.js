// Questions transcribed from the user-supplied H11008试题.pdf; answers from H11008答案.pdf;
// listening text from H11008听力文本.pdf; recording HSK1 - H11008.mp3 supplied by the user, copied byte for byte.
// Pictures are cut out of the booklet for now (see docs/hsk1-papers-batch-2026-11-30.md).
const asset = name => `/hsk1/h11008/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 1, listeningText: '不客气', explanation: '不客气 means you’re welcome, but the girl is covering her eyes.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 0, listeningText: '大叫', explanation: '大叫 means shout; the man is shouting through a megaphone.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 1, listeningText: '吃菜', explanation: '吃菜 means eat dishes, but the woman is eating an apple.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 0, listeningText: '在上面', explanation: '在上面 means up there; the woman is pointing upwards.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 0, listeningText: '不喜欢', explanation: '不喜欢 means don’t like; the woman is turning away from the food.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 0, listeningText: '她们在睡觉。', explanation: '“They are sleeping.” A shows two girls asleep.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 2, listeningText: '听见他说话了吗？', explanation: '“Did you hear him talking?” C shows someone listening to a pregnant woman’s belly.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 2, listeningText: '那儿有五个人。', explanation: '“There are five people over there.” C shows five people.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 0, listeningText: '太少了，多来一些。', explanation: '“That’s too little, give me some more.” A shows a glass being filled.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 1, listeningText: '没关系，医生说没关系。', explanation: '“It’s fine, the doctor says it’s nothing serious.” B shows a woman smiling on the phone.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 5, listeningText: '男：在这儿，你看。\n女：看见了，我电脑里怎么没有呢。', explanation: '“Here, look.” — “I see it; why isn’t it on my computer?” F shows two colleagues at their laptops.' },
      { number: 12, options: letters(6), correctIndex: 4, listeningText: '女：你说什么？下雨了？\n男：不，我说，我喜欢你。', explanation: '“What did you say? Is it raining?” E shows a woman cupping her ear.' },
      { number: 13, options: letters(6), correctIndex: 3, listeningText: '男：你有几个？\n女：三个，不，是四个。', explanation: '“How many have you got?” — “Three, no, four.” D shows four pieces of fruit.' },
      { number: 14, options: letters(6), correctIndex: 1, listeningText: '女：你想喝什么？茶怎么样？\n男：天气太热，我喝冷水好了。', explanation: '“It’s too hot, I’ll have cold water.” B shows a man drinking a glass of water.' },
      { number: 15, options: letters(6), correctIndex: 0, listeningText: '男：几点回家？\n女：四十分钟后好吗？', explanation: '“When are you coming home?” — “In forty minutes?” A shows a woman on the phone checking her watch.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('很高', 'hěn gāo'), word('很漂亮', 'hěn piàoliang'), word('喜欢看书', 'xǐhuan kàn shū')], correctIndex: 1, listeningText: '我的汉语老师今年二十六岁，很漂亮。\n问：他的老师怎么样？', explanation: 'His Chinese teacher is very pretty: B.' },
      { number: 17, options: [word('买东西', 'mǎi dōngxi'), word('看电视', 'kàn diànshì'), word('打电话', 'dǎ diànhuà')], correctIndex: 2, listeningText: '喂，你好，是李小姐吗？\n问：他在做什么？', explanation: '“Hello, is that Miss Li?” He is making a phone call: C.' },
      { number: 18, options: [word('今天', 'jīntiān'), word('明天', 'míngtiān'), word('上星期', 'shàng xīngqī')], correctIndex: 1, listeningText: '张先生明天上午坐飞机去北京。\n问：张先生哪天去北京？', explanation: 'Mr Zhang flies to Beijing tomorrow morning: B.' },
      { number: 19, options: [word('5块', 'wǔ kuài'), word('6块', 'liù kuài'), word('10块', 'shí kuài')], correctIndex: 0, listeningText: '大杯子七块钱，小杯子五块钱。\n问：小杯子多少钱一个？', explanation: 'A small cup costs 5 yuan: A.' },
      { number: 20, options: [word('中国', 'Zhōngguó'), word('老师家', 'lǎoshī jiā'), word('饭馆儿', 'fànguǎnr')], correctIndex: 2, listeningText: '那个饭馆儿是在前面吗？\n问：他想去哪儿？', explanation: 'He wants to go to the restaurant: C.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '请', pinyin: 'qǐng', image: asset('r1-21'), options: trueFalse, correctIndex: 0, explanation: '请 means please / invite; the woman is gesturing someone in.' },
      { number: 22, text: '儿子', pinyin: 'érzi', image: asset('r1-22'), options: trueFalse, correctIndex: 1, explanation: '儿子 means son, but the child is a girl.' },
      { number: 23, text: '出租车', pinyin: 'chūzūchē', image: asset('r1-23'), options: trueFalse, correctIndex: 1, explanation: '出租车 means taxi, but the picture shows a bicycle.' },
      { number: 24, text: '说话', pinyin: 'shuōhuà', image: asset('r1-24'), options: trueFalse, correctIndex: 0, explanation: '说话 means speak; the man is whispering to the woman.' },
      { number: 25, text: '再见', pinyin: 'zàijiàn', image: asset('r1-25'), options: trueFalse, correctIndex: 1, explanation: '再见 means goodbye, but the man is making an OK sign.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '我们今天吃米饭怎么样？', pinyin: 'Wǒmen jīntiān chī mǐfàn zěnmeyàng?', options: letters(6), correctIndex: 2, explanation: '“Shall we have rice today?” C shows a hand washing rice in a bowl.' },
      { number: 27, text: '你看，年、月、日不能写在这儿。', pinyin: 'Nǐ kàn, nián, yuè, rì bù néng xiě zài zhèr.', options: letters(6), correctIndex: 3, explanation: '“Look, the year, month and day can’t be written here.” D shows a man pointing at a colleague’s laptop.' },
      { number: 28, text: '她听见有学生在后面叫她。', pinyin: 'Tā tīngjiàn yǒu xuésheng zài hòumiàn jiào tā.', options: letters(6), correctIndex: 1, explanation: '“She heard a student calling her from behind.” B shows a woman looking back over her shoulder.' },
      { number: 29, text: '小狗，那里面有什么？', pinyin: 'Xiǎogǒu, nà lǐmiàn yǒu shénme?', options: letters(6), correctIndex: 5, explanation: '“Puppy, what’s in there?” F shows a puppy with its head in a box.' },
      { number: 30, text: '他想学习开飞机。', pinyin: 'Tā xiǎng xuéxí kāi fēijī.', options: letters(6), correctIndex: 0, explanation: '“He wants to learn to fly a plane.” A shows a child in a pilot’s helmet with a model plane.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('我的同学。', 'Wǒ de tóngxué.'), word('桌子下面。', 'Zhuōzi xiàmiàn.'), word('8点。', 'Bā diǎn.'), word('很漂亮。', 'Hěn piàoliang.'), word('很多。', 'Hěn duō.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '你会写多少个汉字？', pinyin: 'Nǐ huì xiě duōshao ge Hànzì?', options: letters(6), correctIndex: 4, explanation: '“How many characters can you write?” — “Lots.” Choose E.' },
      { number: 32, text: '妈，我的猫去哪儿了？', pinyin: 'Mā, wǒ de māo qù nǎr le?', options: letters(6), correctIndex: 1, explanation: '“Mum, where has my cat gone?” — “Under the table.” Choose B.' },
      { number: 33, text: '你什么时候回来？', pinyin: 'Nǐ shénme shíhou huílai?', options: letters(6), correctIndex: 2, explanation: '“When will you be back?” — “At eight.” Choose C.' },
      { number: 34, text: '这个衣服怎么样？', pinyin: 'Zhège yīfu zěnmeyàng?', options: letters(6), correctIndex: 3, explanation: '“How are these clothes?” — “Very pretty.” Choose D.' },
      { number: 35, text: '买椅子的那个人是谁？', pinyin: 'Mǎi yǐzi de nàge rén shì shéi?', options: letters(6), correctIndex: 0, explanation: '“Who is the person buying the chair?” — “My classmate.” Choose A.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('怎么', 'zěnme'), word('爱', 'ài'), word('读', 'dú'), word('名字', 'míngzi'), word('工作', 'gōngzuò'), word('朋友', 'péngyou')],
    questions: [
      { number: 36, text: '他的女儿现在在火车站（　）。', pinyin: 'Tā de nǚ’ér xiànzài zài huǒchēzhàn ( ).', options: letters(6), correctIndex: 4, explanation: '“His daughter now works at the railway station.” 工作 means work. Choose E.' },
      { number: 37, text: '这几本书你都（　）了？', pinyin: 'Zhè jǐ běn shū nǐ dōu ( ) le?', options: letters(6), correctIndex: 2, explanation: '“Have you read all these books?” 读 means read. Choose C.' },
      { number: 38, text: '爸爸（　）吃苹果。', pinyin: 'Bàba ( ) chī píngguǒ.', options: letters(6), correctIndex: 1, explanation: '“Dad loves eating apples.” 爱 means love. Choose B.' },
      { number: 39, text: '女：你和你（　）中午住哪里？\n男：我们住209。', pinyin: 'Nǚ: Nǐ hé nǐ ( ) zhōngwǔ zhù nǎlǐ?\nNán: Wǒmen zhù èr líng jiǔ.', options: letters(6), correctIndex: 5, explanation: '“Where are you and your friend staying?” 朋友 means friend. Choose F.' },
      { number: 40, text: '男：你昨天（　）没去看电影？\n女：对不起，昨天我去看医生了。', pinyin: 'Nán: Nǐ zuótiān ( ) méi qù kàn diànyǐng?\nNǚ: Duìbuqǐ, zuótiān wǒ qù kàn yīshēng le.', options: letters(6), correctIndex: 0, explanation: '“Why didn’t you go to the film yesterday?” 怎么 means why / how come. Choose A.' },
    ] },
];

module.exports = { id: 'h11008', addedAt: '2026-11-30T13:06:00+05:45', code: 'H11008', title: 'HSK 1 · H11008', audioUrl: '/hsk1/h11008/listening.mp3', listeningSeconds: 907, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
