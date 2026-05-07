import json
import os
import time
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup

from utils import load_config, resolve_path


config = load_config()

BASE_URL = config["crawler"]["base_url"]
DOMAIN = urlparse(BASE_URL).netloc
DATA_FILE = resolve_path(config["paths"]["crawl_data"])
STATE_FILE = resolve_path("data/crawl_state.json")
MAX_DEPTH = config["crawler"]["max_depth"]
SLEEP_TIME = config["crawler"]["sleep_time"]
RETRY_COUNT = config["crawler"]["retry_count"]


os.makedirs(resolve_path(config["paths"]["data_dir"]), exist_ok=True)


def load_state():
    if os.path.exists(STATE_FILE):
        with open(STATE_FILE, "r", encoding="utf-8") as f:
            state = json.load(f)
            saved_to_visit = state["to_visit"]
            if saved_to_visit and isinstance(saved_to_visit[0], str):
                saved_to_visit = [[url, 0] for url in saved_to_visit]
            return saved_to_visit, set(state["visited"])
    return [[BASE_URL, 0]], set()


def load_data():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return []


def save_state(to_visit, visited):
    with open(STATE_FILE, "w", encoding="utf-8") as f:
        json.dump({"to_visit": to_visit, "visited": list(visited)}, f, indent=2)


def save_data(data):
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)


def is_internal(url):
    return urlparse(url).netloc == DOMAIN


def clean_url(url):
    return url.split("#")[0].rstrip("/")


def extract_content(html):
    soup = BeautifulSoup(html, "html.parser")

    title = soup.title.string.strip() if soup.title else ""

    meta_desc = ""
    meta = soup.find("meta", attrs={"name": "description"})
    if meta:
        meta_desc = meta.get("content", "")

    headings = []
    for tag in ["h1", "h2", "h3"]:
        headings.extend([h.get_text(strip=True) for h in soup.find_all(tag)])

    return title, meta_desc, headings


def fetch_url(url):
    last_error = None
    for _ in range(RETRY_COUNT):
        try:
            response = requests.get(url, timeout=10)
            return response
        except requests.RequestException as exc:
            last_error = exc
            time.sleep(SLEEP_TIME)
    raise last_error


to_visit, visited = load_state()
data = load_data()


while to_visit:
    raw_entry = to_visit.pop(0)
    if isinstance(raw_entry, str):
        raw_entry = [raw_entry, 0]

    url = clean_url(raw_entry[0])
    depth = raw_entry[1]

    if url in visited:
        continue

    try:
        response = fetch_url(url)

        if response.status_code != 200:
            visited.add(url)
            save_state(to_visit, visited)
            continue

        title, meta_desc, headings = extract_content(response.text)
        data.append(
            {
                "url": url,
                "title": title,
                "meta_description": meta_desc,
                "headings": headings,
            }
        )

        soup = BeautifulSoup(response.text, "html.parser")
        if depth < MAX_DEPTH:
            for link in soup.find_all("a", href=True):
                href = clean_url(urljoin(url, link["href"]))
                if is_internal(href) and href not in visited:
                    to_visit.append([href, depth + 1])

        visited.add(url)
        save_data(data)
        save_state(to_visit, visited)

        print(f"Visited pages: {len(visited)}", end="\r")
        time.sleep(SLEEP_TIME)

    except requests.RequestException:
        continue


print(f"\nCrawling completed. Total pages visited: {len(visited)}")
