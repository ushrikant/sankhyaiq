const K=require('../kit'),fs=require('fs'),{T,C,B,P,Ln,G,arc,polar,d3,geo,rad,lin,fmt,inr,para}=K;
const D=n=>JSON.parse(fs.readFileSync(`${__dirname}/../data/maps-and-geography-${n}.json`)),S='maps-and-geography',r1=v=>v.toFixed(1);
const tag=(x,y,name,val,o={})=>T(x,y,name,{s:o.s||27,w:600,a:o.a,c:o.c||'#fff',halo:o.halo,hw:7})+T(x,y+(o.dy||31),val,{s:o.vs||25,w:500,a:o.a,c:o.vc||o.c||'#fff',halo:o.halo,hw:7});
// the official outline without the small creeks and lakes inside it
const INDIA=()=>{const g=geo('india').geometry;return{type:'MultiPolygon',coordinates:g.coordinates.map(p=>[p[0]])};};
// ---------- 1. The world drawn only by its airports
K.poster({slug:'world-by-airports',section:S,theme:'charcoal',title:'28,423 airports are enough\nto draw the whole world',deck:'Each dot is one airport or airstrip. Nothing else is drawn. The open list takes in every size of airfield and is fullest for the United States.',source:'airportsdata, open list of airports, December 2026. Each circle is half of the Earth at true area, centred on the Equator at 79° East and 101° West.',
links:['https://pypi.org/project/airportsdata/'],draw:k=>{const a=D('airports'),R=374,A=[72+R,k.top+R-6],Z=[1368-R,k.bottom-R+4],N=22,rnd=d3.randomLcg(.42);let s=`<defs>${rad('ball',[[0,'#323c63'],[.7,'#20273f'],[1,'#151a2b']])}</defs>`;const cnt={};
 const side=(lon,[cx,cy])=>{const pr=d3.geoAzimuthalEqualArea().rotate([-lon,0]).scale(R/Math.SQRT2).translate([cx,cy]);const w=Array.from({length:N},()=>[]),i=[];let n=0;for(const[la,lo,c]of a){if(d3.geoDistance([lo,la],[lon,0])>Math.PI/2)continue;n++;const[x,y]=pr([lo,la]);(c==='IN'?i:w[Math.floor(rnd()*N)]).push(`M${r1(x)} ${r1(y)}h0`);cnt[c]=(cnt[c]||0)+1;}
  s+=C(cx,cy,R,'url(#ball)','stroke="#4a5788" stroke-width="1.6"');const d=w.map(q=>q.join(''));s+=`<g fill="none" stroke-linecap="round" style="mix-blend-mode:screen">`+P(d.join(''),'none','stroke="#ff8a1e" stroke-width="10" opacity=".07"')+d.map(q=>P(q,'none','stroke="#ff9a2b" stroke-width="4.4" opacity=".2" style="mix-blend-mode:screen"')).join('')+d.map(q=>P(q,'none','stroke="#ffc64a" stroke-width="2.1" opacity=".8" style="mix-blend-mode:screen"')).join('')+'</g>';
  if(i.length){const e=i.join('');for(const[z,o]of[[15,.18],[8,.55],[3.8,1]])s+=P(e,'none',`stroke="${z<4?'#ffffff':'#ff3d5e'}" stroke-width="${z}" stroke-linecap="round" opacity="${o}"`);}return n;};
 const n=side(79,A),f=side(-101,Z);console.log(n,f,Math.round(f/(n+f)*1000)/10,cnt.IN,cnt.US,cnt.BR,cnt.AU);
 s+=T(1368,k.top+104,fmt(n),{s:136,f:'serif',a:'end'})+T(1368,k.top+158,'airports on India’s half of the Earth',{s:28,a:'end',c:k.soft});
 s+=T(72,k.bottom-104,fmt(f),{s:136,f:'serif'})+T(72,k.bottom-50,'airports on the opposite half',{s:28,c:k.soft});
 s+=T(394,k.top+312,'India',{s:46,f:'serif',a:'end',c:'#fff'})+T(394,k.top+346,fmt(cnt.IN),{s:27,w:600,a:'end',c:'#ff8b9d'});
 s+=tag(568,k.top+492,'Australia',fmt(cnt.AU),{a:'end',vc:'#ffca3a'});
 s+=tag(890,Z[1]-198,'United States',fmt(cnt.US),{a:'end',vc:'#ffca3a'})+tag(1062,Z[1]+44,'Brazil',fmt(cnt.BR),{a:'end',vc:'#ffca3a'});
 return s;}});
