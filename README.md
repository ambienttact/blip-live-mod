# BLIP-Live-MoD project page

Static research website for **BLIP-Live-MoD: Learning to See Modalities on Demand for Proactive Streaming Video Understanding**. The site includes the paper, model demonstrations, the MM-ProBench benchmark, and interactive results. [View the project page](https://bliplive.salesforceresearch.ai/blip-live-mod/).

## Local preview

Run this command from the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/).

## Site files and deployment

Edit the page content in `index.html`, styling in `style.css`, and interactions in `site.js`. The paper, videos, and images are in `assets/`.

GitHub Pages publishes the root of `main` in `ambienttact/blip-live-mod`. The [BLIP-Live family repository](https://github.com/ambienttact/ambienttact.github.io) manages the shared domain.
