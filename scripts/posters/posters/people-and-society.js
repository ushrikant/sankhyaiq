// Ten posters on people and society. Number ten, hundred-grandmasters, lives in samples.js
const K=require('../kit'),fs=require('fs'),{T,para,C,B,P,Ln,G,arc,polar,lin,rad,d3,fmt,n2,width}=K;
const D=JSON.parse(fs.readFileSync(__dirname+'/../data/people-and-society.json')),SEC='people-and-society';
// ---------- 1. Lamps: babies who now live
K.poster({slug:'babies-saved',section:SEC,theme:'indigo',title:'127 more Indian babies in every 1,000\nnow live to see their first birthday',deck:'In 1960, 150 of every 1,000 babies born in India died before the age of one. Each band shows those 150 as lamps. A lit lamp is a baby who now lives.',source:'World Bank, World Development Indicators: infant mortality rate per 1,000 live births, India, 1960 to 2024.',
links:['https://data.worldbank.org/indicator/SP.DYN.IMRT.IN?locations=IN'],draw:k=>{const N=150,cols=30,rows=5,x0=258,cw=33,ch=25.4,y0=k.top+30,bh=(k.bottom-2-y0)/8;let s=`<defs>${rad('gl',[[0,'#ffc14d',.85],[.35,'#ff9d1e',.34],[1,'#ff7a00',0]])}${lin('fl',[[0,'#fffbe0'],[.45,'#ffdc4a'],[1,'#ff9a1f']])}
 <g id="gw"><circle cy="-5" r="21" fill="url(#gl)"/></g>
 <g id="on"><path d="M-10 4h20c-.6 5.400-4.800 8-10 8s-9.400-2.600-10-8z" fill="#ef7a3c"/><path d="M0-12.500C4.600-6.500 5.600-3.200 4.500-.2 3.700 2.300 2 3.600 0 3.600s-3.700-1.300-4.500-3.800C-5.600-3.200-4.600-6.500 0-12.500z" fill="url(#fl)"/></g>
 <g id="off"><path d="M-10 4h20c-.6 5.400-4.800 8-10 8s-9.400-2.600-10-8z" fill="#4b4596"/><path d="M-1 4v-5h2v5z" fill="#625ab3"/></g></defs>`;
 s+=T(72,k.top+4,'Year',{s:23,c:k.soft})+T(1368,k.top+4,'Died, of every 1,000 born',{s:23,c:k.soft,a:'end'});
 D.imr.forEach(([y,v],i)=>{const dead=Math.round(v),lit=N-dead,yy=y0+i*bh,mid=yy+rows*ch/2;s+=Ln(72,yy-8.500,1368,yy-8.500,'rgba(255,255,255,.13)',1.2);
  let on='',off='',gw='';for(let j=0;j<N;j++){const c=Math.floor(j/rows),r=j%rows,at=`x="${n2(x0+c*cw)}" y="${n2(yy+15+r*ch)}"`;if(j<lit){on+=`<use href="#on" ${at}/>`;gw+=`<use href="#gw" ${at}/>`;}else off+=`<use href="#off" ${at}/>`;}s+=off+`<g style="mix-blend-mode:screen" opacity=".62">${gw}</g>`+on;
  s+=T(72,mid+(lit?8:20),y,{s:60,f:'serif'});if(lit)s+=T(74,mid+40,lit+' lit',{s:24,w:600,c:'#ffcf4d'});
  s+=T(1368,mid+22,dead,{s:72,f:'serif',a:'end',c:i===7?'#ffcf4d':'#ffffff'});});
 return s;}});
