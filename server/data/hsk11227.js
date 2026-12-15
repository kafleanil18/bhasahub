// Questions transcribed from the user-supplied scan 11227试题及答案.pdf (booklet, listening script on pages 11–13 and answer key on page 14; no text layer, read from the page images).
// Recording H11227.mp3 supplied by the user; it is AAC audio, copied byte for byte as listening.m4a.
// Pictures are cut out of the scanned booklet for now (see docs/hsk1-papers-batch-2026-11-30.md).
const asset = name => `/hsk1/h11227/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 1, listeningText: '做菜', explanation: '做菜 means cook, but the woman is holding a pile of folded towels.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 1, listeningText: '爸爸和女儿', explanation: '爸爸和女儿 means dad and daughter, but the father is with his son.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 0, listeningText: '我的杯子', explanation: '我的杯子 means my cup; the woman is holding her cup.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 1, listeningText: '六点零五分', explanation: '六点零五分 means 6:05, but the clock shows a different time.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 0, listeningText: '在开车', explanation: '在开车 means driving; the picture shows someone at the wheel.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 2, listeningText: '老师，请喝茶。', explanation: '“Teacher, please have some tea.” C shows a hand holding a cup of tea.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 2, listeningText: '这个电脑怎么样？', explanation: '“What do you think of this computer?” C shows a couple with a laptop.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 1, listeningText: '哪个字不会读？这个？', explanation: '“Which character can’t you read? This one?” B shows a mother reading with her child.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 1, listeningText: '桌子上有一个苹果。', explanation: '“There is an apple on the table.” B shows a girl at a table with an apple.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 0, listeningText: '他和同学在家看电视。', explanation: '“He is watching TV at home with classmates.” A shows a group of friends cheering in front of the TV.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 5, listeningText: '男：儿子在学习？\n女：没，他在打电话。', explanation: '“Is our son studying?” — “No, he’s on the phone.” F shows a young man on the phone.' },
      { number: 12, options: letters(6), correctIndex: 0, listeningText: '女：这些水果多少钱？\n男：三十八块。', explanation: '“How much is this fruit?” A shows a basket of fruit.' },
      { number: 13, options: letters(6), correctIndex: 1, listeningText: '男：妈，米饭有点儿少。\n女：没关系，你爸今天不在家吃。', explanation: '“Mum, there isn’t much rice.” B shows a pot of rice.' },
      { number: 14, options: letters(6), correctIndex: 3, listeningText: '女：衣服太漂亮了，谢谢你。\n男：不客气。', explanation: '“The clothes are beautiful, thank you.” D shows a woman holding up a dress.' },
      { number: 15, options: letters(6), correctIndex: 4, listeningText: '男：这里面是什么？\n女：都是书，有几十本。', explanation: '“What’s in here?” — “Books, dozens of them.” E shows two people carrying a big box.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('明天', 'míngtiān'), word('下星期日', 'xià xīngqīrì'), word('明年3月', 'míngnián sān yuè')], correctIndex: 2, listeningText: '王小姐明年三月来中国。\n问：王小姐什么时候来中国？', explanation: 'Miss Wang comes to China next March: C.' },
      { number: 17, options: [word('很冷', 'hěn lěng'), word('在下雨', 'zài xià yǔ'), word('有点儿热', 'yǒudiǎnr rè')], correctIndex: 0, listeningText: '我们这儿很冷。\n问：他们那儿天气怎么样？', explanation: 'It is very cold where they are: A.' },
      { number: 18, options: [word('老师', 'lǎoshī'), word('朋友', 'péngyou'), word('女儿', 'nǚ’ér')], correctIndex: 1, listeningText: '我住在朋友家里。\n问：他住在谁的家里？', explanation: 'He is staying at a friend’s home: B.' },
      { number: 19, options: [word('4岁', 'sì suì'), word('7岁', 'qī suì'), word('9岁', 'jiǔ suì')], correctIndex: 0, listeningText: '我儿子四岁了，会写字了。\n问：他儿子多大了？', explanation: 'His son is four: A.' },
      { number: 20, options: [word('北京', 'Běijīng'), word('饭馆儿', 'fànguǎnr'), word('火车站', 'huǒchēzhàn')], correctIndex: 2, listeningText: '喂，我在出租车上，十分钟后火车站见。\n问：他们在哪儿见？', explanation: 'They are meeting at the railway station: C.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '水', pinyin: 'shuǐ', image: asset('r1-21'), options: trueFalse, correctIndex: 1, explanation: '水 means water, but the picture shows a slice of bread.' },
      { number: 22, text: '热', pinyin: 'rè', image: asset('r1-22'), options: trueFalse, correctIndex: 1, explanation: '热 means hot, but the woman is wrapped up in winter clothes.' },
      { number: 23, text: '学生', pinyin: 'xuésheng', image: asset('r1-23'), options: trueFalse, correctIndex: 0, explanation: '学生 means student; the boy has a school bag.' },
      { number: 24, text: '吃', pinyin: 'chī', image: asset('r1-24'), options: trueFalse, correctIndex: 0, explanation: '吃 means eat; the woman is eating.' },
      { number: 25, text: '睡觉', pinyin: 'shuìjiào', image: asset('r1-25'), options: trueFalse, correctIndex: 0, explanation: '睡觉 means sleep; the man is asleep on the sofa.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '他怎么不说话？不高兴了？', pinyin: 'Tā zěnme bù shuōhuà? Bù gāoxìng le?', options: letters(6), correctIndex: 2, explanation: '“Why isn’t he talking? Is he upset?” C shows a worried man with his hands clasped.' },
      { number: 27, text: '那不是我的猫，是我朋友的。', pinyin: 'Nà bú shì wǒ de māo, shì wǒ péngyou de.', options: letters(6), correctIndex: 0, explanation: '“That isn’t my cat, it’s my friend’s.” A shows a cat.' },
      { number: 28, text: '雨这么大，我们怎么回家？', pinyin: 'Yǔ zhème dà, wǒmen zěnme huí jiā?', options: letters(6), correctIndex: 5, explanation: '“It’s pouring; how will we get home?” F shows two people sheltering under a jacket.' },
      { number: 29, text: '和爸爸说再见。', pinyin: 'Hé bàba shuō zàijiàn.', options: letters(6), correctIndex: 1, explanation: '“Say goodbye to Dad.” B shows a mother and a little girl waving.' },
      { number: 30, text: '她上午去商店买了很多东西。', pinyin: 'Tā shàngwǔ qù shāngdiàn mǎile hěn duō dōngxi.', options: letters(6), correctIndex: 3, explanation: '“She went shopping this morning and bought lots of things.” D shows a woman with many shopping bags.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('不认识。', 'Bú rènshi.'), word('12点。', 'Shí’èr diǎn.'), word('米饭。', 'Mǐfàn.'), word('我很喜欢。', 'Wǒ hěn xǐhuan.'), word('在那儿。', 'Zài nàr.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '中午想吃什么？', pinyin: 'Zhōngwǔ xiǎng chī shénme?', options: letters(6), correctIndex: 2, explanation: '“What do you want for lunch?” — “Rice.” Choose C.' },
      { number: 32, text: '前面那个人是谁？', pinyin: 'Qiánmiàn nàge rén shì shéi?', options: letters(6), correctIndex: 0, explanation: '“Who is that person ahead?” — “I don’t know.” Choose A.' },
      { number: 33, text: '你看见我的狗了吗？', pinyin: 'Nǐ kànjiàn wǒ de gǒu le ma?', options: letters(6), correctIndex: 4, explanation: '“Have you seen my dog?” — “Over there.” Choose E.' },
      { number: 34, text: '你现在的工作怎么样？', pinyin: 'Nǐ xiànzài de gōngzuò zěnmeyàng?', options: letters(6), correctIndex: 3, explanation: '“How is your job now?” — “I like it a lot.” Choose D.' },
      { number: 35, text: '你昨天什么时候睡的？', pinyin: 'Nǐ zuótiān shénme shíhou shuì de?', options: letters(6), correctIndex: 1, explanation: '“When did you go to sleep yesterday?” — “At twelve.” Choose B.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('学习', 'xuéxí'), word('今天', 'jīntiān'), word('小', 'xiǎo'), word('名字', 'míngzi'), word('都', 'dōu'), word('坐', 'zuò')],
    questions: [
      { number: 36, text: '对不起，高医生（　）不能来医院了。', pinyin: 'Duìbuqǐ, Gāo yīshēng ( ) bù néng lái yīyuàn le.', options: letters(6), correctIndex: 1, explanation: '“Sorry, Dr Gao can’t come to the hospital today.” 今天 means today. Choose B.' },
      { number: 37, text: '我和我先生（　）爱看电影。', pinyin: 'Wǒ hé wǒ xiānsheng ( ) ài kàn diànyǐng.', options: letters(6), correctIndex: 4, explanation: '“My husband and I both love films.” 都 means both. Choose E.' },
      { number: 38, text: '他想去中国（　）汉语。', pinyin: 'Tā xiǎng qù Zhōngguó ( ) Hànyǔ.', options: letters(6), correctIndex: 0, explanation: '“He wants to go to China to study Chinese.” 学习 means study. Choose A.' },
      { number: 39, text: '女：后面有椅子，你（　）吗？\n男：不了，谢谢，在后面听不见。', pinyin: 'Nǚ: Hòumiàn yǒu yǐzi, nǐ ( ) ma?\nNán: Bù le, xièxie, zài hòumiàn tīng bu jiàn.', options: letters(6), correctIndex: 5, explanation: '“There are chairs at the back; do you want to sit?” 坐 means sit. Choose F.' },
      { number: 40, text: '男：这个电视太（　）了。\n女：这个呢？', pinyin: 'Nán: Zhège diànshì tài ( ) le.\nNǚ: Zhège ne?', options: letters(6), correctIndex: 2, explanation: '“This TV is too small.” 小 means small. Choose C.' },
    ] },
];

module.exports = { id: 'h11227', addedAt: '2026-11-30T13:16:00+05:45', code: 'H11227', title: 'HSK 1 · H11227', audioUrl: '/hsk1/h11227/listening.m4a', listeningSeconds: 922, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
