import { SectionHeading } from "@/components/landing/section-heading";
import {
  RUBRIC_WEIGHTS_WITH_JD,
  RUBRIC_WEIGHTS_WITHOUT_JD,
} from "@/lib/constants";

const dimensions = [
  {
    key: "keywordAlignment",
    label: "Keyword alignment",
    detail: "JD term coverage and semantic matches",
  },
  {
    key: "impactQuantification",
    label: "Impact quantification",
    detail: "Metrics per bullet, scope, and outcomes",
  },
  {
    key: "atsHygiene",
    label: "ATS hygiene",
    detail: "Parseable structure, contacts, sections",
  },
  {
    key: "clarityAndVerbs",
    label: "Clarity & verbs",
    detail: "Strong openers, no filler, no clichés",
  },
  {
    key: "visualScannability",
    label: "Visual scanability",
    detail: "Hierarchy, density, and typography",
  },
] satisfies Array<{
  key: keyof typeof RUBRIC_WEIGHTS_WITH_JD;
  label: string;
  detail: string;
}>;

const caps = [
  { condition: "No email address", cap: "≤ 70" },
  { condition: "Missing experience section", cap: "≤ 55" },
  { condition: "No quantified bullets", cap: "≤ 85" },
  { condition: "Weak verbs present", cap: "≤ 88" },
];

function weight(value: number): string {
  return `${Math.round(value * 100)}%`;
}

export function RubricStrip() {
  return (
    <section id="rubric" className="border-b border-hairline py-20 md:py-28">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <SectionHeading
          index="05"
          eyebrow="Scoring"
          title="A rubric you can audit."
          description="The model proposes five dimension scores. The server applies ATS caps and computes the weighted total. Arithmetic never comes from the model."
        />

        <div className="mt-12 grid gap-3 lg:grid-cols-12">
          <div className="overflow-x-auto border border-hairline bg-surface lg:col-span-8">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Resume rubric dimensions and their weights with and without a
                job description
              </caption>
              <thead>
                <tr className="border-b border-hairline font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                  <th scope="col" className="px-5 py-3 font-normal">
                    Dimension
                  </th>
                  <th
                    scope="col"
                    className="hidden px-5 py-3 font-normal md:table-cell"
                  >
                    Measures
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-normal">
                    With JD
                  </th>
                  <th scope="col" className="px-5 py-3 text-right font-normal">
                    No JD
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {dimensions.map((dimension, index) => (
                  <tr key={dimension.key}>
                    <th scope="row" className="px-5 py-4 font-normal">
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[9px] text-muted">
                          0{index + 1}
                        </span>
                        <span className="text-sm text-ink">
                          {dimension.label}
                        </span>
                      </span>
                    </th>
                    <td className="hidden px-5 py-4 text-xs text-muted md:table-cell">
                      {dimension.detail}
                    </td>
                    <td className="px-4 py-4 text-right font-mono text-sm tabular-nums text-ink">
                      {weight(RUBRIC_WEIGHTS_WITH_JD[dimension.key])}
                    </td>
                    <td className="px-5 py-4 text-right font-mono text-sm tabular-nums text-ink">
                      {weight(RUBRIC_WEIGHTS_WITHOUT_JD[dimension.key])}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-hairline">
                  <td
                    colSpan={4}
                    className="px-5 py-4 text-[10px] leading-relaxed text-muted"
                  >
                    Final score = weighted sum of the five dimensions after ATS
                    caps, rounded and clamped to 0–100.
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4">
            <div className="border border-hairline bg-surface p-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                Hygiene caps
              </p>
              <dl className="mt-3 divide-y divide-hairline border-t border-hairline">
                {caps.map((item) => (
                  <div
                    key={item.condition}
                    className="flex items-center justify-between py-2.5 text-[11px]"
                  >
                    <dt className="text-muted">{item.condition}</dt>
                    <dd className="font-mono tabular-nums text-ink">
                      {item.cap}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[10px] leading-relaxed text-muted">
                Caps apply to ATS hygiene before weighting. Additional structural
                checks can lower it further.
              </p>
            </div>

            <div className="border border-hairline bg-ink p-5 text-canvas">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-canvas/70">
                Final arithmetic
              </p>
              <p className="mt-3 text-sm leading-relaxed">
                Weighted sum of five dimensions, rounded and clamped to 0–100.
                Suggested gains are projected separately and always capped.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
