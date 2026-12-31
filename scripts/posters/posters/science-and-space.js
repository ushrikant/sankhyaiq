// SankhyaIQ posters: science and space. node posters/science-and-space.js [slug ...]
const K=require('../kit'),fs=require('fs'),{T,para,C,B,P,Ln,G,arc,polar,d3,rad,lin,fmt,width}=K;
const S='science-and-space',DATA=n=>JSON.parse(fs.readFileSync(`${__dirname}/../data/${S}-${n}.json`)),n2=v=>+(+v).toFixed(2),mix=(a,b,t)=>d3.interpolateRgb(a,b)(t),rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};

// ---------- 1. Night sky over Nagpur
K.poster({slug:'night-sky-india',section:S,theme:'cobalt',title:'2,575 stars stand over Nagpur at 9 pm\non the first night of 2027',deck:'1 January 2027, 9 pm: every star down to magnitude 6, the faintest a good eye can see in a dark sky. The centre is straight up and the rim is the horizon.',source:'Calculated by SankhyaIQ with the PyEphem astronomy library from the Hipparcos star catalogue, as packed in d3-celestial.',
links:['https://rhodesmill.org/pyephem/','https://github.com/ofrohn/d3-celestial'],draw:k=>{const D=DATA('sky'),R=548,RO=592,cx=720,cy=k.top+RO+2;
 const pr=d3.geoStereographic().rotate([0,-90]).scale(R).translate([cx,cy]).clipAngle(90).precision(.3),path=d3.geoPath(pr).digits(1),at=(alt,az)=>{const r=R*Math.tan((90-alt)/2*Math.PI/180),a=az*Math.PI/180;return[cx-r*Math.sin(a),cy-r*Math.cos(a)];};
 const tint=d3.scaleLinear().domain([-.25,0,.35,.8,1.4,1.9]).range(['#9fc0ff','#d3e1ff','#ffffff','#ffe9ae','#ffba6e','#ff8f5a']).clamp(true),rr=m=>10.8*10**(-.127*(m+1.44));
 let s=`<defs>${rad('night',[[0,'#040822'],[.62,'#081240'],[.9,'#13297a'],[1,'#2546b4']])}${rad('glow',[[0,'#fff',.75],[.25,'#cfe0ff',.3],[1,'#cfe0ff',0]])}${rad('glowW',[[0,'#fff',.75],[.25,'#ffc98a',.32],[1,'#ffb060',0]])}<clipPath id="disc"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs>`;
 s+=C(cx,cy,RO,'#071350')+C(cx,cy,R,'url(#night)');
 // the Milky Way, five layers
 let g='';D.mw.forEach((polys,i)=>{const f={type:'MultiPolygon',coordinates:polys.map(p=>p.map((r,j)=>{const q=r.map(([a,z])=>[z+180,a]);return i===0&&j===0?q:q.reverse();}))};g+=P(path(f)||'','#a9c3ff',`opacity="${[.07,.08,.09,.1,.12][i]}"`);});s+=`<g clip-path="url(#disc)">${g}</g>`;
 for(const a of[30,60])s+=`<circle cx="${cx}" cy="${cy}" r="${n2(R*Math.tan((90-a)/2*Math.PI/180))}" fill="none" stroke="#9db8ff" stroke-width="1.2" stroke-dasharray="2 9" stroke-linecap="round" opacity=".5"/>`;
 const main=['Ori','Tau','Gem','Aur','Per','Ari','And','Cas','Cep','Peg','Psc','Cet','Aqr','Eri','CMa','UMa','UMi','Cnc','Phe','CMi'],skip=['Pic','Dor','Cae','Hor','Ret','Scl','For','Equ','Pyx','LMi'];
 for(const[on,op,w]of[[0,.34,1.4],[1,.85,1.9]]){let l='';for(const[id,L]of Object.entries(D.lines))if(!skip.includes(id)&&main.includes(id)==!!on)for(const q of L)l+=P('M'+q.map(p=>at(...p).map(n2).join(' ')).join('L'));s+=`<g clip-path="url(#disc)" stroke="#6f93ff" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}">${l}</g>`;}
 let st='',gl='';for(const[a,z,m,bv]of D.stars){const[x,y]=at(a,z),r=rr(m);if(m<2.1)gl+=C(x,y,r*(m<1.3?4.6:3.4),bv>.7?'url(#glowW)':'url(#glow)');st+=`<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="${tint(bv)}"/>`;}s+=`<g clip-path="url(#disc)">${gl}${st}</g>`;
 // names of the main constellations [x, y, English, Hindi]
 const con=[[492,1147,'Orion','मृग'],[694,1149,'Taurus','वृषभ'],[471,981,'Gemini','मिथुन'],[541,937,'Auriga'],[667,953,'Perseus','ययाति'],[764,1006,'Aries','मेष',1],[977,905,'Andromeda','देवयानी'],[906,816,'Cassiopeia','शर्मिष्ठा'],[845,674,'Cepheus'],[990,1002,'Pegasus'],[916,1066,'Pisces','मीन',1],[909,1219,'Cetus'],[1166,1166,'Aquarius','कुंभ'],[719,1246,'Eridanus'],[488,1286,'Canis Major'],[407,680,'Ursa Major','सप्तर्षि'],[780,634,'Ursa Minor'],[285,917,'Cancer','कर्क'],[936,1463,'Phoenix']];
 for(const[x,y,en,hi,row]of con){const o={s:26,f:'serif',c:'#8ff3ff',halo:'#0a1547',hw:4};if(row){const w=width(en,26,'serif');s+=T(x-w/2-20,y,en,o)+T(x+w/2-12,y,hi,{s:20,f:'deva',c:'#8ff3ff',halo:'#0a1547',hw:4});}else s+=T(x,y,en,{...o,a:'middle'})+(hi?T(x,y+24,hi,{s:20,f:'deva',a:'middle',c:'#8ff3ff',halo:'#0a1547',hw:4}):'');}
 // names of the brightest stars
 const nm=[[472,1217,'Sirius'],[534,1496,'Canopus'],[642,914,'Capella'],[600,1200,'Rigel'],[375,1089,'Procyon','end'],[825,1515,'Achernar','end'],[524,1108,'Betelgeuse','end'],[613,1024,'Aldebaran'],[423,951,'Pollux','end'],[457,911,'Castor','middle'],[713,1046,'Pleiades'],[1096,1338,'Fomalhaut','end'],[1040,708,'Deneb','end'],[733,687,'Polaris']];s+=Ln(642.5,1057,642.5,1031,'#ffffff',1.2,'opacity=".7"');
 for(const[x,y,n,a='start']of nm)s+=T(x,y,n,{s:20,w:600,a,c:'#ffffff',halo:'#0a1547',hw:4});
 // planets
 const pl=n=>{const q=D.planets.find(v=>v[0]===n);return at(q[1],q[2]);};{const[x,y]=pl('Saturn');s+=C(x,y,15,'#ffd60a','opacity=".22"')+C(x,y,7,'#ffd60a')+`<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="14.5" ry="4.6" fill="none" stroke="#ffd60a" stroke-width="2.2" transform="rotate(-18 ${n2(x)} ${n2(y)})"/>`+T(x+20,y+8,'Saturn',{s:22,w:700,c:'#ffd60a',halo:'#0a1547',hw:4});}
 // rim
 s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#90f7ff" stroke-width="2.5"/><circle cx="${cx}" cy="${cy}" r="${RO}" fill="none" stroke="#5f86ff" stroke-width="1.5"/>`;
 for(let a=0;a<360;a+=5){if(a%45===0)continue;const[x1,y1]=polar(cx,cy,R+4,-a),[x2,y2]=polar(cx,cy,R+(a%15?11:19),-a);s+=Ln(x1,y1,x2,y2,'#8fb0ff',a%15?1.4:2.4);}
 ['N','NE','E','SE','S','SW','W','NW'].forEach((n,i)=>{const a=-i*45,[x,y]=polar(cx,cy,(R+RO)/2,a);let r=a;if(i>2&&i<6)r=a+180;const main=i%2===0;s+=G(`translate(${n2(x)} ${n2(y)}) rotate(${r})`,T(0,main?10.5:8,n,{s:main?31:22,w:main?700:600,a:'middle',c:main?'#ffd60a':'#ffffff',ok:1}));});
 // corners
 const w='#ffffff',sf=k.soft,R1=1368;
 s+=T(72,498,'Look straight up',{s:40,f:'serif',c:w})+T(72,533,'Hold this overhead with N to',{s:22,c:sf})+T(72,561,'the north. East is on the left.',{s:22,c:sf});
 s+=T(R1,498,'Bigger means brighter',{s:40,f:'serif',a:'end',c:w});let x=R1-8;for(const m of[-1.4,0,1,2,3,4,5,6]){const r=rr(m);s+=C(x-r,532,r,'#ffffff');x-=2*r+13;}s+=T(R1,575,'Blue stars are hotter,',{s:22,a:'end',c:sf})+T(R1,603,'orange ones cooler.',{s:22,a:'end',c:sf});
 s+=T(72,1568,'75',{s:88,f:'serif',c:'#ffd60a'})+T(72,1602,'of them are bright, at',{s:22,c:sf})+T(72,1630,'magnitude 3 or better',{s:22,c:sf});
 s+=T(R1,1530,'Yet to rise',{s:40,f:'serif',a:'end',c:w});[['Jupiter','9:01 pm'],['Mars','10:01 pm'],['The Moon','2:03 am']].forEach(([a,b],i)=>{s+=T(R1-104,1566+i*32,a,{s:22,a:'end',c:sf})+T(R1,1566+i*32,b,{s:22,w:600,a:'end',c:'#ffd60a'});});
 return s;}});

