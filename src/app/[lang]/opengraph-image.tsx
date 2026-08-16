import { ImageResponse } from "next/og";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { localeHomeParams } from "@/i18n/path";

export const alt = "Pablo Pscheidt — Full Stack Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";
export const dynamic = "force-static";

export function generateStaticParams() {
  return localeHomeParams();
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : "en";
  const dictionary = getDictionary(locale);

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
            alignItems: "baseline",
            color: "#A1A1AA",
            fontSize: 28,
          }}
        >
          Pablo
          <div style={{ color: "#8B5CF6" }}>.</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 64,
              color: "#F5F5F5",
              letterSpacing: "-0.045em",
              lineHeight: 1.05,
            }}
          >
            Pablo Pscheidt
          </div>
          <div style={{ marginTop: 18, fontSize: 28, color: "#A1A1AA" }}>
            {dictionary.meta.ogRole}
          </div>
          <div
            style={{
              marginTop: 36,
              fontSize: 20,
              color: "#71717A",
              letterSpacing: "0.08em",
            }}
          >
            React · Next.js · TypeScript · Node.js
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: 80,
            height: 2,
            background: "#8B5CF6",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
