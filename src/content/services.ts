import type { Localized } from "@/i18n/config";
import type { ServiceIconName } from "@/components/service-icon";
import type { ServiceSlug } from "./service-slugs";

/**
 * Service content. Written to inform, not to promise: every treatment depends on an
 * examination, so avoid adding guaranteed outcomes, durations or prices here unless
 * the clinic confirms them.
 */
export interface Service {
  slug: ServiceSlug;
  icon: ServiceIconName;
  title: Localized;
  summary: Localized;
  intro: Localized<string[]>;
  suitableFor: Localized;
  benefits: Localized<string[]>;
  considerations: Localized<string[]>;
  steps: Localized<{ title: string; text: string }[]>;
  faqs: Localized<{ q: string; a: string }[]>;
}

export const services: Service[] = [
  {
    slug: "dental-implants",
    icon: "implant",
    title: { ar: "زراعة الأسنان", en: "Dental implants" },
    summary: {
      ar: "تعويض السنّة المفقودة بدعامة مثبّتة في عظم الفك وتركيبة فوقها شكلها وإحساسها قريب من السنّة الطبيعية.",
      en: "A post placed in the jawbone with a crown on top, to replace a missing tooth with something that looks and feels close to natural.",
    },
    intro: {
      ar: [
        "الزرعة عبارة عن دعامة صغيرة من التيتانيوم أو الزركونيا بتتثبّت في عظم الفك مكان جذر السنّة المفقودة، وبعد ما العظم يلتحم معاها بنركّب فوقها تاج أو جسر.",
        "قبل أي قرار بنعمل فحص وأشعة عشان نعرف كمية العظم وحالة اللثة وصحتك العامة، ونشرحلك هل الزراعة مناسبة ليك ولا فيه بديل أنسب.",
      ],
      en: [
        "An implant is a small titanium or zirconia post placed in the jawbone where the missing tooth's root used to be. Once the bone has bonded with it, a crown or bridge is fitted on top.",
        "Before any decision we examine you and take imaging to check bone volume, gum health and your general health, then explain whether an implant suits you or another option would serve you better.",
      ],
    },
    suitableFor: {
      ar: "اللي فقد سنّة أو أكتر، وعنده عظم كافي أو ممكن تعويضه، ولثة سليمة.",
      en: "People missing one or more teeth, with enough bone (or bone that can be built up) and healthy gums.",
    },
    benefits: {
      ar: [
        "مش محتاجة نبرد الأسنان اللي جنبها زي الجسر التقليدي.",
        "بتساعد تحافظ على عظم الفك في مكان السنّة المفقودة.",
        "ثابتة، فبتاكل وتتكلم من غير ما تقلق إنها تتحرك.",
      ],
      en: [
        "Neighbouring teeth don't need to be filed down, unlike a traditional bridge.",
        "Helps preserve the jawbone where the tooth was lost.",
        "Fixed in place, so you can eat and speak without worrying about movement.",
      ],
    },
    considerations: {
      ar: [
        "العلاج على مراحل وبياخد وقت عشان العظم يلتحم مع الزرعة.",
        "التدخين وبعض الأمراض زي السكر غير المنتظم ممكن يأثروا على الالتئام، فلازم تبلّغ الطبيب بتاريخك الصحي.",
        "الزرعة محتاجة نفس عناية السنّة الطبيعية: تنظيف يومي ومتابعة دورية.",
      ],
      en: [
        "Treatment happens in stages and takes time while the bone bonds with the implant.",
        "Smoking and some conditions, such as poorly controlled diabetes, can affect healing, so tell your dentist about your medical history.",
        "An implant needs the same care as a natural tooth: daily cleaning and regular check-ups.",
      ],
    },
    steps: {
      ar: [
        { title: "الكشف والأشعة", text: "فحص كامل وأشعة لتقييم العظم ووضع خطة مكتوبة بالخيارات." },
        { title: "تثبيت الزرعة", text: "إجراء تحت تخدير موضعي لتثبيت الدعامة في العظم." },
        { title: "فترة الالتئام", text: "بنسيب العظم يلتحم مع الزرعة، وممكن تركّب سنّة مؤقتة لو حالتك تسمح." },
        { title: "التركيبة النهائية", text: "أخذ مقاس وتركيب التاج النهائي ومراجعة العضّة." },
      ],
      en: [
        { title: "Examination and imaging", text: "A full exam and imaging to assess the bone, followed by a written plan with your options." },
        { title: "Placing the implant", text: "The post is placed in the bone under local anaesthetic." },
        { title: "Healing period", text: "The bone is given time to bond with the implant; a temporary tooth may be possible depending on your case." },
        { title: "Final crown", text: "Impressions are taken and the final crown is fitted and your bite checked." },
      ],
    },
    faqs: {
      ar: [
        { q: "هل الزراعة بتوجع؟", a: "الإجراء نفسه بيتعمل بتخدير موضعي. بعده ممكن يكون فيه تورّم أو ألم بسيط لأيام، والطبيب بيوصفلك اللي يريّحك ويشرحلك تعليمات ما بعد العملية." },
        { q: "الزرعة بتعيش قد إيه؟", a: "بيعتمد على صحة اللثة والعظم والعناية اليومية والمتابعة. الطبيب هيشرحلك العوامل اللي تخص حالتك." },
        { q: "ينفع أعمل زراعة لو العظم قليل؟", a: "أحيانًا ينفع بعد تعويض العظم، وأحيانًا يكون فيه بديل أنسب. ده بيتحدد بعد الأشعة." },
      ],
      en: [
        { q: "Does an implant hurt?", a: "The procedure is done under local anaesthetic. Afterwards you may have some swelling or mild discomfort for a few days; your dentist will prescribe what you need and explain aftercare." },
        { q: "How long does an implant last?", a: "It depends on gum and bone health, daily care and regular check-ups. Your dentist will explain the factors that apply to you." },
        { q: "Can I have an implant if I've lost bone?", a: "Sometimes, after the bone is built up; sometimes another option is more suitable. Imaging decides this." },
      ],
    },
  },
  {
    slug: "cosmetic-dentistry",
    icon: "cosmetic",
    title: { ar: "تجميل الأسنان", en: "Cosmetic dentistry" },
    summary: {
      ar: "تحسين شكل الابتسامة: اللون والشكل والمسافات، بخطة بتراعي ملامح وشك ووظيفة أسنانك.",
      en: "Improving how your smile looks — colour, shape and spacing — with a plan that respects your features and how your teeth work.",
    },
    intro: {
      ar: [
        "تجميل الأسنان مش إجراء واحد، ده مجموعة حلول ممكن تتجمع حسب اللي يضايقك: حشو تجميلي لتعديل كسر أو فراغ صغير، تبييض، فينير، أو تعديل بسيط في حواف اللثة.",
        "بنبدأ بنسمع منك إيه اللي عايز تغيّره، وبنصوّر الابتسامة ونشرحلك الخيارات المتاحة وحدود كل خيار قبل ما تبدأ أي حاجة.",
      ],
      en: [
        "Cosmetic dentistry isn't a single procedure. It's a set of options combined around what bothers you: bonding to fix a chip or small gap, whitening, veneers, or minor gum contouring.",
        "We start by listening to what you'd like to change, photograph your smile, and explain the available options and the limits of each before anything begins.",
      ],
    },
    suitableFor: {
      ar: "اللي عنده تغيّر في اللون، كسور صغيرة، فراغات، أو عدم تناسق في شكل الأسنان، وأسنانه ولثته سليمة.",
      en: "People with discolouration, small chips, gaps or uneven tooth shapes, whose teeth and gums are otherwise healthy.",
    },
    benefits: {
      ar: [
        "خطة على مقاسك بدل حل واحد للكل.",
        "خيارات كتير منها بتحافظ على أكبر قدر من السنّة الطبيعية.",
        "بتشوف تصور للنتيجة المتوقعة قبل البدء في بعض الحالات.",
      ],
      en: [
        "A plan built around you rather than one fix for everyone.",
        "Many options preserve as much natural tooth as possible.",
        "In some cases you can preview the expected result before starting.",
      ],
    },
    considerations: {
      ar: [
        "لازم نعالج أي تسوس أو التهاب لثة الأول قبل أي إجراء تجميلي.",
        "النتيجة بتختلف من شخص للتاني حسب حالة الأسنان.",
        "بعض الإجراءات مش ممكن الرجوع فيها، والطبيب هيوضحلك ده قبلها.",
      ],
      en: [
        "Any decay or gum inflammation is treated first, before cosmetic work.",
        "Results vary from person to person depending on the teeth.",
        "Some procedures can't be reversed; your dentist will tell you which before you decide.",
      ],
    },
    steps: {
      ar: [
        { title: "استشارة وتصوير", text: "نسمع اللي عايزه ونصوّر الابتسامة ونفحص الأسنان واللثة." },
        { title: "خطة وخيارات", text: "نعرض الحلول المناسبة ومميزات وحدود كل حل." },
        { title: "العلاج", text: "تنفيذ الخطة على جلسة أو أكتر حسب الحل المختار." },
        { title: "مراجعة", text: "متابعة للتأكد من الراحة والشكل والعضّة." },
      ],
      en: [
        { title: "Consultation and photos", text: "We hear what you want, photograph your smile and examine teeth and gums." },
        { title: "Plan and options", text: "We present suitable options with the benefits and limits of each." },
        { title: "Treatment", text: "The plan is carried out over one or more visits, depending on the option chosen." },
        { title: "Review", text: "A follow-up to check comfort, appearance and bite." },
      ],
    },
    faqs: {
      ar: [
        { q: "إيه الفرق بين الحشو التجميلي والفينير؟", a: "الحشو التجميلي مادة بلون السنّة بتتشكّل على السنّة مباشرة لإصلاح عيوب صغيرة. الفينير قشرة رفيعة بتتعمل في المعمل وبتغطي الوش الأمامي للسنّة." },
        { q: "محتاج كام جلسة؟", a: "بيختلف حسب الحل. بعض الحالات بتخلص في جلسة، وبعضها محتاج جلسات بين أسابيع. الطبيب بيحدد ده في الخطة." },
      ],
      en: [
        { q: "What's the difference between bonding and veneers?", a: "Bonding is tooth-coloured material shaped directly on the tooth to fix small flaws. A veneer is a thin shell made in a lab that covers the front of the tooth." },
        { q: "How many visits will I need?", a: "It depends on the option. Some cases are finished in one visit, others need several visits weeks apart. Your dentist sets this out in the plan." },
      ],
    },
  },
  {
    slug: "teeth-whitening",
    icon: "whitening",
    title: { ar: "تبييض الأسنان", en: "Teeth whitening" },
    summary: {
      ar: "تفتيح لون الأسنان الطبيعية تحت إشراف طبيب، في العيادة أو بقوالب مخصوصة في البيت.",
      en: "Lightening the shade of natural teeth under a dentist's supervision, in the clinic or with custom trays at home.",
    },
    intro: {
      ar: [
        "التبييض الطبي بيستخدم مواد تفتيح بتركيز مدروس، إما في جلسة بالعيادة أو بقوالب متفصّلة على أسنانك تستخدمها في البيت حسب تعليمات الطبيب.",
        "قبل التبييض بنفحص الأسنان ونحدد سبب تغيّر اللون، لأن بعض أنواع التصبغ مش بتستجيب للتبييض وبيكون ليها حل تاني.",
      ],
      en: [
        "Professional whitening uses carefully dosed lightening agents, either in a clinic session or with trays made for your teeth that you use at home as directed.",
        "We examine your teeth first to find the cause of the discolouration, because some types of staining don't respond to whitening and need a different approach.",
      ],
    },
    suitableFor: {
      ar: "اللي أسنانه الطبيعية لونها اتغير بسبب القهوة أو الشاي أو التدخين أو مع السن، ومفيش تسوس أو حساسية شديدة.",
      en: "People whose natural teeth have darkened from coffee, tea, smoking or age, without untreated decay or severe sensitivity.",
    },
    benefits: {
      ar: [
        "إجراء غير جراحي ومش بيغيّر شكل السنّة.",
        "تحت إشراف طبي بدل المنتجات اللي ممكن تضر المينا أو اللثة.",
        "ممكن يتعمل قبل تركيبات عشان نختار لونها على اللون الجديد.",
      ],
      en: [
        "Non-invasive and doesn't change the shape of the tooth.",
        "Supervised by a dentist, unlike products that can harm enamel or gums.",
        "Can be done before crowns or veneers so their shade matches your new colour.",
      ],
    },
    considerations: {
      ar: [
        "التبييض مش بيغيّر لون الحشو أو التركيبات أو الفينير.",
        "ممكن تحس بحساسية مؤقتة بعد الجلسة.",
        "درجة التفتيح بتختلف من شخص لشخص، واللون بيتأثر بالأكل والشرب بعدها.",
      ],
      en: [
        "Whitening doesn't change the colour of fillings, crowns or veneers.",
        "Temporary sensitivity after treatment is possible.",
        "How much lighter teeth become varies, and food and drink affect the shade afterwards.",
      ],
    },
    steps: {
      ar: [
        { title: "الفحص", text: "نتأكد إن الأسنان واللثة سليمة ونحدد سبب تغير اللون." },
        { title: "تنظيف", text: "إزالة الجير والتصبغات السطحية قبل التبييض." },
        { title: "التبييض", text: "جلسة في العيادة أو تسليم قوالب منزلية مع التعليمات." },
        { title: "المتابعة", text: "نصايح للحفاظ على اللون ومراجعة أي حساسية." },
      ],
      en: [
        { title: "Examination", text: "We check teeth and gums are healthy and identify the cause of discolouration." },
        { title: "Cleaning", text: "Tartar and surface stains are removed before whitening." },
        { title: "Whitening", text: "An in-clinic session, or custom home trays with instructions." },
        { title: "Follow-up", text: "Advice on keeping the shade and a check on any sensitivity." },
      ],
    },
    faqs: {
      ar: [
        { q: "هل التبييض بيضر المينا؟", a: "التبييض تحت إشراف طبيب وبالتعليمات الصحيحة بيعتبر آمن لأغلب الناس. الاستخدام الزايد أو المنتجات غير الطبية هي اللي ممكن تسبب مشاكل." },
        { q: "النتيجة بتفضل قد إيه؟", a: "بتختلف حسب عاداتك زي القهوة والشاي والتدخين. الطبيب ممكن يقترح جلسات تجديد خفيفة بعد فترة." },
      ],
      en: [
        { q: "Does whitening damage enamel?", a: "Supervised whitening used as directed is considered safe for most people. Overuse or non-professional products are what usually cause problems." },
        { q: "How long do results last?", a: "It depends on habits such as coffee, tea and smoking. Your dentist may suggest light top-ups later on." },
      ],
    },
  },
  {
    slug: "orthodontics",
    icon: "braces",
    title: { ar: "تقويم الأسنان", en: "Orthodontics" },
    summary: {
      ar: "تعديل وضع الأسنان والعضّة بالتقويم الثابت أو الشفاف، للأطفال والكبار.",
      en: "Straightening teeth and correcting the bite with fixed braces or clear aligners, for children and adults.",
    },
    intro: {
      ar: [
        "التقويم بيحرّك الأسنان تدريجيًا لوضع أحسن، وده مش بس للشكل: ترتيب الأسنان بيسهّل تنظيفها وبيوزّع ضغط المضغ بشكل أفضل.",
        "فيه أكتر من نوع: تقويم ثابت معدني أو بلون السنّة، وتقويم شفاف متحرك. الاختيار بيعتمد على حالتك وعمرك ومدى التزامك.",
      ],
      en: [
        "Orthodontic treatment moves teeth gradually into a better position. It's not only about appearance: aligned teeth are easier to clean and share chewing forces more evenly.",
        "There are several types: fixed metal or tooth-coloured braces, and removable clear aligners. The choice depends on your case, your age and how consistently you can wear them.",
      ],
    },
    suitableFor: {
      ar: "الأطفال والمراهقين والكبار اللي عندهم تزاحم أو فراغات أو مشاكل في العضّة.",
      en: "Children, teenagers and adults with crowding, gaps or bite problems.",
    },
    benefits: {
      ar: [
        "أسنان مترتبة أسهل في التنظيف.",
        "تحسين العضّة وتوزيع ضغط المضغ.",
        "خيارات تقويم أقل ظهورًا للكبار.",
      ],
      en: [
        "Aligned teeth are easier to keep clean.",
        "A better bite and more even chewing forces.",
        "Less visible options for adults.",
      ],
    },
    considerations: {
      ar: [
        "التقويم بياخد شهور وأحيانًا سنين، والمدة بتتحدد بعد التشخيص.",
        "محتاج زيارات متابعة منتظمة والتزام بالتعليمات.",
        "بعد التقويم لازم مثبّت عشان الأسنان ما ترجعش مكانها.",
      ],
      en: [
        "Treatment takes months and sometimes years; the length is set after diagnosis.",
        "It needs regular follow-up visits and following instructions.",
        "A retainer is needed afterwards so teeth don't drift back.",
      ],
    },
    steps: {
      ar: [
        { title: "التشخيص", text: "فحص وأشعة وصور ومقاسات للأسنان." },
        { title: "خطة العلاج", text: "شرح نوع التقويم المناسب والمدة المتوقعة." },
        { title: "تركيب التقويم", text: "تركيب التقويم الثابت أو تسليم أول مجموعة شفافة." },
        { title: "المتابعة والتثبيت", text: "زيارات دورية، وبعد الانتهاء تركيب مثبّت." },
      ],
      en: [
        { title: "Diagnosis", text: "Examination, imaging, photos and impressions or scans." },
        { title: "Treatment plan", text: "Which type of treatment suits you and the expected length." },
        { title: "Fitting", text: "Fixed braces are fitted, or the first set of aligners handed over." },
        { title: "Follow-up and retention", text: "Regular visits, then a retainer once treatment ends." },
      ],
    },
    faqs: {
      ar: [
        { q: "إمتى أبدأ أكشف تقويم لابني؟", a: "كشف مبكر حوالي سن 7 سنين بيساعد نعرف لو فيه حاجة محتاجة تدخل بدري. مش معناه إن التقويم هيبدأ فورًا." },
        { q: "هل الكبار ينفع يعملوا تقويم؟", a: "أيوه، طالما اللثة والعظم بحالة كويسة. فيه كمان خيارات أقل ظهورًا." },
        { q: "التقويم بيوجع؟", a: "ممكن تحس بضغط أو ألم بسيط أيام بعد التركيب أو التعديل، وبيخف تدريجيًا." },
      ],
      en: [
        { q: "When should my child have an orthodontic check?", a: "An early check around age 7 helps spot anything that needs early attention. It doesn't mean treatment starts straight away." },
        { q: "Can adults have braces?", a: "Yes, as long as gums and bone are healthy. There are less visible options too." },
        { q: "Do braces hurt?", a: "You may feel pressure or mild soreness for a few days after fitting or adjustments; it eases gradually." },
      ],
    },
  },
  {
    slug: "root-canal-treatment",
    icon: "rootCanal",
    title: { ar: "علاج العصب", en: "Root canal treatment" },
    summary: {
      ar: "علاج الالتهاب أو العدوى جوه السنّة عشان نحافظ عليها بدل ما نخلعها.",
      en: "Treating inflammation or infection inside a tooth so it can be kept rather than extracted.",
    },
    intro: {
      ar: [
        "لما التسوس أو الكسر يوصل لعصب السنّة، العصب ممكن يلتهب أو يحصل فيه عدوى. علاج العصب بيشيل النسيج الملتهب وبينظّف القنوات ويطهّرها وبعدين يقفلها.",
        "بعد علاج العصب السنّة غالبًا بتحتاج حشو قوي أو تاج يحميها، والطبيب بيحدد ده حسب الجزء الباقي من السنّة.",
      ],
      en: [
        "When decay or a crack reaches the nerve of a tooth, the pulp can become inflamed or infected. Root canal treatment removes that tissue, cleans and disinfects the canals, then seals them.",
        "Afterwards the tooth usually needs a strong filling or a crown to protect it; your dentist decides based on how much tooth remains.",
      ],
    },
    suitableFor: {
      ar: "اللي عنده ألم مستمر في سنّة، حساسية طويلة للسخن أو البارد، تورّم، أو تسوس عميق ظاهر في الأشعة.",
      en: "People with lingering toothache, prolonged sensitivity to hot or cold, swelling, or deep decay seen on an X-ray.",
    },
    benefits: {
      ar: [
        "بيحافظ على سنّتك الطبيعية.",
        "بيعالج مصدر الألم والعدوى.",
        "بيمنع انتشار العدوى للعظم حوالين السنّة.",
      ],
      en: [
        "Keeps your natural tooth.",
        "Treats the source of pain and infection.",
        "Helps stop infection spreading to the surrounding bone.",
      ],
    },
    considerations: {
      ar: [
        "ممكن يحتاج أكتر من جلسة حسب حالة القنوات.",
        "إحساس بسيط بعدها لأيام شيء متوقع.",
        "الطبيب ممكن يقترح تاج لحماية السنّة من الكسر.",
      ],
      en: [
        "It may take more than one visit depending on the canals.",
        "Mild tenderness for a few days afterwards is expected.",
        "Your dentist may recommend a crown to protect the tooth from fracturing.",
      ],
    },
    steps: {
      ar: [
        { title: "التشخيص", text: "فحص وأشعة لتحديد السنّة وحالة القنوات." },
        { title: "التخدير والتنظيف", text: "تخدير موضعي ثم إزالة النسيج الملتهب وتنظيف القنوات." },
        { title: "الحشو", text: "قفل القنوات بمادة مخصوصة وحشو مؤقت أو نهائي." },
        { title: "الحماية", text: "حشو نهائي أو تاج حسب ما يحتاجه السن." },
      ],
      en: [
        { title: "Diagnosis", text: "Examination and X-rays to identify the tooth and the canals' condition." },
        { title: "Anaesthetic and cleaning", text: "Local anaesthetic, then the inflamed tissue is removed and canals cleaned." },
        { title: "Sealing", text: "Canals are sealed with a dedicated material and a temporary or final filling placed." },
        { title: "Protection", text: "A final filling or crown, as the tooth needs." },
      ],
    },
    faqs: {
      ar: [
        { q: "علاج العصب بيوجع؟", a: "بيتعمل بتخدير موضعي، ومعظم الناس بيحسوا براحة بعده لأنه بيشيل سبب الألم. ممكن يكون فيه إحساس بسيط أيام." },
        { q: "ليه ما أخلعش السنّة وخلاص؟", a: "الحفاظ على السنّة الطبيعية غالبًا أفضل للعضّة والأسنان المجاورة، والخلع بيحتاج بعدها تعويض. الطبيب هيشرحلك الخيارين." },
      ],
      en: [
        { q: "Is root canal treatment painful?", a: "It's done under local anaesthetic, and most people feel relief because the cause of pain is removed. Some tenderness for a few days is possible." },
        { q: "Why not just remove the tooth?", a: "Keeping a natural tooth is usually better for your bite and neighbouring teeth, and an extraction needs replacing afterwards. Your dentist will explain both options." },
      ],
    },
  },
  {
    slug: "dental-cleaning",
    icon: "cleaning",
    title: { ar: "تنظيف الأسنان", en: "Dental cleaning" },
    summary: {
      ar: "إزالة الجير والبلاك اللي الفرشاة ما بتوصلهوش، مع فحص دوري للثة والأسنان.",
      en: "Removing tartar and plaque your brush can't reach, together with a routine check of gums and teeth.",
    },
    intro: {
      ar: [
        "حتى مع التفريش المنتظم، الجير بيتراكم في أماكن صعب توصلها. التنظيف في العيادة بيشيله وبيقلل فرصة التهاب اللثة والتسوس.",
        "الزيارة دي فرصة كمان نكشف على الأسنان ونلاحظ أي مشكلة بدري وهي لسه بسيطة.",
      ],
      en: [
        "Even with regular brushing, tartar builds up in hard-to-reach places. A professional cleaning removes it and lowers the risk of gum inflammation and decay.",
        "The visit is also a chance to examine your teeth and catch problems early, while they are still small.",
      ],
    },
    suitableFor: {
      ar: "الكل، كجزء من العناية الدورية، وخصوصًا لو اللثة بتنزف وقت التفريش.",
      en: "Everyone, as part of routine care — especially if your gums bleed when you brush.",
    },
    benefits: {
      ar: [
        "لثة أصح ونفَس أنضف.",
        "اكتشاف مبكر للتسوس ومشاكل اللثة.",
        "إزالة التصبغات السطحية.",
      ],
      en: [
        "Healthier gums and fresher breath.",
        "Early detection of decay and gum problems.",
        "Removal of surface stains.",
      ],
    },
    considerations: {
      ar: [
        "لو فيه التهاب لثة متقدم ممكن نحتاج تنظيف أعمق على أكتر من جلسة.",
        "حساسية خفيفة بعد التنظيف شيء وارد.",
      ],
      en: [
        "Advanced gum inflammation may need a deeper cleaning over more than one visit.",
        "Mild sensitivity after a cleaning is possible.",
      ],
    },
    steps: {
      ar: [
        { title: "فحص", text: "كشف على الأسنان واللثة." },
        { title: "إزالة الجير", text: "تنظيف بالأدوات أو الموجات فوق الصوتية." },
        { title: "تلميع", text: "إزالة التصبغات السطحية وتنعيم الأسطح." },
        { title: "نصايح", text: "طريقة التفريش والخيط المناسبة ليك وموعد الزيارة الجاية." },
      ],
      en: [
        { title: "Examination", text: "A check of teeth and gums." },
        { title: "Scaling", text: "Tartar removed with hand or ultrasonic instruments." },
        { title: "Polishing", text: "Surface stains removed and surfaces smoothed." },
        { title: "Advice", text: "Brushing and flossing tips for you, and when to come back." },
      ],
    },
    faqs: {
      ar: [
        { q: "أعمل تنظيف كل قد إيه؟", a: "كتير من الناس بيحتاجوه مرة أو مرتين في السنة، لكن الطبيب بيحدد المدة المناسبة حسب حالة اللثة." },
        { q: "هل التنظيف بيبرد الأسنان؟", a: "لا، التنظيف بيشيل الجير والبلاك من على السطح ومش بيشيل من المينا." },
      ],
      en: [
        { q: "How often should I have a cleaning?", a: "Many people need one or two a year, but your dentist will set the interval based on your gums." },
        { q: "Does cleaning wear down teeth?", a: "No. Cleaning removes tartar and plaque from the surface; it doesn't remove enamel." },
      ],
    },
  },
  {
    slug: "pediatric-dentistry",
    icon: "pediatric",
    title: { ar: "أسنان الأطفال", en: "Pediatric dentistry" },
    summary: {
      ar: "رعاية أسنان الأطفال من أول سنّة، بأسلوب هادي يخلّي زيارة الدكتور تجربة عادية مش مخيفة.",
      en: "Care for children's teeth from the first tooth, in a calm way that makes visiting the dentist feel ordinary rather than frightening.",
    },
    intro: {
      ar: [
        "الأسنان اللبني مهمة: بتساعد الطفل يمضغ ويتكلم، وبتحجز مكان الأسنان الدايمة. الاهتمام بيها بدري بيوفر مشاكل كتير بعدين.",
        "بنشرح للطفل اللي هيحصل بكلام بسيط، وبنشرح للأهل إزاي يهتموا بأسنانه في البيت.",
      ],
      en: [
        "Baby teeth matter: they help children chew and speak, and they hold space for adult teeth. Looking after them early prevents many problems later.",
        "We explain what will happen to your child in simple words, and show parents how to care for their teeth at home.",
      ],
    },
    suitableFor: {
      ar: "الأطفال من ظهور أول سنّة، ومتابعة دورية لحد ظهور الأسنان الدايمة.",
      en: "Children from their first tooth, with regular check-ups as adult teeth come in.",
    },
    benefits: {
      ar: [
        "اكتشاف التسوس بدري وعلاجه وهو بسيط.",
        "إجراءات وقائية زي الفلورايد وسد الشقوق حسب احتياج الطفل.",
        "علاقة مريحة مع دكتور الأسنان من الصغر.",
      ],
      en: [
        "Decay found early and treated while it's small.",
        "Preventive care such as fluoride and fissure sealants, as your child needs.",
        "A relaxed relationship with the dentist from an early age.",
      ],
    },
    considerations: {
      ar: [
        "بعض الأطفال محتاجين زيارة تعارف قبل أي علاج.",
        "وجود أحد الوالدين بيطمّن الطفل، والطبيب هيقولك إمتى ده أنسب.",
      ],
      en: [
        "Some children need a get-to-know-you visit before any treatment.",
        "Having a parent present reassures many children; your dentist will advise when that helps most.",
      ],
    },
    steps: {
      ar: [
        { title: "تعارف", text: "الطفل يتعرف على المكان والأدوات بهدوء." },
        { title: "كشف", text: "فحص الأسنان واللثة والعضّة." },
        { title: "وقاية أو علاج", text: "فلورايد أو سد شقوق أو علاج تسوس حسب الحاجة." },
        { title: "نصايح للأهل", text: "التفريش والأكل والمتابعة الجاية." },
      ],
      en: [
        { title: "Getting to know us", text: "Your child meets the room and instruments calmly." },
        { title: "Check-up", text: "Teeth, gums and bite examined." },
        { title: "Prevention or treatment", text: "Fluoride, sealants or treating decay as needed." },
        { title: "Advice for parents", text: "Brushing, diet and the next visit." },
      ],
    },
    faqs: {
      ar: [
        { q: "إمتى أول زيارة للدكتور؟", a: "يُنصح بأول زيارة مع ظهور أول سنّة أو حوالين أول عيد ميلاد." },
        { q: "ليه أعالج سنّة لبني هتقع؟", a: "التسوس في السنّة اللبني ممكن يسبب ألم وعدوى ويأثر على السنّة الدايمة اللي تحتها، وفقدانها بدري ممكن يأثر على ترتيب الأسنان." },
      ],
      en: [
        { q: "When should the first visit be?", a: "A first visit is recommended when the first tooth appears or around the first birthday." },
        { q: "Why treat a baby tooth that will fall out?", a: "Decay in a baby tooth can cause pain and infection and affect the adult tooth beneath it, and losing it early can affect how teeth line up." },
      ],
    },
  },
  {
    slug: "crowns-and-veneers",
    icon: "crown",
    title: { ar: "التركيبات والفينير", en: "Crowns and veneers" },
    summary: {
      ar: "تيجان لحماية السنّة الضعيفة أو المكسورة، وفينير لتحسين شكل الأسنان الأمامية.",
      en: "Crowns to protect weak or broken teeth, and veneers to improve the look of front teeth.",
    },
    intro: {
      ar: [
        "التاج (الطربوش) بيغطي السنّة كلها عشان يحميها ويرجّع شكلها، وبيُستخدم بعد علاج العصب أو مع الكسور الكبيرة. الفينير قشرة رفيعة بتغطي الوش الأمامي للسنّة لتحسين اللون أو الشكل.",
        "بنختار المادة (زركونيا، إيماكس، أو غيرها) حسب مكان السنّة وقوة العضّة والشكل المطلوب، ونشرحلك الفرق بينهم.",
      ],
      en: [
        "A crown covers the whole tooth to protect it and restore its shape, often after root canal treatment or a large fracture. A veneer is a thin shell over the front of a tooth to improve its colour or shape.",
        "We choose the material (zirconia, lithium disilicate or others) based on the tooth's position, your bite and the look you want, and explain the differences.",
      ],
    },
    suitableFor: {
      ar: "اللي عنده سنّة ضعيفة أو مكسورة أو معالجة عصب (للتاج)، أو تغيّر لون أو شكل في الأسنان الأمامية (للفينير).",
      en: "Teeth that are weak, broken or root-treated (crowns), or front teeth with discolouration or uneven shape (veneers).",
    },
    benefits: {
      ar: [
        "حماية السنّة من الكسر.",
        "شكل ولون متناسقين مع باقي الأسنان.",
        "خيارات مواد متعددة حسب الاحتياج.",
      ],
      en: [
        "Protects the tooth from fracturing.",
        "Shape and colour that blend with your other teeth.",
        "Several materials to suit different needs.",
      ],
    },
    considerations: {
      ar: [
        "التاج والفينير بيحتاجوا تحضير للسنّة، وده مش ممكن الرجوع فيه.",
        "محتاجين عناية يومية ومتابعة زي الأسنان الطبيعية.",
        "عادات زي الضغط على الأسنان ممكن تأثر عليهم، فبلّغ الطبيب.",
      ],
      en: [
        "Crowns and veneers require preparing the tooth, which can't be undone.",
        "They need daily care and check-ups like natural teeth.",
        "Habits such as grinding can affect them, so tell your dentist.",
      ],
    },
    steps: {
      ar: [
        { title: "الفحص واختيار الحل", text: "تحديد هل تاج ولا فينير ولا حل تاني أنسب." },
        { title: "التحضير والمقاس", text: "تحضير السنّة وأخذ المقاس واختيار اللون." },
        { title: "تركيبة مؤقتة", text: "حماية السنّة لحد ما التركيبة النهائية تخلص في المعمل." },
        { title: "التركيب", text: "تثبيت التركيبة النهائية ومراجعة العضّة." },
      ],
      en: [
        { title: "Examination and choice", text: "Deciding whether a crown, veneer or another option fits best." },
        { title: "Preparation and impressions", text: "The tooth is prepared, impressions taken and the shade chosen." },
        { title: "Temporary", text: "The tooth is protected while the final restoration is made in the lab." },
        { title: "Fitting", text: "The final crown or veneer is bonded and the bite checked." },
      ],
    },
    faqs: {
      ar: [
        { q: "أيهما أنسب ليا: تاج ولا فينير؟", a: "التاج للسنّة اللي محتاجة حماية وتقوية، والفينير لتحسين شكل سنّة سليمة. الطبيب بيحدد بعد الفحص." },
        { q: "شكلها هيبان صناعي؟", a: "بنختار اللون والشكل بحيث يتناسقوا مع أسنانك، وبنراجع معاك قبل التثبيت النهائي." },
      ],
      en: [
        { q: "Crown or veneer — which suits me?", a: "A crown is for a tooth that needs protection and strength; a veneer improves the look of a healthy tooth. Your dentist decides after examining you." },
        { q: "Will it look artificial?", a: "We match colour and shape to your teeth and review them with you before the final fitting." },
      ],
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