// ---------- 2. Kites: life expectancy by state
K.poster({slug:'life-expectancy-states',section:SEC,theme:'sky',title:'People in Kerala live almost 11 years\nlonger than people in Chhattisgarh',deck:'Each kite flies at the life expectancy at birth of one state, averaged over 2020 to 2024. The life tables cover 22 large states and territories.',source:'Sample Registration System life tables, 2020 to 2024, from the RBI Handbook of Statistics on Indian States, 2026.',
links:['https://rbidocs.rbi.org.in/rdocs/Publications/PDFs/7T_HSI3011202667FF2AA86D8645D5BAD19C83BF7ED659.PDF'],draw:k=>{const yTop=k.top+58,yBot=1408,Y=v=>yTop+(75.6-v)*(yBot-yTop)/(75.6-64.7);
 const items=[['India',D.life.India,1],...D.life.states.map(r=>[r[0],r[1],0])].map(([n,v,big])=>{const z=big?1.32:1,fs=big?30:23;return{n,v,big,z,fs,y:Y(v),w:113*z,lw:width(n,fs,'plex',big?700:600)+18,pin:n==='Chhattisgarh'?780:big?728:0};});
 // find the sideways places: no kite or name may touch another
 const box=(o,x)=>[[x-o.w/2,o.y-54*o.z,x+o.w/2,o.y+62*o.z],[x-o.lw/2,o.y+62*o.z,x+o.lw/2,o.y+62*o.z+o.fs*1.2]],ov=(a,b)=>Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0]))*Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1]));
 const rnd=d3.randomLcg(.37),half=o=>Math.max(o.w,o.lw)/2,lo=o=>150+half(o),hi=o=>1366-half(o);let best=null,bc=1e18;
 for(let t=0;t<40;t++){const xs=items.map(o=>o.pin||lo(o)+rnd()*(hi(o)-lo(o)));const cost=(i,x)=>{let c=0;const A=box(items[i],x);for(let j=0;j<items.length;j++)if(j!==i){const Bx=box(items[j],xs[j]);for(const a of A)for(const b of Bx)c+=ov(a,b)*14+(ov(a,b)>0?400:0);const dy=Math.abs(items[i].y-items[j].y),dx=Math.abs(x-xs[j]);if(dy<190)c+=Math.max(0,190-dx)*3*(1-dy/190);}return c;};
  for(let s=0,T0=9000;s<26000;s++){const i=Math.floor(rnd()*items.length),o=items[i];if(o.pin)continue;const nx=Math.max(lo(o),Math.min(hi(o),rnd()<.4?lo(o)+rnd()*(hi(o)-lo(o)):xs[i]+(rnd()-.5)*160)),dc=cost(i,nx)-cost(i,xs[i]);if(dc<0||rnd()<Math.exp(-dc/(T0*(1-s/26000)**3+1)))xs[i]=nx;}
  let c=0;items.forEach((o,i)=>c+=cost(i,xs[i]));if(c<bc){bc=c;best=xs.slice();}}
 items.forEach((o,i)=>o.x=best[i]+({Bihar:22,'Andhra Pradesh':-1}[o.n]||0));
 let s=`<defs>${lin('roof',[[0,'#0b2c4f'],[1,'#081f38']])}</defs>`;
 for(let v=65;v<=75;v+=1)s+=Ln(v%5?150:150,Y(v),1368,Y(v),v%5?'rgba(21,101,192,.13)':'rgba(21,101,192,.34)',v%5?1.2:2)+(v%5===0?T(72,Y(v)+10,v,{s:36,f:'serif',c:'#1565c0'})+T(74,Y(v)+34,'years',{s:20,c:k.soft}):'');
 // rooftops and the people who hold the strings
 const roofs=[[34,170,1572,150],[204,128,1540,262],[332,160,1590,398],[492,122,1556,560],[614,184,1582,668],[798,130,1548,892],[928,176,1586,1006],[1104,124,1552,1178],[1228,178,1578,1306]];
 const hands=[];let sk='';roofs.forEach(([x,w,y,px],i)=>{sk+=B(x,y,w,1662-y,'url(#roof)')+B(x-5,y-9,w+10,12,'#0b2c4f',2);const py=y-9;hands.push([px+(px<720?13:-13),py-66]);const d=px<720?1:-1;sk+=C(px,py-52,9.5,'#081f38')+P(`M${px-10} ${py}L${px-8} ${py-30}Q${px} ${py-44} ${px+8} ${py-30}L${px+10} ${py}h-7l-3-16-3 16z`,'#081f38')+P(`M${px+d*4} ${py-36}L${px+d*14} ${py-64}`,'none','stroke="#081f38" stroke-width="6" stroke-linecap="round"')+P(`M${px-d*5} ${py-35}L${px-d*13} ${py-20}L${px-d*2} ${py-16}`,'none','stroke="#081f38" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"');if(i===0||i===2||i===6){const tx=i===0?x+30:x+w-58;sk+=P(`M${tx} ${py}v-9h34v9`,'none','stroke="#081f38" stroke-width="4"')+B(tx-1,py-38,36,30,'#081f38',6)+B(tx+7,py-44,20,8,'#081f38',3);}for(let q=0;q<3;q++){const wx=x+16+q*(w-40)/2.4;sk+=B(wx,y+22,16,22,'rgba(255,214,102,.75)',2);}});
 const bx=items.slice().sort((a,b)=>a.x-b.x);bx.forEach((o,i)=>{const h=hands[Math.min(8,Math.floor(i*9/bx.length))],mx=(o.x+h[0])/2+(o.x<h[0]?-1:1)*18,my=(o.y+h[1])/2+Math.min(60,(h[1]-o.y)*.12);s+=P(`M${n2(o.x)} ${n2(o.y)}Q${n2(mx)} ${n2(my)} ${n2(h[0])} ${n2(h[1])}`,'none',`stroke="${o.big?'#d00000':'#4b6379'}" stroke-width="${o.big?2.4:1.300}" opacity="${o.big?.8:.42}"`);});
 const cols=[['#1565c0','#0d47a1','#90caf9'],['#7b2cbf','#5a189a','#d6b4ff'],['#06806a','#04604f','#8fe3cf'],['#d81b60','#ad1457','#ffb3cd'],['#ffb01f','#f28c0f','#fff0c2'],['#0288a7','#01657d','#a5e6f5']];
 items.slice().sort((a,b)=>a.big-b.big||b.y-a.y).forEach((o,i)=>{const[c,d,l]=o.big?['#d00000','#9d0208','#ffd6a5']:cols[i%6],ink=!o.big&&i%6===4?'#231200':'#ffffff';
  s+=G(`translate(${n2(o.x)} ${n2(o.y)}) scale(${o.z})`,P('M0-54L51-4L0 46L-51-4Z',c)+P('M0-54L51-4L0 46Z',d,'opacity=".55"')+P('M0-54L19-35.400Q0-26-19-35.400Z',l)+P('M0 40L13 61H-13Z',l)+P('M-51-4Q0-50 51-4M0-54V-28M0 20V46','none',`stroke="${l}" stroke-width="1.600" opacity=".7"`))+T(o.x,o.y+(o.big?14:11),o.v.toFixed(1),{s:o.big?48:37,f:'serif',a:'middle',c:ink})+T(o.x,o.y+62*o.z+o.fs*.92,o.n,{s:o.fs,w:o.big?700:600,a:'middle',c:o.big?'#b00000':k.ink,halo:'#e2f1ff',hw:7});});
 return s+sk;}});
// ---------- 3. The race: every Olympic 100 m champion against Bolt
K.poster({slug:'fastest-olympics',section:SEC,theme:'charcoal',title:'Usain Bolt in 2012 would beat the first\nOlympic champion by almost 20 metres',deck:'All 30 men’s Olympic 100 m champions in one race, frozen as Bolt finishes in 9.63 seconds. Metres behind = 100 times (1 minus 9.63 divided by the winning time).',source:'Olympic results in the Bokeh sprint dataset and Topend Sports. Official times up to 1964 are in tenths of a second.',
links:['https://www.topendsports.com/events/summer/sports/aths-100m.htm','https://en.wikipedia.org/wiki/100_metres_at_the_Olympics'],draw:k=>{const n=D.sprint.length,y0=k.top+42,lh=(k.bottom-42-y0)/n,xF=1200,px=47.500,X=d=>xF-d*px,TR='#b5422b';let s='';
 const col={USA:'#5ad1ff',GBR:'#ffffff',JAM:'#ffd23f',CAN:'#ffa3b8'},other='#c3ec5b',C2=c=>col[c]||other;
 s+=B(72,y0,1296,n*lh,TR);const rnd=d3.randomLcg(.7);let sp='';for(let i=0;i<1500;i++)sp+=`M${n2(74+rnd()*1292)} ${n2(y0+2+rnd()*(n*lh-4))}h1.800`;s+=P(sp,'none','stroke="#fff" stroke-width="1.800" opacity=".13"');
 const ib=D.sprint.findIndex(r=>r[0]===2012);
 for(const m of[5,10,15,20])s+=Ln(X(m),y0,X(m),y0+n*lh,'rgba(255,255,255,.5)',2.200,'stroke-dasharray="6 9"')+T(X(m),y0-14,m+' m behind',{s:23,w:500,a:'middle',c:k.soft});
 s+=B(72,y0+ib*lh,1296,lh,'#7a1d10');
 for(let i=0;i<=n;i++)s+=Ln(72,y0+i*lh,1368,y0+i*lh,'rgba(255,255,255,.72)',i%n?1.700:5);
 for(let r=0;r<n*2;r++)for(let c=0;c<2;c++)s+=B(xF+c*lh/2,y0+r*lh/2,lh/2+.3,lh/2+.3,(r+c)%2?'#15161c':'#ffffff');
 s+=T(xF+lh/2,y0-14,'Finish',{s:23,w:600,a:'middle',c:'#ffffff'})+T(1368,y0-14,'Gap',{s:23,w:500,a:'end',c:k.soft});
 // a runner seen from above, chest at x, running to the right
 const run=(x,y,c)=>{const d=d3.color(c).darker(.55).formatHex();return G(`translate(${n2(x-6)} ${n2(y)})`,`<ellipse cx="-3" cy="6" rx="25" ry="10" fill="#000" opacity=".25"/><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M-3-4L-21-5" stroke="#2a1510" stroke-width="7"/><path d="M0 5L13 5.500" stroke="#2a1510" stroke-width="7"/><path d="M-27-5h-5" stroke="#fff" stroke-width="6"/><path d="M18 5.500h6" stroke="#fff" stroke-width="6"/><path d="M-1-11L9-14L17-9.500" stroke="${d}" stroke-width="5"/><path d="M-3 11L-14 14L-19 8.500" stroke="${d}" stroke-width="5"/></g><ellipse cx="-1" cy="0" rx="7.500" ry="13.500" fill="${c}"/><circle cx="3.500" cy="0" r="7.300" fill="#1c0f0a"/>`);};
 D.sprint.forEach(([y,name,co,t],i)=>{const d=100*(1-9.63/+t)+1e-9,x=X(d),cy=y0+i*lh+lh/2,b=y===2012,ty=cy+8.500,bg=b?'#7a1d10':TR,h={halo:bg,hw:9};s+=T(84,ty,y,{s:25,w:600,c:b?'#ffd23f':'#ffffff'});
  s+=run(x,cy,C2(co));const tm=t+' s',left=x-50,wn=width(name,24,'plex',600),wt=width(tm,24,'plex',500),c1=b?'#ffd23f':'#ffffff',c2=b?'#ffd23f':'#ffe9df';
  if(left-wn-wt-12>170)s+=T(left-wt-10,ty,name,{s:24,w:600,a:'end',c:c1,...h})+T(left,ty,tm,{s:24,w:500,a:'end',c:c2,...h});else s+=T(x+36,ty,name,{s:24,w:600,c:c1,...h})+T(x+36+wn+10,ty,tm,{s:24,w:500,c:c2,...h});
  s+=T(1358,ty,b?'0 m':d.toFixed(1)+' m',{s:24,w:b?700:500,a:'end',c:c1});});
 const cnt=c=>D.sprint.filter(r=>r[2]===c).length,it=[['United States '+cnt('USA'),col.USA],['Great Britain '+cnt('GBR'),col.GBR],['Jamaica '+cnt('JAM'),col.JAM],['Canada '+cnt('CAN'),col.CAN],['Five other countries, one win each',other]],W=it.map(([t])=>width(t,24,'plex',500)+28),gap=(1296-d3.sum(W))/4,ly=k.bottom+2;let x=72;it.forEach(([t,c],i)=>{s+=C(x+9,ly-8,9,c)+T(x+27,ly,t,{s:24,w:500,c:k.ink});x+=W[i]+gap;});
 return s;}});
