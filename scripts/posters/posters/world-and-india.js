const K=require('../kit'),fs=require('fs'),{T,C,B,P,Ln,G,arc,polar,d3,geo,rad,lin,fmt,inr}=K;
const D=JSON.parse(fs.readFileSync(__dirname+'/../data/world-and-india.json')),SEC='world-and-india';
const n1=v=>+(+v).toFixed(1),n2=v=>+(+v).toFixed(2);
// ---------- 1. the colours of the world's flags: one spoke for each country
K.poster({slug:'flag-colours',section:SEC,theme:'tan',title:'Red covers 30% of the world’s flags,\nmore than any other colour',deck:'The flags of the 193 members of the United Nations, drawn at one size. Each spoke is one flag, split by the share of its area in each colour.',source:'Measured by SankhyaIQ from the open flag-icons collection, version 7.10. A flag counts for a colour when it fills 1% of it or more.',
links:['https://github.com/lipis/flag-icons'],draw:k=>{
 const F=JSON.parse(fs.readFileSync(__dirname+'/../data/world-and-india-flags193.json')),M=JSON.parse(fs.readFileSync(__dirname+'/../data/world-and-india-miniflags.json'));
 const col={red:'#d5212e',orange:'#f58220',yellow:'#fcc20e',green:'#0b8a4a',blue:'#1c4fa8',black:'#1b1714',white:'#ffffff'},ks=Object.keys(col);
 const sh=(f,c)=>f.share[c]||0,top=f=>{let b=ks[0];for(const c of ks)if(sh(f,c)>sh(f,b)+.012)b=c;return b;};
 // the ring runs through the colours, each flag sits with its largest colour, India at the top
 const order=['orange','yellow','green','blue','black','white','red'],inG=(f)=>f.name==='India'?'orange':top(f);let list=[];
 order.forEach((c,i)=>{const g=F.filter(f=>inG(f)===c).sort((a,b)=>sh(b,c)-sh(a,c));list.push(...(c==='red'?g.reverse():g));});
 const at=list.findIndex(f=>f.name==='India');list=[...list.slice(at),...list.slice(0,at)];
 const cx=720,R0=226,R1=508,RO=592,cy=k.bottom-RO+8,gap=10.5,st=(360-gap)/193,ang=i=>i?gap/2+i*st:0;let s='';
 s+=C(cx,cy,RO,'#fffaf0','opacity=".55"')+arc(cx,cy,R0-3,R1+4,gap/2+st/2-.3,360-gap/2-st/2+.3,{fill:'#cbb48e'})+C(cx,cy,R0-3,'#fffaf0');
 list.forEach((f,i)=>{const a=ang(i),c0=inG(f),seq=[c0,...ks.filter(c=>c!==c0).sort((p,q)=>sh(f,q)-sh(f,p))];let r=R0;const tot=d3.sum(ks,c=>sh(f,c));for(const c of seq){const h=sh(f,c)/tot*(R1-R0);if(h<.35)continue;const e=i?0:.75;if(!i&&r===R0)s+=arc(cx,cy,R0-3,R1+5,a-st/2-e-.42,a+st/2+e+.42,{fill:'#2d1e10'});s+=arc(cx,cy,r,r+h,a-st/2+.13-e,a+st/2-.13+e,{fill:col[c]});r+=h;}});
 list.forEach((f,i)=>{const a=ang(i),ind=f.name==='India';if(ind)return;const r=i%2?570:537,[x,y]=polar(cx,cy,r,a),z=14.4;if(i%2){const[p,q]=polar(cx,cy,R1+5,a),[u,v]=polar(cx,cy,r-z,a);s+=Ln(p,q,u,v,'#a08a66',1.4);}s+=C(x,y,z+1.6,'#a08a66')+(f.code==='np'?C(x,y,z,'#fffaf0'):'')+`<image x="${n1(x-z)}" y="${n1(y-z)}" width="${2*z}" height="${2*z}" href="data:image/png;base64,${M[f.code]}"/>`;});
 // India
 {const x=cx,y=cy-R1-47,z=38;s+=Ln(x,cy-R1-4,x,y+z,'#2d1e10',4)+C(x,y,z+4,'#2d1e10')+T(x,y-z-13,'India',{s:27,w:700,a:'middle'})+`<image x="${x-z}" y="${y-z}" width="${2*z}" height="${2*z}" href="data:image/png;base64,${M.in}"/>`;}
 // centre: every flag poured into one
 const mean=ks.map(c=>[c,d3.mean(F,f=>sh(f,c))]).sort((a,b)=>b[1]-a[1]),w=172,h=240,x0=cx-154,y0=cy-124;let y=y0;s+=B(x0-13,y0-14,8,h+56,'#6e5d48',4)+T(cx,y0-32,'All 193 in one flag',{s:35,f:'serif',a:'middle'});
 const lab=[];for(const[c,v]of mean){const q=v*h/d3.sum(mean,m=>m[1]);s+=B(x0,y,w,q+.6,col[c]);lab.push([c,Math.round(v*100),y+q/2]);y+=q;}s+=`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="none" stroke="#6e5d48" stroke-width="1.5"/>`;
 let ly=-1e9;for(const[c,v,yy]of lab){const Y=Math.max(yy-(c==='black'?4:0),ly+26);ly=Y;s+=Ln(x0+w+3,yy,x0+w+14,Y,'#6e5d48',1.6)+T(x0+w+19,Y+8,v+'%',{s:23,w:600})+T(x0+w+72,Y+8,c,{s:21,c:k.soft});}
 // corners
 const box=(x,y,a,big,l1,l2,c)=>T(x,y,big,{s:112,f:'serif',a,c})+T(x,y+38,l1,{s:26,w:600,a})+T(x,y+70,l2,{s:26,a,c:k.soft});
 const cnt=c=>F.filter(f=>sh(f,c)>=.01).length;
 s+=box(72,k.top+72,'start',cnt('red'),'flags have','some red',col.red)+box(1368,k.top+72,'end',cnt('white'),'flags have','some white','#8a7350')+box(72,k.bottom-72,'start',cnt('blue'),'flags have','some blue',col.blue);
 s+=C(1332,k.bottom-182,36,'#2d1e10')+`<image x="1299" y="${k.bottom-215}" width="66" height="66" href="data:image/png;base64,${M.jm}"/>`+T(1368,k.bottom-100,'Jamaica',{s:46,f:'serif',a:'end'})+T(1368,k.bottom-68,'is the only flag',{s:24,a:'end',c:k.soft})+T(1368,k.bottom-37,'with no red,',{s:24,a:'end',c:k.soft})+T(1368,k.bottom-6,'white or blue',{s:24,a:'end',c:k.soft});
 return s;}});
