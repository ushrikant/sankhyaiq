const K=require('../kit'),fs=require('fs'),{T,C,B,P,Ln,G,arc,polar,d3,geo,rad,lin,fmt,inr,width}=K;
const para2=(x,y,l,z,o={})=>l.map((t,i)=>T(x,y+i*z*1.32,t,{s:z,...o})).join('');
const S='auto-and-ev',DATA=__dirname+'/../data/',n2=v=>+(+v).toFixed(2),mix=(a,b,t)=>d3.rgb(d3.interpolateRgb(a,b)(t)).formatHex();
// ---------- 1. A car park of 100 cars, seen from above
K.poster({slug:'car-colours',section:S,theme:'amber',title:'74 of every 100 new cars\nare white, black or grey',deck:'Each parked car stands for 1 in 100 cars built in the main car making regions of the world in 2025. The striped cars are red, brown, green, gold and every other colour.',source:'Axalta Global Automotive Color Popularity Report 2025.',
links:['https://ir.axalta.com/news/press-releases/detail/673/axalta-releases-2025-global-automotive-color-popularity-report','https://www.european-coatings.com/news/axaltas-global-automotive-colour-report-white-remains-top-choice/'],draw:k=>{
 const gp=[['white',29,'#ffffff','#d6d9de'],['black',23,'#17181b','#3a3d44'],['grey',22,'#73787f','#8d939b'],['silver',7,'#c3c9d1','#eef1f4'],['blue',6,'#1557c0','#4a86e8'],['all other colours',13,'#c8202f','#e2555f']];
 // one generic car, nose up, 60 wide and 126 long, centred on 0,0
 const car=(c,hi,i)=>{const oth=i===5,black=i===1,glass=black?'#56616f':'#1e2731',edge=i===0?'#b9bec6':i===3?'#8f969f':black?'#000000':mix(c,'#000000',.35);let s='';
  s+=P('M-26 -44Q-26 -62 0 -63Q26 -62 26 -44L28 -8L28 46Q27 62 0 63Q-27 62 -28 46L-28 -8Z','#7a4a00','transform="translate(5 7)" opacity=".28"');
  s+=P('M-31 -17l-5 5v4l6 1zM31 -17l5 5v4l-6 1z',edge);
  if(oth){s+=`<g clip-path="url(#bd)">`+[['#d3222f',-64,34],['#e89a00',-30,30],['#2c8a4b',0,31],['#7b4a25',31,34]].map(([q,y,h])=>B(-32,y,64,h+1,q)).join('')+'</g>'+P('M-26 -44Q-26 -62 0 -63Q26 -62 26 -44L28 -8L28 46Q27 62 0 63Q-27 62 -28 46L-28 -8Z','none','stroke="#5a1a10" stroke-width="2"');}
  else s+=P('M-26 -44Q-26 -62 0 -63Q26 -62 26 -44L28 -8L28 46Q27 62 0 63Q-27 62 -28 46L-28 -8Z',c,`stroke="${edge}" stroke-width="2"`);
  s+=P('M-17 -57Q-15 -38 -19 -29M17 -57Q15 -38 19 -29','none',`stroke="${oth?'#00000040':edge}" stroke-width="1.6" stroke-linecap="round"`);
  s+=P('M-21 -26Q0 -35 21 -26L17 -10Q0 -15 -17 -10Z',glass)+P('M-17 33Q0 37 17 33L20 45Q0 51 -20 45Z',glass)+P('M-24 -20L-19.5 -7V30L-24 41ZM24 -20L19.5 -7V30L24 41Z',glass);
  s+=B(-17,-10,34,43,oth?'#ffffff':hi,7,`opacity="${oth?.2:.55}"`);
  s+=P('M-24 -52Q-22 -58 -14 -60L-15 -55Q-20 -53 -23 -48ZM24 -52Q22 -58 14 -60L15 -55Q20 -53 23 -48Z','#fff6c9',`stroke="${edge}" stroke-width=".8"`)+P('M-25 52Q-22 59 -13 61L-13 57Q-20 55 -23 49ZM25 52Q22 59 13 61L13 57Q20 55 23 49Z','#e02b2b');
  return s;};
 const n=10,ang=45,px=98,py=(k.bottom-k.top-6)/10,x0=74+px/2+py/2,y0=k.top+4+py/2;let s=`<defs><clipPath id="bd"><path d="M-26 -44Q-26 -62 0 -63Q26 -62 26 -44L28 -8L28 46Q27 62 0 63Q-27 62 -28 46L-28 -8Z"/></clipPath></defs>`,id=0;const rows=gp.map(()=>[]);
 const own=[];gp.forEach((g,i)=>{for(let j=0;j<g[1];j++)own.push(i);});
 // bay lines run as one zigzag from top to bottom, so every bay is closed
 const hx=py/2*Math.tan(ang*Math.PI/180);for(let c=0;c<=n;c++){const x=x0+(c-.5)*px;let d='';for(let r=0;r<=10;r++)d+=(r?'L':'M')+n2(x+(r%2?-hx:hx))+' '+n2(y0-py/2+r*py);s+=P(d,'none','stroke="#fff3c4" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"');}
 own.forEach((g,i)=>{const c=i%n,r=Math.floor(i/n),x=x0+c*px,y=y0+r*py;s+=G(`translate(${n2(x)} ${n2(y)}) rotate(${r%2?-ang:ang}) scale(.93)`,car(gp[g][2],gp[g][3],g));});
 // the paint strip: same numbers as heights
 const sx=1196,H=py*10,yt=y0-py/2;let q=0;gp.forEach((g,i)=>{const y=yt+q/100*H,h=g[1]/100*H,m=y+h/2;q+=g[1];
  if(i<5)s+=B(sx,y,16,h-5,g[2],3);else{['#d3222f','#e06c00','#2c8a4b','#7b4a25'].forEach((c,j)=>s+=B(sx,y+j*(h-0)/4,16,(h)/4+.5,c,0));}
  if(i<3)s+=T(sx+36,m+22,g[1],{s:120,f:'serif'})+T(sx+38,m+62,g[0],{s:30,w:600});
  else if(i<5)s+=T(sx+36,m+22,g[1],{s:72,f:'serif'})+T(sx+72,m+20,g[0],{s:28,w:600});
  else s+=T(sx+36,m+2,g[1],{s:72,f:'serif'})+T(sx+38,m+36,'all other',{s:26,w:600})+T(sx+38,m+66,'colours',{s:26,w:600});});
 return s;}});