// ---------- 4. One drop of blood, split by group
K.poster({slug:'blood-groups',section:SEC,theme:'pink',title:'O positive and B positive run in\n65 of every 100 Indians',deck:'Share of Indians with each blood group, from a 2021 review of studies across the country. Every patch of the drop is drawn to scale by area.',source:'Patidar and Dhiman, Distribution of ABO and Rh (D) Blood Groups in India: A Systematic Review, ISBT Science Series, 2021, as listed by Wikipedia.',
links:['https://en.wikipedia.org/wiki/Blood_type_distribution_by_country','https://pmc.ncbi.nlm.nih.gov/articles/PMC4140055'],draw:k=>{const {voronoiTreemap:VT}=require('d3-voronoi-treemap'),cx=720,R=468,cy=k.bottom-R-4,ty=k.top+4;
 // the drop: a circle and the two tangents from the tip, so that it is convex
 const be=Math.acos(R/(cy-ty)),pol=[[cx,ty]];for(let i=0;i<=200;i++){const t=-Math.PI/2+be+i*(2*Math.PI-2*be)/200;pol.push([cx+R*Math.cos(t),cy+R*Math.sin(t)]);}pol.reverse();const area=Math.abs(d3.polygonArea(pol));
 const data={children:[{n:'pos',children:D.blood.map(b=>({n:b[0]+'+',v:b[1]}))},{n:'neg',children:D.blood.map(b=>({n:b[0]+'-',v:b[2]}))}]};
 let best=null,score=1e9;for(let q=1;q<=90;q++){const root=d3.hierarchy(data).sum(d=>d.v||0),rnd=d3.randomLcg(q/91);try{VT().clip(pol).prng(rnd).convergenceRatio(.001).maxIterationCount(220).minWeightRatio(.004)(root);}catch(e){continue;}
  const c=d3.polygonCentroid(root.children[1].polygon),L=root.leaves(),err=d3.max(L,l=>Math.abs(Math.abs(d3.polygonArea(l.polygon))/area*100-l.data.v)/l.data.v);let sq=0;for(const l of L){const ar=Math.abs(d3.polygonArea(l.polygon)),pe=d3.polygonLength(l.polygon);sq+=(pe*pe/ar/12.6-1)*(l.data.v>5?1:.6);}
  const ab=d3.polygonCentroid(L.find(l=>l.data.n==='AB-').polygon),sc=Math.hypot(c[0]-cx,c[1]-(ty+200))*.03+err*80+sq+(ab[0]<cx+40?3:0);if(sc<score){score=sc;best={L,err};}}
 if(best.err>.01)console.log('blood: worst area error',(best.err*100).toFixed(2)+'%');
 const pal={'O+':'#ab001a','B+':'#d3172c','A+':'#ea4a4b','AB+':'#ffa198','O-':'#4b0616','B-':'#6a0b24','A-':'#31030e','AB-':'#8d1536'},dk='#330d1a';const d=p=>'M'+p.map(q=>q.map(n2).join(' ')).join('L')+'Z';let s=`<defs><clipPath id="dc"><path d="${d(pol)}"/></clipPath>${lin('shine',[[0,'#fff',.5],[1,'#fff',0]],70)}</defs>`;
 s+=P(d(pol),'#ffffff','stroke="#ffffff" stroke-width="22" stroke-linejoin="round"');
 for(const l of best.L)s+=P(d(l.polygon),pal[l.data.n],'stroke="#ffffff" stroke-width="7" stroke-linejoin="round"');
 // light on the left side of the drop
 s+=`<g clip-path="url(#dc)">${P(`M${cx-R+24} ${cy+30}C${cx-R+14} ${cy-110} ${cx-R+80} ${cy-220} ${cx-R+142} ${cy-300}C${cx-R+100} ${cy-200} ${cx-R+48} ${cy-90} ${cx-R+56} ${cy+30}C${cx-R+60} ${cy+74} ${cx-R+30} ${cy+74} ${cx-R+24} ${cy+30}Z`,'#fff','opacity=".3"')}</g>`;
 for(const l of best.L){const{n,v}=l.data,c=d3.polygonCentroid(l.polygon),nm=n.replace('-','−'),big=v>5,z=v>25?170:v>10?136:v>5?84:v>1?46:0,ink=n==='AB+'?dk:'#fff';if(!z)continue;const pz=v>10?50:v>5?36:24;s+=T(c[0],c[1]+z*.1,nm,{s:z,f:'serif',a:'middle',c:ink})+T(c[0],c[1]+z*.1+pz*1.08+(big?z*.06:0),v.toFixed(1)+'%',{s:pz,w:big?500:600,a:'middle',c:ink});}
 const ab=best.L.find(l=>l.data.n==='AB-'),c=d3.polygonCentroid(ab.polygon);s+=P(`M${n2(c[0])} ${n2(c[1]+6)}L${n2(c[0]+74)} ${n2(c[1]-34)}H${n2(c[0]+100)}`,'none',`stroke="${dk}" stroke-width="2.200"`)+C(c[0],c[1]+6,5,'#fff')+T(c[0]+110,c[1]-24,'AB−',{s:46,f:'serif',c:dk})+T(c[0]+110,c[1]+6,'0.5%',{s:24,w:600,c:dk});
 // the note on the left
 s+=T(72,k.top+92,'6 in 100',{s:96,f:'serif',c:'#8d1536'})+para(74,k.top+136,'have a negative group. They sit in the dark tip of the drop.',{s:26,w:500,width:330,c:k.ink,lh:35});
 return s;}});
