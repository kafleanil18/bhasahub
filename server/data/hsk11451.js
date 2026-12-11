// Questions transcribed from the user-supplied scan H11451.pdf (no text layer, read from the page images); listening text from H11451卷听力材料.docx;
// recording H11451.mp3 supplied by the user, converted to 64 kbps mono MP3 with ffmpeg. No answer key was supplied: correctIndex values were
// worked out from the script, pictures and questions and need checking against a printed key (see docs/hsk1-papers-batch-2026-11-30.md).
// Pictures are cut out of the scanned booklet for now.
const asset = name => `/hsk1/h11451/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 0, listeningText: '写字', explanation: '写字 means write; a hand is writing on a clipboard.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 1, listeningText: '爸爸和女儿', explanation: '爸爸和女儿 means dad and daughter, but the picture shows a mother with her son.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 0, listeningText: '不想听', explanation: '不想听 means don’t want to listen; the boy is covering his ears.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 0, listeningText: '很冷', explanation: '很冷 means very cold; the woman is wrapped up in a woolly hat and scarf.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 1, listeningText: '在学习', explanation: '在学习 means studying, but the person is asleep.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 0, listeningText: '这个衣服太漂亮了。', explanation: '“This dress is so pretty.” A shows a woman holding up a dress.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 2, listeningText: '医生，我好多了。', explanation: '“Doctor, I’m much better.” C shows a doctor with a patient in bed.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 1, listeningText: '我去工作了，再见！', explanation: '“I’m off to work, bye!” B shows a man with a briefcase waving goodbye.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 2, listeningText: '水太热了，我不想喝。', explanation: '“The water is too hot, I don’t want to drink it.” C shows a glass of water.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 1, listeningText: '看，小猫在里面呢！', explanation: '“Look, the kitten is inside!” B shows a cat in a box.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 1, listeningText: '男：这个茶杯怎么样？\n女：有点儿小。', explanation: '“What do you think of this teacup?” — “A bit small.” B shows a hand holding a cup.' },
      { number: 12, options: letters(6), correctIndex: 5, listeningText: '男：谢谢你，请我吃饭。\n女：不客气，来，多吃一些。', explanation: '“Thanks for the meal.” — “Have some more.” F shows a couple eating together.' },
      { number: 13, options: letters(6), correctIndex: 3, listeningText: '男：女儿，在做什么？\n女：她在打电话呢。', explanation: '“What is our daughter doing?” — “She’s on the phone.” D shows a girl on the phone.' },
      { number: 14, options: letters(6), correctIndex: 0, listeningText: '女：你今年多大了？\n男：我六岁了。', explanation: '“How old are you?” — “Six.” A shows a mother with her young son.' },
      { number: 15, options: letters(6), correctIndex: 4, listeningText: '男：这是谁的书？怎么在我的桌子上？\n女：上面写名字了吗？', explanation: '“Whose books are these on my desk?” E shows books on a table.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('星期二', 'xīngqī’èr'), word('星期三', 'xīngqīsān'), word('星期四', 'xīngqīsì')], correctIndex: 2, listeningText: '爸爸星期四来学校看我。\n问：爸爸哪天来学校？', explanation: 'Dad is coming to the school on Thursday: C.' },
      { number: 17, options: [word('开车', 'kāi chē'), word('读书', 'dú shū'), word('看电视', 'kàn diànshì')], correctIndex: 2, listeningText: '儿子没有睡觉，他在看电视。\n问：儿子在做什么？', explanation: 'The son is watching TV: C.' },
      { number: 18, options: [word('飞机上', 'fēijī shang'), word('朋友家', 'péngyou jiā'), word('饭店里', 'fàndiàn li')], correctIndex: 0, listeningText: '我和他是在飞机上认识的。\n问：他们是在哪儿认识的？', explanation: 'They met on a plane: A.' },
      { number: 19, options: [word('18', 'shíbā'), word('29', 'èrshíjiǔ'), word('70', 'qīshí')], correctIndex: 0, listeningText: '坐出租车去那儿，18块钱。\n问：坐出租车去那儿多少钱？', explanation: 'A taxi there costs 18 yuan: A.' },
      { number: 20, options: [word('谢医生', 'Xiè yīshēng'), word('张老师', 'Zhāng lǎoshī'), word('一个学生', 'yí ge xuésheng')], correctIndex: 1, listeningText: '我今天中午看见张老师了。\n问：他中午看见谁了？', explanation: 'He saw Teacher Zhang at noon: B.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '茶', pinyin: 'chá', image: asset('r1-21'), options: trueFalse, correctIndex: 1, explanation: '茶 means tea, but the hand is holding a small ball.' },
      { number: 22, text: '五', pinyin: 'wǔ', image: asset('r1-22'), options: trueFalse, correctIndex: 0, explanation: '五 means five; there are five crayons.' },
      { number: 23, text: '坐', pinyin: 'zuò', image: asset('r1-23'), options: trueFalse, correctIndex: 1, explanation: '坐 means sit, but the man is standing.' },
      { number: 24, text: '下', pinyin: 'xià', image: asset('r1-24'), options: trueFalse, correctIndex: 1, explanation: '下 means down, but the woman is pointing up.' },
      { number: 25, text: '她们', pinyin: 'tāmen', image: asset('r1-25'), options: trueFalse, correctIndex: 0, explanation: '她们 means they (women); the picture shows two women.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '李小姐，这是你家的狗吗？', pinyin: 'Lǐ xiǎojiě, zhè shì nǐ jiā de gǒu ma?', options: letters(6), correctIndex: 5, explanation: '“Miss Li, is this your dog?” F shows a woman hugging a dog.' },
      { number: 27, text: '这个椅子怎么样？', pinyin: 'Zhège yǐzi zěnmeyàng?', options: letters(6), correctIndex: 0, explanation: '“What do you think of this chair?” A shows an office chair.' },
      { number: 28, text: '我们都爱吃妈妈做的菜。', pinyin: 'Wǒmen dōu ài chī māma zuò de cài.', options: letters(6), correctIndex: 2, explanation: '“We all love Mum’s cooking.” C shows a woman preparing food.' },
      { number: 29, text: '现在不下雨了，天气很好。', pinyin: 'Xiànzài bú xià yǔ le, tiānqì hěn hǎo.', options: letters(6), correctIndex: 1, explanation: '“It has stopped raining; the weather is lovely.” B shows a woman lowering her umbrella.' },
      { number: 30, text: '这些苹果太少了。多买点儿。', pinyin: 'Zhèxiē píngguǒ tài shǎo le. Duō mǎi diǎnr.', options: letters(6), correctIndex: 3, explanation: '“These apples aren’t enough. Buy some more.” D shows a man weighing fruit.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('是的。', 'Shìde.'), word('王先生。', 'Wáng xiānsheng.'), word('5分钟后。', 'Wǔ fēnzhōng hòu.'), word('很好。', 'Hěn hǎo.'), word('9月10号。', 'Jiǔ yuè shí hào.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '坐他前面的那个人是谁？', pinyin: 'Zuò tā qiánmiàn de nàge rén shì shéi?', options: letters(6), correctIndex: 1, explanation: '“Who is the person sitting in front of him?” — “Mr Wang.” Choose B.' },
      { number: 32, text: '你儿子在中国学汉语？', pinyin: 'Nǐ érzi zài Zhōngguó xué Hànyǔ?', options: letters(6), correctIndex: 0, explanation: '“Is your son studying Chinese in China?” — “Yes.” Choose A.' },
      { number: 33, text: '米饭什么时候能做好？', pinyin: 'Mǐfàn shénme shíhou néng zuò hǎo?', options: letters(6), correctIndex: 2, explanation: '“When will the rice be ready?” — “In 5 minutes.” Choose C.' },
      { number: 34, text: '那家店的水果怎么样？', pinyin: 'Nà jiā diàn de shuǐguǒ zěnmeyàng?', options: letters(6), correctIndex: 3, explanation: '“How is that shop’s fruit?” — “Very good.” Choose D.' },
      { number: 35, text: '我们哪天回学校？', pinyin: 'Wǒmen nǎ tiān huí xuéxiào?', options: letters(6), correctIndex: 4, explanation: '“Which day do we go back to school?” — “10 September.” Choose E.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('几', 'jǐ'), word('同学', 'tóngxué'), word('电脑', 'diànnǎo'), word('名字', 'míngzi'), word('认识', 'rènshi'), word('对不起', 'duìbuqǐ')],
    questions: [
      { number: 36, text: '我的（　）里有很多电影。', pinyin: 'Wǒ de ( ) li yǒu hěn duō diànyǐng.', options: letters(6), correctIndex: 2, explanation: '“There are lots of films on my computer.” 电脑 means computer. Choose C.' },
      { number: 37, text: '喂，你明天（　）点回来？', pinyin: 'Wéi, nǐ míngtiān ( ) diǎn huílai?', options: letters(6), correctIndex: 0, explanation: '“Hello, what time are you back tomorrow?” 几点 means what time. Choose A.' },
      { number: 38, text: '我不（　）你说的那个人。', pinyin: 'Wǒ bú ( ) nǐ shuō de nàge rén.', options: letters(6), correctIndex: 4, explanation: '“I don’t know the person you mean.” 认识 means know. Choose E.' },
      { number: 39, text: '女：你昨天上午在哪儿？\n男：北京医院。我有个（　）住院了。', pinyin: 'Nǚ: Nǐ zuótiān shàngwǔ zài nǎr?\nNán: Běijīng Yīyuàn. Wǒ yǒu ge ( ) zhùyuàn le.', options: letters(6), correctIndex: 1, explanation: '“A classmate of mine is in hospital.” 同学 means classmate. Choose B.' },
      { number: 40, text: '男：小王，我不能和你去买东西了，（　）。\n女：没关系。', pinyin: 'Nán: Xiǎo Wáng, wǒ bù néng hé nǐ qù mǎi dōngxi le, ( ).\nNǚ: Méi guānxi.', options: letters(6), correctIndex: 5, explanation: '“I can’t go shopping with you, sorry.” — “Never mind.” Choose F.' },
    ] },
];

module.exports = { id: 'h11451', addedAt: '2026-11-30T13:17:00+05:45', code: 'H11451', title: 'HSK 1 · H11451', audioUrl: '/hsk1/h11451/listening.mp3', listeningSeconds: 901, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
