import { GoogleGenerativeAI, SchemaType, type Schema } from "@google/generative-ai";
import { progressionStages } from "./progression-stages";

export const productResultSchema: Schema = {
  type: SchemaType.OBJECT,
  properties: {
    title: { type: SchemaType.STRING, description: "Nama produk yang ringkas dan menjual" },
    positioning: {
      type: SchemaType.OBJECT,
      properties: {
        targetAudience: { type: SchemaType.STRING, description: "Siapa target audiens utama" },
        problem: { type: SchemaType.STRING, description: "Masalah utama yang dipecahkan produk ini" },
        valueProposition: { type: SchemaType.STRING, description: "Value proposition utama" },
      },
      required: ["targetAudience", "problem", "valueProposition"],
    },
    copywriting: {
      type: SchemaType.OBJECT,
      properties: {
        headline: { type: SchemaType.STRING },
        tagline: { type: SchemaType.STRING },
        description: { type: SchemaType.STRING, description: "Deskripsi produk 2-3 paragraf" },
        valueProps: {
          type: SchemaType.ARRAY,
          items: { type: SchemaType.STRING },
          description: "3-5 value props singkat",
        },
      },
      required: ["headline", "tagline", "description", "valueProps"],
    },
    landingPage: {
      type: SchemaType.OBJECT,
      properties: {
        hero: { type: SchemaType.STRING, description: "Copy section hero" },
        features: {
          type: SchemaType.ARRAY,
          items: {
            type: SchemaType.OBJECT,
            properties: {
              title: { type: SchemaType.STRING },
              description: { type: SchemaType.STRING },
            },
            required: ["title", "description"],
          },
        },
        testimonialPlaceholder: { type: SchemaType.STRING, description: "Contoh testimoni placeholder" },
        cta: { type: SchemaType.STRING, description: "Copy call-to-action utama" },
        faq: {
          type: SchemaType.ARRAY,
          items: {
            type: SchemaType.OBJECT,
            properties: {
              question: { type: SchemaType.STRING },
              answer: { type: SchemaType.STRING },
            },
            required: ["question", "answer"],
          },
        },
        objections: {
          type: SchemaType.ARRAY,
          items: {
            type: SchemaType.OBJECT,
            properties: {
              objection: { type: SchemaType.STRING, description: "Keberatan/keraguan umum calon pembeli, mis. 'Terlalu mahal', 'Saya bisa cari gratisan'" },
              response: { type: SchemaType.STRING, description: "Cara menjawab keberatan ini dalam copy (bukan hanya membantah, tapi reframe value)" },
            },
            required: ["objection", "response"],
          },
          description: "3-4 keberatan umum calon pembeli dan cara menjawabnya",
        },
      },
      required: ["hero", "features", "testimonialPlaceholder", "cta", "faq", "objections"],
    },
    pricing: {
      type: SchemaType.OBJECT,
      properties: {
        model: { type: SchemaType.STRING, description: "Model harga yang direkomendasikan, mis. subscription, one-time, freemium" },
        rationale: { type: SchemaType.STRING, description: "Alasan memilih model harga ini" },
        tiers: {
          type: SchemaType.ARRAY,
          items: {
            type: SchemaType.OBJECT,
            properties: {
              name: { type: SchemaType.STRING },
              price: { type: SchemaType.STRING },
              features: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
            },
            required: ["name", "price", "features"],
          },
        },
      },
      required: ["model", "rationale", "tiers"],
    },
    seo: {
      type: SchemaType.OBJECT,
      properties: {
        primaryKeywords: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
        metaTitle: { type: SchemaType.STRING },
        metaDescription: { type: SchemaType.STRING },
        blogIdeas: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING }, description: "3-5 ide judul artikel blog" },
      },
      required: ["primaryKeywords", "metaTitle", "metaDescription", "blogIdeas"],
    },
    promotion: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          platform: { type: SchemaType.STRING },
          angle: { type: SchemaType.STRING, description: "Ide angle/hook iklan untuk platform ini" },
        },
        required: ["platform", "angle"],
      },
      description: "Ide promosi untuk 2-3 platform berbeda",
    },
    funnelStages: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          stage: { type: SchemaType.STRING, description: "Nama stage funnel: 'Awareness', 'Consideration', atau 'Conversion'" },
          goal: { type: SchemaType.STRING, description: "Tujuan utama di stage ini untuk calon pelanggan" },
          content: { type: SchemaType.STRING, description: "Jenis konten/aktivitas yang sesuai di stage ini, spesifik untuk produk ini" },
          cta: { type: SchemaType.STRING, description: "CTA yang sesuai untuk stage ini" },
        },
        required: ["stage", "goal", "content", "cta"],
      },
      description: "Pemetaan 3 tahap customer journey: Awareness, Consideration, Conversion",
    },
    kpiTargets: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          channel: { type: SchemaType.STRING, description: "Channel/aktivitas yang diukur, mis. 'Landing Page', 'Instagram Ads', 'Email List'" },
          metric: { type: SchemaType.STRING, description: "Metrik yang dipantau, mis. 'Conversion Rate', 'CTR', 'Open Rate'" },
          target: { type: SchemaType.STRING, description: "Target angka realistis untuk tahap awal, mis. '2-3%'" },
          why: { type: SchemaType.STRING, description: "Kenapa metrik ini penting dipantau di tahap ini" },
        },
        required: ["channel", "metric", "target", "why"],
      },
      description: "3-5 metrik kunci yang harus dipantau user untuk validasi awal produk ini",
    },
    brandVoice: {
      type: SchemaType.OBJECT,
      properties: {
        tone: { type: SchemaType.STRING, description: "Deskripsi tone/gaya komunikasi brand ini, mis. 'Santai tapi kredibel, seperti teman yang paham masalahmu'" },
        doList: {
          type: SchemaType.ARRAY,
          items: { type: SchemaType.STRING },
          description: "3-5 hal yang harus dilakukan dalam komunikasi (kata/gaya yang dipakai)",
        },
        dontList: {
          type: SchemaType.ARRAY,
          items: { type: SchemaType.STRING },
          description: "3-5 hal yang harus dihindari dalam komunikasi (kata/gaya yang tidak sesuai)",
        },
        sampleSentence: {
          type: SchemaType.STRING,
          description: "1 contoh kalimat yang mencerminkan tone ini, relevan untuk produk ini",
        },
      },
      required: ["tone", "doList", "dontList", "sampleSentence"],
    },
    launchPlan: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          phase: { type: SchemaType.STRING, description: "Nama fase, mis. 'Pra-Launch (H-7)', 'Launch Day', 'Pasca-Launch (Minggu 1-2)'" },
          timeframe: { type: SchemaType.STRING, description: "Rentang waktu fase ini" },
          actions: {
            type: SchemaType.ARRAY,
            items: { type: SchemaType.STRING },
            description: "2-4 aksi konkret yang harus dilakukan di fase ini",
          },
        },
        required: ["phase", "timeframe", "actions"],
      },
      description: "3-4 fase rencana peluncuran, berurutan dari pra-launch sampai pasca-launch",
    },
    competitiveAnalysis: {
      type: SchemaType.OBJECT,
      properties: {
        competitors: {
          type: SchemaType.ARRAY,
          items: {
            type: SchemaType.OBJECT,
            properties: {
              name: { type: SchemaType.STRING, description: "Nama kompetitor/alternatif (boleh kategori umum jika tidak ada nama spesifik, mis. 'Jasa freelance di Fiverr')" },
              price: { type: SchemaType.STRING, description: "Estimasi harga kompetitor" },
              weakness: { type: SchemaType.STRING, description: "Kelemahan/gap kompetitor ini yang bisa dimanfaatkan" },
            },
            required: ["name", "price", "weakness"],
          },
          description: "3-5 kompetitor atau alternatif yang dipakai target audiens saat ini",
        },
        differentiation: {
          type: SchemaType.STRING,
          description: "1-2 kalimat: kenapa produk ini lebih baik/berbeda dibanding semua kompetitor di atas",
        },
      },
      required: ["competitors", "differentiation"],
    },
    leadMagnet: {
      type: SchemaType.OBJECT,
      properties: {
        idea: { type: SchemaType.STRING, description: "Ide lead magnet gratis yang relevan dengan produk ini (mis. mini-checklist, template gratis, cheat sheet)" },
        format: { type: SchemaType.STRING, description: "Format lead magnet, mis. PDF, Google Sheet, video singkat" },
        cta: { type: SchemaType.STRING, description: "Copy CTA untuk menawarkan lead magnet ini" },
      },
      required: ["idea", "format", "cta"],
    },
    onboarding: {
      type: SchemaType.OBJECT,
      properties: {
        welcomeMessage: { type: SchemaType.STRING, description: "Pesan welcome yang dilihat pembeli segera setelah membeli, membangun ekspektasi dan rasa senang" },
        firstSteps: {
          type: SchemaType.ARRAY,
          items: { type: SchemaType.STRING },
          description: "3-4 langkah pertama yang harus dilakukan pembeli agar segera merasakan value produk (quick win)",
        },
      },
      required: ["welcomeMessage", "firstSteps"],
    },
    referralIdea: {
      type: SchemaType.OBJECT,
      properties: {
        incentive: { type: SchemaType.STRING, description: "Insentif konkret untuk pembeli yang mereferensikan produk ini ke orang lain" },
        mechanism: { type: SchemaType.STRING, description: "Cara kerja program referral ini secara sederhana (siapa dapat apa, gimana triggernya)" },
      },
      required: ["incentive", "mechanism"],
    },
    abTestIdeas: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          element: { type: SchemaType.STRING, description: "Elemen yang di-test, mis. 'Headline Landing Page', 'CTA Utama'" },
          variantA: { type: SchemaType.STRING, description: "Varian A (boleh sama dengan yang sudah ada di copywriting/landingPage)" },
          variantB: { type: SchemaType.STRING, description: "Varian B sebagai alternatif untuk di-split-test" },
        },
        required: ["element", "variantA", "variantB"],
      },
      description: "2-3 ide A/B test untuk elemen-elemen kunci (headline, CTA) yang terkait dengan kpiTargets",
    },
  },
  required: ["title", "positioning", "copywriting", "landingPage", "pricing", "seo", "promotion", "funnelStages", "kpiTargets", "brandVoice", "launchPlan", "competitiveAnalysis", "leadMagnet", "onboarding", "referralIdea", "abTestIdeas"],
};