// ---------- 5. Pencil marks on a door frame
K.poster({slug:'heights-of-nations',section:SEC,theme:'tan',title:'Indian men average 165 cm in height\nand Indian women 153 cm',deck:'Average adult height of men and women born in 1996, the newest group in the study. Marks are to scale. Dutch women stand taller than Indian men.',source:'NCD Risk Factor Collaboration (NCD-RisC), height of adults by year of birth, via Our World in Data.',
links:['https://ourworldindata.org/grapher/average-height-of-men','https://ourworldindata.org/grapher/average-height-of-women'],draw:k=>{const pw=392,xl=72+pw,xr=1368-pw,yT=k.top-4,yL=yT+92,hi=183.200,lo=148.900,y1=yL+20,y2=k.bottom-42,Y=v=>y1+(hi-v)*(y2-y1)/(hi-lo),RED='#a3200c';const rnd=d3.randomLcg(.21);let s=`<defs>${lin('wood',[[0,'#e9c08a'],[.5,'#f0cd9b'],[1,'#e4b87f']],0)}${lin('lint',[[0,'#8a4f2a'],[1,'#6f3c1e']])}${lin('room',[[0,'#12505a'],[1,'#1b7682']])}${lin('tape',[[0,'#ffd84d'],[.5,'#ffe680'],[1,'#f7c62f']],0)}<clipPath id="pl"><rect x="72" y="${yL}" width="${pw}" height="${k.bottom-yL}"/></clipPath><clipPath id="pr"><rect x="${xr}" y="${yL}" width="${pw}" height="${k.bottom-yL}"/></clipPath></defs>`;
 s+=B(xl-2,yL,xr-xl+4,k.bottom-yL,'url(#room)')+B(72,yL,pw,k.bottom-yL,'url(#wood)')+B(xr,yL,pw,k.bottom-yL,'url(#wood)');
 // grain
 for(const[id,x0]of[['pl',72],['pr',xr]]){let g='';for(let i=0;i<26;i++){const x=x0+8+i*15+rnd()*8,a=(rnd()-.5)*26,b=(rnd()-.5)*26;g+=P(`M${n2(x)} ${yL}C${n2(x+a)} ${yL+350} ${n2(x+b)} ${yL+750} ${n2(x+(rnd()-.5)*14)} ${k.bottom}`,'none',`stroke="#a8713c" stroke-width="${n2(1+rnd()*1.800)}" opacity="${n2(.1+rnd()*.13)}"`);}s+=`<g clip-path="url(#${id})">${g}</g>`;}
 s+=B(xl-12,yL,12,k.bottom-yL,'#a86f3d')+B(xr,yL,12,k.bottom-yL,'#a86f3d')+B(xl,yL,14,k.bottom-yL,'rgba(0,0,0,.22)')+B(xr-14,yL,14,k.bottom-yL,'rgba(0,0,0,.22)')+B(xl,yL,xr-xl,14,'rgba(0,0,0,.25)');
 s+=B(56,yT,1328,92,'url(#lint)',5)+B(56,yT+80,1328,12,'#57300f',4)+T(72+pw/2,yT+62,'Women',{s:62,f:'serif',a:'middle',c:'#fff4e3'})+T(xr+pw/2,yT+62,'Men',{s:62,f:'serif',a:'middle',c:'#fff4e3'});
 // the tape
 const tw=92,tx=720-tw/2;s+=B(tx+5,yL,tw,k.bottom-yL,'rgba(0,0,0,.25)')+B(tx,yL,tw,k.bottom-yL,'url(#tape)');for(let v=148;v<=183;v++){const f=v%5===0;s+=Ln(tx,Y(v),tx+(f?15:11),Y(v),'#3a2a05',f?3.600:1.700)+Ln(tx+tw-(f?15:11),Y(v),tx+tw,Y(v),'#3a2a05',f?3.600:1.700);if(f)s+=T(720,Y(v)+9,v,{s:28,w:600,a:'middle',c:'#3a2a05'});}
 s+=T(720,yT+62,'cm',{s:40,f:'serif',a:'middle',c:'#ffe680'});
 // marks and names. Close names are moved apart and joined to the mark by a line
 const pick=['Latvia','Netherlands','Germany','United States','South Korea','Brazil','China','Japan','Kenya','Pakistan','Sri Lanka','India','Bangladesh','Nepal','East Timor','Guatemala'];
 const side=(set,left)=>{const L=pick.filter(n=>set[n]).map(n=>({n,v:set[n],y:Y(set[n]),h:n==='India'?40:30})).sort((a,b)=>a.y-b.y);const p=L.map(o=>o.y);for(let q=0;q<400;q++)for(let i=1;i<L.length;i++){const need=(L[i].h+L[i-1].h)/2,g=p[i]-p[i-1];if(g<need){const m=(need-g)/2,w1=L[i-1].n==='India'?.1:1,w2=L[i].n==='India'?.1:1;p[i-1]-=2*m*w1/(w1+w2);p[i]+=2*m*w2/(w1+w2);}}
  L.forEach((o,i)=>{const I=o.n==='India',e=left?xl-12:xr+12,d=left?-1:1,yy=p[i],w=I?6:3.200,c=I?RED:'#3a2413',a=e+d*52,b=e+d*82,j=()=>(rnd()-.5)*2.200;s+=P(`M${e} ${n2(o.y)}Q${e+d*26} ${n2(o.y+j())} ${a} ${n2(o.y+j()*.5)}L${b} ${n2(yy)}`,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${I?1:.85}"`);
   const z=I?37:26,nx=b+d*10,num=o.v.toFixed(1),wn=width(num,z,'plex',I?700:500)+11;s+=T(nx,yy+z*.35,num,{s:z,w:I?700:500,a:left?'end':'start',c})+T(nx+d*wn,yy+z*.35,o.n,{s:z,w:I?700:600,a:left?'end':'start',c});});};
 side(D.women,true);side(D.men,false);
 // India, across the doorway
 const yw=Y(D.women.India),ym=Y(D.men.India);s+=Ln(xl,yw,tx,yw,'#ff7a4d',5,'stroke-dasharray="12 9"')+Ln(tx+tw,ym,xr,ym,'#ff7a4d',5,'stroke-dasharray="12 9"');
 const mL=(xl+tx)/2+2,mR=(xr+tx+tw)/2-2;s+=T(mL,yw-64,'152.6',{s:84,f:'serif',a:'middle',c:'#ffffff'})+T(mL,yw-24,'Indian women',{s:26,w:600,a:'middle',c:'#ffe680'})+T(mR,ym-64,'164.9',{s:84,f:'serif',a:'middle',c:'#ffffff'})+T(mR,ym-24,'Indian men',{s:26,w:600,a:'middle',c:'#ffe680'});
 // two notes in the open wood
 const nt=(x,y,a,b)=>T(x,y,a,{s:96,f:'serif',a:'middle',c:RED})+b.map((t,i)=>T(x,y+42+i*33,t,{s:26,w:500,a:'middle',c:'#3a2413'})).join('');
 s+=nt(72+(pw-12)/2,yL+150,(D.men.India-D.women.India).toFixed(1)+' cm',['between the average Indian','man and woman'])+nt(xr+12+(pw-12)/2,Y(154.600),(D.men.Netherlands-D.men.India).toFixed(1)+' cm',['between the average Dutch','and Indian man']);
 return s;}});
// ---------- 6. One great pot, filled year by year
K.poster({slug:'village-taps',section:SEC,theme:'teal',title:'Taps now reach 83 of every 100\nvillage homes. In 2019 it was 17',deck:'Share of India’s rural homes with a tap water connection. A full pot would be every home. Each band is the share added by that date, to scale by area.',source:'Ministry of Jal Shakti, Jal Jeevan Mission: replies in the Lok Sabha of November 2024 and February 2025, figures of December 2026 reported by PTI. March 2020 to March 2024 worked out from the yearly counts.',
links:['https://eparlib.sansad.in/bitstream/123456789/2983403/1/AU606_B2jzZW.pdf','https://eparlib.sansad.in/bitstream/123456789/2988636/1/AS130_qqAqA3.pdf','https://pib.gov.in/PressReleasePage.aspx?PRID=2246883'],draw:k=>{const cx=720,t0=k.top+232,b0=k.bottom-26,H=b0-t0;
 // inner half width of the pot from the rim (0) to the base (1): a neck that runs smoothly into a round belly
 const el=u=>540*Math.sqrt(Math.max(0,1-((u-.555)/.4525)**2)),ua=.085,ub=.27,ds=(el(ub+1e-4)-el(ub-1e-4))/2e-4;
 const hw=u=>{if(u>=ub)return el(u);if(u<=ua)return 206+30*(1-u/ua)**2;const h=ub-ua,t=(u-ua)/h;return (1+2*t)*(1-t)**2*206+t*t*(3-2*t)*el(ub)+t*t*(t-1)*h*ds;};
 const N=2400,cum=[0];for(let i=N-1;i>=0;i--)cum.push(cum.at(-1)+hw((i+.5)/N));const tot=cum[N],level=p=>{const g=tot*p/100;let i=d3.bisectLeft(cum,g);const f=(g-cum[i-1])/(cum[i]-cum[i-1]);return t0+(1-(i-1+f)/N)*H;};
 const shape=(ya,yb)=>{const a=[],b=[];for(let i=0;i<=120;i++){const y=ya+(yb-ya)*i/120,h=hw((y-t0)/H);a.push(`${n2(cx+h)} ${n2(y)}`);b.unshift(`${n2(cx-h)} ${n2(y)}`);}return 'M'+a.concat(b).join('L')+'Z';};
 let c=D.taps.start;const pts=[['August 2019',100*c/D.taps.total]];for(const[y,v]of D.taps.added){c+=v;pts.push(['March '+y,100*c/D.taps.total]);}pts.push(['February 2025',79.79],['December 2026',82.76]);
 const col=['#0b3c8c','#0f4fae','#1463cb','#1a79e3','#2b91f5','#4fabff','#86cbff','#c4e9ff'];
 let s=`<defs>${lin('clay',[[0,'#8f3f20'],[.18,'#c8623a'],[.5,'#e07b4c'],[.82,'#c05a33'],[1,'#84381b']],0)}${lin('brass',[[0,'#fff0b0'],[.4,'#f3c14b'],[1,'#a8741a']])}${lin('brassv',[[0,'#a8741a'],[.45,'#ffe08a'],[1,'#a8741a']],0)}${lin('stream',[[0,'#e8f7ff'],[1,'#9fd8ff']])}<clipPath id="pot"><path d="${shape(t0,b0)}"/></clipPath></defs>`;
 // stand, wall and inside of the pot
 s+=`<ellipse cx="${cx}" cy="${b0+20}" rx="250" ry="16" fill="#000" opacity=".35"/>`+B(cx-190,b0-6,380,30,'#7a3a1d',15);
 s+=P(shape(t0+4,b0),'url(#clay)','stroke="url(#clay)" stroke-width="58" stroke-linejoin="round"')+P(shape(t0,b0),'#0a2530');
 // water
 let prev=b0;const ys=pts.map(p=>level(p[1]));ys.forEach((y,i)=>{s+=P(shape(y,prev+.6),col[i]);prev=y;});
 let hi='';ys.forEach((y,i)=>{const h=hw((y-t0)/H);if(i<ys.length-1)hi+=Ln(cx-h,y,cx+h,y,'#ffffff',2.400,'opacity=".75"');});s+=hi;
 const top=ys.at(-1),ht=hw((top-t0)/H);s+=`<g clip-path="url(#pot)"><ellipse cx="${cx}" cy="${n2(top)}" rx="${n2(ht)}" ry="9" fill="#eaf8ff"/></g>`;
 // shine on the left of the pot
 {const q=[];for(let i=0;i<=40;i++){const u=.335+i*.0062;q.push(`${n2(cx-hw(u)+48)} ${n2(t0+u*H)}`);}s+=P('M'+q.join('L'),'none','stroke="#ffffff" stroke-width="22" stroke-linecap="round" opacity=".2"');}
 // rim with a painted border
 const ry=t0-26;s+=B(cx-284,ry,568,50,'url(#clay)',25);let tri='';for(let i=0;i<25;i++){const x=cx-252+i*21;tri+=`M${x-8} ${ry+34}h16l-8-15z`;}s+=P(tri,'#fff3e2','opacity=".92"')+Ln(cx-262,ry+41,cx+262,ry+41,'#fff3e2',2.500,'opacity=".9"');
 // tap
 const px=588,py=k.top+44;s+=B(72,py-22,px-72-34,44,'url(#brass)')+B(72,py-34,26,68,'url(#brass)',6)+B(px-96,py-32,28,64,'url(#brass)',6)+P(`M${px-70} ${py-26}H${px-14}Q${px+30} ${py-26} ${px+30} ${py+18}V${py+62}H${px-30}V${py+34}Q${px-30} ${py+24} ${px-42} ${py+24}H${px-70}Z`,'url(#brass)')+B(px-37,py+58,74,16,'url(#brassv)',5)+B(px-43,py-50,20,28,'url(#brassv)',3)+B(px-89,py-66,112,18,'url(#brass)',9);
 s+=P(`M${px-15} ${py+74}h30L${px+11} ${n2(top)}h-22z`,'url(#stream)')+`<g clip-path="url(#pot)"><ellipse cx="${px}" cy="${n2(top)}" rx="64" ry="11" fill="#ffffff" opacity=".9"/><ellipse cx="${px}" cy="${n2(top)}" rx="112" ry="17" fill="none" stroke="#fff" stroke-width="2.500" opacity=".55"/></g>`;
 // labels
 pts.forEach(([d,v],i)=>{if(i===pts.length-1)return;const y=ys[i],yb=i?ys[i-1]:b0,h=yb-y,z=i===0?66:h>70?58:h>45?40:34,ink=i>=5?'#04222d':'#ffffff',base=h>70?y+z*.98:(y+yb)/2+z*.33;s+=T(cx-14,base-(z>44?z*.06:0),d,{s:h>45?30:25,w:600,a:'end',c:ink})+T(cx+14,base,v.toFixed(1)+'%',{s:z,f:'serif',c:ink});});
 s+=T(cx+62,top-62,'82.8%',{s:128,f:'serif',a:'middle',c:'#ffffff'})+T(cx+62,top-22,'December 2026',{s:28,w:600,a:'middle',c:'#ffd166'});
 s+=T(1368,k.top+48,'Over 16 crore',{s:84,f:'serif',a:'end',c:'#ffd166'})+T(1368,k.top+88,'of 19.36 crore rural homes have a tap.',{s:26,w:500,a:'end',c:k.ink})+T(1368,k.top+122,'In August 2019 it was 3.23 crore.',{s:26,w:500,a:'end',c:k.ink});
 return s;}});
// ---------- 7. Film reels: every language of Indian cinema
K.poster({slug:'films-by-language',section:SEC,theme:'plum',title:'Indian films speak 40 languages.\nTelugu leads with 299 films',deck:'2,163 Indian feature films certified in digital format from April 2024 to January 2025, by language. Reel area is to scale. Video format adds 823 more.',source:'Central Board of Film Certification, in the Annual Report 2024 to 2025 of the Ministry of Information and Broadcasting.',
links:['https://mib.gov.in/sites/default/files/2026-01/annual-report-2024-25.pdf'],draw:k=>{const F=D.films,big=F.slice(0,15),mid=F.slice(15,28),one=F.slice(28),x0=72,x1=1368,y0=k.top-4,y1=k.bottom-258,gap=9;
 // pack the fifteen big reels as large as the space allows
 const solve=(sc,seed)=>{const rnd=d3.randomLcg(seed),L=big.map(([n,v])=>{const r=Math.sqrt(v*sc/Math.PI);return{n,v,r,x:x0+r+rnd()*(x1-x0-2*r),y:y0+r+rnd()*(y1-y0-2*r)};});let w=0;for(let t=0;t<2600;t++){w=0;const kf=t<1800?.5:.5;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01,o=a.r+b.r+gap-d;if(o>0){w=Math.max(w,o);const ma=a.r*a.r,mb=b.r*b.r,s=o*kf*1.04/d;a.x-=dx*s*2*mb/(ma+mb);a.y-=dy*s*2*mb/(ma+mb);b.x+=dx*s*2*ma/(ma+mb);b.y+=dy*s*2*ma/(ma+mb);}}for(const a of L){const q=Math.max(x0+a.r-a.x,a.x-x1+a.r,y0+a.r-a.y,a.y-y1+a.r,0);w=Math.max(w,q);a.x=Math.max(x0+a.r,Math.min(x1-a.r,a.x));a.y=Math.max(y0+a.r,Math.min(y1-a.r,a.y));}if(w<.4)break;}return{L,w};};
 const cf=__dirname+'/../data/people-and-society-reels.json';let R;if(fs.existsSync(cf))R=JSON.parse(fs.readFileSync(cf));else{let lo=330,hi=470;for(let q=0;q<9;q++){const m=(lo+hi)/2;let ok=null;for(let t=1;t<=160&&!ok;t++){const r=solve(m,t/161);if(r.w<.8)ok=r.L;}if(ok){lo=m;R={sc:m,L:ok};}else hi=m;}fs.writeFileSync(cf,JSON.stringify(R));console.log('reels packed, scale',R.sc.toFixed(1));}
 const rad1=v=>Math.sqrt(v*R.sc/Math.PI),col=['#ffd670','#ff70a6','#70d6ff','#dff56a','#ff9770','#b8a1ff'],ord=[0,1,2,3,4,5,3,2,0,4,1,5,0,2,3],DK='#22052f',BG='#3b0d4c';let s='';
 const strip=k.bottom-160,path=`M-6 ${strip}H1446`;s+=P(path,'none',`stroke="${DK}" stroke-width="174"`)+P(path,'none','stroke="#e7cdf0" stroke-width="160" stroke-dasharray="13 13"')+P(path,'none',`stroke="${DK}" stroke-width="136"`);
 const reel=(x,y,r,c,holes)=>{const dk=d3.interpolateRgb(c,'#22052f')(.28);let h=C(x,y,r,c)+`<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r*.955)}" fill="none" stroke="${dk}" stroke-width="${n2(r*.035)}"/>`;for(let i=0;i<holes;i++){const[a,b]=polar(x,y,r*.7,i*360/holes+18);h+=C(a,b,r*(holes>6?.075:.185),BG);}return h;};
 R.L.forEach((o,i)=>{const c=col[ord[i]],B2=o.r>78,hub=o.r*.485;s+=reel(o.x,o.y,o.r,c,B2?6:0);if(B2)s+=C(o.x,o.y,hub,DK);const w1=width(o.n,1,'plex',600);if(B2){const ns=Math.max(20,Math.min(o.r*.18,o.r*.74/w1));s+=T(o.x,o.y-o.r*.015,o.v,{s:o.r*.44,f:'serif',a:'middle',c})+T(o.x,o.y+o.r*.06+ns*.78,o.n,{s:ns,w:600,a:'middle',c:'#fff'});}else{const ns=Math.max(20,Math.min(23,o.r*1.6/w1));s+=T(o.x,o.y-ns*.62+(o.r-49)*.05,o.v,{s:o.r*.64,f:'serif',a:'middle',c:DK})+T(o.x,o.y+o.r*.2,o.n,{s:ns,w:w1*ns>o.r*1.9?500:600,a:'middle',c:DK,ls:w1*ns>o.r*1.9?-.8:0});}});
 // the strip: thirteen smaller languages
 const cw=mid.map(([n,v])=>Math.max(width(n,21,'plex',600),2*rad1(v))),free=(1296-d3.sum(cw))/(mid.length-1);let x=72;mid.forEach(([n,v],i)=>{const r=rad1(v),c=col[i%6],xx=x+cw[i]/2,cy=strip-22;s+=reel(xx,cy,r,c,r>25?12:0)+T(xx,cy+Math.max(20,Math.min(36,r*.95))*.34,v,{s:Math.max(21,Math.min(38,r*.98)),f:r>22?'serif':'plex',w:r>22?400:700,a:'middle',c:DK})+T(xx,strip+48,n,{s:21,w:600,a:'middle',c:'#fff'});x+=cw[i]+free;});
 // one film each
 const r1=rad1(1);['',...one.map(o=>o[0])].forEach((n,i)=>{const c=i%7,q=72+c*187,y=k.bottom-34+Math.floor(i/7)*36;s+=i?C(q+r1,y-8,r1,col[(i*5+2)%6])+C(q+r1,y-8,r1*.34,DK)+T(q+2*r1+9,y,n,{s:22,w:500,c:'#fff'}):T(q,y,'One film each:',{s:22,w:600,c:'#ffd670'});});
 return s;}});
