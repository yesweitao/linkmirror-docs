from __future__ import annotations

import re
import xml.etree.ElementTree as ET
from pathlib import Path

BASE_URL = "https://ttlog.eu.org"
SITEMAP_NS = "http://www.sitemaps.org/schemas/sitemap/0.9"
XHTML_NS = "http://www.w3.org/1999/xhtml"

ET.register_namespace("", SITEMAP_NS)
ET.register_namespace("xhtml", XHTML_NS)


def _discover_translated_en_urls(docs_dir: Path) -> set[str]:
    """Return normalized URL paths (e.g. '', 'changelog/') that have real docs/en/*.md files."""
    en_root = docs_dir / "en"
    urls: set[str] = set()
    if not en_root.is_dir():
        return urls
    for md in en_root.rglob("*.md"):
        rel = md.relative_to(en_root).as_posix()
        if rel == "index.md":
            urls.add("")
        elif rel.endswith("/index.md"):
            urls.add(rel[: -len("index.md")])
        elif rel.endswith(".md"):
            urls.add(rel[:-3] + "/")
    return urls


def on_page_context(context, page, config, nav):
    docs_dir = Path(config["docs_dir"])
    en_urls = _discover_translated_en_urls(docs_dir)

    page_url = (page.url or "").lstrip("/")
    lang = config.theme.get("language") or "zh"
    src_path = (getattr(page.file, "abs_src_path", "") or "").replace("\\", "/")

    is_en_page = lang == "en" or page_url == "en/" or page_url.startswith("en/")
    if is_en_page:
        zh_rel = page_url[3:] if page_url.startswith("en/") else ""
    else:
        zh_rel = page_url

    is_fallback_zh = bool(is_en_page and (zh_rel not in en_urls or "/docs/zh/" in src_path))
    has_translation = zh_rel in en_urls

    zh_abs = f"{BASE_URL}/{zh_rel}"
    en_abs = f"{BASE_URL}/en/{zh_rel}"

    meta = page.meta if isinstance(page.meta, dict) else {}
    meta["lm_lang"] = "en" if is_en_page else "zh"
    meta["lm_is_homepage"] = zh_rel == ""
    meta["lm_is_fallback_zh"] = is_fallback_zh
    meta["lm_has_translation"] = has_translation
    meta["lm_canonical_abs"] = zh_abs if is_fallback_zh else (en_abs if is_en_page else zh_abs)
    meta["lm_zh_abs"] = zh_abs
    meta["lm_en_abs"] = en_abs
    page.meta = meta

    # Keep canonical_url aligned with absolute canonical
    page.canonical_url = meta["lm_canonical_abs"]
    return context


def on_post_build(config):
    site_dir = Path(config["site_dir"])
    docs_dir = Path(config["docs_dir"])
    sitemap_path = site_dir / "sitemap.xml"
    if not sitemap_path.is_file():
        return

    en_urls = _discover_translated_en_urls(docs_dir)
    tree = ET.parse(sitemap_path)
    root = tree.getroot()

    url_tag = f"{{{SITEMAP_NS}}}url"
    loc_tag = f"{{{SITEMAP_NS}}}loc"
    link_tag = f"{{{XHTML_NS}}}link"

    to_remove = []
    for url_el in list(root.findall(url_tag)):
        loc_el = url_el.find(loc_tag)
        if loc_el is None or not loc_el.text:
            continue
        loc = loc_el.text.strip()
        path = re.sub(r"^https?://[^/]+/?", "", loc)
        is_en = path == "en/" or path.startswith("en/")
        zh_rel = path[3:] if is_en else path

        # Remove untranslated /en/ fallback pages from sitemap
        if is_en and zh_rel not in en_urls:
            to_remove.append(url_el)
            continue

        # Strip existing xhtml:link alternates and rebuild cleanly
        for old_link in list(url_el.findall(link_tag)):
            url_el.remove(old_link)

        if zh_rel in en_urls:
            zh_href = f"{BASE_URL}/{zh_rel}"
            en_href = f"{BASE_URL}/en/{zh_rel}"
            for hl, href in (("zh", zh_href), ("en", en_href), ("x-default", zh_href)):
                ET.SubElement(
                    url_el,
                    link_tag,
                    {"rel": "alternate", "hreflang": hl, "href": href},
                )

    for el in to_remove:
        root.remove(el)

    ET.indent(tree, space="  ")
    tree.write(sitemap_path, encoding="utf-8", xml_declaration=True)