export interface ProductResult {
  title: string;
  positioning: {
    targetAudience: string;
    problem: string;
    valueProposition: string;
  };
  copywriting: {
    headline: string;
    tagline: string;
    description: string;
    valueProps: string[];
  };
  landingPage: {
    hero: string;
    features: { title: string; description: string }[];
    testimonialPlaceholder: string;
    cta: string;
    faq: { question: string; answer: string }[];
    objections: { objection: string; response: string }[];
  };
  pricing: {
    model: string;
    rationale: string;
    tiers: { name: string; price: string; features: string[] }[];
  };
  seo: {
    primaryKeywords: string[];
    metaTitle: string;
    metaDescription: string;
    blogIdeas: string[];
  };
  promotion: { platform: string; angle: string }[];
  funnelStages: { stage: string; goal: string; content: string; cta: string }[];
  kpiTargets: { channel: string; metric: string; target: string; why: string }[];
  brandVoice: {
    tone: string;
    doList: string[];
    dontList: string[];
    sampleSentence: string;
  };
  launchPlan: { phase: string; timeframe: string; actions: string[] }[];
  competitiveAnalysis: {
    competitors: { name: string; price: string; weakness: string }[];
    differentiation: string;
  };
  leadMagnet: {
    idea: string;
    format: string;
    cta: string;
  };
  onboarding: {
    welcomeMessage: string;
    firstSteps: string[];
  };
  referralIdea: {
    incentive: string;
    mechanism: string;
  };
  abTestIdeas: { element: string; variantA: string; variantB: string }[];
}