// ---------- 8. Nets full of footballs
// a real football: the 12 pentagons and 20 hexagons of a truncated icosahedron, turned and seen from the front
const football=(cx,cy,R,rot,white,dark)=>{const g=(1+Math.sqrt(5))/2,V=[];for(const a of[-1,1])for(const b of[-g,g])V.push([0,a,b],[a,b,0],[b,0,a]);const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),adj=V.map(v=>V.map((w,i)=>i).filter(i=>Math.abs(dist(v,V[i])-2)<.01)),un=v=>{const l=Math.hypot(...v);return v.map(q=>q/l);},mix=(a,b,t)=>a.map((q,i)=>q+(b[i]-q)*t);
 const[rx,ry,rz]=rot,tr=([x,y,z])=>{let a=y*Math.cos(rx)-z*Math.sin(rx),b=y*Math.sin(rx)+z*Math.cos(rx);y=a;z=b;a=x*Math.cos(ry)+z*Math.sin(ry);b=-x*Math.sin(ry)+z*Math.cos(ry);x=a;z=b;return[x*Math.cos(rz)-y*Math.sin(rz),x*Math.sin(rz)+y*Math.cos(rz),z];};
 const order=(pts,c)=>{const n=un(c),u=un(mix(pts[0],c,1).map((q,i)=>pts[0][i]-c[i])),w=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]];return pts.slice().sort((a,b)=>{const f=p=>{const d=p.map((q,i)=>q-c[i]);return Math.atan2(d[0]*w[0]+d[1]*w[1]+d[2]*w[2],d[0]*u[0]+d[1]*u[1]+d[2]*u[2]);};return f(a)-f(b);});};
 const faces=[];V.forEach((v,i)=>{const p=adj[i].map(j=>mix(v,V[j],1/3));faces.push(['p',order(p,p.reduce((a,b)=>a.map((q,k)=>q+b[k]/5),[0,0,0]))]);});for(let i=0;i<12;i++)for(const j of adj[i])if(j>i)for(const m of adj[i])if(m>j&&adj[j].includes(m)){const T3=[V[i],V[j],V[m]],p=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b)p.push(mix(T3[a],T3[b],1/3));faces.push(['h',order(p,p.reduce((a,b)=>a.map((q,k)=>q+b[k]/6),[0,0,0]))]);}
 let h='',e='';for(const[t,p]of faces){const q=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length];for(let m=0;m<8;m++)q.push(tr(un(mix(a,b,m/8))));});if(d3.mean(q,v=>v[2])<-.18)continue;const d='M'+q.map(([x,y,z])=>{if(z<0){const l=Math.hypot(x,y);x/=l;y/=l;}return `${n2(cx+x*R)} ${n2(cy+y*R)}`;}).join('L')+'Z';if(t==='p')h+=P(d,dark);e+=P(d,'none',`stroke="${dark}" stroke-width="${n2(R*.017)}" stroke-linejoin="round"`);}
 return C(cx,cy,R,white)+h+e;};