// ---------- 2. overseas Indians: a sky of kites, every string tied to India
K.poster({slug:'indians-abroad',section:SEC,theme:'sky',title:'Overseas Indians number 3.73 crore.\nThe USA alone has 61 lakh',deck:'Indian citizens abroad and people of Indian origin, January 2026, in lakh. The area of a kite shows how many live in that country. West is on the left.',source:'Ministry of External Affairs, Data on Indian Diaspora Abroad, January 2026.',
links:['https://mea.gov.in/population-of-overseas-indians.htm'],draw:k=>{
 const O=D.overseas_indians,OR='#d94a00',BL='#1c57b5',ink=k.ink;let rows=O.rows.map(([n,p,r,t])=>({n,p,r,t}));rows=rows.filter(d=>d.t>=3e5);const nRest=O.countries_listed-rows.length;
 rows.push({n:nRest+' others',p:O.total[0]-d3.sum(rows,d=>d.p),r:O.total[1]-d3.sum(rows,d=>d.r),t:O.total[2]-d3.sum(rows,d=>d.t),o:1});
 const q=1660;                       // square pixels for one lakh
 // starting places follow the map: west to the left, north at the top
 const at={'USA':[330,770],'Canada':[230,560],'Trinidad & Tobago':[130,1010],'Guyana':[210,1130],'UK':[580,540],'Germany':[720,510],'Saudi Arabia':[600,1000],'UAE':[790,840],'Kuwait':[660,660],'Qatar':[740,1110],'Oman':[870,1090],'Bahrain':[640,1190],'South Africa':[390,1230],'Mauritius':[530,1290],'Reunion':[620,1290],'Sri Lanka':[990,1230],'Nepal':[880,570],'Myanmar':[1040,760],'Thailand':[1190,770],'Malaysia':[1130,1010],'Singapore':[1120,1220],'Australia':[1262,1310],'New Zealand':[1325,1130],'Fiji':[1330,1010]};
 const N=rows.map(d=>{const[x,y]=at[d.n]||[1190,560];return{...d,d:Math.sqrt(2*d.t/1e5*q),x,y,hx:x,hy:y};});
 const top=k.top-2,bot=k.bottom-250;
 for(let it=0;it<4000;it++){const f=1-it/4000;for(const a of N){a.x+=(a.hx-a.x)*.010*f;a.y+=(a.hy-a.y)*.010*f;}
  for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const a=N[i],b=N[j],dx=b.x-a.x||.01,dy=b.y-a.y||.01,o=(a.d+b.d)/2+12-Math.abs(dx)-Math.abs(dy);if(o>0){const w=b.d*b.d/(a.d*a.d+b.d*b.d),g=o*.26;const sx=Math.sign(dx),sy=Math.sign(dy);a.x-=sx*g*w;a.y-=sy*g*w;b.x+=sx*g*(1-w);b.y+=sy*g*(1-w);}}
  for(const a of N){a.x=Math.max(72+a.d/2,Math.min(1368-a.d/2,a.x));a.y=Math.max(top+a.d/2,Math.min(bot-a.d/2+Math.max(0,(Math.abs(a.x-720)-300)*.5),a.y));}}
 let worst=-1e9;for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++)worst=Math.max(worst,(N[i].d+N[j].d)/2-Math.abs(N[j].x-N[i].x)-Math.abs(N[j].y-N[i].y));if(worst>-6)console.log('kites too close',worst.toFixed(1));
 // India at the foot, New Delhi on the centre line
 const pr=d3.geoMercator().fitExtent([[0,k.bottom-222],[400,k.bottom+2]],geo('india')),dl=pr([77.209,28.6139]);pr.translate([pr.translate()[0]+720-dl[0],pr.translate()[1]]);const home=pr([77.209,28.6139]);
 let s='';
 for(const a of N){const mx=(a.x+home[0])/2,my=(a.y+home[1])/2+Math.abs(a.x-home[0])*.10;s+=P(`M${n1(a.x)} ${n1(a.y)}Q${n1(mx)} ${n1(my)} ${n1(home[0])} ${n1(home[1])}`,'none',`stroke="${ink}" stroke-width="1.4" opacity=".45"`);}
 for(const a of N){const h=a.d/2,f=a.r/(a.r+a.p);  // orange rises from the lower tip: its area is the share of Indian citizens
  const cut=f<=.5?h-Math.sqrt(f/.5)*h:-(h-Math.sqrt((1-f)/.5)*h),half=h-Math.abs(cut);
  const dia=`M0 ${-n1(h)}L${n1(h)} 0L0 ${n1(h)}L${-n1(h)} 0Z`;const low=f<=0?'':f>=1?dia:cut>=0?`M${-n1(half)} ${n1(cut)}L${n1(half)} ${n1(cut)}L0 ${n1(h)}Z`:`M${-n1(half)} ${n1(cut)}L${n1(half)} ${n1(cut)}L${n1(h)} 0L0 ${n1(h)}L${-n1(h)} 0Z`;
  s+=G(`translate(${n1(a.x)} ${n1(a.y)})`,P(dia,BL)+(low?P(low,OR):'')+P(`M0 ${-n1(h)}V${n1(h)}`,'none',`stroke="#fff" stroke-width="${a.d>150?2.4:1.5}" opacity=".24"`)+P(`M${-n1(h)} 0Q0 ${-n1(h*1.12)} ${n1(h)} 0`,'none',`stroke="#fff" stroke-width="${a.d>150?2.4:1.5}" opacity="${a.d>160?.3:.17}"`)+(a.o?P(dia,'none',`stroke="#fff" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round" opacity=".8"`):''));}
 for(const a of N){const v=(a.t/1e5).toFixed(1),big=a.d>250,two=a.n.includes('&')?a.n.replace(' &','|&').split('|'):a.n==='New Zealand'?['New','Zealand']:[a.n];const c='#fff';
  if(two.length>1){const z=a.d>140?26:21.5;s+=T(a.x,a.y-z*.80,two[0],{s:z,f:'serif',a:'middle',c})+T(a.x,a.y+z*.14,two[1],{s:z,f:'serif',a:'middle',c})+T(a.x,a.y+z*1.2,v,{s:Math.max(21,z*.82),w:600,a:'middle',c});}
  else{const z=Math.max(25,Math.min(74,a.d*.17,a.d*.66/K.width(a.n,1,'serif')));s+=T(a.x,a.y+(a.d<190?-4:-z*.04),a.n,{s:z,f:'serif',a:'middle',c})+T(a.x,a.y+(a.d<190?25:z*.74),v+(big?' lakh':''),{s:Math.max(22,Math.min(38,z*.6)),w:600,a:'middle',c});}}
 s+=P(d3.geoPath(pr).digits(1)(geo('india')),OR,`stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke"`)+C(home[0],home[1],8,'#fff')+C(home[0],home[1],4.5,ink);
 // what the two colours mean, with the two totals
 const y=k.bottom-96;s+=T(72,y,(O.total[1]/1e7).toFixed(2)+' crore',{s:76,f:'serif',c:OR})+T(72,y+42,'Indian citizens living abroad,',{s:26,w:600})+T(72,y+76,'the orange part of each kite',{s:26,c:k.soft})+T(1368,y,(O.total[0]/1e7).toFixed(2)+' crore',{s:76,f:'serif',a:'end',c:BL})+T(1368,y+42,'people of Indian origin, citizens',{s:26,w:600,a:'end'})+T(1368,y+76,'of other countries, the blue part',{s:26,a:'end',c:k.soft});
 return s;}});
// ---------- 3. a baby's walk of one hundred steps: each step is one of every 100 births
K.poster({slug:'hundred-babies',section:SEC,theme:'pink',title:'Of every 100 babies born in the world,\n17 are born in India',deck:'Each footprint is one of every 100 babies born in 2026, by country of birth. Shares are rounded to whole babies. UN projection.',source:'UN World Population Prospects 2024, medium projection for 2026, via Our World in Data.',
links:['https://ourworldindata.org/grapher/number-of-births-per-year','https://population.un.org/wpp/'],draw:k=>{
 const Bt=D.births_2026,W=Bt.world,reg={'India':'in','China':'as','Pakistan':'as','Indonesia':'as','Bangladesh':'as','Philippines':'as','Afghanistan':'as','Yemen':'as','Vietnam':'as','Iraq':'as','Iran':'as','Turkey':'as','United States':'am','Brazil':'am','Mexico':'am','Russia':'eu'},col={in:'#d90368',as:'#1c6a99',af:'#b8500a',am:'#00796a',eu:'#7b2cbf',ot:'#d9aebd'};
 const L=[];for(const[n,v]of Bt.rows){const m=Math.round(v/W*100);if(m>=1)L.push({n:n==="Cote d'Ivoire"?'Ivory Coast':n,m,g:reg[n]||'af'});}
 L.push({n:'others',m:100-d3.sum(L,d=>d.m),g:'ot'});
 // the path: five runs joined by half circles. The third bend is pulled in to leave room for names
 const y0=k.top+58,dy=(k.bottom-62-58-y0)/4,r=dy/2,XR=[1190,1190,1046,1046,1306],XL=[118,250,250,250,250],turn=Math.PI*r;
 const at=d=>{for(let i=0;i<5;i++){const run=XR[i]-XL[i],y=y0+i*dy;if(d<=run||i===4)return[i%2?XR[i]-d:XL[i]+d,y,i%2?180:0,i];d-=run;if(d<=turn){const a=d/r,cy=y+r;return i%2?[XL[i]-r*Math.sin(a),cy-r*Math.cos(a),180-a*180/Math.PI,i+.5]:[XR[i]+r*Math.sin(a),cy-r*Math.cos(a),a*180/Math.PI,i+.5];}d-=turn;}};
 const total=d3.sum(XR,(v,i)=>v-XL[i])+turn*4,step=total/99.1,off=26.5;
 const foot=(x,y,a,side,c,z=.98)=>G(`translate(${n1(x)} ${n1(y)}) rotate(${n1(a+side*5)}) scale(${z} ${n1(side*z*100)/100})`,`<g fill="${c}"><path d="M-42 -2C-44 -15 -33 -21 -23 -18.500C-10 -15 0 -22 12 -24C25 -25.500 32 -14 30.500 0C29 14 17 22 4 18.500C-7 15.500 -14 16 -24 17C-35 17.500 -41 9 -42 -2Z"/><ellipse cx="40.500" cy="-16" rx="10" ry="8.600"/><ellipse cx="41.500" cy="-.8" rx="6.900" ry="5.900"/><ellipse cx="38" cy="11" rx="6" ry="5.200"/><ellipse cx="31.800" cy="20" rx="5.400" ry="4.700"/><ellipse cx="23.600" cy="26.400" rx="4.800" ry="4.300"/></g>`);
 let s='',i=0;for(const c of L){c.p=[];for(let j=0;j<c.m;j++,i++){const[x,y,t,u]=at(6+i*step),side=i%2?1:-1,q=t*Math.PI/180,fx=x-Math.sin(q)*side*off,fy=y+Math.cos(q)*side*off;s+=foot(fx,fy,t,side,col[c.g]);c.p.push({x,y,t,u,side,fx,fy});}}
 // names: one clear line under a run (A) and one clear line above the next run (B)
 const lnA=j=>y0+j*dy+90,lnB=j=>y0+j*dy-74,ts=(x,y,n,c,o={})=>T(x,y,n,{s:25,w:600,a:'middle',c:col[c.g],...o});
 for(const c of L){const a=c.p,mx=(d3.min(a,p=>p.fx)+d3.max(a,p=>p.fx))/2,m=a[a.length>>1];
  if(c.n==='India')s+=T(72,y0+162,'India',{s:104,f:'serif',c:col.in})+T(276,y0+126,'17 of every 100 babies',{s:30,w:600,c:col.in})+T(276,y0+163,(Bt.rows[0][1]/1e7).toFixed(1)+' crore births in 2026',{s:27,c:k.soft});
  else if(c.n==='China')s+=ts(XR[0]+42,y0+r+10,'China 7',c,{a:'end',s:30});
  else if(c.n==='Indonesia')s+=ts(XL[1]-44,y0+dy+r+9,'Indonesia 3',c,{a:'start'});
  else if(c.n==='Ethiopia')s+=ts(92,lnA(2)+10,'Ethiopia 3',c,{a:'start'});
  else if(c.n==='Kenya')s+=ts(m.fx-54,m.fy-24,c.n,c,{a:'end',s:23});
  else if(c.n==='Angola')s+=ts(m.fx-14,lnB(3),c.n,c,{s:23});
  else if(c.n==='others')s+=T(XL[3]+80,lnB(4)+4,`${c.m} in all other countries`,{s:42,f:'serif',c:k.soft});
  else if(c.m>1)s+=ts(mx,m.u<1.6?lnA(1):lnB(2),`${c.n} ${c.m}`,c,{s:c.m>4?30:25});
  else if(m.u===2.5||(m.u===2&&m.fx>1000)||(m.u===3&&m.fx>1040)){const o=m.side<0;s+=o?ts(m.fx+58,m.fy+(m.fy>y0+2.6*dy?22:m.fy<y0+2.2*dy?-8:8),c.n,c,{a:'start',s:23}):ts(m.fx-(m.u===3?66:58),m.fy+8,c.n,c,{a:'end',s:23});}
  else s+=ts(m.fx-(c.n==='Mozambique'?14:6),m.fy<m.y?lnB(3):lnA(3),c.n,c,{s:23});}
 // colours
 let x=72;const ky=k.bottom-4;for(const[g,n]of[['in','India'],['as','Rest of Asia'],['af','Africa'],['am','Americas'],['eu','Europe'],['ot','Other countries']]){s+=foot(x+26,ky-9,0,1,col[g],.55)+T(x+60,ky,n,{s:25,w:500});x+=60+K.width(n,25,'plex',500)+46;}
 return s;}});