export async function generateProductPlan(apiKey: string, idea: string): Promise<ProductResult> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: productResultSchema,
    },
  });

  const result = await model.generateContent(buildGenerationPrompt(idea));
  return JSON.parse(result.response.text()) as ProductResult;
}

export interface BrainstormIdea {
  idea: string;
  fitNote?: string;
  fitScore?: number;
}

export async function brainstormIdeas(
  apiKey: string,
  interest: string,
  coreProfile?: CoreProfile | null
): Promise<BrainstormIdea[]> {
  const genAI = new GoogleGenerativeAI(apiKey);

  const ideaProperties: Record<string, Schema> = {
    idea: { type: SchemaType.STRING, description: "Ide produk, 1-2 kalimat" },
  };
  const ideaRequired = ["idea"];

  if (coreProfile) {
    ideaProperties.fitScore = {
      type: SchemaType.NUMBER,
      description: "Skor kecocokan 0-100 antara ide ini dengan profil orang ini, berdasarkan skill terbukti, sumber daya, dan bukti permintaan",
    };
    ideaProperties.fitNote = {
      type: SchemaType.STRING,
      description: "1 kalimat singkat: kenapa/seberapa ide ini cocok dengan profil orang ini (skill, sumber daya, atau bukti permintaan yang dimiliki)",
    };
    ideaRequired.push("fitScore", "fitNote");
  }

  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: {
        type: SchemaType.OBJECT,
        properties: {
          ideas: {
            type: SchemaType.ARRAY,
            items: {
              type: SchemaType.OBJECT,
              properties: ideaProperties,
              required: ideaRequired,
            },
            description: "5 ide produk konkret yang bisa dijual",
          },
        },
        required: ["ideas"],
      },
    },
  });

  const result = await model.generateContent(buildBrainstormPrompt(interest, coreProfile));
  const parsed = JSON.parse(result.response.text()) as { ideas: BrainstormIdea[] };
  return parsed.ideas;
}