K.poster({slug:'world-cup-goals',section:SEC,theme:'cobalt',title:'The 2026 football World Cup saw\n308 goals, more than any before it',deck:'One ball for every goal at the men’s World Cup, from 1930 to 2026. The 2026 event was the largest yet, with 104 matches against 64 in 2022.',source:'World Soccer Talk list of goals at every World Cup, 2026. Wikipedia for the matches and goals of 2026.',
links:['https://worldsoccertalk.com/news/lionel-messi-and-kylian-mbappe-help-2026-world-cup-break-all-time-goals-record-how-it-compares-to-previous-editions/','https://en.wikipedia.org/wiki/2026_FIFA_World_Cup'],draw:k=>{const G0=D.goals,n=G0.length,bar=k.top+40,ground=k.bottom-6,x0=104,W=1232,pitch=W/n,d=12.300,per=4,y0=bar+50;let s=`<defs>
 <g id="fb"><circle r="5.650" fill="#fff"/><path d="M0-1.900L1.810-.590L1.120 1.540H-1.120L-1.810-.590Z" fill="#0a2170"/><path d="M-3.300 4.590A5.650 5.650 0 0 0 5.300-1.950A6.600 6.600 0 0 1-3.300 4.590Z" fill="#8fa6e8"/></g><g id="fy"><circle r="5.650" fill="#ffd60a"/><path d="M0-1.900L1.810-.590L1.120 1.540H-1.120L-1.810-.590Z" fill="#0a2170"/><path d="M-3.300 4.590A5.650 5.650 0 0 0 5.300-1.950A6.600 6.600 0 0 1-3.300 4.590Z" fill="#d99a00"/></g>
 ${lin('post',[[0,'#ffffff'],[.55,'#e9efff'],[1,'#9db4ee']])}${lin('postv',[[0,'#ffffff'],[.55,'#e9efff'],[1,'#9db4ee']],0)}${lin('grass',[[0,'#2fbf71'],[1,'#1b8f52']])}<radialGradient id="bs" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#04124a" stop-opacity=".6"/></radialGradient></defs>`;
 // the goal
 s+=B(34,ground-14,1372,24,'url(#grass)',4)+B(62,bar-13,26,ground-bar+3,'url(#postv)',6)+B(1352,bar-13,26,ground-bar+3,'url(#postv)',6)+B(62,bar-13,1316,26,'url(#post)',8);
 G0.forEach(([y,g],i)=>{const cx=x0+pitch*(i+.5),rows=Math.ceil(g/per),last=y===2026,hw=per*d/2+2,yb=y0+rows*d+3,cN=last?'#ffd60a':'#ffffff',L=n2(cx-hw),Rr=n2(cx+hw),bag=`M${n2(cx-4)} ${bar+12}C${n2(cx-5)} ${bar+28} ${L} ${bar+26} ${L} ${y0+2}V${n2(yb-10)}C${L} ${n2(yb+6)} ${n2(cx-9)} ${n2(yb+8)} ${n2(cx)} ${n2(yb+13)}C${n2(cx+9)} ${n2(yb+8)} ${Rr} ${n2(yb+6)} ${Rr} ${n2(yb-10)}V${y0+2}C${Rr} ${bar+26} ${n2(cx+5)} ${bar+28} ${n2(cx+4)} ${bar+12}Z`;
  s+=P(bag,cN,'opacity=".1"');for(let j=0;j<g;j++){const r=Math.floor(j/per),c=j%per,inRow=r===rows-1?g-per*(rows-1):per;s+=`<use href="#${last?'fy':'fb'}" x="${n2(cx+(c-(inRow-1)/2)*d)}" y="${n2(y0+d/2+r*d)}"/>`;}
  // the mesh
  let m='';const st=per*d/2+2;for(let yy=y0-st;yy<yb+6;yy+=st)m+=`M${L} ${n2(yy)}L${Rr} ${n2(yy+st*2)}M${Rr} ${n2(yy)}L${L} ${n2(yy+st*2)}`;s+=`<clipPath id="bg${i}"><path d="${bag}"/></clipPath><g clip-path="url(#bg${i})">${P(m,'none',`stroke="${cN}" stroke-width="1" opacity=".3"`)}</g>`+P(bag,'none',`stroke="${cN}" stroke-width="2" opacity=".8"`)+C(cx,yb+14,3.200,cN);
  s+=T(cx+(i===0?-7:last?7:0),bar-26,i===0||last?y:'’'+String(y).slice(2),{s:last?26:24,w:last?700:500,a:'middle',c:last?'#ffd60a':'#dbe6ff'});if(!last)s+=T(cx,yb+50,g,{s:36,f:'serif',a:'middle',c:'#fff'});});
 // the big ball and the totals
 const R=212,bx=332,by=ground-14-R;s+=`<ellipse cx="${bx+8}" cy="${ground-12}" rx="${R*.86}" ry="12" fill="#04124a" opacity=".35"/>`+football(bx,by,R,[.42,-.5,.18],'#ffffff','#0a2170')+C(bx,by,R,'url(#bs)');
 s+=T(598,ground-216,'3,028',{s:214,f:'serif',c:'#fff'})+T(604,ground-124,'goals at 23 World Cups',{s:40,w:600,c:'#fff'})+T(604,ground-72,'1954 had 5.4 goals a match. 2026 had 3.0.',{s:28,w:500,c:'#dbe6ff'});
 s+=T(x0+W-pitch-18,ground-374,'308',{s:150,f:'serif',a:'end',c:'#ffd60a'});
 return s;}});