// ---------- 4. one great speech bubble built from 4,093 small ones, one for each living language
K.poster({slug:'living-languages',section:SEC,theme:'teal',title:'Papua New Guinea has 840 living\nlanguages. India has 453, the fourth most',deck:'The ten countries with the most living languages, 2024. Each small bubble is one language. A language spoken in two countries is counted in both.',source:'Ethnologue (SIL International) 2024, via Our World in Data.',
links:['https://ourworldindata.org/data-insights/papua-new-guinea-has-more-living-languages-than-any-other-country'],draw:k=>{
 const L=D.languages_2024.rows,N=d3.sum(L,d=>d[1]),x0=72,x1=1368,y0=k.top+2,y1=k.bottom-128,rr=190,ink='#04212c';
 const col={'India':'#ffd23f','Papua New Guinea':'#ff5d7e','Indonesia':'#10d6a3','Nigeria':'#4cc9f0','China':'#ff9a6b','Mexico':'#c58bff','Cameroon':'#9be564','United States':'#8fb3ff','Australia':'#ff9fc6','Brazil':'#5fe0d0'};
 const start={'Papua New Guinea':[330,740],'Indonesia':[840,640],'Nigeria':[1190,860],'India':[330,1290],'China':[760,1000],'Mexico':[1020,1130],'Cameroon':[690,1310],'United States':[930,1400],'Australia':[1210,1390],'Brazil':[1240,600]};
 // the outline: a rounded box with a tail at the lower left
 const body=`M${x0+rr} ${y0}H${x1-rr}A${rr} ${rr} 0 0 1 ${x1} ${y0+rr}V${y1-rr}A${rr} ${rr} 0 0 1 ${x1-rr} ${y1}H432C372 ${y1+56} 280 ${k.bottom-8} 160 ${k.bottom}C216 ${k.bottom-50} 252 ${y1+44} 256 ${y1}A${rr} ${rr} 0 0 1 ${x0} ${y1-rr}V${y0+rr}A${rr} ${rr} 0 0 1 ${x0+rr} ${y0}Z`;
 const inBody=(x,y,m)=>{const X=Math.max(x0+rr,Math.min(x1-rr,x)),Y=Math.max(y0+rr,Math.min(y1-rr,y));if(x>=x0+m&&x<=x1-m&&y>=y0+m&&y<=y1-m&&(Math.hypot(x-X,y-Y)<=rr-m||x===X||y===Y))return true;return d3.polygonContains([[270,y1-20],[248,y1+46],[212,k.bottom-30],[300,k.bottom-54],[396,y1+8],[416,y1-20]],[x,y]);};
 const lattice=(a,ox,oy,m)=>{const p=[],h=a*Math.sqrt(3)/2;for(let j=0;j*h<1260;j++)for(let i=-1;i*a<1340;i++){const x=x0+ox+i*a+(j%2?a/2:0),y=y0+oy+j*h;if(inBody(x,y,m))p.push([x,y]);}return p;};
 let best;for(let a=20.6;a>17;a-=.004){for(const ox of[8,12,16]){const p=lattice(a,ox,9,8.500);if(p.length===N){best={a,p,ox};break;}}if(best)break;}
 const{a,p,ox}=best,own=new Int16Array(p.length),S=L.map(([n,c])=>({n,c,x:start[n][0],y:start[n][1],w:0,k:0}));
 const assign=()=>{for(const s of S)s.k=0;p.forEach((q,i)=>{let b=0,bd=1e18;S.forEach((s,j)=>{const d=(q[0]-s.x)**2+(q[1]-s.y)**2-s.w;if(d<bd){bd=d;b=j;}});own[i]=b;S[b].k++;});};
 for(let it=0;it<46;it++){for(let u=0;u<70;u++){assign();for(const s of S)s.w+=(s.c-s.k)*(it<40?46:22);}if(it<45){S.forEach((s,j)=>{let X=0,Y=0,n=0;p.forEach((q,i)=>{if(own[i]===j){X+=q[0];Y+=q[1];n++;}});if(n){s.x+=(X/n-s.x)*.7;s.y+=(Y/n-s.y)*.7;}});}}
 assign();for(let g=0;g<400;g++){const o=S.findIndex(s=>s.k>s.c),u=S.findIndex(s=>s.k<s.c);if(o<0||u<0)break;let b=-1,bd=1e18;p.forEach((q,i)=>{if(own[i]!==o)return;const f=j=>(q[0]-S[j].x)**2+(q[1]-S[j].y)**2-S[j].w;const d=f(u)-f(o);if(d<bd){bd=d;b=i;}});own[b]=u;S[o].k--;S[u].k++;}
 if(S.some(s=>s.k!==s.c))console.log('counts differ',S.map(s=>s.n+' '+s.k));
 const hex=(x,y,r)=>d3.range(6).map(i=>{const t=Math.PI/3*i+Math.PI/6;return n1(x+r*Math.cos(t))+' '+n1(y+r*Math.sin(t));}).join('L'),R=a/Math.sqrt(3);
 // hexagons just outside the outline carry the colour of the nearest country, so that the edge is smooth
 const key=(x,y)=>Math.round(x*2)+','+Math.round(y*2),h=a*Math.sqrt(3)/2;let s=`<defs><clipPath id="sb"><path d="${body}"/></clipPath></defs>`,cells=L.map(()=>''),mini=L.map(()=>''),all=new Map();p.forEach((q,i)=>all.set(key(q[0],q[1]),own[i]));
 const full=[];for(let j=-2;j*h<1270;j++)for(let i=-2;i*a<1345;i++){const x=x0+ox+i*a+(Math.abs(j)%2?a/2:0),y=y0+9+j*h;full.push([x,y]);}
 const own2=new Map();for(const[x,y]of full){let o=all.get(key(x,y));if(o==null){let bd=(a*2.6)**2;p.forEach((q,i)=>{const d=(q[0]-x)**2+(q[1]-y)**2;if(d<bd){bd=d;o=own[i];}});}if(o==null)continue;own2.set(key(x,y),o);cells[o]+=`M${hex(x,y,R*1.05)}Z`;}
 const m=a/19;p.forEach((q,i)=>{mini[own[i]]+=`M${n1(q[0]-4.6*m)} ${n1(q[1]-5.4*m)}h${n1(9.2*m)}q${n1(2.6*m)} 0 ${n1(2.6*m)} ${n1(2.6*m)}v${n1(3.4*m)}q0 ${n1(2.6*m)} ${n1(-2.6*m)} ${n1(2.6*m)}h${n1(-5*m)}l${n1(-3.6*m)} ${n1(3.4*m)}v${n1(-3.5*m)}q${n1(-3.2*m)} ${n1(-.3*m)} ${n1(-3.2*m)} ${n1(-2.7*m)}v${n1(-3.2*m)}q0 ${n1(-2.6*m)} ${n1(2.6*m)} ${n1(-2.6*m)}Z`;});
 let edge='';for(const[x,y]of full){const o=own2.get(key(x,y));if(o==null)continue;for(const t of[0,60,120]){const X=x+a*Math.cos(t*Math.PI/180),Y=y+a*Math.sin(t*Math.PI/180);let o2=own2.get(key(X,Y));if(o2==null)for(const e of[-1,0,1])for(const f of[-1,0,1])o2=o2??own2.get((Math.round(X*2)+e)+','+(Math.round(Y*2)+f));if(o2==null||o2===o)continue;const mx=(x+X)/2,my=(y+Y)/2,q=(t+90)*Math.PI/180;edge+=`M${n1(mx-Math.cos(q)*R/2)} ${n1(my-Math.sin(q)*R/2)}L${n1(mx+Math.cos(q)*R/2)} ${n1(my+Math.sin(q)*R/2)}`;}}
 s+=`<g clip-path="url(#sb)">${B(60,y1-10,346,200,col.India)}${L.map(([n],i)=>P(cells[i],col[n])+P(mini[i],d3.interpolateRgb(col[n],'#ffffff')(.42))).join('')}${P(edge,'none',`stroke="${k.t.g0}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"`)}</g>`;
 for(const q of S){const pn=q.n==='Papua New Guinea',z=Math.sqrt(q.c)*(pn?6.4:6.1),nz=Math.min(z*.56,Math.sqrt(q.c*a*a*.866)*.8/K.width(q.n,1,'serif'));const cx=q.x+(q.n==='India'?6:0),cy=q.y+(q.n==='India'?-14:0);
  s+=T(cx,cy-z*.07,q.n,{s:Math.max(38,nz),f:'serif',a:'middle',c:ink})+T(cx,cy+z*.80,q.c,{s:z,f:'serif',a:'middle',c:ink});}
 s+=T(1368,k.bottom-40,'The world has over 7,000 living languages',{s:46,f:'serif',a:'end',c:k.ink});
 return s;}});