// ---------- 2. India laid over Europe at true size
K.poster({slug:'india-over-europe',section:S,theme:'sky',title:'India laid over Europe runs\n3,214 km, from Norway to Malta',deck:'India’s official outline moved north until New Delhi sits on Copenhagen. Both maps are at one scale and at true area.',source:'DataMeet for India’s official outline, Natural Earth for Europe and GeoNames for cities. City distances worked out by SankhyaIQ along the Earth’s surface.',
links:['https://www.naturalearthdata.com/','https://www.geonames.org/','https://github.com/datameet/maps'],draw:k=>{const e=D('eu'),KM=2.86,cx=705,cy=k.top+606,sc=6371.0088/KM,ink='#3b1200',blue='#0b3f86';const eu=d3.geoAzimuthalEqualArea().rotate([-e.ce[0],-e.ce[1]]).scale(sc).translate([cx,cy]).clipExtent([[0,k.top-40],[1440,1674]]),ip=d3.geoAzimuthalEqualArea().rotate([-e.ci[0],-e.ci[1]]).scale(sc).translate([cx,cy]);
 const land=d3.geoPath(eu).digits(1)(geo('land50')),ind=d3.geoPath(ip).digits(1)(INDIA());
 let s=`<defs>${lin('fy',[[0,'#000'],[.02,'#000'],[.13,'#fff'],[.9,'#fff'],[1,'#000']])}<mask id="mx"><rect x="0" y="${k.top-34}" width="1440" height="${1674-k.top+34}" fill="url(#fy)"/></mask>${lin('sun',[[0,'#ffb938'],[1,'#ff7d1f']],70)}<clipPath id="ci"><path d="${ind}"/></clipPath></defs>`;
 s+=`<g mask="url(#mx)">${P(land,'#a6c9e8')}</g>`+P(ind,'#0b2f5c','opacity=".16" transform="translate(7 12)"')+P(ind,'url(#sun)','opacity=".94"')+`<g clip-path="url(#ci)">${P(land,'none','stroke="#fff6df" stroke-width="2.2" stroke-linejoin="round" opacity=".9"')}</g>`+P(ind,'none','stroke="#b93a06" stroke-width="2.6" stroke-linejoin="round"');
 const I=n=>ip(e.IN[n]),E=n=>eu(e.EU[n]);
 // distances from New Delhi
 for(const[b,km,t,side]of[['Mumbai','1,146 km',.52,1],['Kolkata','1,305 km',.78,1],['Chennai','1,749 km',.33,1],['Srinagar','648 km',.47,1]]){const p=I('New Delhi'),q=I(b);let g=Math.atan2(q[1]-p[1],q[0]-p[0])*180/Math.PI;if(g>90)g-=180;if(g<-90)g+=180;const n=g*Math.PI/180,o=side>0?11:27;s+=Ln(...p,...q,ink,2.8,'stroke-dasharray="1 8" stroke-linecap="round"')+T(p[0]*(1-t)+q[0]*t+Math.sin(n)*o*side,p[1]*(1-t)+q[1]*t-Math.cos(n)*o*side,km,{s:24,w:600,a:'middle',c:ink,r:g});}
 const EL={London:[-12,-6,'end'],Paris:[-34,17,'end'],Madrid:[13,8],Rome:[12,8],Berlin:[12,8],Vienna:[12,8],Warsaw:[0,31,'middle'],Kyiv:[22,31,'middle'],Moscow:[-13,8,'end'],Oslo:[12,8],Stockholm:[13,8],Helsinki:[13,-6],Athens:[13,8],Istanbul:[-10,-14,'end'],Bucharest:[13,8],Dublin:[-13,8,'end'],Tunis:[-12,24,'end'],Geneva:[-13,2,'end'],Valletta:[14,3]};
 for(const n in EL){const[x,y]=E(n),[a,b,an]=EL[n];s+=C(x,y,5,blue)+T(x+a,y+b,n==='Valletta'?'Malta':n,{s:24,w:500,a:an,c:blue});}
 const IL={'New Delhi':[-16,-5,'end'],Mumbai:[17,22],Kolkata:[-16,36,'end'],Chennai:[17,12],Srinagar:[16,-4],Guwahati:[13,18],Kanyakumari:[17,20]};
 for(const n in IL){const[x,y]=I(n),[a,b,an]=IL[n];s+=C(x,y,8.5,'#fff',`stroke="${ink}" stroke-width="4"`)+T(x+a,y+b,n,{s:n==='Guwahati'?30:n==='New Delhi'?34:36,f:'serif',a:an,c:ink,...(n==='New Delhi'?{halo:'#fbab36',hw:6}:{})});}
 s+=T(I('New Delhi')[0]-16,I('New Delhi')[1]+25,'on Copenhagen',{s:21.5,w:500,a:'end',c:blue,halo:'#faa835',hw:6});
 return s;}});
