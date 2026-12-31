#!/usr/bin/env python3
"""Publish at most one approved blog post per day (31 Dec 2026).

Run from the root of the main branch, with the blog-queue branch checked out at QUEUE_DIR:
    python3 tools/blog/publish.py QUEUE_DIR [YYYY-MM-DD]
A weekly batch is QUEUE_DIR/queue/<week>/batch.json:
    {"week": "2027-W01", "approved": false, "order": ["01-slug.json", ...]}
Only a batch whose "approved" is true is published. "approved" is set to true only after
Daly's Approve all on his Today card (pwa.decision) for that week. Nothing else publishes.
One post a day, in batch order, oldest batch first. Prints the slug published, or nothing.
"""
import datetime, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build import render, render_index, SITE

def main():
    qdir = sys.argv[1]
    today = sys.argv[2] if len(sys.argv) > 2 else (datetime.datetime.utcnow() + datetime.timedelta(hours=4)).date().isoformat()
    os.makedirs("blog", exist_ok=True)
    pj = "blog/posts.json"
    posts = json.load(open(pj, encoding="utf-8")) if os.path.exists(pj) else []
    if any(p["date"] == today for p in posts):
        return
    done = {p["slug"] for p in posts}
    qroot = os.path.join(qdir, "queue")
    if not os.path.isdir(qroot):
        return
    for week in sorted(os.listdir(qroot)):
        bf = os.path.join(qroot, week, "batch.json")
        if not os.path.exists(bf):
            continue
        batch = json.load(open(bf, encoding="utf-8"))
        if batch.get("approved") is not True:
            continue
        for fn in batch["order"]:
            post = json.load(open(os.path.join(qroot, week, fn), encoding="utf-8"))
            if post["slug"] in done:
                continue
            open(f"blog/{post['slug']}.html", "w", encoding="utf-8").write(render(post, today))
            posts.insert(0, {"slug": post["slug"], "h1": post["h1"], "description": post["description"],
                             "date": today, "lang": post.get("lang", "en"), "week": week})
            json.dump(posts, open(pj, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
            open("blog/index.html", "w", encoding="utf-8").write(render_index(posts))
            sitemap(post["slug"], today)
            llms(posts)
            footer_link()
            print(post["slug"])
            return

def sitemap(slug, today):
    s = open("sitemap.xml", encoding="utf-8").read()
    for loc in (f"{SITE}/blog/", f"{SITE}/blog/{slug}.html"):
        entry = f"<url><loc>{loc}</loc><lastmod>{today}</lastmod></url>"
        if f"<loc>{loc}</loc>" in s:
            s = re.sub(rf"<url><loc>{re.escape(loc)}</loc>(<lastmod>[^<]*</lastmod>)?</url>", entry, s)
        else:
            s = s.replace("</urlset>", entry + "</urlset>")
    open("sitemap.xml", "w", encoding="utf-8").write(s)

def footer_link():
    """On the first post, the home pages get a Blog link in their footer guides."""
    for fn, label in (("index.html", "Blog"), ("fr.html", "Blog"), ("ar.html", "المدونة")):
        if not os.path.exists(fn):
            continue
        s = open(fn, encoding="utf-8").read()
        if 'href="/blog/"' in s:
            continue
        m = re.search(r'<nav aria-label="[^"]*">(?=[^<]*<a href="/?ai-crm)', s)
        if m:
            s = s[:m.end()] + f'<a href="/blog/">{label}</a>' + s[m.end():]
            open(fn, "w", encoding="utf-8").write(s)

def llms(posts):
    s = open("llms.txt", encoding="utf-8").read()
    s = re.sub(r"\n## Blog\n.*?(?=\n## |\Z)", "", s, flags=re.S).rstrip("\n")
    lines = "\n".join(f"- [{p['h1']}]({SITE}/blog/{p['slug']}.html)" for p in posts[:30])
    open("llms.txt", "w", encoding="utf-8").write(s + "\n\n## Blog\n" + lines + "\n")

if __name__ == "__main__":
    main()
