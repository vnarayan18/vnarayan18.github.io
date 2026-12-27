(() => {
  const one = s => document.querySelector(s);
  const menu = one('.menu');
  const nav = one('#primary');
  function toggle(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.onclick = () => toggle(!nav.classList.contains('open'));
  document.addEventListener('click', e => {if (!menu.contains(e.target)) toggle(false)});
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {toggle(false); menu.focus()}
  });

  const stage = one('.stage');
  if (stage) {
    const views = Array.from(stage.querySelectorAll('img'));
    let position = 0, start;
    function turn(direction) {
      position = (position + direction + views.length) % views.length;
      views.forEach((img,i) => img.hidden = i !== position);
      const {title,label,path} = views[position].dataset;
      one('.view-name').textContent = label;
      const link = one('.view-link');
      link.textContent = title;
      link.setAttribute('href',path);
    }
    document.querySelectorAll('[data-turn]').forEach(button => {
      button.onclick = () => turn(Number(button.dataset.turn));
    });
    stage.onpointerdown = e => {start = e.clientX; stage.setPointerCapture(e.pointerId)};
    stage.onpointerup = e => {
      if(start !== undefined && Math.abs(e.clientX-start)>40) turn(e.clientX<start?1:-1);
      start = undefined;
    };
    stage.onpointercancel = () => start = undefined;
  }

  const search = one('#search');
  if (!search) return;
  const course = one('#course'), more = one('.more'), cards = one('.cards');
  const entries = Array.from(document.querySelectorAll('[data-p]'));
  const normalize = s => s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const terms = new Map(entries.map(el => [el,normalize(el.dataset.search)]));
  let expanded = false;
  function show() {
    const words = normalize(search.value).split(' ');
    const active = course?.getAttribute('aria-pressed')==='true';
    const filtered = entries.filter(e => (!active || e.dataset.course==='true') && words.every(w=>terms.get(e).includes(w)));
    const limit = expanded || search.value || active ? Infinity : 15;
    const visible = new Set(filtered.slice(0,limit));
    entries.forEach(el => {el.hidden = !visible.has(el)});
    if (cards) cards.hidden = !cards.querySelector('article:not([hidden])');
    one('.rows').hidden = !one('.rows a:not([hidden])');
    one('#count').textContent = filtered.length;
    one('.empty').hidden = filtered.length!==0;
    more.hidden = filtered.length <= limit;
    more.textContent = 'Show all '+filtered.length+' projects';
  }
  function update() {
    const u = new URL(location.href);
    if(search.value) u.searchParams.set('q',search.value); else u.searchParams.delete('q');
    if(course?.getAttribute('aria-pressed')==='true') u.searchParams.set('course','1'); else u.searchParams.delete('course');
    if(expanded) u.searchParams.set('all','1'); else u.searchParams.delete('all');
    if (u.hash.startsWith('#project-')) u.hash='work';
    try { history.replaceState(null,'',u) } catch { /* Offline browsers may restrict file history. */ }
    show();
  }
  function load() {
    const u = new URL(location.href);
    expanded = u.searchParams.has('all') || u.hash.startsWith('#project-');
    search.value = u.searchParams.get('q') || '';
    course?.setAttribute('aria-pressed',String(u.searchParams.has('course')));
    show();
  }
  if(course)course.onclick = () => {
    course.setAttribute('aria-pressed',String(course.getAttribute('aria-pressed')!=='true'));update();
  };
  search.oninput = update;
  one('.empty button').onclick = () => {search.value='';course?.setAttribute('aria-pressed','false');update();search.focus()};
  more.onclick = () => {
    const first = entries.find(e=>e.hidden);
    expanded = true;update();first?.focus({preventScroll:true});
  };
  window.addEventListener('pageshow',load);
  window.addEventListener('hashchange',load);
  load();
})();