// ---------- 9. Words on a washing line. Hindi letters hang from a line of their own, so the rope runs through it
K.poster({slug:'hindi-words',section:SEC,theme:'amber',title:'Just ten small words make up\n22% of written Hindi',deck:'The 42 commonest words in order of use. A word used four times as often has letters twice as tall. Bharat, the word for India, is number 42.',source:'wordfreq 3.1.1, a count of words in Wikipedia, web pages, Twitter and Reddit. Meanings by SankhyaIQ.',
links:['https://pypi.org/project/wordfreq/'],draw:k=>{const H=JSON.parse(fs.readFileSync(__dirname+'/../data/people-and-society-hindi.json')).words.slice(0,42),EN='of|is|in|of|from|and|to|of|are|on|also|one|then|not|by|do|only|be|for|that|this|was|this|went|did|who|these|you|to do|stay|with|own|stayed|what|now|some|anyone|were|gave|until|was|India'.split('|');
 const Z=1372,HL=.662,rows=[5,5,8,7,8,9],px0=72,px1=1368,pw=22,ix0=px0+pw+16,ix1=px1-pw-16,sag=13,col=['#b5001b','#14213d','#00606a','#6a0dad','#1b4332'],INK='#231200';
 let s=`<defs>${lin('bam',[[0,'#7a4a12'],[.35,'#c98a2e'],[.6,'#e0a648'],[1,'#74430f']],0)}</defs>`;let i=0;
 const R=rows.map(n=>{const w=H.slice(i,i+n).map((o,j)=>({...o,i:i+j,en:EN[i+j],z:Z*Math.sqrt(o.f)}));i+=n;return w;});
 const above=r=>d3.max(r,o=>(o.up-HL)*o.z),below=r=>d3.max(r,o=>(HL+o.dn)*o.z),gl=ri=>ri<2?42:32;const need=d3.sum(R,(r,ri)=>above(r)+below(r)+gl(ri)),free=(k.bottom-8-(k.top-22)-need-sag)/(R.length-1);
 // poles
 for(const x of[px0,px1-pw]){s+=B(x,k.top-26,pw,k.bottom-k.top+30,'url(#bam)',6);for(let y=k.top+90;y<k.bottom-40;y+=172)s+=B(x-2,y,pw+4,7,'#6b3f0e',3);}
 let y=k.top-22,ropes='',pegs='',txt='';
 R.forEach((r,ri)=>{const ry=y+above(r),yb=ry+below(r)+sag*.8,W=d3.sum(r,o=>o.w*o.z),g=(ix1-ix0-W)/r.length;let x=ix0+g/2;const at=q=>{const t=(q-px0-pw)/(px1-px0-2*pw);return ry+sag*4*t*(1-t);},th=2.500+d3.max(r,o=>o.z)*.012;
  ropes+=P(`M${px0+pw} ${n2(ry)}Q720 ${n2(ry+2*sag)} ${px1-pw} ${n2(ry)}`,'none',`stroke="#5a3308" stroke-width="${n2(th)}" stroke-linecap="round"`);for(const q of[px0+pw/2,px1-pw/2])ropes+=B(q-pw/2-3,ry-5,pw+6,10,'#5a3308',4);
  r.forEach(o=>{const w=o.w*o.z,cx=x+w/2,yy=at(cx),ind=o.t==='भारत',c=ind?'#ffffff':col[(o.i*2+ri)%5],base=yy+HL*o.z,z=ri===0?32:ri===1?28:23,yl=yb+gl(ri)-(ri<2?10:6);
   if(ind)s+='',txt+=P(`M${n2(x-15)} ${n2(yy-8)}H${n2(x+w+15)}V${n2(yl+13)}q-${n2((w+30)/8)} 9 -${n2((w+30)/4)} 0t-${n2((w+30)/4)} 0t-${n2((w+30)/4)} 0t-${n2((w+30)/4)} 0Z`,'#b5001b');
   txt+=T(cx,base,o.t,{s:o.z,f:'deva',w:600,a:'middle',c,ok:1});
   const pc=(o.f*100).toFixed(1)+'%',wn=width(o.en,z,'plex',700);if(ri<2){const wp=width(pc,z,'plex',400),x1=cx-(wn+wp+9)/2;txt+=T(x1,yl,o.en,{s:z,w:700,c:INK})+T(x1+wn+9,yl,pc,{s:z,w:500,c:k.soft});}else txt+=T(cx,yl,o.en,{s:z,w:ind?700:600,a:'middle',c:ind?'#ffffff':INK});
   const pz=Math.max(.62,Math.min(1.150,o.z/190));for(const q of(w>110?[x+w*.2,x+w*.8]:[cx]))pegs+=G(`translate(${n2(q)} ${n2(at(q))}) scale(${n2(pz)})`,B(-6,-20,5.500,36,'#fff3cf',2)+B(.500,-20,5.500,36,'#e9c98a',2)+B(-7,-5,14,5,'#8a5a1c',2));x+=w+g;});
  y+=above(r)+below(r)+gl(ri)+free;});
 return s+ropes+txt+pegs;}});
