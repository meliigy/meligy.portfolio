# Draws the 1200x630 link-preview image (assets/og.jpg). Run: python3 tools/make_og.py
import asyncio, base64, pathlib
from playwright.async_api import async_playwright
root = pathlib.Path('/home/claude/site')
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
sw5 = b64(root/'node_modules/@carrot-kpi/switzer-font/files/switzer-latin-500-normal.woff2')
sw6 = b64(root/'node_modules/@carrot-kpi/switzer-font/files/switzer-latin-600-normal.woff2')
port = b64(root/'src/assets/portrait.jpg')
html = f'''<html><head><style>
@font-face{{font-family:S;font-weight:500;src:url(data:font/woff2;base64,{sw5})}}
@font-face{{font-family:S;font-weight:600;src:url(data:font/woff2;base64,{sw6})}}
*{{margin:0;box-sizing:border-box}}
body{{width:1200px;height:630px;background:#f8f6f2;font-family:S;color:#121211;display:flex;align-items:center;padding:0 88px;gap:72px}}
img{{width:340px;height:425px;object-fit:cover;flex:none;display:block}}
h1{{font-size:86px;line-height:.98;letter-spacing:-.045em;font-weight:600}}
p{{margin-top:30px;font-size:34px;line-height:1.2;letter-spacing:-.03em;font-weight:500;color:#8a8984}}
</style></head><body><img src="data:image/jpeg;base64,{port}"><div><h1>Mohamed<br>Elmeligy</h1><p>Product and UX designer<br>based in Cairo</p></div></body></html>'''
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width':1200,'height':630})
        await pg.set_content(html); await pg.wait_for_timeout(400)
        await pg.screenshot(path='/tmp/og.png'); await b.close()
asyncio.run(main())
from PIL import Image
Image.open('/tmp/og.png').convert('RGB').save(root/'src/assets/og.jpg', quality=88, optimize=True)
print('og.jpg written')