// ---------- 2. Where the world keeps left
K.poster({slug:'keep-left',section:S,theme:'forest',title:'Traffic keeps left for 36 in 100 people.\nNearly half of them live in India',deck:'Countries and territories by the side of the road they drive on, with 2025 populations. On the road below, the length of each vehicle follows the number of people.',source:'Wikipedia list of left and right hand traffic, December 2026. World Bank population, 2025. Counted by SankhyaIQ.',
links:['https://en.wikipedia.org/wiki/Left-_and_right-hand_traffic','https://data.worldbank.org/indicator/SP.POP.TOTL'],draw:k=>{
 const pop=JSON.parse(fs.readFileSync(DATA+'auto-and-ev-left.json')),W=8216360214,sum=d3.sum(Object.values(pop)),left=new Set([...Object.keys(pop),'FLK','JEY','GGY','PCN','SGS','COK','NIU','NFK','AIA','MSR','SHN','CYN']);
 const lime='#b8e535',ind='#ffb703',land='#2d6b4e';let s='';
 const fs50=geo('countries50').features.filter(f=>f.properties.adm0_a3!=='ATA'),pr=d3.geoNaturalEarth1().rotate([-11,0]).fitExtent([[14,k.top-14],[1426,k.top+640]],{type:'FeatureCollection',features:fs50}),path=d3.geoPath(pr).digits(1);
 let R='',L='';for(const f of fs50){const d=path(f);if(!d)continue;left.has(f.properties.adm0_a3)?L+=d:R+=d;}
 s+=P(R,land,`stroke="${land}" stroke-width=".8"`)+P(L,lime,`stroke="${lime}" stroke-width=".8"`)+P(path(geo('india')),ind);
 for(const f of fs50){const a=f.properties.adm0_a3;if(!left.has(a)||a==='IND'||path.area(f)>26)continue;const[x,y]=pr(d3.geoCentroid(f));s+=C(x,y,3.6,lime);}
 // names
 const nm=(n,lo,la,dx,dy,a='start',o={})=>{const[x,y]=pr([lo,la]);return(o.ln?Ln(x,y,x+dx*(o.lf||.8),y+dy-8,'#f9fffa',1.5,'opacity=".7"'):'')+T(x+dx,y+dy,n,{s:o.s||24,w:600,a,c:o.c||'#f9fffa',halo:o.h||'#0f3a28',hw:o.hw||5});};
 s+=nm('UK',-1.5,53,-40,4,'end')+nm('Ireland',-8,53,-16,32,'end')+nm('Japan',139,36,20,14)+nm('Thailand',101,15,64,-2,'start',{ln:1,lf:.94})+nm('Indonesia',104.5,-6,-14,34,'end')+nm('Australia',134,-25,0,8,'middle',{c:'#0f3a28',h:lime,hw:4,s:26})+nm('New Zealand',172,-41,-4,56,'middle')+nm('South Africa',28,-31,28,26)+nm('Kenya',38,1,44,-4,'start',{ln:1,lf:.9})+nm('Pakistan',68,30,-86,34,'end',{ln:1,lf:.98})+nm('Guyana and',-57.5,5.6,26,-28)+nm('Suriname',-57.5,5.6,26,0)+nm('Jamaica',-77.3,18,-12,16,'end')+nm('India',79,22,0,8,'middle',{c:'#3b2300',h:ind,hw:3,s:30});
 // the big number sits in the empty south Pacific
 s+=T(72,k.top+498,'36',{s:190,f:'serif',c:lime})+T(76,k.top+546,'in 100 people live',{s:26,w:600})+T(76,k.top+581,'where traffic keeps left',{s:26,w:600});
 // the road: heading right, the upper lane is the left hand side
 const ry=1385,rh=276,y0=ry-rh/2,ly=y0+rh/4+2;s+=B(0,y0,1440,rh,'#17211e')+B(0,y0,1440,6,'#e8efe9')+B(0,y0+rh-6,1440,6,'#e8efe9');for(let x=-10;x<1440;x+=84)s+=B(x,ry-4,48,8,'#ffd54a');
 const top=[['Indonesia','IDN'],['Pakistan','PAK'],['Bangladesh','BGD'],['Japan','JPN']],rest=sum-pop.IND-d3.sum(top,d=>pop[d[1]]),gap=12,sc=(1296-gap*5)/sum;
 const bus=(x,l,h,c,roof,n)=>{const t=ly-h/2;let q=B(x+5,t+8,l,h,'#000',14,'opacity=".4"')+B(x,t,l,h,c,14)+B(x+6,t+6,l-12,h-12,roof,9)+P(`M${n2(x+l-28)} ${t+8}h9q11 0 11 11v${h-38}q0 11 -11 11h-9z`,'#14201b')+B(x+7,t+12,6,h-24,'#14201b',2,'opacity=".75"');for(let i=0;i<n;i++){const cx=x+16+(l-52)*(i+.5)/n;q+=B(cx-24,ly-20,48,40,c,6,'opacity=".8"')+[-11,0,11].map(d=>Ln(cx-14,ly+d,cx+14,ly+d,roof,3.4)).join('');}return q+C(x+l-6,t+15,5,'#fff6c9')+C(x+l-6,t+h-15,5,'#fff6c9');};
 const auto=(x,l,h,c,roof)=>{const t=ly-h/2;return B(x+4,t+7,l,h,'#000',13,'opacity=".4"')+B(x,t,l,h,c,13)+B(x+l*.2,t+8,l*.46,h-16,roof,7)+P(`M${n2(x+l*.7)} ${t+9}q${n2(l*.11)} ${h/2-9} 0 ${h-18}l${n2(l*.09)} -4q${n2(l*.08)} ${-(h/2-13)} 0 ${-(h-26)}z`,'#14201b')+B(x+l*.07,t+10,l*.1,h-20,'#14201b',2)+C(x+l-5,t+12,4.4,'#fff6c9')+C(x+l-5,t+h-12,4.4,'#fff6c9');};
 let x=72;[['India',pop.IND],...top.map(d=>[d[0],pop[d[1]]]),['58 other places',rest]].forEach(([n,p],i)=>{const l=p*sc,c=i?lime:ind,h=l>90?94:62;s+=l>90?bus(x,l,h,c,i?'#cdf060':'#ffc93d',Math.max(1,Math.round(l/88))):auto(x,l,h,c,'#d9f683');const cx=x+l/2,M=fmt(p/1e6)+' million';
  if(i===0)s+=T(x,y0-26,'India',{s:74,f:'serif',c:ind})+T(x+146,y0-28,'1.46 billion people',{s:30,w:600});
  else{const up=i%2===0||i===5,an=i===5?'end':'middle',tx=i===5?x+l:cx;s+=(i===5?'':Ln(cx,up?ly-h/2:ly+h/2,cx,up?y0-12:y0+rh+14,'#f9fffa',1.6,'opacity=".8"'))+T(tx,up?y0-54:y0+rh+42,n,{s:25,w:600,a:an})+T(tx,up?y0-25:y0+rh+71,M,{s:25,a:an,c:i?'#d8ecdf':ind});}
  x+=l+gap;});
 s+=T(72,ry+94,'2.96 billion people keep left',{s:66,f:'serif',c:'#e8efe9'});
 return s;}});
// ---------- 3. Ten cars stretched to their sales
K.poster({slug:'best-selling-cars',section:S,theme:'sky',title:'Six of India\'s ten best selling cars\nof 2025 came from Maruti Suzuki',deck:'Cars sent to dealers in calendar year 2025. Each car is stretched to its sales, from bumper to bumper. Colour shows the maker.',source:'Park+ sales table, January 2026. Ranks checked with Autocar India.',
links:['https://parkplus.io/car-news/india-s-10-best-selling-automobiles-for-2025-creta-leads-su-vs-and-dzire-ranks-first','https://www.autocarindia.com/car-news/maruti-dzire-is-the-best-selling-car-in-india-in-438714'],draw:k=>{
 const M={'Maruti Suzuki':['#1565c0','#0d458a'],Hyundai:['#06856a','#04614d'],Tata:['#7b2fd6','#57209b'],Mahindra:['#d0342c','#97221c']},L=[['Maruti Suzuki','Dzire',214488,'sedan'],['Hyundai','Creta',201122,'suv'],['Tata','Nexon',200561,'suv'],['Maruti Suzuki','Wagon R',194238,'box'],['Maruti Suzuki','Ertiga',192025,'van'],['Maruti Suzuki','Swift',189261,'hatch'],['Maruti Suzuki','Fronx',179894,'suv'],['Mahindra','Scorpio',176988,'box'],['Maruti Suzuki','Brezza',175310,'suv'],['Tata','Punch',173502,'suv']];
 const sc=1296/214488,py=(k.bottom-k.top-10)/10;let s='';
 // side view, nose to the right. y is the road under the wheels. Heights are the same for all, only the length follows the sales
 const shape={sedan:{b:92,h:84,ra:34,rf:62,top:-101},hatch:{b:10,h:84,ra:30,rf:62,top:-101},suv:{b:8,h:78,ra:22,rf:54,top:-104},box:{b:6,h:70,ra:12,rf:40,top:-106},van:{b:8,h:64,ra:20,rf:70,top:-103}};
 L.forEach(([mk,n,v,t],i)=>{const [c,dk]=M[mk],l=v*sc,x=72,X=x+l,y=k.top+py*(i+1)-10,q=shape[t],top=y+q.top,wl=y-68,bt=y-15,wr=y-22;
  s+=`<ellipse cx="${n2(x+l/2)}" cy="${y+1}" rx="${n2(l/2-4)}" ry="6" fill="#0b2a47" opacity=".16"/>`;
  // body with cabin
  s+=P(`M${x+4} ${wl+6}Q${x} ${wl+8} ${x} ${wl+18}V${bt-8}Q${x} ${bt} ${x+9} ${bt}H${n2(X-9)}Q${n2(X)} ${bt} ${n2(X)} ${bt-9}V${n2(wl+20)}Q${n2(X-1)} ${wl+9} ${n2(X-14)} ${wl+6}L${n2(X-q.h)} ${wl-2}L${n2(X-q.h-q.rf)} ${top+4}Q${n2(X-q.h-q.rf-6)} ${top} ${n2(X-q.h-q.rf-18)} ${top}H${x+q.b+q.ra+12}Q${x+q.b+q.ra} ${top} ${x+q.b+q.ra-6} ${top+7}L${x+q.b} ${wl}Z`,c);
  s+=B(x+5,bt-12,l-10,8,dk,4,'opacity=".55"');
  // glass, split into panes of the same width
  const gx0=x+q.b+q.ra+4,gx1=X-q.h-q.rf-10,np=Math.round((gx1-gx0)/86),pw=(gx1-gx0)/np,gt=top+8,gb=wl-3;
  s+=P(`M${n2(gx0-3)} ${gt}L${n2(x+q.b+9)} ${gb}H${n2(gx0-3)}Z`,'#d9ecfb')+P(`M${n2(gx1+3)} ${gt}H${n2(gx1+8)}L${n2(gx1+q.rf+6)} ${gb}H${n2(gx1+3)}Z`,'#d9ecfb');
  for(let j=0;j<np;j++){const a=gx0+j*pw+3,w=pw-6;s+=B(a,gt,w,gb-gt,'#d9ecfb',2)+P(`M${n2(a+w*.58)} ${gt}h${n2(w*.16)}l-14 ${gb-gt}h${n2(-w*.16)}z`,'#ffffff','opacity=".75"');}
  // lamps and wheels, with the rank on the rear wheel
  s+=P(`M${n2(X-30)} ${wl+16}h21q6 0 7 6v5h-20z`,'#fff2b3')+B(x,wl+14,8,15,'#ff5a4f',2);
  for(const wx of [x+66,X-66])s+=P(`M${n2(wx-34)} ${bt+1}a34 34 0 0 1 68 0z`,'#0b2a47')+C(wx,wr,24,'#14283c')+C(wx,wr,16.5,'#eef6fd');
  s+=T(x+66,wr+8,i+1,{s:22,w:700,a:'middle',c:'#14283c'})+C(X-66,wr,5,'#9fb4c6');
  // names on the doors
  const by=y-31;s+=T(x+112,by,n,{s:40,f:'serif',c:'#ffffff'})+T(x+112+width(n,40,'serif')+14,by-1,n==='Scorpio'?'Mahindra, Scorpio N and Classic together':mk,{s:23,w:500,c:'#ffffff'})+T(X-112,by,inr(v),{s:40,f:'serif',a:'end',c:'#ffffff'});
 });
 return s;}});
