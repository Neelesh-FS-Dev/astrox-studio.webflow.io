import { useEffect } from "react";
import { type RuntimeScript, runScripts } from "@/lib/runtime";

export type { RuntimeScript };

type Attributes = Record<string, string | undefined>;

export interface PageHeadProps {
  title: string;
  bodyClass: string;
  meta: Attributes[];
  links: Attributes[];
  stylesheets: string[];
  headStyles: string[];
  jsonLd: string[];
  scripts: RuntimeScript[];
}

/**
 * Per-page document head and runtime, taken from each Webflow page.
 * React 19 hoists <title>, <meta> and <link> into <head>; stylesheets with a precedence
 * are added while the page is mounted and removed when it unmounts.
 */
export function PageHead({
  title,
  bodyClass,
  meta,
  links,
  stylesheets,
  headStyles,
  jsonLd,
  scripts,
}: PageHeadProps) {
  useEffect(() => {
    document.body.className = bodyClass;
    return () => {
      document.body.className = "";
    };
  }, [bodyClass]);

  useEffect(() => {
    let active = true;
    runScripts(scripts, () => active).catch((error: unknown) =>
      console.error(error),
    );
    return () => {
      active = false;
    };
  }, [scripts]);

  return (
    <>
      <title>{title}</title>
      {meta.map((attrs, i) => (
        <meta key={i} {...attrs} />
      ))}
      {links.map((attrs, i) => (
        <link key={i} {...attrs} />
      ))}
      {stylesheets.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="default" />
      ))}
      {headStyles.map((css, i) => (
        <style key={i} dangerouslySetInnerHTML={{ __html: css }} />
      ))}
      {jsonLd.map((json, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: json }}
        />
      ))}
    </>
  );
}
