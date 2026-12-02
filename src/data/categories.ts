// Health library categories, in the order they appear on the library page.
export const categories = {
  pregnancy: 'الحمل',
  delivery: 'الولادة',
  gynecology: 'أمراض النساء',
  planning: 'قبل الحمل والزواج',
  winter: 'الحمل في الشتا',
} as const;

export type Category = keyof typeof categories;

export const categoryIntro: Record<Category, string> = {
  pregnancy: 'من أول شهور الحمل لحد قبل الولادة: إيه الطبيعي، وإيه اللي يستدعي إنك تكلمي الطبيب.',
  delivery: 'طبيعي ولا قيصري، وإيه اللي بيحصل بعد الولادة.',
  gynecology: 'الدورة الشهرية، الأورام الليفية، تكيس المبايض، والسونار.',
  planning: 'قبل الزواج وقبل الحمل: فحوصات وفيتامينات واختيارات محتاجة رأي طبي.',
  winter: 'نصائح للحامل في فصل الشتا.',
};