// ---------- 4. Road crashes around a 24 hour dial
K.poster({slug:'danger-hours',section:S,theme:'charcoal',title:'One in five road crashes in India\nhappens between 6 pm and 9 pm',deck:'Each dot is 100 road crashes in 2024, placed in the three hour block when they happened. Left out are 6,118 crashes with no time on record.',source:'Ministry of Road Transport and Highways, Road Accidents in India 2024.',
links:['https://data.opencity.in/dataset/road-accidents-in-india'],draw:k=>{
 const D=[[0,25001,'12 am to 3 am'],[3,23398,'3 am to 6 am'],[6,49395,'6 am to 9 am'],[9,68287,'9 am to 12 noon'],[12,71386,'12 noon to 3 pm'],[15,85010,'3 pm to 6 pm'],[18,102897,'6 pm to 9 pm'],[21,56215,'9 pm to 12 am']];
 const cx=800,cy=1030,d=11.75,r0=212,area=d*d*.9;let s='';
 const col=h=>({0:'#7b9bf0',3:'#86c0ee',6:'#ffe9ae',9:'#ffdb7d',12:'#ffc850',15:'#ff9d4a',18:'#ff4b52',21:'#a795f2'})[h];
 // the area of each block follows its crashes, and every dot has the same room
 const R1=n=>Math.sqrt(r0*r0+n/100*area*8/Math.PI);
 for(const[h,n]of D){const N=Math.round(n/100),r1=R1(n),m=Math.round((r1-r0)/(d*.92)),p=(r1-r0)/m,rr=d3.range(m).map(i=>r0+(i+.5)*p),S=d3.sum(rr),q=rr.map(r=>N*r/S),c=q.map(Math.floor);let left=N-d3.sum(c);q.map((v,i)=>[v-c[i],i]).sort((a,b)=>b[0]-a[0]).slice(0,left).forEach(([,i])=>c[i]++);
  rr.forEach((r,i)=>{const pad=(8.4/r)*180/Math.PI,a0=h*15+pad,a1=(h+3)*15-pad;for(let j=0;j<c[i];j++){const[x,y]=polar(cx,cy,r,a0+(a1-a0)*(c[i]===1?.5:j/(c[i]-1)));s+=C(x,y,4.25,col(h));}});}
 // the clock face
 s+=`<circle cx="${cx}" cy="${cy}" r="${r0-12}" fill="#14151b" stroke="#6a7080" stroke-width="2.5"/>`;for(let h=0;h<24;h++){const[x1,y1]=polar(cx,cy,r0-13,h*15),[x2,y2]=polar(cx,cy,r0-(h%6?h%3?21:26:32),h*15);s+=Ln(x1,y1,x2,y2,h%3?'#6a7080':'#ffffff',h%3?2:3.5);}
 s+=T(cx,cy-r0+68,'12 am',{s:26,w:600,a:'middle'})+T(cx,cy+r0-48,'12 noon',{s:26,w:600,a:'middle'})+T(cx-r0+42,cy+9,'6 pm',{s:26,w:600})+T(cx+r0-42,cy+9,'6 am',{s:26,w:600,a:'end'});
 s+=T(cx,cy+26,'21%',{s:108,f:'serif',a:'middle',c:'#ff6a70'})+T(cx,cy+68,'of all crashes',{s:25,a:'middle'})+T(cx,cy-68,'6 pm to 9 pm',{s:25,a:'middle'});
 // counts outside each block
 const lab=(h,x,y,a,o={})=>{const q=D.find(v=>v[0]===h);s+=T(x,y,inr(q[1]),{s:o.s||52,f:'serif',a,c:col(h)})+T(x,y+(o.dy||33),q[2],{s:o.z||26,a,c:'#e4e6ec'});};
 const at=(h,dr)=>polar(cx,cy,R1(D.find(v=>v[0]===h)[1])+dr,h*15+22.5);
 let q=at(0,26);lab(0,q[0],q[1]-22,'start');q=at(3,26);lab(3,q[0],q[1]+4,'start');q=at(6,26);lab(6,q[0]-26,q[1]+30,'start');q=at(9,26);lab(9,q[0]+4,q[1]+44,'start');q=at(12,26);lab(12,q[0]-4,q[1]+44,'end');q=at(15,24);lab(15,q[0],q[1]+34,'end');
 lab(18,72,k.top+92,'start',{s:112,dy:44,z:30});q=at(21,26);lab(21,q[0]+8,q[1]-30,'end');
 return s;}});