// ---------- 2. Sunspot spiral
K.poster({slug:'sunspot-spiral',section:S,theme:'amber',title:'In 326 years of counting, the Sun\nwas never spottier than in 1957',deck:'The sunspot number, averaged over each year from 1700 to 2025. One full turn is 11 years. The thicker and darker the band, the more spots on the Sun.',source:'WDC-SILSO, Royal Observatory of Belgium, Brussels: yearly mean total sunspot number, version 2.0.',
links:['https://www.sidc.be/SILSO/infosnytot'],draw:k=>{const D=DATA('sunspots'),cx=720,cy=k.top+597,R=596,r0=70,pitch=17.35,Y0=1700,sc=16.9/269.3,ang=t=>(t-Y0)/11*360,rad_=t=>r0+(t-Y0)/11*pitch;
 let s=`<defs>${rad('sun',[[0,'#fff6c8'],[.45,'#ffd84a'],[.8,'#ff9f1a'],[1,'#f4680b']])}${rad('halo',[[.92,'#ff6a00',.42],[1,'#ff7a00',0]])}</defs>`;
 s+=C(cx,cy,646,'url(#halo)')+C(cx,cy,R,'url(#sun)');
 // the band, drawn in quarter years
 const xs=D.map(d=>d[0]+.5),ys=D.map(d=>d[1]),ip=t=>{if(t<=xs[0])return ys[0];if(t>=xs.at(-1))return ys.at(-1);const i=Math.floor(t-xs[0]),u=t-xs[i],y0=ys[Math.max(0,i-1)],y1=ys[i],y2=ys[i+1],y3=ys[Math.min(ys.length-1,i+2)];let m1=(y2-y0)/2,m2=(y3-y1)/2;const d=y2-y1;if((y1-y0)*d<=0)m1=0;if((y3-y2)*d<=0)m2=0;const a=u*u*u,b=u*u;return(2*a-3*b+1)*y1+(a-2*b+u)*m1+(-2*a+3*b)*y2+(a-b)*m2;};
 const col=d3.scaleLinear().domain([0,60,140,270]).range(['#e8780c','#c43d06','#7c1804','#2b0500']).interpolate(d3.interpolateRgb);
 const st=.1,seg=[];for(let t=Y0+.5;t<2025.5-1e-6;t+=st)seg.push(t);
 for(const t of seg){const q=[];const e=.03;for(const u of[t-e,t+st/2,t+st+e]){const v=Math.max(.7,ip(u)*sc);q.push([...polar(cx,cy,rad_(u)+v/2,ang(u)),...polar(cx,cy,rad_(u)-v/2,ang(u))]);}s+=P(`M${n2(q[0][0])} ${n2(q[0][1])}Q${n2(2*q[1][0]-(q[0][0]+q[2][0])/2)} ${n2(2*q[1][1]-(q[0][1]+q[2][1])/2)} ${n2(q[2][0])} ${n2(q[2][1])}L${n2(q[2][2])} ${n2(q[2][3])}Q${n2(2*q[1][2]-(q[0][2]+q[2][2])/2)} ${n2(2*q[1][3]-(q[0][3]+q[2][3])/2)} ${n2(q[0][2])} ${n2(q[0][3])}Z`,col(ip(t+st/2)));}
 // the peaks that carry a number
 const ink=k.ink,red='#a50014',mk=(y,x2,y2,x3)=>{const[x,yy]=polar(cx,cy,rad_(y+.5),ang(y+.5));return P(`M${n2(x)} ${n2(yy)}L${x2} ${y2}H${x3}`,'none','stroke="#fffbe8" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"')+P(`M${n2(x)} ${n2(yy)}L${x2} ${y2}H${x3}`,'none','stroke="#a50014" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"')+C(x,yy,13,'#fffbe8')+C(x,yy,8,red);};
 s+=mk(1778,1128,560,1182)+mk(1957,1130,1560,1184)+mk(2024,400,n2(polar(cx,cy,rad_(2024.5),ang(2024.5))[1]),242);
 s+=T(cx,cy+14,'1700',{s:44,f:'serif',a:'middle',c:ink});
 {const[x,y]=polar(cx,cy,rad_(2025.5),ang(2025.5));s+=T(x-22,y-2,'2025',{s:30,f:'serif',a:'end',c:ink});}
 const big=(x,y,n,a,l1,l2)=>T(x,y,n,{s:104,f:'serif',a,c:red})+T(x,y+34,l1,{s:24,w:600,a,c:ink})+T(x,y+64,l2,{s:22,a,c:k.soft});
 s+=big(1368,584,'257','end','in 1778','the old record')+big(1368,1584,'269','end','in 1957','the highest year')+big(72,1584,'155','start','in 2024','the latest peak');
 s+=T(72,500,'Start at the centre',{s:40,f:'serif',c:ink})+T(72,535,'1700 is the first ring and',{s:22,c:k.soft})+T(72,563,'2025 ends the last one.',{s:22,c:k.soft})+T(72,591,'Read it clockwise.',{s:22,c:k.soft});
 return s;}});

