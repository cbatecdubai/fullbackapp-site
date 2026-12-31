#!/usr/bin/env python3
"""Fullback blog builder (31 Dec 2026).

A post is a JSON file in a weekly batch on the blog-queue branch:
  {"slug","lang","title","description","h1","answer","body_html","faq":[[q,a],...],
   "video": {"src","poster","name","description"} (optional), "related": [[href,label],...]}
render(post, date) returns the finished page. publish.py calls it when a post goes live,
so the page carries its real publish date. Nothing here publishes by itself.
"""
import html, json, sys

SITE = "https://fullbackapp.com"
ORG = {"@type": "Organization", "@id": SITE + "/#org", "name": "Fullback",
       "alternateName": ["Fullback CRM", "Fullback app"], "url": SITE + "/", "logo": SITE + "/icon-512.png"}
LOGO_SVG = ('<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="7" fill="#0b1727"/>'
            '<path d="M8 17V7h8M8 12h6" stroke="#d4a943" stroke-width="2.4" stroke-linecap="round" '
            'stroke-linejoin="round" fill="none"/></svg>')
T = {
  "en": {"blog": "Blog", "plans": "See plans", "q": "Questions", "more": "More from the blog",
         "cta_h": "Try Fullback with your own team", "cta_p": "From $54 a month for up to 3 people. Monthly plans start with 7 free days.",
         "basic": "Start with Basic", "premium": "Start with Premium", "talk": "Rather talk first?", "book": "Book a meeting",
         "pub": "Published", "fine": "Payments are processed by Paddle.com, our Merchant of Record."},
  "ar": {"blog": "المدونة", "plans": "شوف الباقات", "q": "أسئلة", "more": "مقالات أخرى",
         "cta_h": "جرّب Fullback مع فريقك", "cta_p": "من 54 دولار شهرياً لحد 3 أشخاص. الباقات الشهرية تبدأ بـ 7 أيام مجاناً.",
         "basic": "ابدأ بالأساسية", "premium": "ابدأ بالمميزة", "talk": "تفضّل نتكلم أولاً؟", "book": "احجز اجتماع",
         "pub": "نُشر", "fine": "المدفوعات تتم عبر Paddle.com بصفته البائع المسجّل."},
}

AR_ATTR = ' lang="ar" dir="rtl"'

def esc(s): return html.escape(s, quote=True)