function buildBrainstormPrompt(interest: string, coreProfile?: CoreProfile | null): string {
  const profileBlock = coreProfile
    ? `

Berikut profil orang ini (berbasis bukti nyata dari cerita mereka):
- Skill terbukti: ${coreProfile.provenSkills.join(", ")}
- Bukti permintaan dari orang lain: ${coreProfile.evidenceOfDemand.join(", ")}
- Jam per minggu tersedia: ${coreProfile.weeklyHours}
- Modal awal: ${coreProfile.startingCapital}
- Platform yang sudah dimiliki: ${coreProfile.existingPlatforms.join(", ") || "tidak ada"}

Untuk SETIAP ide, tambahkan:
- "fitScore": skor 0-100 seberapa cocok ide ini dengan profil di atas (skill terbukti, sumber daya, bukti permintaan). Beri skor yang bervariasi dan jujur — jangan semua ide diberi skor tinggi.
- "fitNote": 1 kalimat singkat yang menjelaskan kenapa/seberapa ide ini cocok (atau tidak cocok) dengan profil di atas — berbasis bukti, jangan generik.`
    : "";

  return `Kamu adalah konsultan strategi produk dan marketing berpengalaman.

Seseorang ingin membuat produk yang bisa dijual, tapi belum punya ide spesifik. Berikut minat/niche/konteks mereka:
"${interest}"

Berikan 5 ide produk konkret yang:
- Realistis untuk dibuat oleh individu atau tim kecil
- Punya target pasar yang jelas
- Punya potensi monetisasi yang jelas (jasa, digital product, SaaS kecil, dll)
- Ditulis singkat (1-2 kalimat per ide), dalam Bahasa Indonesia${profileBlock}`;
}

export const emailSequenceSchema: Schema = {
  type: SchemaType.OBJECT,
  properties: {
    emails: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          type: { type: SchemaType.STRING, description: "Jenis email, mis. Welcome, Nurture, Promo, Retention" },
          subject: { type: SchemaType.STRING, description: "Subject line email" },
          body: { type: SchemaType.STRING, description: "Isi email lengkap" },
        },
        required: ["type", "subject", "body"],
      },
      description: "4-6 email sequence: kombinasi onboarding/konversi (Welcome, Nurture, Promo) DAN minimal 1 email Retention untuk pelanggan yang sudah membeli (follow-up penggunaan, cross-sell, atau minta referral)",
    },
  },
  required: ["emails"],
};

export interface EmailSequenceResult {
  emails: { type: string; subject: string; body: string }[];
}

export async function generateEmailSequence(apiKey: string, result: ProductResult): Promise<EmailSequenceResult> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: emailSequenceSchema,
    },
  });

  const result_ = await model.generateContent(buildEmailSequencePrompt(result));
  return JSON.parse(result_.response.text()) as EmailSequenceResult;
}

export const socialContentSchema: Schema = {
  type: SchemaType.OBJECT,
  properties: {
    posts: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          platform: { type: SchemaType.STRING, description: "Platform, mis. Instagram, TikTok, LinkedIn" },
          format: { type: SchemaType.STRING, description: "Format konten, mis. Reels, Carousel, Story" },
          caption: { type: SchemaType.STRING, description: "Caption lengkap siap pakai termasuk hook dan CTA" },
          hashtags: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING }, description: "5-10 hashtag relevan" },
        },
        required: ["platform", "format", "caption", "hashtags"],
      },
      description: "4-6 ide konten media sosial siap posting untuk beberapa platform",
    },
  },
  required: ["posts"],
};

export interface SocialContentResult {
  posts: { platform: string; format: string; caption: string; hashtags: string[] }[];
}

export async function generateSocialContent(apiKey: string, result: ProductResult): Promise<SocialContentResult> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: socialContentSchema,
    },
  });

  const result_ = await model.generateContent(buildSocialContentPrompt(result));
  return JSON.parse(result_.response.text()) as SocialContentResult;
}