// ---------- 5. a steel thali: nine bowls, each the whole world crop in 100 pieces
K.poster({slug:'harvest-thali',section:SEC,theme:'forest',title:'India grows 65% of the world’s chickpeas\nand 45% of its mangoes',deck:'India’s share of the world harvest of nine crops in 2024, by weight. Mangoes include guavas and mangosteens. Rice is weighed in the husk.',source:'FAO, crops and livestock products, 2024, via Our World in Data.',
links:['https://ourworldindata.org/explorers/global-food','https://www.fao.org/faostat/en/#data/QCL'],draw:k=>{
 const X=D.crops_2024.rows.map(([n,i,w])=>({n,v:i/w*100,i,w})),cx=720,cy=k.bottom-594,Rt=590,b=152,Rr=415,ink='#0c3021';
 // one piece of each crop, about 20 wide and 24 tall, point outwards
 const art={
  'Chickpeas':[(c)=>`<path d="M-1 -11.500C1 -11.500 1.500 -9.500 3.500 -8.500C8.500 -6.500 10.500 -2 9.600 3C8.500 8.500 4 11 -.5 10.700C-6 10.300 -10 6.500 -9.800 .8C-9.600 -4 -7 -7.300 -3.500 -8.600C-2 -9.200 -2.500 -11.500 -1 -11.500Z" fill="${c}"/>`,'#ecbf74','<path d="M-1 -8C-2.500 -4 -2 1 .5 4" fill="none" stroke="#b9802f" stroke-width="1.500" stroke-linecap="round"/><circle cx="4.500" cy="-2.500" r="2" fill="#fff" opacity=".45"/>'],
  'Mangoes':[(c)=>`<path d="M1 -11C7.500 -10.500 10.500 -4.500 9.500 2C8.400 8.500 2.500 11.800 -3 10.300C-9.200 8.600 -10.300 1.500 -7 -4C-5 -7.500 -3 -11 1 -11Z" fill="${c}"/>`,'#ffb21c','<path d="M9 -4C10.800 3 7 9.500 0 10.600C5.500 7.500 8.500 2.500 9 -4Z" fill="#ee5a2a" opacity=".85"/><path d="M1 -11C3 -14 6.500 -14.500 9 -13C7.500 -10.500 4 -9.800 1 -11Z" fill="#43a047"/>'],
  'Bananas':[(c)=>`<path d="M-4.500 -11.500C-3.500 -12.500 -2 -12.300 -1.500 -11C-.8 -3.500 2 3.500 8.500 7.500C9.800 8.300 9.500 10 8 10.500C1 12.500 -8.500 7 -7.500 -4C-7.300 -7 -6 -10 -4.500 -11.500Z" fill="${c}"/>`,'#ffe14a','<path d="M-4.800 -9C-5 0 -1 6.500 6 9.200" fill="none" stroke="#c99a12" stroke-width="1.300" stroke-linecap="round"/><path d="M-4.500 -11.500C-3.500 -12.500 -2 -12.300 -1.500 -11L-1.700 -9.300L-5 -9.600Z" fill="#6b4a13"/>'],
  'Rice':[(c)=>`<path d="M0 -12C3.500 -9 4.800 -4 4.500 1C4.200 6 2.500 10 0 12C-2.500 10 -4.200 6 -4.500 1C-4.800 -4 -3.500 -9 0 -12Z" fill="${c}"/>`,'#fffaf0','<path d="M1.600 -8C2.800 -3 2.600 3 1.200 8" fill="none" stroke="#cdbf9f" stroke-width="1.300" stroke-linecap="round"/>'],
  'Sugar cane':[(c)=>`<rect x="-4.800" y="-12" width="9.600" height="24" rx="2.600" fill="${c}"/>`,'#a9d32f','<path d="M-5.300 -4.200H5.300M-5.300 4.600H5.300" stroke="#4d7c0f" stroke-width="2.200" stroke-linecap="round"/><path d="M-1.800 -10.500V-6.500M-1.800 -1.500V2.200M-1.800 7V10.500" stroke="#e9f9a8" stroke-width="1.500" stroke-linecap="round"/>'],
  'Onions':[(c)=>`<path d="M0 -12.500C1 -8.500 3 -7.500 6 -5C10.500 -1 11 5 7 8.500C4 11.200 -4 11.200 -7 8.500C-11 5 -10.500 -1 -6 -5C-3 -7.500 -1 -8.500 0 -12.500Z" fill="${c}"/>`,'#d6528f','<path d="M0 -9C-3 -3 -3.500 4 -1.800 10M0 -9C3 -3 3.500 4 1.800 10" fill="none" stroke="#ffc4dd" stroke-width="1.200" opacity=".9"/>'],
  'Potatoes':[(c)=>`<path d="M-2 -11C4 -12 9 -8.500 9.700 -3C10.500 3 8.500 9.500 2.500 11C-4 12.300 -9.500 8 -9.800 1.500C-10 -5 -7.500 -10 -2 -11Z" fill="${c}"/>`,'#cf9a5c','<g fill="#8a5a26"><circle cx="-4" cy="-4" r="1.300"/><circle cx="4" cy="-2" r="1.300"/><circle cx="-1.500" cy="5" r="1.300"/></g><circle cx="3" cy="-7" r="1.800" fill="#fff" opacity=".35"/>'],
  'Wheat':[(c)=>`<path d="M0 -11.500C5 -9 7 -4 6.500 1.500C6 7 3 10.500 0 11.500C-3 10.500 -6 7 -6.500 1.500C-7 -4 -5 -9 0 -11.500Z" fill="${c}"/>`,'#e3a52f','<path d="M0 -9V8.500" stroke="#8f5b0d" stroke-width="1.700" stroke-linecap="round"/>'],
  'Maize':[(c)=>`<path d="M-7 -8.500C-4.500 -11.500 4.500 -11.500 7 -8.500C9 -4 7 3 4 9.500C2.500 12 -2.500 12 -4 9.500C-7 3 -9 -4 -7 -8.500Z" fill="${c}"/>`,'#ffd129','<path d="M-3.800 6.500C-2.500 11 2.500 11 3.800 6.500Z" fill="#fff6cf"/><path d="M-3.500 -7C-1 -8.500 2.500 -8.300 4 -7" fill="none" stroke="#fff6cf" stroke-width="1.600" stroke-linecap="round"/>']};
 const piece=(n,on,x,y,a,z=1)=>{const[f,c,d]=art[n];return `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1(a)}) scale(${z})">${on?f(c)+d:f(d3.interpolateRgb('#17211d',c)(.27))}</g>`;};
 let s=`<defs>${lin('st',[[0,'#f7f9fa'],[.35,'#c5cdd2'],[.6,'#eef1f3'],[1,'#a6b1b8']],52)}${lin('st2',[[0,'#8f9ba3'],[.5,'#f4f6f7'],[1,'#98a4ab']],52)}${lin('st3',[[0,'#ffffff'],[.45,'#aab5bb'],[1,'#e6eaec']],60)}${rad('in',[[0,'#24302b'],[.8,'#18221e'],[1,'#0b110e']])}${rad('sh',[[.86,'#000000',.42],[1,'#000000',0]])}</defs>`;
 s+=C(cx+8,cy+12,Rt+4,'#04160e','opacity=".5"')+C(cx,cy,Rt,'url(#st2)')+C(cx,cy,Rt-16,'url(#st)')+`<circle cx="${cx}" cy="${cy}" r="${Rt-22}" fill="none" stroke="#7f8b92" stroke-width="2" opacity=".7"/>`;
 for(const q of[206,214,222])s+=`<circle cx="${cx}" cy="${cy}" r="${q}" fill="none" stroke="#7f8b92" stroke-width="1.300" opacity=".55"/>`;
 for(let i=0;i<72;i++){const[x,y]=polar(cx,cy,214,i*5);s+=C(x,y,2.500,'#6f7b82','opacity=".6"');}
 const rings=[[84,26],[107.500,33],[131,41]];
 X.sort((p,q)=>q.v-p.v).forEach((d,i)=>{const[x,y]=i?polar(cx,cy,Rr,(i-1)*45+22.500):[cx,cy],n=Math.round(d.v);
  s+=C(x+5,y+8,b+7,'url(#sh)')+C(x,y,b,'url(#st3)')+C(x,y,b-7,'#66737a')+C(x,y,b-9,'url(#in)');
  const pc=[];rings.forEach(([r,m],j)=>{for(let q=0;q<m;q++)pc.push([r,(q+.5)/m*360,j]);});pc.sort((p,q)=>p[1]-q[1]||p[0]-q[0]).forEach(([r,a],q)=>{const[u,v]=polar(x,y,r,a);s+=piece(d.n,q<n,u,v,a);});
  s+=C(x,y,68,'url(#st3)')+C(x,y,64.500,'#fffef8')+T(x,y+10,n+'%',{s:70,f:'serif',a:'middle',c:ink})+T(x,y+35,d.n,{s:21,w:600,a:'middle',c:ink});});
 // the key in the corners
 s+=T(72,k.top+26,'Each bowl is',{s:27,w:600})+T(72,k.top+60,'the world crop',{s:27,w:600})+T(72,k.top+94,'in 100 pieces',{s:27,w:600});
 s+=T(1368,k.bottom-68,'Bright pieces',{s:27,w:600,a:'end'})+T(1368,k.bottom-34,'are grown',{s:27,w:600,a:'end'})+T(1368,k.bottom,'in India',{s:27,w:600,a:'end'});
 return s;}});
