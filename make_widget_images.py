# 壓縮 img/widget/*.png 成 base64，輸出 img/widget-parts.json（需要 Pillow）
from PIL import Image
import base64, io, json, os, glob
d = os.path.dirname(os.path.abspath(__file__))
out = {}
for f in sorted(glob.glob(f'{d}/img/widget/*.png')):
    im = Image.open(f).convert('RGBA')
    b = io.BytesIO()
    im.quantize(colors=48, method=Image.FASTOCTREE).save(b, 'PNG', optimize=True)
    out[os.path.basename(f)[:-4]] = base64.b64encode(b.getvalue()).decode()
json.dump(out, open(f'{d}/img/widget-parts.json', 'w'))
print(len(out), 'parts,', sum(map(len, out.values())), 'bytes')