function buildEmailSequencePrompt(result: ProductResult): string {
  return `Kamu adalah copywriter email marketing berpengalaman.

Berikut adalah strategi marketing untuk sebuah produk:
- Nama produk: ${result.title}
- Target audiens: ${result.positioning.targetAudience}
- Masalah yang dipecahkan: ${result.positioning.problem}
- Value proposition: ${result.positioning.valueProposition}
- Headline: ${result.copywriting.headline}
- Deskripsi: ${result.copywriting.description}

Buatkan email sequence (4-6 email) untuk mengonversi calon pelanggan yang baru bergabung ke email list DAN menjaga pelanggan yang sudah membeli, dalam Bahasa Indonesia. Sertakan minimal: email welcome/perkenalan, email nurture (edukasi/value), email promo/penawaran, dan minimal 1 email Retention (dikirim setelah pembelian — follow-up penggunaan produk, cross-sell/upsell relevan, atau minta testimoni/referral). Tulis subject line yang menarik dan isi email yang lengkap, siap kirim.`;
}

function buildSocialContentPrompt(result: ProductResult): string {
  return `Kamu adalah social media content strategist berpengalaman.

Berikut adalah strategi marketing untuk sebuah produk:
- Nama produk: ${result.title}
- Target audiens: ${result.positioning.targetAudience}
- Value proposition: ${result.positioning.valueProposition}
- Tagline: ${result.copywriting.tagline}
- Value props: ${result.copywriting.valueProps.join(", ")}

Buatkan 4-6 ide konten media sosial siap posting untuk platform yang relevan dengan target audiens produk ini (mis. Instagram, TikTok, LinkedIn, Facebook), dalam Bahasa Indonesia. Setiap ide harus punya caption lengkap (dengan hook di awal dan CTA di akhir) serta hashtag relevan.`;
}

function buildGenerationPrompt(idea: string): string {
  return `Kamu adalah konsultan marketing dan growth yang menguasai framework-framework berikut:
- Positioning & messaging (siapa target, masalah apa, value proposition yang jelas dan dibedakan dari kompetitor)
- Copywriting berbasis hook dan benefit-driven (bukan sekadar fitur)
- Landing page conversion-focused (hero yang jelas, fitur sebagai benefit, social proof, CTA kuat, FAQ yang mengatasi objection)
- Objection handling (identifikasi keberatan/keraguan umum calon pembeli dan reframe value untuk menjawabnya)
- Metrics & KPI (tentukan metrik kunci yang harus dipantau per channel untuk validasi awal, dengan target realistis)
- Customer journey/funnel mapping (Awareness, Consideration, Conversion — tentukan konten dan CTA yang sesuai tiap tahap)
- Pricing strategy (value-based pricing, tiering yang mendorong upgrade)
- SEO dasar (keyword relevan, meta tag yang menarik klik, ide konten yang menjawab search intent)
- Ad angles per platform (disesuaikan dengan gaya dan audiens platform masing-masing)
- Competitive analysis (riset alternatif yang sudah dipakai target audiens, cari gap/kelemahan mereka, dan rumuskan diferensiasi yang jelas)
- Launch plan (rencana peluncuran bertahap: pra-launch, launch day, pasca-launch, dengan aksi konkret tiap fase)
- Brand voice/tone guide (gaya komunikasi yang konsisten — apa yang harus dilakukan dan dihindari dalam semua copy)
- Lead magnet (ide konten gratis berkualitas tinggi untuk menarik calon pembeli masuk ke funnel sebelum membeli produk berbayar)
- Onboarding/first-use experience (pesan welcome dan langkah-langkah awal yang membuat pembeli baru segera merasakan quick win dari produk)
- Referral/growth loop (insentif dan mekanisme sederhana agar pembeli yang puas merekomendasikan produk ke orang lain)
- A/B testing (ide eksperimen untuk elemen kunci seperti headline atau CTA, dikaitkan dengan metrik/KPI yang sudah ditentukan)

Berikut ide produk dari user:
"${idea}"

Buatkan strategi marketing A-Z yang lengkap dan actionable untuk produk ini, dalam Bahasa Indonesia. Terapkan framework-framework di atas. Jangan terlalu generik — sesuaikan dengan konteks spesifik produk ini.`;
}