// ---------- 6. the river of people, 1800 to 2100: its width across the flow is the number of people
K.poster({slug:'population-river',section:SEC,theme:'cream',title:'Africa had 8% of the world’s people in\n1800. By 2100 it is set to have 37%',deck:'The width of the river is the number of people alive, from 1800 to 2100. India flows inside Asia. From 2024 the figures are UN projections.',source:'HYDE, Gapminder and UN Population Prospects 2024, via Our World in Data.',
links:['https://ourworldindata.org/grapher/historical-and-projected-population-by-region','https://population.un.org/wpp/'],draw:k=>{
 const Q=D.population,Y=Q.years,ink=k.ink,cream='#fffaf0';
 const mono=ys=>{const n=Y.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((ys[i+1]-ys[i])/(Y[i+1]-Y[i]));m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);return y=>{let i=0;while(i<n-2&&y>Y[i+1])i++;const h=Y[i+1]-Y[i],t=(y-Y[i])/h,a=t*t*(3-2*t);return ys[i]*(1-a)+ys[i+1]*a+h*(t*(1-t)*(1-t)*m[i]-t*t*(1-t)*m[i+1]);};};
 const st=[['North America','#0f3a66','#fff'],['South America','#2c6699','#fff'],['Europe','#8ec3ea',ink],['Rest of Asia','#0b6570','#fff'],['India','#e65c00','#fff'],['Africa','#0f9a83','#fff'],['Oceania','#0f3a66','#fff']].map(([n,c,t])=>({n,c,t,f:mono(n==='Rest of Asia'?Q.Asia.map((v,i)=>v-Q.India[i]):Q[n])}));
 const sum=y=>d3.sum(st,s=>s.f(y)),z=1296/sum(2084);        // pixels for one person, across the flow
 // the middle of the river, a smooth spline: in from the left, one bend while it is narrow, then down to the sea
 const cp=[[-70,664],[92,616],[254,568],[424,540],[600,566],[712,668],[742,800],[734,940],[723,1080],[720,1220],[720,1360],[720,1500],[720,k.bottom],[720,k.bottom*2-1500]],line=[];
 for(let i=0;i<cp.length-3;i++)for(let t=0;t<1;t+=.01){const w=[(1-t)**3/6,(3*t**3-6*t*t+4)/6,(-3*t**3+3*t*t+3*t+1)/6,t**3/6],v=[-((1-t)**2)/2,(3*t*t-4*t)/2,(-3*t*t+2*t+1)/2,t*t/2],q=(a,j)=>d3.sum(a,(c,m)=>c*cp[i+m][j]),dx=q(v,0),dy=q(v,1),l=Math.hypot(dx,dy);line.push([q(w,0),q(w,1),dy/l,-dx/l]);}
 line.push([720,k.bottom,1,0]);
 const len=[0];for(let i=1;i<line.length;i++)len.push(len[i-1]+Math.hypot(line[i][0]-line[i-1][0],line[i][1]-line[i-1][1]));const S=len.at(-1);
 const at=y=>{const s=(y-1800)/300*S;let i=Math.max(1,Math.min(line.length-1,d3.bisect(len,s)));const t=(s-len[i-1])/(len[i]-len[i-1]||1),m=j=>line[i-1][j]+(line[i][j]-line[i-1][j])*t;return{x:m(0),y:m(1),rx:m(2),ry:m(3)};};
 const off=(y,o)=>{const p=at(y);return[p.x+p.rx*o,p.y+p.ry*o];},yrs=d3.range(1800,2100.01,1.5),L=a=>a.map((q,i)=>(i?'L':'M')+n1(q[0])+' '+n1(q[1])).join('');
 const edge=(y,j)=>-sum(y)*z/2+d3.sum(st.slice(0,j),s=>s.f(y))*z;
 let s='';for(const[c,w]of[['#f0dcaa',28],['#dfc484',8]])for(const j of[0,st.length])s+=P(L(yrs.map(y=>off(y,edge(y,j)))),'none',`stroke="${c}" stroke-width="${w}" stroke-linejoin="round"`);
 st.forEach((g,j)=>{s+=P(L([...yrs.map(y=>off(y,edge(y,j)-.5)),...yrs.slice().reverse().map(y=>off(y,edge(y,j+1)+.5))])+'Z',g.c);});
 // ripples that run with the water
 st.forEach((g,j)=>{const n=Math.floor(g.f(2084)*z/27);for(let q=1;q<n;q++){const f=q/n,ys=yrs.filter(y=>g.f(y)*z/n>4.5+(q*7%5)*1.3);if(ys.length>8)s+=P(L(ys.map(y=>off(y,edge(y,j)+g.f(y)*z*f))),'none',`stroke="#fff" stroke-width="1.7" opacity=".2" stroke-dasharray="${q%2?'84 30':'44 38'}" stroke-dashoffset="${q*37%120}" stroke-linecap="round"`);}});
 // paler water for the years still to come
 {const f=[2024,...yrs.filter(y=>y>2024)];s+=P(L([...f.map(y=>off(y,edge(y,0))),...f.slice().reverse().map(y=>off(y,edge(y,st.length)))])+'Z',cream,'opacity=".14"');}
 // a crossing at each marked year
 for(const y of[1850,1900,1950,2000,2026,2050,2084]){const w=sum(y)*z/2+(y<2000?14:0),a=off(y,-w),b=off(y,w);s+=Ln(a[0],a[1],b[0],b[1],y<2000?ink:cream,y===2026?5:3,y===2084?'stroke-dasharray="3 10" stroke-linecap="round"':'');}
 const pill=(y,b)=>{const q=at(y),a=String(y),w1=K.width(a,26,'plex',700),w=w1+K.width(b,26,'plex',500)+46;s+=B(q.x-w/2,q.y-22,w,44,cream,22)+T(q.x-w/2+17,q.y+9,a,{s:26,w:700,c:ink})+T(q.x-w/2+17+w1+12,q.y+9,b,{s:26,w:500,c:ink});};
 pill(1850,'1.3 billion');pill(1900,'1.6 billion');pill(1950,'2.5 billion');pill(2000,'6.2 billion');pill(2026,'8.3 billion');pill(2050,'9.7 billion');pill(2084,'peak, 10.3 billion');
 // names in the wide water
 const mid=(y,n)=>{const j=st.findIndex(g=>g.n===n);return off(y,(edge(y,j)+edge(y,j+1))/2);},ct=n=>st.find(g=>g.n===n).t;
 for(const[n,sz,dy]of[['Africa',108,32],['India',72,20],['Rest of Asia',70,20]]){const q=mid(2067,n);s+=T(q[0],q[1]+dy,n,{s:sz,f:'serif',a:'middle',c:ct(n)});}
 for(const[n,sz]of[['North America',36],['South America',31],['Europe',36]]){const q=mid(2065,n);s+=T(q[0]+sz*.32,q[1],n,{s:sz,f:'serif',a:'middle',c:ct(n),r:-90});}
 // shares at the source and at the mouth
 const sh=(n,y)=>Math.round(st.find(g=>g.n===n).f(y)/sum(y)*100);
 for(const n of['North America','South America','Europe','Rest of Asia','India','Africa']){const q=mid(2098,n),sm=n==='South America';s+=T(q[0],k.bottom-14,sh(n,2100)+'%',{s:sm?27:n==='Africa'?70:46,f:sm?'plex':'serif',w:sm?600:400,a:'middle',c:ct(n)});}
 {let y=794;s+=T(72,y,'1800',{s:88,f:'serif'})+T(72,y+42,'983 million people',{s:28,w:600});y+=88;for(const[n,c,v]of[['Rest of Asia',st[3].c,sh('Rest of Asia',1800)],['India',st[4].c,sh('India',1800)],['Europe',st[2].c,sh('Europe',1800)],['Africa',st[5].c,sh('Africa',1800)],['Americas',st[0].c,Math.round((st[0].f(1800)+st[1].f(1800))/sum(1800)*100)]]){s+=B(72,y-20,24,24,c,4)+T(108,y,v+'%',{s:27,w:700})+T(176,y,n,{s:27,c:k.soft});y+=39;}}
 {const x=1368,y=k.top+76;s+=T(x,y,'India',{s:108,f:'serif',a:'end',c:'#c94f00'});[['20 crore','in 1800'],['148 crore','in 2026'],['170 crore','at the peak in 2061'],['151 crore','in 2100']].forEach(([a,b],i)=>{s+=T(x,y+58+i*76,a,{s:38,w:600,a:'end'})+T(x,y+88+i*76,b,{s:26,a:'end',c:k.soft});});}
 // the river must never fold: every bank has to move forward
 for(const j of[0,st.length])for(let i=1;i<yrs.length;i++){const a=off(yrs[i-1],edge(yrs[i-1],j)),b=off(yrs[i],edge(yrs[i],j)),q=at(yrs[i]);if((b[0]-a[0])*-q.ry+(b[1]-a[1])*q.rx<=.5)console.log('bank folds at',yrs[i],j);}
 return s;}});
