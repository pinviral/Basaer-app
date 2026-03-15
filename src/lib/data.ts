export interface Quote {
  id: number;
  text: string;
  author: string;
  category: string;
  englishText?: string;
}

export interface Dream {
  id: number;
  title: string;
  keywords: string[];
  interpretation: string;
  source: string;
}

export const quotes: Quote[] = [
    { id: 1, text: "من جد وجد، ومن زرع حصد.", author: "مثل عربي", category: "أمثال", englishText: "He who strives, finds. And he who plants, reaps." },
    { id: 2, text: "الوقت كالسيف إن لم تقطعه قطعك.", author: "قول مأثور", category: "حكم", englishText: "Time is like a sword; if you don't cut it, it cuts you." },
    { id: 3, text: "العقل السليم في الجسم السليم.", author: "مثل عربي", category: "أمثال", englishText: "A sound mind in a sound body." },
    { id: 4, text: "اطلبوا العلم من المهد إلى اللحد.", author: "قول مأثور", category: "حكم", englishText: "Seek knowledge from the cradle to the grave." },
    { id: 5, text: "الصبر مفتاح الفرج.", author: "مثل عربي", category: "أمثال", englishText: "Patience is the key to relief." },
    { id: 6, text: "إن مع العسر يسرا.", author: "القرآن الكريم", category: "آيات", englishText: "Verily, with hardship comes ease." },
    { id: 7, text: "خير الكلام ما قل ودل.", author: "مثل عربي", category: "أمثال", englishText: "The best speech is that which is brief and to the point." },
    { id: 8, text: "لا تؤجل عمل اليوم إلى الغد.", author: "قول مأثور", category: "حكم", englishText: "Don't postpone today's work for tomorrow." },
    { id: 9, text: "الجار قبل الدار.", author: "مثل عربي", category: "أمثال", englishText: "The neighbor before the house." },
    { id: 10, text: "اليد العليا خير من اليد السفلى.", author: "حديث نبوي", category: "أحاديث", englishText: "The upper hand is better than the lower hand." },
    { id: 11, text: "الندم على السكوت خير من الندم على الكلام.", author: "قول مأثور", category: "حكم", englishText: "Regretting silence is better than regretting speech." },
    { id: 12, text: "ما كل ما يتمنى المرء يدركه، تجري الرياح بما لا تشتهي السفن.", author: "المتنبي", category: "شعر", englishText: "Not all that a man wishes for he attains, winds blow contrary to what ships desire." },
    { id: 13, text: "الوقاية خير من العلاج.", author: "مثل عربي", category: "أمثال", englishText: "Prevention is better than cure." },
    { id: 14, text: "رأس الحكمة مخافة الله.", author: "قول مأثور", category: "حكم", englishText: "The head of wisdom is the fear of God." },
    { id: 15, text: "من سار على الدرب وصل.", author: "مثل عربي", category: "أمثال", englishText: "He who follows the path, arrives." },
    { id: 16, text: "العلم نور والجهل ظلام.", author: "قول مأثور", category: "حكم", englishText: "Knowledge is light and ignorance is darkness." },
    { id: 17, text: "اتق شر الحليم إذا غضب.", author: "مثل عربي", category: "أمثال", englishText: "Beware the wrath of the patient man." },
    { id: 18, text: "إذا تم العقل نقص الكلام.", author: "علي بن أبي طالب", category: "حكم", englishText: "When the mind is complete, speech is diminished." },
    { id: 19, text: "لكل داء دواء يستطب به، إلا الحماقة أعيت من يداويها.", author: "شعر عربي", category: "شعر", englishText: "Every disease has a cure, except for foolishness which exhausts the one who tries to cure it." },
    { id: 20, text: "التجربة أفضل معلم.", author: "مثل عربي", category: "أمثال", englishText: "Experience is the best teacher." },
    { id: 21, text: "من راقب الناس مات هماً.", author: "قول مأثور", category: "حكم", englishText: "He who watches people dies of worry." },
    { id: 22, text: "الطيور على أشكالها تقع.", author: "مثل عربي", category: "أمثال", englishText: "Birds of a feather flock together." },
    { id: 23, text: "الصديق وقت الضيق.", author: "مثل عربي", category: "أمثال", englishText: "A friend in need is a friend indeed." },
    { id: 24, text: "الأقربون أولى بالمعروف.", author: "قول مأثور", category: "حكم", englishText: "Charity begins at home." },
    { id: 25, text: "جزاء سنمار.", author: "مثل عربي", category: "أمثال", englishText: "The reward of Sinmar." },
    { id: 26, text: "الحاجة أم الاختراع.", author: "قول مأثور", category: "حكم", englishText: "Necessity is the mother of invention." },
    { id: 27, text: "لكل مقام مقال.", author: "مثل عربي", category: "أمثال", englishText: "There is a right time and place for everything." },
    { id: 28, text: "دوام الحال من المحال.", author: "قول مأثور", category: "حكم", englishText: "The only constant is change." },
    { id: 29, text: "عصفور في اليد خير من عشرة على الشجرة.", author: "مثل عربي", category: "أمثال", englishText: "A bird in the hand is worth two in the bush." },
    { id: 30, text: "الكلمة الطيبة صدقة.", author: "حديث نبوي", category: "أحاديث", englishText: "A good word is a form of charity." },
    { id: 31, text: "القناعة كنز لا يفنى.", author: "علي بن أبي طالب", category: "حكم", englishText: "Contentment is a treasure that never perishes." },
    { id: 32, text: "وَقْتُكَ مَحْدُودٌ، فَلَا تُضِعْهُ فِي عَيْشِ حَيَاةِ شَخْصٍ آخَرَ", author: "ستيف جوبز", category: "حكم", englishText: "Your time is limited, so don't waste it living someone else's life." },
    { id: 33, text: "قد تكون الخطوة التي تخاف أن تخطوها هي أنجح خطوات حياتك.. ثق بنفسك.. وابدأ.", author: "مجهول", category: "تحفيز", englishText: "The step you are afraid to take may be the most successful step in your life.. Believe in yourself and never stop." }
];