def render(p, date):
    lang = p.get("lang", "en"); t = T[lang]; rtl = lang == "ar"
    url = f"{SITE}/blog/{p['slug']}.html"
    graph = [ORG,
      {"@type": "BlogPosting", "headline": p["h1"], "description": p["description"], "inLanguage": lang,
       "datePublished": date, "dateModified": date, "mainEntityOfPage": url, "url": url,
       "author": {"@id": SITE + "/#org"}, "publisher": {"@id": SITE + "/#org"},
       "image": SITE + ("/shots/og_ar.jpg" if rtl else "/shots/og_en.jpg"),
       "about": {"@type": "SoftwareApplication", "name": "Fullback", "alternateName": "Fullback CRM",
                 "applicationCategory": "BusinessApplication", "operatingSystem": "iOS, Android, Web",
                 "offers": {"@type": "AggregateOffer", "lowPrice": "54", "highPrice": "211", "priceCurrency": "USD"}}},
      {"@type": "BreadcrumbList", "itemListElement": [
         {"@type": "ListItem", "position": 1, "name": "Fullback", "item": SITE + "/"},
         {"@type": "ListItem", "position": 2, "name": t["blog"], "item": SITE + "/blog/"},
         {"@type": "ListItem", "position": 3, "name": p["h1"], "item": url}]}]
    if p.get("faq"):
        graph.append({"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q,
                      "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p["faq"]]})
    v = p.get("video")
    if v:
        graph.append({"@type": "VideoObject", "name": v["name"], "description": v["description"],
                      "thumbnailUrl": SITE + v["poster"], "contentUrl": SITE + v["src"], "uploadDate": date})
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)
    faq_html = "".join(f"<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>" for q, a in p.get("faq", []))
    rel = "".join(f'<a class="btn alt" href="{esc(h)}">{esc(l)}</a>' for h, l in p.get("related", []))
    video_html = ""
    if v:
        video_html = (f'<figure class="bvid"><video controls playsinline preload="none" poster="{esc(v["poster"])}" '
                      f'src="{esc(v["src"])}" style="width:100%;max-width:420px;border-radius:16px"></video>'
                      f'<figcaption>{esc(v["name"])}</figcaption></figure>')
    css_v = "17"
    return f"""<!DOCTYPE html><html lang="{lang}" dir="{'rtl' if rtl else 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(p['title'])}</title><meta name="description" content="{esc(p['description'])}"><link rel="canonical" href="{url}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Fullback"><meta property="og:title" content="{esc(p['title'])}"><meta property="og:description" content="{esc(p['description'])}"><meta property="og:url" content="{url}"><meta property="og:image" content="{SITE}/shots/og_{'ar' if rtl else 'en'}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta property="article:published_time" content="{date}">
<script type="application/ld+json">{ld}</script>
<meta name="theme-color" content="#0b1727"><link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/style.css?v={css_v}"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><script src="/ads.js?v=2"></script><script src="/visit.js?v=2" defer></script></head><body>
<header class="top"><div class="in"><a class="logo" href="/" aria-label="Fullback home">{LOGO_SVG}Fullback</a><nav aria-label="Main"><a href="/#app">{'ماذا يفعل' if rtl else 'What it does'}</a><a href="/blog/">{t['blog']}</a><a href="/#pricing">{'الأسعار' if rtl else 'Pricing'}</a></nav><a class="btn" href="#plans" data-cta="blog_top_plans">{t['plans']}</a></div></header>
<main class="band"><div class="in art">
<p class="crumbs"><a href="/">Fullback</a> / <a href="/blog/">{t['blog']}</a></p>
<h1>{esc(p['h1'])}</h1>
<p class="small fine">{t['pub']} <time datetime="{date}">{date}</time></p>
<p class="answer">{esc(p['answer'])}</p>
{video_html}
{p['body_html']}
<h2>{t['q']}</h2>{faq_html}
<section id="plans" class="bplans"><h2>{t['cta_h']}</h2><p>{t['cta_p']}</p>
<div class="ctas" style="justify-content:flex-start"><button class="btn" type="button" data-plan="basic" data-cta="blog_basic">{t['basic']}</button><button class="btn alt" type="button" data-plan="premium" data-cta="blog_premium">{t['premium']}</button></div>
<p class="small fine">{t['talk']} <a href="/#demo" data-cta="blog_meet">{t['book']}</a>. {t['fine']} <a href="/terms.html">Terms</a> · <a href="/refund.html">Refund Policy</a></p></section>
{('<h2>' + t['more'] + '</h2><div class="related">' + rel + '</div>') if rel else ''}
</div></main>
<footer><div class="in"><span>© 2027 Fullback · <a href="mailto:hello@fullbackapp.com">hello@fullbackapp.com</a></span><nav aria-label="Guides"><a href="/blog/">{t['blog']}</a><a href="/ai-crm.html">AI CRM</a><a href="/real-estate-crm.html">Real estate CRM</a><a href="/lead-follow-up.html">Lead follow-up app</a></nav><nav aria-label="Legal"><a href="/#pricing">Pricing</a><a href="/terms.html">Terms and Conditions</a><a href="/refund.html">Refund Policy</a><a href="/privacy.html">Privacy Policy</a></nav></div></footer>
<script src="/checkout-14.js" defer></script></body></html>
"""

def render_index(posts):
    """posts: list of {slug,h1,description,date,lang}, newest first."""
    items = "".join(
        f'<article class="bitem"><h2><a href="/blog/{esc(x["slug"])}.html"{AR_ATTR if x.get("lang")=="ar" else ""}>{esc(x["h1"])}</a></h2>'
        f'<p class="small fine"><time datetime="{x["date"]}">{x["date"]}</time></p><p>{esc(x["description"])}</p></article>'
        for x in posts)
    ld = json.dumps({"@context": "https://schema.org", "@graph": [ORG, {"@type": "Blog", "name": "Fullback blog",
        "url": SITE + "/blog/", "publisher": {"@id": SITE + "/#org"},
        "blogPost": [{"@type": "BlogPosting", "headline": x["h1"], "url": f"{SITE}/blog/{x['slug']}.html",
                      "datePublished": x["date"]} for x in posts]}]}, ensure_ascii=False)
    return f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Fullback blog: CRM, follow-up and sales guides for small businesses in the Gulf</title><meta name="description" content="Practical guides from Fullback CRM on choosing a CRM, following up leads and growing sales for small businesses in the UAE and the Gulf."><link rel="canonical" href="{SITE}/blog/">
<meta property="og:type" content="website"><meta property="og:site_name" content="Fullback"><meta property="og:title" content="Fullback blog"><meta property="og:url" content="{SITE}/blog/"><meta property="og:image" content="{SITE}/shots/og_en.jpg">
<script type="application/ld+json">{ld}</script>
<link rel="stylesheet" href="/style.css?v=17"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><script src="/ads.js?v=2"></script><script src="/visit.js?v=2" defer></script></head><body>
<header class="top"><div class="in"><a class="logo" href="/" aria-label="Fullback home">{LOGO_SVG}Fullback</a><nav aria-label="Main"><a href="/#app">What it does</a><a href="/blog/">Blog</a><a href="/#pricing">Pricing</a></nav><a class="btn" href="/#pricing" data-cta="blogidx_plans">See plans</a></div></header>
<main class="band"><div class="in art"><p class="crumbs"><a href="/">Fullback</a> / Blog</p><h1>Fullback blog</h1>
<p class="answer">Guides for owners and small sales teams in the UAE and the Gulf: how to choose a CRM, follow up every lead and see which channel brings customers.</p>
{items}</div></main>
<footer><div class="in"><span>© 2027 Fullback · <a href="mailto:hello@fullbackapp.com">hello@fullbackapp.com</a></span><nav aria-label="Legal"><a href="/#pricing">Pricing</a><a href="/terms.html">Terms and Conditions</a><a href="/privacy.html">Privacy Policy</a></nav></div></footer></body></html>
"""

if __name__ == "__main__":
    post = json.load(open(sys.argv[1], encoding="utf-8"))
    sys.stdout.write(render(post, sys.argv[2] if len(sys.argv) > 2 else "2027-01-01"))
