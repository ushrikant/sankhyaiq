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
 for(const[x,y,en,hi,row]of con){const o={s:28,f:'serif',c:'#c8fbff',halo:'#0a1547',hw:4};if(row){const w=width(en,28,'serif');s+=T(x-w/2-20,y,en,o)+T(x+w/2-12,y,hi,{s:21,f:'deva',w:600,c:'#c8fbff',halo:'#0a1547',hw:4});}else s+=T(x,y,en,{...o,a:'middle'})+(hi?T(x,y+24,hi,{s:21,f:'deva',w:600,a:'middle',c:'#c8fbff',halo:'#0a1547',hw:4}):'');}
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

// ---------- 5. Every soft landing on the Moon. The seas and craters are drawn here from their known positions
K.poster({slug:'moon-landers',section:S,theme:'charcoal',title:'Five countries have landed softly on\nthe Moon. India was the fourth',deck:'The 28 craft on NASA’s list of soft landings from 1966 to 2025, at their true places. No craft landed in 2026. Luna 23 was damaged and Athena fell on its side.',source:'NASA Space Science Data Coordinated Archive: lunar landing sites and coordinates. Moon drawn by SankhyaIQ.',
links:['https://nssdc.gsfc.nasa.gov/planetary/lunar/lunar_artifact_impacts.html','https://en.wikipedia.org/wiki/2026_in_spaceflight'],draw:k=>{const R=574,cx=720,cy=k.top+R+10,q=Math.PI/180,rd=rng(7);let s='';
 const V=(la,lo)=>[Math.cos(la*q)*Math.cos(lo*q),Math.cos(la*q)*Math.sin(lo*q),Math.sin(la*q)],xy=(la,lo)=>{const v=V(la,lo);return[cx+R*v[1],cy-R*v[2],v[0]];};
 // smooth noise on the sphere
 const h=(i,j,l)=>{let n=Math.imul(i,374761393)+Math.imul(j,668265263)+Math.imul(l,2147483647)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296;},sm=t=>t*t*(3-2*t),ns=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),l=Math.floor(z),a=sm(x-i),b=sm(y-j),c=sm(z-l),m=(p,r,t)=>p+(r-p)*t;return m(m(m(h(i,j,l),h(i+1,j,l),a),m(h(i,j+1,l),h(i+1,j+1,l),a),b),m(m(h(i,j,l+1),h(i+1,j,l+1),a),m(h(i,j+1,l+1),h(i+1,j+1,l+1),a),b),c)*2-1;};
 // the seas as groups of round patches: latitude, longitude, radius in degrees
 const sea=[[34,-15,15],[38,-24,10],[29,-22,9],[42,-12,8],[27.3,18.4,10],[24,14,6],[31,22,6],[8.5,31,9],[3,24,6],[15,25,6],[12,38,7],[3,37,6],[17,33,5],[17,58,7],[17,62,6],[-2,51,7],[-9,53,6],[3,48,4],[-15,51,3.5],[2,56,4],[-15.2,34.6,5.6],[13.3,3.6,3.8],[2,-1,3.6],[12,-8.5,4],[6,-17,4],[7,-31,7],[2,-22,5],[-3,-22,5],[-10.5,-22.5,5.5],[-20.6,-17,7.5],[-28,-15,4.5],[-15,-12,4.5],[-25,-24,4.5],[-24.5,-38.6,6.4],[10,-50,12],[20,-55,11],[30,-55,9],[38,-56,8],[45,-54,7],[51,-48,6],[0,-50,9],[0,-39,7],[-8,-45,7],[-14,-47,4.5],[4,-61,8],[24,-64,8],[15,-40,8],[25,-43,8],[33,-42,6],[-6,-36,5],[55,-2,3.6],[56,-11,3.8],[57,-21,3.8],[57,-31,4],[56,-41,4.5],[54,8,3.4],[54,17,3.2],[53.5,26,3.4],[51,35,3.2],[44,-31.5,4],[57,80,4],[13,85,4.5],[-2,86,5],[-42,84,4],[-50,88,4],[-47,76,2.6],[7,69,2.6],[1,65,2],[22,67,1.6],[37,31,4.4],[45,27,2],[-5.4,-68.4,2.6],[51.6,-9.4,1.6],[53.6,56.5,1.9],[-32,-28,2.6],[-44,-55,1.6],[-20,-87,3]].map(([a,b,r])=>[...V(a,b),r]);
 const land=[[9.6,-20.1,3],[8.1,-38,1.7],[24.5,-49,2.6],[29.7,-4,1.6],[19,-3,3],[23,3.2,2.2],[17,9,2.4],[14,46,3],[45,-3,1.6],[-7,-15,2.6]].map(([a,b,r])=>[...V(a,b),r]);
 const field=(v)=>{let e=0;for(const[a,b,c,r]of sea){const d=Math.acos(Math.min(1,a*v[0]+b*v[1]+c*v[2]))/q;if(d<r+14)e+=Math.exp((r-d)/1.5);}let f=e>0?1.5*Math.log(e):-14;f+=1.9*ns(v[0]*9,v[1]*9,v[2]*9)+1.1*ns(v[0]*21,v[1]*21,v[2]*21)+.6*ns(v[0]*46,v[1]*46,v[2]*46);for(const[a,b,c,r]of land){const d=Math.acos(Math.min(1,a*v[0]+b*v[1]+c*v[2]))/q;f=Math.min(f,(d-r)*1.2+.8*ns(v[0]*30,v[1]*30,v[2]*30));}return f;};
 const N=460,g=new Float64Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const y=(i+.5)/N*2.04-1.02,z=1.02-(j+.5)/N*2.04,r2=y*y+z*z,c=r2>1?1/Math.sqrt(r2):1,Y=y*c,Z=z*c;g[j*N+i]=field([Math.sqrt(Math.max(0,1-Y*Y-Z*Z)),Y,Z]);}
 const gp=d3.geoPath(d3.geoTransform({point(x,y){this.stream.point(cx-1.02*R+x/N*2.04*R,cy-1.02*R+y/N*2.04*R);}})).digits(1),ct=t=>gp(d3.contours().size([N,N]).smooth(true).thresholds([t])(g)[0]);
 s+=`<defs>${rad('moonlight',[[0,'#fffdf4'],[.7,'#efeadd'],[1,'#cfcabd']])}${rad('limb',[[0,'#15161c',0],[.78,'#15161c',0],[.93,'#15161c',.08],[1,'#15161c',.34]])}${rad('air',[[.86,'#cfd6ea',.34],[1,'#cfd6ea',0]])}<clipPath id="mn"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath></defs>`;
 s+=C(cx,cy,R*1.08,'url(#air)')+C(cx,cy,R,'url(#moonlight)');let m='';
 // rays of young craters
 const spot=(la,lo,d,b)=>{const a=la*q,o=lo*q,B2=b*q,D=d*q,l2=Math.asin(Math.sin(a)*Math.cos(D)+Math.cos(a)*Math.sin(D)*Math.cos(B2));return[l2/q,(o+Math.atan2(Math.sin(B2)*Math.sin(D)*Math.cos(a),Math.cos(D)-Math.sin(a)*Math.sin(l2)))/q];};
 const rays=(la,lo,n,r0,L0,L1,w,op)=>{let o='';for(let i=0;i<n;i++){const b=(i+.7*(rd()-.5))*360/n,L=L0+(L1-L0)*rd()**1.6,A=[],Z=[];for(let t=0;t<=8;t++){const d=r0+(L-r0)*t/8,hw=w*(1-t/8)*(.8+.4*rd())/Math.max(.2,Math.sin(d*q))/57.3*1.3,f=(e)=>{const p=spot(la,lo,d,b+e),v=xy(...p);return v;};const u=f(hw*57.3),v=f(-hw*57.3);if(u[2]>0&&v[2]>0){A.push(u);Z.unshift(v);}}if(A.length>2)o+=P('M'+[...A,...Z].map(v=>n2(v[0])+' '+n2(v[1])).join('L')+'Z','#ffffff',`opacity="${op}"`);}return o;};
 const crater=(la,lo,km,o=1,w=1.6)=>{const[x,y,c]=xy(la,lo);if(c<.06)return'';const r=km/2/1737.4*R,a=Math.atan2(y-cy,x-cx)/q;return`<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(a)}) scale(${n2(c)} 1)" opacity="${o}"><circle r="${n2(r)}" fill="#5b5f70" opacity=".16"/><circle r="${n2(r)}" fill="none" stroke="#6b6f80" stroke-width="${w}"/></g>`+`<g transform="translate(${n2(x+w*.9)} ${n2(y+w*.9)}) rotate(${n2(a)}) scale(${n2(c)} 1)" opacity="${o}"><circle r="${n2(r)}" fill="none" stroke="#ffffff" stroke-width="${w}" opacity=".8"/></g>`;};
 let sm0='';for(let i=0;i<900;i++){const la=Math.asin(rd()*2-1)/q,lo=(rd()*2-1)*84,v=V(la,lo),f=field(v);if(f>-1.2||(la>-12&&rd()<.45))continue;sm0+=crater(la,lo,14+70*rd()**5,.5,1);}m+=sm0;
 m+=P(ct(0),'#b4b7c3')+P(ct(1.6),'#a5a9b7')+P(ct(5),'#989dad');
 m+=rays(-43.3,-11.4,17,1.6,14,64,1.05,.34)+rays(9.6,-20.1,15,1.4,5,15,.7,.42)+rays(8.1,-38,11,.8,4,10,.55,.42)+rays(23.7,-47.5,9,.8,3,8,.5,.42)+rays(16.1,46.9,7,.6,4,11,.45,.4)+rays(-32.5,54,9,1,4,13,.5,.35)+rays(-8.9,61,9,1.4,4,9,.5,.3);
 for(const c of[[-43.3,-11.4,85],[9.6,-20.1,93],[8.1,-38,31],[23.7,-47.5,40],[51.6,-9.4,101],[-58.6,-14.7,231],[-8.9,61,132],[-25.4,60.8,177],[-5.4,-68.4,173],[-9.2,-1.8,153],[-13.4,-2.9,119],[-18.3,-1.9,96],[-11.5,26.3,100],[-13.3,24.1,98],[-18,23.6,100],[29.7,-4,83],[50.2,17.3,87],[44.3,16.2,67],[16.1,46.9,28],[-44.3,-55.1,227],[-17.6,-40,110],[-32.5,54.1,75],[-36,60.5,125],[-50,-6.2,163],[-49.6,-21.9,145],[-41.1,6,126],[-5.1,5.2,150],[-11.3,4.1,129],[53.6,56.5,125],[46.7,44.4,87],[46.7,39.1,69],[31.9,30,95],[27.6,55.5,126],[-29.8,-13.6,60],[14.5,-11.3,58],[-70,-5,110],[-63,24,120],[-55,38,130],[-21,-68,80]])m+=crater(...c,.95,2);
 s+=`<g clip-path="url(#mn)">${m}${C(cx,cy,R,'url(#limb)')}</g>`;
 // the landers: name, country, year, lat, lon, label dx, dy, anchor
 const col={US:'#1d4ed8',SU:'#c1121f',CN:'#0f7b6c',IN:'#ff7a00',JP:'#8b2fc9'},ink='#15161c';
 const L=[['Luna 9','SU',1966,7.13,-64.37,14,-9],['Surveyor 1','US',1966,-2.4745,-43.3398,0,32,'middle'],['Luna 13','SU',1966,18.87,-62.05,14,8],['Surveyor 3','US',1967,-3.0162,-23.418,-10,-21,'middle'],['Surveyor 5','US',1967,1.4551,23.1943,-15,-8,'end'],['Surveyor 6','US',1967,.4742,-1.4275,-36,-17,'middle'],['Surveyor 7','US',1968,-40.9812,-11.5127,15,8],['Apollo 11','US',1969,.67416,23.47314,-15,17,'end'],['Apollo 12','US',1969,-3.0128,-23.4219,0,34,'middle'],['Luna 16','SU',1970,-.5137,56.3638,-14,22,'end'],['Luna 17','SU',1970,38.23764,-35.00163,14,24],['Apollo 14','US',1971,-3.64589,-17.47194,15,-4],['Apollo 15','US',1971,26.13239,3.6333,0,-17,'middle'],['Luna 20','SU',1972,3.7863,56.6242,-14,-6,'end'],['Apollo 16','US',1972,-8.9734,15.5011,-14,10,'end'],['Apollo 17','US',1972,20.1911,30.7723,12,25],['Luna 21','SU',1973,25.9994,30.4076,14,-7],['Luna 23','SU',1974,12.6667,62.1511,-14,-9,'end'],['Luna 24','SU',1976,12.7142,62.2129,-14,17,'end'],['Chang’e 3','CN',2013,44.1214,-19.5117,14,3],['Chang’e 5','CN',2020,43.0576,-51.9161,14,-8],['SLIM','JP',2024,-13.316,25.251,14,13],['Blue Ghost','US',2025,18.562,61.81,16,-24,'end'],['Odysseus','US',2024,-80.13,1.44,-50,-66,'end'],['Athena','US',2025,-84.7906,29.1957,-62,-40,'end']];
 const pin=(x,y,c,r=8.5)=>C(x,y,r+3.4,'#ffffff')+C(x,y,r,c);let lb='';
 for(const[n,c,yr,la,lo,dx,dy,a='start']of L){const[x,y]=xy(la,lo);if(n==='Odysseus'||n==='Athena')s+=Ln(x,y,x+dx+4,y+dy-6,ink,1.6);s+=pin(x,y,col[c]);const X=x+dx,Y=y+dy;const w1=width(n,21,'plex',600),w2=width(' '+yr,21,'plex',400);const st=a==='end'?X-w1-w2-3:a==='middle'?X-(w1+w2+3)/2:X;lb+=T(st,Y,n,{s:21,w:600,c:ink,halo:'#f4f0e5',hw:5})+T(st+w1+3,Y,' '+yr,{s:21,c:ink,halo:'#f4f0e5',hw:5});}
 s+=lb;
 // India
 {const[x,y]=xy(-69.3741,32.32);s+=P(`M${n2(x)} ${n2(y)}L1062 1552H1098`,'none','stroke="#ffca3a" stroke-width="3" stroke-linejoin="round"')+C(x,y,27,'#ff7a00','opacity=".28"')+pin(x,y,col.IN,14);s+=T(1368,1540,'Chandrayaan-3',{s:46,f:'serif',a:'end',c:'#ffca3a'})+T(1368,1576,'India, 23 August 2023',{s:24,w:600,a:'end',c:'#ffffff'})+T(1368,1608,'69° south, 32° east',{s:22,a:'end',c:k.soft});}
 // the far side
 {const r=92,x=166,y=1546;s+=C(x,y,r*1.08,'url(#air)')+C(x,y,r,'url(#moonlight)');let o='';const z=rng(21);for(let i=0;i<70;i++){const a=z()*6.283,d=Math.sqrt(z())*r*.95,c=Math.sqrt(1-(d/r)**2);o+=`<g transform="translate(${n2(x+d*Math.cos(a))} ${n2(y+d*Math.sin(a))}) rotate(${n2(a/q)}) scale(${n2(c)} 1)"><circle r="${n2(2.5+9*z()**3)}" fill="#5b5f70" fill-opacity=".14" stroke="#6b6f80" stroke-width="1" opacity=".7"/></g>`;}const f=(la,lo)=>{const l=(lo-180)*q;return[x+r*Math.cos(la*q)*Math.sin(l),y-r*Math.sin(la*q)];};for(const[a,b,c,e]of[[27,148,9,6],[-20,129,4.5,6],[-34,163,8,5]]){const[u,v]=f(a,b);o+=`<ellipse cx="${n2(u)}" cy="${n2(v)}" rx="${c}" ry="${e}" fill="#989dad"/>`;}s+=o+C(x,y,r,'url(#limb)');const p=f(-45.4561,177.5885),w=f(-41.6385,206.0148);s+=T(72,1428,'Far side',{s:34,f:'serif',c:'#ffffff'});
  s+=P(`M${n2(w[0])} ${n2(w[1])}L272 1600H284`,'none','stroke="#b0b3bd" stroke-width="1.6"')+P(`M${n2(p[0])} ${n2(p[1])}L262 1634H284`,'none','stroke="#b0b3bd" stroke-width="1.6"')+pin(...p,col.CN,7)+pin(...w,col.CN,7);[['Chang’e 6',2024,1607],['Chang’e 4',2019,1641]].forEach(([n,yr,Y])=>{const w1=width(n,21,'plex',600);s+=T(292,Y,n,{s:21,w:600,c:'#ffffff'})+T(292+w1+3,Y,' '+yr,{s:21,c:k.soft});});}
 // the five countries, in the order of their first landing
 [['Soviet Union',8,'SU'],['United States',14,'US'],['China',4,'CN'],['India',1,'IN'],['Japan',1,'JP']].forEach(([n,v,c],i)=>{const y=490+i*37;s+=C(83,y-8,11,'#ffffff')+C(83,y-8,8.5,col[c])+T(106,y,v,{s:28,w:700,c:c==='IN'?'#ffca3a':'#ffffff'})+T(148,y,n,{s:24,w:c==='IN'?700:500,c:c==='IN'?'#ffca3a':'#ffffff'});});
 s+=T(1368,556,'28',{s:128,f:'serif',a:'end',c:'#ffca3a'})+T(1368,594,'soft landings',{s:24,w:600,a:'end',c:'#ffffff'});
 return s;}});

