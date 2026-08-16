import { ImageResponse } from "next/og";
import { projectSlugs } from "@/data/projects";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary, getProject } from "@/i18n/get-dictionary";

export const alt = "Pablo Pscheidt — project case study";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";
export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    projectSlugs.map((slug) => ({ lang, slug })),
  );
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  const locale = isLocale(lang) ? lang : "en";
  const dictionary = getDictionary(locale);
  const project = getProject(locale, slug);
  const title = project?.title ?? dictionary.work.label;
  const role = project?.role ?? dictionary.meta.ogRole;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0A0B",
          padding: "72px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#A1A1AA",
            fontSize: 28,
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline" }}>
            Pablo
            <div style={{ color: "#8B5CF6" }}>.</div>
          </div>
          <div style={{ fontSize: 20, color: "#71717A" }}>
            {dictionary.case.overview}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 56,
              color: "#F5F5F5",
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
              maxWidth: 960,
            }}
          >
            {title}
          </div>
          <div style={{ marginTop: 20, fontSize: 24, color: "#A1A1AA" }}>
            {role}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: 72,
            height: 2,
            background: "#8B5CF6",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
