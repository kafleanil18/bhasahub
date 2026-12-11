// Questions transcribed from the user-supplied H11331.pdf; answers from H11331答案.pdf;
// listening text from H11331听力材料.pdf; recording H11331.wma supplied by the user, converted to 64 kbps mono MP3 with ffmpeg.
// Pictures are cut out of the booklet for now (see docs/hsk1-papers-batch-2026-11-30.md).
const asset = name => `/hsk1/h11331/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 1, listeningText: '老师和学生', explanation: '老师和学生 means a teacher and a student, but the picture shows a mother holding her baby.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 0, listeningText: '请坐', explanation: '请坐 means please sit down; the man is pulling out a chair for the woman.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 0, listeningText: '不想听', explanation: '不想听 means don’t want to listen; the man has his fingers in his ears.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 0, listeningText: '三个小狗', explanation: '三个小狗 means three puppies; the picture shows three puppies.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 1, listeningText: '在商店', explanation: '在商店 means in a shop, but the girl is studying at her desk.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 2, listeningText: '小王说九号坐飞机来。', explanation: '“Xiao Wang says he’s flying here on the 9th.” C shows a plane.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 0, listeningText: '不客气，来，喝杯热水。', explanation: '“You’re welcome, have a glass of hot water.” A shows a glass of water.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 1, listeningText: '他怎么不高兴？', explanation: '“Why is he unhappy?” B shows a glum young man.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 1, listeningText: '我看见你的名字了。', explanation: '“I can see your name.” B shows a girl pointing at a notice board.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 2, listeningText: '我们四个是好朋友。', explanation: '“The four of us are good friends.” C shows four friends together.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 1, listeningText: '男：女儿呢？\n女：在那儿吃苹果呢。', explanation: '“Where’s our daughter?” — “Over there eating an apple.” B shows a girl eating an apple.' },
      { number: 12, options: letters(6), correctIndex: 4, listeningText: '女：现在几点了？\n男：八点二十。', explanation: '“What time is it?” E shows a man checking his watch.' },
      { number: 13, options: letters(6), correctIndex: 0, listeningText: '男：今天天气不太好。\n女：是，下雨了，有点儿冷。', explanation: '“It’s raining and a bit cold.” A shows a woman with an umbrella and scarf.' },
      { number: 14, options: letters(6), correctIndex: 5, listeningText: '女：你什么时候学会开车了？\n男：上个星期。', explanation: '“When did you learn to drive?” F shows a man waving from the driver’s seat.' },
      { number: 15, options: letters(6), correctIndex: 3, listeningText: '男：你不看电视了？\n女：不看了，我想去睡觉了。', explanation: '“I want to go to bed.” D shows a woman yawning.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('李先生', 'Lǐ xiānsheng'), word('王医生', 'Wáng yīshēng'), word('李小姐', 'Lǐ xiǎojiě')], correctIndex: 2, listeningText: '李小姐写的字很漂亮。\n问：谁的字很漂亮？', explanation: 'Miss Li’s handwriting is beautiful: C.' },
      { number: 17, options: [word('书', 'shū'), word('茶杯', 'chábēi'), word('椅子', 'yǐzi')], correctIndex: 2, listeningText: '对不起，这儿少了三个椅子。\n问：那儿少了什么东西？', explanation: 'Three chairs are missing: C.' },
      { number: 18, options: [word('想家了', 'xiǎng jiā le'), word('吃多了', 'chī duō le'), word('不爱喝水', 'bú ài hē shuǐ')], correctIndex: 0, listeningText: '我来中国六个月了，有点儿想家。\n问：他怎么了？', explanation: 'He is a bit homesick: A.' },
      { number: 19, options: [word('很小', 'hěn xiǎo'), word('太大了', 'tài dà le'), word('很漂亮', 'hěn piàoliang')], correctIndex: 1, listeningText: '后面那个桌子太大了。\n问：那个桌子怎么样？', explanation: 'The table at the back is too big: B.' },
      { number: 20, options: [word('家里', 'jiā li'), word('饭店', 'fàndiàn'), word('电影院', 'diànyǐngyuàn')], correctIndex: 0, listeningText: '我们去买些菜，中午在家里吃。\n问：他们中午在哪儿吃饭？', explanation: 'They will eat lunch at home: A.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '下', pinyin: 'xià', image: asset('r1-21'), options: trueFalse, correctIndex: 1, explanation: '下 means down, but the mother is pointing up.' },
      { number: 22, text: '再见', pinyin: 'zàijiàn', image: asset('r1-22'), options: trueFalse, correctIndex: 1, explanation: '再见 means goodbye, but the man is standing with his arms folded.' },
      { number: 23, text: '七', pinyin: 'qī', image: asset('r1-23'), options: trueFalse, correctIndex: 0, explanation: '七 means seven; there are seven tomatoes.' },
      { number: 24, text: '医生', pinyin: 'yīshēng', image: asset('r1-24'), options: trueFalse, correctIndex: 0, explanation: '医生 means doctor; the woman is a doctor with a mask and stethoscope.' },
      { number: 25, text: '工作', pinyin: 'gōngzuò', image: asset('r1-25'), options: trueFalse, correctIndex: 1, explanation: '工作 means work, but the woman is asleep.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '喂，我15分钟后能回去。', pinyin: 'Wéi, wǒ shíwǔ fēnzhōng hòu néng huíqu.', options: letters(6), correctIndex: 1, explanation: '“Hello, I can be back in 15 minutes.” B shows a man on the phone.' },
      { number: 27, text: '前面怎么这么多人？', pinyin: 'Qiánmiàn zěnme zhème duō rén?', options: letters(6), correctIndex: 3, explanation: '“Why are there so many people ahead?” D shows a crowd of people queuing.' },
      { number: 28, text: '看我这儿，一、二、三。', pinyin: 'Kàn wǒ zhèr, yī, èr, sān.', options: letters(6), correctIndex: 5, explanation: '“Look over here — one, two, three.” F shows a man taking a photo.' },
      { number: 29, text: '没关系，哪个字不会读？', pinyin: 'Méi guānxi, nǎge zì bú huì dú?', options: letters(6), correctIndex: 0, explanation: '“Never mind, which character can’t you read?” A shows a teacher helping a boy read.' },
      { number: 30, text: '米饭做好了，叫爸爸来吃饭。', pinyin: 'Mǐfàn zuò hǎo le, jiào bàba lái chī fàn.', options: letters(6), correctIndex: 2, explanation: '“The rice is ready, call Dad to eat.” C shows a mother and son lifting the lid of a pot.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('学校里。', 'Xuéxiào li.'), word('没有。', 'Méiyǒu.'), word('我妈妈。', 'Wǒ māma.'), word('他是老师。', 'Tā shì lǎoshī.'), word('一岁。', 'Yí suì.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '你先生是做什么的？', pinyin: 'Nǐ xiānsheng shì zuò shénme de?', options: letters(6), correctIndex: 3, explanation: '“What does your husband do?” — “He’s a teacher.” Choose D.' },
      { number: 32, text: '这个小猫多大了？', pinyin: 'Zhège xiǎo māo duō dà le?', options: letters(6), correctIndex: 4, explanation: '“How old is this kitten?” — “One year.” Choose E.' },
      { number: 33, text: '你现在住哪儿？', pinyin: 'Nǐ xiànzài zhù nǎr?', options: letters(6), correctIndex: 0, explanation: '“Where do you live now?” — “At the school.” Choose A.' },
      { number: 34, text: '儿子打电话了吗？', pinyin: 'Érzi dǎ diànhuà le ma?', options: letters(6), correctIndex: 1, explanation: '“Has our son phoned?” — “No.” Choose B.' },
      { number: 35, text: '你明天和谁去买电脑？', pinyin: 'Nǐ míngtiān hé shéi qù mǎi diànnǎo?', options: letters(6), correctIndex: 2, explanation: '“Who are you buying a computer with tomorrow?” — “My mum.” Choose C.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('多少', 'duōshao'), word('和', 'hé'), word('坐', 'zuò'), word('名字', 'míngzi'), word('看', 'kàn'), word('汉语', 'Hànyǔ')],
    questions: [
      { number: 36, text: '这些书都很好，你想（　）哪本？', pinyin: 'Zhèxiē shū dōu hěn hǎo, nǐ xiǎng ( ) nǎ běn?', options: letters(6), correctIndex: 4, explanation: '“These books are all good; which do you want to read?” 看 means read / look. Choose E.' },
      { number: 37, text: '我们（　）出租车回去？', pinyin: 'Wǒmen ( ) chūzūchē huíqu?', options: letters(6), correctIndex: 2, explanation: '“Shall we take a taxi back?” 坐 means ride. Choose C.' },
      { number: 38, text: '她今年16岁，在北京学习（　）。', pinyin: 'Tā jīnnián shíliù suì, zài Běijīng xuéxí ( ).', options: letters(6), correctIndex: 5, explanation: '“She is 16 and studies Chinese in Beijing.” 汉语 means Chinese. Choose F.' },
      { number: 39, text: '女：你昨天上午不在家？\n男：是的，我（　）同学去医院了。', pinyin: 'Nǚ: Nǐ zuótiān shàngwǔ bú zài jiā?\nNán: Shìde, wǒ ( ) tóngxué qù yīyuàn le.', options: letters(6), correctIndex: 1, explanation: '“I went to the hospital with a classmate.” 和 means with. Choose B.' },
      { number: 40, text: '男：这个衣服是（　）钱买的？\n女：95块。', pinyin: 'Nán: Zhège yīfu shì ( ) qián mǎi de?\nNǚ: Jiǔshíwǔ kuài.', options: letters(6), correctIndex: 0, explanation: '“How much did these clothes cost?” 多少钱 means how much. Choose A.' },
    ] },
];

module.exports = { id: 'h11331', addedAt: '2026-11-30T13:13:00+05:45', code: 'H11331', title: 'HSK 1 · H11331', audioUrl: '/hsk1/h11331/listening.mp3', listeningSeconds: 907, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