// ---------- 7. night lights: the ten largest cities in four years, one light for every 5 lakh people
K.poster({slug:'biggest-cities',section:SEC,theme:'indigo',title:'Kolkata was the fifth largest city in 1950.\nIt is ninth now and New Delhi is fourth',deck:'The ten largest cities in each year, with millions of people. Each light is 5 lakh people. A city is its whole built up area. 2050 is a projection.',source:'UN World Urbanization Prospects 2025, via Our World in Data.',
links:['https://ourworldindata.org/grapher/population-of-the-worlds-largest-cities','https://www.un.org/development/desa/pd/world-urbanization-prospects-2025'],draw:k=>{
 const R=D.cities.rows,ys=['1950','2000','2025','2050'],X=[112,452,806,1166],reg={'New York':'w','London':'w','Moscow':'w','Paris':'w','Buenos Aires':'w','Los Angeles':'w','Mexico City':'w','Sao Paulo':'w','Cairo':'w'},IN={'Kolkata':1,'New Delhi':1},nm=n=>n==='Sao Paulo'?'São Paulo':n;
 const col=n=>IN[n]?'#ffc21a':reg[n]?'#6fb7ff':'#ffe9c4',q=8.15,rad_=v=>q*Math.sqrt(v/1e6),pos={};let s=`<defs>${rad('gy',[[0,'#ffc21a',.75],[.55,'#ff9d00',.28],[1,'#ff9d00',0]])}${rad('gw',[[0,'#ffe2ad',.42],[.55,'#ffcf8a',.14],[1,'#ffcf8a',0]])}${rad('gb',[[0,'#5aa9ff',.5],[.55,'#3f86e8',.17],[1,'#3f86e8',0]])}</defs>`;
 const top=k.top+66,bot=k.bottom-2;
 ys.forEach((y,c)=>{const a=R[y].map(([n,v])=>({n,v,r:rad_(v)})),h=d3.sum(a,d=>2*d.r),gap=c===0?26:(bot-top-h)/9*(c===1?.86:1),tot=h+gap*9;let yy=(top+bot)/2-tot/2;for(const d of a){pos[y+d.n]=[X[c],yy+d.r,d.r];yy+=2*d.r+gap;}s+=T(X[c]-(c?0:40),k.top+30,y,{s:60,f:'serif',a:c?'middle':'start'});});
 // links between the same city in two years
 for(let c=0;c<3;c++)for(const[n]of R[ys[c]]){const a=pos[ys[c]+n],b=pos[ys[c+1]+n];if(!b)continue;const on=IN[n],x1=a[0]+a[2]+22+Math.max(K.width(nm(n),on?27:23,'plex',on?700:500),K.width('00.0',on?25:22,'plex',on?600:400)),x2=b[0]-b[2]-12;s+=P(`M${n1(x1)} ${n1(a[1])}C${n1(x1+(x2-x1)*.55)} ${n1(a[1])} ${n1(x2-(x2-x1)*.45)} ${n1(b[1])} ${n1(x2)} ${n1(b[1])}`,'none',`stroke="${col(n)}" stroke-width="${on?5:2}" opacity="${on?1:.42}" stroke-linecap="round"`);}
 // the lights
 ys.forEach(y=>{for(const[n,v]of R[y]){const[x,yy,r]=pos[y+n],m=Math.round(v/5e5),g=IN[n]?'gy':reg[n]?'gb':'gw';s+=C(x,yy,r*1.75,`url(#${g})`);const a=2.39996,sp=r/Math.sqrt(m);let d='';for(let i=0;i<m;i++){const rr=sp*Math.sqrt(i+.5),t=i*a;d+=C(x+rr*Math.cos(t),yy+rr*Math.sin(t),2.5,'#fff');}s+=`<g fill-opacity="1">${d.replaceAll('#fff',col(n))}</g>`;}});
 // names
 ys.forEach((y,c)=>{R[y].forEach(([n,v],i)=>{const[x,yy,r]=pos[y+n],on=IN[n],lx=x+r+12;s+=T(lx,yy-1,nm(n),{s:on?27:23,w:on?700:500,c:on?'#ffc21a':'#fff',halo:'#120f33',hw:7})+T(lx,yy+(on?27:24),(v/1e6).toFixed(1),{s:on?25:22,w:on?600:400,c:on?'#ffc21a':k.soft,halo:'#120f33',hw:7});});});
 // the key, in the free corner
 {const y=k.bottom-150;s+=C(80,y-9,9,'#6fb7ff')+T(100,y,'Outside Asia',{s:26,w:700,c:'#6fb7ff'})+T(72,y+42,'Six of the ten in 1950,',{s:25})+T(72,y+76,'only Cairo now',{s:25})+T(72,y+126,'Yellow is India',{s:25,w:600,c:'#ffc21a'});}
 return s;}});