// ---------- 5. Energy as layers above and below the ground
K.poster({slug:'energy-layers',section:S,theme:'tan',title:'The world uses 31 times the energy it\nused in 1800. 81% is coal, oil and gas',deck:'Energy supplied to the world each year by source, 1800 to 2025. Fuels dug out of the ground go down from the surface and everything else goes up. Height follows the amount.',source:'Energy Institute Statistical Review 2026 and Smil 2017, via Our World in Data. Total energy supply.',
links:['https://ourworldindata.org/grapher/global-energy-substitution'],draw:k=>{
 const R=JSON.parse(fs.readFileSync(DATA+'auto-and-ev-energy.json')),x=d3.scaleLinear([1800,2025],[96,1140]),last=R.at(-1),up=['wood','hydro','wind','solar','biofuels','other'],dn=['coal','oil','gas','nuclear'],sum=(r,q)=>d3.sum(q,c=>r[c]),tot=r=>sum(r,up)+sum(r,dn);
 const gy=k.top+252,z=(k.bottom-14-gy)/sum(last,dn);let s='';const rnd=d3.randomUniform.source(d3.randomLcg(.42))(0,1);
 const col={coal:'#2a2423',oil:'#96341a',gas:'#e2921f',nuclear:'#6a45a0',wood:'#4f7d36',green:'#1f8a83'};
 // value of a set of sources at any pixel, straight between the years of the data
 const at=(q,X)=>{const Y=Math.max(1800,Math.min(2025,x.invert(X))),j=Math.min(R.length-1,Math.max(1,R.findIndex(r=>r.year>=Y))),A=R[j-1],Z=R[j],t=(Y-A.year)/(Z.year-A.year);return sum(A,q)*(1-t)+sum(Z,q)*t;};
 const RR=[{...R[0],X:0},...R.map(r=>({...r,X:n2(x(r.year))})),{...last,X:1440}],area=(f0,f1)=>d3.area().x(r=>r.X).y0(r=>n2(f0(r))).y1(r=>n2(f1(r))).curve(d3.curveMonotoneX)(RR);
 // the rock, cut open. Bands and old bones are only decoration
 s+=B(0,gy,1440,1658-gy,'#ead0a0');const band=(y,h,c,p,q)=>{let d='';for(let X=0;X<=1440;X+=40)d+=(X?'L':'M')+X+' '+n2(y+Math.sin(X/210+p)*q+Math.sin(X/83+p*2)*q*.3);for(let X=1440;X>=0;X-=40)d+='L'+X+' '+n2(y+h+Math.sin(X/190+p+.5)*q+Math.sin(X/90+p)*q*.3);return P(d+'Z',c);};
 s+=band(gy+88,34,'#e3c48e',0,9)+band(gy+190,70,'#e0be84',1.2,12)+band(gy+330,26,'#d9b477',2.1,12)+band(gy+420,96,'#dfbc82',3,14)+band(gy+600,40,'#d6b071',4.2,12)+band(gy+700,80,'#dab67a',5,12);
 s+=B(0,1658,1440,3,'#b98f51');
 const fos='#b98f51',am=(X,Y,r,t=0)=>{let d='';for(let a=0;a<=Math.PI*2*3.2;a+=.12){const q=r*Math.pow(.62,a/(Math.PI*2));d+=(a?'L':'M')+n2(X+q*Math.cos(a+t))+' '+n2(Y+q*Math.sin(a+t));}let o=P(d,'none',`stroke="${fos}" stroke-width="4" stroke-linecap="round"`);for(let a=0;a<Math.PI*2*1.15;a+=.24){const q=r*Math.pow(.62,a/(Math.PI*2)),q2=q*.66;o+=Ln(X+q*Math.cos(a+t),Y+q*Math.sin(a+t),X+q2*Math.cos(a+t+.12),Y+q2*Math.sin(a+t+.12),fos,2.4);}return o;};
 const fern=(X,Y,h,rot)=>{let o=P(`M0 0Q6 ${-h/2} 0 ${-h}`,'none',`stroke="${fos}" stroke-width="3.4" stroke-linecap="round"`);for(let i=0;i<9;i++){const y=-8-i*(h-12)/9,l=(1-i/10)*h*.3;o+=P(`M3 ${n2(y)}q${n2(l*.5)} ${n2(-l*.5)} ${n2(l)} ${n2(-l*.42)}q${n2(-l*.35)} ${n2(l*.4)} ${n2(-l)} ${n2(l*.42)}z`,fos)+P(`M3 ${n2(y)}q${n2(-l*.5)} ${n2(-l*.5)} ${n2(-l)} ${n2(-l*.42)}q${n2(l*.35)} ${n2(l*.4)} ${n2(l)} ${n2(l*.42)}z`,fos);}return G(`translate(${X} ${Y}) rotate(${rot})`,o);};
 const fish=(X,Y,l,rot)=>{let o=Ln(-l*.32,0,l*.34,0,fos,3.6,'stroke-linecap="round"')+P(`M${-l*.5} 0Q${-l*.42} ${-l*.15} ${-l*.27} ${-l*.1}V${l*.1}Q${-l*.42} ${l*.15} ${-l*.5} 0Z`,'none',`stroke="${fos}" stroke-width="3.2"`)+C(-l*.4,-l*.025,3,fos)+P(`M${l*.33} 0L${l*.5} ${-l*.13}L${l*.45} 0L${l*.5} ${l*.13}Z`,fos);for(let i=0;i<8;i++){const X1=-l*.2+i*l*.065,q=l*.13*(1-i*.09);o+=P(`M${n2(X1)} 0q${n2(l*.02)} ${n2(-q*.6)} ${n2(l*.05)} ${n2(-q)}M${n2(X1)} 0q${n2(l*.02)} ${n2(q*.6)} ${n2(l*.05)} ${n2(q)}`,'none',`stroke="${fos}" stroke-width="2.6" stroke-linecap="round"`);}return G(`translate(${X} ${Y}) rotate(${rot})`,o);};
 s+=am(404,gy+352,46,.6)+fern(668,gy+214,104,24)+fish(196,gy+268,168,-10)+am(96,gy+128,25,2)+fern(812,gy+690,100,-34)+fish(690,gy+812,156,8)+am(520,gy+872,26,1)+fern(116,gy+892,96,16);
 // what we dig, each layer with its own grain
 dn.forEach((c,i)=>{const q0=dn.slice(0,i),q1=dn.slice(0,i+1),d=area(r=>gy+z*sum(r,q0),r=>gy+z*sum(r,q1));s+=`<clipPath id="cl-${c}"><path d="${d}"/></clipPath>`+P(d,col[c]);});
 const spot=(c,n,fn)=>{const i=dn.indexOf(c),q0=dn.slice(0,i),q1=dn.slice(0,i+1);let m=0,g=0;s+=`<g clip-path="url(#cl-${c})">`;const pts=[];while(m<n&&g++<n*400){const X=480+rnd()*960,a=gy+z*at(q0,X),b=gy+z*at(q1,X),Y=gy+rnd()*(k.bottom-gy);if(Y<a||Y>b||b-a<8||pts.some(p=>Math.hypot(p[0]-X,p[1]-Y)<17))continue;pts.push([X,Y]);s+=fn(X,Y,rnd());m++;}s+='</g>';};
 spot('coal',420,(X,Y,t)=>P(`M${n2(X)} ${n2(Y)}l${n2(4+t*7)} ${n2(-3-t*4)}l${n2(3+t*5)} ${n2(4+t*3)}l${n2(-5-t*4)} ${n2(4+t*3)}z`,t>.5?'#3d3432':'#1b1615'));
 spot('oil',360,(X,Y,t)=>P(`M${n2(X)} ${n2(Y-7-t*6)}q${n2(6+t*5)} ${n2(8+t*6)} 0 ${n2(12+t*8)}q${n2(-6-t*5)} ${n2(-4-t*2)} 0 ${n2(-12-t*8)}z`,t>.5?'#a63f20':'#842d14'));
 spot('gas',260,(X,Y,t)=>C(X,Y,2.4+t*5.5,'none',`stroke="${t>.5?'#d08522':'#b06a0a'}" stroke-width="2.2"`));
 // what grows, flows, blows and shines
 s+=P(area(r=>gy,r=>gy-z*r.wood),col.wood)+P(area(r=>gy-z*r.wood,r=>gy-z*sum(r,up)),col.green)+Ln(0,gy,1440,gy,'#5b4326',4);
 const sy=X=>gy-z*at(up,X);
 // small things on the surface
 const tree=(X,h)=>{const Y=sy(X)+2;return B(X-2.5,Y-h*.4,5,h*.4,'#5b4326')+P(`M${X} ${n2(Y-h)}L${n2(X+h*.3)} ${n2(Y-h*.52)}H${n2(X+h*.17)}L${n2(X+h*.36)} ${n2(Y-h*.22)}H${n2(X-h*.36)}L${n2(X-h*.17)} ${n2(Y-h*.52)}H${n2(X-h*.3)}Z`,'#3c6428');};
 [[26,70],[60,96],[98,74],[132,104],[170,68],[204,90],[262,62],[350,78],[384,56]].forEach(([X,h])=>s+=tree(X,h));
 const fac=X=>{const Y=sy(X)+2;return P(`M${X} ${Y}v-40l22 14v-14l22 14v-14l22 14v26z`,'#5b4326')+B(X+72,Y-84,13,84,'#5b4326')+B(X+90,Y-70,11,70,'#5b4326')+[[X+84,Y-98,9],[X+98,Y-112,13],[X+118,Y-122,17]].map(([a,b,r])=>C(a,b,r,'#8b765a','opacity=".45"')).join('');};
 const rig=X=>{const Y=sy(X)+2;let o=P(`M${X-20} ${Y}L${X-5} ${Y-92}H${X+5}L${X+20} ${Y}`,'none','stroke="#5b4326" stroke-width="4.5" stroke-linejoin="round"');for(const[a,b]of[[.2,.42],[.42,.62],[.62,.8]]){const w=t=>20-15*t;o+=P(`M${n2(X-w(a))} ${n2(Y-92*a)}L${n2(X+w(b))} ${n2(Y-92*b)}M${n2(X+w(a))} ${n2(Y-92*a)}L${n2(X-w(b))} ${n2(Y-92*b)}`,'none','stroke="#5b4326" stroke-width="2.6"');}return o;};
 s+=fac(462)+rig(640)+rig(694);
 const mill=(X,h,t)=>{const Y=sy(X)+2;let o=P(`M${X-3.4} ${n2(Y)}L${X-1.8} ${n2(Y-h)}h3.6L${X+3.4} ${n2(Y)}Z`,'#5b4326');for(const a of[0,120,240])o+=G(`translate(${X} ${n2(Y-h)}) rotate(${a+t})`,P(`M-2.4 0L0 ${n2(-h*.58)}L3.4 ${n2(-h*.2)}Z`,'#5b4326'));return o+C(X,Y-h,4.4,'#5b4326');};
 const pan=X=>{const Y=sy(X)+2;return Ln(X+20,Y,X+20,Y-20,'#5b4326',5)+P(`M${X} ${Y-10}L${X+12} ${Y-42}H${X+56}L${X+44} ${Y-10}Z`,'#5b4326')+P(`M${X+7} ${Y-14}L${X+16} ${Y-38}H${X+31}L${X+23} ${Y-14}ZM${X+27} ${Y-14}L${X+35} ${Y-38}H${X+50}L${X+41} ${Y-14}Z`,'#8fd3cc');};
 s+=mill(1034,74,12)+mill(1094,84,50)+pan(1160)+pan(1224)+pan(1288)+pan(1352);
 // the years run along the grass
 for(const Y of[1800,1850,1900,1950,2000]){const X=x(Y),yy=gy-(Y<1950?9:14);s+=T(X,yy,Y,{s:25,w:700,a:'middle',c:'#ffffff'});}
 // the year 2025 as a flat cut at the right edge
 const X25=x(2025);s+=Ln(X25,gy-z*sum(last,up),X25,gy+z*sum(last,dn),'#fff3dc',2,'stroke-dasharray="3 7"');
 const pc=v=>Math.round(v/tot(last)*100)+'%',c0=1156;let acc=0;
 for(const[c,n]of[['coal','Coal'],['oil','Oil'],['gas','Gas']]){const h=z*last[c],m=gy+acc+h/2;acc+=h;const q=c==='gas'?'#2d1e10':'#fff7e8';s+=T(c0,m-26,n,{s:46,f:'serif',c:q})+T(c0,m+64,pc(last[c]),{s:112,f:'serif',c:q});}
 s+=T(c0,gy+acc+z*last.nuclear/2+12,'Nuclear '+pc(last.nuclear),{s:36,f:'serif',c:'#fff7e8'});
 const gr=tot(last)-sum(last,dn)-last.wood,yw=gy-z*last.wood/2,yg=gy-z*(last.wood+gr/2);
 s+=T(c0,yw+17,pc(last.wood),{s:50,f:'serif',c:'#ffffff'})+['wood, dung','and crop waste'].map((t,i)=>T(c0+66,yw-5+i*25,t,{s:22,w:600,c:'#ffffff'})).join('')+T(c0,yg+17,pc(gr),{s:50,f:'serif',c:'#ffffff'})+['hydro, wind,','solar and other','renewables'].map((t,i)=>T(c0+66,yg-17+i*25,t,{s:22,w:600,c:'#ffffff'})).join('');
 s+=T(c0,k.top+28,'2025',{s:56,f:'serif'});
 // the finding, in the rock nobody has touched
 s+=T(72,gy+592,'31 times',{s:170,f:'serif',c:'#2d1e10'})+para2(78,gy+646,['the energy of 1800, when 98% of it','came from wood, dung and crop waste.'],30,{w:500});
 // two turning points
 const note=(Y,X,yy,l,yc)=>Ln(x(Y),yc,X,yy-24,'#5b4326',2)+C(x(Y),yc,6,'#5b4326')+para2(X+4,yy,l,24,{w:600,a:'end',c:'#4a3416'});
 s+=note(1905,x(1905)-20,gy+150,['Coal passed wood','between 1900 and 1910'],gy+z*at(['coal'],x(1905))-6)+note(1963,x(1963)-60,gy+330,['Oil passed coal','between 1960 and 1965'],gy+z*at(['coal','oil'],x(1963))-10);
 return s;}});
