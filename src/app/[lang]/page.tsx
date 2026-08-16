import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Engineering } from "@/components/sections/engineering";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { SelectedWork } from "@/components/sections/selected-work";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { localeHomeParams } from "@/i18n/path";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return localeHomeParams();
}

export const dynamicParams = false;

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dictionary = getDictionary(lang);

  return (
    <>
      <Hero locale={lang} copy={dictionary.hero} />
      <SelectedWork
        locale={lang}
        copy={dictionary.work}
        projects={dictionary.projects}
      />
      <Experience copy={dictionary.experience} />
      <Engineering copy={dictionary.engineering} />
      <About copy={dictionary.about} />
      <Contact copy={dictionary.contact} />
    </>
  );
}