export const coreProfileQuestions: { key: string; question: string }[] = [
  {
    key: "provenProblem",
    question:
      "Ceritakan satu kali kamu berhasil menyelesaikan masalah sendiri tanpa bantuan orang lain (contoh: berhasil turun berat badan, lunas hutang, belajar skill baru sampai jago, dll). Apa masalahnya dan bagaimana kamu menyelesaikannya?",
  },
  {
    key: "askedForHelp",
    question:
      "Hal apa yang paling sering orang lain minta bantuan atau nasihat dari kamu? Ceritakan satu contoh nyata kapan itu terjadi.",
  },
  {
    key: "consistency",
    question:
      "Ceritakan satu hal yang pernah kamu kerjakan secara konsisten (tanpa berhenti) dalam waktu cukup lama. Berapa lama, dan apa yang membuatmu bisa konsisten?",
  },
  {
    key: "giveUpPattern",
    question:
      "Ceritakan satu kali kamu berhenti atau menyerah dari sebuah rencana/proyek. Apa yang terjadi sampai kamu berhenti?",
  },
  {
    key: "resources",
    question:
      "Berapa jam per minggu yang realistis bisa kamu luangkan untuk produk baru, dan berapa modal (uang) yang kamu siap keluarkan di awal? Sebutkan juga platform/komunitas yang sudah kamu punya (kalau ada).",
  },
];

export const coreProfileSchema: Schema = {
  type: SchemaType.OBJECT,
  properties: {
    provenSkills: {
      type: SchemaType.ARRAY,
      items: { type: SchemaType.STRING },
      description: "Skill/pengalaman nyata yang terbukti dari cerita user (bukan aspirasi)",
    },
    evidenceOfDemand: {
      type: SchemaType.ARRAY,
      items: { type: SchemaType.STRING },
      description: "Bukti bahwa orang lain sudah membutuhkan/meminta hal ini dari user",
    },
    consistencyPattern: {
      type: SchemaType.STRING,
      description: "Ringkasan pola konsistensi user: seberapa lama biasanya bisa konsisten dan dalam kondisi apa",
    },
    burnoutRisk: {
      type: SchemaType.STRING,
      description: "Ringkasan pola kapan user biasanya berhenti/menyerah, berdasarkan cerita give-up",
    },
    weeklyHours: { type: SchemaType.STRING, description: "Jam per minggu yang realistis tersedia" },
    startingCapital: { type: SchemaType.STRING, description: "Modal awal yang siap dikeluarkan" },
    existingPlatforms: {
      type: SchemaType.ARRAY,
      items: { type: SchemaType.STRING },
      description: "Platform/komunitas/audiens yang sudah dimiliki user",
    },
    summary: {
      type: SchemaType.STRING,
      description: "Ringkasan 2-3 kalimat tentang siapa user ini sebagai calon product builder, berbasis bukti dari cerita-cerita di atas",
    },
  },
  required: [
    "provenSkills",
    "evidenceOfDemand",
    "consistencyPattern",
    "burnoutRisk",
    "weeklyHours",
    "startingCapital",
    "existingPlatforms",
    "summary",
  ],
};

export interface CoreProfile {
  provenSkills: string[];
  evidenceOfDemand: string[];
  consistencyPattern: string;
  burnoutRisk: string;
  weeklyHours: string;
  startingCapital: string;
  existingPlatforms: string[];
  summary: string;
}

export async function buildCoreProfile(apiKey: string, answers: Record<string, string>): Promise<CoreProfile> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: coreProfileSchema,
    },
  });

  const result = await model.generateContent(buildCoreProfilePrompt(answers));
  return JSON.parse(result.response.text()) as CoreProfile;
}

function buildCoreProfilePrompt(answers: Record<string, string>): string {
  const lines = coreProfileQuestions.map(
    (q) => `Q: ${q.question}\nA: ${answers[q.key] || "(tidak dijawab)"}`
  );

  return `Kamu adalah analis yang menyusun profil seseorang berdasarkan cerita nyata mereka, untuk menentukan produk digital apa yang realistis mereka bangun.

Berikut hasil wawancara singkat:

${lines.join("\n\n")}

Dari cerita-cerita di atas (BUKAN dari apa yang mereka klaim secara abstrak, tapi dari BUKTI dalam cerita), ekstrak profil mereka. Jujur dan spesifik — kalau ceritanya menunjukkan pola gagal/berhenti, sebutkan apa adanya karena ini untuk membantu mereka, bukan menghakimi. Tulis dalam Bahasa Indonesia.`;
}

