const K=require('../kit'),fs=require('fs'),{T,C,B,P,Ln,G,arc,polar,d3,geo,rad,lin,fmt,inr,n2}=K;
const S='animals-and-nature',A=JSON.parse(fs.readFileSync(__dirname+'/../data/animals-and-nature-shapes.json'));
// one animal from the shape library. ax, ay: which point of its box sits on x, y (0 to 1)
const an=(n,x,y,{w,h,c='#000',ax=.5,ay=1,flip,r=0,x2=''}={})=>{const[bx,by,bw,bh]=A[n].b,s=w?w/bw:h/bh;if(flip)ax=1-ax;return `<g transform="translate(${n2(x)} ${n2(y)})${r?` rotate(${r})`:''} scale(${(flip?-s:s).toFixed(4)} ${s.toFixed(4)}) translate(${n2(-(bx+bw*ax))} ${n2(-(by+bh*ay))})"><path d="${A[n].d}" fill="${c}" fill-rule="evenodd" ${x2}/></g>`;};
const mix=(a,b,t)=>d3.interpolateRgb(a,b)(t),ST=(d,c,w,x='')=>P(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}`);
const para2=(x,y,ls,z,c,o={})=>ls.map((t,i)=>T(x,y+i*z*1.42,t,{s:z,c,...o})).join('');
const both=s=>s+`<g transform="scale(-1 1)">${s}</g>`;
// ---------- 1. The lion's mane
K.poster({slug:'lion-mane',section:S,theme:'maroon',title:'Asiatic lions rose from 177 in 1968\nto 891 in 2025',deck:'Each lock of the mane is one official count of wild lions in Gujarat. Longer means more lions. Read it like a clock, from 1968 at one o\'clock to 2025 at twelve.',
source:'Gujarat Forest Department lion counts, 1968 to 2025, as published in Indian Forester and Global Ecology and Conservation (2025).',
links:['https://indianforester.co.in/index.php/indianforester/article/download/119351/82123/281354','https://fed.gujarat.gov.in/writereaddata/Portal/News/292_1_0000.pdf','https://www.sciencedirect.com/science/article/pii/S2351989425006109'],draw:k=>{
 const D=[[1968,177],[1974,180],[1979,205],[1985,239],[1990,284],[1995,304],[2001,327],[2005,359],[2010,411],[2015,523],[2020,674],[2025,891]],R0=224,q=.532,cx=720,cy=k.top+12+R0+891*q,at=(r,a)=>polar(cx,cy,r,a).map(n2).join(' ');
 let s=`<defs>${rad('halo',[[0,'#ffb703',.30],[.55,'#ff6b35',.12],[1,'#ff6b35',0]])}${D.map((d,i)=>{const t=i/11,a=(i+1)*30,[x1,y1]=polar(cx,cy,R0,a),[x2,y2]=polar(cx,cy,R0+d[1]*q,a),c0=mix('#b23a16','#f08a12',t),c1=mix('#ff8a4c','#ffd35a',t);return `<linearGradient id="m${i}" gradientUnits="userSpaceOnUse" x1="${n2(x1)}" y1="${n2(y1)}" x2="${n2(x2)}" y2="${n2(y2)}"><stop offset="0" stop-color="${c0}"/><stop offset="1" stop-color="${c1}"/></linearGradient>`;}).join('')}</defs>`+`<clipPath id="lc"><rect x="0" y="${k.top-30}" width="1440" height="${k.bottom-k.top+30}"/></clipPath>`+C(cx,cy,560,'url(#halo)');
 // scale rings
 s+='<g clip-path="url(#lc)">';for(const v of[200,400,600,800])s+=`<circle cx="${cx}" cy="${cy}" r="${R0+v*q}" fill="none" stroke="#e7bab4" stroke-width="1.6" stroke-dasharray="2 9" stroke-linecap="round" opacity=".5"/>`;s+='</g>';
 // undercoat, the same all round
 for(let i=0;i<48;i++){const a=i*7.5+3.7;s+=P(`M${at(R0-30,a-6)}Q${at(R0+34,a-3)} ${at(R0+(i%2?66:52),a+3)}Q${at(R0+20,a+6)} ${at(R0-30,a+6)}Z`,i%2?'#6d1c10':'#842713');}
 // the counts. The middle strand of each lock ends exactly at the count
 const blade=(a,r,b,w,sh,f,x='')=>P(`M${at(b,a-w)}C${at(b+(r-b)*.36,a-w*1.02+sh)} ${at(b+(r-b)*.74,a-w*.42+sh*.9)} ${at(r,a)}C${at(b+(r-b)*.70,a+w*.20+sh*.8)} ${at(b+(r-b)*.32,a+w*.98+sh*.55)} ${at(b,a+w)}Z`,f,x);
 for(let i=11;i>=0;i--){const v=D[i][1],a=(i+1)*30,r=R0+v*q,b=R0-30,t=i/11,L=r-R0;
  s+=blade(a-12.5,R0+L*.60,b,8.5,-4,mix('#8f2b10','#d9720a',t))+blade(a+12,R0+L*.52,b,8.5,-3,mix('#8f2b10','#d9720a',t));
  s+=blade(a-7,R0+L*.80,b,9,-4.4,mix('#a83a14','#ea860e',t))+blade(a+7.4,R0+L*.70,b,9,-3,mix('#a83a14','#ea860e',t));
  s+=blade(a,r,b,11.5,-4.2,`url(#m${i})`);
  for(const[o,u]of[[-6,.74],[-1.4,.86],[3.4,.66]])s+=ST(`M${at(b+18,a+o*1.2)}Q${at(b+(r-b)*u*.55,a+o-3.4)} ${at(b+(r-b)*u,a+o*.34-1.6)}`,mix('#7c200e','#b65a06',t),3.2,'opacity=".6"');}
 // labels at the tips
 D.forEach(([y,v],i)=>{const a=(i+1)*30,r=R0+v*q;if(i===11)return;const[x,yy]=polar(cx,cy,r+20,a),sn=Math.sin(a*Math.PI/180),cs=Math.cos(a*Math.PI/180),an2=sn>.3?'start':sn<-.3?'end':'middle',big=i>=9?72:60;const ty=yy+(cs<-.8?big*.72+6:cs>.8?-30:cs<-.3?big*.55:cs>.3?-6:big*.12);
  s+=T(x,ty,v,{s:big,f:'serif',a:an2,c:'#fffaf0'})+T(x,ty+30,y,{s:25,w:600,a:an2,c:'#ffb703'});});
 s+=T(830,k.top+162,'891',{s:210,f:'serif',c:'#ffd35a'})+T(840,k.top+212,'lions in May 2025',{s:32,w:500,c:'#fffaf0'})+T(840,k.top+252,'up 32% in five years',{s:28,c:'#e7bab4'});
 for(const v of[400,600,800]){const[x,y]=polar(cx,cy,R0+v*q,46);s+=T(x,y+8,v===800?'800 lions':v,{s:22,w:500,a:v===800?'start':'middle',c:'#e7bab4',halo:'#430f0e',hw:12});}
 // the face
 const dark='#34100c',face=both(C(138,-150,60,'#c96f1c')+C(142,-150,38,'#5d1c10')+P('M112 -128Q136 -176 168 -178Q150 -140 146 -108Z','#e9a23b'))
  +P('M0 -206C74 -210 150 -176 172 -104C184 -58 176 -18 158 22C140 66 132 104 104 142C76 178 40 200 0 202C-40 200 -76 178 -104 142C-132 104 -140 66 -158 22C-176 -18 -184 -58 -172 -104C-150 -176 -74 -210 0 -206Z','#eba53d')
  +both(P('M172 -104C184 -58 176 -18 158 22C140 66 132 104 104 142C112 96 112 50 124 8C134 -30 150 -70 172 -104Z','#d6842a'))
  +P('M0 -150C26 -150 46 -120 44 -84C42 -44 34 -8 44 38L-44 38C-34 -8 -42 -44 -44 -84C-46 -120 -26 -150 0 -150Z','#f7c469')
  +both(P('M30 -62C52 -88 96 -92 124 -66C104 -70 82 -66 64 -54C52 -46 40 -46 30 -62Z','#fbe0a4'))
  +both(P('M0 74C34 70 84 82 90 118C94 152 54 168 0 166Z','#ffe9c2'))+P('M-44 160C-30 186 -14 196 0 196C14 196 30 186 44 160C28 172 -28 172 -44 160Z','#fff4dc')
  +both(P('M34 -26C52 -46 92 -50 116 -34C108 -8 84 6 62 2C48 0 38 -10 34 -26Z',dark)+P('M44 -25C58 -38 86 -42 104 -31C97 -13 80 -3 64 -5C54 -7 47 -14 44 -25Z','#ffc53a')+C(76,-23,12.5,dark)+C(81,-28,4,'#fff')+ST('M34 -26C28 -12 28 4 34 18',dark,6))
  +P('M-46 42C-30 32 30 32 46 42C44 66 20 88 0 92C-20 88 -44 66 -46 42Z',dark)+both(P('M14 58C22 52 32 54 34 60C28 66 18 66 14 58Z','#7c3a2c'))
  +ST('M0 90V118',dark,7)+both(ST('M0 118C14 140 42 142 58 126',dark,7))
  +both(C(46,104,3.4,dark)+C(60,96,3.4,dark)+C(66,112,3.4,dark))+both(ST('M70 102C110 92 150 94 184 104','#fff4dc',3)+ST('M72 114C112 114 148 122 178 138','#fff4dc',3)+ST('M66 92C104 74 142 66 176 66','#fff4dc',3))
  +both(ST('M20 -176C22 -160 20 -146 14 -134','#b7651a',5)+ST('M48 -168C50 -152 46 -138 38 -126','#b7651a',5))+ST('M0 -182V-150','#b7651a',5)
  +P('M-40 186C-30 214 -12 238 0 252C12 238 30 214 40 186C20 200 -20 200 -40 186Z','#8e3512');
 s+=G(`translate(${cx} ${n2(cy)}) scale(1.12)`,face);return s;}});

