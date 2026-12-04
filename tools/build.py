#!/usr/bin/env python3
"""Build the single-file offline version: python3 tools/build.py"""
import base64,pathlib,re
root=pathlib.Path(__file__).resolve().parent.parent
d=root/'docs'
h=(d/'index.html').read_text()
h=h.replace('<link rel="stylesheet" href="styles.css">','<style>'+(d/'styles.css').read_text()+'</style>')
h=h.replace('src="logo.png"','src="data:image/png;base64,'+base64.b64encode((d/'logo.png').read_bytes()).decode()+'"')
h=re.sub(r'<script src="([\w.-]+)"></script>',lambda m:'<script>'+(d/m[1]).read_text().replace('</script','<\\/script')+'</script>',h)
(root/'dist').mkdir(exist_ok=True)
(root/'dist'/'narcotics-import-investigator.html').write_text(h)
