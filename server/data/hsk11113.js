// Questions transcribed from the user-supplied H11113试题.pdf; answers from H11113答案.pdf;
// listening text from H11113听力文本.pdf; recording HSK1 - H11113.mp3 supplied by the user, copied byte for byte.
// Pictures are cut out of the booklet for now (see docs/hsk1-papers-batch-2026-11-30.md).
const asset = name => `/hsk1/h11113/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 0, listeningText: '不想听', explanation: '不想听 means don’t want to listen; the man is covering his ears.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 1, listeningText: '坐飞机', explanation: '坐飞机 means take a plane, but the girl is driving a car.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 1, listeningText: '一杯茶', explanation: '一杯茶 means a cup of tea, but the picture shows a bottle of wine.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 0, listeningText: '很多水果', explanation: '很多水果 means lots of fruit; the picture shows a big pile of fruit.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 0, listeningText: '在睡觉', explanation: '在睡觉 means sleeping; the woman is asleep on the sofa.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 0, listeningText: '我女儿喜欢吃米饭。', explanation: '“My daughter likes rice.” A shows a girl eating a bowl of rice.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 2, listeningText: '现在是上午八点五十七分。', explanation: '“It’s 8:57 in the morning.” C shows a clock at three minutes to nine.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 2, listeningText: '你看见没有？在那儿。', explanation: '“Can you see it? Over there.” C shows a woman pointing into the distance.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 1, listeningText: '她在打电话呢。', explanation: '“She is on the phone.” B shows a woman on the phone at her desk.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 0, listeningText: '昨天中午我去商店买衣服了。', explanation: '“I went clothes shopping yesterday at noon.” A shows a woman with shopping bags.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 1, listeningText: '男：你喝水吗？\n女：谢谢，我这儿有。', explanation: '“Would you like some water?” — “Thanks, I have some here.” B shows a woman drawing with a glass beside her.' },
      { number: 12, options: letters(6), correctIndex: 3, listeningText: '女：今天天气很冷吗？\n男：太冷了。', explanation: '“Is it very cold today?” — “Freezing.” D shows a man bundled up in winter clothes.' },
      { number: 13, options: letters(6), correctIndex: 4, listeningText: '男：你好，这些狗都是你的吗？\n女：是的，都是我的。', explanation: '“Are all these dogs yours?” E shows a woman with three dogs.' },
      { number: 14, options: letters(6), correctIndex: 5, listeningText: '女：王小姐，您的电话。\n女：好的，是谁来的电话？', explanation: '“Miss Wang, there’s a call for you.” F shows a receptionist handing a phone to a colleague.' },
      { number: 15, options: letters(6), correctIndex: 0, listeningText: '男：这个字你认识吗？\n女：哪个字？我看看。', explanation: '“Do you know this character?” A shows a finger pointing at a laptop screen.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('想坐前面', 'xiǎng zuò qiánmiàn'), word('想坐后面', 'xiǎng zuò hòumiàn'), word('想吃苹果', 'xiǎng chī píngguǒ')], correctIndex: 1, listeningText: '对不起，我不想坐前面。\n问：他怎么了？', explanation: 'He doesn’t want to sit in front, so he wants to sit at the back: B.' },
      { number: 17, options: [word('7年', 'qī nián'), word('8年', 'bā nián'), word('9年', 'jiǔ nián')], correctIndex: 0, listeningText: '王先生来北京七年了。\n问：王先生来北京几年了？', explanation: 'Mr Wang has been in Beijing for seven years: A.' },
      { number: 18, options: [word('会说汉语', 'huì shuō Hànyǔ'), word('爱看电视', 'ài kàn diànshì'), word('不爱说话', 'bú ài shuōhuà')], correctIndex: 2, listeningText: '他是我的朋友，他不太爱说话。\n问：他朋友怎么样？', explanation: 'His friend doesn’t like talking much: C.' },
      { number: 19, options: [word('10分钟后', 'shí fēnzhōng hòu'), word('明天下午', 'míngtiān xiàwǔ'), word('下星期二', 'xià xīngqī’èr')], correctIndex: 2, listeningText: '我下个星期二去中国。\n问：他什么时候去中国？', explanation: 'He is going to China next Tuesday: C.' },
      { number: 20, options: [word('电影院', 'diànyǐngyuàn'), word('火车站', 'huǒchēzhàn'), word('出租车里', 'chūzūchē li')], correctIndex: 1, listeningText: '我上火车了，再见，下个星期见。\n问：他现在在哪儿？', explanation: 'He is getting on the train, so he is at the station: B.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '请', pinyin: 'qǐng', image: asset('r1-21'), options: trueFalse, correctIndex: 1, explanation: '请 means please / invite, but the man is shrugging in confusion.' },
      { number: 22, text: '学习', pinyin: 'xuéxí', image: asset('r1-22'), options: trueFalse, correctIndex: 1, explanation: '学习 means study, but the girl is celebrating her birthday.' },
      { number: 23, text: '椅子', pinyin: 'yǐzi', image: asset('r1-23'), options: trueFalse, correctIndex: 0, explanation: '椅子 means chair; the picture shows a chair.' },
      { number: 24, text: '读', pinyin: 'dú', image: asset('r1-24'), options: trueFalse, correctIndex: 0, explanation: '读 means read; the woman is reading a book.' },
      { number: 25, text: '不客气', pinyin: 'bú kèqi', image: asset('r1-25'), options: trueFalse, correctIndex: 1, explanation: '不客气 means you’re welcome, but the man is clutching his head in frustration.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '今天是6月3日，我明天回国。', pinyin: 'Jīntiān shì liù yuè sān rì, wǒ míngtiān huí guó.', options: letters(6), correctIndex: 1, explanation: '“Today is 3 June; I go home tomorrow.” B shows a June calendar.' },
      { number: 27, text: '不少，桌子上是103块。', pinyin: 'Bù shǎo, zhuōzi shang shì yìbǎi líng sān kuài.', options: letters(6), correctIndex: 3, explanation: '“Not bad, there’s 103 yuan on the table.” D shows a girl counting coins.' },
      { number: 28, text: '你看，这是我爸爸，这是我妈妈。', pinyin: 'Nǐ kàn, zhè shì wǒ bàba, zhè shì wǒ māma.', options: letters(6), correctIndex: 2, explanation: '“Look, this is my dad and this is my mum.” C shows a couple looking at a photo album.' },
      { number: 29, text: '喂，你们在哪儿呢？', pinyin: 'Wèi, nǐmen zài nǎr ne?', options: letters(6), correctIndex: 5, explanation: '“Hey, where are you?” F shows two people calling out on the Great Wall.' },
      { number: 30, text: '没关系，我一个人能做好。', pinyin: 'Méi guānxi, wǒ yí ge rén néng zuò hǎo.', options: letters(6), correctIndex: 0, explanation: '“It’s fine, I can manage on my own.” A shows a man carrying a pile of files.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('很好。', 'Hěn hǎo.'), word('我的老师。', 'Wǒ de lǎoshī.'), word('16块。', 'Shíliù kuài.'), word('没有。', 'Méiyǒu.'), word('这里。', 'Zhèli.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '我的名字写哪儿？', pinyin: 'Wǒ de míngzi xiě nǎr?', options: letters(6), correctIndex: 4, explanation: '“Where do I write my name?” — “Here.” Choose E.' },
      { number: 32, text: '我做的菜怎么样？', pinyin: 'Wǒ zuò de cài zěnmeyàng?', options: letters(6), correctIndex: 0, explanation: '“How is the food I cooked?” — “Very good.” Choose A.' },
      { number: 33, text: '那个人是谁？', pinyin: 'Nàge rén shì shéi?', options: letters(6), correctIndex: 1, explanation: '“Who is that person?” — “My teacher.” Choose B.' },
      { number: 34, text: '这本书多少钱？', pinyin: 'Zhè běn shū duōshao qián?', options: letters(6), correctIndex: 2, explanation: '“How much is this book?” — “16 yuan.” Choose C.' },
      { number: 35, text: '她儿子工作了吗？', pinyin: 'Tā érzi gōngzuò le ma?', options: letters(6), correctIndex: 3, explanation: '“Has her son started working?” — “No.” Choose D.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('会', 'huì'), word('里面', 'lǐmiàn'), word('热', 'rè'), word('名字', 'míngzi'), word('住', 'zhù'), word('岁', 'suì')],
    questions: [
      { number: 36, text: '那个学生在我家（　）了一个多月。', pinyin: 'Nàge xuésheng zài wǒ jiā ( ) le yí ge duō yuè.', options: letters(6), correctIndex: 4, explanation: '“That student stayed at my home for over a month.” 住 means stay. Choose E.' },
      { number: 37, text: '这几天下大雨，天气不（　）。', pinyin: 'Zhè jǐ tiān xià dà yǔ, tiānqì bú ( ).', options: letters(6), correctIndex: 2, explanation: '“It has rained hard these days; it isn’t hot.” 热 means hot. Choose C.' },
      { number: 38, text: '他今年43（　），是医院的医生。', pinyin: 'Tā jīnnián sìshísān ( ), shì yīyuàn de yīshēng.', options: letters(6), correctIndex: 5, explanation: '“He is 43 and a hospital doctor.” 岁 means years old. Choose F.' },
      { number: 39, text: '女：这（　）是什么东西？\n男：小猫，漂亮不？', pinyin: 'Nǚ: Zhè ( ) shì shénme dōngxi?\nNán: Xiǎo māo, piàoliang bu?', options: letters(6), correctIndex: 1, explanation: '“What’s inside this?” — “A kitten.” 里面 means inside. Choose B.' },
      { number: 40, text: '男：买电脑？你和谁去？\n女：我的同学，他（　）开车。', pinyin: 'Nán: Mǎi diànnǎo? Nǐ hé shéi qù?\nNǚ: Wǒ de tóngxué, tā ( ) kāi chē.', options: letters(6), correctIndex: 0, explanation: '“My classmate, he can drive.” 会 means can. Choose A.' },
    ] },
];

module.exports = { id: 'h11113', addedAt: '2026-11-30T13:07:00+05:45', code: 'H11113', title: 'HSK 1 · H11113', audioUrl: '/hsk1/h11113/listening.mp3', listeningSeconds: 921, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