// a mark that thickens in the middle and ends in two points. p0, p1 control, p2; w half width; k where it is thickest
const mark=(p0,p1,p2,w,f,k=.5)=>{const N=16,u=[],d=[];for(let j=0;j<=N;j++){const t=j/N,x=(1-t)**2*p0[0]+2*t*(1-t)*p1[0]+t*t*p2[0],y=(1-t)**2*p0[1]+2*t*(1-t)*p1[1]+t*t*p2[1],dx=2*(1-t)*(p1[0]-p0[0])+2*t*(p2[0]-p1[0]),dy=2*(1-t)*(p1[1]-p0[1])+2*t*(p2[1]-p1[1]),L=Math.hypot(dx,dy)||1,h=w*Math.pow(t<k?t/k:(1-t)/(1-k),.62);u.push([x-dy/L*h,y+dx/L*h]);d.unshift([x+dy/L*h,y-dx/L*h]);}return P('M'+[...u,...d].map(q=>q.map(n2).join(' ')).join('L')+'Z',f);};
// ---------- 10. Tiger stripes
K.poster({slug:'tiger-stripes',section:S,theme:'amber',title:'One in five of India\'s 3,682 tigers\nlives in Madhya Pradesh',deck:'Wild tigers in each state in 2022. Every stripe is measured straight across from the left edge of the page. West Bengal is the Sundarbans only.',
source:'Status of Tigers 2022, National Tiger Conservation Authority and Wildlife Institute of India.',
links:['https://conservewildcats.org/wp-content/uploads/sites/5/2023/08/India-IndiaStatusofTigers2022.pdf','https://pib.gov.in/PressReleasePage.aspx?PRID=2076921'],draw:k=>{
 const D=[['Madhya Pradesh',785],['Karnataka',563],['Uttarakhand',560],['Maharashtra',444],['Tamil Nadu',306],['Assam',227],['Kerala',213],['Uttar Pradesh',205],['West Bengal',101],['Rajasthan',88],['Andhra Pradesh',63],['Bihar',54],['Telangana',21],['Odisha',20],['Chhattisgarh',17],['Arunachal Pradesh',9],['Goa',5],['Jharkhand',1]];
 const q=1.1,ink='#1d0d02',or='#f27f0c',wh='#fff6e2',y0=k.top+34,dy=(k.bottom-30-y0)/17;
 let s=`<defs>${lin('coat',[[0,'#f9930f',0],[.14,'#f98f0e',.75],[.86,'#f98f0e',.75],[1,'#f9930f',0]])}${rad('glow',[[0,'#ffdc6b',.95],[.55,'#ffc848',.55],[1,'#ffb411',0]])}${lin('hd',[[0,'#f5890f'],[1,'#ee7306']])}</defs>`+B(0,k.top-44,1440,k.bottom-k.top+84,'url(#coat)')+`<ellipse cx="986" cy="1180" rx="650" ry="620" fill="url(#glow)"/>`;
 // the head
 const f=both(C(196,-232,82,ink)+C(192,-226,60,or)+C(188,-216,42,wh)+P('M120 -250C150 -262 176 -240 196 -190C170 -196 140 -206 120 -250Z','#e06a05'))
  +P('M0 -272C96 -276 186 -244 232 -168C262 -116 270 -58 264 -6C296 34 300 92 278 138C290 186 262 232 214 250C178 316 96 356 0 358C-96 356 -178 316 -214 250C-262 232 -290 186 -278 138C-300 92 -296 34 -264 -6C-270 -58 -262 -116 -232 -168C-186 -244 -96 -276 0 -272Z','url(#hd)')
  +both(P('M206 -104C252 -62 270 -30 264 -6C296 34 300 92 278 138C290 186 262 232 214 250C190 292 150 322 104 338C146 262 168 170 158 74C154 14 172 -54 206 -104Z',wh))
  +both(P('M28 -176C62 -240 168 -246 212 -172C222 -140 206 -120 178 -130C124 -150 72 -146 34 -122Z',wh))
  +P('M0 -196C34 -178 44 -112 42 -48C42 8 56 66 76 114L-76 114C-56 66 -42 8 -42 -48C-44 -112 -34 -178 0 -196Z','#fba63a')
  +both(P('M38 -100C74 -146 146 -152 196 -112C180 -60 134 -34 88 -42C62 -46 44 -68 38 -100Z',ink)+P('M58 -98C86 -128 138 -132 174 -106C160 -72 126 -56 94 -60C74 -64 62 -78 58 -98Z','#dfe45c')+C(114,-96,21,ink)+C(123,-105,7,'#fff')+mark([42,-96],[20,-66],[30,-14],8,ink,.3)+mark([188,-112],[216,-124],[236,-154],8,ink,.3))
  +both(P('M0 170C60 158 146 178 156 244C162 308 88 336 0 326Z',wh))+P('M-94 312C-72 360 -36 376 0 376C36 376 72 360 94 312C52 338 -52 338 -94 312Z',wh)
  +P('M-80 110C-50 92 50 92 80 110C76 152 36 188 0 194C-36 188 -76 152 -80 110Z','#e2685c',`stroke="${ink}" stroke-width="9" stroke-linejoin="round"`)+both(P('M24 140C38 128 56 132 60 142C50 154 32 154 24 140Z',ink))
  +ST('M0 194V246',ink,11)+both(ST('M0 246C24 288 74 290 104 260',ink,11))+both(C(74,216,6,ink)+C(100,208,6,ink)+C(112,234,6,ink)+C(86,240,6,ink))
  // face marks
  +both(mark([58,-196],[112,-232],[178,-196],10,ink)+mark([84,-168],[122,-186],[164,-168],7,ink)+mark([10,-262],[40,-236],[42,-196],10,ink,.35)+mark([62,-262],[86,-244],[92,-218],9,ink,.35)+mark([118,-252],[150,-240],[166,-216],9,ink,.35)
   +mark([268,-20],[230,-8],[196,26],11,ink,.3)+mark([288,40],[240,44],[196,84],13,ink,.3)+mark([284,104],[236,104],[192,138],13,ink,.3)+mark([276,166],[232,160],[186,188],12,ink,.3)+mark([236,236],[206,216],[176,232],9,ink,.3)+mark([232,-150],[214,-160],[208,-184],7,ink,.4))
  +mark([0,-252],[-3,-226],[0,-190],8,ink)+mark([-34,-160],[0,-176],[34,-160],7,ink)+mark([-28,-130],[0,-144],[28,-130],6,ink)
  +both(ST('M118 206C200 184 284 180 352 196',ink,4)+ST('M122 224C200 220 280 234 346 262',ink,4)+ST('M112 188C186 152 260 132 334 130',ink,4));
 s+=G('translate(986 1206) scale(1.155)',f);
 // one stripe for each state, all from the left edge
 D.forEach(([n,v],i)=>{const y=y0+i*dy,len=v*q,th=13+33*Math.sqrt(v/785),ph=i*2.1,bd=(i%2?-1:1)*Math.min(7,len*.02),N=26,up=[],dn=[];
  for(let j=0;j<=N;j++){const u=j/N,x=len*u,h=th/2*Math.pow(1-u,.46)*(1+.12*Math.sin(6*u+ph)),c=y+bd*Math.sin(u*Math.PI)+Math.min(3.4,len*.02)*Math.sin(u*8+ph)*(1-u);up.push([x,c-h]);dn.unshift([x,c+h*(1+.12*Math.cos(7*u+ph))]);}
  s+=P('M'+[...up,...dn.slice(1)].map(p=>p.map(n2).join(' ')).join('L')+'Z',ink);
  const x=Math.max(72,len+18),z=i===0?74:50,w=K.width(String(v),z,'serif');
  s+=T(x,y+(i===0?25:17),v,{s:z,f:'serif',c:ink})+T(x+w+14,y+(i===0?14:11),n,{s:i===0?36:28,w:600,c:ink});});
 return s;}});