// ---------- 6. Four battery cells, cut open
K.poster({slug:'battery-metals',section:S,theme:'plum',title:'Congo mines 73% of the world\'s cobalt,\nIndonesia mines 67% of its nickel',deck:'Where four battery minerals were mined in 2025. Each roll is a battery cell cut open. The length of each band follows the share of the country.',source:'US Geological Survey, Mineral Commodity Summaries 2026, estimates for 2025. US output of lithium is not published and is left out.',
links:['https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-cobalt.pdf','https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-nickel.pdf','https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-lithium.pdf','https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-graphite.pdf'],draw:k=>{
 const col={'DR Congo':'#70d6ff',Indonesia:'#ff9770',China:'#ff70a6',Australia:'#d8f25c',Chile:'#b8a1ff',Zimbabwe:'#5fe3b4',Argentina:'#8fb4ff',Philippines:'#5fe3b4',Russia:'#b8a1ff',Madagascar:'#5fe3b4',Tanzania:'#b8a1ff',Brazil:'#8fb4ff',Mozambique:'#d8f25c',India:'#ffd670',Others:'#8d5ba3'};
 const D=[['Co','cobalt',[['DR Congo',230000],['Indonesia',44000],['Others',40600]]],['Ni','nickel',[['Indonesia',2600000],['Philippines',270000],['Russia',200000],['Others',815000]]],['Li','lithium',[['Australia',92000],['China',62000],['Chile',56000],['Zimbabwe',28000],['Argentina',23000],['Others',27380]]],['C','graphite',[['China',1400000],['Madagascar',80000],['Tanzania',75000],['Brazil',65000],['Mozambique',60000],['India',17000],['Others',55880]]]];
 const Rc=237,t=21,pitch=27.5,R0=Rc-16-t/2,hole=86,cw=648,ch=(k.bottom-k.top+6)/2;let s=`<defs>${rad('can',[[0,'#3c0f55'],[.72,'#2c083f'],[1,'#230533']])}${lin('steel',[[0,'#f7ecff'],[.45,'#a67fbd'],[1,'#5f3a78']],60)}</defs>`;
 const pos=(i)=>[72+cw*(i%2)+cw/2,k.top-8+Rc+ch*Math.floor(i/2)];
 // strips that join the cells of a pack
 for(const[a,b]of[[0,1],[2,3]]){const[x1,y1]=pos(a),[x2]=pos(b);s+=B(x1,y1-34,x2-x1,68,'#6b3a86',10)+B(x1,y1-34,x2-x1,5,'#8b58a6');}
 D.forEach(([sym,name,L],i)=>{const[cx,cy]=pos(i),tot=d3.sum(L,d=>d[1]),turns=(R0-hole)/pitch,pts=[];let len=0,px,py;
  for(let u=0;u<=1+1e-9;u+=1/4000){const th=u*turns*2*Math.PI,r=R0-pitch*th/(2*Math.PI),a=th-Math.PI*.75,x=cx+r*Math.cos(a),y=cy+r*Math.sin(a);if(u)len+=Math.hypot(x-px,y-py);pts.push([x,y,len]);px=x;py=y;}
  s+=C(cx+6,cy+12,Rc+2,'#12001c','opacity=".45"')+C(cx,cy,Rc,'url(#steel)')+C(cx,cy,Rc-9,'url(#can)');
  const band=q=>{const o=[],m=[];for(const p of q){const d=Math.hypot(p[0]-cx,p[1]-cy),ux=(p[0]-cx)/d,uy=(p[1]-cy)/d;o.push([p[0]+ux*t/2,p[1]+uy*t/2]);m.push([p[0]-ux*t/2,p[1]-uy*t/2]);}return'M'+[...o,...m.reverse()].map(p=>n2(p[0])+' '+n2(p[1])).join('L')+'Z';};
  // the thin sheet between the layers
  s+=P(pts.filter((_,j)=>j%8===0).map((p,j)=>{const d=Math.hypot(p[0]-cx,p[1]-cy),f=(d-pitch/2)/d;return(j?'L':'M')+n2(cx+(p[0]-cx)*f)+' '+n2(cy+(p[1]-cy)*f);}).join(''),'none','stroke="#d9bfe8" stroke-width="1.6" opacity=".55"');
  let acc=0;for(const[n,v]of L){const a=acc/tot*len,b=(acc+v)/tot*len;acc+=v;const q=pts.filter(p=>p[2]>=a+1.6&&p[2]<=b-1.6);s+=P(band(q.filter((_,j)=>j%8===0||j===q.length-1)),col[n]);}
  s+=C(cx,cy,hole-t/2-8,'#230533')+T(cx,cy+14,sym,{s:88,f:'serif',a:'middle'})+T(cx,cy+46,name,{s:25,w:600,a:'middle',c:'#dfbaef'});
  // who mines it
  const pc=v=>Math.round(v/tot*100)+'%',ly=cy+Rc+52,[n0,v0]=L[0];s+=T(cx,ly,`${n0} ${pc(v0)}`,{s:56,f:'serif',a:'middle',c:col[n0]});
  const rest=L.slice(1).map(([n,v])=>[n,`${n==='Others'&&i>=0?'others':n} ${pc(v)}`]),rows=rest.length>3?[rest.slice(0,3),rest.slice(3)]:[rest];
  rows.forEach((r,ri)=>{const w=r.map(([n,q])=>28+width(q,24,'plex',n==='India'?700:500)),W=d3.sum(w)+22*(r.length-1);let x=cx-W/2;r.forEach(([n,q],j)=>{s+=C(x+9,ly+27+ri*33,8.5,col[n])+T(x+26,ly+35+ri*33,q,{s:24,w:n==='India'?700:500,c:n==='India'?'#ffd670':'#fff8ff'});x+=w[j]+22;});});
 });
 return s;}});
