"""
Atlas Mitigation Site Audit — Selenium Edition
================================================
Run from: C:\\Users\\1907n\\OneDrive\\Desktop\\Atlas Mitigation

Setup:
  pip install selenium
  (Selenium 4.6+ auto-downloads chromedriver)

Usage:
  python atlas_audit.py
  python atlas_audit.py --url https://atlasmitigation.com
  python atlas_audit.py --url https://staging.atlasmitigation.com
"""

import argparse
import json
import os
import re
import time
from datetime import datetime

from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.common.exceptions import TimeoutException, NoSuchElementException


def setup_driver(headless=True):
    """Configure Chrome with sensible defaults."""
    options = Options()
    if headless:
        options.add_argument("--headless=new")
    options.add_argument("--no-sandbox")
    options.add_argument("--disable-dev-shm-usage")
    options.add_argument("--disable-gpu")
    options.add_argument("--window-size=1440,900")
    options.add_argument(
        "--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    )
    return webdriver.Chrome(options=options)


def audit_seo(driver):
    """Extract SEO-critical metadata from current page."""
    seo = {}

    # Meta tags
    for meta in driver.find_elements(By.CSS_SELECTOR, "meta[name], meta[property]"):
        name = meta.get_attribute("name") or meta.get_attribute("property") or ""
        content = meta.get_attribute("content") or ""
        if name and content:
            seo[name] = content[:300]

    # Canonical URL
    canonicals = driver.find_elements(By.CSS_SELECTOR, "link[rel='canonical']")
    if canonicals:
        seo["canonical"] = canonicals[0].get_attribute("href")

    # Heading hierarchy
    for tag in ["h1", "h2", "h3"]:
        elems = driver.find_elements(By.TAG_NAME, tag)
        seo[f"{tag}_tags"] = [e.text.strip() for e in elems if e.text.strip()]

    return seo


def audit_structure(driver):
    """Analyze links, images, nav, and schema markup."""
    structure = {}

    # Nav links
    nav_links = driver.find_elements(By.CSS_SELECTOR, "nav a, header a")
    structure["nav_links"] = [
        {"text": a.text.strip(), "href": a.get_attribute("href")}
        for a in nav_links if a.text.strip()
    ]

    # Internal vs external links
    all_links = driver.find_elements(By.CSS_SELECTOR, "a[href]")
    internal, external = set(), set()
    for a in all_links:
        href = a.get_attribute("href") or ""
        if "atlasmitigation" in href:
            internal.add(href)
        elif href.startswith("http"):
            external.add(href)

    structure["internal_link_count"] = len(internal)
    structure["external_link_count"] = len(external)
    structure["internal_links"] = sorted(internal)
    structure["external_links"] = sorted(external)

    # Images + alt text audit
    images = driver.find_elements(By.TAG_NAME, "img")
    structure["total_images"] = len(images)
    structure["images_missing_alt"] = sum(
        1 for img in images if not (img.get_attribute("alt") or "").strip()
    )
    structure["images"] = [
        {
            "src": (img.get_attribute("src") or "")[:200],
            "alt": img.get_attribute("alt") or "[MISSING]",
        }
        for img in images[:30]
    ]

    # Schema / structured data (JSON-LD)
    schema_scripts = driver.find_elements(
        By.CSS_SELECTOR, "script[type='application/ld+json']"
    )
    structure["schema_markup_count"] = len(schema_scripts)
    structure["schema_markup"] = []
    for s in schema_scripts:
        try:
            structure["schema_markup"].append(
                json.loads(s.get_attribute("innerHTML"))
            )
        except Exception:
            structure["schema_markup"].append(
                s.get_attribute("innerHTML")[:500]
            )

    return structure, internal


def audit_ctas_and_contact(driver):
    """Find CTAs, forms, phone numbers, and emails."""
    result = {}

    # CTA buttons/links
    selectors = "button, a[class*='btn'], a[class*='button'], a[class*='cta'], [class*='CTA']"
    buttons = driver.find_elements(By.CSS_SELECTOR, selectors)
    result["ctas"] = [
        {
            "text": b.text.strip(),
            "href": b.get_attribute("href") or "N/A",
            "tag": b.tag_name,
        }
        for b in buttons if b.text.strip()
    ]

    # Forms
    result["form_count"] = len(driver.find_elements(By.TAG_NAME, "form"))

    # Phone + email from page source
    source = driver.page_source
    result["phones"] = list(set(
        re.findall(r"[\(]?\d{3}[\)]?[\s\-\.]?\d{3}[\s\-\.]?\d{4}", source)
    ))[:10]
    result["emails"] = list(set(
        re.findall(r"[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}", source)
    ))[:10]

    return result


def crawl_subpages(driver, internal_links, base_url, output_dir, max_pages=10):
    """Visit each internal link, capture title/h1/meta/screenshot."""
    subpages = {}
    pages = [l for l in internal_links if l.rstrip("/") != base_url.rstrip("/")]
    pages = pages[:max_pages]

    for url in pages:
        try:
            driver.get(url)
            WebDriverWait(driver, 10).until(
                EC.presence_of_element_located((By.TAG_NAME, "body"))
            )
            time.sleep(1)  # let JS render

            h1s = driver.find_elements(By.TAG_NAME, "h1")
            md = driver.find_elements(By.CSS_SELECTOR, "meta[name='description']")

            slug = url.rstrip("/").split("/")[-1] or "root"
            screenshot_path = os.path.join(output_dir, f"{slug}.png")
            driver.save_screenshot(screenshot_path)

            subpages[url] = {
                "title": driver.title,
                "h1": [h.text.strip() for h in h1s if h.text.strip()],
                "meta_description": (
                    md[0].get_attribute("content")[:200] if md else ""
                ),
                "screenshot": screenshot_path,
            }
            print(f"    ✓ {slug}")
        except Exception as e:
            subpages[url] = {"error": str(e)[:200]}
            print(f"    ✗ {url} — {str(e)[:80]}")

    return subpages


def run_audit(url, output_dir, headless=True):
    """Main audit orchestrator."""
    os.makedirs(output_dir, exist_ok=True)
    driver = setup_driver(headless=headless)
    results = {"audit_timestamp": datetime.now().isoformat(), "target_url": url}

    try:
        # 1. Load homepage
        print(f"\n[1/5] Loading {url}...")
        start = time.time()
        driver.get(url)
        WebDriverWait(driver, 15).until(
            EC.presence_of_element_located((By.TAG_NAME, "body"))
        )
        time.sleep(2)  # let Next.js hydrate

        results["load_time_seconds"] = round(time.time() - start, 2)
        results["final_url"] = driver.current_url
        results["title"] = driver.title

        homepage_ss = os.path.join(output_dir, "homepage.png")
        driver.save_screenshot(homepage_ss)
        print(f"  ✓ Loaded in {results['load_time_seconds']}s — screenshot saved")

        # 2. SEO
        print("[2/5] SEO metadata...")
        results["seo"] = audit_seo(driver)
        print(f"  ✓ {len(results['seo'])} elements found")

        # 3. Structure
        print("[3/5] Page structure...")
        structure, internal_links = audit_structure(driver)
        results["structure"] = structure
        print(
            f"  ✓ {structure['internal_link_count']} internal links, "
            f"{structure['total_images']} images "
            f"({structure['images_missing_alt']} missing alt), "
            f"{structure['schema_markup_count']} schema blocks"
        )

        # 4. CTAs + contact
        print("[4/5] CTAs and contact info...")
        contact = audit_ctas_and_contact(driver)
        results.update(contact)
        print(
            f"  ✓ {len(contact['ctas'])} CTAs, "
            f"{contact['form_count']} forms, "
            f"{len(contact['phones'])} phones"
        )

        # 5. Subpages
        print("[5/5] Crawling subpages...")
        results["subpages"] = crawl_subpages(
            driver, internal_links, results["final_url"], output_dir
        )

    except Exception as e:
        results["error"] = str(e)
        print(f"\n  ERROR: {e}")
        driver.save_screenshot(os.path.join(output_dir, "error.png"))
    finally:
        driver.quit()

    # Save JSON report
    report_path = os.path.join(output_dir, "audit_results.json")
    with open(report_path, "w") as f:
        json.dump(results, f, indent=2)

    # Print summary
    print(f"\n{'=' * 55}")
    print(f"  ATLAS MITIGATION — AUDIT COMPLETE")
    print(f"{'=' * 55}")
    print(f"  URL:            {results.get('final_url', 'N/A')}")
    print(f"  Title:          {results.get('title', 'N/A')}")
    print(f"  Load time:      {results.get('load_time_seconds', 'N/A')}s")
    print(f"  Internal links: {results['structure']['internal_link_count']}")
    print(f"  Images:         {results['structure']['total_images']}")
    print(f"  Missing alt:    {results['structure']['images_missing_alt']}")
    print(f"  Schema blocks:  {results['structure']['schema_markup_count']}")
    print(f"  CTAs:           {len(results.get('ctas', []))}")
    print(f"  Forms:          {results.get('form_count', 0)}")
    print(f"  Subpages:       {len(results.get('subpages', {}))}")
    print(f"  Report:         {report_path}")
    print(f"{'=' * 55}\n")

    return results


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Atlas Mitigation Site Audit")
    parser.add_argument(
        "--url",
        default="https://atlasmitigation.com",
        help="Target URL (default: https://atlasmitigation.com)",
    )
    parser.add_argument(
        "--output",
        default="./audit_output",
        help="Output directory for screenshots + JSON",
    )
    parser.add_argument(
        "--visible",
        action="store_true",
        help="Show browser window (default: headless)",
    )
    args = parser.parse_args()

    run_audit(args.url, args.output, headless=not args.visible)