// ---------- 2. Ten seconds of racing
K.poster({slug:'animal-race',section:S,theme:'sky',title:'In ten seconds a diving falcon covers\n1,081 metres and a cheetah 289',deck:'Distance covered in ten seconds if each animal could hold its top recorded speed. One scale for sky, land and sea. The albatross had a storm wind behind it.',
source:'Wikipedia list of the fastest animals, December 2026. Sailfish from Svendsen and others, Biology Open (2016). Distances worked out by SankhyaIQ.',
links:['https://en.wikipedia.org/wiki/Fastest_animals','https://pmc.ncbi.nlm.nih.gov/articles/PMC5087677'],draw:k=>{
 const q=1296/1081,x0=72,X=m=>x0+m*q,ink='#081f38',yS=k.top-6,yL=k.top+424,yW=yL+444,yB=k.bottom+14;
 // name, km/h, shape, height, y of the lane centre
 const air=[['Peregrine falcon, in a dive',389,'falcon_dive',150,yS+136],['Racing pigeon',148.9,'pigeon',84,yS+262],['Grey-headed albatross',127,'albatross',62,yS+352]],
  land=[['Cheetah',104,'cheetah',58],['Pronghorn',88.5,'pronghorn',62],['Blackbuck',80,'blackbuck',66],['Thoroughbred horse',70.76,'horse_run',58],['Ostrich',61,'ostrich',62],['Fastest human',44.35,'sprinter',62],['Asian elephant',25,'elephant',58]],
  sea=[['Killer whale',56,'orca',64],['Mako shark',50,'mako',50],['Common dolphin',37,'dolphin',58],['Sailfish',29.88,'sailfish',50]];
 let s=`<defs>${lin('sk',[[0,'#cfe9ff',0],[.3,'#bfe1ff'],[1,'#fff3d6']])}${lin('ld',[[0,'#f3b04a'],[1,'#e2862f']])}${lin('wt',[[0,'#1b78c9'],[1,'#07284f']])}${lin('tr',[[0,'#ffffff',0],[.5,'#ffffff',.75],[1,'#ffffff']],0)}${lin('trf',[[0,'#ffffff',0],[.45,'#ffffff',.85],[.86,'#ffffff',.9],[1,'#ffffff',0]],0)}${lin('trd',[[0,'#fff1c9',0],[1,'#fff1c9',.95]],0)}${lin('trh',[[0,'#f7b1a0',0],[1,'#ee8f7c']],0)}${lin('trw',[[0,'#bfe6ff',0],[1,'#bfe6ff',.8]],0)}</defs>`;
 s+=B(0,yS-30,1440,yL-yS+40,'url(#sk)')+C(1236,yL-34,80,'#ffd166')+C(1236,yL-34,106,'#ffd166','opacity=".28"');
 for(const[x,y,z]of[[700,yS+232,.9],[1120,yS+262,.72],[1352,yS+286,.5]])s+=G(`translate(${x} ${y}) scale(${z})`,`<g fill="#fff" opacity=".9"><ellipse cx="0" cy="0" rx="92" ry="22"/><ellipse cx="-26" cy="-18" rx="42" ry="26"/><ellipse cx="26" cy="-26" rx="46" ry="34"/></g>`);
 // hills, ground, water
 s+=P(`M0 ${yL-20}C180 ${yL-52} 330 ${yL-10} 520 ${yL-14}C720 ${yL-18} 860 ${yL-66} 1040 ${yL-58}C1200 ${yL-50} 1310 ${yL-30} 1440 ${yL-44}V${yL+30}H0Z`,'#7fb069')+P(`M0 ${yL+6}C260 ${yL-34} 520 ${yL-14} 760 ${yL-4}C1000 ${yL-30} 1230 ${yL-22} 1440 ${yL+4}V${yW+30}H0Z`,'url(#ld)');
 let w=`M0 ${yW}`;for(let x=0;x<1440;x+=80)w+=`q20 -15 40 0t40 0`;s+=P(w+`V${yB}H0Z`,'url(#wt)');
 // distance marks
 for(const m of[200,400,600,800,1000]){s+=Ln(X(m),yS+8,X(m),yL-4,'#0b4a86',1.6,'stroke-dasharray="2 10" stroke-linecap="round" opacity=".5"')+Ln(X(m),yL+14,X(m),yW-10,'#7a3d0c',1.6,'stroke-dasharray="2 10" stroke-linecap="round" opacity=".55"')+Ln(X(m),yW+18,X(m),yB-52,'#fff',1.6,'stroke-dasharray="2 10" stroke-linecap="round" opacity=".45"')+T(X(m),yB-22,fmt(m)+' m',{s:23,w:600,a:'middle',c:'#dff1ff'});}
 s+=T(x0,yB-22,'Start',{s:23,w:600,c:'#dff1ff'});
 const d=v=>v/3.6*10,lane=([n,v,sh,h],y,c,tr,lab,sub)=>{const bx=A[sh].b,wd=h*bx[2]/bx[3],nose=X(d(v)),tail=nose-wd;let o='';
  if(tail-x0>6)for(const[dy,t,f]of[[-h*.2,.55,0],[h*.02,1,.0],[h*.24,.5,.25]])o+=P(`M${n2(x0+(tail-x0)*f)} ${n2(y+dy)}L${n2(tail+wd*.24)} ${n2(y+dy-3.6*t)}V${n2(y+dy+3.6*t)}Z`,tr);
  o+=an(sh,nose,y,{h,c,ax:1,ay:.5});if(lab)o+=T(nose+20,y+17,fmt(d(v)),{s:52,f:'serif',c:lab})+T(nose+20+K.width(fmt(d(v)),52,'serif')+8,y+17,'m',{s:30,f:'serif',c:lab})+T(nose+20+K.width(fmt(d(v)),52,'serif')+50,y+13,n,{s:27,w:600,c:lab})+T(nose+20+K.width(fmt(d(v)),52,'serif')+64+K.width(n,27,'plex',600),y+13,`${v===29.88?30:v===44.35?44:v===70.76?71:v} km/h`,{s:23,w:500,c:sub});return o;};
 const h7=(yW-yL-44)/7,h4=(yB-yW-86)/4;
 // the falcon crosses the whole page
 {const[n,v,sh,h,y]=air[0],wd=h*A[sh].b[2]/A[sh].b[3],nose=X(d(v));s+=P(`M${x0} ${y}L${nose-wd*.72} ${y-34}V${y+34}Z`,'url(#trf)')+P(`M${x0} ${y}L${nose-wd*.9} ${y-9}V${y+9}Z`,'#d1224f')+an(sh,nose,y-16,{h,c:ink,ax:1,ay:.5});
  for(let i=1;i<10;i++){const x=X(d(v)*i/10);if(x<nose-wd)s+=C(x,y,16,'#d1224f')+T(x,y+7.5,i,{s:21,w:700,a:'middle',c:'#fff'});}
  s+=T(x0,y+44,'Seconds',{s:23,w:500,c:'#315a80'})+T(x0,y-46,'1,081 m',{s:86,f:'serif',c:ink})+T(x0+K.width('1,081 m',86,'serif')+22,y-48,n,{s:32,w:600,c:ink})+T(x0+K.width('1,081 m',86,'serif')+22+K.width(n,32,'plex',600)+16,y-48,'389 km/h',{s:27,w:500,c:'#315a80'});}
 s+=lane(air[1],air[1][4],ink,'url(#tr)',ink,'#315a80')+lane(air[2],air[2][4],ink,'url(#tr)',ink,'#315a80');
 land.forEach((a,i)=>{const y=yL+30+h7*(i+.5),hl=a[0]==='Blackbuck';if(hl)s+=B(x0-14,y-31,760,62,'#fff3d2',31);s+=lane(a,y,hl?'#b00028':'#331603',hl?'url(#trh)':'url(#trd)',hl?'#a00026':'#331603',hl?'#7d2a12':'#5a2a08');if(hl)s+=T(x0+730,y+13,'India',{s:25,w:700,a:'end',c:'#a00026'});});
 sea.forEach((a,i)=>s+=lane(a,yW+26+h4*(i+.5),'#ffffff','url(#trw)','#ffffff','#bfe6ff'));
 s+=para2(800,yW+116,['Sailfish used to be credited with','109 km/h. A 2016 study of their muscles','put their top speed near 30 km/h.'],25,'#dff1ff');
 // stopwatch
 const cx=1190,cy=yL+254,R=150;s+=B(cx-20,cy-R-58,40,36,ink,7)+B(cx-34,cy-R-66,68,20,ink,8)+G(`rotate(42 ${cx} ${cy})`,B(cx-13,cy-R-36,26,26,ink,6))+C(cx,cy,R,ink)+C(cx,cy,R-17,'#fffdf6');
 s+=arc(cx,cy,0,R-26,0,60,{fill:'#ef476f'});for(let i=0;i<60;i++){const[a,b]=polar(cx,cy,R-24,i*6),[c,e]=polar(cx,cy,R-(i%5?33:44),i*6);s+=Ln(a,b,c,e,ink,i%5?2:5);}
 const[hx,hy]=polar(cx,cy,R-40,60);s+=Ln(cx,cy,hx,hy,ink,8,'stroke-linecap="round"')+C(cx,cy,13,ink)+T(cx,cy+88,'10 seconds',{s:33,f:'serif',a:'middle',c:ink});
 return s;}});

