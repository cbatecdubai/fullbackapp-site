# Fullback blog queue

Weekly batches waiting for Daly's yes. This branch is never served by GitHub Pages.
queue/<week>/batch.json has "approved": false until Daly taps Approve all on his Today card
for that week. Then it is set to true, and the daily workflow on main
(.github/workflows/blog-publish.yml, tools/blog/publish.py) publishes one post a day in order.
