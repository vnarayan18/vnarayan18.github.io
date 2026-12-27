// Technical sketches are explanatory, with no inferred measurements or test data.
const line = (path, cls='pen') => '<path class="'+cls+'" d="'+path+'"/>';
const text = (x,y,t,a='middle') => '<text x="'+x+'" y="'+y+'" text-anchor="'+a+'">'+t+'</text>';
const point = (x,y,r=6,cls='joint') => '<circle class="'+cls+'" cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
const arr = d => '<path class="vector" marker-end="url(#tip)" d="'+d+'"/>';
const mesh = x => {
 let s='';
 for(let i=0;i<=4;i++)s+=line('M'+(x+i*36)+' 105v144M'+x+' '+(105+i*36)+'h144','thin');
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)s+=line('M'+(x+i*36)+' '+(105+j*36)+'l36 36','thin');
 return s+line('M'+x+' 105h144v144h-144z');
};
const sketches={
 'cst-plate':['Uniform compression and a point load on a triangular mesh. The grid illustrates the loading cases.',
   text(166,40,'Distributed load')+text(474,40,'Point load')+mesh(94)+mesh(402)+
   [94,130,166,202,238].map(x=>arr('M'+x+' 61v35')).join('')+arr('M474 56v40')+
   line('M55 267H585','dash')+text(320,304,'Compare stress away from the load')],
 'polargraph-chalk-plotter':['The two cable lengths set the position of the chalk carriage.',
   line('M80 78H560V280H80Z','dash')+line('M80 78L370 213L560 78')+
   point(80,78,23)+point(560,78,23)+point(80,78,5,'dot')+point(560,78,5,'dot')+
   line('M349 201H391L370 236Z','shape')+point(370,219,6,'dot')+
   text(80,35,'Motor A')+text(560,35,'Motor B')+text(182,177,'Length A')+text(493,176,'Length B')+
   text(370,267,'Chalk (x, y)')+line('M165 244H297L370 219','signal')],
 'robotic-arm':['A longer reach increases the moment that the load applies at the shoulder.',
   line('M86 269H220M106 268L143 224H163L200 268Z','shape')+
   line('M153 227L308 81L505 144','beam')+line('M153 227L308 81L505 144','thin')+
   [[153,227],[308,81],[505,144]].map(([x,y])=>point(x,y,14)+point(x,y,5,'dot')).join('')+
   line('M153 226V46H505V150','dash')+text(330,34,'Horizontal reach')+
   arr('M505 170V254')+text(526,225,'Load','start')+
   text(89,198,'Shoulder')+text(313,128,'Elbow')+text(550,109,'Tool')],
 'flap':['The flap changes the mean-line slope at the hinge. The dashed line shows the chord.',
   line('M48 181H600','dash')+line('M48 181L284 118L437 144')+line('M437 144L595 249','signal')+
   line('M437 144L595 171','dash')+line('M517 158A80 80 0 0 1 505 189','signal')+
   point(437,144,7,'dot')+text(198,98,'Mean line')+text(437,105,'Hinge')+text(542,270,'Flap')+
   text(149,217,'Chord')+text(548,158,'δ')],
 'lidar':['Three roof sensors divide a 360° field into equal sectors. Each boundary is a possible gap.',
   '<g transform="translate(320 174)">'+[0,120,240].map((d,i)=>'<path transform="rotate('+d+')" d="M0 0L-119.5 -69A138 138 0 0 1 119.5 -69Z" fill="'+['#ffc4ac','#c1d3da','#e1e9ec'][i]+'" stroke="#32464d" stroke-width="1.6"/>').join('')+'</g>'+
   '<rect x="299" y="127" width="42" height="91" rx="13" class="joint"/>'+
   line('M301 150H339M301 193H339')+point(320,158,5,'dot')+point(310,183,5,'dot')+point(330,183,5,'dot')+
   text(320,91,'120°')+text(247,219,'120°')+text(393,219,'120°')+
   text(320,24,'Front')+text(100,229,'Left rear')+text(539,229,'Right rear')],
 'heat-pump':['The heat pump moves energy from the evaporator to the condenser with work supplied at the compressor.',
   line('M157 74H482V260H157Z','thin')+
   arr('M223 74H340')+arr('M482 105V172')+arr('M418 260H301')+arr('M157 230V167')+
   [[157,74,'Compressor'],[482,74,'Condenser'],[482,260,'Expansion'],[157,260,'Evaporator']].map(([x,y,t])=>'<rect x="'+(x-92)+'" y="'+(y-25)+'" width="184" height="50" class="joint"/>'+text(x,y+7,t)).join('')+
   text(157,33,'Work in')+text(482,33,'Heat out')+text(157,318,'Heat in')],
 'heat-transfer':['The tube model follows the flow through three different thermal boundary conditions.',
   line('M50 120H590M50 219H590')+line('M230 84V255M410 84V255','dash')+arr('M87 170H546')+
   [90,140,190].map(x=>arr('M'+x+' 78v34')+arr('M'+(x+360)+' 112v-34')).join('')+
   text(140,55,'Heated')+text(320,55,'Insulated')+text(500,55,'Cooled')+text(320,205,'Flow')+
   Array.from({length:10},(_,i)=>line('M'+(232+i*17)+' 118l19 -19M'+(232+i*17)+' 221l19 19','thin')).join('')],
 'football':['The long axis spins as it precesses about the angular momentum vector.',
   line('M320 284L193 87M320 284L447 87','dash')+
   '<ellipse cx="320" cy="87" rx="127" ry="40" class="dash"/>'+
   arr('M320 285V22')+arr('M196 80Q237 23 404 58')+
   '<g transform="rotate(33 320 284)"><path class="shape" d="M320 92 Q398 174 320 255 Q242 174 320 92Z"/>'+
   line('M320 70V282','dash')+line('M320 149V202M311 159H329M311 171H329M311 183H329M311 195H329')+'</g>'+
   text(183,35,'Precession')+text(204,166,'Angular','end')+text(204,193,'momentum','end')+text(521,152,'Spin axis')+
   line('M465 146L433 132','thin')],
 'asteroid':['Illustrative exposures with a moving target in orange. These positions are schematic.',
   [0,1,2].map(i=>{
     const x=30+i*204;
     return '<rect x="'+x+'" y="62" width="175" height="188" rx="2" class="joint"/>'+
     [[22,67],[28,47],[134,100],[100,45],[121,140],[67,129],[58,62],[23,155],[149,21]].map(([a,b],j)=>point(x+a,b+62,j%3+1.7,'star')).join('')+
     point(x+39+i*37,176-i*21,7,'dot')+text(x+87,287,'Frame '+(i+1));
   }).join('')],
 'ramjet-scramjet-simulation':['Stations in the one-dimensional thermodynamic model. The area changes are schematic.',
   line('M42 72L190 119H392L456 143L596 66M42 260L190 213H392L456 189L596 266')+
   line('M190 66V275M392 66V275','dash')+arr('M40 166H590')+
   text(116,44,'Compression')+text(290,44,'Heat addition')+text(499,44,'Expansion')+text(320,302,'Flow direction')],
 'pool-lift':['The seat must clear the deck edge throughout the transfer. Conceptual side view.',
   line('M38 220H302V306')+line('M304 266H603','signal')+line('M78 218V65H487V161','beam')+
   line('M160 122V179H228V195M443 121V180H511V195')+
   line('M195 67V120M477 67V120','dash')+arr('M241 150H416')+
   text(197,35,'Deck position')+text(480,35,'Pool position')+text(181,255,'Deck')+text(473,296,'Water')+
   line('M300 168V217','dash')+text(324,125,'Clearance')]
};
const flows={
 vtol:['Airframe integration','Thermal and low-light cameras','Interchangeable payload interface','Airframe fit and aerodynamic checks'],
 eagle:['Energy estimate','Flight logs and battery telemetry','Compare energy models for each leg','Survey pass and return reserve'],
 dbf:['Mission model','Competition rules for each season','Reconfigure the MATLAB flight profile','Compare aircraft configurations'],
 'wire-stripper':['Assembly study','Shaft, bearings, gear and lever','Check locating surfaces and datums','Isolate the lever for stress analysis'],
 'heat-balance':['Thermal balance','External heating and onboard power','Compare absorbed and radiated heat','Check the operating temperature'],
 boron:['Frequency sweep','8 μm boron fiber sample','Hioki IM3536 electrical measurements','Compare impedance and phase by frequency'],
 'tata-punch-ev-lane-keeping':['Lateral control','Camera observes lane markings','Estimate offset from the lane center','Limit the steering command'],
 'stepper-servo-control':['Actuator test','Home the actuator','Apply a repeatable position command','Compare requested and measured travel'],
 'ez-roomba-mobile-robot':['Obstacle response','Ultrasonic distance reading','Arduino chooses the travel direction','Motor shield drives the wheels'],
 'mission-sizing':['Sizing study','900 nmi mission and 10 min loiter','Estimate aircraft weight and wing area','Check stall speed against lift assumptions'],
 glider:['Trim study','Compare airfoils at Re ≈ 60,000','Balance wing pitching moment with the tail','Evaluate drag in trimmed flight'],
 'drone-concepts':['Airframe trade study','Define the mission and moving parts','Locate joints, ribs and equipment','Check stiffness and service access'],
 'motor-bench':['Motor command','Phone on a local Wi-Fi network','ESP32-C3 generates a control pulse','Speed controller drives the motor'],
 navigation:['Vision pipeline','Onboard camera observations','Detect visual features in OpenCV','Estimate a path-following correction'],
 'print-automation':['Part retrieval','Record the job in the print queue','Notify the student at completion','Clear the build plate for the next job'],
 conveyor:['Sorting sequence','Height sensor detects the item','PLC selects the correct output path','Diverter routes the item'],
 'pipe-network':['Head loss model','Set flow rate, diameter and roughness','Solve the Colebrook friction equation','Calculate Darcy–Weisbach head loss'],
 'vehicle-dynamics':['Tracking loop','Compare desired and simulated motion','Calculate a steering or braking command','Feed the vehicle response back to the model'],
 'wind-turbine':['Blade fabrication','Select the blade profile','3D print an airfoil mold','Reproduce the section in the blade'],
 spm:['Mechanical interface','Standard extrusion profile','Interchangeable printed connector','Tool-specific mounting geometry'],
 gimbal:['Pointing command','Read joystick and limit switches','Arduino commands two stepper drivers','Rotate the two camera axes'],
 roadproof:['Event review','Compare camera and wheel impact data','Locate the event on the route','Review the marker before GeoJSON export'],
 radar:['Measurement display','24 GHz radar measurement','Arduino Uno sends serial samples','Inspect the raw value alongside the trace'],
 'safety-robot':['Obstacle avoidance','Three ultrasonic distance readings','Median filter on the UNO R4','Adjust wheel drive through the L298N'],
 spotr:['Heat path','Power dissipated by the electronics','Heat transfer through the buoy wall','Heat rejected to the surroundings'],
 sketch:['As-built comparison','LiDAR and photogrammetry measurements','Compare site dimensions with the drawing','Check enclosure fit in FreeCAD'],
 freelance:['Design process','Client sketch and mating dimensions','FreeCAD model with fixed interfaces','Check fabrication and fit'],
 'pi-desktop':['Desktop assembly','Power supply and system storage','Raspberry Pi single-board computer','Keyboard, mouse and display'],
 occupancy:['Occupancy estimate','Camera observes the entrance','Classify each crossing as in or out','Add arrivals and subtract departures']
};
const defs=`<defs><pattern id="squares" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#dbe3e7"/></pattern><marker id="tip" orient="auto" markerWidth="7" markerHeight="7" refX="5" refY="3"><path d="M0 0L6 3L0 6Z" fill="#ed541e"/></marker></defs><rect width="640" height="340" fill="url(#squares)"/>`;
export function diagram({slug}){
 if(sketches[slug]){
  const [label,drawing]=sketches[slug];
  return `<figure class="visual"><svg class="scheme" viewBox="0 0 640 340" role="img" aria-label="${label}">${defs}${drawing}</svg><figcaption>${label}</figcaption></figure>`;
 }
 if(!flows[slug])throw Error('Missing visual for '+slug);
 const [label,...steps]=flows[slug];
 return `<figure class="flow"><figcaption>${label}</figcaption><ol>${steps.map(step=>'<li>'+step+'</li>').join('')}</ol></figure>`;
}