// ---------- 8. a passport page: every stamp's area is the number of foreign arrivals. Places come from data/world-and-india-stamps.js
K.poster({slug:'tourist-stamps',section:SEC,theme:'cobalt',title:'In 2024 France had 102 million visitors\nfrom abroad. India had 20.6 million',deck:'The ten most visited countries in the UN Tourism list for 2024, with India. Stamp area shows the arrivals, in millions. The list has no 2024 figure for China.',source:'UN Tourism Highlights, 2025 edition. For India, the Ministry of Tourism.',
links:['https://en.wikipedia.org/wiki/World_Tourism_rankings','https://tourism.gov.in/sites/default/files/2025-09/India%20Tourism%20Data%20Compendium%202025_1.pdf'],draw:k=>{
 const V=Object.fromEntries(D.tourists_2024.rows),J=JSON.parse(fs.readFileSync(__dirname+'/../data/world-and-india-stamps.json')),q=J.q,x0=72,x1=1368,y0=456,y1=1652,paper='#fcf5e3';
 const look={'France':['#1d3fae','plane'],'Spain':['#b3202c','sun'],'United States':['#5b2a86','plane'],'Turkey':['#0b7a68','ship'],'Italy':['#1c7a3f','train'],'Mexico':['#8a3b12','sun'],'United Kingdom':['#233a5e','train'],'Germany':['#2b2b2b','car'],'Japan':['#c0322b','plane'],'Greece':['#1565a8','ship'],'India':['#d44500','plane']};
 const S=J.S.filter(o=>o.n!=='box'),bx=J.S.find(o=>o.n==='box');{const A=V.India*q,ar=1.4,e=.13,h=Math.sqrt(A/(ar-(4-Math.PI)*e*e));S.push({n:'India',f:'r',h,w:h*ar,rx:h*e,x:bx.x-bx.w/2+h*ar/2+3,y:bx.y,rot:-3});}
 // a last nudge by hand to spread them evenly
 for(const[n,a,b]of[['Germany',62,70],['Mexico',2,20],['Greece',-28,70],['Japan',0,34],['United States',4,14],['Italy',0,6]]){const o=S.find(q=>q.n===n);o.x+=a;o.y+=b;}
 // check that every stamp has the area its number asks for
 for(const o of S){const a=o.f==='c'||o.f==='e'?Math.PI*o.w*o.h/4:o.f==='h'?2.598076*(o.w/2)**2:o.f==='o'?2.828427*o.r**2:o.w*o.h-(4-Math.PI)*o.rx**2;if(Math.abs(a/V[o.n]/q-1)>.004)console.log('area off',o.n,a/V[o.n]/q);}
 let s=`<defs><clipPath id="pg"><rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" rx="26"/></clipPath><filter id="ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 4.85" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter></defs>`;
 s+=B(x0+7,y0+9,x1-x0,y1-y0,'#06175e',26,'opacity=".55"')+B(x0,y0,x1-x0,y1-y0,paper,26)+'<g clip-path="url(#pg)">';
 for(let i=0;i<46;i++){const y=y0+i*28-20;let d='';for(let x=x0-10;x<=x1+10;x+=12)d+=(d?'L':'M')+n1(x)+' '+n1(y+16*Math.sin((x+i*37)/88)+9*Math.sin((x-i*19)/41));s+=P(d,'none',`stroke="${i%3?'#8fb5e8':'#e79bb0'}" stroke-width="1.3" opacity=".33"`);}
 s+=B(x0,(y0+y1)/2-26,x1-x0,26,'#000',0,'opacity=".035"')+Ln(x0,(y0+y1)/2,x1,(y0+y1)/2,'#b9ab88',2)+'</g>';
 const icon={plane:'<path d="M-24 5L-6 1L-15 -15L-9 -16L6 -2L20 -5C25 -6 28 -3 26 0C25 2 22 3 20 4L7 7L-2 22L-7 22L-4 9L-17 11L-22 17L-26 17Z"/>',ship:'<path d="M-24 4H24L17 17H-17ZM-13 -8H13V1H-13ZM-4 -18H4V-10H-4Z"/>',train:'<path d="M-15 -17H15C18 -17 19 -15 19 -12V9C19 12 17 14 14 14L20 21H13L8 15H-8L-13 21H-20L-14 14C-17 14 -19 12 -19 9V-12C-19 -15 -18 -17 -15 -17ZM-13 -11V0H13V-11Z"/>',car:'<path d="M-26 11V1C-26 -2 -24 -3 -21 -3L-14 -14H11L20 -3C24 -3 26 -1 26 3V11H20A6.5 6.5 0 0 1 7 11H-7A6.5 6.5 0 0 1 -20 11ZM-10 -9L-14 -3H0V-9ZM4 -9V-3H13L8 -9Z"/>',sun:'<path d="M0 -10A10 10 0 1 0 0 10A10 10 0 1 0 0 -10Z"/><path d="M0 -21V-14M0 21V14M-21 0H-14M21 0H14M-15 -15L-10 -10M15 15L10 10M15 -15L10 -10M-15 15L-10 10" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none"/>'};
 const outline=(o,g,a)=>{const W=o.w/2-g,H=o.h/2-g;if(o.f==='c'||o.f==='e')return`<ellipse rx="${n1(W)}" ry="${n1(H)}" ${a}/>`;const pg=(n,r,t)=>P(d3.range(n).map(i=>(i?'L':'M')+n1(r*Math.cos((i+t)*2*Math.PI/n))+' '+n1(r*Math.sin((i+t)*2*Math.PI/n))).join('')+'Z','none',a);if(o.f==='h')return pg(6,o.w/2-g*1.1547,0);if(o.f==='o')return pg(8,o.r-g*1.0824,.5);return`<rect x="${n1(-W)}" y="${n1(-H)}" width="${n1(2*W)}" height="${n1(2*H)}" rx="${n1(Math.max(3,o.rx-g))}" ${a}/>`;};
 for(const o of S){const on=o.n==='India',[ink,ic]=look[o.n],c=on?'#fff':ink,nm=o.n.toUpperCase().split(' '),unit=on||o.n==='France',val=V[o.n]>=100?'102':V[o.n].toFixed(1);
  const maxW=o.w*(o.f==='r'?.80:o.f==='h'?.72:.71),room=o.h*(o.f==='r'?.77:o.f==='h'?.76:.70);
  // shrink the whole block until it fits the stamp both ways
  let z=2;const m=()=>{const ns=43*z,vs=108*z,ih=44*z,us=unit?Math.max(21,24*z):0,w=Math.max(...nm.map(t=>K.width(t,ns,'plex',700)+t.length*2.2*z),K.width(val,vs,'serif'),unit?K.width('million',us,'plex',600):0);return{ns,vs,ih,us,w,h:ih+8*z+nm.length*ns*.98+vs*.80+(unit?us*1.25:0)};};while(z>.3&&(m().w>maxW||m().h>room))z-=.01;const b=m();
  let g=on?outline(o,0,`fill="${ink}"`):outline(o,3.5,`fill="${ink}" fill-opacity=".075" stroke="${ink}" stroke-width="7"`).replace('fill="none" ','');g+=outline(o,on?9:16,`fill="none" stroke="${c}" stroke-width="2.2"`);
  let y=-b.h/2;g+=`<g transform="translate(0 ${n1(y+b.ih/2)}) scale(${n2(z)})" fill="${c}" fill-rule="evenodd" color="${c}">${icon[ic]}</g>`;y+=b.ih+8*z;
  for(const t of nm){g+=T(1.1*z,y+b.ns*.80,t,{s:Math.max(20,b.ns),w:700,a:'middle',c,ls:n1(2.2*z)});y+=b.ns*.98;}
  g+=T(0,y+b.vs*.72,val,{s:b.vs,f:'serif',a:'middle',c});y+=b.vs*.80;if(unit)g+=T(0,y+b.us*.95,'million',{s:b.us,w:600,a:'middle',c});
  s+=`<g transform="translate(${n1(o.x)} ${n1(o.y)}) rotate(${n1(o.rot)})" ${on?'':'filter="url(#ink)"'}>${g}</g>`;}
 // what India's figure holds
 {const x=S.at(-1).x+S.at(-1).w/2+30,y=bx.y-46,c='#5a4a2c';s+=T(x,y,'9.95 million were',{s:26,w:600,c:'#2d2412'})+T(x,y+34,'foreign nationals. The',{s:26,c})+T(x,y+68,'rest were Indians who',{s:26,c})+T(x,y+102,'live abroad.',{s:26,c});}
 return s;}});
// ---------- 9. a palace with 227 doors, one for each destination in the index
K.poster({slug:'passport-doors',section:SEC,theme:'plum',title:'An Indian passport opens 55 of 227 doors.\nA Singapore passport opens 193 of them',deck:'Places a passport holder can enter without getting a visa before the trip, out of 227 in the index, October 2026. Some give a visa on arrival.',source:'Henley Passport Index, October 2026, via Business Today and News24.',
links:['https://www.businesstoday.in/nri/story/henley-passport-index-2026-indian-passport-climbs-to-84th-rank-visa-free-countries-falls-to-55-561651-2026-10-14','https://www.henleyglobal.com/passport-index'],draw:k=>{
 // floors from the ground up: 55 doors, then 138 more to reach 193, then the last 34
 const floors=[19,19,17,23,23,23,23,23,23,13,11,7,3],h=77,cx=720,pit=55,dw=34,dh=54,lit='#ffd23f',cool='#a5ebff',sign='#4a1150',ledge='#ffd9c8';
 let s=`<defs>${lin('wall',[[0,'#f3aaa6'],[1,'#d66d82']])}${lin('dome',[[0,'#ffd3bd'],[1,'#e48a8f']])}${lin('glow',[[0,'#fffbd0'],[1,'#ffb516']])}${lin('cool',[[0,'#f2fdff'],[1,'#7fd8f4']])}${rad('halo',[[0,'#ffe27a',.75],[1,'#ffd23f',0]])}</defs>`;
 const ground=k.bottom-6,fy=[];{let y=ground;floors.forEach((n,i)=>{if(i===3||i===9)y-=58;fy.push(y);y-=h;});}
 const wall=(w,yt,yb,r=0)=>P(`M${cx-w} ${n1(yb)}V${n1(yt+r)}Q${cx-w} ${n1(yt)} ${cx-w+r} ${n1(yt)}H${cx+w-r}Q${cx+w} ${n1(yt)} ${cx+w} ${n1(yt+r)}V${n1(yb)}Z`,'url(#wall)');
 const dome=(x,y,w,t)=>P(`M${n1(x-w/2)} ${n1(y)}C${n1(x-w*.62)} ${n1(y-t*.50)} ${n1(x-w*.16)} ${n1(y-t*.70)} ${n1(x)} ${n1(y-t)}C${n1(x+w*.16)} ${n1(y-t*.70)} ${n1(x+w*.62)} ${n1(y-t*.50)} ${n1(x+w/2)} ${n1(y)}Z`,'url(#dome)')+B(x-w/2-4,y-3,w+8,6,ledge,2)+C(x,y-t-2,Math.max(2.6,w*.045),ledge);
 const arch=(x,y,w,t)=>`M${n1(x-w/2)} ${n1(y)}V${n1(y-t*.55)}C${n1(x-w/2)} ${n1(y-t*.80)} ${n1(x-w*.2)} ${n1(y-t*.86)} ${n1(x)} ${n1(y-t)}C${n1(x+w*.2)} ${n1(y-t*.86)} ${n1(x+w/2)} ${n1(y-t*.80)} ${n1(x+w/2)} ${n1(y-t*.55)}V${n1(y)}Z`;
 const door=(x,y,t)=>{const a=arch(x,y,dw,dh);if(t===2)return P(a,'#471142','stroke="#b9546e" stroke-width="6" paint-order="stroke"')+Ln(x,y-dh*.82,x,y,'#6d2c5b',2)+C(x-4.5,y-20,2,'#b0628a')+C(x+4.5,y-20,2,'#b0628a');
  const leaf=t?'#2f7d9f':'#a63a16',L=(q)=>P(`M${n1(x+q*dw/2)} ${n1(y)}V${n1(y-dh*.55)}C${n1(x+q*dw/2)} ${n1(y-dh*.70)} ${n1(x+q*dw*.42)} ${n1(y-dh*.77)} ${n1(x+q*dw*.29)} ${n1(y-dh*.82)}V${n1(y+5)}Z`,leaf);
  return P(a,t?'url(#cool)':'url(#glow)','stroke="#fff3df" stroke-width="6" paint-order="stroke"')+L(-1)+L(1);};
 const wd=i=>i<9?648:Math.round(floors[i]*pit/2+17);
 // the walls, the small domes on each step of the roof and the great dome
 s+=wall(648,fy[2]-h,k.bottom)+wall(648,fy[8]-h,fy[3]+8);
 for(let i=12;i>=9;i--)s+=wall(wd(i),fy[i]-h+6,fy[i]+8,22);
 for(let i=9;i<12;i++){const a=wd(i+1),b=wd(i),x=(a+b)/2+1,w=Math.min(46,(b-a)*.62);for(const q of[-1,1])s+=dome(cx+q*x,fy[i]-h+7,w,w*1.05);}
 s+=dome(cx,fy[12]-h+8,150,56);
 // the doors
 let n=0;floors.forEach((m,i)=>{const st=i<3?1240/19:pit,t=i<3?0:i<9?1:2;if(!t)for(let j=0;j<m;j++)s+=`<ellipse cx="${n1(cx+(j-(m-1)/2)*st)}" cy="${n1(fy[i]-30)}" rx="34" ry="44" fill="url(#halo)"/>`;for(let j=0;j<m;j++){s+=door(cx+(j-(m-1)/2)*st,fy[i]-3,t);n++;}s+=B(cx-wd(i)-(i<9?0:7),fy[i]+1,2*wd(i)+(i<9?0:14),7,ledge,2);});
 if(n!==227)console.log('doors',n);
 // two signboards
 const board=(y,t,c)=>B(62,y,1316,50,sign,8,`stroke="${ledge}" stroke-width="3"`)+T(cx,y+37,t,{s:38,f:'serif',a:'middle',c});
 s+=board(fy[2]-h-54,'55 doors open to an Indian passport',lit)+board(fy[8]-h-54,'193 doors open to a Singapore passport',cool);
 // other passports, beside the roof
 const row=(x,y,v,a,c=cool)=>{s+=T(x,y,v,{s:62,f:'serif',c});a.forEach((t,i)=>{s+=T(x+96,y-(a.length>1?25:8)+i*32,t,{s:26,w:500,c:c===lit?lit:k.ink});});};
 const yy=k.top+50;row(72,yy,188,['for Japan, the UAE','and South Korea']);row(72,yy+94,187,['for Sweden']);row(72,yy+188,186,['for France, Italy,','Germany, Spain']);
 row(1118,yy,184,['for the UK']);row(1118,yy+94,180,['for the USA']);row(1118,yy+188,55,['for India'],lit);
 return s;}});