// ---------- 3. The rings of long life
K.poster({slug:'oldest-living',section:S,theme:'tan',title:'Some adult mayflies live five minutes.\nSome sponges pass 10,000 years',deck:'The greatest age known for each living thing, laid on the rings of a tree. Every dark ring is ten times the age of the dark ring inside it.',
source:'Wikipedia list of longest-living organisms and its page on mayflies, December 2026. Many of the oldest ages are estimates.',
links:['https://en.wikipedia.org/wiki/List_of_longest-living_organisms','https://en.wikipedia.org/wiki/Mayfly'],draw:k=>{
 const cx=720,cy=k.top+600,rr=y=>150+68*Math.log10(y),R=rr(10000),ink='#2d1e10',rnd=d3.randomLcg(.42),wob=a=>{const t=a*Math.PI/180;return 1+.013*Math.sin(2*t+.6)+.010*Math.sin(3*t+2.1)+.005*Math.sin(7*t+1);},at=(r,a)=>polar(cx,cy,r*wob(a),a);
 const ring=(r,j=0)=>{let d='';for(let a=0;a<=360;a+=5){const[x,y]=at(r+j*Math.sin(a*.21+r),a);d+=(a?'L':'M')+n2(x)+' '+n2(y);}return d+'Z';},seg=(r,a0,a1)=>{let d='';for(let a=a0;a<=a1;a+=2){const[x,y]=at(r,a);d+=(a>a0?'L':'M')+n2(x)+' '+n2(y);}return d;};
 let s=`<defs>${rad('wood',[[0,'#8d4a1f'],[.35,'#b9712f'],[.72,'#dca055'],[.93,'#edc588'],[1,'#d9a868']])}${rad('sh',[[0,'#2d1e10',.34],[.86,'#2d1e10',.26],[1,'#2d1e10',0]])}</defs><ellipse cx="${cx}" cy="${cy+34}" rx="${R+66}" ry="${R+58}" fill="url(#sh)"/>`;
 // bark
 let b='';for(let i=0;i<=180;i++){const a=i*2,[x,y]=at(R+20+7*Math.sin(i*1.9)+5*rnd(),a);b+=(i?'L':'M')+n2(x)+' '+n2(y);}s+=P(b+'Z','#472814')+P(ring(R+8),'#7c4a25')+P(ring(R+3),'url(#wood)');
 for(let i=0;i<150;i++){const a=rnd()*360,[x,y]=at(R+11,a),[u,v]=at(R+19+rnd()*8,a+rnd()*2);s+=Ln(x,y,u,v,'#2f190c',2.4,'stroke-linecap="round" opacity=".7"');}
 for(let r=9;r<R;r+=4.2+rnd()*4.4)s+=P(ring(r,1.1),'none',`stroke="#6e3a16" stroke-width="${n2(.8+rnd()*1.5)}" opacity="${n2(.2+rnd()*.32)}"`);
 // fine cracks from the pith
 for(const[a,l]of[[14,120],[97,92],[171,150],[236,104],[301,136]]){const[x,y]=at(l,a),[u,v]=at(10,a-2.4),[p,q]=at(10,a+2.4);s+=P(`M${n2(u)} ${n2(v)}L${n2(x)} ${n2(y)}L${n2(p)} ${n2(q)}Z`,'#4c2510','opacity=".55"');}
 const marks=[['1 year',1],['10 years',10],['100 years',100],['1,000 years',1000],['10,000 years',10000]];
 for(const[,y]of marks)s+=P(ring(rr(y)),'none','stroke="#4a210b" stroke-width="3.6" opacity=".9"');
 // organisms: name, age, shape, side, angle of the dot, height, colour
 const pal=['#9c2c13','#14545c','#5b3a8e','#32501f'],D=[['Mouse',9,'mouse',1,37,62],['Dog',29,'dog',1,59,98],['Cat',38,'cat',1,82,102],['Horse',62,'horse',1,106,102],['Human',122,'human',1,130,106],['Giant tortoise',193,'tortoise',1,151,94],['Bowhead whale',211,'bowhead',0,209,62],['Greenland shark',272,'shark',0,230,62],['Quahog clam',507,'clam',0,254,82],['Black coral',4265,'coral',0,278,104],['Bristlecone pine',4858,'bristlecone',0,301,106],['Glass sponge',10000,'sponge',0,323,108]];
 const Y=i=>k.top-2+i*199;
 D.forEach(([n,v,sh,right,a,h],i)=>{const row=right?i:11-i,c=pal[i%4],r=rr(v),[x,y]=at(r,a),[u,w]=at(R+38,a),yb=Y(row)+154,big=v===10000?'10,000+':v===272?'272+':fmt(v),X=right?1368:72,an3=right?'end':'start',ew=K.width(big,60,'serif'),ax=right?X-Math.max(ew+68,K.width(n,25,'plex',600))-12:X+Math.max(ew+68,K.width(n,25,'plex',600))+12;
  s+=P(seg(r,a-9,a+9),'none',`stroke="${c}" stroke-width="5" stroke-linecap="round"`)+P(`M${n2(x)} ${n2(y)}L${n2(u)} ${n2(w)}L${n2(ax)} ${n2(yb-12)}`,'none',`stroke="${ink}" stroke-width="1.8" opacity=".75"`)+C(x,y,9.5,c,'stroke="#fff3dc" stroke-width="3.4"');
  s+=an(sh,X,yb-50,{h,c,ax:right?1:0,ay:1,flip:!!right&&!['human','sequoia'].includes(sh)});
  s+=right?T(X-62,yb,big,{s:60,f:'serif',a:'end',c:ink})+T(X,yb-1,'years',{s:23,w:500,a:'end',c:'#5d4b36'}):T(X,yb,big,{s:60,f:'serif',c:ink})+T(X+ew+8,yb-1,'years',{s:23,w:500,c:'#5d4b36'});
  s+=T(X,yb+31,n,{s:25,w:600,a:an3,c});});
 // time marks up the middle
 for(const[n,y]of marks){const[x,yy]=at(rr(y),0);const pw=K.width(n,22,'plex',600)+20;s+=B(x-pw/2,yy-16,pw,32,y===1?'#c98641':y<100?'#d99c52':'#e6b676',16)+T(x,yy+8,n,{s:22,w:600,a:'middle',c:'#2b1204'});}
 s+=an('mayfly',cx-8,cy-8,{w:150,c:'#fff3dc',ay:.62})+T(cx,cy+76,'Mayfly',{s:27,w:700,a:'middle',c:'#fffaf0',halo:'#8d4a1f',hw:9})+T(cx,cy+107,'under 5 minutes',{s:24,w:600,a:'middle',c:'#fffaf0',halo:'#8d4a1f',hw:9,ok:1});
 return s;}});
// ---------- 4. Ten seconds of heartbeats
K.poster({slug:'heartbeats',section:S,theme:'red',title:'A shrew\'s heart beats 139 times\nwhile a diving blue whale\'s beats once',deck:'Heartbeats in ten seconds at rest, drawn at the middle of the published range. Each spike is one beat. At the surface a blue whale\'s heart speeds up to 25 to 37 beats a minute.',
source:'Merck Veterinary Manual. Shrew: Journal of Experimental Biology (1996). Human: American Heart Association. Whale: Stanford University (2019).',
links:['https://www.merckvetmanual.com/reference-values-and-conversion-tables/reference-guides/resting-heart-rates','https://cob.silverchair.com/jeb/article-pdf/199/12/2579/3392400/jexbio_199_12_2579.pdf','https://news.stanford.edu/stories/2019/11/first-ever-recording-blue-whales-heart-rate','https://en.wikipedia.org/wiki/Heart_rate'],draw:k=>{
 const D=[['Etruscan shrew',835,'835','shrew',64],['Mouse',600,'450 to 750','mouse',72],['Hamster',450,'300 to 600','hamster',56],['Rat',325,'250 to 400','rat',92],['Hen',275,'250 to 300','hen',62],['Rabbit',265,'180 to 350','rabbit',58],['Cat',130,'120 to 140','cat',70],['Dog',95,'70 to 120','dog',84],['Human',80,'60 to 100','human',33],['Dairy cow',66,'48 to 84','cow',96],['Horse',34,'28 to 40','horse',96],['Elephant',30,'25 to 35','elephant',104],['Blue whale, diving',6,'4 to 8','bluewhale',300]];
 const x0=404,x1=1214,q=(x1-x0)/10,yel='#ffe66d',gy0=k.top+22,gy1=k.bottom+2;let s=`<defs><clipPath id="ecg"><rect x="${x0}" y="${k.top}" width="${x1-x0}" height="${k.bottom-k.top+20}"/></clipPath></defs>`;
 // squared paper
 for(let i=0;i<=50;i++)s+=Ln(x0+i*q/5,gy0,x0+i*q/5,gy1,'#fff',i%5?1:2,`opacity="${i%5?.10:.26}"`);for(let y=gy0;y<=gy1+1;y+=q/5)s+=Ln(x0,y,x1,y,'#fff',Math.round((y-gy0)/(q/5))%5?1:2,`opacity="${Math.round((y-gy0)/(q/5))%5?.10:.26}"`);
 for(const t of[0,2,4,6,8,10])s+=T(x0+t*q,k.top+8,t===10?'10 seconds':t,{s:22,w:600,a:t===10?'end':t?'middle':'start',c:'#ffe3e0'});
 s+=T(1368,k.top+8,'Beats',{s:22,w:600,a:'end',c:'#ffe3e0'});
 let y=k.top+24;D.forEach(([n,bpm,rt,sh,w],i)=>{const last=i===12,h=last?196:62+i*3.55,p=60/bpm*q,m=Math.round(bpm/6),base=y+h*(last?.80:.76),A=h*(last?.76:.64),c=n==='Human'?yel:'#ffffff',W=Math.min(p*.92,last?250:62+i*5),dn=p>30;
  let d=`M${x0} ${n2(base)}`;for(let j=0;j<m;j++){const x=x0+(j+.5)*p,f=u=>n2(x+u*W),g=v=>n2(base-v*A);
   d+=dn?`L${f(-.44)} ${g(0)}Q${f(-.35)} ${g(.26)} ${f(-.26)} ${g(0)}L${f(-.12)} ${g(0)}L${f(-.07)} ${g(-.13)}L${f(0)} ${g(1)}L${f(.075)} ${g(-.28)}L${f(.12)} ${g(0)}L${f(.2)} ${g(0)}Q${f(.33)} ${g(.44)} ${f(.46)} ${g(0)}`:`L${f(-.3)} ${g(0)}L${f(-.1)} ${g(-.06)}L${f(.02)} ${g(1)}L${f(.2)} ${g(-.24)}L${f(.36)} ${g(0)}`;}
  d+=`L${x1} ${n2(base)}`;s+='<g clip-path="url(#ecg)">'+ST(d,'#7d0719',last?13:p<12?3:8,'opacity=".28"')+ST(d,c,last?6:p<8?2:p<12?2.4:p<26?3:3.8)+'</g>';
  if(last)s+=an(sh,72,y+118,{w,c,ax:0,ay:1})+T(72,y+158,n,{s:28,w:600,c})+T(72,y+188,rt+' a minute',{s:22,c:'#ffdcd8'})+T(1368,base,m,{s:150,f:'serif',a:'end',c:yel});
  else s+=an(sh,122,base+6,{w,c,ax:.5,ay:1})+T(186,base-22,n,{s:25,w:600,c})+T(186,base+5,rt+' a minute',{s:21,c:n==='Human'?yel:'#ffdcd8'})+T(1368,base+5,m,{s:i===0?72:56,f:'serif',a:'end',c:i===0?yel:c});
  y+=h;});
 return s;}});