// ---------- 6. Telescope mirrors at one scale
K.poster({slug:'telescope-mirrors',section:S,theme:'sky',title:'The new mirror in Chile is 1,000 times\nas wide as Galileo’s lens',deck:'Main mirrors of ten telescopes and the lens Galileo used, all at one scale. The large golden disc is the Extremely Large Telescope, 39 metres wide, now being built.',source:'European Southern Observatory; Museo Galileo, Florence; Wikipedia lists of the largest optical telescopes, December 2026.',
links:['https://elt.eso.org/mirror/M1/','https://catalogue.museogalileo.it/object/GalileosObjectiveLens.html','https://en.wikipedia.org/wiki/List_of_largest_optical_reflecting_telescopes','https://en.wikipedia.org/wiki/List_of_largest_optical_telescopes_historically'],draw:k=>{const m=1168/39.3,cx=720,cy=k.top+598,ink=k.ink,rd=rng(4);let s='';
 // a hexagon with a flat to flat width f, corners left and right
 const hex=(x,y,f,fill,x2='')=>{const a=f/Math.sqrt(3);return P('M'+[0,60,120,180,240,300].map(t=>n2(x+a*Math.cos(t*Math.PI/180))+' '+n2(y+a*Math.sin(t*Math.PI/180))).join('L')+'Z',fill,x2);};
 // centres of a honeycomb around 0,0 with pitch p
 const comb=(p,n)=>{const o=[];for(let q=-n;q<=n;q++)for(let r=-n;r<=n;r++)o.push([p*Math.sqrt(3)/2*q,p*(r+q/2),Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))]);return o;};
 s+=`<defs>${lin('gold',[[0,'#fff1b8'],[.35,'#ffd35c'],[.7,'#f3a712'],[1,'#d98200']],40)}${lin('blue',[[0,'#f3fbff'],[.45,'#a9d6f7'],[1,'#4c93cf']],50)}${lin('ind',[[0,'#ffe0b8'],[.45,'#ff9f43'],[1,'#e85d04']],50)}<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="7" stdDeviation="8" flood-color="#5a3500" flood-opacity=".38"/></filter></defs>`;
 // the ELT: 798 hexagons of 1.45 m, corner to corner
 const pit=1.45*Math.sqrt(3)/2*m,all=comb(pit,20).filter(h=>h[2]>4).sort((a,b)=>Math.hypot(a[0],a[1])-Math.hypot(b[0],b[1]));const seg=all.slice(0,798),sh=d3.scaleLinear().domain([-1,-.2,.5,1]).range(['#ffeeb0','#ffd566','#f7b52c','#e69312']).clamp(true),Rm=Math.hypot(...seg.at(-1).slice(0,2))+pit*.55;
 let g='';for(const[x,y]of seg)g+=hex(cx+x,cy+y,pit-1.7,mix(sh((x*.6+y*.8)/580),rd()<.5?'#fff7d6':'#d98200',.12*rd()));s+=`<g filter="url(#soft)">${g}</g>`;
 // the others lie on top of it
 const cap=(x,y,n,d,o={})=>T(x,y,n,{s:27,w:700,a:'middle',c:o.c||ink,halo:o.h||'#ffe29a',hw:5})+T(x,y+29,d,{s:23,w:500,a:'middle',c:ink,halo:o.h||'#ffe29a',hw:5});
 const disc=(x,y,d,fill='url(#blue)',st='#ffffff')=>`<g filter="url(#soft)">${C(x,y,d/2*m,fill,`stroke="${st}" stroke-width="2.5"`)}</g>`;
 const many=(x,y,f,n,skip=1)=>`<g filter="url(#soft)">${comb(f*m,n).filter(h=>h[2]>=skip&&h[2]<=n).map(([a,b])=>hex(x+a,y+b,f*m-1.6,mix('#e8f6ff','#4c93cf',Math.max(0,Math.min(1,.42+(a*.6+b*.8)/(n*f*m*1.9)))))).join('')}</g>`;
 s+=many(cx,cy,1.8*Math.sqrt(3)/2,3)+T(cx,cy-2,'Keck',{s:50,f:'serif',a:'middle',c:ink,halo:'#d4ecfc',hw:8})+T(cx,cy+30,'10 m, 1993',{s:23,w:600,a:'middle',c:ink,halo:'#d4ecfc',hw:7});
 s+=many(470,775,1.32,2)+cap(470,908,'James Webb','6.5 m, 2022');
 s+=disc(970,775,8.4)+cap(970,934,'Vera Rubin','8.4 m, 2025');
 s+=disc(1086,1142,5.08)+cap(1086,1252,'Hale','5.1 m, 1948');
 s+=disc(910,1392,2.4)+cap(910,1460,'Hubble','2.4 m, 1990');
 s+=disc(538,1392,2.54)+cap(538,1460,'Hooker','2.5 m, 1917');
 s+=disc(650,596,1.26)+cap(650,646,'Herschel','1.3 m, 1789')+disc(805,596,1.83)+cap(805,654,'Leviathan','1.8 m, 1845');
 // India
 s+=C(356,1142,3.6/2*m+13,'#ffffff','opacity=".85"')+disc(356,1142,3.6,'url(#ind)','#ffffff')+T(356,1238,'Devasthal, India',{s:30,w:700,a:'middle',c:'#8a1500',halo:'#ffe29a',hw:6})+T(356,1268,'3.6 m, 2016',{s:23,w:600,a:'middle',c:ink,halo:'#ffe29a',hw:5});
 // a person of 1.7 m and the lens
 {const h=1.7*m,x=642,y=1556;s+=G(`translate(${x} ${y}) scale(${n2(h/100)})`,`<g fill="${ink}"><circle cx="0" cy="-90" r="10"/><path d="M-15 -76h30q6 0 6 7v30h-8v-24h-3v63h-9v-36h-2v36h-9v-63h-3v24h-8v-30q0-7 6-7z"/></g>`)+T(x,y+27,'Person, 1.7 m',{s:21,w:500,a:'middle',c:ink,halo:'#ffd98a',hw:5});
  const lx=808,ly=1530;s+=`<circle cx="${lx}" cy="${ly}" r="15" fill="#fff8df" stroke="${ink}" stroke-width="2"/>`+C(lx,ly,.038/2*m,'#c1121f')+T(lx+4,y+27,'Lens, 3.8 cm',{s:21,w:500,a:'middle',c:ink,halo:'#ffd98a',hw:5});}
 // corners
 s+=T(72,556,'39 m',{s:112,f:'serif',c:'#b45309'})+T(72,592,'Extremely Large',{s:24,w:600,c:ink})+T(72,622,'Telescope, Chile',{s:24,w:600,c:ink});
 s+=T(1368,556,'798',{s:112,f:'serif',a:'end',c:'#b45309'})+T(1368,592,'pieces, each',{s:24,w:600,a:'end',c:ink})+T(1368,622,'1.45 m wide',{s:24,w:600,a:'end',c:ink});
 s+=T(72,1584,'The red speck',{s:36,f:'serif',c:ink})+T(72,1616,'is Galileo’s lens,',{s:22,c:k.soft})+T(72,1644,'late 1609 or early 1610',{s:22,c:k.soft});
 s+=T(1368,1584,'Nearly four Kecks',{s:36,f:'serif',a:'end',c:ink})+T(1368,1616,'side by side would span',{s:22,a:'end',c:k.soft})+T(1368,1644,'the new mirror',{s:22,a:'end',c:k.soft});
 return s;}});