export const councilAnalysisSchema: Schema = {
  type: SchemaType.OBJECT,
  properties: {
    spectrumPosition: {
      type: SchemaType.STRING,
      description: "LOW CONSIDERATION atau HIGH CONSIDERATION untuk versi pertama produk ini, dengan alasan singkat mengacu ke core profile",
    },
    gapAnalysis: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          needed: { type: SchemaType.STRING },
          haveIt: { type: SchemaType.STRING, description: "Ya/Tidak/Sebagian, mengacu ke core profile" },
          gap: { type: SchemaType.STRING },
        },
        required: ["needed", "haveIt", "gap"],
      },
      description: "3-5 baris gap analysis: apa yang dibutuhkan produk vs apa yang user punya",
    },
    startingStageName: {
      type: SchemaType.STRING,
      description: "Nama stage realistis untuk mulai — HARUS salah satu dari persis: 'Starter', 'Niche Finder', 'Service Builder', 'Trust Builder', 'Premium Operator'",
    },
    startingStageReason: {
      type: SchemaType.STRING,
      description: "Alasan singkat mengapa stage ini yang realistis untuk mulai, mengacu ke core profile",
    },
    nextSteps: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          stage: { type: SchemaType.STRING, description: "Nama stage, HARUS salah satu dari 5 nama stage yang valid" },
          requiredOutput: { type: SchemaType.STRING, description: "Penjelasan singkat bagaimana checklist 'Output Wajib' stage ini diterapkan SPESIFIK untuk produk ini (jangan ulangi daftar checklist generik, beri konteks)" },
          graduationCriteria: { type: SchemaType.STRING, description: "Syarat konkret untuk naik ke stage berikutnya, dikontekstualkan ke produk ini" },
        },
        required: ["stage", "requiredOutput", "graduationCriteria"],
      },
      description: "Stage-stage berikutnya setelah starting stage (urut sesuai urutan progresi resmi). Sertakan sebanyak stage yang TERSISA setelah startingStageName, maksimal 2. Jika startingStageName adalah 'Premium Operator' (stage terakhir), array ini boleh KOSONG.",
    },
    personalWarnings: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          risk: { type: SchemaType.STRING, description: "Risiko user gagal/berhenti di jalur ini, berdasarkan profil (burnout, modal, waktu, dll)" },
          mitigation: { type: SchemaType.STRING, description: "1 mitigasi konkret" },
        },
        required: ["risk", "mitigation"],
      },
      description: "1-2 risiko personal paling signifikan + mitigasinya, berdasarkan core profile",
    },
    firstActionToday: {
      type: SchemaType.STRING,
      description: "1 aksi paling kecil yang bisa diselesaikan hari ini untuk mulai",
    },
    actionPlan: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          title: { type: SchemaType.STRING, description: "Nama langkah, singkat dan konkret" },
          reason: { type: SchemaType.STRING, description: "Kenapa langkah ini perlu dilakukan duluan — kaitkan dengan gap spesifik dari gapAnalysis" },
          how: { type: SchemaType.STRING, description: "Cara konkret melakukannya, langkah teknis/praktis" },
          effort: { type: SchemaType.STRING, description: "Estimasi waktu/usaha, mis. '1-2 jam', '3 hari'" },
        },
        required: ["title", "reason", "how", "effort"],
      },
      description: "Urutan langkah (3-6) yang HARUS dikerjakan untuk menutup gap terbesar di gapAnalysis sebelum lanjut ke nextSteps, diurutkan dari yang paling mendesak/jadi prasyarat duluan",
    },
  },
  required: ["spectrumPosition", "gapAnalysis", "startingStageName", "startingStageReason", "nextSteps", "personalWarnings", "firstActionToday", "actionPlan"],
};

export interface CouncilAnalysis {
  spectrumPosition: string;
  gapAnalysis: { needed: string; haveIt: string; gap: string }[];
  startingStageName: string;
  startingStageReason: string;
  nextSteps: { stage: string; requiredOutput: string; graduationCriteria: string }[];
  personalWarnings: { risk: string; mitigation: string }[];
  firstActionToday: string;
  actionPlan: { title: string; reason: string; how: string; effort: string }[];
}

export async function generateCouncilAnalysis(
  apiKey: string,
  coreProfile: CoreProfile,
  product: ProductResult
): Promise<CouncilAnalysis> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: councilAnalysisSchema,
    },
  });

  const result = await model.generateContent(buildCouncilAnalysisPrompt(coreProfile, product));
  return JSON.parse(result.response.text()) as CouncilAnalysis;
}

