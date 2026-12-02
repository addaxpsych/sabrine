// Questions and answers, adapted from the approved captions (brief, section 7).
// Each answer ends with a short nudge to book a visit.

export interface Faq {
  id: string;
  q: string;
  a: string;
  nudge: string;
  /** Slug of the service this question belongs to. */
  service: string;
  /** Slug of the article that explains it further, if there is one. */
  article?: string;
}

export const faqs: Faq[] = [
  {
    id: 'visit-without-problem',
    q: 'هل لازم أروح لدكتورة النساء بس لما يكون فيه مشكلة؟',
    a: 'لا. المتابعة الطبية بتساعدك تطمني على صحتك وتكتشفي أي مشكلة بدري.',
    nudge: 'احجزي زيارة واطمني على صحتك.',
    service: 'checkup',
    article: 'when-to-see-gynecologist',
  },
  {
    id: 'natural-or-cesarean',
    q: 'طبيعي ولا قيصري؟',
    a: 'مفيش طريقة واحدة مناسبة لكل الحالات. القرار بيتحدد حسب صحة الأم، وضع الجنين، وسير الحمل. الأهم إن الأم والبيبي يكونوا بخير.',
    nudge: 'ناقشي اختياراتك مع د. صبرين خلال متابعة الحمل.',
    service: 'delivery',
    article: 'natural-vs-cesarean',
  },
  {
    id: 'episiotomy',
    q: 'هل شق العجان بيحصل لكل ست بتولد طبيعي؟',
    a: 'لا. هو إجراء الطبيب بيلجأ له في بعض الحالات فقط حسب ظروف الولادة.',
    nudge: 'لو عندك أسئلة عن الولادة، احجزي ميعاد مع د. صبرين.',
    service: 'delivery',
    article: 'episiotomy',
  },
  {
    id: 'fibroid-surgery',
    q: 'عندي ورم ليفي، هل لازم عملية؟',
    a: 'مش بالضرورة. التصرف بيختلف حسب حجم الورم ومكانه والأعراض.',
    nudge: 'احجزي كشف للتقييم ومعرفة الأنسب لحالتك.',
    service: 'gynecologic-surgery',
    article: 'uterine-fibroids',
  },
  {
    id: 'pcos-pregnancy',
    q: 'تكيس المبايض معناه إن الحمل صعب؟',
    a: 'ممكن يأثر على التبويض عند بعض السيدات، لكن ده مش معناه إن الحمل مستحيل. الأهم التشخيص الصحيح.',
    nudge: 'لو عندك تكيس وبتخططي للحمل، احجزي كشف لتقييم حالتك.',
    service: 'delayed-conception',
    article: 'pcos-and-pregnancy',
  },
  {
    id: 'low-placenta',
    q: 'المشيمة نازلة في السونار، هتفضل كده؟',
    a: 'مش بالضرورة. في بعض الحالات المسافة بتزيد مع تقدم الحمل، والطبيب بيحدد موعد إعادة السونار. أي نزيف يستدعي تقييم طبي فورًا.',
    nudge: 'التزمي بمواعيد المتابعة والسونار مع طبيبك.',
    service: 'pregnancy-follow-up',
    article: 'low-lying-placenta',
  },
  {
    id: 'belly-size',
    q: 'هل حجم البطن بيحدد حجم الجنين؟',
    a: 'لا. شكل البطن بيتأثر بعوامل كتير، والسونار والمتابعة هما اللي بيقيّموا نمو الجنين.',
    nudge: 'تابعي حملك بانتظام واطمني على نمو البيبي.',
    service: 'pregnancy-follow-up',
    article: 'belly-size-and-baby-size',
  },
  {
    id: 'folic-acid',
    q: 'إمتى أبدأ حمض الفوليك؟',
    a: 'الأفضل قبل الحمل بشهر على الأقل والاستمرار أول 3 شهور، بالجرعة اللي يحددها الطبيب.',
    nudge: 'لو بتخططي للحمل، احجزي استشارة قبل الحمل.',
    service: 'delayed-conception',
    article: 'folic-acid-before-pregnancy',
  },
  {
    id: 'warning-signs',
    q: 'إيه العلامات اللي ماينفعش أتجاهلها في الحمل؟',
    a: 'صداع شديد أو مستمر، زغللة، ألم شديد أعلى البطن، تورم مفاجئ، نزيف، أو تغيّر واضح في حركة الجنين. تواصلي مع الطبيب فورًا.',
    nudge: 'ولو عندك أي عرض مقلق، ماتستنيش.',
    service: 'pregnancy-follow-up',
    article: 'preeclampsia-signs',
  },
  {
    id: 'medicines-in-pregnancy',
    q: 'هل آخد دوا برد أو مضاد حيوي من نفسي وأنا حامل؟',
    a: 'لا. أي دواء أو مكمل أو أعشاب في الحمل لازم باستشارة الطبيب.',
    nudge: 'اسألي د. صبرين قبل أي دواء أثناء الحمل.',
    service: 'pregnancy-follow-up',
    article: 'pregnancy-donts',
  },
];

export const faqsFor = (service: string) => faqs.filter((f) => f.service === service);
export const faqsByIds = (ids: string[]) =>
  ids.map((id) => faqs.find((f) => f.id === id)).filter((f): f is Faq => Boolean(f));