// ---------- 3. India drawn only by its rivers
K.poster({slug:'rivers-only',section:S,theme:'teal',title:'Two great rivers rise within 140 km of\neach other and end 2,300 km apart',deck:'India and its neighbourhood drawn only by rivers. A line grows thicker as more river joins it. The Indus is in gold and the Brahmaputra in pink.',source:'Natural Earth rivers at 1:10 million. Distances measured by SankhyaIQ on the same map, in a straight line over the Earth’s surface.',
links:['https://www.naturalearthdata.com/'],draw:k=>{const pr=d3.geoAzimuthalEqualArea().rotate([-81.4,-23.2]).scale(6371.0088/2.52).translate([k.cx,k.cy-2]),V=D('rivers'),col={other:'#54808f',pen:'#1fe0ab',ganga:'#4cc9f0',brahma:'#ff5f80',indus:'#ffd166'},core={other:'#6f9dac',pen:'#b9ffe9',ganga:'#c9f3ff',brahma:'#ffd9e0',indus:'#fff6dc'},y0=k.top-26,y1=1664;
 let s=`<defs>${lin('fade',[[0,'#000'],[.05,'#fff'],[.95,'#fff'],[1,'#000']])}${lin('fadx',[[0,'#000'],[.05,'#fff'],[.95,'#fff'],[1,'#000']],0)}<mask id="my"><rect x="0" y="${y0}" width="1440" height="${y1-y0}" fill="url(#fade)"/></mask><mask id="mx3"><rect x="0" y="${y0}" width="1440" height="${y1-y0}" fill="url(#fadx)"/></mask><filter id="b1" filterUnits="userSpaceOnUse" x="0" y="0" width="1440" height="1800"><feGaussianBlur stdDeviation="13"/></filter><filter id="b2" filterUnits="userSpaceOnUse" x="0" y="0" width="1440" height="1800"><feGaussianBlur stdDeviation="4"/></filter></defs>`;
 const W=(sys,u)=>{const b=sys==='other'?1.5+.04*Math.sqrt(u):sys==='pen'?2.8+.105*Math.sqrt(u):2.3+.088*Math.sqrt(Math.min(u,9000));return Math.max(1.6,Math.round(b*2)/2);};
 const draw=(sys)=>{const g={};for(const[a,b,c,d,u]of V.segs[sys]){if(a>92&&a<94.3&&b<14.5)continue;const p=pr([a,b]),q=pr([c,d]);if((p[0]<0&&q[0]<0)||(p[0]>1440&&q[0]>1440)||(p[1]<y0&&q[1]<y0)||(p[1]>y1&&q[1]>y1))continue;(g[W(sys,u)]??=[]).push(`M${r1(p[0])} ${r1(p[1])}L${r1(q[0])} ${r1(q[1])}`);}return Object.entries(g).map(([w,l])=>[+w,l.join('')]);};
 const paint=(g,c,f,x='')=>`<g fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" ${x}>`+g.map(([w,d])=>P(d,'none',`stroke-width="${r1(f(w))}"`)).join('')+'</g>';
 s+='<g mask="url(#my)"><g mask="url(#mx3)">';
 for(const y of['other','pen','ganga','brahma','indus']){const g=draw(y);if(y==='other'){s+=paint(g,col[y],w=>w);continue;}const hero=y==='brahma'||y==='indus';s+=paint(g,col[y],w=>w*(hero?4.2:2.6)+6,`filter="url(#b1)" opacity="${hero?.62:.36}"`)+paint(g,col[y],w=>w*1.5+3,`filter="url(#b2)" opacity="${hero?.95:.6}"`)+paint(g,col[y],w=>w)+paint(g.filter(([w])=>w>4),core[y],w=>w*.34,'opacity=".95"');}
 s+='</g></g>';
 const hl={halo:'#052c3b',hw:9},gold='#ffe09a',pink='#ffb3c2',aqua='#bfeeff',mint='#a8f7df',grey='#9fbcc8';
 // names of the great rivers beside their mouths, as on a sea chart
 for(const[n,x,y,a]of[['Narmada',366,1118,'end'],['Tapi',349,1156,'end'],['Mahanadi',934,1197],['Godavari',777,1353],['Krishna',711,1391],['Kaveri',667,1611]])s+=T(x,y,n,{s:42,f:'serif',a,c:mint,...hl});
 for(const[n,x,y,a]of[['Mahi',361,1084,'end'],['Penner',680,1443],['Palar',680,1532],['Tungabhadra',452,1452,'end'],['Brahmani',964,1160]])s+=T(x,y,n,{s:23,a,c:mint,...hl});
 s+=T(228,944,'Indus',{s:84,f:'serif',c:gold,...hl})+T(1080,742,'Brahmaputra',{s:66,f:'serif',a:'middle',c:pink,...hl})+T(912,1010,'Ganga',{s:54,f:'serif',a:'middle',c:aqua,...hl})+T(540,812,'Yamuna',{s:38,f:'serif',a:'end',c:aqua,...hl});
 for(const[n,x,y,a]of[['Chambal',466,1012,'end'],['Betwa',612,1018],['Son',772,1022],['Gandak',853,886],['Kosi',897,846]])s+=T(x,y,n,{s:23,a,c:aqua,...hl});
 s+=T(786,886,'Ghaghara',{s:23,a:'middle',c:aqua,r:17,...hl})+T(1008,838,'Teesta',{s:23,a:'middle',c:pink,...hl});
 for(const[n,x,y,a]of[['Sutlej',470,760],['Jhelum',436,536]])s+=T(x,y,n,{s:23,a,c:gold,...hl});
 for(const[n,x,y,a]of[['Irrawaddy',1306,1376,'middle'],['Salween',1398,1340,'end'],['Yangtze',1080,586],['Helmand',72,644]])s+=T(x,y,n,{s:22,a,c:grey,...hl});
 // the two sources and the two mouths
 const q=[V.indus[0],V.brahma[0],V.indus[1],V.brahma[1]].map(p=>pr(p));q.forEach((p,i)=>s+=C(...p,13,'none',`stroke="#fff" stroke-width="3.4"`)+C(...p,4.6,'#fff'));
 s+=Ln(q[0][0]+9,q[0][1]-10,792,612,'#fff',2)+Ln(q[1][0]+3,q[1][1]-13,800,612,'#fff',2)+T(796,564,'Both rise here,',{s:27,w:600,a:'middle',c:'#fff',...hl})+T(796,597,'136 km apart',{s:27,w:600,a:'middle',c:'#fff',...hl});
 s+=T(1082,1452,'2,292 km',{s:102,f:'serif',a:'middle',c:'#fff'})+T(1082,1498,'from mouth to mouth',{s:30,a:'middle',c:k.soft});
 s+=T(206,1290,'Arabian Sea',{s:40,f:'serif',a:'middle',c:'#5f93a6'})+T(1082,1290,'Bay of Bengal',{s:40,f:'serif',a:'middle',c:'#5f93a6'});
 return s;}});