// ---------- 5. Pregnancies along a trunk
K.poster({slug:'pregnancy-arcs',section:S,theme:'pink',title:'An elephant carries her calf for\n670 days. An opossum needs 12',deck:'Average days of pregnancy, measured along the trunk from its tip. Each wrinkle is ten days. Lengths vary by days or weeks within a species.',
source:'Wikipedia list of mammalian gestation durations, September 2026. The 670 days are for the African bush elephant.',
links:['https://en.wikipedia.org/wiki/List_of_mammalian_gestation_durations'],draw:k=>{
 const cx=782,cy=k.top+655,R1=590,r0=58,p=232,ink='#330d1a',sk='#7f6a98',dk='#5b4874',lt='#9a87b0',A0=-30; // clock angle of the root of the trunk
 // spiral by true length: index 0 is the root (day 670), the end is the tip (day 0)
 const Q=[];let L=0;for(let u=0;;u+=.25){const r=R1-p*u/360;if(r<r0)break;const[x,y]=polar(cx,cy,r,A0+u);if(Q.length){const z=Q.at(-1);L+=Math.hypot(x-z.x,y-z.y);}Q.push({x,y,l:L,r,a:A0+u});}
 const q=L/670,at=d=>{const t=(670-d)*q;let i=d3.bisector(z=>z.l).left(Q,t);i=Math.max(1,Math.min(Q.length-1,i));const a=Q[i-1],b=Q[i],f=(t-a.l)/((b.l-a.l)||1),x=a.x+(b.x-a.x)*f,y=a.y+(b.y-a.y)*f,n=Math.hypot(b.x-a.x,b.y-a.y);return{x,y,tx:(b.x-a.x)/n,ty:(b.y-a.y)/n,a:a.a};},th=d=>30+74*Math.pow(d/670,.8);
 let s=`<defs>${lin('body',[[0,'#8d79a6'],[1,'#6f5a88']])}</defs>`;
 // the elephant: far body and leg, head, then the trunk
 s+=P(`M-20 ${k.top+130}C60 ${k.top+60} 120 ${k.top+80} 170 ${k.top+130}L240 ${k.top+520}C226 ${k.top+640} 206 ${k.top+760} 202 ${k.top+900}L206 ${k.bottom-6}Q120 ${k.bottom+12} 26 ${k.bottom-6}L20 ${k.top+900}C10 ${k.top+820} -10 ${k.top+780} -20 ${k.top+760}Z`,'#6f5a88');
 for(const x of[58,100,142,178])s+=P(`M${x-17} ${k.bottom-4}Q${x} ${k.bottom-44} ${x+17} ${k.bottom-4}Z`,'#f6dbe4');
 const root=at(670),up=[],dn=[];for(let d=670;d>=0;d-=2){const c=at(d),w=th(d)/2;up.push([c.x+c.ty*w,c.y-c.tx*w]);dn.unshift([c.x-c.ty*w,c.y+c.tx*w]);}
 const tip=at(0),jt=at(640),ju=up[15],jd=dn.at(-16),head=`M96 ${k.top+118}C130 ${k.top+30} 262 ${k.top+8} 318 ${k.top+92}C336 ${k.top+122} 350 ${k.top+128} 376 ${k.top+116}C408 ${k.top+101} ${n2(ju[0]-jt.tx*62)} ${n2(ju[1]-jt.ty*62)} ${n2(ju[0])} ${n2(ju[1])}L${n2(jd[0])} ${n2(jd[1])}C${n2(jd[0]-jt.tx*128)} ${n2(jd[1]-jt.ty*128)} 446 ${k.top+236} 392 ${k.top+300}C372 ${k.top+330} 352 ${k.top+352} 318 ${k.top+372}C306 ${k.top+420} 250 ${k.top+446} 196 ${k.top+424}L96 ${k.top+400}Z`;
 s+=P(head,sk)+P('M'+[...up,...[[tip.x+tip.tx*12+tip.ty*13,tip.y+tip.ty*12-tip.tx*13],[tip.x+tip.tx*19+tip.ty*5,tip.y+tip.ty*19-tip.tx*5],[tip.x+tip.tx*15-tip.ty*5,tip.y+tip.ty*15+tip.tx*5]],...dn].map(z=>z.map(n2).join(' ')).join('L')+'Z',sk,`stroke="${sk}" stroke-width="2" stroke-linejoin="round"`);
 // wrinkles, one for each ten days
 for(let d=10;d<670;d+=10){const c=at(d),w=th(d)/2,b=5+w*.12;s+=P(`M${n2(c.x+c.ty*w*.96)} ${n2(c.y-c.tx*w*.96)}Q${n2(c.x-c.tx*b)} ${n2(c.y-c.ty*b)} ${n2(c.x-c.ty*w*.96)} ${n2(c.y+c.tx*w*.96)}`,'none',`stroke="${dk}" stroke-width="${d%100?2.4:2.4}" stroke-linecap="round" opacity=".8"`);}
 // tusk, ear, eye
 s+=P(`M330 ${k.top+338}C372 ${k.top+372} 404 ${k.top+372} 430 ${k.top+334}C424 ${k.top+394} 366 ${k.top+418} 312 ${k.top+376}Z`,'#fffaf3',`stroke="${dk}" stroke-width="3" stroke-linejoin="round"`)
  +P(`M176 ${k.top+128}C120 ${k.top+66} 30 ${k.top+80} -10 ${k.top+140}L-10 ${k.top+470}C36 ${k.top+566} 104 ${k.top+560} 138 ${k.top+478}C152 ${k.top+420} 206 ${k.top+372} 214 ${k.top+280}C218 ${k.top+214} 206 ${k.top+162} 176 ${k.top+128}Z`,lt,`stroke="${dk}" stroke-width="4" stroke-linejoin="round"`)
  +P(`M150 ${k.top+170}C110 ${k.top+124} 46 ${k.top+130} 14 ${k.top+176}L12 ${k.top+440}C46 ${k.top+506} 88 ${k.top+496} 108 ${k.top+436}C122 ${k.top+390} 168 ${k.top+346} 176 ${k.top+276}C180 ${k.top+226} 170 ${k.top+194} 150 ${k.top+170}Z`,'#eab6c8')
  +C(276,k.top+190,13,ink)+C(280.5,k.top+185,4.4,'#fff')+ST(`M250 ${k.top+172}Q276 ${k.top+154} 302 ${k.top+176}`,ink,5)+ST(`M296 ${k.top+166}l10 -12M284 ${k.top+159}l5 -14M270 ${k.top+158}l-1 -14`,ink,3.4)+ST(`M262 ${k.top+214}Q280 ${k.top+224} 298 ${k.top+214}`,dk,3);
 // births. name, days, shape, height, side (1 inside the coil), extra shift
 const D=[['Opossum',12,'opossum',38,-1],['Rabbit',31,'rabbit',50,1],['Dog',61,'dog',58,-1],['Tiger',109,'tiger',56,1],['Goat',150,'goat',66,1],['Hippo',237,'hippo',56,1],['Human',270,'human',82,1],['Cow',283,'cow',62,-1],['Horse',336,'horse',72,1],['Camel',390,'camel',70,1],['Giraffe',430,'giraffe',92,1],['Indian rhino',478,'rhino',62,1],['Sperm\nwhale',535,'spermwhale',35,1],['Asian elephant',609,'elephant',74,1],['African elephant',670,'elephant',0,1]];
 for(const[n,d,sh,h,sd]of D){const c=at(d),w=th(d)/2,hl=n==='Human',col=hl?'#d90368':ink,br=d<50?20:27;
  s+=C(c.x,c.y,br,hl?'#d90368':'#fffaf3',`stroke="${hl?'#fffaf3':dk}" stroke-width="3.4"`)+T(c.x,c.y+(d<50?7.4:9.4),d,{s:d<50?21:26,w:700,a:'middle',c:hl?'#fff':ink});
  if(!h){s+=T(c.x+142,c.y+86,n,{s:24,w:700,a:'middle',c:ink});continue;}const NL=n.split('\n'),nx=-c.ty*sd,ny=c.tx*sd,bw=Math.max(...NL.map(t=>K.width(t,23,'plex',600)),h*A[sh].b[2]/A[sh].b[3]),bh=h+4+26*NL.length,m=w+12+Math.abs(nx)*bw/2+Math.abs(ny)*bh/2,x=c.x+nx*m-(sh==='dog'?6:0),y=c.y+ny*m-(sh==='dog'?74:0);
  s+=an(sh,x,y-bh/2+h,{h,c:col})+NL.map((t,i)=>T(x,y-bh/2+h+26+i*26,t,{s:23,w:600,a:'middle',c:col})).join('');}
 {const c=at(365.25),w=th(365)/2;s+=ST(`M${n2(c.x+c.ty*(w+4))} ${n2(c.y-c.tx*(w+4))}L${n2(c.x-c.ty*(w+4))} ${n2(c.y+c.tx*(w+4))}`,'#d90368',7)+T(c.x-c.ty*-(w+16)-6,c.y+c.tx*-(w+16)+20,'1 year',{s:26,w:700,a:'end',c:'#d90368'});}
 s+=T(tip.x+4,tip.y+48,'Day 0',{s:23,w:600,a:'middle',c:ink});
 s+=an('calf',312,k.bottom-4,{h:122,c:'#9583ae'})+para2(226,k.bottom-196,['670 days is','22 months'],25,ink,{w:600});
 return s;}});

