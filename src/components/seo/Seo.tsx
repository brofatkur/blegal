import { useEffect } from "react";
import { site } from "@/config/site";

type SeoProps = {
  title: string;
  description: string;
  path?: string;
  lang?: "id" | "en";
};

export function Seo({ title, description, path = "/", lang = "id" }: SeoProps) {
  useEffect(() => {
    document.title = title;
    document.documentElement.lang = lang;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.head.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        if (selector.startsWith("meta[name=")) {
          el.setAttribute("name", selector.slice(11, -2));
        } else if (selector.startsWith("meta[property=")) {
          el.setAttribute("property", selector.slice(15, -2));
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", `${site.url}${path}`);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `${site.url}${path === "/" ? "/" : path}`;
  }, [title, description, path, lang]);

  return null;
}
