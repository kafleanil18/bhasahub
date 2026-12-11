// Questions transcribed from the user-supplied scan 11224试题及答案.pdf (booklet, listening script on pages 11–13 and answer key on page 14; no text layer, read from the page images).
// Recording H11224.mp3 supplied by the user; it is AAC audio, copied byte for byte as listening.m4a.
// Pictures are cut out of the scanned booklet for now (see docs/hsk1-papers-batch-2026-11-30.md).
const asset = name => `/hsk1/h11224/${name}.webp`;
const letters = count => Array.from({ length: count }, (_, i) => ({ text: String.fromCharCode(65 + i) }));
const word = (text, pinyin) => ({ text, pinyin });
const trueFalse = [{ text: '✓ Matches' }, { text: '✕ Does not match' }];

const groups = [
  { id: 'l1', section: 'listening', title: 'Part 1 · Listen & match', instruction: 'Listen to each phrase twice. Does it match the picture?',
    example: '很高兴 (hěn gāoxìng, very happy) matches the smiling woman (✓). 看电影 (kàn diànyǐng, watch a film) does not match the man reading a newspaper (✕).',
    exampleImage: asset('l1-example'), exampleImageAlt: 'Illustrations: a smiling woman with a checkmark and a man reading a newspaper with a cross.',
    questions: [
      { number: 1, image: asset('l1-1'), options: trueFalse, correctIndex: 0, listeningText: '很冷', explanation: '很冷 means very cold; the woman is wrapped up in a thick scarf.' },
      { number: 2, image: asset('l1-2'), options: trueFalse, correctIndex: 1, listeningText: '不喜欢', explanation: '不喜欢 means don’t like, but the woman is hugging her present happily.' },
      { number: 3, image: asset('l1-3'), options: trueFalse, correctIndex: 0, listeningText: '四个人', explanation: '四个人 means four people; four friends are cheering.' },
      { number: 4, image: asset('l1-4'), options: trueFalse, correctIndex: 1, listeningText: '在工作', explanation: '在工作 means working, but the man is asleep on his desk.' },
      { number: 5, image: asset('l1-5'), options: trueFalse, correctIndex: 1, listeningText: '看电视', explanation: '看电视 means watch TV, but the woman is on the phone.' },
    ] },
  { id: 'l2', section: 'listening', title: 'Part 2 · Choose a picture', instruction: 'Listen to each sentence twice. Choose the matching picture: A, B, or C.',
    example: '这是我的书。 (Zhè shì wǒ de shū.) → A · These are my books. B shows a telephone; C shows apples.',
    exampleImage: asset('l2-example'), exampleImageAlt: 'Example illustrations: A books with a checkmark, B a telephone, C apples.',
    questions: [
      { number: 6, image: asset('l2-6'), options: letters(3), correctIndex: 2, listeningText: '下雨了，现在回去？', explanation: '“It’s raining, are you going back now?” C shows a man holding an umbrella.' },
      { number: 7, image: asset('l2-7'), options: letters(3), correctIndex: 0, listeningText: '我在这儿，看见了吗？', explanation: '“I’m here, can you see me?” A shows someone peeking out from behind a wall.' },
      { number: 8, image: asset('l2-8'), options: letters(3), correctIndex: 2, listeningText: '我不想听。', explanation: '“I don’t want to listen.” C shows a man covering his ears.' },
      { number: 9, image: asset('l2-9'), options: letters(3), correctIndex: 2, listeningText: '我儿子今年四岁。', explanation: '“My son is four this year.” C shows a small boy running.' },
      { number: 10, image: asset('l2-10'), options: letters(3), correctIndex: 1, listeningText: '五点多了，他十分钟后能来吗？', explanation: '“It’s after five; can he come in ten minutes?” B shows a clock at just after five.' },
    ] },
  { id: 'l3', section: 'listening', title: 'Part 3 · Match the dialogues', instruction: 'Listen to each dialogue twice. Choose its picture from A–F. Picture C is used in the example.',
    image: asset('l3-pictures'), imageCaption: 'Choices A–F in the original paper order.',
    example: '女：你好！男：你好！很高兴认识你。 (Nǐ hǎo! Hěn gāoxìng rènshi nǐ.) → C · Two people greeting each other.',
    questions: [
      { number: 11, options: letters(6), correctIndex: 0, listeningText: '男：多吃菜，少吃饭。\n女：我爱吃米饭。', explanation: '“Eat more vegetables and less rice.” — “I love rice.” A shows a woman eating from a bowl with chopsticks.' },
      { number: 12, options: letters(6), correctIndex: 4, listeningText: '女：你什么时候来我家看小猫？\n男：星期日怎么样？', explanation: '“When are you coming to see the kitten?” E shows a cat.' },
      { number: 13, options: letters(6), correctIndex: 1, listeningText: '男：喂，你在哪儿？\n女：我在商店买东西。', explanation: '“Hello, where are you?” — “Shopping.” B shows a woman on the phone with shopping bags.' },
      { number: 14, options: letters(6), correctIndex: 3, listeningText: '女：谢谢你请我喝茶。\n男：不客气。', explanation: '“Thank you for the tea.” D shows tea being poured from a teapot.' },
      { number: 15, options: letters(6), correctIndex: 5, listeningText: '男：你怎么这么高兴？\n女：我女儿会说话了，会叫妈妈了。', explanation: '“My daughter can talk now, she can say Mummy.” F shows a mother hugging her baby.' },
    ] },
  { id: 'l4', section: 'listening', title: 'Part 4 · Listen & answer', instruction: 'Listen to each short passage and question twice. Choose the best answer.',
    example: '下午我去商店，我想买一些水果。 (Xiàwǔ wǒ qù shāngdiàn, wǒ xiǎng mǎi yìxiē shuǐguǒ.)\n问：他下午去哪里？ (Tā xiàwǔ qù nǎlǐ?)\nA 商店 (shāngdiàn) ✓ · B 医院 (yīyuàn) · C 学校 (xuéxiào)\nAnswer: A · He is going to the shop to buy fruit.',
    questions: [
      { number: 16, options: [word('睡觉', 'shuìjiào'), word('做菜', 'zuò cài'), word('写字', 'xiě zì')], correctIndex: 0, listeningText: '十二点了，我想睡觉了。\n问：他想做什么？', explanation: 'It’s twelve o’clock and he wants to sleep: A.' },
      { number: 17, options: [word('火车站', 'huǒchēzhàn'), word('飞机上', 'fēijī shang'), word('电影院', 'diànyǐngyuàn')], correctIndex: 1, listeningText: '我和我先生是在飞机上认识的。\n问：他们是在哪儿认识的？', explanation: 'They met on a plane: B.' },
      { number: 18, options: [word('太大', 'tài dà'), word('太小', 'tài xiǎo'), word('很漂亮', 'hěn piàoliang')], correctIndex: 0, listeningText: '这个杯子太大了。\n问：那个杯子怎么样？', explanation: 'The cup is too big: A.' },
      { number: 19, options: [word('爸爸的', 'bàba de'), word('同学的', 'tóngxué de'), word('朋友的', 'péngyou de')], correctIndex: 2, listeningText: '椅子上的衣服是我朋友的。\n问：椅子上的衣服是谁的？', explanation: 'The clothes on the chair are a friend’s: C.' },
      { number: 20, options: [word('3个月', 'sān ge yuè'), word('8个月', 'bā ge yuè'), word('9个月', 'jiǔ ge yuè')], correctIndex: 1, listeningText: '我在这里住了八个月。\n问：他在这儿住了几个月？', explanation: 'He has lived here for eight months: B.' },
    ] },
  { id: 'r1', section: 'reading', title: 'Part 1 · Words & pictures', instruction: 'Does the word match the picture? Choose matches or does not match.',
    example: '电视 (diànshì, television) does not match the laptop (✕). 飞机 (fēijī, airplane) matches the airplane (✓).',
    exampleImage: asset('r1-example'), exampleImageAlt: 'Illustrations: a laptop with a cross and an airplane with a checkmark.',
    questions: [
      { number: 21, text: '五', pinyin: 'wǔ', image: asset('r1-21'), options: trueFalse, correctIndex: 0, explanation: '五 means five; the hand shows five fingers.' },
      { number: 22, text: '苹果', pinyin: 'píngguǒ', image: asset('r1-22'), options: trueFalse, correctIndex: 1, explanation: '苹果 means apple, but the picture shows a watermelon.' },
      { number: 23, text: '坐', pinyin: 'zuò', image: asset('r1-23'), options: trueFalse, correctIndex: 0, explanation: '坐 means sit; the woman is sitting on a chair.' },
      { number: 24, text: '电脑', pinyin: 'diànnǎo', image: asset('r1-24'), options: trueFalse, correctIndex: 1, explanation: '电脑 means computer, but the picture shows two eggs.' },
      { number: 25, text: '好', pinyin: 'hǎo', image: asset('r1-25'), options: trueFalse, correctIndex: 0, explanation: '好 means good; the man is giving a thumbs-up.' },
    ] },
  { id: 'r2', section: 'reading', title: 'Part 2 · Match sentences to pictures', instruction: 'Choose the matching picture from A–F. Picture E is used in the example.',
    image: asset('r2-pictures'), imageCaption: 'Choices A–F in the original paper order. E is the worked example.',
    example: '我很喜欢这本书。 (Wǒ hěn xǐhuan zhè běn shū.) → E · I like this book very much.',
    questions: [
      { number: 26, text: '请在这儿写名字。', pinyin: 'Qǐng zài zhèr xiě míngzi.', options: letters(6), correctIndex: 5, explanation: '“Please write your name here.” F shows a woman signing papers at a desk with a man.' },
      { number: 27, text: '我开车去学校了，再见。', pinyin: 'Wǒ kāi chē qù xuéxiào le, zàijiàn.', options: letters(6), correctIndex: 0, explanation: '“I’m driving to school, goodbye.” A shows a woman in a car.' },
      { number: 28, text: '这些小狗都是你的？', pinyin: 'Zhèxiē xiǎo gǒu dōu shì nǐ de?', options: letters(6), correctIndex: 3, explanation: '“Are all these puppies yours?” D shows someone holding a box of puppies.' },
      { number: 29, text: '我买了些水果，在桌子上。', pinyin: 'Wǒ mǎile xiē shuǐguǒ, zài zhuōzi shang.', options: letters(6), correctIndex: 2, explanation: '“I bought some fruit; it’s on the table.” C shows fruit on a table.' },
      { number: 30, text: '一块钱？对不起，我没有。', pinyin: 'Yí kuài qián? Duìbuqǐ, wǒ méiyǒu.', options: letters(6), correctIndex: 1, explanation: '“One yuan? Sorry, I don’t have it.” B shows a woman looking into her purse.' },
    ] },
  { id: 'r3', section: 'reading', title: 'Part 3 · Match questions & replies', instruction: 'Choose the reply that best completes each exchange. Reply F is used in the example.',
    example: '你喝水吗？ (Nǐ hē shuǐ ma?) → F · 好的，谢谢！ (Hǎo de, xièxie!)',
    choices: [word('学习汉语。', 'Xuéxí Hànyǔ.'), word('67个。', 'Liùshíqī ge.'), word('很热。', 'Hěn rè.'), word('坐出租车。', 'Zuò chūzūchē.'), word('我的学生。', 'Wǒ de xuésheng.'), word('好的，谢谢！', 'Hǎo de, xièxie!')],
    questions: [
      { number: 31, text: '你和谁打电话呢？', pinyin: 'Nǐ hé shéi dǎ diànhuà ne?', options: letters(6), correctIndex: 4, explanation: '“Who are you on the phone with?” — “My student.” Choose E.' },
      { number: 32, text: '她去北京做什么？', pinyin: 'Tā qù Běijīng zuò shénme?', options: letters(6), correctIndex: 0, explanation: '“What is she going to Beijing for?” — “To study Chinese.” Choose A.' },
      { number: 33, text: '你们医院有多少医生？', pinyin: 'Nǐmen yīyuàn yǒu duōshao yīshēng?', options: letters(6), correctIndex: 1, explanation: '“How many doctors does your hospital have?” — “67.” Choose B.' },
      { number: 34, text: '那儿天气怎么样？', pinyin: 'Nàr tiānqì zěnmeyàng?', options: letters(6), correctIndex: 2, explanation: '“What’s the weather like there?” — “Very hot.” Choose C.' },
      { number: 35, text: '你昨天是怎么回家的？', pinyin: 'Nǐ zuótiān shì zěnme huí jiā de?', options: letters(6), correctIndex: 3, explanation: '“How did you get home yesterday?” — “By taxi.” Choose D.' },
    ] },
  { id: 'r4', section: 'reading', title: 'Part 4 · Fill in the missing word', instruction: 'Choose a word from A–F to fill each blank. Word D is used in the example.',
    example: '你叫什么（D）？ (Nǐ jiào shénme míngzi?) · D = 名字 (míngzi, name)',
    choices: [word('做', 'zuò'), word('哪', 'nǎ'), word('个', 'gè'), word('名字', 'míngzi'), word('本', 'běn'), word('中国', 'Zhōngguó')],
    questions: [
      { number: 36, text: '中午不（　）饭了，我们去饭馆儿吃。', pinyin: 'Zhōngwǔ bú ( ) fàn le, wǒmen qù fànguǎnr chī.', options: letters(6), correctIndex: 0, explanation: '“Let’s not cook lunch; we’ll eat at a restaurant.” 做饭 means cook. Choose A.' },
      { number: 37, text: '老师，这（　）字我不会读。', pinyin: 'Lǎoshī, zhè ( ) zì wǒ bú huì dú.', options: letters(6), correctIndex: 2, explanation: '“Teacher, I can’t read this character.” 这个 means this. Choose C.' },
      { number: 38, text: '钱小姐说，她明天上午回（　）。', pinyin: 'Qián xiǎojiě shuō, tā míngtiān shàngwǔ huí ( ).', options: letters(6), correctIndex: 5, explanation: '“Miss Qian says she’s going back to China tomorrow morning.” Choose F.' },
      { number: 39, text: '女：你是（　）年来这儿的？\n男：2003年。', pinyin: 'Nǚ: Nǐ shì ( ) nián lái zhèr de?\nNán: Èr líng líng sān nián.', options: letters(6), correctIndex: 1, explanation: '“Which year did you come here?” 哪年 means which year. Choose B.' },
      { number: 40, text: '男：这儿没有那（　）书。\n女：没关系，我们去前面那家看一下。', pinyin: 'Nán: Zhèr méiyǒu nà ( ) shū.\nNǚ: Méi guānxi, wǒmen qù qiánmiàn nà jiā kàn yíxià.', options: letters(6), correctIndex: 4, explanation: '“They don’t have that book here.” 本 is the measure word for books. Choose E.' },
    ] },
];

module.exports = { id: 'h11224', addedAt: '2026-11-30T13:14:00+05:45', code: 'H11224', title: 'HSK 1 · H11224', audioUrl: '/hsk1/h11224/listening.m4a', listeningSeconds: 918, transferSeconds: 180, readingSeconds: 1020,
  // Hidden from students until the cut-out pictures are replaced with new illustrations; staff can
  // preview and publish it under Manage tests.
  publishedByDefault: false, groups };