// ---------- 10. one great glass of tea, with a mark for each country at its kilos per person
K.poster({slug:'tea-glasses',section:SEC,theme:'maroon',title:'Turkey uses 2.9 kg of black tea per person\na year. India uses 800 grams',deck:'Dry black tea used in 2022, divided by the number of people. The height of each mark is to scale. Green tea is not counted, so China and Japan are left out.',source:'FAO Intergovernmental Group on Tea, January 2024. UN population for 2022.',
links:['https://www.fao.org/3/cc9417en/cc9417en.pdf','https://ourworldindata.org/grapher/population-with-un-projections'],draw:k=>{
 const Z=D.black_tea_2022_tonnes,N=D.population_2022,v=n=>Z[n]*1000/N[n],T0=v('Turkey'),I0=v('India');
 const left=['Ireland','United Kingdom','Saudi Arabia','Iran','Russia','Kenya','Sri Lanka','United States'],right=['Libya','Iraq','Pakistan','Malaysia','Egypt','Bangladesh','Poland','Germany'];
 const cx=720,base=k.bottom-54,px=338,Y=q=>base-q*px,tw=q=>236+q*47,xL=q=>cx-tw(q),xR=q=>cx+tw(q),rim=3.16,ink='#3a1206',gold='#ffc62e';
 let s=`<defs>${lin('tea',[[0,'#f6bd74'],[.4,'#dd8f43'],[1,'#b5622a']])}${lin('deep',[[0,'#a34a16'],[1,'#5e2409']])}${lin('gl',[[0,'#ffffff',.42],[.07,'#ffffff',.10],[.16,'#ffffff',.20],[.24,'#ffffff',0],[.80,'#ffffff',0],[.93,'#ffffff',.16],[1,'#ffffff',.34]],0)}${rad('glow',[[0,'#ff9d3c',.38],[1,'#ff9d3c',0]])}<filter id="bl" x="-60%" y="-30%" width="220%" height="160%"><feGaussianBlur stdDeviation="9"/></filter></defs>`;
 s+=`<ellipse cx="${cx}" cy="${Y(1.5)}" rx="700" ry="650" fill="url(#glow)"/>`;
 // steam
 for(const[x,o,h]of[[-150,.34,0],[0,.46,14],[150,.34,0]])s+=P(`M${cx+x} ${Y(T0)-6}C${cx+x-46} ${Y(T0)-46} ${cx+x+50} ${Y(T0)-70} ${cx+x+4} ${Y(T0)-108}C${cx+x-24} ${Y(T0)-128} ${cx+x+18} ${Y(T0)-138} ${cx+x+10} ${Y(T0)-148-h}`,'none',`stroke="#ffe9cf" stroke-width="22" stroke-linecap="round" opacity="${o}" filter="url(#bl)"`);
 const body=(a,b)=>`M${n1(xL(a))} ${n1(Y(a))}L${n1(xL(b))} ${n1(Y(b))}H${n1(xR(b))}L${n1(xR(a))} ${n1(Y(a))}Z`;
 // the glass: outer wall, thick foot, tea, ribs, shine
 const w=15,ft=34;s+=P(`M${n1(xL(rim)-w)} ${n1(Y(rim))}L${n1(xL(0)-w+2)} ${base+ft-8}Q${n1(xL(0)-w+3)} ${base+ft} ${n1(xL(0)-w+12)} ${base+ft}H${n1(xR(0)+w-12)}Q${n1(xR(0)+w-3)} ${base+ft} ${n1(xR(0)+w-2)} ${base+ft-8}L${n1(xR(rim)+w)} ${n1(Y(rim))}Z`,'#ffffff','fill-opacity=".17" stroke="#fff3e2" stroke-opacity=".85" stroke-width="3.5" stroke-linejoin="round"');
 s+=P(body(0,T0),'url(#tea)')+P(body(0,I0),'url(#deep)');
 for(let i=-8;i<=8;i++){if(!i)continue;const f=i/9,top=2.42,x0=cx+f*tw(0),x1=cx+f*tw(top);s+=P(`M${n1(x0)} ${base}L${n1(x1)} ${n1(Y(top))}`,'none','stroke="#fff" stroke-width="3" opacity=".11"')+P(`M${n1(x0+4)} ${base}L${n1(x1+4)} ${n1(Y(top))}`,'none','stroke="#4a1805" stroke-width="3" opacity=".10"');}
 // the surface with small bubbles
 s+=`<ellipse cx="${cx}" cy="${n1(Y(T0))}" rx="${n1(tw(T0))}" ry="21" fill="#fbd6a0"/><ellipse cx="${cx}" cy="${n1(Y(T0)+2)}" rx="${n1(tw(T0)-12)}" ry="15.500" fill="#e9a662"/>`;
 for(let i=0;i<34;i++){const a=i*2.39996,r=i%3?1:.93;s+=C(cx+(tw(T0)-20)*r*Math.cos(a),Y(T0)+16*r*Math.sin(a),2.6+(i*7%5)*.9,'#ffe7c2','opacity=".85"');}
 s+=P(body(0,rim),'url(#gl)');
 // kilo lines
 for(const q of[1,2]){s+=Ln(xL(q)+6,Y(q),xR(q)-6,Y(q),'#5b2208',2,'stroke-dasharray="2 9" stroke-linecap="round" opacity=".75"')+T(cx,Y(q)-12,q+' kg',{s:26,w:600,a:'middle',c:ink});}
 // marks and names on both sides, spread so that no two touch
 const side=(list,q)=>{const L=list.map(n=>({n,v:v(n),y:Y(v(n))})).sort((a,b)=>a.y-b.y),g=43;L.forEach(d=>d.t=d.y);for(let it=0;it<500;it++)for(let i=1;i<L.length;i++){const o=g-(L[i].t-L[i-1].t);if(o>0){L[i].t+=o/2;L[i-1].t-=o/2;}}
  for(const d of L){const e=q<0?xL(d.v):xR(d.v),X=cx+(q<0?-364:372);s+=P(`M${n1(X-q*2)} ${n1(d.t)}H${n1(X-q*24)}L${n1(e+q*20)} ${n1(d.y)}H${n1(e-q*34)}`,'none',`stroke="#ffe3bd" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`)+C(e-q*34,d.y,4.5,'#ffe3bd');
   const nm={'United Kingdom':'UK','United States':'USA'}[d.n]||d.n,val=d.v.toFixed(2)+' kg';if(q<0)s+=T(X-10,d.t+10,val,{s:28,w:600,a:'end',c:gold})+T(X-10-112,d.t+10,nm,{s:28,w:500,a:'end'});else s+=T(X+10,d.t+10,val,{s:28,w:600,c:gold})+T(X+10+112,d.t+10,nm,{s:28,w:500});}};
 side(left,-1);side(right,1);
 // the two countries as a share of all black tea
 const sh=n=>Math.round(Z[n]/Z.World*100)+'%';for(const[x,a,n]of[[72,'start','India'],[1368,'end','Turkey']])s+=T(x,k.top+230,sh(n),{s:128,f:'serif',a,c:gold})+T(x,k.top+274,'of the world’s',{s:28,w:500,a})+T(x,k.top+310,'black tea is',{s:28,w:500,a})+T(x,k.top+346,'used in '+n,{s:28,w:500,a});
 // Turkey at the brim, India below
 s+=T(cx,Y(T0)+124,'Turkey',{s:104,f:'serif',a:'middle',c:ink})+T(cx,Y(T0)+186,v('Turkey').toFixed(2)+' kg',{s:46,w:600,a:'middle',c:ink});
 s+=Ln(xL(I0),Y(I0),xR(I0),Y(I0),gold,7)+T(cx,Y(I0)+126,'India',{s:128,f:'serif',a:'middle',c:gold})+T(cx,Y(I0)+188,v('India').toFixed(2)+' kg',{s:50,w:600,a:'middle',c:'#fff'});
 return s;}});
