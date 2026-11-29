// HSK 2 conversation lessons: one per lesson of HSK Standard Course 2, using that lesson's title,
// new words and grammar points. The dialogues are original BhashaHub material.
const words = (items) => items.map(([chinese, pinyin, type, meaning]) => ({ chinese, pinyin, type, meaning }));
const turn = (speaker, chinese, pinyin, english) => ({ speaker, chinese, pinyin, english });
const exchange = (number, title, tone, ...turns) => ({ number, title, tone, turns });
const lesson = (number, fields) => ({ id: `hsk2-lesson-${number}`, number: String(number).padStart(2, '0'), level: 2, ...fields });

export const hsk2Lessons = [
  lesson(1, {
    title: '九月去北京旅游最好', subtitle: 'September is the best time to visit Beijing', topic: 'Travel & favorites',
    image: '/images/conversation-hello-greeting.png', imageAlt: 'Two friends greeting each other in a garden courtyard',
    caption: 'Planning a trip · 去旅游', kicker: 'TRAVEL & FAVORITES', heroTitle: 'Say what you like best.',
    intro: 'Plan a trip, talk about your favorite sport, and say a rough age with 多.',
    exchanges: [
      exchange('01', 'Plan a trip', 'hello', turn('A', '我们要去北京旅游，你觉得几月去最好？', 'Wǒmen yào qù Běijīng lǚyóu, nǐ juéde jǐ yuè qù zuì hǎo?', 'We want to travel to Beijing. Which month do you think is best?'), turn('B', '我觉得九月最好。', 'Wǒ juéde jiǔ yuè zuì hǎo.', 'I think September is best.'), turn('A', '为什么？', 'Wèi shénme?', 'Why?'), turn('B', '九月的北京不冷也不热。', 'Jiǔ yuè de Běijīng bù lěng yě bú rè.', 'Beijing in September is neither cold nor hot.')),
      exchange('02', 'Talk about sports', 'polite', turn('A', '你最喜欢什么运动？', 'Nǐ zuì xǐhuan shénme yùndòng?', 'What sport do you like best?'), turn('B', '我最喜欢踢足球。你呢？', 'Wǒ zuì xǐhuan tī zúqiú. Nǐ ne?', 'I like football best. And you?'), turn('A', '我也喜欢。明天我们一起去踢吧！', 'Wǒ yě xǐhuan. Míngtiān wǒmen yìqǐ qù tī ba!', 'Me too. Let’s go and play together tomorrow!')),
      exchange('03', 'Talk about a new pet', 'sorry', turn('A', '这是你的新猫吗？它叫什么名字？', 'Zhè shì nǐ de xīn māo ma? Tā jiào shénme míngzi?', 'Is this your new cat? What’s its name?'), turn('B', '它叫小白，两岁多了。', 'Tā jiào Xiǎobái, liǎng suì duō le.', 'Its name is Xiaobai. It’s a little over two.'), turn('A', '它的眼睛很漂亮！', 'Tā de yǎnjing hěn piàoliang!', 'Its eyes are very pretty!')),
    ],
    words: words([
      ['旅游', 'lǚyóu', 'verb', 'to travel'], ['觉得', 'juéde', 'verb', 'to think; to feel'], ['最', 'zuì', 'adverb', 'most'], ['为什么', 'wèi shénme', 'pronoun', 'why'], ['也', 'yě', 'adverb', 'also; too'], ['运动', 'yùndòng', 'noun', 'sport; exercise'], ['踢足球', 'tī zúqiú', 'phrase', 'to play football'], ['一起', 'yìqǐ', 'adverb', 'together'], ['要', 'yào', 'auxiliary verb', 'to want to'], ['新', 'xīn', 'adjective', 'new'], ['它', 'tā', 'pronoun', 'it'], ['眼睛', 'yǎnjing', 'noun', 'eye'],
    ]),
  }),
  lesson(2, {
    title: '我每天六点起床', subtitle: 'I get up at six every day', topic: 'Daily routine & health',
    image: '/images/conversation-lesson-09.png', imageAlt: 'A doctor talking with a patient in a bright hospital corridor',
    caption: 'Staying healthy · 身体健康', kicker: 'DAILY ROUTINE', heroTitle: 'Talk about your day and your health.',
    intro: 'Describe your morning routine, check on a sick friend with 是不是, and ask how tall someone is.',
    exchanges: [
      exchange('01', 'Talk about your morning', 'hello', turn('A', '你每天几点起床？', 'Nǐ měi tiān jǐ diǎn qǐchuáng?', 'What time do you get up every day?'), turn('B', '我每天早上六点起床，起床以后去跑步。', 'Wǒ měi tiān zǎoshang liù diǎn qǐchuáng, qǐchuáng yǐhòu qù pǎobù.', 'I get up at six every morning and go running afterwards.'), turn('A', '你是不是每天都跑步？', 'Nǐ shì bu shì měi tiān dōu pǎobù?', 'You run every day, right?'), turn('B', '是的，我很喜欢跑步。', 'Shì de, wǒ hěn xǐhuan pǎobù.', 'Yes, I really like running.')),
      exchange('02', 'Check on a sick friend', 'polite', turn('A', '你生病了，是不是？', 'Nǐ shēngbìng le, shì bu shì?', 'You’re ill, aren’t you?'), turn('B', '是，我今天吃药了，在家休息。', 'Shì, wǒ jīntiān chī yào le, zài jiā xiūxi.', 'Yes. I took some medicine today and I’m resting at home.'), turn('A', '身体怎么样了？', 'Shēntǐ zěnmeyàng le?', 'How are you feeling now?'), turn('B', '好多了，谢谢你。', 'Hǎo duō le, xièxie nǐ.', 'Much better, thank you.')),
      exchange('03', 'Ask how tall someone is', 'sorry', turn('A', '你儿子多高？', 'Nǐ érzi duō gāo?', 'How tall is your son?'), turn('B', '他一米八，很高。', 'Tā yì mǐ bā, hěn gāo.', 'He’s one meter eighty. Very tall.'), turn('A', '他工作忙吗？有时间运动吗？', 'Tā gōngzuò máng ma? Yǒu shíjiān yùndòng ma?', 'Is he busy at work? Does he have time to exercise?'), turn('B', '他很忙，没有时间。', 'Tā hěn máng, méiyǒu shíjiān.', 'He’s very busy and has no time.')),
    ],
    words: words([
      ['每', 'měi', 'pronoun', 'every; each'], ['早上', 'zǎoshang', 'noun', 'morning'], ['起床', 'qǐchuáng', 'verb', 'to get up'], ['跑步', 'pǎobù', 'verb', 'to run; to jog'], ['生病', 'shēngbìng', 'verb', 'to get sick'], ['药', 'yào', 'noun', 'medicine'], ['休息', 'xiūxi', 'verb', 'to rest'], ['身体', 'shēntǐ', 'noun', 'body; health'], ['高', 'gāo', 'adjective', 'tall; high'], ['忙', 'máng', 'adjective', 'busy'], ['时间', 'shíjiān', 'noun', 'time'],
    ]),
  }),
  lesson(3, {
    title: '左边那个红色的是我的', subtitle: 'The red one on the left is mine', topic: 'Things & colors',
    image: '/images/conversation-lesson-08.png', imageAlt: 'Two friends looking at a menu together in a teahouse',
    caption: 'A little gift · 送礼物', kicker: 'THINGS & COLORS', heroTitle: 'Say which one is yours.',
    intro: 'Point out which thing belongs to whom, give a gift, and react with 真.',
    exchanges: [
      exchange('01', 'Say which bag is yours', 'hello', turn('A', '这两个包，哪个是你的？', 'Zhè liǎng ge bāo, nǎge shì nǐ de?', 'Which of these two bags is yours?'), turn('B', '旁边那个红的是我的。', 'Pángbiān nàge hóng de shì wǒ de.', 'The red one next to it is mine.'), turn('A', '那这个呢？', 'Nà zhège ne?', 'What about this one?'), turn('B', '这个是我丈夫的。', 'Zhège shì wǒ zhàngfu de.', 'This one is my husband’s.')),
      exchange('02', 'Give a gift', 'polite', turn('A', '这是送你的手表，你看一下。', 'Zhè shì sòng nǐ de shǒubiǎo, nǐ kàn yíxià.', 'This watch is a gift for you. Take a look.'), turn('B', '真漂亮！我很喜欢这个颜色。', 'Zhēn piàoliang! Wǒ hěn xǐhuan zhège yánsè.', 'It’s really pretty! I love this color.'), turn('A', '我也觉得这个颜色很好看。', 'Wǒ yě juéde zhège yánsè hěn hǎokàn.', 'I think this color looks great too.')),
      exchange('03', 'Ask about the price', 'sorry', turn('A', '这块手表多少钱？', 'Zhè kuài shǒubiǎo duōshao qián?', 'How much is this watch?'), turn('B', '两千多块。', 'Liǎng qiān duō kuài.', 'A little over two thousand yuan.'), turn('A', '两千多？我看一下别的。', 'Liǎng qiān duō? Wǒ kàn yíxià bié de.', 'Over two thousand? I’ll have a look at some others.')),
    ],
    words: words([
      ['旁边', 'pángbiān', 'noun', 'beside; next to'], ['红', 'hóng', 'adjective', 'red'], ['丈夫', 'zhàngfu', 'noun', 'husband'], ['送', 'sòng', 'verb', 'to give (as a gift)'], ['手表', 'shǒubiǎo', 'noun', 'wristwatch'], ['一下', 'yíxià', 'measure word', 'briefly; a bit (after a verb)'], ['真', 'zhēn', 'adverb', 'really'], ['颜色', 'yánsè', 'noun', 'color'], ['千', 'qiān', 'numeral', 'thousand'],
    ]),
  }),
  lesson(4, {
    title: '这个工作是他帮我介绍的', subtitle: 'He recommended me for this job', topic: 'Work & birthdays',
    image: '/images/conversation-introductions.png', imageAlt: 'Two adults chatting warmly in a bright room',
    caption: 'Good news · 好消息', kicker: 'WORK & BIRTHDAYS', heroTitle: 'Say who did it and when.',
    intro: 'Talk about a new job, plan a birthday gift, and say who told you with 是……的.',
    exchanges: [
      exchange('01', 'Talk about a new job', 'hello', turn('A', '听说你有新工作了？', 'Tīngshuō nǐ yǒu xīn gōngzuò le?', 'I heard you have a new job?'), turn('B', '是的，这个工作是我朋友帮我介绍的。', 'Shì de, zhège gōngzuò shì wǒ péngyou bāng wǒ jièshào de.', 'Yes. It was a friend who recommended me for it.'), turn('A', '你什么时候开始工作？', 'Nǐ shénme shíhou kāishǐ gōngzuò?', 'When do you start?'), turn('B', '我已经开始工作了。', 'Wǒ yǐjīng kāishǐ gōngzuò le.', 'I’ve already started.')),
      exchange('02', 'Plan a birthday gift', 'polite', turn('A', '明天是小王的生日，我们送她什么？', 'Míngtiān shì Xiǎo Wáng de shēngrì, wǒmen sòng tā shénme?', 'Tomorrow is Xiao Wang’s birthday. What shall we give her?'), turn('B', '她非常喜欢看书，送她一本书吧。', 'Tā fēicháng xǐhuan kàn shū, sòng tā yì běn shū ba.', 'She loves reading. Let’s give her a book.'), turn('A', '好，晚上吃饭的时候给她。', 'Hǎo, wǎnshang chī fàn de shíhou gěi tā.', 'Good. Let’s give it to her at dinner tonight.')),
      exchange('03', 'Wish someone a happy birthday', 'sorry', turn('A', '生日快乐！这是给你的。', 'Shēngrì kuàilè! Zhè shì gěi nǐ de.', 'Happy birthday! This is for you.'), turn('B', '谢谢！你怎么知道今天是我的生日？', 'Xièxie! Nǐ zěnme zhīdào jīntiān shì wǒ de shēngrì?', 'Thank you! How did you know it’s my birthday today?'), turn('A', '是你朋友告诉我的。', 'Shì nǐ péngyou gàosu wǒ de.', 'It was your friend who told me.')),
    ],
    words: words([
      ['帮', 'bāng', 'verb', 'to help'], ['介绍', 'jièshào', 'verb', 'to introduce; to recommend'], ['开始', 'kāishǐ', 'verb', 'to begin'], ['已经', 'yǐjīng', 'adverb', 'already'], ['生日', 'shēngrì', 'noun', 'birthday'], ['非常', 'fēicháng', 'adverb', 'extremely; very'], ['晚上', 'wǎnshang', 'noun', 'evening'], ['的时候', 'de shíhou', 'phrase', 'when; at the time of'], ['给', 'gěi', 'verb', 'to give; for'], ['快乐', 'kuàilè', 'adjective', 'happy'],
    ]),
  }),
  lesson(5, {
    title: '就买这件吧', subtitle: 'Take this one', topic: 'Shopping & decisions',
    image: '/images/conversation-lesson-14.png', imageAlt: 'A shopper choosing fruit at a street market with shopping bags',
    caption: 'Making a choice · 做决定', kicker: 'SHOPPING & DECISIONS', heroTitle: 'Make a quick decision.',
    intro: 'Choose clothes, decide where to eat, and say something is “a bit” too much with 有点儿.',
    exchanges: [
      exchange('01', 'Choose clothes', 'hello', turn('A', '这件衣服怎么样？', 'Zhè jiàn yīfu zěnmeyàng?', 'How about this piece of clothing?'), turn('B', '颜色还可以，就是有点儿大。', 'Yánsè hái kěyǐ, jiùshì yǒudiǎnr dà.', 'The color’s okay. It’s just a bit big.'), turn('A', '那这件呢？', 'Nà zhè jiàn ne?', 'Then what about this one?'), turn('B', '这件不错，就买这件吧。', 'Zhè jiàn búcuò, jiù mǎi zhè jiàn ba.', 'This one’s nice. Let’s just buy this one.')),
      exchange('02', 'Decide where to eat', 'polite', turn('A', '晚上我们去外面吃吗？', 'Wǎnshang wǒmen qù wàimiàn chī ma?', 'Shall we eat out tonight?'), turn('B', '我有点儿累，就在家吃吧。我准备做鱼。', 'Wǒ yǒudiǎnr lèi, jiù zài jiā chī ba. Wǒ zhǔnbèi zuò yú.', 'I’m a bit tired, so let’s just eat at home. I’m planning to cook fish.'), turn('A', '好啊，你做的鱼最好吃！', 'Hǎo a, nǐ zuò de yú zuì hǎochī!', 'Great, your fish is the best!')),
      exchange('03', 'Talk about an exam', 'sorry', turn('A', '昨天的考试怎么样？', 'Zuótiān de kǎoshì zěnmeyàng?', 'How was yesterday’s exam?'), turn('B', '还好，就是时间有点儿少。', 'Hái hǎo, jiùshì shíjiān yǒudiǎnr shǎo.', 'Not bad. There just wasn’t quite enough time.'), turn('A', '考完了，我们去喝杯咖啡吧！', 'Kǎo wán le, wǒmen qù hē bēi kāfēi ba!', 'The exam’s over. Let’s go and get a coffee!')),
    ],
    words: words([
      ['件', 'jiàn', 'measure word', 'measure word for clothes'], ['还', 'hái', 'adverb', 'fairly; passably'], ['可以', 'kěyǐ', 'adjective', 'not bad; okay'], ['有点儿', 'yǒudiǎnr', 'adverb', 'a bit (usually negative)'], ['不错', 'búcuò', 'adjective', 'pretty good'], ['就', 'jiù', 'adverb', 'then; just'], ['吧', 'ba', 'particle', 'used for suggestions'], ['外面', 'wàimiàn', 'noun', 'outside'], ['准备', 'zhǔnbèi', 'verb', 'to plan to; to prepare'], ['鱼', 'yú', 'noun', 'fish'], ['考试', 'kǎoshì', 'noun', 'exam'], ['咖啡', 'kāfēi', 'noun', 'coffee'],
    ]),
  }),
  lesson(6, {
    title: '你怎么不吃了', subtitle: 'Why don’t you eat more?', topic: 'Food & reasons',
    image: '/images/conversation-lesson-06.png', imageAlt: 'Two people preparing fresh vegetables in a home kitchen',
    caption: 'At the table · 在饭桌上', kicker: 'FOOD & REASONS', heroTitle: 'Ask “how come?” and give a reason.',
    intro: 'Ask why someone stopped eating, explain a reason with 因为……所以, and talk about sports.',
    exchanges: [
      exchange('01', 'Ask why someone stopped eating', 'hello', turn('A', '你怎么不吃了？不好吃吗？', 'Nǐ zěnme bù chī le? Bù hǎochī ma?', 'How come you’ve stopped eating? Isn’t it tasty?'), turn('B', '很好吃，我已经吃了很多羊肉了。', 'Hěn hǎochī, wǒ yǐjīng chī le hěn duō yángròu le.', 'It’s delicious. I’ve already eaten a lot of lamb.')),
      exchange('02', 'Explain a reason', 'polite', turn('A', '你今天怎么没开车？', 'Nǐ jīntiān zěnme méi kāi chē?', 'How come you didn’t drive today?'), turn('B', '因为今天天气很好，所以我走路来公司了。', 'Yīnwèi jīntiān tiānqì hěn hǎo, suǒyǐ wǒ zǒulù lái gōngsī le.', 'Because the weather is lovely today, I walked to the office.')),
      exchange('03', 'Talk about sports', 'sorry', turn('A', '你姐姐喜欢什么运动？', 'Nǐ jiějie xǐhuan shénme yùndòng?', 'What sport does your older sister like?'), turn('B', '她喜欢游泳，天天都去。', 'Tā xǐhuan yóuyǒng, tiāntiān dōu qù.', 'She likes swimming. She goes every day.'), turn('A', '我和哥哥喜欢打篮球。', 'Wǒ hé gēge xǐhuan dǎ lánqiú.', 'My older brother and I like playing basketball.')),
    ],
    words: words([
      ['怎么', 'zěnme', 'pronoun', 'how come; why'], ['好吃', 'hǎochī', 'adjective', 'delicious'], ['羊肉', 'yángròu', 'noun', 'lamb; mutton'], ['因为', 'yīnwèi', 'conjunction', 'because'], ['所以', 'suǒyǐ', 'conjunction', 'so; therefore'], ['姐姐', 'jiějie', 'noun', 'older sister'], ['游泳', 'yóuyǒng', 'verb', 'to swim'], ['天天', 'tiāntiān', 'adverb', 'every day'], ['打篮球', 'dǎ lánqiú', 'phrase', 'to play basketball'],
    ]),
  }),
  lesson(7, {
    title: '你家离公司远吗', subtitle: 'Do you live far from your company?', topic: 'Distance & commuting',
    image: '/images/conversation-lesson-11.png', imageAlt: 'A family chatting at home beside a wall clock',
    caption: 'Getting there · 上下班', kicker: 'DISTANCE & COMMUTING', heroTitle: 'Talk about how far and how long.',
    intro: 'Ask how far a place is with 离, say something is quick with 就, and say someone is still at work.',
    exchanges: [
      exchange('01', 'Ask about the commute', 'hello', turn('A', '你家离公司远吗？', 'Nǐ jiā lí gōngsī yuǎn ma?', 'Is your home far from the office?'), turn('B', '不太远，坐公共汽车二十分钟就到了。', 'Bú tài yuǎn, zuò gōnggòng qìchē èrshí fēnzhōng jiù dào le.', 'Not too far. It only takes twenty minutes by bus.'), turn('A', '真快！我家离公司很远，要一个多小时呢。', 'Zhēn kuài! Wǒ jiā lí gōngsī hěn yuǎn, yào yí ge duō xiǎoshí ne.', 'That’s quick! My home is a long way from the office. It takes over an hour!')),
      exchange('02', 'Say someone is still at work', 'polite', turn('A', '九点了，你丈夫怎么还没回家？', 'Jiǔ diǎn le, nǐ zhàngfu zěnme hái méi huí jiā?', 'It’s nine o’clock. How come your husband isn’t home yet?'), turn('B', '他还在公司工作呢。', 'Tā hái zài gōngsī gōngzuò ne.', 'He’s still working at the office.')),
      exchange('03', 'Ask the way to the airport', 'sorry', turn('A', '请问，机场离这儿远吗？', 'Qǐngwèn, jīchǎng lí zhèr yuǎn ma?', 'Excuse me, is the airport far from here?'), turn('B', '很远。走路太慢了，你坐出租车吧。', 'Hěn yuǎn. Zǒulù tài màn le, nǐ zuò chūzūchē ba.', 'Very far. Walking is too slow. Take a taxi.'), turn('A', '好的，谢谢！', 'Hǎo de, xièxie!', 'Okay, thanks!')),
    ],
    words: words([
      ['离', 'lí', 'verb', 'to be away from'], ['公司', 'gōngsī', 'noun', 'company; office'], ['远', 'yuǎn', 'adjective', 'far'], ['公共汽车', 'gōnggòng qìchē', 'noun', 'bus'], ['到', 'dào', 'verb', 'to arrive'], ['快', 'kuài', 'adjective', 'fast; quick'], ['小时', 'xiǎoshí', 'noun', 'hour'], ['还', 'hái', 'adverb', 'still'], ['机场', 'jīchǎng', 'noun', 'airport'], ['走', 'zǒu', 'verb', 'to walk'], ['慢', 'màn', 'adjective', 'slow'],
    ]),
  }),
  lesson(8, {
    title: '让我想想再告诉你', subtitle: 'Let me think about it and I’ll tell you later', topic: 'Requests & plans',
    image: '/images/conversation-lesson-13.png', imageAlt: 'A chef showing a woman how to cook in a restaurant kitchen',
    caption: 'Making plans · 商量一下', kicker: 'REQUESTS & PLANS', heroTitle: 'Ask politely and make plans.',
    intro: 'Order in a restaurant, suggest a plan with ……好吗, and use 再 for later.',
    exchanges: [
      exchange('01', 'Order in a restaurant', 'hello', turn('A', '服务员，我们要两碗面条。', 'Fúwùyuán, wǒmen yào liǎng wǎn miàntiáo.', 'Waiter, we’d like two bowls of noodles.'), turn('B', '好的，请等一下。还要别的吗？', 'Hǎo de, qǐng děng yíxià. Hái yào bié de ma?', 'Sure, please wait a moment. Anything else?'), turn('A', '让我想想再告诉你。', 'Ràng wǒ xiǎngxiang zài gàosu nǐ.', 'Let me think about it and I’ll tell you.')),
      exchange('02', 'Suggest another day', 'polite', turn('A', '明天我们一起去买衣服，好吗？', 'Míngtiān wǒmen yìqǐ qù mǎi yīfu, hǎo ma?', 'Let’s go clothes shopping tomorrow, okay?'), turn('B', '明天我有事情，后天再去，好吗？', 'Míngtiān wǒ yǒu shìqing, hòutiān zài qù, hǎo ma?', 'I’ve got something on tomorrow. Let’s go the day after, okay?'), turn('A', '好的。', 'Hǎo de.', 'Okay.')),
      exchange('03', 'Choose a color', 'sorry', turn('A', '你看看，白的好还是黑的好？', 'Nǐ kànkan, bái de hǎo háishi hēi de hǎo?', 'Have a look. Is the white one better or the black one?'), turn('B', '我觉得白的好看，但是有点儿贵。', 'Wǒ juéde bái de hǎokàn, dànshì yǒudiǎnr guì.', 'I think the white one looks nice, but it’s a bit expensive.')),
    ],
    words: words([
      ['服务员', 'fúwùyuán', 'noun', 'waiter; attendant'], ['面条', 'miàntiáo', 'noun', 'noodles'], ['等', 'děng', 'verb', 'to wait'], ['让', 'ràng', 'verb', 'to let; to ask (someone to do)'], ['再', 'zài', 'adverb', 'then; again'], ['告诉', 'gàosu', 'verb', 'to tell'], ['事情', 'shìqing', 'noun', 'matter; thing to do'], ['白', 'bái', 'adjective', 'white'], ['黑', 'hēi', 'adjective', 'black'], ['贵', 'guì', 'adjective', 'expensive'],
    ]),
  }),
  lesson(9, {
    title: '题太多，我没做完', subtitle: 'There were too many questions; I didn’t finish', topic: 'Study & results',
    image: '/images/conversation-lesson-07.png', imageAlt: 'A student thinking at her desk beside a calendar and books',
    caption: 'After the test · 考试以后', kicker: 'STUDY & RESULTS', heroTitle: 'Say how an action turned out.',
    intro: 'Talk about finishing a test, understanding the teacher, and when you started a hobby with 从.',
    exchanges: [
      exchange('01', 'Talk about a test', 'hello', turn('A', '今天的考试你做完了吗？', 'Jīntiān de kǎoshì nǐ zuò wán le ma?', 'Did you finish today’s test?'), turn('B', '没做完，题太多了。', 'Méi zuò wán, tí tài duō le.', 'No, there were too many questions.'), turn('A', '第一题你做对了吗？', 'Dì yī tí nǐ zuò duì le ma?', 'Did you get the first question right?'), turn('B', '我觉得我做错了。', 'Wǒ juéde wǒ zuò cuò le.', 'I think I got it wrong.')),
      exchange('02', 'Check that you understood', 'polite', turn('A', '老师说的话，你听懂了吗？', 'Lǎoshī shuō de huà, nǐ tīng dǒng le ma?', 'Did you understand what the teacher said?'), turn('B', '听懂了。我有一个问题想问你。', 'Tīng dǒng le. Wǒ yǒu yí ge wèntí xiǎng wèn nǐ.', 'Yes. I have a question I’d like to ask you.')),
      exchange('03', 'Talk about a hobby', 'sorry', turn('A', '你从什么时候开始学跳舞？', 'Nǐ cóng shénme shíhou kāishǐ xué tiàowǔ?', 'When did you start learning to dance?'), turn('B', '我从七岁开始学，希望以后能当老师。', 'Wǒ cóng qī suì kāishǐ xué, xīwàng yǐhòu néng dāng lǎoshī.', 'I started at seven. I hope to become a teacher one day.')),
    ],
    words: words([
      ['完', 'wán', 'verb', 'to finish'], ['题', 'tí', 'noun', 'question (on a test)'], ['第一', 'dì yī', 'numeral', 'first'], ['错', 'cuò', 'adjective', 'wrong'], ['懂', 'dǒng', 'verb', 'to understand'], ['问题', 'wèntí', 'noun', 'question; problem'], ['从', 'cóng', 'preposition', 'from'], ['跳舞', 'tiàowǔ', 'verb', 'to dance'], ['希望', 'xīwàng', 'verb', 'to hope'],
    ]),
  }),
  lesson(10, {
    title: '别找了，手机在桌子上呢', subtitle: 'Stop looking; your phone is on the desk', topic: 'Things at home',
    image: '/images/conversation-lesson-10.png', imageAlt: 'Two people talking at a table in a library',
    caption: 'Where is it? · 在哪儿呢', kicker: 'THINGS AT HOME', heroTitle: 'Tell someone to stop or not to.',
    intro: 'Find a lost phone, give advice with 不要……了 and 对, and offer to help.',
    exchanges: [
      exchange('01', 'Look for a phone', 'hello', turn('A', '我的手机呢？你看见了吗？', 'Wǒ de shǒujī ne? Nǐ kànjiàn le ma?', 'Where’s my phone? Have you seen it?'), turn('B', '别找了，它在你的书下面呢。', 'Bié zhǎo le, tā zài nǐ de shū xiàmiàn ne.', 'Stop looking. It’s under your book.')),
      exchange('02', 'Give some advice', 'polite', turn('A', '不要每天喝咖啡了，对身体不好。', 'Bú yào měi tiān hē kāfēi le, duì shēntǐ bù hǎo.', 'Stop drinking coffee every day. It’s not good for you.'), turn('B', '好，我以后多喝牛奶。', 'Hǎo, wǒ yǐhòu duō hē niúnǎi.', 'Okay, I’ll drink more milk from now on.')),
      exchange('03', 'Offer to help', 'sorry', turn('A', '你正在洗西瓜吗？我来帮你。', 'Nǐ zhèngzài xǐ xīguā ma? Wǒ lái bāng nǐ.', 'Are you washing the watermelon? Let me help you.'), turn('B', '谢谢！你帮我买几个鸡蛋，好吗？', 'Xièxie! Nǐ bāng wǒ mǎi jǐ ge jīdàn, hǎo ma?', 'Thanks! Could you buy a few eggs for me?'), turn('A', '没问题，我现在就去。', 'Méi wèntí, wǒ xiànzài jiù qù.', 'No problem. I’ll go right now.')),
    ],
    words: words([
      ['手机', 'shǒujī', 'noun', 'mobile phone'], ['别', 'bié', 'adverb', 'don’t'], ['找', 'zhǎo', 'verb', 'to look for'], ['不要', 'bú yào', 'adverb', 'don’t'], ['对', 'duì', 'preposition', 'to; for'], ['牛奶', 'niúnǎi', 'noun', 'milk'], ['正在', 'zhèngzài', 'adverb', 'in the middle of (doing)'], ['洗', 'xǐ', 'verb', 'to wash'], ['西瓜', 'xīguā', 'noun', 'watermelon'], ['帮', 'bāng', 'verb', 'to help'], ['鸡蛋', 'jīdàn', 'noun', 'egg'],
    ]),
  }),
  lesson(11, {
    title: '他比我大三岁', subtitle: 'He is three years older than me', topic: 'Family & comparisons',
    image: '/images/conversation-lesson-05.png', imageAlt: 'A smiling family of three sitting together at home',
    caption: 'Family ties · 一家人', kicker: 'FAMILY & COMPARISONS', heroTitle: 'Compare people and things.',
    intro: 'Describe someone by what they are doing, compare with 比, and guess with 可能.',
    exchanges: [
      exchange('01', 'Compare ages', 'hello', turn('A', '那个唱歌的男孩子是谁？', 'Nàge chàng gē de nán háizi shì shéi?', 'Who’s the boy who is singing?'), turn('B', '是我哥哥，他比我大三岁。', 'Shì wǒ gēge, tā bǐ wǒ dà sān suì.', 'That’s my older brother. He’s three years older than me.')),
      exchange('02', 'Compare prices', 'polite', turn('A', '这家店的水果比那家便宜。', 'Zhè jiā diàn de shuǐguǒ bǐ nà jiā piányi.', 'The fruit at this shop is cheaper than at that one.'), turn('B', '是吗？去年这儿的水果没有那家便宜。', 'Shì ma? Qùnián zhèr de shuǐguǒ méiyǒu nà jiā piányi.', 'Really? Last year the fruit here wasn’t as cheap as there.')),
      exchange('03', 'Make a guess', 'sorry', turn('A', '右边那个说话的女人姓什么？', 'Yòubian nàge shuō huà de nǚrén xìng shénme?', 'What’s the surname of the woman talking on the right?'), turn('B', '她可能姓王，我不太知道。', 'Tā kěnéng xìng Wáng, wǒ bú tài zhīdào.', 'She might be surnamed Wang. I’m not really sure.')),
    ],
    words: words([
      ['唱歌', 'chàng gē', 'verb', 'to sing'], ['男', 'nán', 'adjective', 'male'], ['孩子', 'háizi', 'noun', 'child'], ['比', 'bǐ', 'preposition', 'than (in comparisons)'], ['便宜', 'piányi', 'adjective', 'cheap'], ['去年', 'qùnián', 'noun', 'last year'], ['右边', 'yòubian', 'noun', 'right side'], ['说话', 'shuō huà', 'verb', 'to speak; to talk'], ['女', 'nǚ', 'adjective', 'female'], ['姓', 'xìng', 'verb', 'to be surnamed'], ['可能', 'kěnéng', 'adverb', 'maybe; possibly'],
    ]),
  }),
  lesson(12, {
    title: '你穿得太少了', subtitle: 'You wear too little', topic: 'Weather & how well',
    image: '/images/conversation-lesson-12.png', imageAlt: 'A woman holding an umbrella and phone by a lake on a cloudy day',
    caption: 'A cold day · 天冷了', kicker: 'WEATHER & HOW WELL', heroTitle: 'Say how something is done.',
    intro: 'Notice someone is underdressed, compare the weather, and praise cooking with 得.',
    exchanges: [
      exchange('01', 'Notice someone’s clothes', 'hello', turn('A', '今天下雪了，你穿得太少了！', 'Jīntiān xià xuě le, nǐ chuān de tài shǎo le!', 'It’s snowing today. You’re wearing too little!'), turn('B', '没关系，我不冷。', 'Méi guānxi, wǒ bù lěng.', 'It’s fine. I’m not cold.'), turn('A', '快进来吧，外面太冷了。', 'Kuài jìnlai ba, wàimiàn tài lěng le.', 'Come on in. It’s too cold outside.')),
      exchange('02', 'Compare the weather', 'polite', turn('A', '今天比昨天冷多了，零下五度。', 'Jīntiān bǐ zuótiān lěng duō le, líng xià wǔ dù.', 'Today is much colder than yesterday. It’s five below zero.'), turn('B', '明天会比今天好一点儿吗？', 'Míngtiān huì bǐ jīntiān hǎo yìdiǎnr ma?', 'Will tomorrow be a bit better than today?')),
      exchange('03', 'Praise someone’s cooking', 'sorry', turn('A', '你妻子做饭做得真好！', 'Nǐ qīzi zuò fàn zuò de zhēn hǎo!', 'Your wife cooks really well!'), turn('B', '谢谢！我弟弟做得比她还好。', 'Xièxie! Wǒ dìdi zuò de bǐ tā hái hǎo.', 'Thanks! My younger brother cooks even better than she does.')),
    ],
    words: words([
      ['穿', 'chuān', 'verb', 'to wear'], ['得', 'de', 'particle', 'links a verb to how well it is done'], ['雪', 'xuě', 'noun', 'snow'], ['进', 'jìn', 'verb', 'to enter'], ['零', 'líng', 'numeral', 'zero'], ['度', 'dù', 'measure word', 'degree (temperature)'], ['妻子', 'qīzi', 'noun', 'wife'], ['弟弟', 'dìdi', 'noun', 'younger brother'],
    ]),
  }),
  lesson(13, {
    title: '门开着呢', subtitle: 'The door is open', topic: 'Directions & states',
    image: '/images/conversation-thank-you.png', imageAlt: 'A traveler talking with a hotel attendant at the entrance',
    caption: 'Finding the way · 问路', kicker: 'DIRECTIONS & STATES', heroTitle: 'Give directions and describe how things are.',
    intro: 'Ask the way with 往, describe a state with 着, and remind someone with 不是……吗.',
    exchanges: [
      exchange('01', 'Ask the way to the hotel', 'hello', turn('A', '请问，宾馆怎么走？', 'Qǐngwèn, bīnguǎn zěnme zǒu?', 'Excuse me, how do I get to the hotel?'), turn('B', '一直往前走，到了路口往右走就到了。', 'Yìzhí wǎng qián zǒu, dào le lùkǒu wǎng yòu zǒu jiù dào le.', 'Go straight ahead, turn right at the crossing, and you’re there.')),
      exchange('02', 'Ask about an open door', 'polite', turn('A', '你房间的门怎么开着？', 'Nǐ fángjiān de mén zěnme kāizhe?', 'How come your room door is open?'), turn('B', '我在等朋友，她一会儿就到。', 'Wǒ zài děng péngyou, tā yíhuìr jiù dào.', 'I’m waiting for a friend. She’ll be here soon.')),
      exchange('03', 'Remind someone', 'sorry', turn('A', '你不是要去买铅笔吗？', 'Nǐ bú shì yào qù mǎi qiānbǐ ma?', 'Weren’t you going to buy pencils?'), turn('B', '对！你看，我手里拿着钱呢。', 'Duì! Nǐ kàn, wǒ shǒu li názhe qián ne.', 'Right! Look, I’ve got the money in my hand.')),
    ],
    words: words([
      ['宾馆', 'bīnguǎn', 'noun', 'hotel'], ['一直', 'yìzhí', 'adverb', 'straight; all the way'], ['往', 'wǎng', 'preposition', 'towards'], ['路口', 'lùkǒu', 'noun', 'crossing; intersection'], ['门', 'mén', 'noun', 'door'], ['着', 'zhe', 'particle', 'marks a lasting state'], ['铅笔', 'qiānbǐ', 'noun', 'pencil'], ['手', 'shǒu', 'noun', 'hand'], ['拿', 'ná', 'verb', 'to hold; to take'],
    ]),
  }),
  lesson(14, {
    title: '你看过那个电影吗', subtitle: 'Have you seen that movie?', topic: 'Experiences & plans',
    image: '/images/conversation-lesson-04.png', imageAlt: 'Two people looking at a laptop together and smiling',
    caption: 'Movie night · 看电影', kicker: 'EXPERIENCES', heroTitle: 'Talk about what you have done.',
    intro: 'Say whether you have seen or done something with 过, count times with 次, and contrast with 虽然……但是.',
    exchanges: [
      exchange('01', 'Talk about a movie', 'hello', turn('A', '你看过这个电影吗？', 'Nǐ kàn guo zhège diànyǐng ma?', 'Have you seen this movie?'), turn('B', '看过，我看过两次，非常有意思。', 'Kàn guo, wǒ kàn guo liǎng cì, fēicháng yǒu yìsi.', 'Yes, twice. It’s really interesting.'), turn('A', '是吗？那我们今天晚上一起看吧！', 'Shì ma? Nà wǒmen jīntiān wǎnshang yìqǐ kàn ba!', 'Really? Then let’s watch it together tonight!')),
      exchange('02', 'Talk about places you’ve been', 'polite', turn('A', '你去过上海吗？', 'Nǐ qù guo Shànghǎi ma?', 'Have you been to Shanghai?'), turn('B', '没去过，但是我很想去玩儿。', 'Méi qù guo, dànshì wǒ hěn xiǎng qù wánr.', 'No, but I’d love to go there.')),
      exchange('03', 'Contrast two ideas', 'sorry', turn('A', '虽然今天是晴天，但是很冷。', 'Suīrán jīntiān shì qíngtiān, dànshì hěn lěng.', 'Although it’s sunny today, it’s very cold.'), turn('B', '是啊，我们在家看电影吧。', 'Shì a, wǒmen zài jiā kàn diànyǐng ba.', 'True. Let’s watch a movie at home.')),
    ],
    words: words([
      ['过', 'guo', 'particle', 'marks a past experience'], ['次', 'cì', 'measure word', 'time (occurrence)'], ['有意思', 'yǒu yìsi', 'adjective', 'interesting'], ['但是', 'dànshì', 'conjunction', 'but'], ['玩儿', 'wánr', 'verb', 'to have fun; to play'], ['虽然', 'suīrán', 'conjunction', 'although'], ['晴', 'qíng', 'adjective', 'sunny; clear'], ['上海', 'Shànghǎi', 'proper noun', 'Shanghai'],
    ]),
  }),
  lesson(15, {
    title: '新年就要到了', subtitle: 'The New Year is coming', topic: 'Holidays & travel',
    image: '/images/conversation-lesson-15.png', imageAlt: 'Two friends greeting each other with open arms at an airport',
    caption: 'Going home · 回家过年', kicker: 'HOLIDAYS & TRAVEL', heroTitle: 'Say what is about to happen.',
    intro: 'Talk about New Year plans with 就要……了, hurry with 都……了, and wish everyone a happy New Year.',
    exchanges: [
      exchange('01', 'Talk about New Year plans', 'hello', turn('A', '新年就要到了，你回家吗？', 'Xīnnián jiù yào dào le, nǐ huí jiā ma?', 'The New Year is almost here. Are you going home?'), turn('B', '回，我已经买了火车票。', 'Huí, wǒ yǐjīng mǎi le huǒchē piào.', 'Yes. I’ve already bought a train ticket.')),
      exchange('02', 'Hurry to the station', 'polite', turn('A', '都七点了，火车快要开了！', 'Dōu qī diǎn le, huǒchē kuài yào kāi le!', 'It’s already seven! The train is about to leave!'), turn('B', '没关系，火车站离这儿很近。', 'Méi guānxi, huǒchēzhàn lí zhèr hěn jìn.', 'Don’t worry. The station is close to here.')),
      exchange('03', 'Wish everyone well', 'sorry', turn('A', '大家新年快乐！', 'Dàjiā xīnnián kuàilè!', 'Happy New Year, everyone!'), turn('B', '新年快乐！明年见！', 'Xīnnián kuàilè! Míngnián jiàn!', 'Happy New Year! See you next year!')),
    ],
    words: words([
      ['新年', 'xīnnián', 'noun', 'New Year'], ['就要……了', 'jiù yào … le', 'pattern', 'about to'], ['票', 'piào', 'noun', 'ticket'], ['都……了', 'dōu … le', 'pattern', 'already (emphatic)'], ['快要……了', 'kuài yào … le', 'pattern', 'soon; about to'], ['火车站', 'huǒchēzhàn', 'noun', 'railway station'], ['近', 'jìn', 'adjective', 'near'], ['大家', 'dàjiā', 'pronoun', 'everybody'],
    ]),
  }),
];