// ---------- 6. The flower that is losing its petals
const VT=require('d3-voronoi-treemap'),HI=require('d3-hierarchy');
const pieces=(poly,n,seed)=>{const h=HI.hierarchy({c:d3.range(n).map(i=>({w:1,i}))},d=>d.c).sum(d=>d.w||0);VT.voronoiTreemap().clip(poly).convergenceRatio(.003).maxIterationCount(200).prng(d3.randomLcg(seed))(h);return h.leaves().map(l=>[...l.polygon].map(p=>[p[0],p[1]]));};
K.poster({slug:'red-list',section:S,theme:'plum',title:'71% of cycads and 41% of amphibians\nare under threat. For birds it is 11%',deck:'Share of species threatened with extinction, in groups checked by the IUCN. Every petal is cut into 100 equal pieces. The gold ones that have come loose are the share under threat.',
source:'IUCN Red List of Threatened Species, version 2026-2. Crustaceans are a selected set of species.',
links:['https://www.iucnredlist.org/','https://ourworldindata.org/grapher/share-threatened-species'],draw:k=>{
 const D=[['Cycads',71],['Reef corals',44],['Amphibians',41],['Sharks and rays',38],['Conifers',30],['Crustaceans',28],['Mammals',26],['Reptiles',21],['Birds',11]],cx=720,cy=k.top+606,b=130,tip=440,H=tip-b,rnd=d3.randomLcg(.71);
 const half=u=>Math.min(104*Math.sqrt(Math.max(0,1-((u-.63)/(u<.63?.72:.372))**2)),(b+u*H)*Math.tan(Math.PI/9)-3.2),poly=[];for(let i=0;i<=26;i++){const u=.0+i/26;poly.push([half(u),-(b+u*H)]);}for(let i=26;i>=0;i--){const u=i/26;if(half(u)>.5)poly.push([-half(u),-(b+u*H)]);}
 let s=`<defs>${rad('gl',[[0,'#ff70a6',.42],[.6,'#ff70a6',.12],[1,'#ff70a6',0]])}${rad('ce',[[0,'#7a1c6b'],[1,'#3a0d50']])}</defs>`+C(cx,cy,600,'url(#gl)');
 const cen=p=>d3.polygonCentroid(p),shr=(p,f)=>{const c=cen(p);return p.map(q=>[c[0]+(q[0]-c[0])*f,c[1]+(q[1]-c[1])*f]);},pth=p=>'M'+p.map(q=>q.map(n2).join(' ')).join('L')+'Z';
 D.forEach(([n,v],i)=>{const a=i*40,cl=pieces(poly.map(q=>[...q]),100,.13+i*.077).map(p=>({p,c:cen(p)})).sort((x,y)=>x.c[1]-y.c[1]);let g='',lo='';const brk=-cl[v-1].c[1];
  cl.forEach((z,j)=>{const rr=-z.c[1],t=(rr-b)/H;if(j>=v)g+=P(pth(shr(z.p,.93)),mix(mix('#a3145f','#ff86b6',Math.min(1,t*1.15)),'#ffd9e8',rnd()*.22));
   else{const e=Math.pow(Math.max(0,(rr-brk)/(tip-brk+30)),1.05),up=9+e*(46+v*.62)+rnd()*13,sw=(4+e*24)*(rnd()*.9+.35),rot=(rnd()-.35)*(18+e*95),f=.86-e*.04;
    lo+=`<g transform="translate(${n2(sw+(z.c[0])*(.05+e*.34))} ${n2(-up)}) rotate(${n2(rot)} ${n2(z.c[0])} ${n2(z.c[1])})">${P(pth(shr(z.p,f)),mix(mix('#ffc64a','#ffe9a8',rnd()),'#ff9770',rnd()*.35))}</g>`;}});
  s+=`<g transform="translate(${cx} ${cy}) rotate(${a})">${g}${lo}</g>`;});
 // centre
 for(let i=0;i<46;i++){const[x,y]=polar(cx,cy,119+(i%2)*8,i*360/46);s+=C(x,y,i%2?5.2:6.4,i%2?'#ffd670':'#ffb43a');}
 s+=C(cx,cy,113,'url(#ce)','stroke="#ffd670" stroke-width="4"')+T(cx,cy+2,'28%',{s:92,f:'serif',a:'middle',c:'#ffd670'})+T(cx,cy+36,'of all 180,090',{s:21,w:500,a:'middle',c:'#fff8ff'})+T(cx,cy+63,'species checked',{s:21,w:500,a:'middle',c:'#fff8ff'});
 // names round the flower
 D.forEach(([n,v],i)=>{const a=i*40,sn=Math.sin(a*Math.PI/180),cs=Math.cos(a*Math.PI/180),[x,y]=polar(cx,cy,[0,556,540,546,532,532,526,516,504][i],a),an3=i===0?'middle':sn>.45?'start':sn<-.45?'end':'middle';
  const lw=Math.max(K.width(n,27,'plex',600),K.width(v+'%',76,'serif')),X=i===0?cx+150:an3==='start'?Math.min(x,1368-lw):an3==='end'?Math.max(x,72+lw):x,Y=i===0?k.top+72:y+(cs<-.7?46:cs>.6?0:i===2?-92:i===7?56:14);s+=T(X,Y,v+'%',{s:76,f:'serif',a:i===0?'start':an3,c:'#ffd670'})+T(X,Y+32,n,{s:27,w:600,a:i===0?'start':an3,c:'#fff8ff'});});
 return s;}});

