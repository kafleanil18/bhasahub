// Questions transcribed from the user-supplied H11220试题.pdf; answers from H11220答案.pdf;
// listening text from H11220听力材料.pdf; recording HSK1 - H11220.mp3 supplied by the user, copied byte for byte.
// Pictures are cut out of the booklet for now (see docs/hsk1-papers-batch-2026-11-30.md).
const asset = name => `/hsk1/h11220/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 0, listeningText: '很喜欢', explanation: '很喜欢 means like it very much; the girl is hugging her present happily.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 1, listeningText: '六块钱', explanation: '六块钱 means six yuan, but the hand is showing five fingers.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 1, listeningText: '喝茶', explanation: '喝茶 means drink tea, but the woman is eating watermelon.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 1, listeningText: '写字', explanation: '写字 means write, but the man is on the phone.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 0, listeningText: '在前面', explanation: '在前面 means up ahead; the father is pointing ahead.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 2, listeningText: '怎么样？漂亮吗？', explanation: '“What do you think? Is it pretty?” C shows a woman holding up a dress.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 1, listeningText: '他怎么不太高兴？', explanation: '“Why isn’t he very happy?” B shows a glum man.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 0, listeningText: '她爱学习，爱读书。', explanation: '“She loves studying and reading.” A shows a woman with a book.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 2, listeningText: '多少？四个？太少了！', explanation: '“How many? Four? That’s too few!” C shows a hand holding up four fingers.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 1, listeningText: '我看见了，小狗在下面。', explanation: '“I can see it, the puppy is underneath.” B shows a woman looking under the bed.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 0, listeningText: '男：苹果是什么时候买的？\n女：昨天上午。', explanation: '“When were the apples bought?” A shows apples.' },
      { number: 12, options: letters(6), correctIndex: 5, listeningText: '女：现在几点了？\n男：七点零八。', explanation: '“What time is it?” — “Eight past seven.” F shows a man checking his watch.' },
      { number: 13, options: letters(6), correctIndex: 4, listeningText: '男：认识这个字吗？\n女：认识，这是“米饭”的“米”。', explanation: '“Do you know this character?” E shows a father reading with his daughter.' },
      { number: 14, options: letters(6), correctIndex: 3, listeningText: '女：那个人是你的同学？\n男：是，她今天去中国，九点的飞机。', explanation: '“She’s flying to China at nine today.” D shows a woman walking with a suitcase.' },
      { number: 15, options: letters(6), correctIndex: 1, listeningText: '男：下雨了？\n女：没关系，雨不大。', explanation: '“Is it raining?” — “It’s only light.” B shows a woman with an umbrella.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('星期一', 'xīngqīyī'), word('星期三', 'xīngqīsān'), word('星期四', 'xīngqīsì')], correctIndex: 2, listeningText: '今天是二零一二年二月二日，星期四。\n问：今天星期几？', explanation: 'Today is Thursday: C.' },
      { number: 17, options: [word('朋友', 'péngyou'), word('汉语书', 'Hànyǔ shū'), word('那个电影', 'nàge diànyǐng')], correctIndex: 2, listeningText: '我和我先生都喜欢看这个电影。\n问：他们喜欢看什么？', explanation: 'They both like this film: C.' },
      { number: 18, options: [word('家里', 'jiā li'), word('饭馆儿', 'fànguǎnr'), word('火车站', 'huǒchēzhàn')], correctIndex: 0, listeningText: '他中午回家吃饭。\n问：他中午在哪儿吃饭？', explanation: 'He goes home for lunch: A.' },
      { number: 19, options: [word('女儿', 'nǚ’ér'), word('爸爸', 'bàba'), word('妈妈', 'māma')], correctIndex: 0, listeningText: '我女儿是医生，她在这个医院工作。\n问：谁是医生？', explanation: 'The daughter is a doctor: A.' },
      { number: 20, options: [word('很冷', 'hěn lěng'), word('很热', 'hěn rè'), word('下雨了', 'xià yǔ le')], correctIndex: 1, listeningText: '北京这几天很热。\n问：北京这几天天气怎么样？', explanation: 'Beijing has been very hot: B.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '菜', pinyin: 'cài', image: asset('r1-21'), options: trueFalse, correctIndex: 1, explanation: '菜 means dishes / vegetables, but the picture shows fruit.' },
      { number: 22, text: '她', pinyin: 'tā', image: asset('r1-22'), options: trueFalse, correctIndex: 0, explanation: '她 means she; the picture shows a woman.' },
      { number: 23, text: '杯子', pinyin: 'bēizi', image: asset('r1-23'), options: trueFalse, correctIndex: 0, explanation: '杯子 means cup; the picture shows a mug.' },
      { number: 24, text: '桌子', pinyin: 'zhuōzi', image: asset('r1-24'), options: trueFalse, correctIndex: 1, explanation: '桌子 means table, but the picture shows a chair.' },
      { number: 25, text: '睡觉', pinyin: 'shuìjiào', image: asset('r1-25'), options: trueFalse, correctIndex: 0, explanation: '睡觉 means sleep; the woman is asleep.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '你想吃哪一个？', pinyin: 'Nǐ xiǎng chī nǎ yí ge?', options: letters(6), correctIndex: 3, explanation: '“Which one do you want to eat?” D shows a woman holding two different fruits.' },
      { number: 27, text: '再见，明天见。', pinyin: 'Zàijiàn, míngtiān jiàn.', options: letters(6), correctIndex: 5, explanation: '“Goodbye, see you tomorrow.” F shows two people waving.' },
      { number: 28, text: '我现在不想听你说话。', pinyin: 'Wǒ xiànzài bù xiǎng tīng nǐ shuōhuà.', options: letters(6), correctIndex: 0, explanation: '“I don’t want to listen to you right now.” A shows a woman covering her ears.' },
      { number: 29, text: '10分钟后我们吃饭。', pinyin: 'Shí fēnzhōng hòu wǒmen chī fàn.', options: letters(6), correctIndex: 2, explanation: '“We’ll eat in ten minutes.” C shows a woman cooking at the stove.' },
      { number: 30, text: '她这么小，会打电话吗？', pinyin: 'Tā zhème xiǎo, huì dǎ diànhuà ma?', options: letters(6), correctIndex: 1, explanation: '“She’s so little, can she use the phone?” B shows a little girl holding a phone.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('椅子上。', 'Yǐzi shang.'), word('没呢。', 'Méi ne.'), word('几本书。', 'Jǐ běn shū.'), word('25岁。', 'Èrshíwǔ suì.'), word('钱小姐。', 'Qián xiǎojiě.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '这些衣服是谁买的？', pinyin: 'Zhèxiē yīfu shì shéi mǎi de?', options: letters(6), correctIndex: 4, explanation: '“Who bought these clothes?” — “Miss Qian.” Choose E.' },
      { number: 32, text: '你儿子今年多大？', pinyin: 'Nǐ érzi jīnnián duō dà?', options: letters(6), correctIndex: 3, explanation: '“How old is your son?” — “25.” Choose D.' },
      { number: 33, text: '王老师回来了吗？', pinyin: 'Wáng lǎoshī huílai le ma?', options: letters(6), correctIndex: 1, explanation: '“Is Teacher Wang back?” — “Not yet.” Choose B.' },
      { number: 34, text: '这里面是什么东西？', pinyin: 'Zhè lǐmiàn shì shénme dōngxi?', options: letters(6), correctIndex: 2, explanation: '“What’s inside?” — “A few books.” Choose C.' },
      { number: 35, text: '你的电脑呢？', pinyin: 'Nǐ de diànnǎo ne?', options: letters(6), correctIndex: 0, explanation: '“Where’s your computer?” — “On the chair.” Choose A.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('哪儿', 'nǎr'), word('不', 'bù'), word('出租车', 'chūzūchē'), word('名字', 'míngzi'), word('做', 'zuò'), word('有', 'yǒu')],
    questions: [
      { number: 36, text: '对不起，能请你坐那儿吗？这儿（　）人了。', pinyin: 'Duìbuqǐ, néng qǐng nǐ zuò nàr ma? Zhèr ( ) rén le.', options: letters(6), correctIndex: 5, explanation: '“Could you sit over there? This seat is taken.” 有人 means taken. Choose F.' },
      { number: 37, text: '你太客气了，（　）了这么多菜。', pinyin: 'Nǐ tài kèqi le, ( ) le zhème duō cài.', options: letters(6), correctIndex: 4, explanation: '“You shouldn’t have, you’ve made so many dishes.” 做 means make. Choose E.' },
      { number: 38, text: '那个学生喜欢狗，（　）喜欢猫。', pinyin: 'Nàge xuésheng xǐhuan gǒu, ( ) xǐhuan māo.', options: letters(6), correctIndex: 1, explanation: '“That student likes dogs, not cats.” 不 means not. Choose B.' },
      { number: 39, text: '女：你开车去那儿？\n男：不，我坐（　）去。', pinyin: 'Nǚ: Nǐ kāi chē qù nàr?\nNán: Bù, wǒ zuò ( ) qù.', options: letters(6), correctIndex: 2, explanation: '“No, I’ll take a taxi.” 出租车 means taxi. Choose C.' },
      { number: 40, text: '男：喂，你们现在住（　）？\n女：我们住学校。', pinyin: 'Nán: Wéi, nǐmen xiànzài zhù ( )?\nNǚ: Wǒmen zhù xuéxiào.', options: letters(6), correctIndex: 0, explanation: '“Where do you live now?” 哪儿 means where. Choose A.' },
    ] },
];

module.exports = { id: 'h11220', addedAt: '2026-11-30T13:08:00+05:45', code: 'H11220', title: 'HSK 1 · H11220', audioUrl: '/hsk1/h11220/listening.mp3', listeningSeconds: 921, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