// ---------- 4. What Indian town names end in
K.poster({slug:'town-name-endings',section:S,theme:'lilac',title:'One Indian town in every 13\nhas a name that ends in pur',deck:'Each dot is a town or large village with that ending, out of 7,094 listed. Pur means a city, nagar a town, garh a fort and gaon a village.',source:'GeoNames, places in India with 500 people or more, December 2026. Spellings such as palle, pettai and vadi are counted with their family. Outline by DataMeet.',
links:['https://www.geonames.org/','https://en.wikipedia.org/wiki/Place_names_in_India','https://github.com/datameet/maps'],draw:k=>{const V=D('towns'),I=INDIA(),cw=k.w/4,y0=k.top-6,ch=(k.bottom-y0+8)/4;let s='';
 const map=(x,y,h,pts,c,r,all)=>{const pr=d3.geoAzimuthalEqualArea().rotate([-80,-22.6]).fitExtent([[x,y],[x+h*.913,y+h]],I),path=d3.geoPath(pr).digits(1);let q=P(path(I),'#ffffff','stroke="#cfc3f3" stroke-width="1.4" stroke-linejoin="round"');if(all)q+=P(all.map(p=>{const[a,b]=pr(p);return`M${r1(a)} ${r1(b)}h0`;}).join(''),'none','stroke="#d8cdf6" stroke-width="3.2" stroke-linecap="round"');
  const d=pts.map(p=>{const[a,b]=pr(p);return`M${r1(a)} ${r1(b)}h0`;}).join('');return q+P(d,'none',`stroke="#ffffff" stroke-width="${r*2+2.4}" stroke-linecap="round" opacity=".75"`)+P(d,'none',`stroke="${c}" stroke-width="${r*2}" stroke-linecap="round" opacity=".9"`);};
 // the big one, then twelve more
 const hh=ch*2-26;s+=map(k.L,y0+4,hh,V.e.pur.pts,'#5a189a',5,V.all)+T(k.L+362,y0+hh-150,'pur',{s:236,f:'serif',c:'#5a189a'})+T(k.L+490,y0+hh-88,'537 places',{s:32,w:600,c:k.ink})+T(k.L+490,y0+hh-52,'7.6% of all',{s:26,c:k.soft});
 const o=['nagar','garh','gaon','puram','patti','abad','pet','ganj','palli','palayam','wadi','halli'],col=['#3a56e8','#c9184a','#d2600a','#0b7a75','#2d6a4f','#9d0b6b','#a8500a','#d0125f','#1d5fa8','#3f7a35','#c2410c','#6d28d9'];
 o.forEach((n,i)=>{const c=i<4?2+i%2:(i-4)%4,r=i<4?Math.floor(i/2):2+Math.floor((i-4)/4),x=k.L+c*cw+(c>1&&i<4?6:0),y=y0+r*ch,e=V.e[n],h=ch-24,rx=k.L+(c+1)*cw-6,nw=K.width(String(e.n),27,'plex',600);s+=map(x,y+12,h,e.pts,col[i],3.7)+T(rx,y+40,String(e.n),{s:27,w:600,a:'end',c:k.ink})+T(rx-nw-10,y+40,n,{s:56,f:'serif',a:'end',c:col[i]})+T(rx,y+72,`${e.top[0][1]} in ${e.top[0][0]}`,{s:20,a:'end',c:k.soft});});
 return s;}});
// ---------- 5. Daylight through the year
K.poster({slug:'daylight-rings',section:S,theme:'amber',title:'Twice a year all of India gets the\nsame 12 hours 6 minutes of daylight',deck:'Each ray is one day of 2027. It points out when the time from sunrise to sunset is more than 12 hours and in when it is less.',source:'Calculated by SankhyaIQ with the PyEphem astronomy library, by the almanac rule for sunrise and sunset at sea level.',
links:['https://rhodesmill.org/pyephem/'],draw:k=>{const V=D('daylight').H,N=['Srinagar','New Delhi','Mumbai','Chennai','Kanyakumari'],hot=['#6d0230','#c3102f','#f0601c','#ffb58a','#fff6dc'],cold=['#0b1d4f','#1d4fa3','#3f8fd2','#9bd0f2','#eef9ff'],cx=720,R=366,z=80,cy=k.top+16+R+z*2.44,A=i=>(i-171)*360/365,ink=k.ink;let s=`<defs>${rad('face',[[0,'#fff7d6'],[.75,'#ffe79a'],[1,'#ffd75e']])}</defs>`;
 s+=C(cx,cy,R,'url(#face)');
 for(let i=0;i<365;i++)N.forEach((c,j)=>{const h=V[c][i]-12;if(Math.abs(h)<.004)return;s+=arc(cx,cy,R+Math.min(0,h*z),R+Math.max(0,h*z),A(i)-.38,A(i)+.38,{fill:h>0?hot[j]:cold[j]});});
 s+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${ink}" stroke-width="3.5"/>`;
 // hour lines, only where they are of use
 const ringArc=(h,a0,a1)=>{const p=d3.range(a0,a1+.1,1).map(a=>polar(cx,cy,R+(h-12)*z,a).map(r1).join(' '));return P('M'+p.join('L'),'none',`stroke="${ink}" stroke-width="2" stroke-dasharray="1 8" stroke-linecap="round" opacity=".7"`);};
 for(const[h,a]of[[13,74],[14,52]]){s+=ringArc(h,-a,a);for(const q of[-a-5.4,a+5.4]){const[x,y]=polar(cx,cy,R+(h-12)*z,q);s+=T(x,y+8,h+' h',{s:23,w:600,a:'middle',c:ink});}}
 for(const[h,a]of[[11,111],[10,135]]){s+=ringArc(h,a,360-a);for(const q of[a-5.5,360-a+5.5]){const[x,y]=polar(cx,cy,R+(h-12)*z,q);s+=T(x,y+8,h+' h',{s:23,w:600,a:'middle',c:ink});}}
 // months sit on the quiet side of the ring
 const M='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),L=[31,28,31,30,31,30,31,31,30,31,30,31];let t=0;M.forEach((m,i)=>{const a=A(t+L[i]/2),out=(i<2||i>8);const[x,y]=polar(cx,cy,out?R+34:R-34,a);s+=T(x,y+9,m,{s:26,w:600,a:'middle',c:ink});t+=L[i];});
 // the two days when all the rays are equal
 s+=T(cx,cy-92,'12 h 6 min',{s:138,f:'serif',a:'middle',c:ink})+T(cx,cy-38,'in all five cities on 20 March',{s:30,w:500,a:'middle',c:ink})+T(cx,cy+2,'and again on 24 September',{s:30,w:500,a:'middle',c:ink});
 for(const[i,n,d,an]of[[78,'20 March',-1,'end'],[266,'24 September',1,'start']]){const[x,y]=polar(cx,cy,R+4,A(i));s+=C(x,y,11,'#fff',`stroke="${ink}" stroke-width="4.5"`)+T(x+d*28,y+22,n,{s:30,f:'plex',w:600,a:an,c:ink});}
 // longest and shortest day in each city
 const x0=k.L,x1=292,dx=(k.R-x1)/5,y1=1540,mm=h=>{const m=Math.round(h*60);return`${Math.floor(m/60)} h ${m%60} min`;};s+=T(x0,y1+48,'21 June',{s:27,w:600,c:ink})+T(x0,y1+96,'22 December',{s:27,w:600,c:ink})+Ln(x0,y1+62,k.R,y1+62,'#231200',1.2,'opacity=".3"');
 N.forEach((c,j)=>{const x=x1+j*dx;s+=T(x,y1,c,{s:41,f:'serif',c:ink});[[171,hot[j],48],[355,cold[j],96]].forEach(([d,q,v])=>s+=B(x,y1+v-22,24,24,q,5,`stroke="${ink}" stroke-width="1.6"`)+T(x+34,y1+v,mm(V[c][d]),{s:27,w:500,c:ink}));});
 return s;}});
