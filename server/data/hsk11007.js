// Questions transcribed from the user-supplied H11007试题.pdf; answers from H11007答案.pdf;
// listening text from H11007听力文本.pdf; recording HSK1 - H11007.mp3 supplied by the user, copied byte for byte.
// Pictures are cut out of the booklet for now (see docs/hsk1-papers-batch-2026-11-30.md).
const asset = name => `/hsk1/h11007/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 0, listeningText: '买东西', explanation: '买东西 means go shopping; the woman is carrying shopping bags.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 1, listeningText: '很多椅子', explanation: '很多椅子 means lots of chairs, but there is only one office chair.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 1, listeningText: '在开车', explanation: '在开车 means driving, but the two men are playing basketball.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 0, listeningText: '没有字', explanation: '没有字 means there are no words; the girl holds up a blank notebook.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 1, listeningText: '我的衣服', explanation: '我的衣服 means my clothes, but the picture shows a pair of shoes.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 0, listeningText: '你的杯子很漂亮。', explanation: '“Your cup is very pretty.” A shows hands holding a cup and saucer.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 2, listeningText: '他在打电话。', explanation: '“He is on the phone.” C shows a man talking on a mobile phone.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 1, listeningText: '你看，这里多写了个零。', explanation: '“Look, an extra zero has been written here.” B shows two people checking a sheet of paper.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 0, listeningText: '她现在在出租车上。', explanation: '“She is in a taxi now.” A shows a woman looking out of a yellow taxi.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 1, listeningText: '你想看哪本书？', explanation: '“Which book do you want to read?” B shows a woman choosing a book from a shelf.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 1, listeningText: '男：小姐，你买什么？\n女：我买苹果。', explanation: '“Miss, what are you buying?” — “Apples.” B shows a woman picking apples at a stall.' },
      { number: 12, options: letters(6), correctIndex: 5, listeningText: '女：十一点了，睡觉。\n男：不，明天星期六。', explanation: '“It’s eleven, time for bed.” — “No, it’s Saturday tomorrow.” F shows a man relaxing on the sofa with a laptop.' },
      { number: 13, options: letters(6), correctIndex: 4, listeningText: '女：火车站在那儿，看见了吗？\n女：看见了。', explanation: '“The station is over there, see it?” E shows two women with a map, one pointing.' },
      { number: 14, options: letters(6), correctIndex: 0, listeningText: '男：下雨了！你怎么回来？\n女：没关系，我中午不回去了。', explanation: '“It’s raining! How will you get back?” A shows a woman on the phone under an umbrella.' },
      { number: 15, options: letters(6), correctIndex: 3, listeningText: '女：你会说汉语吗？\n男：会一点儿，你好、谢谢、对不起。', explanation: '“Can you speak Chinese?” — “A little.” D shows a man and a woman talking at a table.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('我朋友', 'wǒ péngyou'), word('老师的儿子', 'lǎoshī de érzi'), word('爸爸的学生', 'bàba de xuésheng')], correctIndex: 2, listeningText: '我认识他，他是我爸爸的学生。\n问：那个人是谁？', explanation: 'He is my father’s student: C.' },
      { number: 17, options: [word('7点', 'qī diǎn'), word('8点', 'bā diǎn'), word('9点', 'jiǔ diǎn')], correctIndex: 2, listeningText: '我们坐上午九点的飞机。\n问：飞机是几点的？', explanation: 'The flight is at nine in the morning: C.' },
      { number: 18, options: [word('不高兴', 'bù gāoxìng'), word('很少说话', 'hěn shǎo shuōhuà'), word('不爱喝水', 'bú ài hē shuǐ')], correctIndex: 1, listeningText: '吃饭的时候，他很少说话。\n问：他吃饭的时候怎么样？', explanation: 'He talks very little while eating: B.' },
      { number: 19, options: [word('3岁', 'sān suì'), word('4岁', 'sì suì'), word('5岁', 'wǔ suì')], correctIndex: 2, listeningText: '不是四岁，我女儿今年五岁了。\n问：女儿多大了？', explanation: 'His daughter is five this year: C.' },
      { number: 20, options: [word('学习', 'xuéxí'), word('买电视', 'mǎi diànshì'), word('看电影', 'kàn diànyǐng')], correctIndex: 0, listeningText: '我不是北京人，我在这儿学习。\n问：他在这儿做什么？', explanation: 'He is studying here: A.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '二', pinyin: 'èr', image: asset('r1-21'), options: trueFalse, correctIndex: 0, explanation: '二 means two; there are two tomatoes.' },
      { number: 22, text: '读', pinyin: 'dú', image: asset('r1-22'), options: trueFalse, correctIndex: 1, explanation: '读 means read, but the man is cupping his ear to listen.' },
      { number: 23, text: '狗', pinyin: 'gǒu', image: asset('r1-23'), options: trueFalse, correctIndex: 1, explanation: '狗 means dog, but the picture shows a cat.' },
      { number: 24, text: '先生', pinyin: 'xiānsheng', image: asset('r1-24'), options: trueFalse, correctIndex: 0, explanation: '先生 means Mr / gentleman; the picture shows a man in a suit.' },
      { number: 25, text: '写', pinyin: 'xiě', image: asset('r1-25'), options: trueFalse, correctIndex: 0, explanation: '写 means write; a hand is writing with a pen.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '住饭店了？好，5分钟后见，再见。', pinyin: 'Zhù fàndiàn le? Hǎo, wǔ fēnzhōng hòu jiàn, zàijiàn.', options: letters(6), correctIndex: 5, explanation: '“You’re at the hotel? OK, see you in five minutes.” F shows a man on the phone.' },
      { number: 27, text: '他们都是我的同学。', pinyin: 'Tāmen dōu shì wǒ de tóngxué.', options: letters(6), correctIndex: 3, explanation: '“They are all my classmates.” D shows a group of students.' },
      { number: 28, text: '这里面会是什么呢？', pinyin: 'Zhè lǐmiàn huì shì shénme ne?', options: letters(6), correctIndex: 0, explanation: '“What could be inside?” A shows a woman holding a wrapped present.' },
      { number: 29, text: '米饭在桌子上。', pinyin: 'Mǐfàn zài zhuōzi shang.', options: letters(6), correctIndex: 2, explanation: '“The rice is on the table.” C shows a bowl of rice with chopsticks.' },
      { number: 30, text: '这个菜多少钱？30块？', pinyin: 'Zhège cài duōshao qián? Sānshí kuài?', options: letters(6), correctIndex: 1, explanation: '“How much is this dish? 30 yuan?” B shows a plate of roast meat.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('很热。', 'Hěn rè.'), word('回家。', 'Huí jiā.'), word('她是医生。', 'Tā shì yīshēng.'), word('我打车去。', 'Wǒ dǎ chē qù.'), word('在学校。', 'Zài xuéxiào.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '昨天天气怎么样？', pinyin: 'Zuótiān tiānqì zěnmeyàng?', options: letters(6), correctIndex: 0, explanation: '“What was the weather like yesterday?” — “Very hot.” Choose A.' },
      { number: 32, text: '你的电脑呢？', pinyin: 'Nǐ de diànnǎo ne?', options: letters(6), correctIndex: 4, explanation: '“Where’s your computer?” — “At school.” Choose E.' },
      { number: 33, text: '你怎么来茶馆儿？', pinyin: 'Nǐ zěnme lái cháguǎnr?', options: letters(6), correctIndex: 3, explanation: '“How are you getting to the teahouse?” — “By taxi.” Choose D.' },
      { number: 34, text: '你去哪儿？', pinyin: 'Nǐ qù nǎr?', options: letters(6), correctIndex: 1, explanation: '“Where are you going?” — “Home.” Choose B.' },
      { number: 35, text: '你妈妈做什么工作？', pinyin: 'Nǐ māma zuò shénme gōngzuò?', options: letters(6), correctIndex: 2, explanation: '“What does your mother do?” — “She’s a doctor.” Choose C.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('坐', 'zuò'), word('下午', 'xiàwǔ'), word('中国', 'Zhōngguó'), word('名字', 'míngzi'), word('小', 'xiǎo'), word('能', 'néng')],
    questions: [
      { number: 36, text: '后面太冷，请（　）前面。', pinyin: 'Hòumiàn tài lěng, qǐng ( ) qiánmiàn.', options: letters(6), correctIndex: 0, explanation: '“It’s too cold at the back, please sit in front.” 坐 means sit. Choose A.' },
      { number: 37, text: '下个月，她和朋友去（　）。', pinyin: 'Xià ge yuè, tā hé péngyou qù ( ).', options: letters(6), correctIndex: 2, explanation: '“Next month she’s going to China with a friend.” Choose C.' },
      { number: 38, text: '喂？（　）听见我说话吗？', pinyin: 'Wéi? ( ) tīngjiàn wǒ shuōhuà ma?', options: letters(6), correctIndex: 5, explanation: '“Hello? Can you hear me?” 能 means can. Choose F.' },
      { number: 39, text: '女：我们什么时候去医院？星期日？\n男：不，今天（　）去。', pinyin: 'Nǚ: Wǒmen shénme shíhou qù yīyuàn? Xīngqīrì?\nNán: Bù, jīntiān ( ) qù.', options: letters(6), correctIndex: 1, explanation: '“No, we’ll go this afternoon.” 下午 means afternoon. Choose B.' },
      { number: 40, text: '男：我很喜欢这个（　）猫，谢谢你！\n女：不客气。', pinyin: 'Nán: Wǒ hěn xǐhuan zhège ( ) māo, xièxie nǐ!\nNǚ: Bú kèqi.', options: letters(6), correctIndex: 4, explanation: '“I really like this little cat, thank you!” 小 means little. Choose E.' },
    ] },
];

module.exports = { id: 'h11007', addedAt: '2026-11-30T13:05:00+05:45', code: 'H11007', title: 'HSK 1 · H11007', audioUrl: '/hsk1/h11007/listening.mp3', listeningSeconds: 921, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