// ---------- 7. The five longest railways as one winding track
K.poster({slug:'rail-lengths',section:S,theme:'maroon',title:'India\'s railway lines would circle the Earth\n1.76 times. Only three countries have more',deck:'The five longest railway networks laid end to end as one track. Each row with its bend is one trip round the Earth, 40,075 km. Route length in the year shown on each train.',source:'Wikipedia list of rail networks for the USA, China and India. World Bank for Russia and Canada.',
links:['https://en.wikipedia.org/wiki/List_of_countries_by_rail_transport_network_size','https://data.worldbank.org/indicator/IS.RRS.TOTL.KM'],draw:k=>{
 const D=[['United States',220044,2019,'#2ec4b6',2],['China',165000,2025,'#90e0ef',7],['Russia',85544,2021,'#ff6b35',10],['India',70591,2026,'#ffb703',12],['Canada',48150,2021,'#ff7d95',14]],E=40075,n=15,bw=46,p=(k.bottom-k.top-bw-2)/(n-1),rr=p/2,xl=72+bw/2+rr,xr=1368-bw/2-rr,y0=k.top+bw/2+2,lap=xr-xl+Math.PI*rr,px=lap/E;let s='';
 // position on the track after l pixels: x, y and heading
 const at=l=>{const r=Math.min(n-1,Math.floor(l/lap+1e-9)),u=l-r*lap,d=r%2?-1:1,y=y0+r*p,L=xr-xl;if(u<=L)return[d>0?xl+u:xr-u,y,d>0?0:Math.PI];const a=(u-L)/rr;return d>0?[xr+rr*Math.sin(a),y+rr-rr*Math.cos(a),a]:[xl-rr*Math.sin(a),y+rr-rr*Math.cos(a),Math.PI-a];};
 const run=(a,b,off=0,st=3)=>{let d='';for(let l=a;;l+=st){const q=Math.min(l,b),[x,y,h]=at(q);d+=(d?'L':'M')+n2(x-Math.sin(h)*off)+' '+n2(y+Math.cos(h)*off);if(q>=b)break;}return d;};
 const tot=d3.sum(D,d=>d[1])*px;
 s+=P(run(0,tot),'none',`stroke="#1c0404" stroke-width="${bw+10}" stroke-linejoin="round" opacity=".55"`);
 let acc=0;for(const[c,km,,col]of D){const a=acc,b=acc+km*px;acc=b;s+=P(run(a,b),'none',`stroke="${col}" stroke-width="${bw}" stroke-linejoin="round"`);
  const sl=mix(col,'#2c0a0a',c==='India'?.72:.62);let q='';for(let l=a+7;l<b-3;l+=14){const[x,y,h]=at(l),nx=-Math.sin(h),ny=Math.cos(h);q+=`M${n2(x-nx*17)} ${n2(y-ny*17)}L${n2(x+nx*17)} ${n2(y+ny*17)}`;}s+=P(q,'none',`stroke="${sl}" stroke-width="5.5"`);
  for(const o of[-10.5,10.5])s+=P(run(a,b,o),'none','stroke="#fffaf0" stroke-width="3.4" stroke-linejoin="round"');}
 // the cuts between countries
 acc=0;D.forEach(([,km],i)=>{if(i){const[x,y,h]=at(acc),nx=-Math.sin(h),ny=Math.cos(h);s+=Ln(x-nx*(bw/2+5),y-ny*(bw/2+5),x+nx*(bw/2+5),y+ny*(bw/2+5),'#2c0a0a',9);}acc+=km*px;});
 const[ex,ey]=at(tot);for(const[X,Y]of[[ex-3,ey],[xl-8,y0]])s+=B(X,Y-bw/2-6,11,bw+12,'#fffaf0',3)+B(X,Y-6,11,12,'#d6263d');
 // key in the open corner: a small globe with its equator
 const gx=1124,gyy=ey+2,gr=29,gp=d3.geoPath(d3.geoOrthographic().rotate([-78,-12]).scale(gr).translate([gx,gyy]).clipAngle(90));s+=C(gx,gyy,gr,'#5a2320')+P(gp(geo('land110')),'#e7bab4')+P(gp(geo('india')),'#ffb703')+P(gp({type:'LineString',coordinates:d3.range(-20,181,5).map(v=>[v,0])}),'none','stroke="#fffaf0" stroke-width="3.5"')+T(gx+42,ey-5,'One row is one trip',{s:23,w:600})+T(gx+42,ey+24,'round the Earth',{s:23,w:600});
 // a train on each stretch carries the numbers
 D.forEach(([c,km,yr,col,row])=>{const y=y0+row*p,dir=row%2?-1:1,H=c==='India'?66:58,ind=c==='India',bg=ind?'#fffaf0':'#2a0808',ink=ind?'#2c0a0a':'#fffaf0',ed=ind?'#d98e00':'#5e1f1f',ts=[[c,ind?50:44,'serif'],[fmt(km)+' km',ind?50:44,'serif'],[`${(km/E).toFixed(2)} times round`,ind?28:26,'plex'],[String(yr),ind?28:26,'plex']],ws=ts.map(([t,z,f],i)=>width(t,z,f,f==='plex'?600:400)+(i===3?34:42)),loco=92,gap=9,Wd=d3.sum(ws)+gap*4+loco;
  let x=c==='Canada'?xl+34:720-Wd/2;const x0=x;const cars=ws.map((w,i)=>['c',w,ts[i]]);dir>0?cars.push(['l',loco]):cars.unshift(['l',loco]);
  s+=B(x+10,y-5,Wd-20,10,'#120303');cars.forEach(([t,w,q])=>{if(t==='l'){const g=dir>0?1:-1,X=dir>0?x:x+w;s+=G(`translate(${n2(X)} ${y}) scale(${g} 1)`,P(`M0 ${-H/2+3}q0 -3 3 -3h${w-34}q28 4 31 ${H/2-4}v8q-3 ${H/2-8} -31 ${H/2-4}h${-(w-34)}q-3 0 -3 -3z`,ind?'#ffb703':col,`stroke="${bg}" stroke-width="3"`)+P(`M${w-38} ${-H/2+9}q15 4 17 ${H/2-11}v4q-2 ${H/2-7} -17 ${H/2-11}l3 -9v${-H+36}z`,'#1c0404')+B(12,-H/2+13,w-62,H-26,bg,5,'opacity=".85"')+Ln(18,0,w-56,0,ind?'#ffb703':col,3));}
   else{s+=B(x,y-H/2,w,H,bg,9,`stroke="${ed}" stroke-width="2.5"`)+B(x+10,y-H/2+4.5,w-20,3,ind?'#ffb703':col,1.5)+B(x+10,y+H/2-7.5,w-20,3,ind?'#ffb703':col,1.5)+T(x+w/2,y+(q[2]==='serif'?q[1]*.31:q[1]*.35),q[0],{s:q[1],f:q[2],w:q[2]==='plex'?600:400,a:'middle',c:q[2]==='plex'?(ind?'#7a2a00':'#f1cfc9'):ink});}
   x+=w+gap;});});
 return s;}});