// ---------- 7. Meteor showers of 2027
K.poster({slug:'meteor-showers-2027',section:S,theme:'plum',title:'The Geminids lead 2027 with 150 meteors\nan hour, under a nearly full Moon',deck:'The nine richest night showers of 2027. The length of each streak is the number of meteors an hour under a perfect dark sky. It lands on the date of the peak.',source:'International Meteor Organization, 2027 Meteor Shower Calendar. Dates in universal time. Moon calculated by SankhyaIQ with PyEphem for 9 pm Indian time.',
links:['https://www.imo.net/meteor-shower-calendar-2027/','https://rhodesmill.org/pyephem/'],draw:k=>{const moon=JSON.parse(fs.readFileSync(__dirname+'/../data/moon2027.json')).days,M='January February March April May June July August September October November December'.split(' ');
 const Ex=720,Ey=3722,ER=2210,PX=7,Rx=720,Ry=250,day=(m,d)=>(Date.UTC(2027,m-1,d)-Date.UTC(2027,0,1))/864e5,at=t=>{const a=(-16.8+33.6*t/365)*Math.PI/180;return[Ex+ER*Math.sin(a),Ey-ER*Math.cos(a)];};
 let s=`<defs>${lin('dusk',[[0,'#4b1259',0],[.55,'#7a2272',.4],[.8,'#e0598c',.72],[.93,'#ffa878',.95]])}${rad('gl',[[0,'#fff',.95],[.3,'#ffe9b8',.5],[1,'#ff9f7a',0]])}<clipPath id="sky"><path d="M0 440H1440V1660H0Z"/></clipPath></defs>`;
 // sky, stars and ground
 const rd=rng(12);s+=`<g clip-path="url(#sky)">${B(0,900,1440,760,'url(#dusk)')}`;for(let i=0;i<330;i++){const x=rd()*1440,y=446+rd()**1.25*900,o=rd(),z=rd();if(x<540&&y<800||x>980&&x<1330&&y>630&&y<890||x>540&&x<770&&y>730&&y<880)continue;s+=C(x,y,.7+1.5*z**4,'#fff8ff',`opacity="${n2(.25+.6*o)}"`);}s+='</g>';
 // showers: name lines, month, day, rate, printed rate, colour, label x, y, anchor, size
 const W=[[['Quadrantids'],1,4,80,'80+','#70d6ff',352,1086,'start',2],[['Lyrids'],4,23,18,'18','#e9ff70',452,1330,'end',0],[['Eta Aquariids'],5,6,50,'50','#ffd670',602,1112,'start',1],[['Southern Delta','Aquariids'],7,31,25,'25','#d3c5ff',796,1232,'end',0],[['Perseids'],8,13,110,'110+','#ff9ac0',748,770,'end',2],[['Orionids'],10,22,20,'20','#e9ff70',1046,1400,'end',0],[['Leonids'],11,18,15,'15+','#c4f0ff',1160,1306,'end',0],[['Geminids'],12,14,150,'150','#ffd670',1000,690,'start',3],[['Ursids'],12,23,10,'10','#fff8ff',1368,1306,'end',0]];
 const glyph=(x,y,r,m,d)=>{const q=moon.find(v=>v[0]===m&&v[1]===d),f=q[2],wax=q[3];let o=C(x,y,r+2.5,'#2b0a3e')+C(x,y,r,'#6d3f7f');if(f>.004){const e=Math.abs(1-2*f)*r,side=wax?1:0,sw=f<.5?(wax?0:1):(wax?1:0);o+=f>.996?C(x,y,r,'#fff3c4'):P(`M${n2(x)} ${n2(y-r)}A${r} ${r} 0 0 ${side} ${n2(x)} ${n2(y+r)}A${n2(e)} ${r} 0 0 ${sw} ${n2(x)} ${n2(y-r)}Z`,'#fff3c4');}return o;};
 let lab='';W.forEach(([nm,m,d,v,pv,c,lx,ly,a,z],i)=>{const[x,y]=at(day(m,d)+.5),D=Math.hypot(Rx-x,Ry-y),ux=(Rx-x)/D,uy=(Ry-y)/D,L=v*PX,tx=x+ux*L,ty=y+uy*L,w=v>=50?8:5.5;
  s+=`<defs><linearGradient id="me${i}" gradientUnits="userSpaceOnUse" x1="${n2(x)}" y1="${n2(y)}" x2="${n2(tx)}" y2="${n2(ty)}"><stop offset="0" stop-color="#ffffff"/><stop offset=".12" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".18"/></linearGradient></defs>`+P(`M${n2(x-uy*w)} ${n2(y+ux*w)}L${n2(tx)} ${n2(ty)}L${n2(x+uy*w)} ${n2(y-ux*w)}Z`,`url(#me${i})`)+C(tx,ty,2.6,c)+C(x,y,w*5,'url(#gl)')+C(x,y,w*1.25,'#ffffff');
  const S1=[30,34,44,52][z],S2=[24,26,30,34][z],o={a,halo:'#4b1259',hw:6};let yy=ly;nm.forEach((t,j)=>{lab+=T(lx,yy,t,{...o,s:S1,f:'serif',c:'#fff8ff'});yy+=S1*.95;});yy+=z>1?0:-1;if(z===3){lab+=T(lx,ly+128,'150',{s:140,f:'serif',c,halo:'#4b1259',hw:6})+T(lx+width('150',140,'serif')+14,ly+128,'an hour',{s:34,w:700,c});yy=ly+178;}else{lab+=T(lx,yy,pv+' an hour',{...o,s:S2,w:700,c});yy+=S2+6;}
  const ds=`${d} ${M[m-1]}`,dz=z===3?28:22,dw=width(ds,dz,'plex',500),r=z===3?15:11;if(a==='end'){lab+=T(lx-2*r-10,yy,ds,{...o,s:dz,w:500,c:'#fff8ff'})+glyph(lx-r-2,yy-dz*.34,r,m,d);}else lab+=glyph(lx+r+2,yy-dz*.34,r,m,d)+T(lx+2*r+13,yy,ds,{...o,s:dz,w:500,c:'#fff8ff'});});
 // the ground, with the months of the year along it
 let gr='';const hill=(h0,c,sd,op)=>{const z=rng(sd),ph=[z()*6,z()*6,z()*6];let d='M0 1662';for(let x=0;x<=1440;x+=12){const y=Ey-Math.sqrt(ER*ER-(x-Ex)**2);d+=`L${x} ${n2(y-h0-9*Math.sin(x/97+ph[0])-6*Math.sin(x/41+ph[1])-3*Math.sin(x/17+ph[2]))}`;}return P(d+'L1440 1662Z',c,`opacity="${op}"`);};
 s+=`<g clip-path="url(#sky)">${hill(26,'#6a1f6d',3,.55)}${P(`M0 1662L0 ${n2(Ey-Math.sqrt(ER*ER-720*720))}A${ER} ${ER} 0 0 1 1440 ${n2(Ey-Math.sqrt(ER*ER-720*720))}L1440 1662Z`,'#240634')}`;
 const tree=(x,h)=>{const y=Ey-Math.sqrt(ER*ER-(x-Ex)**2)+4;return P(`M${x-2.4} ${n2(y)}L${x-1.5} ${n2(y-h*.6)}H${x+1.5}L${x+2.4} ${n2(y)}Z`,'#240634')+C(x,y-h*.72,h*.27,'#240634')+C(x-h*.2,y-h*.58,h*.2,'#240634')+C(x+h*.22,y-h*.6,h*.21,'#240634');};
 for(const[x,h]of[[182,44],[222,62],[262,38],[612,40],[648,58],[960,52],[1000,36],[1262,30]])s+=tree(x,h);
 // two people looking up
 {const x=718,y=Ey-Math.sqrt(ER*ER-(x-Ex)**2)+1,f='#240634';s+=G(`translate(${x} ${n2(y)})`,`<g fill="${f}" stroke="${f}" stroke-linecap="round" stroke-linejoin="round"><circle cx="-13" cy="-47" r="7" stroke="none"/><path d="M-15 -38L-17 -18L-19 0M-17 -18L-11 0M-15 -34L-3 -42" stroke-width="7" fill="none"/><circle cx="17" cy="-32" r="6" stroke="none"/><path d="M16 -24L16 -11L14 0M16 -11L20 0M16 -21L26 -28" stroke-width="5.5" fill="none"/></g>`);}
 s+='</g>';
 for(let m=1;m<=12;m++){const a=at(day(m,1)),b=at(day(m,15)),t=Math.atan2(b[0]-Ex,Ey-b[1])*180/Math.PI;s+=Ln(a[0],a[1]+7,a[0]-(a[0]-Ex)/ER*24,a[1]+7+24*(Ey-a[1])/ER,'#dfbaef',1.6,'opacity=".6"')+T(b[0]-(b[0]-Ex)/ER*38,b[1]+38,M[m-1].slice(0,3),{s:24,w:600,a:'middle',c:'#ffd670',r:t});}
 s+=lab;
 s+=T(72,512,'Look for a dark Moon',{s:46,f:'serif',c:'#fff8ff'});['The small Moon by each date is the one','in the sky that night. The darker it is,','the more meteors you can see.'].forEach((t,i)=>s+=T(72,552+i*31,t,{s:23,c:k.soft}));
 s+=T(72,700,'6 May',{s:64,f:'serif',c:'#ffd670'})+T(72,734,'falls on a new Moon. It is the',{s:23,c:k.soft})+T(72,765,'darkest night of the nine.',{s:23,c:k.soft});
 return s;}});

