"use client";

import { useEffect, useRef } from "react";
import type { Dictionary } from "@/lib/i18n";
import { useI18n } from "@/lib/i18n/context";

type Source = {
  id: keyof Dictionary["credits"]["sources"];
  name: string;
  website: string;
  terms?: readonly (readonly [label: string, url: string])[];
};

const byNcSa = ["CC BY-NC-SA 4.0", "https://creativecommons.org/licenses/by-nc-sa/4.0/"] as const;
const cc0 = ["CC0 1.0", "https://creativecommons.org/publicdomain/zero/1.0/"] as const;

// Source order, attribution and licence scope follow the LinkedMusic Database 1.1 release notice.
const sources: Source[] = [
  {
    id: "cantusDb",
    name: "Cantus Database",
    website: "https://cantusdatabase.org/",
    terms: [byNcSa],
  },
  { id: "cantusIndex", name: "Cantus Index", website: "https://cantusindex.org/", terms: [byNcSa] },
  {
    id: "diamm",
    name: "Digital Image Archive of Medieval Music (DIAMM)",
    website: "https://www.diamm.ac.uk/",
  },
  {
    id: "digThatLick",
    name: "Dig That Lick (DTL1000)",
    website: "https://dig-that-lick.eecs.qmul.ac.uk/",
    terms: [["DTL1000", "https://doi.org/10.5255/UKDA-SN-854781"]],
  },
  {
    id: "jukebox",
    name: "The Global Jukebox",
    website: "https://theglobaljukebox.org/",
    terms: [["CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"]],
  },
  {
    id: "musicBrainz",
    name: "MusicBrainz",
    website: "https://musicbrainz.org/",
    terms: [cc0, ["CC BY-NC-SA 3.0", "https://creativecommons.org/licenses/by-nc-sa/3.0/"]],
  },
  {
    id: "apSearch",
    name: "Arab Phonogram Search (APSearch)",
    website: "https://apsearch.org/about",
    terms: [cc0],
  },
  {
    id: "detmold",
    name: "Detmolder Hoftheater 1825–1875",
    website: "https://www.hoftheater-detmold.de/",
    terms: [cc0],
  },
  {
    id: "musiconn",
    name: "musiconn.performance",
    website: "https://performance.musiconn.de/",
    terms: [cc0],
  },
  {
    id: "rism",
    name: "Répertoire International des Sources Musicales (RISM)",
    website: "https://rism.info/",
    terms: [["CC BY 3.0", "https://creativecommons.org/licenses/by/3.0/"]],
  },
  { id: "simssa", name: "SIMSSA Database", website: "https://simssa.ca/" },
  {
    id: "weimar",
    name: "Weimar Jazz Database",
    website: "https://jazzomat.hfm-weimar.de/download/download.html",
    terms: [
      ["ODbL 1.0", "https://opendatacommons.org/licenses/odbl/1-0/"],
      ["DbCL 1.0", "https://opendatacommons.org/licenses/dbcl/1-0/"],
    ],
  },
];

const linkStyle = "text-indigo-600 underline underline-offset-2 hover:text-indigo-700";
const creditsId = "data-credits";

export function DataCreditsLink() {
  const { t } = useI18n();
  return (
    <a href={`#${creditsId}`} className={`text-xs ${linkStyle}`}>
      {t("credits.title")}
    </a>
  );
}

export function DataCredits() {
  const { dict } = useI18n();
  const { credits } = dict;
  const introRef = useRef<HTMLParagraphElement>(null);
  const releaseUrl = process.env.NEXT_PUBLIC_LINKEDMUSIC_V1_1_RELEASE_URL?.trim();
  const weimarUrl = process.env.NEXT_PUBLIC_LINKEDMUSIC_V1_1_WEIMAR_URL?.trim();

  // On a direct visit the browser can process the fragment before the panel mounts.
  useEffect(() => {
    const intro = introRef.current;
    const panel = intro?.closest("details");
    if (window.location.hash === `#${creditsId}` && intro && panel && !panel.open) {
      panel.open = true;
      intro.focus();
    }
  }, []);

  return (
    <details className="rounded-xl border border-indigo-200 bg-indigo-50/50 text-sm text-slate-700">
      <summary className="cursor-pointer rounded-xl px-4 py-2 font-semibold text-indigo-700">
        {credits.title}
      </summary>
      <div className="space-y-3 px-4 pb-4">
        <p ref={introRef} id={creditsId} tabIndex={-1} className="scroll-mt-12">
          {credits.intro}
        </p>
        {releaseUrl && (
          <a className={linkStyle} href={releaseUrl} target="_blank" rel="noopener noreferrer">
            {credits.release}
          </a>
        )}
        <dl className="grid gap-x-6 gap-y-4 border-t border-indigo-200 pt-3 md:grid-cols-2">
          {sources.map(({ id, name, website, terms }) => (
            <div key={id} className="min-w-0 space-y-1">
              <dt className="font-semibold">
                <a className={linkStyle} href={website} target="_blank" rel="noopener noreferrer">
                  <bdi>{name}</bdi>
                </a>
              </dt>
              <dd className="space-y-1 leading-relaxed">
                <p>{credits.sources[id]}</p>
                <div className="flex flex-wrap items-baseline gap-x-3">
                  {terms?.map(([label, url]) => (
                    <a
                      key={url}
                      className={linkStyle}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <bdi>{label}</bdi>
                    </a>
                  ))}
                  {id === "weimar" && weimarUrl && (
                    <a
                      className={linkStyle}
                      href={weimarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {credits.downloadWeimar}
                    </a>
                  )}
                </div>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </details>
  );
}
