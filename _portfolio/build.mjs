import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const dist='../';
const html=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const projects=read('projects.txt','utf8').trim().split('\n').filter(x=>x&&!x.startsWith('#')).map(line=>{
 const [slug,name,fields,where,type,tools,intro,work,result]=line.split('|').map(html);
 if(!result)throw new Error(line);
 return {slug,name,fields:fields.split(' '),where,type,tools,intro,work,result};
});
const bySlug=Object.fromEntries(projects.map(p=>[p.slug,p]));
const disciplines={
 CAD:['Computer-aided design','Aircraft assemblies, mechanical fixtures and tools I’ve designed for the workshop.','sparrow-450'],
 UAV:['Uncrewed aerial vehicles','From flying hyperspectral surveys to designing the airframe that carries the sensors.','vista'],
 Research:['Research','My work on aerial sensing, flight energy, composite materials and manufacturing at the University at Buffalo.','vista'],
 Rocket:['Rocketry','I worked on payload structures with UB SEDS Rocketry, from the CAD assembly to separation testing.','seds'],
 FEA:['Finite element analysis','A MATLAB solver and a component study in SOLIDWORKS, with a closer look at how loads, constraints and mesh size affect a result.','lever'],
 CFD:['Computational fluid dynamics','My aerodynamic work in ANSYS Fluent, alongside numerical flow studies, analytical models and thermal experiments.','vtol']
};
const sources={
 vista:['UB DRONES Lab','https://droneslab.github.io/VISTA/'],
 ripe:['RipeSense team on Devpost','https://devpost.com/software/ripesense'],
 laser:['RipeSense CAD on GitHub','https://github.com/i-am-jillian/RipeSense/blob/main/src/ripesense_robot/cad/laser/preview.png']
};
const image={
 vista:['vista-field.jpg','The VISTA survey hexacopter in flight.','vista'],
 ripesense:['arm.webp','The xArm on its linear rail beside the laser-cut station.','ripe'],
 alaskasat:['geo-000.png','The transfer and phasing orbits projected onto Earth’s equatorial plane.'],
 'sparrow-450':['exploded.svg','Exploded plan of the Sparrow 450 airframe.'],
 seds:['payload.svg','Payload clearance before and after release. This schematic illustrates the fit check and omits team hardware details.'],
 lever:['stress.webp','Von Mises stress plot from my SOLIDWORKS study. Deformation is magnified.'],
 'ember-109':['ember.webp','Underside of the Ember 109 circuit board in KiCad.'],
 airfoil:['section.svg','Clark Y section plotted from the outline generator’s coordinates.'],
 'safe-mode':['safe-000.png','Pointing error, angular rate, tracker angle and torque for the two recovery maneuvers.'],
 nozzle:['gas-000.png','The minimum-length nozzle and its characteristic lines for a Mach 2 exit.'],
 'flight-dynamics':['gust-000.png','Longitudinal response to a vertical gust about the cruise condition.'],
 hvac:['hvac-002.webp','Gauge readings from the R-134a trainer during the MAE 338 lab.'],
 manufacturing:['prusa.png','A Prusa printer at the UB DREAM Lab, from my MAE 364 study.'],
 'ir-ranging':['infrared.png','Raw and filtered range measurements during a bench test.'],
 'wood-splitter':['splitter.png','Free-body diagram of the cutter from our MAE 311 analysis.'],
 viscosity:['image5.png','Cup viscometer and collection cylinder from the MAE 338 lab report.']
};
const galleries={
 manufacturing:['Print log analysis',['failures.png','Failure reports and incomplete entries in the DREAM Lab print logs.']],
 lever:['Simulation results', ['mesh.webp','Local mesh refinement around the bores.'],['displacement.webp','Displacement reaches its maximum at the loaded end.']],
 ripesense:['From flat parts to the sensor pod',['laser.png','The cutting layout for the enclosure.','laser'],['parts.webp','Plywood panels before assembly.','ripe'],['pod.webp','The assembled sensor pod on the arm.','ripe']],
 alaskasat:['Orbit and attitude',['geo-001.png','The inclined orbit and its transfer to the equatorial plane.'],['geo-004.png','Quaternion components during the final pointing maneuver.']],
 'flight-dynamics':['Other flight inputs',['gust-001.png','Lateral response to a side gust.'],['gust-002.png','Longitudinal response to a throttle change.']],
 'sparrow-450':['OpenVSP geometry',['openvsp.png','Isometric, plan and side views of the OpenVSP model.']],
 hvac:['Pressure and enthalpy',['hvac-004.webp','Cooling cycle with the four reconstructed states.'],['hvac-006.webp','Heating cycle at the measured operating pressures.']],
 nozzle:['Curved entrance',['gas-001.png','The circular arc moves the start of the straightening region downstream.']]
};
const docs=['tata-punch-ev-lane-keeping','polargraph-chalk-plotter','robotic-arm','stepper-servo-control','ramjet-scramjet-simulation','ez-roomba-mobile-robot'];
const external={ripesense:['RipeSense on Devpost',sources.ripe[1]],'safety-robot':['DUSTR on Devpost','https://devpost.com/software/dustr'],vista:['VISTA project','https://droneslab.github.io/VISTA/'],eagle:['UB DRONES Lab','https://droneslab.github.io/projects/'],'ez-roomba-mobile-robot':['Robot repository','https://github.com/vnarayan18/EZ_Roomba']};
const links={github:'https://github.com/vnarayan18',linkedin:'https://www.linkedin.com/in/narayan18/',youtube:'https://www.youtube.com/@vnarayan18',mail:'mailto:vibhutik@buffalo.edu'};
const related={
 seds:['vtol','nozzle','heat-balance'],vtol:['sparrow-450','dbf','seds'],vista:['eagle','vtol','ember-109'],eagle:['vista','flight-dynamics','dbf'],alaskasat:['safe-mode','heat-balance','football'],lever:['cst-plate','wire-stripper','wood-splitter'],ripesense:['print-automation','robotic-arm','conveyor'], 'sparrow-450':['airfoil','glider','dbf'], 'heat-pump':['hvac','heat-transfer','pipe-network'], 'wire-stripper':['lever','wood-splitter','cst-plate'], 'cst-plate':['lever','wood-splitter','wire-stripper'], 'motor-bench':['ember-109','stepper-servo-control','ir-ranging'], 'pi-desktop':['ir-ranging','motor-bench','ripesense'],occupancy:['roadproof','lidar','ripesense']
};
const svg=(path,cls='')=>`<svg class="${cls}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
const icon={
 search:svg('<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>'),
 file:svg('<path d="M6 2h8l5 5v15H6z M14 2v6h5M9 12h7M9 16h7"/>'),
 book:svg('<path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14"/>'),
 mail:svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/>'),
 grid:svg('<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>'),
 menu:svg('<path d="M2 7h20M2 17h20"/>'),
 prev:svg('<path d="m15 5-7 7 7 7"/>'),next:svg('<path d="m9 5 7 7-7 7"/>'),
 cube:svg('<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"/>')
};
const emblem='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 36" width="44" height="36" aria-hidden="true"><path fill="#151719" d="M0 4h9l9 16L28 4h9L18 34z"/><path fill="#fb531f" d="M13 4h11l-5.6 9.5zM33.2 16 43 16 32.8 32h-9.6z"/></svg>';
write(dist+'mark.svg',emblem);
function makeSection(){
 const source=read(dist+'airfoil.js','utf8');
 const [xs,u,l]=['xs','upper','lower'].map(n=>JSON.parse(source.split('const '+n+'=')[1].split(';')[0].replace(/([,\[]-?)\./g,'$10.')));
 const curve=y=>xs.map((x,i)=>[+(50+x*700).toFixed(2),+(251-y[i]*700).toFixed(2)]);
 const shape=[...curve(u),...curve(l).reverse()];
 write(dist+'images/section.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 440"><path d="M${shape.join(' L')} Z" fill="#d5d9da" stroke="#151719" stroke-width="2.5"/><path d="M50 251H750" stroke="#fa521b" stroke-dasharray="14 6" stroke-width="2"/><g fill="#ef531b">${shape.filter((_,i)=>i%4===0).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g></svg>`);
}
makeSection();
import {diagram} from './diagrams.mjs';
const home='index.html';
const subject=d=>d.toLowerCase()+'/index.html';
const url=p=>'work/'+p.slug+'/index.html';
const img=name=>'images/'+name;
const logo=b=>`<a class="brand" href="${b}index.html" aria-label="V. Narayan Kushwaha, home">${emblem}<b>VNK</b></a>`;
const contact=b=>`<a href="${b}Kushwaha_Resume.pdf" target="_blank" rel="noopener" class="resume">${icon.file} Résumé</a>`;
function header(b){
 return `<a class="skip" href="#main">Skip to content</a>
 <header><div class="wrap top">${logo(b)}<nav id="primary" aria-label="Main menu"><a href="${b}index.html#work">Projects</a><a href="${b}index.html#about">About</a><a href="${links.github}">GitHub</a><a href="${links.linkedin}">LinkedIn</a></nav>
 ${contact(b)}<button class="menu" aria-label="Menu" aria-controls="primary" aria-expanded="false">${icon.menu}</button></div></header>`;
}
function page(path,title,description,body){
 const b='../'.repeat(path.split('/').length-1);
 const filename=dist+path;
 mkdirSync(filename.slice(0,filename.lastIndexOf('/')),{recursive:true});
 write(filename,`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${description}">
<link rel="icon" href="${b}mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="${b}style.css"><script defer src="${b}site.js"></script>
</head>
<body id="top">${header(b)}
<main id="main">${body}</main>
<footer><div class="wrap">${logo(b)}<span>© 2026 V. Narayan Kushwaha</span><div class="footlinks"><a href="${links.linkedin}">LinkedIn</a><a href="${links.github}">GitHub</a><a href="${links.youtube}">YouTube</a><a href="#top">Back to top</a></div></div></footer>
</body></html>\n`);
}
function model(b,detail=false){
 const views=detail?[
   ['exploded.svg','Sparrow 450','Exploded plan','Wing panels, control surfaces, tube spars and avionics in an exploded plan.'],
   ['plan.svg','Sparrow 450','Top view','Plan view with the 450 mm span, ribs, ailerons and elevator labeled.'],
   ['assembly.svg','Sparrow 450','Side view','Side elevation showing the wing root, rudder and equipment bay.']
 ]:[
   ['vista','VISTA','UB DRONES Lab'],
   ['ripesense','RipeSense','RipeSense team'],
   ['ember-109','Ember 109','KiCad layout'],
   ['lever','Lever FEA','MAE 377']
 ].map(([key,name,label])=>[image[key][0],name,label,image[key][1],key]);
 const slides=views.map(([file,title,label,alt,key],i)=>{
  const path=b+(detail?img(file):url(bySlug[key]));
  return `<img class="${key||'drawing'}" src="${b}${img(file)}" alt="${alt}" data-label="${label}" data-title="${title}" data-path="${path}" ${i?'hidden loading="lazy"':'fetchpriority="high"'}>`;
 });
 const [first,name,label,,key]=views[0];
 const link=b+(detail?img(first):url(bySlug[key]));
 return `<figure class="viewer ${detail?'drawings':'featured'}" aria-label="${detail?'Sparrow 450 technical drawings':'Selected projects'}">
 <div class="stage">${slides.join('')}</div>
 <figcaption><div>${icon.cube}<a class="view-link" href="${link}">${name}</a><span class="view-name" aria-live="polite">${label}</span></div>
 <div class="view-control"><button aria-label="Previous view" data-turn="-1">${icon.prev}</button><button aria-label="Next view" data-turn="1">${icon.next}</button></div></figcaption>
 </figure>`;
}
function hero(){
 return `<section class="wrap intro"><div class="bio"><div class="label">Aerospace &amp; Mechanical Engineering</div>
 <h1>V. Narayan<br>Kushwaha<em>.</em></h1>
 <p>I design and build aircraft, robots and control systems at the University at Buffalo.</p>
 <div class="actions"><a class="primary" href="#work">${icon.grid}Explore projects</a><a class="secondary" href="${links.mail}">${icon.mail}Get in touch</a></div></div>
 ${model('')}</section>`;
}
function tabs(current,b){
 return `<nav class="tabs" aria-label="Project categories">${['All',...Object.keys(disciplines)].map(d=>`<a href="${b}${d==='All'?'index.html#work':subject(d)}" ${current===d?'aria-current="page"':''}>${d}</a>`).join('')}</nav>`;
}
const data=p=>`data-p="${p.slug}" data-course="${p.type==='Coursework'}" data-search="${[p.name,p.fields.join(' '),p.type,p.where,p.tools,p.intro,p.work,p.result].join(' ')}"`;
function picture(p,b){
 const [id,alt]=image[p.slug];
 return `<img class="pic ${p.slug}" src="${b}${img(id)}" alt="${alt}">`;
}
function card(p,b){
 return `<article class="card" ${data(p)}><a href="${b}${url(p)}"><div class="plate">${picture(p,b)}</div><div class="cardline"><span class="meta">${p.where}</span>${icon.next}</div><h3>${p.name}</h3><p>${p.intro}</p></a></article>`;
}
function row(p,b,search=true){
 const old=docs.indexOf(p.slug);
 return `<a ${old>=0&&search?'id="project-0'+(old+1)+'"':''} class="row" href="${b}${url(p)}" ${search?data(p):''}><span class="classify">${p.fields[0]}</span><span class="rowname">${p.name}</span><span class="venue">${p.where}</span><span class="kind">${p.type}</span>${icon.next}</a>`;
}
function listing(d='All'){
 const all=d==='All',b=all?'':'../',items=all?projects:projects.filter(p=>p.fields.includes(d));
 const lead=all?['ripesense','sparrow-450','alaskasat'].map(k=>bySlug[k]):[];
 const list=items.filter(p=>!lead.includes(p));
 const label=d==='CFD'?'Flow and thermal studies':d==='Rocket'?'Payload work':all?'Projects':d+' projects';
 return `<section class="archive" id="work"><div class="wrap">
 <div class="sectionhead"><h2>${label} <span id="count" aria-live="polite">${items.length}</span></h2>
 <div class="filters">${items.some(p=>p.type==='Coursework')?`<button id="course" aria-pressed="false">${icon.book}Coursework</button>`:''}<label class="find">${icon.search}<input type="search" id="search" placeholder="Search projects" aria-label="Search projects"></label></div></div>
 ${tabs(d,b)}
${lead.length?`<div class="cards">${lead.map(p=>card(p,b)).join('')}</div>`:''}
 <div class="rows">${list.map(p=>row(p,b)).join('')}</div>
 <div class="empty" hidden>No matching projects. <button type="button">Clear filters</button></div>
 <button class="more" hidden>Show all projects</button></div></section>`;
}
const about=`<section id="about"><div class="wrap about">
 <div><div class="label">About me</div><h2>Vibhuti Narayan<br>Kushwaha</h2></div>
 <div><p>I’m completing honors degrees in aerospace and mechanical engineering at the University at Buffalo, with graduation expected in May 2027.</p><p>I fly crop surveys and study flight energy with Dr. Karthik Dantu’s DRONES Lab. At the DREAM Lab makerspace, I help students build prototypes and lead workshops on electronics and fabrication.</p>
 <a class="address" href="${links.mail}">${icon.mail}vibhutik@buffalo.edu</a></div>
 </div></section>`;
