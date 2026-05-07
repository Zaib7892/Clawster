import json
import re
import pandas as pd
from urllib.parse import urlparse, unquote

# Load URLs
with open("all_urls.json", "r") as f:
    urls = json.load(f)

def parse_url(url):
    parsed = urlparse(url)
    path = parsed.path.strip("/")
    parts = path.split("/")

    # Extract section and slug
    section = parts[0] if len(parts) > 0 else ""
    slug = parts[1] if len(parts) > 1 else ""

    # Handle special nested paths like /advocate/wild-animals/params/post/...
    # Keep only the meaningful segment, skip param-style junk
    if len(parts) > 2 and "params" in parts:
        param_idx = parts.index("params")
        # Grab the last human-readable segment before params noise
        slug = parts[param_idx - 1] if param_idx > 1 else slug
    elif len(parts) > 2 and parts[0] == "blog":
        # e.g. /blog/category/wild-earth/
        section = "blog"
        slug = "/".join(parts[1:])  # keep full sub-path as slug

    return section, slug


def clean_slug_for_embedding(slug):
    """
    Convert a URL slug into clean natural language text for embedding.
    e.g. 'highly-rated-toughest-dog-breeds-for-active-owners'
      -> 'highly rated toughest dog breeds for active owners'
    """
    # URL-decode (handles %20, etc.)
    slug = unquote(slug)
    # Replace hyphens and underscores with spaces
    slug = slug.replace("-", " ").replace("_", " ")
    # Remove any digits-only tokens (like param IDs: 173368, 995122)
    slug = re.sub(r'\b\d+\b', '', slug)
    # Collapse multiple spaces
    slug = re.sub(r'\s+', ' ', slug).strip()
    # Lowercase
    slug = slug.lower()
    return slug


def clean_section_for_embedding(section):
    """Clean section label for embedding."""
    section = unquote(section)
    section = section.replace("-", " ").replace("_", " ")
    section = section.lower().strip()
    return section


records = []
skip_patterns = [
    r"^author/",          # author profile pages - not content
    r"/params/",          # parameterized/pagination noise
    r"^$",                # empty paths (homepage)
]

for url in urls:
    parsed = urlparse(url)
    path = parsed.path.strip("/")

    # Skip non-content URLs
    skip = False
    for pat in skip_patterns:
        if re.search(pat, path):
            skip = True
            break
    if skip:
        continue

    section, slug = parse_url(url)

    # Skip if slug is empty (section-index pages like /dogs/ or /advocate/)
    # Keep them if you want, but they add little signal for clustering
    if not slug:
        continue

    clean_sec = clean_section_for_embedding(section)
    clean_sl = clean_slug_for_embedding(slug)

    records.append({
        "url": url,
        "section": section,          # raw  (dogs, cats, advocate, ...)
        "slug": slug,                # raw  (highly-rated-toughest-dog-breeds...)
        "clean_section": clean_sec,  # for embedding
        "clean_slug": clean_sl,      # for embedding
    })

df = pd.DataFrame(records)
print(df.shape)
print(df["section"].value_counts())
print(df[["section", "slug"]].head(10))

# Save
df.to_csv("urls_cleaned.csv", index=False)