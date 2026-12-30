export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  arabicName?: string;
  arabicRole?: string;
  arabicQuote?: string;
  logo?: string;
  logoAlt?: string;
  arabicLogoAlt?: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Prof. Bhikane",
    role: "Principal, Saksham English School",
    quote:
      "T-Mat Global has done an excellent job developing and maintaining our school's website. Their team is responsive, professional, and quick to address our requirements. Whenever we request updates, they ensure the changes are implemented within approximately 9 hours. We truly appreciate their consistent support, timely delivery, and the positive working relationship we have built with their team.",
    arabicName: "أ. بهيكاني",
    arabicRole: "مدير مدرسة ساكشام الإنجليزية (Saksham English School)",
    arabicQuote:
      "لقد قدّمت شركة T-Mat Global عملاً ممتازاً في تطوير وصيانة موقع مدرستنا الإلكتروني. يتميز فريقهم بسرعة الاستجابة والاحترافية وتلبية متطلباتنا بسرعة. فمتى ما طلبنا تحديثات، يحرصون على تنفيذ التعديلات خلال نحو 9 ساعات. نحن نقدر حقاً دعمهم المستمر والتسليم في الوقت المحدد وعلاقة العمل الإيجابية التي بنيناها مع فريقهم.",
    logo: "/clients/client-saksham-english-school.jpg",
    logoAlt: "Saksham English School logo",
    arabicLogoAlt: "شعار مدرسة ساكشام الإنجليزية",
  },
];