// ---------- 8. Satellites that India launched for others
K.poster({slug:'isro-guests',section:S,theme:'lilac',title:'India has launched 434 satellites for\nothers. The US sent 233 of them',deck:'Satellites of 34 countries and the European Space Agency carried on Indian rockets, May 1999 to December 2025. One small satellite is drawn for each.',source:'Indian Space Research Organisation: foreign satellites launched, list of 434, December 2026.',
links:['https://www.isro.gov.in/ForeignSatellites.html'],draw:k=>{const ink=k.ink,cx=720,W=300,tip=k.top+4,sh=792,bot=1292;
 // from the nose down
 const G1=[['One each',14,'#7b2cbf'],['Two each',4,'#e0479e'],['Three each',15,'#0b7a75'],['Four each',20,'#e4572e'],['Five each',15,'#5a189a'],['South Korea',6,'#0096c7'],['Germany',11,'#c9184a'],['Canada',12,'#2d6a4f'],['Singapore',20,'#ff8600'],['United Kingdom',84,'#f72585'],['United States',233,'#4361ee']];
 const hw=y=>y>=sh?W:W*Math.sqrt(Math.max(0,1-((sh-y)/(sh-tip))**2.1)),cw=31.6,rh=28.2;let s='';
 // rows from the floor up, then filled from the nose down
 const rows=[];for(let y=bot-24;y>tip+44;y-=rh){const n=Math.floor((2*(Math.min(hw(y),hw(y-11))-20))/cw);if(n>0)rows.unshift([y,n]);}let cap=d3.sum(rows,r=>r[1]);while(cap-rows[0][1]>=434){cap-=rows[0][1];rows.shift();}const extra=cap-434;rows[0][1]-=Math.min(extra,rows[0][1]-1);let left=cap-434-Math.min(extra,cap-d3.sum(rows,r=>r[1]));for(let i=1;left>0;i++,left--)rows[i][1]--;
 const slots=[];for(const[y,n]of rows)for(let i=0;i<n;i++)slots.push([cx+(i-(n-1)/2)*cw,y]);
 s+=`<defs><g id="sat"><rect x="-4.6" y="-6.5" width="9.2" height="13" rx="1.8"/><path d="M-14 -5h7.4v10H-14zM6.6 -5H14v10H6.6z" opacity=".78"/><path d="M-10.3 -5v10M10.3 -5v10M-14 0h7.4M6.6 0H14" stroke="#fff" stroke-width="1" opacity=".75"/><circle cy="-9" r="1.6"/><path d="M0 -7v2" stroke="currentColor" stroke-width="1.4"/></g>${lin('shell',[[0,'#d9d2f3'],[.12,'#ffffff'],[.8,'#ffffff'],[1,'#c9bfec']],0)}${lin('body',[[0,'#cfc6ee'],[.3,'#ffffff'],[.75,'#f3efff'],[1,'#b9addf']],0)}${lin('fire',[[0,'#fff3b0'],[.35,'#ffb703'],[.75,'#ff5a1f',.75],[1,'#ff5a1f',0]])}</defs>`;
 // flames, boosters and core
 const flame=(x,w,y,h)=>P(`M${x-w} ${y}C${x-w*1.5} ${y+h*.45} ${x-w*.5} ${y+h*.7} ${x} ${y+h}C${x+w*.5} ${y+h*.7} ${x+w*1.5} ${y+h*.45} ${x+w} ${y}Z`,'url(#fire)');
 s+=flame(cx,64,1574,92)+flame(cx-182,40,1572,96)+flame(cx+182,40,1572,96);
 const st='stroke="#180d3c" stroke-width="3" stroke-linejoin="round"';
 for(const g of[-1,1]){const x=cx+g*182;s+=P(`M${x-44} 1540V1386Q${x-40} 1340 ${x} 1326Q${x+40} 1340 ${x+44} 1386V1540Z`,'url(#body)',st)+P(`M${x-30} 1540L${x-38} 1574H${x+38}L${x+30} 1540Z`,'#5a5178',st)+B(x-44,1420,88,12,'#ff8600')+B(x-44,1444,88,12,'#2d6a4f');}
 s+=P(`M${cx-W} ${bot}L${cx-118} 1356V1536H${cx+118}V1356L${cx+W} ${bot}Z`,'url(#body)',st)+P(`M${cx-62} 1536L${cx-76} 1576H${cx+76}L${cx+62} 1536Z`,'#5a5178',st);
 s+=T(cx,1436,'INDIA',{s:64,w:700,a:'middle',c:'#180d3c',ls:3})+T(cx,1492,'भारत',{s:50,f:'deva',w:600,a:'middle',c:'#b34700'});
 // the open nose
 let d=`M${cx-W} ${bot}L${cx-W} ${sh}`;for(let i=1;i<60;i++){const a=i/60*Math.PI;d+=`L${n2(cx-W*Math.cos(a))} ${n2(sh-(sh-tip)*Math.sin(a)**.96)}`;}d+=`L${cx+W} ${sh}`;s+=P(d+`L${cx+W} ${bot}Z`,'url(#shell)','stroke="#180d3c" stroke-width="4" stroke-linejoin="round"');
 let i=0;const mid={};for(const[n,c,col]of G1){const a=slots[i][1];s+=`<g color="${col}" fill="${col}">`;for(let j=0;j<c;j++,i++)s+=`<use href="#sat" x="${n2(slots[i][0])}" y="${n2(slots[i][1])}"/>`;s+='</g>';mid[n]=[(a+slots[i-1][1])/2,a,slots[i-1][1]];}
 // labels at the sides
 const dk={Singapore:'#b34b00','South Korea':'#00759b','Four each':'#bf3a12'},tc=(n,c)=>dk[n]||c;const lead=(y,g,col,yt=y)=>{const x0=cx+g*(hw(y)+4),x1=cx+g*(W+34);return P(`M${n2(x0)} ${n2(y)}L${n2(x1)} ${n2(yt)}`,'none',`stroke="${col}" stroke-width="2.4"`);};
 const big=(n,g,z,yt,name=n)=>{const[y]=mid[n],col=G1.find(v=>v[0]===n)[2],a=g<0?'end':'start',x=cx+g*(W+44),v=G1.find(v=>v[0]===n)[1];const Y=yt??y;return lead(y,g,col,Y)+T(x,Y+z*.33,v,{s:z,f:'serif',a,c:tc(n,col)})+T(x,Y+z*.33+41,name,{s:27,w:600,a,c:ink});};
 s+=big('United States',-1,150)+big('United Kingdom',1,124,900)+big('Singapore',-1,92,898);
 const small=(n,g,yt)=>{const[y]=mid[n],[,v,col]=G1.find(q=>q[0]===n),a=g<0?'end':'start',x=cx+g*(W+44),w=width(String(v),36,'serif');return lead(y,g,col,yt)+(g<0?T(x,yt+9,n,{s:26,w:600,a,c:ink})+T(x-width(n,26,'plex',600)-12,yt+10,v,{s:36,f:'serif',a,c:tc(n,col)}):T(x,yt+10,v,{s:36,f:'serif',c:col})+T(x+w+12,yt+9,n,{s:26,w:600,c:ink}));};
 s+=small('South Korea',-1,782)+small('Canada',-1,824)+small('Germany',1,784);
 const grp=(n,g,yt,lines)=>{const[y]=mid[n],col=G1.find(q=>q[0]===n)[2],a=g<0?'end':'start',x=cx+g*(W+44);return lead(y,g,col,yt-8)+T(x,yt,n,{s:32,f:'serif',a,c:tc(n,col)})+lines.map((t,j)=>T(x,yt+30+j*27,t,{s:22,w:500,a,c:ink})).join('');};
 s+=grp('One each',1,486,['Argentina, Australia, Brazil,','Chile, Colombia, Czech','Republic, Kazakhstan, Latvia,','Malaysia, Norway, Slovakia,','Turkey, UAE and the','European Space Agency']);
 s+=grp('Two each',-1,486,['Denmark, Spain'])+grp('Three each',-1,568,['Austria, France, Indonesia,','Israel, Netherlands'])+grp('Four each',-1,676,['Algeria, Belgium, Finland,','Lithuania, Switzerland'])+grp('Five each',1,704,['Italy, Japan, Luxembourg']);
 s+=T(72,1494,'101',{s:104,f:'serif',c:'#5a189a'})+T(72,1530,'rode on one rocket on',{s:24,w:500,c:ink})+T(72,1560,'15 February 2017',{s:24,w:500,c:ink});
 s+=T(1368,1494,'72',{s:104,f:'serif',a:'end',c:'#d10f63'})+T(1368,1530,'went up for OneWeb of the',{s:24,w:500,a:'end',c:ink})+T(1368,1560,'UK in just two launches',{s:24,w:500,a:'end',c:ink});
 return s;}});

