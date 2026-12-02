// Patient words.
//
// This list is empty on purpose. A quote goes here only after:
//   1. the wording has been re-checked against the original comment or message,
//   2. the doctor has confirmed the patient is happy to be quoted on the website,
//   3. the name is reduced to a first name (or left out).
//
// While the list is empty the testimonials section is not rendered at all.
//
// Example:
// { quote: '...', name: 'سحر' }

export interface Testimonial {
  quote: string;
  /** First name only, or omit. */
  name?: string;
}

export const testimonials: Testimonial[] = [];

// Headings the brand already uses for this section.
export const testimonialsHeading = 'ثقة مرضانا دايمًا أولويتنا';
export const testimonialsSubheading = 'بناتي وحبايبي كلامكم بيفرحني';
