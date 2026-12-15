// Questions transcribed from the user-supplied H11004.pdf (booklet, listening script on pages 11–12 and answer key on page 13).
// Recording H11004.mp3 supplied by the user, converted to 64 kbps mono MP3 with ffmpeg.
// Pictures are cut out of the booklet for now (see docs/hsk1-papers-batch-2026-11-30.md).
const asset = name => `/hsk1/h11004/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 1, listeningText: '三本书', explanation: '三本书 means three books, but there are five books in the pile.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 1, listeningText: '对不起', explanation: '对不起 means sorry, but the man is cheering happily.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 0, listeningText: '很漂亮', explanation: '很漂亮 means very pretty; the picture shows a beautiful red flower.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 0, listeningText: '买衣服', explanation: '买衣服 means buy clothes; the woman is choosing shirts from a rail.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 0, listeningText: '二零零八年', explanation: '二零零八年 means the year 2008; the balloons show 2008.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 0, listeningText: '他在睡觉呢。', explanation: '“He is sleeping.” A shows a baby asleep in a pushchair.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 1, listeningText: '你怎么了，不高兴了？', explanation: '“What’s wrong, are you unhappy?” B shows an unhappy woman beside a man.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 2, listeningText: '太热了，有水吗？我想喝水。', explanation: '“It’s so hot, is there any water? I want a drink.” C shows a sweaty man with a towel.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 1, listeningText: '现在是下午一点十分。', explanation: '“It’s ten past one in the afternoon.” B shows a clock at ten past one.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 1, listeningText: '他去火车站了。', explanation: '“He has gone to the railway station.” B shows a man pulling a suitcase.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 0, listeningText: '男：前面那个医生叫什么名字？\n女：他？他叫李明。', explanation: '“What’s the name of that doctor ahead?” A shows a male doctor.' },
      { number: 12, options: letters(6), correctIndex: 3, listeningText: '女：喂，你回家了？\n男：没，我在出租车上，我去学校。', explanation: '“I’m in a taxi.” D shows a man on the phone in the back of a car.' },
      { number: 13, options: letters(6), correctIndex: 1, listeningText: '男：你坐几点的飞机？\n女：上午九点。', explanation: '“What time is your flight?” B shows a plane.' },
      { number: 14, options: letters(6), correctIndex: 5, listeningText: '女：谢谢你的水果。\n男：不客气。你多吃苹果。', explanation: '“Thanks for the fruit.” F shows a couple with a bag of fruit.' },
      { number: 15, options: letters(6), correctIndex: 4, listeningText: '男：这些人是谁？\n女：他们都是我在中国认识的朋友。', explanation: '“Who are these people?” — “Friends I met in China.” E shows a group of friends chatting.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('后天', 'hòutiān'), word('下个星期', 'xià ge xīngqī'), word('下个月', 'xià ge yuè')], correctIndex: 2, listeningText: '下个月，我去北京。\n问：他什么时候去北京？', explanation: 'He is going to Beijing next month: C.' },
      { number: 17, options: [word('小学', 'xiǎoxué'), word('中学', 'zhōngxué'), word('大学', 'dàxué')], correctIndex: 0, listeningText: '他是小学老师，他有很多学生。\n问：他是哪儿的老师？', explanation: 'He is a primary-school teacher: A.' },
      { number: 18, options: [word('我', 'wǒ'), word('儿子', 'érzi'), word('儿子的同学', 'érzi de tóngxué')], correctIndex: 2, listeningText: '他是我儿子的同学，听儿子说，他在医院工作。\n问：谁在医院工作？', explanation: 'It is my son’s classmate who works in a hospital: C.' },
      { number: 19, options: [word('星期三', 'xīngqīsān'), word('星期四', 'xīngqīsì'), word('星期日', 'xīngqīrì')], correctIndex: 2, listeningText: '我在那儿住三天，星期天回来，再见。\n问：他哪天回来？', explanation: 'He comes back on Sunday: C.' },
      { number: 20, options: [word('很好', 'hěn hǎo'), word('不会写', 'bú huì xiě'), word('不会读', 'bú huì dú')], correctIndex: 0, listeningText: '他的汉语很好，他会写不少汉字。\n问：他的汉语怎么样？', explanation: 'His Chinese is very good: A.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '猫', pinyin: 'māo', image: asset('r1-21'), options: trueFalse, correctIndex: 0, explanation: '猫 means cat; the picture shows two kittens in a basket.' },
      { number: 22, text: '四', pinyin: 'sì', image: asset('r1-22'), options: trueFalse, correctIndex: 0, explanation: '四 means four; there are four kiwi fruits.' },
      { number: 23, text: '女儿', pinyin: 'nǚ’ér', image: asset('r1-23'), options: trueFalse, correctIndex: 1, explanation: '女儿 means daughter, but the child is a boy.' },
      { number: 24, text: '茶', pinyin: 'chá', image: asset('r1-24'), options: trueFalse, correctIndex: 1, explanation: '茶 means tea, but the picture shows a bowl of rice with meat and vegetables.' },
      { number: 25, text: '说话', pinyin: 'shuōhuà', image: asset('r1-25'), options: trueFalse, correctIndex: 1, explanation: '说话 means speak, but the woman is listening to headphones.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '你想坐哪个椅子？', pinyin: 'Nǐ xiǎng zuò nǎge yǐzi?', options: letters(6), correctIndex: 3, explanation: '“Which chair do you want to sit on?” D shows a row of chairs at a meeting table.' },
      { number: 27, text: '王先生在商店买东西呢。', pinyin: 'Wáng xiānsheng zài shāngdiàn mǎi dōngxi ne.', options: letters(6), correctIndex: 1, explanation: '“Mr Wang is shopping in the store.” B shows a man pushing a trolley in a supermarket.' },
      { number: 28, text: '下雨了，天气很冷。', pinyin: 'Xià yǔ le, tiānqì hěn lěng.', options: letters(6), correctIndex: 0, explanation: '“It’s raining and cold.” A shows a woman in a coat under an umbrella.' },
      { number: 29, text: '来，看我这儿，一，二，三，好。', pinyin: 'Lái, kàn wǒ zhèr, yī, èr, sān, hǎo.', options: letters(6), correctIndex: 2, explanation: '“Look over here — one, two, three!” C shows someone taking a photo of a woman.' },
      { number: 30, text: '他昨天去学习开车了。', pinyin: 'Tā zuótiān qù xuéxí kāi chē le.', options: letters(6), correctIndex: 5, explanation: '“He went for a driving lesson yesterday.” F shows a young man driving with an instructor.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('打电话。', 'Dǎ diànhuà.'), word('我没看。', 'Wǒ méi kàn.'), word('桌子上。', 'Zhuōzi shang.'), word('没关系。', 'Méi guānxi.'), word('李小姐的。', 'Lǐ xiǎojiě de.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '那个电影怎么样？', pinyin: 'Nàge diànyǐng zěnmeyàng?', options: letters(6), correctIndex: 1, explanation: '“How was that film?” — “I didn’t see it.” Choose B.' },
      { number: 32, text: '这是谁的电脑？', pinyin: 'Zhè shì shéi de diànnǎo?', options: letters(6), correctIndex: 4, explanation: '“Whose computer is this?” — “Miss Li’s.” Choose E.' },
      { number: 33, text: '对不起，你不喜欢狗？', pinyin: 'Duìbuqǐ, nǐ bù xǐhuan gǒu?', options: letters(6), correctIndex: 3, explanation: '“Sorry, you don’t like dogs?” — “It doesn’t matter.” Choose D.' },
      { number: 34, text: '她在家做什么呢？', pinyin: 'Tā zài jiā zuò shénme ne?', options: letters(6), correctIndex: 0, explanation: '“What is she doing at home?” — “Making a phone call.” Choose A.' },
      { number: 35, text: '爸，我的杯子呢？', pinyin: 'Bà, wǒ de bēizi ne?', options: letters(6), correctIndex: 2, explanation: '“Dad, where’s my cup?” — “On the table.” Choose C.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('里', 'lǐ'), word('能', 'néng'), word('岁', 'suì'), word('名字', 'míngzi'), word('多少', 'duōshao'), word('喜欢', 'xǐhuan')],
    questions: [
      { number: 36, text: '中午我（　）请你吃饭吗？', pinyin: 'Zhōngwǔ wǒ ( ) qǐng nǐ chī fàn ma?', options: letters(6), correctIndex: 1, explanation: '“Can I treat you to lunch?” 能 means can. Choose B.' },
      { number: 37, text: '王老师今年60（　）了。', pinyin: 'Wáng lǎoshī jīnnián liùshí ( ) le.', options: letters(6), correctIndex: 2, explanation: '“Teacher Wang is 60 this year.” 岁 means years old. Choose C.' },
      { number: 38, text: '他和他妈妈都（　）看电视。', pinyin: 'Tā hé tā māma dōu ( ) kàn diànshì.', options: letters(6), correctIndex: 5, explanation: '“He and his mother both like watching TV.” 喜欢 means like. Choose F.' },
      { number: 39, text: '女：我爱吃这个菜，这个菜（　）钱？\n男：17块。', pinyin: 'Nǚ: Wǒ ài chī zhège cài, zhège cài ( ) qián?\nNán: Shíqī kuài.', options: letters(6), correctIndex: 4, explanation: '“How much is this dish?” 多少钱 means how much. Choose E.' },
      { number: 40, text: '男：你在哪儿？我没看见你。\n女：我在饭店（　），我看见你了。', pinyin: 'Nán: Nǐ zài nǎr? Wǒ méi kànjiàn nǐ.\nNǚ: Wǒ zài fàndiàn ( ), wǒ kànjiàn nǐ le.', options: letters(6), correctIndex: 0, explanation: '“I’m inside the restaurant.” 里 means inside. Choose A.' },
    ] },
];

module.exports = { id: 'h11004', addedAt: '2026-11-30T13:02:00+05:45', code: 'H11004', title: 'HSK 1 · H11004', audioUrl: '/hsk1/h11004/listening.mp3', listeningSeconds: 878, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