function buildCouncilAnalysisPrompt(coreProfile: CoreProfile, product: ProductResult): string {
  return `Kamu adalah "Product Council" — penasihat strategi produk digital yang menilai realistis tidaknya sebuah ide produk berdasarkan profil SPESIFIK orang ini. JANGAN beri saran generik.

=== PROFIL ORANG INI (berbasis bukti nyata) ===
Skill terbukti: ${coreProfile.provenSkills.join(", ")}
Bukti permintaan dari orang lain: ${coreProfile.evidenceOfDemand.join(", ")}
Pola konsistensi: ${coreProfile.consistencyPattern}
Risiko burnout/berhenti: ${coreProfile.burnoutRisk}
Jam per minggu tersedia: ${coreProfile.weeklyHours}
Modal awal: ${coreProfile.startingCapital}
Platform yang sudah dimiliki: ${coreProfile.existingPlatforms.join(", ") || "tidak ada"}
Ringkasan: ${coreProfile.summary}

=== PRODUK YANG DIRENCANAKAN ===
Nama: ${product.title}
Target audiens: ${product.positioning.targetAudience}
Masalah yang dipecahkan: ${product.positioning.problem}
Value proposition: ${product.positioning.valueProposition}
Diferensiasi vs kompetitor: ${product.competitiveAnalysis?.differentiation || "(belum ada data)"}
Customer journey yang direncanakan: ${
    product.funnelStages?.map((f) => `${f.stage} (${f.content})`).join("; ") || "(belum ada data)"
  }
Metrik kunci yang akan dipantau: ${
    product.kpiTargets?.map((k) => `${k.channel} - ${k.metric}`).join("; ") || "(belum ada data)"
  }
Fase awal rencana peluncuran: ${product.launchPlan?.[0]?.actions?.join("; ") || "(belum ada data)"}
Lead magnet yang sudah direncanakan: ${
    product.leadMagnet ? `${product.leadMagnet.idea} (${product.leadMagnet.format})` : "(belum ada data)"
  }
Ide referral/growth loop: ${product.referralIdea?.mechanism || "(belum ada data)"}

5 stage progresi resmi yang tersedia (urut dari paling murah/komoditas ke paling premium/trust-based), masing-masing dengan Output Wajib (checklist) dan Syarat Naik Stage yang SUDAH BAKU — gunakan ini sebagai acuan, JANGAN buat checklist baru:

${progressionStages
  .map(
    (s) => `${s.id + 1}. ${s.name} — ${s.goal}
   Output Wajib: ${s.requiredOutputs.join("; ")}
   Syarat Naik ke Stage Berikutnya: ${s.graduationCriteria.join("; ")}`
  )
  .join("\n")}

Berdasarkan PROFIL di atas (bukan asumsi atau potensi masa depan), berikan analisis: posisi spektrum awal, gap analysis, stage realistis untuk mulai (startingStageName HARUS salah satu dari 5 nama stage di atas, persis sama penulisannya) beserta alasannya, dan 2 stage berikutnya dengan requiredOutput & graduationCriteria yang mengontekstualkan checklist baku stage tersebut SPESIFIK untuk produk ini (jangan tulis ulang checklist generik mentah-mentah, jelaskan bagaimana menerapkannya ke produk ini).

Untuk gapAnalysis, manfaatkan juga data "customer journey", "metrik kunci", "fase awal rencana peluncuran", "lead magnet", dan "ide referral/growth loop" di atas — kalau ada elemen yang butuh sesuatu yang belum dimiliki user (misal funnel butuh email list tapi existingPlatforms kosong, atau metrik butuh traffic tapi user belum punya audiens), itu termasuk gap nyata yang harus disebutkan. Khususnya untuk stage "Trust Builder" yang mensyaratkan "1 lead magnet gratis yang mengarah ke produk berbayar" sebagai Output Wajib — jika produk ini sudah punya rencana lead magnet di atas, manfaatkan itu saat mengontekstualkan requiredOutput stage tersebut (jangan minta user membuat dari nol kalau sudah ada idenya).

Untuk personalWarning, berikan array berisi 1-2 risiko (bukan hanya 1) jika profil menunjukkan lebih dari satu masalah signifikan (misal: risiko burnout/berhenti DAN keterbatasan modal/waktu) — masing-masing dengan mitigasi konkretnya sendiri. Jika hanya ada 1 risiko signifikan, cukup 1 saja.

Tambahkan juga 1 aksi terkecil untuk hari ini.

Selain itu, buatkan "actionPlan": jika gapAnalysis menunjukkan ada kelemahan/kekurangan (gap) pada profil orang ini relatif terhadap produk ini, susun 3-6 langkah BERURUTAN yang harus dikerjakan DULU untuk menutup gap tersebut, sebelum realistis lanjut ke nextSteps. Setiap langkah harus konkret dan dapat dieksekusi (bukan teori), terkait langsung dengan gap spesifik, dan diurutkan berdasarkan prioritas/ketergantungan (langkah yang jadi prasyarat duluan). Jika gapAnalysis menunjukkan profil sudah cukup kuat (tidak ada gap besar), actionPlan bisa berisi langkah-langkah validasi awal yang tetap relevan.

Tulis semua dalam Bahasa Indonesia.`;
}
