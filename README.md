# WAF URLs Clustering

A practical URL discovery and preprocessing pipeline for World Animal Foundation content analysis.

This project currently provides:
- Recursive sitemap URL discovery
- URL crawling with persisted state
- URL cleaning for embedding/clustering workflows

It is useful as the data-prep stage before topic clustering, SEO siloing, or taxonomy analysis.

## Notebook Workflow (Silo Generation)

The complete silo-generation code is available in the `notebooks/` section.  
If you want to reproduce clustering and final silo structures end-to-end, use the notebooks as the main workflow source.

## Project Structure

```text
waf_urls_clustering/
|-- data/                     # Crawl state and output data files
|-- logs/                     # Runtime logs (ignored in git)
|-- notebooks/                # Experiments and analysis notebooks
|-- src/
|   |-- crawler.py            # Internal page crawler (title/meta/headings)
|   |-- site_map_crawler.py   # Recursive sitemap URL discovery
|   |-- urls_cleaning.py      # URL parsing and slug cleaning
|-- config.json               # Crawler and path settings
|-- requirements.txt          # Python dependencies (currently empty)
|-- package.json              # Node dependency for presentation script
|-- presentation.js           # PPT generation utility
|-- README.md
```

## Prerequisites

- Python 3.10+ (recommended)
- pip

Optional:
- Node.js (only if you use `presentation.js`)

## Setup

1. Create and activate a virtual environment.
2. Install dependencies.

Because `requirements.txt` is currently empty, install core packages manually:

```bash
pip install requests beautifulsoup4 pandas
```

If you also plan to run notebooks for clustering/embeddings, you will likely need additional packages (`numpy`, `scikit-learn`, `umap-learn`, `hdbscan`, `sentence-transformers`, etc.).

## How to Run

Run commands from the repository root unless noted otherwise.

1. Discover all URLs from the sitemap:

```bash
cd src
python site_map_crawler.py
```

Output:
- `src/all_urls.json`

2. Clean URLs for downstream embedding/clustering:

```bash
cd src
python urls_cleaning.py
```

Output:
- `src/urls_cleaned.csv`

3. Crawl page metadata/content using config settings:

```bash
cd src
python crawler.py
```

Outputs (via `config.json`):
- Crawl data JSON at the configured path
- Crawl state file (`data/crawl_state.json`)

## Configuration

`config.json` controls crawler behavior and paths, including:
- Base URL/domain
- Crawl depth
- Retry count
- Sleep interval
- Data/output paths

Update `config.json` before long runs to match your target settings.

## Current Notes

- `src/crawler.py` imports `utils` (`load_config`, `resolve_path`), but `src/utils.py` is not present in this repo snapshot. Add/restore it before running `crawler.py`.
- `requirements.txt` should be populated for reproducible setup.
- Generated data artifacts are intentionally ignored by `.gitignore` (for example `data/`, `logs/`, and `src/urls_cluster*.json`).

## Suggested Next Improvements

1. Add complete pinned dependencies to `requirements.txt`.
2. Restore `src/utils.py` or refactor `crawler.py` to remove that dependency.
3. Add a single entry-point script (or Makefile) for end-to-end execution.
4. Optionally export notebook logic into reusable Python modules/scripts for production runs.