// ---------- 8. Ten runways lit to scale
K.poster({slug:'airport-runways',section:S,theme:'indigo',title:'2.16 lakh passengers use Delhi airport\nevery day, the most in India',deck:'Passengers in a year at the ten busiest airports of India, April 2025 to March 2026. Runway length follows the number. Each pair of side lights is 10 lakh passengers.',source:'Airports Authority of India traffic figures for 2025-26, via Wikipedia. Domestic and international passengers together.',
links:['https://en.wikipedia.org/wiki/List_of_busiest_airports_in_India'],draw:k=>{
 const D=[['Delhi','DEL',78701971],['Mumbai','BOM',55290095],['Bengaluru','BLR',44470035],['Hyderabad','HYD',30483885],['Chennai','MAA',23017324],['Kolkata','CCU',21102741],['Ahmedabad','AMD',13822287],['Kochi','COK',11302552],['Pune','PNQ',11005988],['Guwahati','GAU',6622784]];
 const pitch=1296/10,yb=k.bottom-124,w=74,sc=(yb-k.top-92)/78701971,u=1e6*sc;let s=`<defs>${rad('gw',[[0,'#fff3c9',.75],[.35,'#ffe08a',.28],[1,'#ffe08a',0]])}${rad('gy',[[0,'#fff3a8',.95],[.35,'#facc15',.4],[1,'#facc15',0]])}${lin('tar',[[0,'#343c68'],[1,'#272d52']])}</defs>`;
 // one jet, seen from above, nose up, 0,0 at the middle
 const jet=(x,y,c,z=1)=>G(`translate(${n2(x)} ${n2(y)}) scale(${z})`,P('M0 -46C5 -46 6.5 -36 6.5 -26V-12L46 14V21L6.5 9L5 34L17 43V48L0 44L-17 48V43L-5 34L-6.5 9L-46 21V14L-6.5 -12V-26C-6.5 -36 -5 -46 0 -46Z',c)+P('M-3.6 -35Q0 -40 3.6 -35L3 -30H-3Z','#131a45')+B(-22,-1,6,13,c,3)+B(16,-1,6,13,c,3)+C(-45,17.5,3.2,'#ff5a5f')+C(45,17.5,3.2,'#4ade80'));
 // the taxiway that feeds them all, with blue lights
 s+=B(0,yb+10,1440,18,'#242b52')+Ln(0,yb+19,1440,yb+19,'#facc15',2,'opacity=".7"');for(let x=9;x<1440;x+=27)s+=C(x,yb+10,2.6,'#4da3ff')+C(x,yb+28,2.6,'#4da3ff');
 D.forEach(([n,c,v],i)=>{const cx=72+pitch*(i+.5),h=v*sc,yt=yb-h,x=cx-w/2,hot=i===0;s+=B(cx-13,yb-1,26,14,'#242b52');
  s+=B(x-4,yt,w+8,h,'#4a5488')+B(x,yt,w,h,'url(#tar)');
  for(let j=0;j<6;j++)s+=B(x+8+j*((w-16-6)/5),yb-40,6,28,'#eef0ff',1);
  s+=T(cx,yb-54,c,{s:29,w:700,a:'middle',c:'#ffffff'});
  for(let y=yb-104;y>yt+30;y-=34)s+=B(cx-2,y-18,4,18,'#dfe3ff');
  if(h>200)for(const q of[-1,1])s+=B(cx+q*20-5,yb-158,10,30,'#dfe3ff',1);
  // side lights: one pair for every 10 lakh, a larger pair for every crore
  for(let m=1;m*1e6<=v;m++){const y=yb-m*u,b=m%10===0;for(const X of[x-2,x+w+2])s+=C(X,y,b?15:9,hot?'url(#gy)':'url(#gw)')+C(X,y,b?4.6:2.7,hot?'#facc15':'#fff6d8');}
  for(let j=0;j<6;j++)s+=C(x+7+j*(w-14)/5,yb-3,2.8,'#4ade80')+C(x+7+j*(w-14)/5,yt+4,2.8,'#ff5a5f');
  s+=jet(cx,yt-45,hot?'#facc15':'#ffffff',.86);
  s+=T(cx,yb+58,n,{s:23,w:600,a:'middle',c:hot?'#facc15':'#ffffff'})+T(cx,yb+99,(v/1e7).toFixed(2),{s:47,f:'serif',a:'middle',c:hot?'#facc15':'#ffffff'})+T(cx,yb+122,'crore',{s:21,a:'middle',c:hot?'#facc15':'#c0c2eb'});});
 // one day at Delhi, every full jet drawn. The flock fills the sky above the shorter runways
 const day=D[0][2]/365,N=Math.round(day/180),top=k.top+148,tops=D.map(d=>yb-d[2]*sc-104);
 const sky=st=>{const q=[];for(let y=top;y<yb;y+=st)for(let x=1360;x>206;x-=st)if(D.every((d,i)=>!(x>72+pitch*i-2&&x<72+pitch*(i+1)+6&&y>tops[i])))q.push([x,y]);return q;};
 // the widest spacing at which every jet still has a place, so the flock follows the runways to the end
 let st=26;while(sky(st).length<N)st-=.02;const spots=sky(st);
 const mini=(x,y)=>`<use href="#mj" x="${n2(x)}" y="${n2(y)}"/>`;s+=`<defs><path id="mj" transform="rotate(45) scale(.178)" d="M0 -46C5 -46 6.5 -36 6.5 -26V-12L46 14V21L6.5 9L5 34L17 43V48L0 44L-17 48V43L-5 34L-6.5 9L-46 21V14L-6.5 -12V-26C-6.5 -36 -5 -46 0 -46Z"/></defs>`;
 if(spots.length<N)throw new Error('sky holds '+spots.length+' of '+N);s+=`<g fill="#b79b32">${spots.slice(0,N).map(p=>mini(...p)).join('')}</g>`;
 s+=T(1368,k.top+54,'One day at Delhi airport',{s:62,f:'serif',a:'end',c:'#facc15'})+T(1368,k.top+100,`fills ${fmt(N)} jets of 180 seats. Each small jet is one of them.`,{s:27,a:'end',c:'#ffffff'});
 return s;}});
// ---------- 9. Every metro as one line, all to one scale
K.poster({slug:'metro-lines',section:S,theme:'lilac',title:'Delhi has 374 km of metro, a third\nof all the metro in India',deck:'Metro now running in 21 Indian cities, 1,134 km in all on 28 November 2026. Every line is drawn to one scale and each white dot marks 20 km.',source:'Wikipedia, Urban rail transit in India. Regional rail and monorail are left out.',
links:['https://en.wikipedia.org/wiki/Urban_rail_transit_in_India'],draw:k=>{
 const km={Delhi:374.47,Bengaluru:103.6,Mumbai:91.48,Kolkata:73.42,Hyderabad:69.2,Chennai:68.74,Ahmedabad:68.23,Pune:56.3,Nagpur:38.22,Noida:29.7,Kochi:28.12,Meerut:23.6,Lucknow:22.9,Indore:17.05,Kanpur:16,Gurugram:12.1,Jaipur:11.98,'Navi Mumbai':11.1,Bhopal:6.22,Patna:6.1,Agra:5.2};
 const xa=92,xb=1348,yt=k.top+20,ye=k.bottom-22,c=96,full=[[xa,yt],[xb-c,yt],[xb,yt+c],[xb,ye-c],[xb-c,ye],[xa,ye]],len=q=>d3.sum(q.slice(1),(p,i)=>Math.hypot(p[0]-q[i][0],p[1]-q[i][1])),u=len(full)/km.Delhi;let s='';
 // cut a path at an exact length, and give back the points at every 20 km
 const cut=(q,L)=>{const o=[q[0]],dots=[];let done=0,nx=20*u;for(let i=1;i<q.length;i++){const[a,b]=[q[i-1],q[i]],d=Math.hypot(b[0]-a[0],b[1]-a[1]);while(nx<=done+d+1e-6&&nx<L-14){const t=(nx-done)/d;dots.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);nx+=20*u;}if(done+d>=L-1e-6){const t=(L-done)/d;o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);return{o,dots};}o.push(b);done+=d;}throw new Error('path too short');};
 const draw=(n,q,col,w)=>{const{o,dots}=cut(q,km[n]*u),d='M'+o.map(p=>n2(p[0])+' '+n2(p[1])).join('L'),r=w*.72;s+=P(d,'none',`stroke="#ffffff" stroke-width="${w+7}" stroke-linejoin="round" stroke-linecap="round"`)+P(d,'none',`stroke="${col}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`)+dots.map(p=>C(p[0],p[1],w*.26,'#ffffff')).join('')+[o[0],o.at(-1)].map(p=>C(p[0],p[1],r,'#ffffff',`stroke="${col}" stroke-width="${n2(w*.3)}"`)).join('');return o.at(-1);};
 draw('Delhi',full,'#f72585',30);
 s+=T(xa+6,yt+138,'Delhi',{s:128,f:'serif',c:'#d6126e'})+T(xa+6+width('Delhi',128,'serif')+26,yt+138,'374 km',{s:128,f:'serif',c:'#d6126e'});
 const cols=['#5a189a','#ff8600','#4361ee','#0f8f83','#c9184a','#2d6a4f','#a35a00'],x0=150,j=36,jx=430,y0=yt+248,py=108;
 const main=['Bengaluru','Mumbai','Kolkata','Hyderabad','Chennai','Ahmedabad','Pune'],side={Kolkata:['Nagpur'],Hyderabad:['Noida'],Chennai:['Kochi'],Ahmedabad:['Meerut'],Pune:['Lucknow']};
 const lab=(n,x,y,z=34)=>T(x,y,n,{s:z,f:'serif'})+T(x+width(n,z,'serif')+11,y,Math.round(km[n])+' km',{s:24,w:600,c:'#5a5178'});
 main.forEach((n,i)=>{const y=y0+i*py,e=draw(n,[[x0,y],[jx,y],[jx+j,y+j],[1300,y+j]],cols[i],20);s+=lab(n,x0-8,y-25,40);
  let x=904;for(const m of side[n]||[]){draw(m,[[x,y+j],[1300,y+j]],cols[(i+3)%7],16);s+=lab(m,x-8,y+j-23,34);x+=km[m]*u+62;}});
 // the short ones share a row
 const small=['Indore','Kanpur','Gurugram','Jaipur','Navi Mumbai','Bhopal','Patna','Agra'],ws=small.map(n=>Math.max(km[n]*u+16,width(n,32,'serif')-6)),gp=(1268-x0-d3.sum(ws))/(small.length-1),ys=y0+7*py+j+34;let x=x0;
 small.forEach((n,i)=>{draw(n,[[x,ys],[x+400,ys]],cols[(i+1)%7],16);s+=T(x-8,ys-53,n,{s:32,f:'serif'})+T(x-8,ys-24,Math.round(km[n])+' km',{s:24,w:600,c:'#5a5178'});x+=ws[i]+gp;});
 return s;}});