// ---------- 3. When each element was found
K.poster({slug:'element-discovery',section:S,theme:'teal',title:'Only 13 elements were known before 1600.\nScientists have found 28 since 1940',deck:'All 118 elements in the periodic table, coloured by the age in which they were found. The year of discovery is under each symbol.',source:'mendeleev data set (Python package), checked against PubChem of the US National Institutes of Health and Wikipedia.',
links:['https://mendeleev.readthedocs.io/','https://pubchem.ncbi.nlm.nih.gov/periodic-table/','https://en.wikipedia.org/wiki/Discovery_of_chemical_elements'],draw:k=>{const D=DATA('elements'),cw=72,ch=127,x0=72,y0=k.top+2,gap=42,age=y=>y===0?0:y<1800?1:y<1850?2:y<1900?3:y<1940?4:5,
 col=['#ffd166','#ff9f5a','#ff5c83','#c98bff','#4cc9f0','#17e3a8'],lab=['before 1600','1669 to 1799','1800 to 1849','1850 to 1899','1900 to 1939','1940 to 2010'];
 const pos=([z,,,g,p])=>{if(z>=58&&z<=71)return[3+z-58,7,1];if(z>=90&&z<=103)return[3+z-90,8,1];return[g-1,p-1,0];};
 let s=`<defs><filter id="blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="13"/></filter>${col.map((c,i)=>lin('t'+i,[[0,mix(c,'#ffffff',.38)],[.45,c],[1,mix(c,'#06222d',.16)]])).join('')}</defs>`,glow='',tiles='';const cnt=Array(6).fill(0);
 for(const e of D){const[c,r,f]=pos(e),a=age(e[2]),x=x0+c*cw,y=y0+r*ch+(f?gap:0);cnt[a]++;glow+=B(x+6,y+8,cw-12,ch-16,col[a],10);tiles+=B(x+3,y+3,cw-6,ch-6,`url(#t${a})`,11)+B(x+9,y+7,cw-18,3,'#ffffff',1.5,'opacity=".55"')+T(x+cw/2,y+31,e[0],{s:20,w:500,a:'middle',c:'#06222d'})+T(x+cw/2,y+77,e[1],{s:46,f:'serif',a:'middle',c:'#06222d'})+T(x+cw/2,y+109,e[2]||'old',{s:20,w:600,a:'middle',c:'#06222d'});}
 s+=`<g filter="url(#blur)" opacity=".55">${glow}</g>${tiles}`;
 // counts in the open space at the top
 lab.forEach((t,i)=>{const x=x0+2*cw+22+(i%3)*238,y=y0+(i<3?0:1)*178+112;s+=T(x,y,cnt[i],{s:132,f:'serif',c:col[i]})+T(x+3,y+36,t,{s:24,w:600,c:'#f7ffff'});});
 // the two rows that sit below the table
 [['Fourteen that','follow La'],['Fourteen that','follow Ac']].forEach((l,i)=>{const y=y0+(7+i)*ch+gap+ch/2;s+=T(x0+3*cw-20,y-6,l[0],{s:22,a:'end',c:k.soft})+T(x0+3*cw-20,y+24,l[1],{s:22,a:'end',c:k.soft});});
 return s;}});