// ---------- 9. The five mass extinctions
K.poster({slug:'five-extinctions',section:S,theme:'tan',title:'Life on Earth has crashed five times.\nThe worst wiped out 96% of species',deck:'Estimated share of species lost in each mass extinction. Each creature stands for 1% of all species of its age. The faded ones were lost. The oldest layer is at the bottom.',source:'Barnosky and others, Has the Earth’s sixth mass extinction already arrived, Nature, 2011.',
links:['https://www.nature.com/articles/nature09678','https://ourworldindata.org/mass-extinctions'],draw:k=>{const ink=k.ink,y0=k.top-2,H=(k.bottom+4-y0)/5;let s='';
 // youngest first, drawn from the top down: name, million years ago, per cent lost, creature, rock, colour of the living
 const R=[['Cretaceous',65,76,'Tyrannosaur','#f3e2c4','#9c2c13','Bird',['Lost: tyrannosaurs','Lived on: birds']],['Triassic',200,80,'Ammonoid','#e8cfa6','#5b3a8e','Ammonoid',['Most ammonoids lost,','a few lived on']],['Permian',251,96,'Sea scorpion','#dbb98a','#0f5f68','Sea lily',['Gone: sea scorpions','Lived on: sea lilies']],['Devonian',359,75,'Armoured fish','#cda276','#7a1f0c','Shark',['Lost: armoured fish','Lived on: sharks']],['Ordovician',443,86,'Trilobite','#bd8c62','#2f4a1e','Trilobite',['Many trilobites lost,','others lived on']]];
 const wave=(i,x)=>y0+i*H+(i?9*Math.sin(x/173+i*1.9)+5*Math.sin(x/71+i*3.1):0);
 const art={Trilobite:[`<path d="M-14 -3C-15 -19 15 -19 14 -3L11 -2C12 8 6 17 0 19C-6 17 -12 8 -11 -2Z"/>`,`<path d="M-11 -2.5H11M-10.6 2.5H10.6M-9.5 7H9.5M-7.4 11.3H7.4M-4.2 -14C-5 -4 -4 10 0 18M4.2 -14C5 -4 4 10 0 18" fill="none" stroke-width="1.5"/><circle cx="-8.2" cy="-7.5" r="1.8"/><circle cx="8.2" cy="-7.5" r="1.8"/>`],
  'Armoured fish':[`<path d="M-22 1C-21 -10 -11 -14 -2 -13L6 -18L9 -9C12 -7 14 -5 16 -3L23 -13C20 -4 20 5 23 13L15 5C10 9 4 11 -1 11L-5 17L-9 12C-16 11 -21 7 -22 1Z"/>`,`<path d="M-3 -13C-7 -5 -7 4 -4 11M-22 3L-13 5L-12 1" fill="none" stroke-width="1.7"/><circle cx="-13" cy="-4.5" r="2.1"/>`],
  'Sea scorpion':[`<path d="M-7 -8C-7 -18 7 -18 7 -8C8.500 0 4.500 7 2.600 12L0 21L-2.600 12C-4.500 7 -8.500 0 -7 -8Z"/><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M-6 -6L-14 -4L-18 5M6 -6L14 -4L18 5" stroke-width="4.200"/><path d="M-4 -14L-10 -19L-14 -15M4 -14L10 -19L14 -15M-7 -1L-12 5M7 -1L12 5" stroke-width="2.200"/></g>`,`<path d="M-7 -6H7M-7 -1.500H7M-6 3H6M-4 7.500H4M-2.600 12H2.600" fill="none" stroke-width="1.500"/><circle cx="-3" cy="-11.500" r="1.400"/><circle cx="3" cy="-11.500" r="1.400"/>`],
  Ammonoid:[`<circle cx="-2" cy="0" r="16.500"/><path d="M6 14C13 13 14 10 15 5L23 9L17 11L22 15L14 14L17 19L9 16Z"/>`,`<path d="M${d3.range(0,48).map(i=>{const a=.5+i*.32,q=11.6-i*.232;return n2(-2+q*Math.cos(a))+' '+n2(q*Math.sin(a));}).join('L')}" fill="none" stroke-width="1.800"/>${d3.range(2,17).map(i=>{const a=.5+i*.366;return`<path d="M${n2(-2+12.4*Math.cos(a))} ${n2(12.4*Math.sin(a))}L${n2(-2+15.6*Math.cos(a+.12))} ${n2(15.6*Math.sin(a+.12))}" stroke-width="1.100" fill="none"/>`;}).join('')}`],
  Bird:[`<path d="M-23 -3L-15 -7C-11 -10 -6 -9 -3 -6C1 -15 9 -19 20 -20C17 -12 11 -5 6 -1C12 1 18 5 23 11C14 12 6 10 1 6C-6 9 -13 6 -15 -1Z"/>`,`<circle cx="-12" cy="-5" r="1.4"/>`],
  Shark:[`<path d="M-24 2C-17 -6 -7 -9 2 -8L6 -18L12 -6C15 -5 17 -4 19 -3L24 -14C22 -5 22 2 24 9L17 2C12 5 7 6 3 6L0 16L-6 7C-13 7 -20 6 -24 2Z"/>`,`<path d="M-8 -4V3M-5 -4.500V3" fill="none" stroke-width="1.500"/><circle cx="-16" cy="-.500" r="1.600"/>`],
  'Sea lily':[`<g fill="none" stroke="currentColor" stroke-linecap="round"><path d="M0 0C-2 8 2 13 0 20M-6 20H6" stroke-width="3"/><path d="M0 0C-8 -1 -14 -6 -17 -14M0 0C-6 -4 -9 -10 -10 -18M0 0C-2 -6 -4 -12 -3.500 -20M0 0C8 -1 14 -6 17 -14M0 0C6 -4 9 -10 10 -18M0 0C2 -6 4 -12 3.500 -20" stroke-width="3"/></g><path d="M-6 -4H6L3 4H-3Z"/>`,``],
  Tyrannosaur:[`<path d="M-23 -11C-22 -17 -13 -19 -7 -16C-3 -14 -2 -10 1 -8C7 -7 11 -4 15 -1C19 1 23 0 25 -3C24 4 17 7 10 5C9 8 12 11 9 14L10 18H3L5 13L1 7C-1 9 -1 11 -3 13L-1 18H-8L-6 12C-9 7 -10 1 -9 -5L-13 -7L-22 -6L-15 -9.500Z"/><path d="M-8 -1L-13 0L-13 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,`<circle cx="-13" cy="-13.500" r="1.500"/>`]};
 s+=`<defs>${R.map((q,i)=>[3,6].map(z=>`<g id="cr${i}${z}"><g fill="currentColor">${art[q[z]][0]}</g><g fill="${q[4]}" stroke="none">${art[q[z]][1].replace(/stroke-width/g,`stroke="${q[4]}" stroke-width`)}</g></g>`).join('')).join('')}<clipPath id="slab"><path d="M0 ${y0+4}H1440V${k.bottom+8}H0Z"/></clipPath></defs>`;
 // rock layers across the full width, with grains
 const rd=rng(5);s+='<g clip-path="url(#slab)">';R.forEach((q,i)=>{let d='';for(let x=0;x<=1440;x+=16)d+=`${x?'L':'M'}${x} ${n2(wave(i,x))}`;s+=P(d+`L1440 1700L0 1700Z`,q[4])+(i?P(d,'none',`stroke="${mix(q[4],'#2d1e10',.42)}" stroke-width="3"`):'');for(let j=0;j<90;j++){const x=rd()*1440,y=wave(i,x)+12+rd()*(H-20);s+=`<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(1.5+4*rd()**3)}" ry="${n2(1+1.6*rd())}" fill="${rd()<.5?'#2d1e10':'#fff8e8'}" opacity=".13"/>`;}});s+='</g>';
 // creatures: 20 across and 5 down, the living ones fill from the right
 const X0=446,cw=(1368-X0)/20,rh=43.6;R.forEach((q,i)=>{const top=y0+i*H+(H-5*rh)/2+rh/2+3,live=100-q[2],fade=mix(q[4],'#2d1e10',.23);let f='',l='';for(let n=0;n<100;n++){const c=19-Math.floor(n/5),w=n%5,x=X0+(c+.5)*cw,y=top+w*rh,on=n<live,u=`<g transform="translate(${n2(x)} ${n2(y)}) scale(.93)"><use href="#cr${i}${on?6:3}"/></g>`;if(on)l+=u;else f+=u;}
  s+=`<g color="${fade}">${f}</g><g color="${q[5]}">${l}</g>`;
  const b=y0+i*H,m=b+H/2;s+=T(72,m+20,q[2]+'%',{s:124,f:'serif',c:q[5]})+T(266,m-44,q[0],{s:38,f:'serif',c:ink})+T(266,m-12,q[1]+' million',{s:23,w:600,c:ink})+T(266,m+15,'years ago',{s:23,w:600,c:ink})+q[7].map((t,j)=>T(72,m+58+j*27,t,{s:22,w:500,c:ink})).join('');});
 return s;}});