export const dreams: Dream[] = [
    {
      id: 1,
      title: "الثعبان",
      keywords: ["ثعبان", "حية", "أفعى", "لدغة"],
      interpretation: "رؤية الثعبان في المنام تدل على عدو، وقوته وضعفه بحسب حجم الثعبان. فإن كان أسوداً فهو عدو قوي وذو سلطان. وإن كان أبيض فهو عدو ضعيف. من رأى أنه يقتل ثعباناً فإنه ينتصر على عدوه. لدغة الثعبان قد تدل على مضرة من عدو أو غدر.",
      source: "ابن سيرين"
    },
    {
      id: 2,
      title: "الأسد",
      keywords: ["أسد", "سبع", "ليث"],
      interpretation: "الأسد في المنام يدل على سلطان جائر أو عدو قوي. من رأى أنه يركب أسداً فإنه ينال سلطة أو يسيطر على أمر عظيم. من هرب من أسد فإنه ينجو من خوف أو من عدو. مصارعة الأسد تدل على الخصومة مع رجل قوي.",
      source: "النابلسي"
    },
    {
      id: 3,
      title: "السفر",
      keywords: ["سفر", "رحيل", "طائرة", "قطار", "سيارة"],
      interpretation: "السفر في المنام يدل على الانتقال من حال إلى حال. فإن كان السفر إلى مكان أفضل من مكانه الحالي، دل على تحسن الأحوال. وإن كان إلى مكان أسوأ، دل على العكس. السفر قد يدل أيضاً على كشف أخلاق الناس. من رأى أنه يسافر راجلاً فهو دين غالب عليه.",
      source: "ابن سيرين"
    },
    {
      id: 4,
      title: "المال",
      keywords: ["مال", "نقود", "فلوس", "ذهب", "فضة"],
      interpretation: "المال في المنام قد يدل على كلام أو خصومة. من وجد مالاً في الطريق فإنه يقع في هم وخصام. الدراهم في المنام تدل على كلام مكروه. أما الدنانير الذهبية فهي تدل على علم أو ولاية أو شهادة حق.",
      source: "ابن سيرين"
    },
    {
      id: 5,
      title: "الخبز",
      keywords: ["خبز", "عيش", "رغيف"],
      interpretation: "الخبز في المنام يدل على العلم والإسلام والحياة. الرغيف الواحد قد يدل على رزق أو عمر. الخبز النقي يدل على عيش صاف ورزق هنيء. الخبز المحروق يدل على عيش نكد. أكل الخبز يدل على طلب العلم أو الرزق.",
      source: "النابلسي"
    },
    {
      id: 6,
      title: "الماء",
      keywords: ["ماء", "نهر", "بحر", "مطر", "شرب"],
      interpretation: "الماء في المنام يدل على العلم والحياة والخصب والرزق. شرب الماء الصافي يدل على صحة وعافية ورزق حلال. الماء العكر يدل على هم ومرض وفتنة. الغرق في الماء يدل على فتنة في الدين أو دنيا تغر. المطر يدل على رحمة ورزق.",
      source: "ابن سيرين"
    },
    {
      id: 7,
      title: "الموت",
      keywords: ["موت", "وفاة", "جنازة", "قبر"],
      interpretation: "الموت في المنام يدل على توبة وندم من ذنب. وقد يدل على سفر طويل أو فقر. من رأى أنه مات ورأى الناس يبكون عليه، فإنه ينال رفعة وذكراً حسناً. موت الإمام يدل على فساد في الدين. رؤية القبر تدل على سجن أو بيت.",
      source: "النابلسي"
    },
    {
      id: 8,
      title: "الزواج",
      keywords: ["زواج", "عرس", "نكاح", "عروس", "عريس"],
      interpretation: "الزواج في المنام يدل على العناية من الله تعالى. وقد يدل على الدين أو السجن أو الهم. من تزوج امرأة مجهولة وماتت فإنه يسعى في أمر لا يتم له. الزواج بامرأة معروفة يدل على السعي في أمر يتحقق.",
      source: "ابن سيرين"
    },
    {
      id: 9,
      title: "الطيران",
      keywords: ["طيران", "تحليق", "أجنحة"],
      interpretation: "الطيران في المنام يدل على السفر. من رأى أنه يطير بأجنحة فإنه ينال سلطة وعزاً. الطيران من سطح إلى سطح يدل على التغيير في الزوجات أو الأحوال. الطيران للمريض قد يدل على موته. الطيران في السماء عالياً يدل على علو الشأن.",
      source: "النابلسي"
    },
    {
      id: 10,
      title: "السمك",
      keywords: ["سمك", "صيد", "حوت"],
      interpretation: "السمك في المنام رزق هنيء إذا كان طرياً وكبيراً. السمك الصغير يدل على هموم. صيد السمك من ماء صافٍ يدل على رزق حلال. صيد السمك من ماء عكر يدل على هم وغم. السمك المالح يدل على هم وسفر في طلب علم أو رزق.",
      source: "ابن سيرين"
    },
    {
      id: 11,
      title: "الدم",
      keywords: ["دم", "نزيف", "جرح"],
      interpretation: "الدم في المنام يدل على مال حرام أو إثم. من رأى دماً يخرج من جسده بغير جرح فإنه يفقد مالاً بقدر ذلك الدم. شرب الدم يدل على مال حرام أو هم. تلوث الثياب بالدم يدل على كذب أو مال حرام.",
      source: "النابلسي"
    },
    {
      id: 12,
      title: "البيت",
      keywords: ["بيت", "منزل", "دار", "بناء"],
      interpretation: "البيت في المنام هو زوجة الرجل التي يأوي إليها. وقد يدل على جسده. بناء بيت جديد يدل على زواج الأعزب أو شفاء المريض. هدم البيت يدل على موت الزوجة أو مصيبة في الأهل. البيت الواسع يدل على سعة الرزق وحسن حال الزوجة.",
      source: "ابن سيرين"
    },
    {
      id: 13,
      title: "الشعر الطويل",
      keywords: ["شعر", "طويل", "جميل", "قص"],
      interpretation: "الشعر الطويل في المنام للمرأة زينة وستر. وللرجل يدل على زيادة في المال والعمر. الشعر الجميل يدل على العز والشرف. قص الشعر في موسم الحج أمان. وفي غيره قد يدل على زوال هم أو قضاء دين.",
      source: "النابلسي"
    },
    {
      id: 14,
      title: "الكلب",
      keywords: ["كلب", "نباح", "عضة"],
      interpretation: "الكلب في المنام يدل على رجل سفيه أو خادم سيء. نباح الكلب يدل على كلام مكروه من عدو. عضة الكلب تدل على مضرة من عدو أو خادم. رؤية كلبة تدل على امرأة دنيئة.",
      source: "ابن سيرين"
    },
    {
      id: 15,
      title: "السقوط",
      keywords: ["سقوط", "وقوع", "هاوية"],
      interpretation: "السقوط من مكان عالٍ يدل على تغير الحال إلى الأسوأ، أو فشل في تحقيق أمنية. وقد يدل على اليأس. إن سقط على مكان طيب كمسجد أو زرع، دل على خير. وإن سقط على مكان خراب أو وحوش، دل على شر.",
      source: "النابلسي"
    },
    {
      id: 16,
      title: "الذهب",
      keywords: ["ذهب", "سبيكة", "خاتم"],
      interpretation: "الذهب في المنام أمر مكروه للرجال، ويدل على هم وغم بقدر ما أصابه منه. أما للنساء فهو زينة وفرح. لبس شيء من الذهب للرجل يدل على مصاهرة قوم غير أكفاء. السبيكة الذهبية تدل على ذهاب مال أو هم.",
      source: "ابن سيرين"
    },
    {
      id: 17,
      title: "البكاء",
      keywords: ["بكاء", "دموع", "حزن"],
      interpretation: "البكاء في المنام إن كان بصراخ أو لطم فهو هم وحزن. أما إن كان بدموع فقط من خشية الله أو سماع قرآن فهو فرح وسرور وزوال للهموم. البكاء على ميت معروف يدل على أمر سيء يقع للرائي.",
      source: "النابلسي"
    },
    {
      id: 18,
      title: "النار",
      keywords: ["نار", "حريق", "لهب"],
      interpretation: "النار في المنام تدل على السلطان والعذاب والحرب. وقد تدل على بشرى ورزق إذا كانت لها منفعة كالتدفئة أو الطبخ. الحريق يدل على فتنة أو وباء. من رأى ناراً تضيء له، نال قوة وسلطاناً.",
      source: "ابن سيرين"
    },
    {
      id: 19,
      title: "القط",
      keywords: ["قط", "هرة", "قطة"],
      interpretation: "القط في المنام قد يدل على لص من أهل البيت أو خادم. القط الأليف يدل على فرح وسرور. والقط المتوحش يدل على نكد وتعب. عضة القطة تدل على مرض أو خيانة.",
      source: "النابلسي"
    },
    {
      id: 20,
      title: "الأسنان",
      keywords: ["أسنان", "سقوط", "ضرس", "ناب"],
      interpretation: "الأسنان في المنام تدل على أهل بيت الرائي. العليا هم الرجال من جهة الأب، والسفلى هم النساء من جهة الأم. سقوط الأسنان يدل على موت أحد الأقارب أو غيابهم. وقد يدل على قضاء دين أو طول عمر.",
      source: "ابن سيرين"
    }
  ];
