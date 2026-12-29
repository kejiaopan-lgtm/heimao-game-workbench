import sys, pathlib
d = pathlib.Path(sys.argv[1] if len(sys.argv)>1 else '.')
base = (d/'base-standalone-patched.html').read_text(encoding='utf-8')
css  = (d/'studio.css').read_text(encoding='utf-8') + '\n' + (d/'studio-v4.css').read_text(encoding='utf-8')
data = (d/'studio-data.js').read_text(encoding='utf-8')
app  = (d/'studio-app.js').read_text(encoding='utf-8') + '\n' + (d/'studio-v4.js').read_text(encoding='utf-8')
out = base.replace('</style>', css + '\n</style>', 1)
tail_old = '</script></body></html>'
tail_new = '</script><script>\n' + data + '\n</script>\n<script>\n' + app + '\n</script>\n</body></html>'
assert out.count(tail_old) == 1, out.count(tail_old)
out = out.replace(tail_old, tail_new)
(d/'index.new.html').write_text(out, encoding='utf-8')
print('built', len(out))