// ---------- 7. One person's forest
K.poster({slug:'trees-per-person',section:S,theme:'forest',title:'India has 28 trees for each person.\nCanada has 8,953',deck:'Every tree drawn here is one tree. Each forest is the share of one person, who stands in the clearing. From the count of the world\'s trees published in Nature in 2015.',
source:'Crowther and others, Mapping tree density at a global scale, Nature (2015), as reported by The Philadelphia Inquirer.',
links:['https://www.nature.com/articles/nature14967','https://www.inquirer.com/philly/news/nation_world/20150903_More_trees_than_thought_-_but_fewer_than_ever.html'],draw:k=>{
 const c=4.28,y0=k.top-14,rnd=d3.randomLcg(.33),rad2=(n,h)=>Math.sqrt(n*c*c+h*h);
 // name, trees, clearing, x, y, colours, conifer
 const R1=rad2(8953,112),R2=rad2(4461,104),R3=rad2(1494,88);
 const D=[['Canada',8953,112,72+R1,y0+R1,['#8fd14f','#6cbf4b','#b8e535'],1],['Russia',4461,104,1368-R2,k.bottom+2-R2,['#4fd6ad','#2fb58c','#86e8c8'],1],['Brazil',1494,88,72+R3,k.bottom+2-R3,['#5fd068','#37b24d','#9be564'],0],
  ['United States',716,34,602,k.bottom-226,['#8ecae6','#6bb3d6','#b9e2f5'],0],['World',422,34,1006,y0+122,['#dfe9c9','#c1d1a2','#f3f8e4'],0],['China',102,30,1006,y0+312,['#f9a8d4','#f286c0','#fcc9e4'],0],['India',28,28,1006,y0+474,['#ffb703','#ffc533','#ff9f1c'],0]];
 let s=`<defs>${rad('sp',[[0,'#ffb703',.55],[.45,'#ffb703',.20],[1,'#ffb703',0]])}${rad('fl',[[0,'#1f6b49',.9],[.85,'#1a5a3d',.55],[1,'#1a5a3d',0]])}</defs>`;
 for(const[n,v,h,x,y,col,con]of D){const R=rad2(v,h);s+=n==='India'?C(x,y,118,'url(#sp)'):C(x,y,R*1.07,'url(#fl)');
  const g=[[],[],[]];for(let i=0;i<v;i++){const r=c*Math.sqrt(i+.5+(h/c)**2),a=i*137.50776405,[px,py]=polar(x,y,r,a),z=rnd()<.5?0:rnd()<.6?1:2;g[z].push(con?`M${px.toFixed(1)} ${(py-4.3).toFixed(1)}l3.1 7.8h-6.2z`:`M${px.toFixed(1)} ${py.toFixed(1)}h.01`);}
  g.forEach((q,z)=>{if(q.length)s+=con?P(q.join(''),col[z]):P(q.join(''),'none',`stroke="${col[z]}" stroke-width="6.3" stroke-linecap="round"`);});
  const big=h>50;s+=an('human',x,big?y-24:y+20,{h:big?58:40,c:n==='India'?'#ffffff':'#f9fffa'});
  if(big)s+=T(x,y+38,fmt(v),{s:v>5000?80:v>2000?74:62,f:'serif',a:'middle',c:'#f9fffa'})+T(x,y+68,n,{s:27,w:600,a:'middle',c:col[2]});}
 s+=T(602,k.bottom-226+122+50,'716',{s:60,f:'serif',a:'middle',c:'#f9fffa'})+T(602,k.bottom-226+122+80,'United States',{s:26,w:600,a:'middle',c:'#b9e2f5'});
 const lx=1122;s+=T(lx,y0+122+8,'422',{s:76,f:'serif',c:'#f9fffa'})+T(lx+2,y0+122+42,'World average',{s:26,w:600,c:'#f3f8e4'});
 s+=T(lx,y0+312+10,'102',{s:66,f:'serif',c:'#f9fffa'})+T(lx+2,y0+312+42,'China',{s:26,w:600,c:'#fcc9e4'});
 s+=T(lx-4,y0+474+56,'28',{s:176,f:'serif',c:'#ffb703'})+T(lx-4+K.width('28',176,'serif')+10,y0+474+56,'India',{s:37,w:700,c:'#ffb703'});
 return s;}});
// ---------- 8. The penguin parade
K.poster({slug:'penguin-parade',section:S,theme:'teal',title:'Gentoo penguins are 37% heavier than\nAdélies, with flippers 14% longer',deck:'342 adult penguins measured on islands off Antarctica from 2007 to 2009. Each small penguin is one bird. Further right means longer flippers, higher up means heavier.',
source:'Dr Kristen Gorman and the Palmer Station Long Term Ecological Research programme, through the palmerpenguins package.',
links:['https://allisonhorst.github.io/palmerpenguins/','https://doi.org/10.1371/journal.pone.0090081'],draw:k=>{
 const D=JSON.parse(fs.readFileSync(__dirname+'/../data/animals-and-nature-penguins.json')),X=d3.scaleLinear([172,231],[128,1312]),Y=d3.scaleLinear([2700,6300],[k.bottom-84,k.top+58]);
 const SP=[{n:'Adélie',b:'#d9480f',d:'#8f2d06',k:151,f:190,w:'3.7'},{n:'Chinstrap',b:'#7b2cbf',d:'#4a1478',k:68,f:196,w:'3.7'},{n:'Gentoo',b:'#0b6e85',d:'#05414f',k:123,f:217,w:'5.1'}];
 // one penguin, feet at 0,0. big adds the marks that tell the species apart
 const pen=(x,y,h,i,big)=>{const c=SP[i],z=h/64;return `<g transform="translate(${n2(x)} ${n2(y)}) scale(${z.toFixed(3)}) translate(-20 -63)"${big?'':' stroke="#eaf7fb" stroke-width="2.4" paint-order="stroke" stroke-linejoin="round"'}>`+P('M6 25C0 33 -3 43 0 51C4 47 7 41 9 34Z',c.d)+P('M34 25C40 33 43 43 40 51C36 47 33 41 31 34Z',c.d)+P('M20 1C28 1 32 8 32 15C32 22 36 28 37 38C38 51 32 60 20 60C8 60 2 51 3 38C4 28 8 22 8 15C8 8 12 1 20 1Z',c.b)
  +`<g stroke="none">`+P('M20 21C27 21 31 30 31 40C31 51 27 57 20 57C13 57 9 51 9 40C9 30 13 21 20 21Z','#ffffff')
  +(i===1?P('M13 13C15 21 25 21 27 13C27 9 24 7 20 7C16 7 13 9 13 13Z','#ffffff')+(big?ST('M11.4 12.6C13 21.6 27 21.6 28.6 12.6',c.d,1.3):''):'')
  +(big?C(16,12,i===0?2.9:1.9,i===0?'#ffffff':c.d)+C(24,12,i===0?2.9:1.9,i===0?'#ffffff':c.d)+(i===0?C(16,12,1.3,c.d)+C(24,12,1.3,c.d):'')+(i===2?P('M10.6 8.6C13 5.4 27 5.4 29.4 8.6C26 7.8 14 7.8 10.6 8.6Z','#ffffff'):''):C(24,11,1.9,i===1?c.d:'#ffffff'))
  +P(big?'M17 15.2L20 21L23 15.2Q20 13.6 17 15.2Z':'M30 12L38.5 15.2L30 17.6Z',i===2?'#ff7a1a':'#f59f00')+`<ellipse cx="14" cy="61" rx="5.4" ry="2.4" fill="#ff9f1c"/><ellipse cx="26" cy="61" rx="5.4" ry="2.4" fill="#ff9f1c"/></g></g>`;};
 const B0=k.bottom+15;let s=`<defs>${lin('ice',[[0,'#f6fdff'],[.55,'#cfeef7'],[1,'#9fd8e8']])}${lin('au',[[0,'#06d6a0',0],[.5,'#06d6a0',.34],[1,'#c77dff',0]],78)}${lin('au2',[[0,'#4cc9f0',0],[.5,'#06d6a0',.26],[1,'#4cc9f0',0]],70)}</defs>`;
 // southern lights
 s+=P(`M0 ${k.top+120}C260 ${k.top-30} 520 ${k.top+170} 800 ${k.top+10}C1010 ${k.top-90} 1220 ${k.top+20} 1440 ${k.top-60}V${k.top+190}C1180 ${k.top+240} 980 ${k.top+130} 760 ${k.top+270}C520 ${k.top+420} 250 ${k.top+260} 0 ${k.top+430}Z`,'url(#au)')+P(`M0 ${k.top+470}C240 ${k.top+360} 460 ${k.top+470} 860 ${k.top+250}C560 ${k.top+520} 260 ${k.top+520} 0 ${k.top+640}Z`,'url(#au2)');
 const rnd=d3.randomLcg(.5);for(let i=0;i<70;i++)s+=C(rnd()*1440,k.top-20+rnd()*620,1+rnd()*1.7,'#f7ffff',`opacity="${n2(.25+rnd()*.5)}"`);
 // the iceberg under the birds
 const top=[[0,1452],[70,1392],[128,1290],[214,1158],[296,1040],[350,962],[440,938],[560,922],[690,900],[796,832],[846,728],[930,612],[1030,524],[1088,470],[1180,460],[1262,452],[1336,480],[1392,556],[1440,604]].map(([x,y])=>[x,y+k.top-456]);
 const berg='M'+top.map(p=>p.map(n2).join(' ')).join('L')+`L1440 ${B0}L0 ${B0}Z`;s+=`<clipPath id="berg"><path d="${berg}"/></clipPath>`+P(berg,'url(#ice)')+'<g clip-path="url(#berg)">';
 const fac=[[[400,900],[560,900],[610,1230],[470,1330]],[[846,700],[958,560],[1010,980],[890,1110]],[[1262,440],[1336,460],[1392,540],[1330,860],[1250,760]],[[128,1270],[214,1140],[250,1420],[150,1500]],[[690,890],[796,800],[820,1200],[700,1290]],[[1010,980],[1250,760],[1330,860],[1240,1230],[1060,1290]],[[890,1110],[1010,980],[1060,1290],[960,1480],[850,1420]],[[1240,1230],[1330,860],[1440,980],[1440,1420],[1300,1480]],[[470,1330],[610,1230],[700,1290],[680,1560],[500,1590]]];
 fac.forEach((q,i)=>s+=P('M'+q.map(p=>`${p[0]} ${n2(p[1]+k.top-456)}`).join('L')+'Z',i%2?'#ffffff':'#7cc4d8',`opacity="${i%2?.42:.20}"`));s+='</g>';
 // scale
 for(const v of[3000,4000,5000,6000]){const y=Y(v),x0=v===3000?86:v===4000?330:v===5000?838:1040;s+=Ln(x0,y,1368,y,'#1f6f86',1.6,'stroke-dasharray="2 9" stroke-linecap="round" opacity=".75"')+T(1368,y-9,v/1000+' kg',{s:25,w:600,a:'end',c:'#0b4454'});}
 for(const v of[180,190,200,210,220,230]){s+=Ln(X(v),k.bottom-52,X(v),k.bottom-40,'#0b4454',2.4)+T(X(v),k.bottom-14,v+(v===180?' mm':''),{s:24,w:600,a:'middle',c:'#0b4454'});}
 s+=T(72,k.bottom-14,'Flipper',{s:24,w:600,c:'#0b4454'});
 // the birds. Birds with the same two numbers stand side by side
 const seen={},pt=D.map(([i,f,m])=>{const key=f+'_'+m,j=seen[key]=(seen[key]??-1)+1;return{i,f,m,j,key};});pt.forEach(p=>{const n=seen[p.key]+1;p.x=X(p.f)+(p.j-(n-1)/2)*14;p.y=Y(p.m);});
 pt.sort((a,b)=>a.y-b.y||a.x-b.x);for(const p of pt)s+=pen(p.x,p.y+22,44,p.i);
 // who is who
 SP.forEach((c,i)=>{const x=168+i*228,y=k.top+250;s+=`<ellipse cx="${x}" cy="${y+2}" rx="74" ry="12" fill="#cfeef7" opacity=".9"/>`+pen(x,y,226,i,1)+T(x,y+56,c.n,{s:46,f:'serif',a:'middle',c:'#f7ffff'})+T(x,y+90,`${c.f} mm, ${c.w} kg`,{s:24,w:600,a:'middle',c:'#ffd166'})+T(x,y+120,`average of ${c.k} birds`,{s:22,a:'middle',c:'#c9e6ef'});});
 return s;}});
