import type { Localized } from "@/i18n/config";

/** General questions shown on the homepage and the appointment page. */
export const generalFaqs: Localized<{ q: string; a: string }[]> = {
  ar: [
    {
      q: "إزاي أحجز موعد؟",
      a: "املا نموذج الحجز في الموقع بالاسم والتليفون والخدمة واليوم المناسب، وفريق العيادة هيتواصل معاك يأكد الموعد. ممكن كمان تتصل أو تبعت على واتساب.",
    },
    {
      q: "هل طلب الحجز معناه إن الموعد اتأكد؟",
      a: "لا. الطلب بيوصل للعيادة، والموعد بيتأكد لما حد من الفريق يكلمك ويتفق معاك على الوقت.",
    },
    {
      q: "إيه اللي بيحصل في أول زيارة؟",
      a: "بنسمع منك سبب الزيارة وتاريخك الصحي، وبنعمل كشف وأشعة لو محتاجين، وبعدها بنشرحلك التشخيص والخيارات المتاحة قبل أي علاج.",
    },
    {
      q: "زراعة الأسنان مناسبة للكل؟",
      a: "مش دايمًا. بتعتمد على كمية العظم وحالة اللثة والصحة العامة. الطبيب بيقرر بعد الفحص والأشعة، وبيشرح البدائل لو الزراعة مش الأنسب.",
    },
    {
      q: "تبييض الأسنان آمن؟",
      a: "التبييض تحت إشراف طبيب وبالتعليمات الصحيحة بيعتبر آمن لأغلب الناس. ممكن تحس بحساسية مؤقتة، والتبييض مش بيغيّر لون الحشو أو التركيبات.",
    },
    {
      q: "التقويم مناسب لأي سن؟",
      a: "فيه حلول للأطفال والمراهقين والكبار، طالما اللثة والعظم بحالة كويسة. المدة ونوع التقويم بيتحددوا بعد التشخيص.",
    },
    {
      q: "إيه طرق الدفع المتاحة؟",
      a: "[طرق الدفع المتاحة في العيادة — تضاف من إعدادات العيادة]. التكلفة بتتحدد بعد الكشف وبتكون واضحة قبل بدء العلاج.",
    },
  ],
  en: [
    {
      q: "How do I book an appointment?",
      a: "Fill in the booking form with your name, phone number, the service and a day that suits you, and the clinic team will contact you to confirm. You can also call or message us on WhatsApp.",
    },
    {
      q: "Does sending a request confirm my appointment?",
      a: "No. Your request reaches the clinic, and the appointment is confirmed once a member of the team contacts you and agrees a time.",
    },
    {
      q: "What happens at the first visit?",
      a: "We ask about the reason for your visit and your medical history, examine you and take X-rays if needed, then explain the diagnosis and your options before any treatment.",
    },
    {
      q: "Are dental implants suitable for everyone?",
      a: "Not always. It depends on bone volume, gum health and general health. Your dentist decides after an examination and imaging, and explains alternatives if an implant isn't the best fit.",
    },
    {
      q: "Is teeth whitening safe?",
      a: "Supervised whitening used as directed is considered safe for most people. Temporary sensitivity is possible, and whitening doesn't change the colour of fillings or crowns.",
    },
    {
      q: "Is orthodontic treatment possible at any age?",
      a: "There are options for children, teenagers and adults, as long as gums and bone are healthy. The type and length of treatment are set after diagnosis.",
    },
    {
      q: "Which payment methods do you accept?",
      a: "[Accepted payment methods — added in the clinic settings]. Costs are set after the examination and made clear before treatment begins.",
    },
  ],
};
