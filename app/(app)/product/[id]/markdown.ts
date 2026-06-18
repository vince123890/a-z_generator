import { ProductResult, EmailSequenceResult, SocialContentResult } from "@/lib/gemini";

export function buildMarkdown(
  title: string,
  inputIdea: string,
  result: ProductResult,
  emailSequence?: EmailSequenceResult | null,
  socialContent?: SocialContentResult | null
): string {
  const lines: string[] = [];

  lines.push(`# ${title}`);
  lines.push("");
  lines.push(`_Ide awal: ${inputIdea}_`);
  lines.push("");

  lines.push("## Positioning");
  lines.push(`- **Target Audiens**: ${result.positioning.targetAudience}`);
  lines.push(`- **Masalah**: ${result.positioning.problem}`);
  lines.push(`- **Value Proposition**: ${result.positioning.valueProposition}`);
  lines.push("");

  lines.push("## Copywriting");
  lines.push(`**Headline**: ${result.copywriting.headline}`);
  lines.push("");
  lines.push(`**Tagline**: ${result.copywriting.tagline}`);
  lines.push("");
  lines.push(result.copywriting.description);
  lines.push("");
  lines.push("**Value Props**:");
  result.copywriting.valueProps.forEach((vp) => lines.push(`- ${vp}`));
  lines.push("");

  lines.push("## Customer Journey");
  result.funnelStages.forEach((f) => {
    lines.push(`### ${f.stage}`);
    lines.push(`- **Tujuan**: ${f.goal}`);
    lines.push(`- **Konten**: ${f.content}`);
    lines.push(`- **CTA**: ${f.cta}`);
    lines.push("");
  });

  lines.push("## Brand Voice");
  lines.push(result.brandVoice.tone);
  lines.push("");
  lines.push("**Lakukan**:");
  result.brandVoice.doList.forEach((d) => lines.push(`- ${d}`));
  lines.push("");
  lines.push("**Hindari**:");
  result.brandVoice.dontList.forEach((d) => lines.push(`- ${d}`));
  lines.push("");
  lines.push(`**Contoh Kalimat**: ${result.brandVoice.sampleSentence}`);
  lines.push("");

  lines.push("## Landing Page");
  lines.push(`**Hero**: ${result.landingPage.hero}`);
  lines.push("");
  lines.push("**Fitur**:");
  result.landingPage.features.forEach((f) => lines.push(`- **${f.title}**: ${f.description}`));
  lines.push("");
  lines.push(`**Testimoni (contoh)**: ${result.landingPage.testimonialPlaceholder}`);
  lines.push("");
  lines.push(`**CTA**: ${result.landingPage.cta}`);
  lines.push("");
  lines.push("**FAQ**:");
  result.landingPage.faq.forEach((f) => lines.push(`- **${f.question}** — ${f.answer}`));
  lines.push("");
  lines.push("**Mengatasi Keberatan**:");
  result.landingPage.objections.forEach((o) => lines.push(`- **"${o.objection}"** — ${o.response}`));
  lines.push("");

  lines.push("## Pricing");
  lines.push(`**Model**: ${result.pricing.model}`);
  lines.push("");
  lines.push(result.pricing.rationale);
  lines.push("");
  result.pricing.tiers.forEach((tier) => {
    lines.push(`### ${tier.name} — ${tier.price}`);
    tier.features.forEach((f) => lines.push(`- ${f}`));
    lines.push("");
  });

  lines.push("## SEO");
  lines.push(`**Keyword Utama**: ${result.seo.primaryKeywords.join(", ")}`);
  lines.push("");
  lines.push(`**Meta Title**: ${result.seo.metaTitle}`);
  lines.push("");
  lines.push(`**Meta Description**: ${result.seo.metaDescription}`);
  lines.push("");
  lines.push("**Ide Konten Blog**:");
  result.seo.blogIdeas.forEach((idea) => lines.push(`- ${idea}`));
  lines.push("");

  lines.push("## Promosi");
  result.promotion.forEach((p) => lines.push(`- **${p.platform}**: ${p.angle}`));
  lines.push("");

  lines.push("## Rencana Peluncuran");
  result.launchPlan.forEach((phase) => {
    lines.push(`### ${phase.phase} (${phase.timeframe})`);
    phase.actions.forEach((a) => lines.push(`- ${a}`));
    lines.push("");
  });

  lines.push("## Analisis Kompetitor");
  result.competitiveAnalysis.competitors.forEach((c) =>
    lines.push(`- **${c.name}** (${c.price}) — ${c.weakness}`)
  );
  lines.push("");
  lines.push(`**Diferensiasi**: ${result.competitiveAnalysis.differentiation}`);
  lines.push("");

  lines.push("## Metrik & KPI");
  result.kpiTargets.forEach((k) =>
    lines.push(`- **${k.channel} — ${k.metric}**: target ${k.target}. ${k.why}`)
  );
  lines.push("");

  lines.push("## Lead Magnet");
  lines.push(`**Ide**: ${result.leadMagnet.idea}`);
  lines.push("");
  lines.push(`**Format**: ${result.leadMagnet.format}`);
  lines.push("");
  lines.push(`**CTA**: ${result.leadMagnet.cta}`);
  lines.push("");

  lines.push("## Onboarding");
  lines.push(result.onboarding.welcomeMessage);
  lines.push("");
  lines.push("**Langkah Pertama**:");
  result.onboarding.firstSteps.forEach((s) => lines.push(`- ${s}`));
  lines.push("");

  lines.push("## Ide Referral");
  lines.push(`**Insentif**: ${result.referralIdea.incentive}`);
  lines.push("");
  lines.push(`**Mekanisme**: ${result.referralIdea.mechanism}`);
  lines.push("");

  lines.push("## Ide A/B Test");
  result.abTestIdeas.forEach((t) => {
    lines.push(`- **${t.element}**: A) ${t.variantA} — B) ${t.variantB}`);
  });
  lines.push("");

  if (emailSequence && emailSequence.emails.length > 0) {
    lines.push("## Email Sequence");
    emailSequence.emails.forEach((email) => {
      lines.push(`### ${email.type}: ${email.subject}`);
      lines.push(email.body);
      lines.push("");
    });
  }

  if (socialContent && socialContent.posts.length > 0) {
    lines.push("## Konten Media Sosial");
    socialContent.posts.forEach((post) => {
      lines.push(`### ${post.platform} — ${post.format}`);
      lines.push(post.caption);
      lines.push("");
      lines.push(post.hashtags.map((h) => `#${h.replace(/^#/, "")}`).join(" "));
      lines.push("");
    });
  }

  return lines.join("\n");
}