page(home,'V. Narayan Kushwaha — Engineering Portfolio','Aerospace and mechanical engineering projects at the University at Buffalo. Explore UAVs, CAD, research, rocketry, FEA, CFD and coursework.',hero()+listing()+about);
for(const [d,[long,summary,focus]] of Object.entries(disciplines)){
 const p=bySlug[focus];
 const visual=d==='CFD'?bySlug.nozzle:d==='UAV'?bySlug['ember-109']:p;
 const title=d===long? 'University at Buffalo':long;
 const art=`<figure class="categoryart"><a href="../${url(visual)}">${picture(visual,'../')}<span>${visual.name} ${icon.next}</span></a></figure>`;
 const top=`<section class="wrap category"><div><div class="label">${title}</div><h1>${d}<em>.</em></h1><p>${summary}</p></div>${art}</section>`;
 let extra='';
 if(['Rocket','FEA','CFD'].includes(d)){
  const rel={Rocket:['heat-balance','alaskasat','nozzle'],FEA:['wood-splitter','wire-stripper','sketch'],CFD:['airfoil','flight-dynamics','mission-sizing']};
  extra=`<section class="wrap related"><h2>Related work</h2>${rel[d].map(slug=>row(bySlug[slug],'../',false)).join('')}</section>`;
 }
 page(subject(d),d+' — V. Narayan Kushwaha',summary,top+listing(d)+extra);
}
function caption([file,desc,source]){
 const credit=sources[source];
 return `<figcaption>${desc}${credit?' <a href="'+credit[1]+'">'+credit[0]+'</a>':''}</figcaption>`;
}
function plate(p,b){
 if(p.slug==='sparrow-450')return model(b,true);
 if(!image[p.slug])return diagram(p);
 const item=image[p.slug];
 return `<figure class="visual"><a class="plate" href="${b}${img(item[0])}" aria-label="View full size · ${item[1]}">${picture(p,b)}</a>${caption(item)}</figure>`;
}
function resources(p,b){
 const ext=external[p.slug],s=p.slug,res=[];
 if(docs.includes(s))res.push(['Open brief (PDF)',b+'projects/pdf/'+s+'.pdf'],['LaTeX source',b+'projects/tex/'+s+'.tex']);
 if(ext)res.push(ext);
 if(s==='ripesense')res.push(['Team repository','https://github.com/i-am-jillian/RipeSense']);
 return res.map(([label,href])=>`<a class="resource" href="${href}">${icon.file}${label}</a>`).join('');
}
function extras(p,b){
 if(galleries[p.slug]){
  const [title,...items]=galleries[p.slug];
  return `<section class="plots"><h2>${title}</h2><div class="cols-${items.length}">${items.map(item=>`<figure><a href="${b}${img(item[0])}"><img loading="lazy" alt="${item[1]}" src="${b}${img(item[0])}"></a>${caption(item)}</figure>`).join('')}</div></section>`;
 }
 if(p.slug==='airfoil')return `<section class="tool"><h2>Export an outline</h2>${read('airfoil.html','utf8')}<script defer src="${b}airfoil.js"></script></section>`;
 return '';
}
for(const p of projects){
 const b='../../',art=plate(p,b),tags=p.fields.filter(d=>disciplines[d]),res=resources(p,b);
 const aside=`<aside><dl>${[['Setting',p.where],['Project type',p.type],['Methods and tools',p.tools]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>${res}</aside>`;
 const crumb=`<nav class="crumb" aria-label="Project navigation"><a href="${b}index.html#work">All projects</a>${tags.map(d=>`<a href="${b}${subject(d)}">${d}</a>`).join('')}</nav>`;
 const rel=related[p.slug]?.map(k=>bySlug[k])||projects.filter(q=>q.slug!==p.slug&&p.fields.some(f=>q.fields.includes(f))).sort((a,b)=>Number(b.fields[0]===p.fields[0])-Number(a.fields[0]===p.fields[0])).slice(0,3);
 const body=`<article class="wrap study">${crumb}
 <div class="lead ${art?'haspic':''}"><div><div class="label">${p.where}</div><h1>${p.name}</h1><p>${p.intro}</p></div>${art}</div>
 <div class="notes"><div><h2>${p.type==='Coursework'?'The study':p.type.includes('concept')||p.type==='Concepts'?'Design notes':'Project notes'}</h2><p>${p.work}</p><p>${p.result}</p></div>${aside}</div>
 ${extras(p,b)}</article>
 <section class="wrap related"><h2>Related work</h2>${rel.map(q=>row(q,b,false)).join('')}${tabs('',b)}</section>`;
 page(url(p),p.name+' — V. Narayan Kushwaha',p.intro,body);
}
console.log(projects.length+' projects, '+projects.filter(p=>p.type==='Coursework').length+' coursework entries');