// ---------- 6. The largest lakes at one scale
K.poster({slug:'lakes-one-scale',section:S,theme:'tan',title:'The largest lake on Earth is more than\n100 times the size of Goa',deck:'The 15 largest lakes, all drawn at one scale with north at the top. Areas are in square km and were measured on the shapes shown here.',source:'Natural Earth for lakes and DataMeet for Goa and Delhi. Areas measured by SankhyaIQ. Ranking checked with the Wikipedia list of lakes by area.',
links:['https://www.naturalearthdata.com/','https://en.wikipedia.org/wiki/List_of_lakes_by_area','https://github.com/datameet/maps'],draw:k=>{const V=D('lakedraw'),x0=k.L,y0=k.top+8,sea='#17606b',ink=k.ink;let s=`<defs>${lin('lk',[[0,'#1f7a85'],[1,'#0f4754']],70)}</defs>`;
 const num=v=>fmt(Math.round(v/100)*100);
 for(const[n,v]of Object.entries(V.l)){if(v.x==null)continue;const x=x0+v.x,y=y0+v.y;s+=G(`translate(${r1(x)} ${r1(y)})`,P(v.d,'url(#lk)',`fill-rule="evenodd" stroke="#0b3a45" stroke-width="1.6"`)+v.w.map((q,i)=>P(q,'none',`stroke="#bfe6e2" stroke-width="1.15" opacity="${(.62-.055*i).toFixed(2)}"`)).join(''));
  if(v.lab)s+=T(x0+v.lab[0],y0+v.lab[1]+30,n,{s:36,f:'serif',a:'middle',c:ink})+T(x0+v.lab[0],y0+v.lab[1]+57,num(v.km2),{s:23,w:500,a:'middle',c:k.soft});}
 const hw={halo:'#19636f',hw:12};
 for(const[n,x,y,z]of[['Caspian Sea',614,718,57],['Superior',404,1548,50],['Victoria',1026,632,50]])s+=T(x,y,n,{s:z,f:'serif',a:'middle',c:'#fff',...hw})+T(x,y+36,num(V.l[n].km2),{s:z>52?28:26,w:500,a:'middle',c:'#e3f6f3',...hw});
 for(const[n,x,y,lx]of[['Goa',554,1366,594],['Delhi',702,1366,734]])s+=G(`translate(${x} ${y})`,P(V.l[n].d,'#ff8a1f','fill-rule="evenodd" stroke="#fff3df" stroke-width="2.4" stroke-linejoin="round"'))+T(lx,y+2,n,{s:42,f:'serif',c:'#fff',...hw})+T(lx,y+33,num(V.l[n].km2),{s:25,w:500,c:'#ffd9ae',...hw});
 return s;}});