// ---------- 4. Every moon of every planet
K.poster({slug:'moons-of-planets',section:S,theme:'maroon',title:'Saturn has 293 moons. All the other\nplanets together have 163',deck:'One dot for each known moon, 456 in all, circling its planet. The eight planets are drawn to one scale. Dots and distances are not.',source:'NASA Jet Propulsion Laboratory, Solar System Dynamics: planetary satellite discovery table, December 2026. Planet sizes: NASA Planetary Fact Sheet.',
links:['https://ssd.jpl.nasa.gov/sats/discovery.html','https://nssdc.gsfc.nasa.gov/planetary/factsheet/'],draw:k=>{const px=240/142984,Dm={Mercury:4879,Venus:12104,Earth:12756,Mars:6792,Jupiter:142984,Saturn:120536,Uranus:51118,Neptune:49528},RR=n=>Dm[n]*px/2,DOT=6;let nid=0;
 const defs=[`<radialGradient id="shade" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".72" stop-color="#1a0205" stop-opacity=".18"/><stop offset="1" stop-color="#1a0205" stop-opacity=".72"/></radialGradient>`];
 // a planet with bands: [from, to, colour] in parts of the radius, -1 top to 1 bottom
 const planet=(cx,cy,R,base,bands=[],tilt=0,extra='')=>{const id='pl'+nid++;defs.push(`<clipPath id="${id}"><circle r="${n2(R)}"/></clipPath>`);const bow=.16*R;return `<g transform="translate(${n2(cx)} ${n2(cy)})"><g clip-path="url(#${id})"><g transform="rotate(${tilt})">${B(-R,-R,2*R,2*R,base)}${bands.map(([a,b,c])=>P(`M${n2(-R*1.1)} ${n2(a*R)}Q0 ${n2(a*R+bow*(1-Math.abs(a)*.4))} ${n2(R*1.1)} ${n2(a*R)}V${n2(b*R)}Q0 ${n2(b*R+bow*(1-Math.abs(b)*.4))} ${n2(-R*1.1)} ${n2(b*R)}Z`,c)).join('')}${extra}</g></g><circle r="${n2(R)}" fill="url(#shade)"/></g>`;};
 const ell=(a,b,u,t)=>{const x=a*Math.cos(u),y=b*Math.sin(u);return[x*Math.cos(t)-y*Math.sin(t),x*Math.sin(t)+y*Math.cos(t)];};
 // moons sit on rings with even gaps. The far half goes behind the planet, the near half in front, and none is hidden
 const system=(cx,cy,tilt,asp,rings,cols,line)=>{const t=tilt*Math.PI/180;let ln='',back='',front='',c0=0;rings.forEach(([a,n,ph],q)=>{const b=a*asp,N=1440,L=[0];for(let i=1;i<=N;i++){const p=ell(a,b,(i-1)/N*2*Math.PI,0),w=ell(a,b,i/N*2*Math.PI,0);L.push(L[i-1]+Math.hypot(p[0]-w[0],p[1]-w[1]));}ln+=`<ellipse cx="${cx}" cy="${cy}" rx="${n2(a)}" ry="${n2(b)}" transform="rotate(${tilt} ${cx} ${cy})" fill="none" stroke="${line}" stroke-width="1.2"/>`;
  for(let j=0;j<n;j++){const d=((j+ph)/n%1)*L[N];let i=d3.bisectLeft(L,d);if(i<1)i=1;const u=(i-1+(d-L[i-1])/(L[i]-L[i-1]))/N*2*Math.PI,[x,y]=ell(a,b,u,t),far=Math.sin(u)<0,c=cols[(j*2+q)%cols.length],r=DOT;const o=C(cx+x,cy+y,r,c)+C(cx+x-r*.28,cy+y-r*.3,r*.36,'#ffffff','opacity=".65"');c0++;if(far)back+=o;else front+=o;}});return{ln,back,front,n:c0};};
 let s='';const label=(x,y,n,name,z,a='middle',c='#fffaf0')=>T(x,y,n,{s:z,f:'serif',a,c})+T(x,y+(z>120?46:38),name,{s:z>120?40:34,f:'serif',a,c:k.soft});
 // Saturn
 {const cx=720,cy=k.top+296,tilt=-13,asp=.405,R=RR('Saturn'),A=[288,374,460,546,632],n=[37,48,58,70,80];const S1=system(cx,cy,tilt,asp,A.map((a,i)=>[a,n[i],i*.41]),['#ffd166','#ffb703','#ffe9bd'],'rgba(255,214,140,.22)');
  const ring=(r0,r1,c,o)=>{const half=(sg)=>{const p=[],q=[];for(let i=0;i<=60;i++){const u=(sg<0?Math.PI:0)+i/60*Math.PI;p.push(ell(r0*R,r0*R*asp,u,tilt*Math.PI/180));q.unshift(ell(r1*R,r1*R*asp,u,tilt*Math.PI/180));}return P('M'+[...p,...q].map(v=>n2(cx+v[0])+' '+n2(cy+v[1])).join('L')+'Z',c,`opacity="${o}"`);};return[half(-1),half(1)];};
  const rs=[ring(1.24,1.52,'#b98146',.75),ring(1.53,1.95,'#f3d9a4',.95),ring(2.03,2.27,'#d8b071',.85)];
  s+=S1.ln+S1.back+rs.map(r=>r[0]).join('')+planet(cx,cy,R,'#eec67a',[[-1,-.72,'#c99243'],[-.52,-.34,'#f8e2ad'],[-.2,-.04,'#d9a658'],[.12,.34,'#f6dba0'],[.52,.72,'#cf9a4c'],[.86,1.1,'#b67f38']],tilt)+rs.map(r=>r[1]).join('')+S1.front;s+=label(72,k.top+118,S1.n,'Saturn',168,'start','#ffcf5c');}
 // Jupiter, Uranus and Neptune
 const cy2=1262;
 {const cx=412,R=RR('Jupiter'),q=system(cx,cy2,4,.42,[[302,55,.2],[338,60,.7]],['#ff9a62','#ffd9b8','#ff7a3d'],'rgba(255,170,120,.26)');
  s+=q.ln+q.back+planet(cx,cy2,R,'#f0c79a',[[-1,-.8,'#b9764a'],[-.62,-.46,'#d99a68'],[-.36,-.12,'#b5633a'],[.12,.34,'#c4703f'],[.46,.56,'#dca274'],[.7,.8,'#c98a5b'],[.9,1.1,'#a9653c']],4,`<ellipse cx="${n2(R*.36)}" cy="${n2(R*.42)}" rx="${n2(R*.2)}" ry="${n2(R*.115)}" fill="#c8371b" stroke="#f3cfa8" stroke-width="3"/>`)+q.front;s+=label(cx,1496,q.n,'Jupiter',104);}
 {const cx=912,R=RR('Uranus'),q=system(cx,cy2,98,.4,[[134,29,.3]],['#8ff0ea','#d9fffb','#5fd6d2'],'rgba(143,240,234,.3)');s+=q.ln+q.back+planet(cx,cy2,R,'#8fe0dd',[[-.5,-.2,'#a9eeea'],[.3,.6,'#74cfcd']],98)+q.front+label(cx,1496,q.n,'Uranus',104);}
 {const cx=1212,R=RR('Neptune'),q=system(cx,cy2,28,.4,[[134,16,.5]],['#90c2ff','#dbeaff','#5b9bff'],'rgba(144,194,255,.3)');s+=q.ln+q.back+planet(cx,cy2,R,'#4a80f5',[[-.6,-.3,'#6f9dff'],[.2,.45,'#3463d8']],28,`<ellipse cx="${n2(R*.2)}" cy="${n2(R*-.05)}" rx="${n2(R*.22)}" ry="${n2(R*.12)}" fill="#1f3fa6"/>`)+q.front+label(cx,1496,q.n,'Neptune',104);}
 // the four small planets
 s+=Ln(72,1566,1368,1566,k.t.line,1.5);
 [['Mars',2,'#e4572e'],['Earth',1,'#3b8eea'],['Venus',0,'#e8b95a'],['Mercury',0,'#a89a8e']].forEach(([n,m,c],i)=>{const x=108+i*331,y=1613,R=RR(n);s+=planet(x,y,R,c);for(let j=0;j<m;j++){const[dx,dy]=[[24,-13],[-23,14]][j];s+=C(x+dx,y+dy,DOT,'#fff3dc');}s+=T(x+48,y+18,m,{s:58,f:'serif',c:'#fffaf0'})+T(x+48+width(String(m),58,'serif')+14,y+14,n,{s:32,f:'serif',c:k.soft});});
 return `<defs>${defs.join('')}</defs>`+s;}});
