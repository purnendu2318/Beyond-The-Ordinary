from playwright.sync_api import sync_playwright
from pathlib import Path
import re
p=Path(__file__).resolve().parents[1]
s=(p/'index.html').read_text()
s=re.sub(r'<script defer src="([^"]+)"></script>', '',s)
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox']); page=b.new_page(); errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_content(s);page.add_style_tag(path=str(p/'style.css'));page.add_style_tag(path=str(p/'legacy.css'))
 for f in ['app.js','cut.js','legacy.js']:page.add_script_tag(path=str(p/f))
 page.locator('#welcome [data-close]').click();page.locator('[data-exposure=athlete]').click();assert page.locator('#exposureTitle').inner_text()=='The Athlete';page.locator('[data-legacy=capsule]').first.click();assert page.locator('#letterGreeting').inner_text()=='Dear future me,';page.locator('#legacyDialog [data-close]').click();page.locator('[data-legacy=news]').click();assert page.locator('.chronicle').count()==1;page.locator('#legacyDialog [data-close]').click();page.locator('#skipFinale').evaluate('(e)=>e.click()');page.locator('#postFade').click();assert page.locator('#finalFade').is_visible();assert not errors,errors;print('PASS browser DOM interactions (inline source; asset loading not tested)');b.close()