// ---------- 7. The 14 peaks above 8,000 m
K.poster({slug:'eight-thousanders',section:S,theme:'plum',title:'All 14 peaks above 8,000 metres were\nfirst climbed between 1950 and 1964',deck:'Peaks in the order they were first climbed, with height and year. Heights are to scale from 7,000 m up. Clouds hide the rest.',source:'Wikipedia, Eight-thousander, December 2026, for heights and dates of the first climbs.',
links:['https://en.wikipedia.org/wiki/Eight-thousander'],draw:k=>{const Pk=[['Annapurna',8091,1950],['Everest',8849,1953],['Nanga Parbat',8125,1953],['K2',8611,1954],['Cho Oyu',8188,1954],['Makalu',8485,1955],['Kangchenjunga',8586,1955],['Manaslu',8163,1956],['Lhotse',8516,1956],['Gasherbrum II',8034,1956],['Broad Peak',8051,1957],['Gasherbrum I',8080,1958],['Dhaulagiri',8167,1960],['Shishapangma',8027,1964]];
 const y7=1604,z=.514,Y=h=>y7-(h-7000)*z,X=i=>k.L+30+(i+.5)*(k.w-46)/14,base=1700,rnd=d3.randomLcg(.137),hue=d3.interpolateRgbBasis(['#ffb347','#ff7a59','#ff5f9e','#c56bff','#6f8cff','#5fd0ff']);let s='',defs='';
 // stars
 for(let i=0;i<150;i++){const x=40+rnd()*1360,y=k.top-10+rnd()*560,r=.8+rnd()*1.5,o=(.15+rnd()*.5).toFixed(2),hid=(x>1010&&y<700)||(x>140&&x<330&&y>555&&y<645)||(x>320&&x<510&&y>680&&y<765)||(x>480&&x<960&&y>665&&y<840)||(x>940&&y>820);if(!hid)s+=C(x,y,r,'#fff',`opacity="${o}"`);}
 // one jagged flank from the summit down to the base
 const flank=(x,y,dir,w)=>{let p=[[x,y],[x+dir*w,base]];for(let d=0;d<6;d++){const q=[p[0]];for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),t=.42+rnd()*.16;q.push([a[0]+(b[0]-a[0])*t+dir*(rnd()-.42)*L*.13,a[1]+(b[1]-a[1])*t+(rnd()-.5)*L*.05],b);}p=q;}for(let i=1;i<p.length;i++)if(p[i][1]<p[i-1][1]-3)p[i][1]=p[i-1][1]-3;return p;};
 const pd=p=>p.map(q=>q.map(r1).join(' ')).join('L');
 const order=Pk.map((p,i)=>i).sort((a,b)=>Pk[b][1]-Pk[a][1]);
 s+='<g clip-path="url(#cm)">';defs+=`<clipPath id="cm"><rect x="0" y="${k.top-40}" width="1440" height="${1616-k.top+40}"/></clipPath><filter id="soft" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="13"/></filter>${lin('cf',[[0,'#fff',1],[.79,'#fff',1],[1,'#fff',0]])}<mask id="cb"><rect x="0" y="1480" width="1440" height="190" fill="url(#cf)"/></mask>`;
 order.forEach((i,rank)=>{const[n,h]=Pk[i],x=X(i),y=Y(h),t=i/13,c=hue(t),w=(base-y)*(.40+rnd()*.05),L=flank(x,y,-1,w),R=flank(x,y,1,w*(.95+rnd()*.12));
  // the ridge that runs down the middle splits light from shade
  let m=[[x,y]],mx=x,my=y;while(my<base){my+=16+rnd()*26;mx+=(rnd()-.47)*30;m.push([mx,my]);}
  const tall=h>8400,g=[[y,d3.interpolateRgb(c,'#fff')(.38)],[y+(tall?150:200),c],[tall?1010:1400,d3.interpolateRgb(c,'#33094c')(tall?.66:.58)],[1660,'#2f0a45']];
  defs+=`<linearGradient id="m${i}" gradientUnits="userSpaceOnUse" x1="0" y1="${r1(y)}" x2="0" y2="1660">${g.map(([q,w])=>`<stop offset="${((q-y)/(1660-y)).toFixed(3)}" stop-color="${w}"/>`).join('')}</linearGradient>`;
  s+=P('M'+pd(L.slice().reverse())+'L'+pd(R)+'Z',`url(#m${i})`)+P('M'+pd(m)+'L'+pd(R.slice().reverse())+'Z','#20042f','opacity=".34"');
  // snow: follows both flanks and ends in teeth
  const dep=46+(h-8000)*.13,sl=L.filter(q=>q[1]<y+dep),sr=R.filter(q=>q[1]<y+dep*.9),tl=[],a=sl.at(-1),b=sr.at(-1),nT=5+Math.round(dep/28);for(let q=1;q<nT;q++){const u=q/nT;tl.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u+(q%2?-1:1)*(8+rnd()*dep*.3)-6]);}
  s+=P('M'+pd(sl.slice().reverse())+'L'+pd(sr)+'L'+pd(tl.slice().reverse())+'Z','#fff7fb','opacity=".95"');const cut=m.filter(q=>q[1]<y+dep*.75);if(cut.length>1)s+=P('M'+pd(cut)+'L'+pd([...tl.filter(q=>q[0]>=cut.at(-1)[0]),...sr.slice().reverse()])+'Z','#8c5bb0','opacity=".45"');});
 s+='</g>';
 // height lines
 const mist=(x,y,w,h,o=.62)=>B(x,y,w,h,'#2a0840',h/2,`filter="url(#soft)" opacity="${o}"`);
 s+=Ln(k.L,Y(8000),k.R,Y(8000),'#fff',2.6,'stroke-dasharray="1 9" stroke-linecap="round" opacity=".9"');
 s+=T(X(3),Y(8000)-13,'8,000 m',{s:23,w:600,a:'middle',c:'#fff'});
 // sea of clouds at 7,000 m
 const cloud=(y,r,c,o,seed)=>{const q=d3.randomLcg(seed);let d='',x=-40;while(x<1480){const a=r*(.55+q()*.75);d+=C(x,y-q()*r*.35,a,c);x+=a*(.75+q()*.45);}return`<g opacity="${o}">${d}${B(-10,y,1460,220,c)}</g>`;};
 s+=`<g mask="url(#cb)">${cloud(1590,58,'#a77bcb',.42,.21)}${cloud(1614,50,'#d3b2ea',.6,.55)}${cloud(1640,42,'#f6eaff',.96,.83)}</g>`;
 s+=T(k.L,1629,'7,000 m',{s:23,w:600,c:'#4b1259'});
 // names. low peaks in the open sky on the right take two rows
 const at={1:[0,-54,46],3:[0,-54,46],5:[-24,-48,38],6:[36,-52,40],8:[8,-50,42],0:[0,-48,36],2:[-6,-48,34],4:[-27,-84,36],7:[0,-48,36],9:[0,-50,31,21],10:[0,-178,31,21],11:[0,-50,31,21],12:[0,-150,31,21],13:[-12,-92,28,21]};
 Pk.forEach(([n,h,y],i)=>{const[dx,dy,z0,z1=23]=at[i],px=X(i),py=Y(h),x=px+dx,c=i===6?'#ffd670':'#fff',nm={9:'Gasherbrum II',11:'Gasherbrum I'}[i]||n;if(dy<-80)s+=Ln(px,py-8,px,py+dy+42,'#fff',2,'opacity=".75"');if([0,2,4,7].includes(i))s+=mist(x-84,py+dy-30,168,70,.55);s+=T(x,py+dy,nm,{s:z0,f:'serif',a:'middle',c})+T(x,py+dy+31,`${fmt(h)} m, ${y}`,{s:z1,w:500,a:'middle',c:i===6?'#ffe6a6':'#fbe3ff'});});
 s+=T(X(6)+36,Y(8586)-98,'India’s highest',{s:23,w:600,a:'middle',c:'#ffd670'});
 s+=T(k.R,k.top+128,'822 m',{s:150,f:'serif',a:'end',c:'#fff'})+T(k.R,k.top+178,'from the lowest of the 14',{s:29,a:'end',c:k.soft})+T(k.R,k.top+216,'to the top of Everest',{s:29,a:'end',c:k.soft});
 return `<defs>${defs}</defs>`+s;}});
