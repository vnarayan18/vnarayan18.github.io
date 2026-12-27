from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse,unquote
from collections import Counter
import re
root=Path(__file__).resolve().parents[1]
class Page(HTMLParser):
 def __init__(self,f):
  super().__init__();self.links=[];self.ids=[];self.h1=0;self.entries=[];self.courses=0;self.visuals=0
  self.feed(f.read_text())
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='h1':self.h1+=1
  if tag=='img':assert a['alt']
  if tag=='figure':self.visuals+=1
  if 'id' in a:self.ids.append(a['id'])
  if 'data-p' in a:self.entries.append(a['data-p'])
  if a.get('data-course')=='true':self.courses+=1
  for attr in ('href','src'):
   if attr in a:self.links.append(a[attr])
pages={f:Page(f) for f in root.rglob('index.html')}
checked=0
for f,p in pages.items():
 assert p.h1==1 and len(p.ids)==len(set(p.ids)),f
 if f.is_relative_to(root/'work'):assert p.visuals,f
 for link in p.links:
  u=urlparse(link)
  if u.scheme in ('mailto','https'):continue
  assert not u.scheme
  other=(f.parent/unquote(u.path)).resolve() if u.path else f
  assert other.is_relative_to(root) and other.is_file() and other.stat().st_size,(f,link)
  if u.fragment:assert u.fragment in pages[other].ids,(f,link)
  checked+=1
for font in re.findall(r'url\\?\((fonts/[^)]+)\)',(root/'style.css').read_text()): assert (root/font).is_file()
main=pages[root/'index.html']
assert len(main.entries)==len(set(main.entries))
assert set(main.entries)=={f.parent.name for f in pages if f.is_relative_to(root/'work')}
assert all('project-%02d'%n in main.ids for n in range(1,7))
print(len(pages),'pages,',len(main.entries),'project pages,',main.courses,'coursework entries,',checked,'internal references resolved')
for key in ['cad','uav','research','rocket','fea','cfd']:
 p=pages[root/key/'index.html'];assert p.entries and set(p.entries)<=set(main.entries)
 print(key,len(p.entries))
