import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProductResult, EmailSequenceResult, SocialContentResult, CouncilAnalysis } from "@/lib/gemini";
import { CopyMarkdownButton } from "./copy-markdown-button";
import { PrintButton } from "./print-button";
import { buildMarkdown } from "./markdown";
import { EmailSequenceSection, SocialContentSection } from "./extras-section";
import { CouncilSection } from "./council-section";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: product } = await supabase
    .from("products")
    .select("id, title, input_idea, result, email_sequence, social_content, council_analysis, checklist_progress, created_at")
    .eq("id", id)
    .single();

  if (!product) notFound();

  const result = product.result as ProductResult;
  const emailSequence = product.email_sequence as EmailSequenceResult | null;
  const socialContent = product.social_content as SocialContentResult | null;
  const councilAnalysis = product.council_analysis as CouncilAnalysis | null;
  const checklistProgress = (product.checklist_progress as Record<string, boolean> | null) ?? {};
  const markdown = buildMarkdown(product.title, product.input_idea, result, emailSequence, socialContent);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-7 print:hidden">
        <div>
          <h1 className="text-xl font-semibold" style={{ fontFamily: "var(--font-mono), monospace" }}>
            {result.title}
          </h1>
          <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "2px" }}>
            Ide awal: {product.input_idea}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <PrintButton />
          <CopyMarkdownButton markdown={markdown} />
        </div>
      </div>

      <div id="print-area">
        <Section title="Positioning">
          <Field label="Target Audiens" value={result.positioning.targetAudience} />
          <Field label="Masalah" value={result.positioning.problem} />
          <Field label="Value Proposition" value={result.positioning.valueProposition} />
        </Section>

        <Section title="Copywriting">
          <Field label="Headline" value={result.copywriting.headline} />
          <Field label="Tagline" value={result.copywriting.tagline} />
          <Field label="Deskripsi" value={result.copywriting.description} />
          <div>
            <p className="product-field__label">Value Props</p>
            <ul className="list-disc list-inside space-y-1 product-field__value">
              {result.copywriting.valueProps.map((vp, i) => <li key={i}>{vp}</li>)}
            </ul>
          </div>
        </Section>

        <Section title="Customer Journey">
          <div className="space-y-2">
            {result.funnelStages.map((f, i) => (
              <div key={i} className="product-box">
                <p className="product-field__label mb-1">{f.stage}</p>
                <p className="product-field__value"><span style={{ color: "var(--text-muted)" }}>Tujuan: </span>{f.goal}</p>
                <p className="product-field__value"><span style={{ color: "var(--text-muted)" }}>Konten: </span>{f.content}</p>
                <p className="product-field__value"><span style={{ color: "var(--text-muted)" }}>CTA: </span>{f.cta}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Brand Voice">
          <Field label="Tone" value={result.brandVoice.tone} />
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <p className="product-field__label">Lakukan</p>
              <ul className="list-disc list-inside space-y-1 product-field__value">
                {result.brandVoice.doList.map((d, i) => <li key={i}>{d}</li>)}
              </ul>
            </div>
            <div>
              <p className="product-field__label">Hindari</p>
              <ul className="list-disc list-inside space-y-1 product-field__value">
                {result.brandVoice.dontList.map((d, i) => <li key={i}>{d}</li>)}
              </ul>
            </div>
          </div>
          <Field label="Contoh Kalimat" value={result.brandVoice.sampleSentence} />
        </Section>

        <Section title="Landing Page">
          <Field label="Hero" value={result.landingPage.hero} />
          <div>
            <p className="product-field__label">Fitur</p>
            <div className="space-y-2">
              {result.landingPage.features.map((f, i) => (
                <div key={i} className="product-box">
                  <p style={{ fontWeight: 500, fontSize: "0.875rem", marginBottom: "2px" }}>{f.title}</p>
                  <p className="product-field__value">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
          <Field label="Testimoni (contoh)" value={result.landingPage.testimonialPlaceholder} />
          <Field label="Call to Action" value={result.landingPage.cta} />
          <div>
            <p className="product-field__label">FAQ</p>
            <div className="space-y-2">
              {result.landingPage.faq.map((item, i) => (
                <div key={i} className="product-box">
                  <p style={{ fontWeight: 500, fontSize: "0.875rem", marginBottom: "2px" }}>{item.question}</p>
                  <p className="product-field__value">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="product-field__label">Mengatasi Keberatan</p>
            <div className="space-y-2">
              {result.landingPage.objections.map((item, i) => (
                <div key={i} className="product-box">
                  <p style={{ fontWeight: 500, fontSize: "0.875rem", marginBottom: "2px" }}>&quot;{item.objection}&quot;</p>
                  <p className="product-field__value">{item.response}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section title="Pricing">
          <Field label="Model Harga" value={result.pricing.model} />
          <Field label="Alasan" value={result.pricing.rationale} />
          <div className="grid gap-3 sm:grid-cols-3">
            {result.pricing.tiers.map((tier, i) => (
              <div key={i} className="product-box">
                <p style={{ fontWeight: 600, fontSize: "0.875rem" }}>{tier.name}</p>
                <p style={{ fontSize: "0.875rem", marginBottom: "0.5rem", color: "var(--text-secondary)" }}>{tier.price}</p>
                <ul className="list-disc list-inside space-y-1" style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                  {tier.features.map((f, j) => <li key={j}>{f}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section title="SEO">
          <div>
            <p className="product-field__label">Keyword Utama</p>
            <div className="flex flex-wrap gap-2 mt-1">
              {result.seo.primaryKeywords.map((kw, i) => (
                <span key={i} className="product-tag">{kw}</span>
              ))}
            </div>
          </div>
          <Field label="Meta Title" value={result.seo.metaTitle} />
          <Field label="Meta Description" value={result.seo.metaDescription} />
          <div>
            <p className="product-field__label">Ide Konten Blog</p>
            <ul className="list-disc list-inside space-y-1 product-field__value">
              {result.seo.blogIdeas.map((idea, i) => <li key={i}>{idea}</li>)}
            </ul>
          </div>
        </Section>

        <Section title="Promosi">
          <div className="space-y-2">
            {result.promotion.map((p, i) => (
              <div key={i} className="product-box">
                <p style={{ fontWeight: 500, fontSize: "0.875rem", marginBottom: "2px" }}>{p.platform}</p>
                <p className="product-field__value">{p.angle}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Rencana Peluncuran">
          <div className="space-y-2">
            {result.launchPlan.map((phase, i) => (
              <div key={i} className="product-box">
                <div className="flex items-center justify-between mb-1">
                  <p style={{ fontWeight: 500, fontSize: "0.875rem" }}>{phase.phase}</p>
                  <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{phase.timeframe}</p>
                </div>
                <ul className="list-disc list-inside space-y-1 product-field__value">
                  {phase.actions.map((a, j) => <li key={j}>{a}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Analisis Kompetitor">
          <div>
            <p className="product-field__label">Kompetitor / Alternatif</p>
            <div className="space-y-2 mt-1">
              {result.competitiveAnalysis.competitors.map((c, i) => (
                <div key={i} className="product-box">
                  <div className="flex items-center justify-between mb-1">
                    <p style={{ fontWeight: 500, fontSize: "0.875rem" }}>{c.name}</p>
                    <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}>{c.price}</p>
                  </div>
                  <p className="product-field__value">{c.weakness}</p>
                </div>
              ))}
            </div>
          </div>
          <Field label="Diferensiasi" value={result.competitiveAnalysis.differentiation} />
        </Section>

        <Section title="Metrik & KPI">
          <div className="overflow-x-auto">
            <table className="product-table">
              <thead>
                <tr>
                  <th>Channel</th>
                  <th>Metrik</th>
                  <th>Target</th>
                  <th>Kenapa</th>
                </tr>
              </thead>
              <tbody>
                {result.kpiTargets.map((k, i) => (
                  <tr key={i}>
                    <td>{k.channel}</td>
                    <td>{k.metric}</td>
                    <td>{k.target}</td>
                    <td>{k.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section title="Lead Magnet">
          <Field label="Ide" value={result.leadMagnet.idea} />
          <Field label="Format" value={result.leadMagnet.format} />
          <Field label="CTA" value={result.leadMagnet.cta} />
        </Section>

        <Section title="Onboarding">
          <Field label="Welcome Message" value={result.onboarding.welcomeMessage} />
          <div>
            <p className="product-field__label">Langkah Pertama</p>
            <ul className="list-disc list-inside space-y-1 product-field__value">
              {result.onboarding.firstSteps.map((step, i) => <li key={i}>{step}</li>)}
            </ul>
          </div>
        </Section>

        <Section title="Ide Referral">
          <Field label="Insentif" value={result.referralIdea.incentive} />
          <Field label="Mekanisme" value={result.referralIdea.mechanism} />
        </Section>

        <Section title="Ide A/B Test">
          <div className="space-y-2">
            {result.abTestIdeas.map((item, i) => (
              <div key={i} className="product-box">
                <p style={{ fontWeight: 500, fontSize: "0.875rem", marginBottom: "4px" }}>{item.element}</p>
                <p className="product-field__value"><span style={{ color: "var(--text-muted)" }}>Varian A: </span>{item.variantA}</p>
                <p className="product-field__value"><span style={{ color: "var(--text-muted)" }}>Varian B: </span>{item.variantB}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <CouncilSection
        productId={product.id}
        initialData={councilAnalysis}
        initialChecklistProgress={checklistProgress}
      />
      <EmailSequenceSection productId={product.id} initialData={emailSequence} />
      <SocialContentSection productId={product.id} initialData={socialContent} />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="product-section">
      <h2 className="product-section__title">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="product-field__label">{label}</p>
      <p className="product-field__value">{value}</p>
    </div>
  );
}