// ---------- 8. How many people live at each latitude
K.poster({slug:'people-by-latitude',section:S,theme:'maroon',title:'Half of all people live north of\n25° North, a line that crosses India',deck:'Right: each dot is 10 million people, placed by latitude. Left: the world’s land cut into as many dots. Antarctica is left out.',source:'World Bank populations for 2025, each spread by SankhyaIQ over the country’s towns in GeoNames and in India by state first. Natural Earth for land.',
links:['https://data.worldbank.org/indicator/SP.POP.TOTL','https://www.geonames.org/','https://www.naturalearthdata.com/'],draw:k=>{const V=D('people'),R=V.rows,reg=['IND','ASIA','AFR','EUR','NAM','SAM','OCE'],col={IND:'#ffb703',ASIA:'#ff6b35',AFR:'#2ec4b6',EUR:'#90e0ef',NAM:'#ff8fa6',SAM:'#c9a2ff',OCE:'#f7ede2'};
 const pu=1e7,nP=Math.round(V.total/pu),lt=d3.sum(V.rows,r=>d3.sum(Object.values(r.l))),lu=lt/nP,cut=60,px=17.3,py=(k.h-40-cut)/R.length,xa=470,y0=k.top+40,rad0=6.9;let s='';
 const Y=lat=>{const t=(R[0].n-lat)/2;return y0+t*py+(lat<25?cut:0);};
 // whole dots, carried down the page so that each region keeps its right total
 const cells=(f,u)=>{const c={},o=[];for(const r of V.rows){const q=[];for(const g of reg){const v=(c[g]?.[0]||0)+(f(r)[g]||0)/u,d=Math.round(v)-(c[g]?.[1]||0);c[g]=[v,Math.round(v)];for(let i=0;i<d;i++)q.push(g);}o.push([r.n,q]);}return new Map(o);};
 const pp=cells(r=>r.p,pu),ll=cells(r=>r.l,lu);let np=0,nl=0;const end={};
 // lines of latitude
 for(const[lat,t]of[[60,'60° N'],[40,'40° N'],[0,'Equator'],[-20,'20° S'],[-40,'40° S']])s+=(lat>-10?Ln(k.L,Y(lat),lat===40?xa:k.R,Y(lat),'#fff',1.3,'opacity=".2"')+(lat===40?Ln(1214,Y(lat),k.R,Y(lat),'#fff',1.3,'opacity=".2"'):''):Ln(k.L,Y(lat),790,Y(lat),'#fff',1.3,'opacity=".2"')+Ln(1262,Y(lat),k.R,Y(lat),'#fff',1.3,'opacity=".2"'))+T(k.R,Y(lat)-8,t,{s:21,a:'end',c:k.soft});
 for(const r of R){const y=Y(r.n-1);pp.get(r.n).forEach((g,i)=>{s+=C(xa+8+px*(i+.5),y,rad0,col[g]);np++;end[r.n]=xa+8+px*(i+1);});ll.get(r.n).forEach((g,i)=>{s+=C(xa-8-px*(i+.5),y,rad0,col[g],g==='IND'?'':'opacity=".62"');nl++;});}
 console.log('people dots',np,'land dots',nl,'land per dot',Math.round(lu),'above 25',d3.sum(R.filter(r=>r.s>=25),r=>pp.get(r.n).length));
 s+=T(xa-10,k.top+26,'Land',{s:50,f:'serif',a:'end'})+T(xa+10,k.top+26,'People',{s:50,f:'serif'});
 // the cut
 const yc=Y(25.0001)+cut/2;s+=T(xa-12,yc+13,'25° North',{s:48,f:'serif',a:'end',c:'#ffb703'})+T(xa+12,yc+10,'Half of all people live above this line and half below it',{s:29,w:500,c:'#fff'});
 // a few cities at the end of their rows
 for(const[lat,t]of[[52,'London and Berlin'],[40,'New York and Beijing'],[14,'Chennai'],[6,'Lagos'],[-6,'Jakarta'],[-24,'São Paulo'],[-34,'Sydney and Cape Town']])s+=T(end[lat+1]+8,Y(lat)+7,t,{s:20.5,c:'#f7d9d3'});
 s+=T(820,k.top+92,'24% of the land',{s:62,f:'serif'})+T(820,k.top+154,'5% of the people',{s:62,f:'serif',c:'#ffb703'})+T(820,k.top+198,'north of 50° North',{s:28,c:k.soft});
 const yi=Y(14.7);['Six in ten people','live level with India,','8° to 37° North'].forEach((t,j)=>s+=T(1368,yi+j*37,t,{s:30,w:j?400:600,a:'end',c:'#ffcb45'}));
 const nm={IND:'India',ASIA:'Rest of Asia',AFR:'Africa',EUR:'Europe',NAM:'North America',SAM:'South America',OCE:'Oceania'},yl=Y(-12.5);reg.forEach((g,j)=>{const y=yl+j*41,v=d3.sum(V.rows,r=>r.p[g]||0)/1e9;s+=C(828,y-9,10,col[g])+T(852,y,nm[g],{s:28,w:g==='IND'?600:400})+T(1214,y,v.toFixed(2)+' billion',{s:28,w:g==='IND'?600:400,a:'end'});});
 return s;}});