// ---------- 10. A house where every room is a country
K.poster({slug:'electricity-fans',section:S,theme:'cobalt',title:'One Indian\'s electricity runs 2 ceiling fans.\nOne American\'s runs 20',deck:'Electricity made per person in 2025, in units of 1 kWh, shown as 75 watt ceiling fans that run all year without a stop. Room size follows the number of fans.',source:'Ember and Energy Institute, via Our World in Data, electricity generation per person, 2025. Fans worked out by SankhyaIQ.',
links:['https://ourworldindata.org/grapher/per-capita-electricity-generation'],draw:k=>{
 const kwh={Iceland:48423.5,Norway:28598.236,Canada:16259.486,USA:13014.986,'South Korea':12090.106,Japan:8365.808,China:7473.617,Germany:5952.6562,UK:4202.795,Brazil:3526.7214,India:1421.9886},one=.075*8760,N=Object.fromEntries(Object.entries(kwh).map(([a,b])=>[a,b/one]));
 const t=9,cor=86,x0=72,y0=k.top+t/2,H=k.bottom-y0-t/2,W=1296,Wc=1050,line='#ffffff';let s='';
 // heights of the three rows of rooms for a given room per fan (a), so that every room has the same space for each fan
 const lay=a=>{const inA=W-3*t,inB=W-4*t,inC=Wc-6*t,hA=(N.Iceland+N.Norway)*a/inA,hB=(N.Canada+N.USA+N['South Korea'])*a/inB;let lo=30,hi=900;for(let i=0;i<50;i++){const h=(lo+hi)/2,w=['Japan','China','Germany','UK'].reduce((q,n)=>q+N[n]*a/h,0)+(N.Brazil+N.India)*a/(h-t);w>inC?lo=h:hi=h;}return[hA,hB,hi];};
 let lo=1000,hi=9000;for(let i=0;i<60;i++){const a=(lo+hi)/2,h=d3.sum(lay(a))+3*cor+4*t;h<H?lo=a:hi=a;}const a=lo,[hA,hB,hC]=lay(a);
 // blueprint paper
 for(let x=0;x<=1440;x+=36)s+=Ln(x,k.top-34,x,1660,'#ffffff',1,'opacity=".07"');for(let y=k.top-34;y<=1660;y+=36)s+=Ln(0,y,1440,y,'#ffffff',1,'opacity=".07"');
 // every fan has the same size. A part fan is cut to its part of the width
 const fr=27.4,fan=(x,y,ang,c,f=1)=>{const b=[0,120,240].map(q=>`<path transform="rotate(${q})" d="M-3.2 -6L-7.6 -26.5Q-6.8 -30 0 -30Q7.6 -30 6 -25L3.2 -6Z"/>`).join(''),id='pf'+Math.round(x)+'_'+Math.round(y),cl=f<1?`<clipPath id="${id}"><rect x="-32" y="-34" width="${n2(2+60*f)}" height="68"/></clipPath>`:'';
  return cl+G(`translate(${n2(x)} ${n2(y)}) scale(${n2(fr/30)})`,`<g ${f<1?`clip-path="url(#${id})"`:''}><circle r="30.5" fill="none" stroke="${c}" stroke-width="1.6" opacity=".4"/><g fill="${c}"><g transform="rotate(${ang})">${b}</g><circle r="7.5"/></g><circle r="3" fill="#1238b4"/></g>`);};
 const door=(x,y,big)=>B(x,y-t/2-1,big?46:34,t+2,'#1238b4')+(big?Ln(x+1.5,y-t/2,x+1.5,y-46,line,3)+P(`M${n2(x+1.5)} ${n2(y-46)}A46 46 0 0 1 ${n2(x+46)} ${n2(y-t/2)}`,'none',`stroke="${line}" stroke-width="1.8" stroke-dasharray="2 5" stroke-linecap="round"`):'');
 // a room: x,y,w,h is the space inside the walls
 const room=(n,x,y,w,h,o={})=>{const c=o.c||'#dce7ff',v=N[n],hot=n==='India';s+=B(x-t/2,y-t/2,w+t,h+t,hot?'#0a1f6b':'#0f33a8',0,`stroke="${line}" stroke-width="${t}"`);
  const rows=Math.max(1,Math.round(h/Math.sqrt(a))),full=Math.floor(v),part=v-full;const per=Array(rows).fill(Math.floor(v/rows));let left=full-d3.sum(per);for(let i=0;left>0;i=(i+1)%Math.max(1,rows-(rows>1?1:0)),left--)per[i]++;
  let i=0;per.forEach((q,ri)=>{const lastRow=ri===rows-1,un=q+(lastRow?part:0),cw=w/un,yy=y+h*(ri+.5)/rows;for(let j=0;j<q;j++){s+=fan(x+cw*(j+.5),yy,(i*47+n.length*13)%120,c);i++;}if(lastRow&&part>.02)s+=fan(x+cw*q+(cw-2*fr)/2*part+fr,yy,(i*47+n.length*13)%120,c,part);});
  if(!o.mute){const z=o.z||46;s+=T(x+4,y-44,n,{s:z,f:'serif'})+T(x+4+width(n,z,'serif')+12,y-44,Math.round(v),{s:z,f:'serif',c:'#ffd60a'})+T(x+5,y-17,`${fmt(kwh[n])} units`,{s:21,w:500,c:'#d3e0ff'})+door(w>200?x+w-54:x+w-42,y-t/2,w>200);}};
 // walls of the whole house, L shaped
 const yA=y0+cor+t,yB=yA+hA+cor+t,yC=yB+hB+cor+t,bot=yC+hC;s+=P(`M${x0+t/2} ${y0}H${x0+W-t/2}V${n2(yB+hB+t/2)}H${x0+Wc-t/2}V${n2(bot+t/2)}H${x0+t/2}Z`,'#1238b4',`stroke="${line}" stroke-width="${t}"`);
 let x=x0+t;for(const n of['Iceland','Norway']){const w=N[n]*a/hA;room(n,x,yA,w,hA,{z:56});x+=w+t;}
 x=x0+t;for(const n of['Canada','USA','South Korea']){const w=N[n]*a/hB;room(n,x,yB,w,hB);x+=w+t;}
 x=x0+t;for(const n of['Japan','China','Germany','UK']){const w=N[n]*a/hC;room(n,x,yC,w,hC,{z:n==='Germany'?40:42});x+=w+t;}
 const wl=(N.Brazil+N.India)*a/(hC-t),hB2=N.Brazil*a/wl,hI=N.India*a/wl;room('Brazil',x,yC,wl,hB2,{z:42});room('India',x,yC+hB2+t,wl,hI,{c:'#ffd60a',mute:1});
 // India, named outside its small room
 const ix=x0+Wc+26;s+=T(ix-2,bot-116,'India',{s:112,f:'serif',c:'#ffd60a'})+T(ix,bot-48,'2 fans',{s:64,f:'serif',c:'#ffd60a'})+T(ix+1,bot-8,'1,422 units',{s:26,w:600});
 return s;}});
