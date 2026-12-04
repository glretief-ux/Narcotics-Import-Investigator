#!/usr/bin/env python3
"""Build the single-file offline version: python3 tools/build.py"""
import hashlib,pathlib,re
root=pathlib.Path(__file__).resolve().parent.parent
d=root/'docs'
# stamp each asset with a content hash so browsers never mix old and new files
h=(d/'index.html').read_text()
h=re.sub(r'(src|href)="([\w.-]+\.(?:js|css))(?:\?v=\w+)?"',lambda m:f'{m[1]}="{m[2]}?v={hashlib.sha1((d/m[2]).read_bytes()).hexdigest()[:8]}"',h)
(d/'index.html').write_text(h)
h=re.sub(r'\?v=\w+"','"',h)
import base64
h=h.replace('src="banner.jpg"','src="data:image/jpeg;base64,'+base64.b64encode((d/'banner.jpg').read_bytes()).decode()+'"')
h=h.replace('<link rel="stylesheet" href="styles.css">','<style>'+(d/'styles.css').read_text()+'</style>')
h=re.sub(r'<script src="([\w.-]+)"></script>',lambda m:'<script>'+(d/m[1]).read_text().replace('</script','<\\/script')+'</script>',h)
(root/'dist').mkdir(exist_ok=True)
(root/'dist'/'narcotics-import-investigator.html').write_text(h)