// ---------- 9. A year of rain, standing where it fell
K.poster({slug:'rain-tubes',section:S,theme:'indigo',title:'A year’s rain at Mawsynram would stand\n11.9 metres deep. In New Delhi, 76 cm',deck:'Average rain in a year in millimetres, 1991 to 2020. One drop is 10 mm. India is in blue. Quibdó is in Colombia and Abu Simbel is in Egypt.',source:'World Meteorological Organization, climate normals for 1991 to 2020. Mawsynram is a 38 year average from its table of weather extremes, July 2025.',
links:['https://datahub.io/core/world-precipitation-normals','https://www.ncei.noaa.gov/products/wmo-climate-normals','https://wmo.int/files/records-of-weather-and-climate-extremes-table'],draw:k=>{const P0=[['Mawsynram',11872],['Cherrapunji',11175.8],['Quibdó',8156.9,1],['Mahabaleshwar',5882.6],['Pasighat',4165.1],['Mangaluru',3747.6],['Panaji',2984.1],['Mumbai',2502.3],['Kolkata',1813.3],['Chennai',1376.8],['Bengaluru',1077.6],['New Delhi',758.9],null,['Jaipur',600.3],['Bikaner',285.9],['Abu Simbel',.3,1]];
 const base=1546,mm=.0857,q=80*mm,wt=8*q,dx=k.w/P0.length,rnd=d3.randomLcg(.77);let s=`<defs><linearGradient id="wa" gradientUnits="userSpaceOnUse" x1="0" y1="520" x2="0" y2="${base}"><stop offset="0" stop-color="#b6f5ff"/><stop offset=".45" stop-color="#3fd0f5"/><stop offset="1" stop-color="#2b7bf3"/></linearGradient><linearGradient id="wp" gradientUnits="userSpaceOnUse" x1="0" y1="840" x2="0" y2="${base}"><stop offset="0" stop-color="#ffc2dd"/><stop offset="1" stop-color="#ec4899"/></linearGradient><clipPath id="sky"><rect x="0" y="${k.top-30}" width="1440" height="${base-k.top+30}"/></clipPath></defs>`;
 // rain in the air
 s+='<g clip-path="url(#sky)">';for(let i=0;i<230;i++){const x=rnd()*1500-20,y=k.top-40+rnd()*1120,l=26+rnd()*54;s+=Ln(x,y,x-l*.2,y+l,'#9fb4ff',1.6,`opacity="${(.07+rnd()*.16).toFixed(2)}" stroke-linecap="round"`);}s+='</g>';
 // a house of four storeys, 12 m high, for size
 const bx=978,bw=356,H=12000*mm,st=H/4;s+=B(bx,base-H,bw,H,'#0a0c26',6,'opacity=".62"')+B(bx-14,base-H-12,bw+28,14,'#2b2a66',3);for(let f=0;f<4;f++){const y=base-(f+1)*st;s+=B(bx,y+st-7,bw,7,'#2b2a66');if(f===0)continue;for(let c=0;c<3;c++){const lit=(f*3+c*5)%4!==1,x=bx+34+c*106;s+=B(x,y+62,76,104,lit?'#fcd34d':'#1b1d52',4,lit?'opacity=".82"':'')+Ln(x+38,y+62,x+38,y+166,'#0a0c26',4)+Ln(x,y+104,x+76,y+104,'#0a0c26',4)+B(x-8,y+168,92,7,'#3a3980',2);}}
 s+=Ln(0,base+1.5,1440,base+1.5,'#6f7be0',3);
 P0.forEach((p,i)=>{const x=k.L+dx*(i+.5);
  if(!p){const h=1650*mm;s+=G(`translate(${r1(x)} ${base})`,`<g fill="#facc15"><circle cy="${r1(-h+13)}" r="13"/><path d="M-15 ${r1(-h+48)}q0-19 15-19t15 19v38h-5v${r1(h-86)}h-8v-40h-4v40h-8v${r1(-(h-86))}h-5z"/><path d="M-46 ${r1(-h+4)}q4-42 46-46q42 4 46 46q-9-9-18 0q-9-9-18 0q-10-9-20 0q-9-9-18 0q-9-9-18 0z"/><rect x="-1.6" y="${r1(-h-48)}" width="3.2" height="12"/></g>`);return;}
  const[n,v,o]=p,h=v*mm,x0=x-wt/2,dr=v/10,full=Math.floor(dr),top=base-Math.max(h+24,96);
  s+=P(`M${r1(x0-14)} ${r1(top-13)}L${r1(x0-4)} ${r1(top)}V${base-5}q0 5 5 5H${r1(x0+wt-1)}q5 0 5-5V${r1(top)}L${r1(x0+wt+14)} ${r1(top-13)}`,'rgba(190,205,255,.09)','stroke="#c9d3ff" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" opacity=".95"');
  let d='';for(let j=0;j<full;j++)d+=`M${r1(x0+(j%8+.5)*q)} ${r1(base-2-(Math.floor(j/8)+.5)*q)}h0`;if(d)s+=P(d,'none',`stroke="url(#${o?'wp':'wa'})" stroke-width="${r1(q*.93)}" stroke-linecap="round"`);
  const rest=dr-full,ry=base-2-(Math.floor(full/8)+.5)*q;if(rest>0)s+=C(x0+(full%8+.5)*q,ry,q*.465*Math.sqrt(rest),o?d3.interpolateRgb('#ffc2dd','#ec4899')((ry-840)/(base-840)):d3.interpolateRgbBasis(['#b6f5ff','#3fd0f5','#2b7bf3'])((ry-520)/(base-520)));
  s+=T(x,top-24,v<1?'0.3':fmt(Math.round(v)),{s:27,w:600,a:'middle',c:o?'#ffc2dd':'#e9fbff'});});
 // names in two rows
 P0.forEach((p,i)=>{if(!p)return;const x=k.L+dx*(i+.5),lo=i%2===0,y=lo?1632:1588;s+=Ln(x,base+8,x,y-24,'#8f98e8',1.6,'opacity=".7"')+T(i?i===15?k.R:x:k.L,y,p[0],{s:22,w:500,a:i?i===15?'end':'middle':'start',c:p[2]?'#ffc2dd':'#fff'});});
 s+=T(bx+bw/2,base-H+42,'A house 12 m high',{s:24,w:500,a:'middle',c:'#c7caf5'})+T(k.L+dx*12.5,base-1650*mm-64,'1.65 m',{s:23,w:600,a:'middle',c:'#facc15'});
 s+=T(700,650,'15.6 times',{s:128,f:'serif',a:'middle',c:'#fff'})+T(700,702,'as much rain falls on Mawsynram',{s:29,a:'middle',c:k.soft})+T(700,741,'as on New Delhi in a year',{s:29,a:'middle',c:k.soft});
 return s;}});