// ---------- 9. Great journeys
K.poster({slug:'great-journeys',section:S,theme:'indigo',title:'One Arctic tern flew 96,000 km in\nten months, 2.4 times round the Earth',deck:'Some of the longest journeys animals make. The map shows simplified routes, since the real paths wander. The ribbons below it show the distances to scale.',
source:'Wikipedia on bird migration, grey whale and globe skimmer, December 2026. Amur falcon: All India Radio, October 2026. Map: Natural Earth.',
links:['https://en.wikipedia.org/wiki/Bird_migration','https://en.wikipedia.org/wiki/Gray_whale','https://en.wikipedia.org/wiki/Pantala_flavescens','https://newsonair.gov.in/satellite-tagged-amur-falcons-return-to-manipur-after-migrating-across-23-countries/'],draw:k=>{
 const pr=d3.geoEqualEarth().rotate([-78,0]).precision(.2);pr.fitWidth(1338,{type:'Sphere'});const bb=d3.geoPath(pr).bounds({type:'Sphere'}),t0=pr.translate();pr.translate([t0[0]+51-bb[0][0],t0[1]+k.top-14-bb[0][1]]);const path=d3.geoPath(pr).digits(1),yB=k.top-14+bb[1][1]-bb[0][1];
 let s=`<defs>${lin('sea',[[0,'#1b2470'],[.6,'#161c5c'],[1,'#10164a']])}<clipPath id="wm"><path d="${path({type:'Sphere'})}"/></clipPath></defs>`+P(path({type:'Sphere'}),'url(#sea)')+P(path(d3.geoGraticule().step([30,30])()),'none','stroke="#8a90e6" stroke-width="1" opacity=".18"')+P(path(geo('land50')),'#454aa8')+P(path(geo('india')),'#ff9f1c');
 // routes, longitudes run past 180 so that no line crosses the cut
 const curve=d3.line().curve(d3.curveCatmullRom.alpha(.5)),way=q=>q.map(([a,b])=>pr([a>180?a-360:a,b])),draw=(q,c,w,x='')=>{const d=curve(way(q));return ST(d,c,w+9,'opacity=".16"')+ST(d,c,w+4,'opacity=".28"')+ST(d,c,w,x);};
 const Y='#facc15',W='#22d3ee',O='#ff7a59',V='#c4b0ff',Gn='#4ade80',Pk='#ff7ab8';
 const tern=[[-1.6,55.6],[-13,45],[-20,28],[-20,10],[-10,-6],[2,-22],[12,-37],[35,-42],[65,-43],[95,-45],[125,-49],[152,-54],[178,-61],[202,-72],[180,-70],[165,-66.5],[138,-63.5],[108,-62.5],[80,-63],[50,-64],[20,-65],[-8,-65],[-27,-55],[-33,-38],[-29,-20],[-31,0],[-38,20],[-33,38],[-16,51],[-1.6,55.6]];
 s+=draw(tern,Y,4)+draw([[-59,-52],[-52,-40],[-39,-20],[-36,0],[-47,22],[-46,40],[-30,54],[-8,63],[4,66]],V,3.6)+draw([[191,68],[191,62],[193,56],[197,53.6],[209,57],[221,56],[231,49],[234.5,42],[238.5,35],[245,29],[246.6,27]],W,4)+draw([[197,61],[195,42],[191,20],[186,0],[181,-20],[176,-37]],Gn,3.8)
  +draw([[91.5,25.4],[85,20],[78,11],[73.2,4],[56,-4.8],[41,-14],[40.6,-4],[46,4],[51.5,11],[63,15],[73,17.4]],O,3.6)+draw([[127,46],[118,35],[105,27.5],[93.5,25]],Pk,2.6,'stroke-dasharray="1 8"')+draw([[93.5,25],[84,20.6],[74,16.5],[62,12.5],[49,8]],Pk,3.8);
 for(const[p,c]of[[[-1.6,55.6],Y],[[-59,-52],V],[[4,66],V],[[191,68],W],[[246.6,27],W],[[197,61],Gn],[[176,-37],Gn],[[49,8],Pk],[[93.5,25],Pk]]){const[x,y]=way([p])[0];s+=C(x,y,6.5,'#0b1131',`stroke="${c}" stroke-width="3.6"`);}
 const at=(p,dx,dy)=>{const[x,y]=way([p])[0];return[x+dx,y+dy];},put=(n,p,dx,dy,w,c,o={})=>{const[x,y]=at(p,dx,dy);s+=an(n,x,y,{w,c,ax:.5,ay:.5,...o});},lab=(t,p,dx,dy,c,a='start')=>{const[x,y]=at(p,dx,dy);s+=T(x,y,t,{s:23,w:600,a,c,halo:'#161c5c',hw:7});};
 put('tern',[90,-45],0,-38,112,Y);put('graywhale',[212,50],12,14,92,W,{r:32});put('godwit',[188,8],56,-8,86,Gn,{r:24});put('shearwater',[-44,-4],-52,-6,88,V,{r:-30});put('dragonfly',[55,-14],16,12,60,O,{r:-10});put('falcon',[68,20],-32,-20,66,Pk,{flip:true});
 // the same journeys, pulled straight
 const x0=72,q=1296/96000,rows=[['graywhale','22,000','Grey whale','the most in a year, from the Arctic to Mexico and back',22000,W,74],['dragonfly','18,000','Globe skimmer dragonfly','a year, India to Africa and back, over several generations',18000,O,54],['shearwater','14,000','Sooty shearwater','one way, from the Falkland Islands to Norway',14000,V,78],['godwit','11,000','Bar-tailed godwit','without a stop, from Alaska to New Zealand',11000,Gn,74],['falcon','6,000','Amur falcon','nearly this far in six days without a stop, from Manipur to Somalia',6000,Pk,66]];
 const y1=yB+98,rib=(y,km,c,h)=>P(`M${x0} ${y-h/2}C${x0+km*q*.3} ${y-h/2-3} ${x0+km*q*.6} ${y-h/2+3} ${x0+km*q} ${y-h/2}V${y+h/2}C${x0+km*q*.6} ${y+h/2+3} ${x0+km*q*.3} ${y+h/2-3} ${x0} ${y+h/2}Z`,c);
 s+=T(x0,y1-26,'96,000 km',{s:84,f:'serif',c:Y});const tw=K.width('96,000 km',84,'serif');s+=T(x0+tw+20,y1-30,'Arctic tern, from England to the Antarctic and back',{s:28,w:600,c:'#ffffff'})+rib(y1,96000,Y,16)+an('tern',1368,y1-18,{w:120,c:Y,ax:1,ay:1});
 for(const[n,l]of[[1,'Once round the Earth'],[2,'Twice']]){const x=x0+40075*n*q;s+=Ln(x,y1-8,x,y1+8,'#0b1131',4)+T(x,y1+33,l,{s:22,w:500,a:'middle',c:'#c0c2eb'});}
 const dy=(k.bottom-26-y1-78)/4;rows.forEach(([sh,num,n,note,km,c,w],i)=>{const y=y1+78+i*dy,x=x0+km*q;s+=rib(y,km,c,11)+an(sh,x+10,y,{w,c,ax:0,ay:.55})+T(x+w+30,y+16,num+' km',{s:50,f:'serif',c});const nw=K.width(num+' km',50,'serif');s+=T(x+w+30+nw+16,y-2,n,{s:25,w:600,c:'#fff'})+T(x+w+30+nw+16,y+25,note,{s:22,c:'#c0c2eb'});});
 return s;}});
