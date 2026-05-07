import requests
import xml.etree.ElementTree as ET
import json
import os

SITEMAP_INDEX = "https://worldanimalfoundation.org/sitemap_index.xml"
JSON_FILE = "all_urls.json"
HEADERS = {"User-Agent": "Mozilla/5.0"}

# ---------------- JSON STATE ----------------
def load_data():
    if os.path.exists(JSON_FILE):
        with open(JSON_FILE, "r", encoding="utf-8") as f:
            return set(json.load(f))
    return set()

def save_data(data):
    with open(JSON_FILE, "w", encoding="utf-8") as f:
        json.dump(list(data), f, indent=2, ensure_ascii=False)

url_store = load_data()  # store only URLs

# ---------------- XML HELPERS ----------------
def fetch_xml(url):
    try:
        r = requests.get(url, headers=HEADERS, timeout=20)
        return r.text
    except:
        return None

def parse_xml_for_links(xml_text):
    root = ET.fromstring(xml_text)
    ns = {"ns": "http://www.sitemaps.org/schemas/sitemap/0.9"}

    sitemap_nodes = root.findall(".//ns:sitemap/ns:loc", ns)
    if sitemap_nodes:
        return "sitemap_index", [n.text for n in sitemap_nodes]

    url_nodes = root.findall(".//ns:url/ns:loc", ns)
    return "urlset", [n.text for n in url_nodes]

# ---------------- RECURSIVE SITEMAP WALK ----------------
visited_sitemaps = set()
all_page_urls = set()

def walk_sitemap(url):
    if url in visited_sitemaps:
        return

    visited_sitemaps.add(url)
    xml = fetch_xml(url)
    if not xml:
        return

    typ, links = parse_xml_for_links(xml)

    if typ == "sitemap_index":
        for sm in links:
            walk_sitemap(sm)
    else:
        for page in links:
            all_page_urls.add(page)

# ---------------- URL FETCH (INCLUDING 404) ----------------
def crawl_urls():
    visited_count = 0
    total = len(all_page_urls)

    for url in all_page_urls:
        if url in url_store:
            visited_count += 1
            print(f"Visited: {visited_count}/{total}")
            continue

        try:
            # We call the URL but DO NOT filter status
            requests.get(url, headers=HEADERS, timeout=10)
        except:
            pass  # even failed requests are still recorded

        # Store URL regardless of status (200, 404, etc.)
        url_store.add(url)
        save_data(url_store)

        visited_count += 1
        print(f"Visited: {visited_count}/{total}")

# ---------------- MAIN ----------------
if __name__ == "__main__":
    print("Discovering URLs from sitemap recursively...")
    walk_sitemap(SITEMAP_INDEX)

    print(f"Total pages discovered: {len(all_page_urls)}")
    print("Starting crawl...\n")

    crawl_urls()

    print("\nDone. URLs saved in", JSON_FILE)