// Ten posters for AI & Technology. node posters/ai-and-technology.js [slug ...]
const K=require('../kit'),fs=require('fs'),{T,C,B,P,Ln,G,arc,polar,d3,rad,lin,fmt,inr,para,width}=K;
const S='ai-and-technology',D=__dirname+'/../data/ai-and-technology/',J=f=>JSON.parse(fs.readFileSync(D+f)),png=f=>'data:image/png;base64,'+fs.readFileSync(D+f).toString('base64');
const hold=(id,s)=>`<clipPath id="${id}">${s}</clipPath>`,rnd=seed=>{let a=seed;return()=>{a=(a*1664525+1013904223)%4294967296;return a/4294967296;};};

// ---------- 1 every emoji in one colour wheel
K.poster({slug:'emoji-by-colour',section:S,theme:'charcoal',title:'All 1,923 emoji sorted by colour.\nYellow leads with 348',deck:'Every emoji in Unicode Emoji 18.0, the latest set. Each sits with the colour that covers the largest part of its picture. Skin tone versions are left out.',source:'Unicode Consortium, Emoji 18.0. Pictures from the Noto Color Emoji font by Google. Colours measured by SankhyaIQ, December 2026.',
links:['https://www.unicode.org/emoji/','https://fonts.google.com/noto/specimen/Noto+Color+Emoji'],draw:k=>{const w=J('emoji-wheel.json'),cx=720,cy=k.top+596,R=w.R;let s='';
 const col={pink:'#ff9ec7',red:'#ff6b60',brown:'#d3a27f',orange:'#ffa23a',yellow:'#ffd93d',green:'#7ed957',blue:'#62b4ff',purple:'#c792ff',black:'#9aa3b5',grey:'#c9ced8',white:'#ffffff'};
 for(const f of w.fams){s+=arc(cx,cy,w.r0-7,R+3,f.a0-.35,f.a1+.35,{fill:f.f==='black'?'#7f889b':col[f.f],round:9,x:`opacity="${f.f==='black'?.55:.13}"`})+arc(cx,cy,R+9,R+18,f.a0-.35,f.a1+.35,{fill:col[f.f],round:4});}
 s+=`<image href="${png('emoji-wheel.png')}" x="${cx-w.W/2}" y="${cy-w.W/2}" width="${w.W}" height="${w.W}"/>`;
 for(const f of w.fams){const m=f.mid,sn=Math.sin(m*Math.PI/180),cs=-Math.cos(m*Math.PI/180),nm=f.f[0].toUpperCase()+f.f.slice(1),c=col[f.f];
  if(Math.abs(sn)<.3){const y=cs<0?cy-R-32:cy+R+50,a=width(nm,28,'plex',600),b=width(String(f.n),42,'serif'),x=polar(cx,cy,R,m)[0]-(a+b+12)/2;s+=T(x,y,nm,{s:28,w:600,c:k.ink})+T(x+a+12,y+2,f.n,{s:42,f:'serif',c});continue;}
  const[x,y]=polar(cx,cy,R+36,m),a=sn>0?'start':'end',y0=y+cs*(cs<0?34:20);s+=T(x,y0-3,nm,{s:28,w:600,a,c:k.ink})+T(x,y0+37,f.n,{s:42,f:'serif',a,c});}
 s+=T(cx,cy+20,fmt(w.n),{s:108,f:'serif',a:'middle',c:k.ink})+T(cx,cy+60,'emoji',{s:28,a:'middle',c:k.soft});
 const[ix,iy]=w.india;s+=`<circle cx="${cx+ix}" cy="${cy+iy}" r="15.5" fill="none" stroke="#15161c" stroke-width="8"/><circle cx="${cx+ix}" cy="${cy+iy}" r="15.5" fill="none" stroke="#fff" stroke-width="3.5"/>`;
 const kx=1206,ky=k.bottom-22;s+=`<circle cx="${kx}" cy="${ky-8}" r="13" fill="none" stroke="#fff" stroke-width="3.5"/>`+T(kx+26,ky,'Flag of India',{s:23,c:k.soft});
 return s;}});

// ---------- 2 common passwords on an open padlock
K.poster({slug:'common-passwords',section:S,theme:'amber',title:'13 of India’s 20 most used\npasswords contain 123',deck:'The passwords found most often for India in leaked data from September 2025 to September 2026, in order. Red keys mark each 123.',source:'NordPass Top 200 Most Common Passwords 2026, India list. The study covers 44 countries.',
links:['https://www.businesstoday.in/technology/photo/is-your-password-on-this-list-nordpasss-2026-ranking-of-indias-most-used-passwords-570155-2026-11-30','https://businessnewsweek.in/?p=132494'],draw:k=>{const L='123456 12345678 admin 1234 12345 123456789 password Admin@123 Welcome@123 admin@123 1234567890 India@123 admin123 smartv 1234567 123123 Password P@ssw0rd 112233 654321'.split(' ');
 const x0=88,x1=1352,y1=k.bottom-2,y0=806,cx=720,ink='#1d1306';let s=`<defs>${lin('sh2',[[0,'#2b1d09'],[.3,'#7a6233'],[.5,'#4a3716'],[1,'#22160a']],0)}</defs>`;
 // the shackle is open: its right leg stands clear of the hole in the body
 const rO=278,rI=190,top=k.top+6,ly=top+rO;s+=P(`M${cx-rO} ${y0+30}V${ly}A${rO} ${rO} 0 0 1 ${cx+rO} ${ly}V${ly+6}q0 12 -12 12H${cx+rI+12}q-12 0 -12 -12V${ly}A${rI} ${rI} 0 0 0 ${cx-rI} ${ly}V${y0+30}Z`,'url(#sh2)');
 s+=B(x0,y0,x1-x0,y1-y0,ink,54);
 s+=T(cx,ly-20,'13 of 20',{s:112,f:'serif',a:'middle',c:k.ink})+T(cx,ly+28,'contain 123',{s:30,w:600,a:'middle',c:k.ink});
 const n=10,rh=(y1-y0-54)/n,q=49,h=58,gx=[116,752];
 L.forEach((w,i)=>{const c=i<n?0:1,r=i%n,x=gx[c],y=y0+27+r*rh+(rh-h)/2;s+=T(x+36,y+h-16,i+1,{s:36,f:'serif',a:'end',c:'#f0cd77'});const hot=new Set();for(let j=w.indexOf('123');j>=0;j=w.indexOf('123',j+1))[0,1,2].forEach(t=>hot.add(j+t));
  [...w].forEach((ch,j)=>{const a=x+54+j*q,on=hot.has(j);s+=B(a,y+4,q-5,h,on?'#7d0012':'#b9a27a',8)+B(a,y,q-5,h-3,on?'#e3172f':'#fff4d8',8)+T(a+(q-5)/2,y+h/2+9,ch,{s:32,w:600,a:'middle',c:on?'#ffffff':'#231200'});});});
 return s;}});

// ---------- 3 the web as a skyline, the speakers as its reflection
K.poster({slug:'web-languages',section:S,theme:'cobalt',title:'Half the web is in English. Hindi, spoken\nby 611 million, has under 0.1%',deck:'Above the water: share of websites in each language. Below it: share of the world’s people who speak it. In both halves one light stands for 1 in 1,000.',source:'W3Techs, 30 December 2026 (websites). Ethnologue 2026 via Wikipedia (speakers; Mandarin for Chinese, the standard form for Arabic). World Bank (8.14 billion people, 2024).',
links:['https://w3techs.com/technologies/history_overview/content_language','https://en.wikipedia.org/wiki/List_of_languages_by_total_number_of_speakers','https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?format=json&date=2024&per_page=300'],draw:k=>{
 // name, share of websites (null: not in the W3Techs table, which goes down to 0.1%), speakers in millions
 const d=[['Russian',3.4,210],['Portuguese',4.2,269],['French',4.6,334],['Japanese',4.8,126],['German',5.9,133],['Spanish',6.1,561],['English',49.4,1493],['Hindi',null,611],['Chinese',1.2,1183],['Arabic',.7,335],['Bengali',.1,274],['Indonesian',1.3,255],['Urdu',null,246]],POP=8140.897523,IND=['Hindi','Bengali','Urdu'];
 const n=d.length,q=(1368-72)/n,tw=80,cols=8,cw=tw/cols,rh=12.4,wy=1278,R=rnd(11);let s=`<defs>${lin('sea3',[[0,'#071b66',1],[.72,'#0a2ba0',.75],[1,'#1645cc',0]])}${rad('glow3',[[0,'#5b8bff',.6],[.5,'#3c6df0',.22],[1,'#1747d1',0]])}${lin('tw3',[[0,'#0b2272'],[1,'#06164f']],0)}</defs>`;
 for(let i=0;i<150;i++){const x=40+R()*1360,y=k.top-10+R()*600,z=.8+R()*1.5,o=.25+R()*.6;if(x>180&&x<668&&y<k.top+240||x>786&&x<1250&&y>k.top+375)continue;s+=C(x,y,z,'#dfe9ff',`opacity="${o.toFixed(2)}"`);}
 s+=`<ellipse cx="720" cy="${wy}" rx="760" ry="330" fill="url(#glow3)"/>`+B(0,wy,1440,1652-wy,'url(#sea3)');
 const busy=d.map(([,,sp],i)=>({x:72+i*q+q/2,y:wy+58+Math.ceil(Math.round(sp/POP*1000)/cols)*rh+20}));
 for(let i=0;i<150;i++){const y=wy+52+R()*310,w=26+R()*90,x=R()*1440-w/2,o=.12+R()*.2;if(busy.some(b=>x<b.x+52&&x+w>b.x-52&&y<b.y+26))continue;s+=B(x,y,w,1.8,'#7fa6ff',1,`opacity="${o.toFixed(2)}"`);}
 d.forEach(([nm,web,sp],i)=>{const x=72+i*q+(q-tw)/2,cx=x+tw/2,ind=IND.includes(nm),en=nm==='English',W=web==null?0:Math.round(web*10),Pp=Math.round(sp/POP*1000),pc=(sp/POP*100).toFixed(1)+'%';let topY=wy;
  if(W){const rows=Math.ceil(W/cols),hh=rows*rh+9;topY=wy-hh;s+=B(x-4,topY,tw+8,hh,'url(#tw3)',3);if(en){s+=P(`M${cx-26} ${topY}l10 -14h32l10 14zM${cx-3} ${topY-13}l3 -30l3 30z`,'#12308f');topY-=40;}
   for(let j=0;j<W;j++){const r=Math.floor(j/cols),cc=j%cols;s+=B(x+cc*cw+2,wy-(r+1)*rh+2.6,cw-4,rh-5.6,ind?'#ffab2e':en?'#ffd60a':'#ffe796',1);}}
  else s+=Ln(x-2,wy-3,x+tw+2,wy-3,'#ff9f1c',3,'stroke-dasharray="6 5"');
  const by=wy+58,rows=Math.ceil(Pp/cols);for(let j=0;j<Pp;j++){const r=Math.floor(j/cols),cc=j%cols,o=Math.sin(r*1.1+i*1.7)*3.4;s+=B(x+cc*cw+1+o,by+r*rh+2,cw-2,rh-7.4,ind?'#ff9f1c':en?'#ffd60a':'#9dc0ff',2.5);}
  s+=T(cx,wy+36,nm,{s:21,w:600,a:'middle',c:ind?'#ffc36b':'#fff'})+T(cx,by+rows*rh+27,pc,{s:22,w:600,a:'middle',c:ind?'#ffc36b':en?'#ffd60a':'#c9dcff'});
  if(!en){if(web==null)s+=T(cx,wy-38,'under',{s:20,w:600,a:'middle',c:'#ffe6bf'})+T(cx,wy-14,'0.1%',{s:22,w:600,a:'middle',c:'#ffe6bf'});else s+=T(cx,topY-11,web.toFixed(1)+'%',{s:22,w:600,a:'middle',c:ind?'#ffc36b':'#ffeeb8'});}
 });
 const ex=72+6*q+q/2,hx=72+7*q+q/2;s+=T(ex-74,k.top+128,'49.4%',{s:150,f:'serif',a:'end',c:'#ffd60a'})+T(ex-74,k.top+180,'of websites are in English,',{s:29,w:500,a:'end',c:'#fff'})+T(ex-74,k.top+219,'a language 18.3% of people speak',{s:29,a:'end',c:k.soft});
 s+=T(ex+78,k.top+476,'Under 0.1%',{s:104,f:'serif',c:'#ffab2e'})+T(ex+80,k.top+526,'of websites are in Hindi,',{s:29,w:500,c:'#fff'})+T(ex+80,k.top+565,'a language 7.5% of people speak',{s:29,c:k.soft});
 s+=P(`M${hx} ${k.top+588}V${wy-72}`,'none','stroke="#ffab2e" stroke-width="2.5" stroke-dasharray="2 9" stroke-linecap="round"')+P(`M${hx-8} ${wy-78}l8 12l8 -12`,'none','stroke="#ffab2e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"');
 return s;}});

// ---------- 4 the phone that fills up with data
K.poster({slug:'data-per-indian',section:S,theme:'sky',title:'The average Indian on mobile data uses\n29 GB a month. In 2014 it was 0.27 GB',deck:'Mobile data used by one data subscriber in a month. The water in the phone rises to scale. Calendar years to 2020, then years from April to March.',source:'TRAI yearly and quarterly performance indicator reports. Telecom at a Glance, Department of Telecommunications (2021-22 to 2023-24).',
links:['https://www.trai.gov.in/sites/default/files/2026-12/PR_No168of2026_Hindi.pdf','https://trai.gov.in/sites/default/files/2026-10/PR_No127of2026.pdf','https://www.dot.gov.in/static/uploads/2026/02/78586fc2712d7d231370ddb7d133b3ce.pdf','https://www.trai.gov.in/sites/default/files/2024-09/YIR_15092021_0.pdf'],draw:k=>{
 const d=[['2014',.27],['2015',.41],['2016',1.14],['2017',4.11],['2018',7.60],['2019',9.85],['2020',11.76],['2021-22',14.89],['2022-23',17.02],['2023-24',19.30],['2024-25',21.53],['2025-26',25.51],['Jul to Sep 2026',29.38]];
 const w=610,x0=720-w/2,x1=x0+w,y1=k.bottom-2,y0=k.top+8,bz=20,base=y1-bz-2,sc=(base-(y0+bz+82))/29.38,Y=v=>base-v*sc;const ramp=d3.interpolateRgbBasis(['#06224f','#0b4aa8','#1f7ae0','#38a9f0','#7fd4fb','#b9ebff']);let s=`<defs>${hold('scr4',B(x0+bz,y0+bz,w-bz*2,y1-y0-bz*2,'#000',50))}${lin('body4',[[0,'#33475f'],[.12,'#0c1a2c'],[.88,'#0c1a2c'],[1,'#33475f']],0)}</defs>`;
 s+=B(x0-6,y0+190,8,84,'#0c1a2c',3)+B(x0-6,y0+290,8,84,'#0c1a2c',3)+B(x1-2,y0+236,8,140,'#0c1a2c',3)+B(x0,y0,w,y1-y0,'url(#body4)',70)+B(x0+bz,y0+bz,w-bz*2,y1-y0-bz*2,'#fbfeff',50);
 const wave=(y,a,ph)=>{let p=`M${x0} ${y1+4}V${y}`;for(let x=x0;x<=x1;x+=8)p+=`L${x} ${(y+Math.sin((x-x0)/w*Math.PI*4+ph)*a).toFixed(1)}`;return p+`V${y1+4}Z`;},R=rnd(5);
 let g='';[...d].reverse().forEach(([,v],r)=>{const i=d.length-1-r,a=Math.min(5,v*sc*.12);g+=P(wave(Y(v),a,i*1.3),ramp(i/(d.length-1)));if(i>2)g+=`<path d="${wave(Y(v),a,i*1.3).replace(/^M\S+ \S+V\S+?L/,'M').replace(/V[^V]*$/,'')}" fill="none" stroke="#fff" stroke-width="2.5" opacity=".55"/>`;});
 for(let i=0;i<46;i++){const x=x0+50+R()*(w-100),y=Y(1+R()*25.5),r=2+R()*7;g+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fff" fill-opacity=".10" stroke="#fff" stroke-width="1.6" stroke-opacity=".45"/>`;}
 s+=`<g clip-path="url(#scr4)">${g}</g>`+B(720-60,y0+32,120,28,'#0c1a2c',14);
 // a paper boat rides on the latest level
 const by=Y(29.38)+5;s+=G(`translate(${x0+w*.76} ${by}) rotate(-4) scale(.8)`,P('M-58 -30L0 -58L58 -30L34 4H-34Z','#ef476f')+P('M-58 -30L0 -58L0 -30Z','#ff7d9c')+P('M0 -58L58 -30L0 -30Z','#d92f58')+P('M-26 -30L0 -88L26 -30Z','#ffb3c5')+P('M0 -88L26 -30H0Z','#f98ba6')+P('M-58 -30L-8 -30L-34 4Z','#ff7d9c'));
 // labels: years on the left, GB on the right. The first three are spread so that they can be read
 const ly=d.map(([,v])=>Y(v));ly[0]=y1-12;ly[1]=ly[0]-44;ly[2]=ly[1]-44;
 d.forEach(([yr,v],i)=>{const y=Y(v),t=ly[i],last=i===d.length-1,c=last?'#c41f48':k.ink,tick=(xa,xb)=>P(`M${xa} ${y.toFixed(1)}L${xa+(xb>xa?14:-14)} ${t.toFixed(1)}H${xb}`,'none',`stroke="${last?'#ef476f':'#5f7d9b'}" stroke-width="${last?3.5:2}"`);
  s+=tick(x0-10,x0-34)+tick(x1+10,x1+34);
  s+=T(x0-46,t+9,yr,{s:last?30:27,w:last?700:500,a:'end',c:last?c:k.ink})+T(x1+46,t+(last?20:12),v.toFixed(2),{s:last?84:42,f:'serif',c});const nw=width(v.toFixed(2),last?84:42,'serif');s+=T(x1+46+nw+9,t+(last?20:12),'GB',{s:last?30:22,w:last?600:400,c:last?c:k.soft});});
 return s;}});

// ---------- 5 console towers of isometric blocks
K.poster({slug:'console-towers',section:S,theme:'plum',title:'PlayStation 2 still leads with 160 million\nconsoles sold. Switch is 3.4 million behind',deck:'The ten best selling video game consoles, in the order they came out. One block is 1 million sold. Game Boy includes Game Boy Color.',source:'Wikipedia list of best selling game consoles, read on 30 November 2026, from company reports.',
links:['https://en.wikipedia.org/wiki/List_of_best-selling_game_consoles'],draw:k=>{
 const d=[['Game Boy','',118.69,1989,'N'],['PlayStation','',102.49,1994,'S'],['PlayStation','2',160,2000,'S'],['Nintendo','DS',154.02,2004,'N'],['Xbox','360',84,2005,'M'],['Wii','',101.63,2006,'N'],['PlayStation','3',87.4,2006,'S'],['PlayStation','4',117.2,2013,'S'],['Switch','',156.59,2017,'N'],['PlayStation','5',95.3,2020,'S']];
 const col={N:['#ffb0cd','#ff5c9a','#c22a6b'],S:['#c4f0ff','#4cc3f5','#1879ad'],M:['#f6ffb8','#d7f04a','#93a818']},q=1296/d.length,w=27,h=w/2,H=23.4,base=k.bottom-164,R=rnd(3);let s='';
 for(let i=0;i<100;i++){const z=R()<.8?4:7,x=50+R()*1340,y=k.top-6+R()*760,o=.12+R()*.4;if(x>625&&x<1010&&y<k.top+280||x>340&&x<450&&y<k.top+110)continue;s+=B(x,y,z,z,'#dfbaef',0,`opacity="${o.toFixed(2)}"`);}
 const pg=(pts,f)=>`<path d="M${pts.map(p=>p.map(v=>+v.toFixed(1)).join(' ')).join('L')}Z" fill="${f}" stroke="#2b0a3e" stroke-width="1.6" stroke-linejoin="round"/>`;
 d.forEach(([n1,n2,v,yr,m],t)=>{const cx=72+q*t+q/2,N=Math.round(v),L=Math.ceil(N/4),c=col[m];
  // plinth
  const pw=w*2+7,ph=pw/2,py=base+h*0;s+=pg([[cx,py-ph+h*2+3],[cx+pw,py+h*2+3],[cx,py+ph+h*2+3],[cx-pw,py+h*2+3]],'#6a2a80')+pg([[cx-pw,py+h*2+3],[cx,py+ph+h*2+3],[cx,py+ph+h*2+17],[cx-pw,py+h*2+17]],'#4a1660')+pg([[cx+pw,py+h*2+3],[cx,py+ph+h*2+3],[cx,py+ph+h*2+17],[cx+pw,py+h*2+17]],'#380d4b');
  const O=[[0,0],[1,0],[0,1],[1,1]],has=(i,j,z)=>z*4+O.findIndex(o=>o[0]===i&&o[1]===j)<N;
  for(let z=0;z<L;z++)for(const[i,j]of O){if(!has(i,j,z))continue;const X=cx+(i-j)*w,Y=base+(i+j)*h-z*H;// top corner of the cube's lower face is at Y
   const T0=[X,Y-H],R0=[X+w,Y+h-H],B0=[X,Y+w-H],L0=[X-w,Y+h-H],dn=p=>[p[0],p[1]+H];
   if(j===1||!has(i,1,z))s+=pg([L0,B0,dn(B0),dn(L0)],c[1]);if(i===1||!has(1,j,z))s+=pg([B0,R0,dn(R0),dn(B0)],c[2]);if(!has(i,j,z+1))s+=pg([T0,R0,B0,L0],c[0]);}
  const top=base-L*H;const lead=t===2;s+=T(cx,top-14,String(+v.toFixed(1)),{s:lead?64:44,f:'serif',a:'middle',c:lead?'#ffd670':'#fff8ff'});
  const ly=base+h*2+ph+48;s+=T(cx,ly,n1,{s:21,w:600,a:'middle'})+(n2?T(cx,ly+26,n2,{s:21,w:600,a:'middle'}):'')+T(cx,ly+(n2?54:28),yr,{s:21,a:'middle',c:k.soft});});
 // makers, in the open sky between the two tall pairs
 const cube=(x,y,c)=>{const u=17,v=u/2,z=20;return pg([[x,y-v],[x+u,y],[x,y+v],[x-u,y]],c[0])+pg([[x-u,y],[x,y+v],[x,y+v+z],[x-u,y+z]],c[1])+pg([[x+u,y],[x,y+v],[x,y+v+z],[x+u,y+z]],c[2]);};
 [['S','Sony','562 million from five consoles'],['N','Nintendo','531 million from four'],['M','Microsoft','84 million from one']].forEach(([m,n,t],i)=>{const x=652,y=k.top+64+i*84;s+=cube(x,y-8,col[m])+T(x+36,y,n,{s:29,w:600})+T(x+36,y+30,t,{s:22,c:k.soft});});
 // a pixel crown for the leader
 const crown=['100010001','110111011','111111111','111111111','111111111'],u=5.6,cx0=72+q*2.5-u*4.5,cy0=base-40*H-106;crown.forEach((r,j)=>[...r].forEach((b,i)=>{if(+b)s+=B(cx0+i*u,cy0+j*u,u+.4,u+.4,j===4?'#e0a92e':'#ffd670');}));
 return s;}});

// ---------- 6 one giant robot made of 603 small ones
K.poster({slug:'robot-army',section:S,theme:'forest',title:'China took 59 of every 100 new robots\nin 2025. India came sixth with 10,500',deck:'New industrial robots installed in 2025, 603,000 in all. One small robot stands for 1,000 of them. Figures are rounded.',source:'International Federation of Robotics, World Robotics 2026, September 2026.',
links:['https://ifr.org/ifr-press-releases/news/five-million-robots-now-operate-in-factories-globally','https://ifr.org/img/worldrobotics/Executive_Summary_WR_2026_-_Industrial_Robots.pdf'],draw:k=>{
 const u=31.5,x0=720-15.5*u,y0=k.top+1,dk='#0b2f20',c={cn:'#4fd6ad',us:'#8ecae6',jp:'#f9a8d4',kr:'#c9f04a',de:'#ff8a66',ow:'#e3f3ea',in:'#ffb703'};
 let s=`<defs><symbol id="bot" viewBox="0 0 32 32"><path d="M15.2 2.5h1.6v4h-1.6z"/><circle cx="16" cy="2.4" r="2"/><rect x="7.6" y="5.4" width="16.8" height="10.2" rx="3.2"/><rect x="6.4" y="16.8" width="19.2" height="10" rx="2.6"/><rect x="2.3" y="17" width="3" height="8.4" rx="1.5"/><rect x="26.7" y="17" width="3" height="8.4" rx="1.5"/><rect x="9.2" y="27.4" width="5" height="3.8" rx="1.1"/><rect x="17.8" y="27.4" width="5" height="3.8" rx="1.1"/><g fill="${dk}"><circle cx="12.4" cy="10.4" r="1.9"/><circle cx="19.6" cy="10.4" r="1.9"/><rect x="11.6" y="19.4" width="8.8" height="4.4" rx="1.1" opacity=".55"/></g></symbol></defs>`;
 const X=c0=>x0+c0*u,Y=r=>y0+r*u,cnt={},bot=(c0,r,w,h=u,x='')=>{cnt[w]=(cnt[w]||0)+1;return `<use href="#bot" x="${X(c0).toFixed(1)}" y="${Y(r).toFixed(1)}" width="${u}" height="${u}" fill="${c[w]}" ${x}/>`;},plate=(col,list,m=6)=>`<g opacity=".2">${list.map(([c0,r,w,h,rx=13])=>B(X(c0)-m,Y(r)-m,w*u+2*m,h*u+2*m,col,rx)).join('')}</g>`;
 // rows: antenna 0 to 2.5, head from 2.5, body from 12.1, legs from 30.5
 const hd=2.62,bd=12.3,lg=30.72,hx=9;
 s+=B(X(13.2),Y(hd+9)+4,u*4.6,Y(bd)-Y(hd+9)-8,'#2f6b4e')+B(X(3)+6,Y(bd+2),u-12,u*2.2,'#2f6b4e')+B(X(27)+6,Y(bd+2),u-12,u*2.2,'#2f6b4e');
 s+=plate(c.ow,[[hx,hd,13,9,34]])+plate(c.cn,[[4,bd,23,18,28]]);
 // head: 117 places, 8 of them are the eyes
 for(let r=0;r<9;r++)for(let q=0;q<13;q++){const eye=(r===3||r===4)&&(q===3||q===4||q===8||q===9);if(eye)continue;s+=bot(hx+q,hd+r,'ow');}
 for(const q of[3,8]){s+=B(X(hx+q)-5,Y(hd+3)-5,2*u+10,2*u+10,'#0b2f20',14)+`<rect x="${X(hx+q)-5}" y="${Y(hd+3)-5}" width="${2*u+10}" height="${2*u+10}" rx="14" fill="none" stroke="${c.in}" stroke-width="3"/>`;for(const r of[3,4])for(const z of[0,1])s+=bot(hx+q+z,hd+r,'in');}
 // antenna: two and a half robots, the half one looks out of the head
 s+=bot(15,0-.02,'in')+bot(15,1-.02,'in')+`<defs>${hold('half6',B(X(15)-2,Y(2)-3,u+4,u*.5+2,'#000'))}</defs><g clip-path="url(#half6)">${bot(15,2-.02,'in')}</g>`;
 // body: 414 places less a screen of 15 by 4
 for(let r=0;r<18;r++)for(let q=0;q<23;q++){if(r>=5&&r<9&&q>=4&&q<19)continue;s+=bot(4+q,bd+r,'cn');}
 s+=B(X(8)-1,Y(bd+5)-1,15*u+2,4*u+2,'#07251a',14)+T(720,Y(bd+5)+76,'China 354,000',{s:80,f:'serif',a:'middle',c:c.cn})+T(720,Y(bd+5)+112,'59% of the world total',{s:26,w:500,a:'middle',c:'#dff5ea'});
 // arms with claws, legs with feet
 const arm=(c0,w,n)=>{let g=plate(c[w],[[c0,bd+1,3,10,22],[c0,bd+10,1,n+1],[c0+2,bd+10,1,n+1]]);for(let r=0;r<10;r++)for(let q=0;q<3;q++)g+=bot(c0+q,bd+1+r,w);for(let r=0;r<n;r++)g+=bot(c0,bd+11+r,w)+bot(c0+2,bd+11+r,w);return g;};
 s+=arm(0,'us',4)+arm(28,'jp',3);
 const leg=(cs,cf,w,n)=>{let g=plate(c[w],[[cs,lg+.35,4,4.65+n],[cf,lg+5,5,n]],5);for(let r=0;r<5;r++)for(let q=0;q<4;q++)g+=bot(cs+q,lg+r,w);for(let r=0;r<n;r++)for(let q=0;q<5;q++)g+=bot(cf+q,lg+5+r,w);return g;};
 s+=leg(8,7,'kr',2)+leg(19,19,'de',1);
 const lab=(x,y,n,v,sub,a,col,z=50)=>T(x,y,n,{s:27,w:600,a,c:k.ink})+T(x,y+z*.95,v,{s:z,f:'serif',a,c:col})+(sub?T(x,y+z*.95+38,sub,{s:22,a,c:k.soft}):'');
 s+=lab(72,Y(hd)+88,'All other countries','109,000','',undefined,c.ow,58)+Ln(330,Y(hd)+78,X(hx)-16,Y(hd)+78,c.ow,2,'opacity=".6"');
 s+=lab(1368,y0+22,'India','10,500','up 15% in a year','end',c.in,96)+P(`M${X(16)+10} ${Y(1)}H1146`,'none',`stroke="${c.in}" stroke-width="3"`)+C(X(16)+10,Y(1),5,c.in);
 s+=lab(X(1.5)-12,Y(bd+15)+44,'United States','38,400','','middle',c.us)+lab(X(29.5)+12,Y(bd+14)+44,'Japan','36,200','','middle',c.jp);
 s+=lab(X(7)-26,Y(lg+5)-2,'South Korea','30,000','','end',c.kr)+lab(X(24)+26,Y(lg+5)-2,'Germany','under 25,000','','start',c.de);
 console.log('robots drawn',cnt);return s;}});

// ---------- 7 robots on a mountain, the snow line is the human score
K.poster({slug:'ai-exams',section:S,theme:'lilac',title:'AI now beats experts on science questions.\nIt still misreads half of all clock faces',deck:'Best AI score on eight tests, as a share of the human score on the same test. The snow begins at the human score. Results up to March 2026.',source:'Stanford University, AI Index Report 2026, chapter 2. Tests from left: ClockBench, GAIA, Video-MMMU, OSWorld, WebArena, MMMU, LongBench v2, GPQA.',
links:['https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_2_technical.pdf'],draw:k=>{
 const d=[['Reading a','clock face',50.6,90.1],['Multi-step','questions',74.5,92],['Learning from','video lessons',66,74.4],['Working on','a computer',66.3,72.35],['Tasks on','websites',74.3,78.2],['College tests','with pictures',88.2,88.6],['Very long','documents',57.7,53.7],['Expert level','science',93,81.2]];
 const y0=k.bottom+8,y100=808,px=(y0-y100)/100,Y=v=>y0-v*px,q=162,X=i=>72+q*(i+.5),R=rnd(21);const pt=d.map(([,,a,h],i)=>[X(i),Y(a/h*100)]);
 // the ridge passes through every climber's feet
 const rg=[[0,1520],[22,1440],[44,1290],[66,1230]];pt.forEach(([x,y],i)=>{rg.push([x-(i<2?62:34),y],[x+34,y]);const n=pt[i+1];if(n){const dx=n[0]-x-(i===0?96:68),dy=n[1]-y;rg.push([x+34+dx*.38,y+dy*.42+6],[x+34+dx*.6,y+dy*.5+(i===0?0:9)]);}});rg.push([1330,640],[1366,606],[1396,634],[1440,690]);
 const ridge=x=>{for(let i=1;i<rg.length;i++)if(x<=rg[i][0]){const[a,b]=[rg[i-1],rg[i]];return a[1]+(b[1]-a[1])*(x-a[0])/((b[0]-a[0])||1);}return rg.at(-1)[1];};
 const shape=`M0 1652V${rg[0][1]}`+rg.map(p=>`L${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('')+'V1652Z';
 let s=`<defs>${lin('sky7',[[0,'#f4efff',0],[.35,'#ffe3ee',.9],[1,'#ffc9a8',1]])}${hold('mt7',`<path d="${shape}"/>`)}${hold('up7',`<rect x="0" y="0" width="1440" height="${y100}"/>`)}${hold('dn7',`<rect x="0" y="${y100}" width="1440" height="1000"/>`)}${lin('foot7',[[0,'#e3dcfe',0],[1,'#e3dcfe',1]])}</defs>`;
 s+=B(0,430,1440,1222,'url(#sky7)')+C(560,634,146,'#ff9e7a','opacity=".28"')+C(560,634,108,'#ff7f6b');
 const cloud=(x,y,z)=>G(`translate(${x} ${y}) scale(${z})`,`<g fill="#fff" opacity=".85"><rect x="-90" y="-14" width="180" height="34" rx="17"/><circle cx="-26" cy="-20" r="32"/><circle cx="22" cy="-12" r="24"/></g>`);s+=cloud(196,560,1)+cloud(690,690,.72)+cloud(960,530,.8);
 // far hills
 const hill=(b,a,c,sd)=>{const r=rnd(sd);let p='M0 1652';for(let x=0;x<=1440;x+=60)p+=`L${x} ${(b-Math.abs(Math.sin(x/170+sd))*a-r()*a*.35).toFixed(0)}`;return P(p+'L1440 1652Z',c);};s+=hill(1130,190,'#d9b8e8',3)+hill(1250,170,'#b697dd',8);
 // low poly rock
 const pts=[];for(let y=560;y<=1720;y+=58)for(let x=-40;x<=1480;x+=62)pts.push([x+(R()-.5)*50+(Math.round(y/58)%2)*31,y+(R()-.5)*44]);const dl=d3.Delaunay.from(pts),z=pts.map(()=>R()),tr=dl.triangles;const low=d3.interpolateRgbBasis(['#7550d8','#5a33bd','#43219a','#2c1273']),snow=d3.interpolateRgb('#cfc3fa','#ffffff');let a='',b='';
 for(let i=0;i<tr.length;i+=3){const[p,g,h]=[tr[i],tr[i+1],tr[i+2]],P0=pts[p],P1=pts[g],P2=pts[h],my=(P0[1]+P1[1]+P2[1])/3,mx=(P0[0]+P1[0]+P2[0])/3;if(Math.max(P0[1],P1[1],P2[1])<ridge(mx)-90)continue;const u=[P1[0]-P0[0],P1[1]-P0[1],(z[g]-z[p])*60],v=[P2[0]-P0[0],P2[1]-P0[1],(z[h]-z[p])*60];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)*(n[2]<0?-1:1);n=n.map(c=>c/l);const li=Math.max(0,Math.min(1,.5+n[0]*-.55+n[1]*-.55));const path=`M${P0.map(c=>c.toFixed(1)).join(' ')}L${P1.map(c=>c.toFixed(1)).join(' ')}L${P2.map(c=>c.toFixed(1)).join(' ')}Z`;
  const base=low(Math.max(0,Math.min(1,(my-800)/820))),c=d3.interpolateRgb(d3.interpolateRgb(base,'#1f0a5c')(.38),d3.interpolateRgb(base,'#b79cff')(.24))(li);b+=`<path d="${path}" fill="${c}" stroke="${c}" stroke-width=".8"/>`;if(my<y100+70){const e=snow(Math.min(1,li*1.25));a+=`<path d="${path}" fill="${e}" stroke="${e}" stroke-width=".8"/>`;}}
 s+=`<g clip-path="url(#mt7)"><g clip-path="url(#dn7)">${b}</g><g clip-path="url(#up7)">${a}</g></g>`;
 // the human line
 s+=Ln(0,y100,1440,y100,'#f72585',4)+B(72,y100-25,322,50,'#f72585',25)+T(233,y100+10,'Human score = 100',{s:28,w:700,a:'middle',c:'#fff'});
 // climbers
 const bot=(x,y,c,win)=>G(`translate(${x} ${y})`,`${Ln(26,-66,26,2,'#180d3c',4,'stroke-linecap="round"')}${win?P('M26 -92L62 -80L26 -66Z','#f72585')+Ln(26,-94,26,-60,'#180d3c',4,'stroke-linecap="round"'):''}<g stroke="#180d3c" stroke-width="3" stroke-linejoin="round">${B(-14,-14,10,14,c,3)}${B(4,-14,10,14,c,3)}${B(-20,-46,40,34,c,8)}${P('M20 -38q9 2 8 -10','none','stroke-linecap="round" stroke-width="6"')}${B(-30,-42,9,24,c,4.5)}${B(-17,-76,34,27,c,9)}${P('M-20 -70a20 15 0 0 1 40 0z',win?'#f72585':'#ff8600')}</g>${C(-7,-61,3.6,'#180d3c')}${C(7,-61,3.6,'#180d3c')}${B(-10,-37,20,10,'#180d3c',3)}`);
 // mist at the foot, then the count of tests in the rock
 s+=B(0,1500,1440,152,'url(#foot7)');
 s+=T(980,1330,'2 of 8',{s:170,f:'serif',a:'middle',c:'#fff'})+T(980,1384,'tests now have a best AI score',{s:29,a:'middle',c:'#e4d9ff'})+T(980,1422,'above the human score',{s:29,a:'middle',c:'#e4d9ff'});
 pt.forEach(([x,y],i)=>{const[n1,n2,ai,h]=d[i],win=ai>h,ly=Math.max(y+52,y100+58);s+=bot(x,y,win?'#ffe45e':'#ffffff',win);
  s+=T(x,ly,n1,{s:23,w:600,a:'middle',c:'#fff'})+T(x,ly+28,n2,{s:23,w:600,a:'middle',c:'#fff'})+T(x,ly+84,ai+'%',{s:52,f:'serif',a:'middle',c:'#ffe45e'})+T(x,ly+118,`People ${h}%`,{s:21,w:500,a:'middle',c:'#efe8ff'});});
 return s;}});

// ---------- 8 a strand of DNA falling down a cliff of prices
K.poster({slug:'genome-cliff',section:S,theme:'teal',title:'A human genome cost $95 million to read\nin 2001. By 2022 it cost $525',deck:'Cost to read the DNA of one person, in US dollars of the day. Each line down is ten times cheaper. The official series ends in 2022.',source:'US National Human Genome Research Institute, via Our World in Data. Not adjusted for inflation.',
links:['https://ourworldindata.org/grapher/cost-of-sequencing-a-full-human-genome'],draw:k=>{
 const v=[95263070,61448420,40157556,18519312,13801124,10474556,7147571.5,342502.06,70333.33,29091.73,7743.44,5901.29,5096.08,4008.11,1245.31,1175.74,1015.38,1232.28,606.32,511.97,454.05,524.62];
 const X=i=>300+i*(1290-300)/21,yT=k.top+46,dec=182,Y=c=>yT+(8-Math.log10(c))*dec,pts=v.map((c,i)=>[X(i),Y(c)]),bot=1652;
 const line=d3.line().curve(d3.curveMonotoneX),dn=line([[X(0)-46,pts[0][1]-6],...pts,[1350,pts[21][1]+4]]);
 let s=`<defs>${lin('rk8',[[0,'#0f6b80',1],[.6,'#0a4a5e',.9],[1,'#073b4c',0]])}</defs>`;
 // the cliff in four layers under the strand
 const edge=o=>line([[-20,pts[0][1]+o*.9+34],[X(0)-60,pts[0][1]+o+34],...pts.map(([x,y])=>[x-o*.55,y+o*.62+40]),[1460,pts[21][1]+o*.62+44]])+`L1460 ${bot}L-20 ${bot}Z`;
 s+=`<defs>${hold('cl8',B(0,k.top-20,1440,bot-k.top+20,'#000'))}</defs><g clip-path="url(#cl8)">${[[26,.55],[92,.5],[170,.5],[262,.55]].map(([o,op])=>P(edge(o),'url(#rk8)',`opacity="${op}"`)).join('')}</g>`;
 for(let e=8;e>=3;e--){const y=yT+(8-e)*dec,n=['$1,000','$10,000','$100,000','$1 million','$10 million','$100 million'][e-3];s+=Ln(72,y,1368,y,'#ffffff',1.6,'stroke-dasharray="2 9" stroke-linecap="round" opacity=".4"')+T(72,y-12,n,{s:24,w:500,c:'#d5ecf2'});}
 // the double helix follows the prices
 const N=[],path=(()=>{const f=[];const g=d3.scaleLinear();const xs=[X(0)-70,...pts.map(p=>p[0]),1350];const seg=dn.match(/[-\d.]+/g).map(Number);let c=[seg[0],seg[1]];for(let i=2;i<seg.length;i+=6){const[a,b,d1,e1,g1,h1]=seg.slice(i,i+6);for(let t=0;t<1;t+=.02){const m=1-t;f.push([m*m*m*c[0]+3*m*m*t*a+3*m*t*t*d1+t*t*t*g1,m*m*m*c[1]+3*m*m*t*b+3*m*t*t*e1+t*t*t*h1]);}c=[g1,h1];}f.push(c);return f;})();
 let L=0;path.forEach((p,i)=>{if(i)L+=Math.hypot(p[0]-path[i-1][0],p[1]-path[i-1][1]);const a=path[Math.max(0,i-3)],b=path[Math.min(path.length-1,i+3)],q=Math.hypot(b[0]-a[0],b[1]-a[1])||1;N.push({x:p[0],y:p[1],l:L,nx:-(b[1]-a[1])/q,ny:(b[0]-a[0])/q});});
 const at=l=>{let i=N.findIndex(n=>n.l>=l);if(i<1)i=1;const a=N[i-1],b=N[i],t=(l-a.l)/((b.l-a.l)||1);return{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,nx:a.nx+(b.nx-a.nx)*t,ny:a.ny+(b.ny-a.ny)*t};},turns=9.5,AM=43,ph=l=>l/L*turns*2*Math.PI+.6,st=(l,m)=>{const p=at(l),o=Math.sin(ph(l))*AM*m;return[p.x+p.nx*o,p.y+p.ny*o];};
 const base=[['#06d6a0','#ffd166'],['#ef476f','#4cc9f0'],['#ffd166','#06d6a0'],['#4cc9f0','#ef476f']],R=rnd(9);let back='',front='',rung='';
 for(let l=8;l<L-4;l+=16.5){const a=st(l,1),b=st(l,-1),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],c=base[Math.floor(R()*4)];rung+=Ln(a[0],a[1],m[0],m[1],c[0],7)+Ln(m[0],m[1],b[0],b[1],c[1],7);}
 for(const m of[1,-1]){let cur=null,z0=null;const put=()=>{if(cur&&cur.length>1){const d='M'+cur.map(p=>p.map(c=>c.toFixed(1)).join(' ')).join('L'),f=z0>0;const g=P(d,'none',`stroke="#05222d" stroke-width="19" stroke-linecap="round"`)+P(d,'none',`stroke="${f?'#f7ffff':'#7fb4c4'}" stroke-width="12" stroke-linecap="round"`);f?front+=g:back+=g;}};for(let l=0;l<=L;l+=4){const z=Math.cos(ph(l))*m>=0?1:-1;if(z!==z0){const last=cur&&cur.at(-1);put();cur=last?[last]:[];z0=z;}cur.push(st(l,m));}put();}
 s+=back+rung+front;
 // prices beside the strand
 const lab=(i,t,dx,dy,a='start',z=44,c='#ffd166')=>T(pts[i][0]+dx,pts[i][1]+dy,t,{s:z,f:'serif',a,c})+T(pts[i][0]+dx,pts[i][1]+dy+29,2001+i,{s:23,w:500,a,c:'#d5ecf2'}),dot=i=>C(pts[i][0],pts[i][1],8.5,'#05222d','stroke="#ffd166" stroke-width="5"');
 for(const i of[0,3,6,7,8,10,14,21])s+=dot(i);
 s+=T(X(0)+66,k.top+22,'$95.3 million',{s:44,f:'serif',c:'#ffd166'})+T(X(0)+66+width('$95.3 million',44,'serif')+12,k.top+22,2001,{s:23,w:500,c:'#d5ecf2'})+lab(3,'$18.5 million',44,-66)+lab(6,'$7.1 million',72,-26)+lab(7,'$343,000',76,-2)+lab(8,'$70,300',80,4)+lab(10,'$7,743',62,-52)+lab(14,'$1,245',22,-92);
 s+=T(1368,pts[21][1]-116,'$525',{s:110,f:'serif',a:'end',c:'#ffd166'})+T(1368,pts[21][1]-80,2022,{s:26,w:600,a:'end',c:'#f7ffff'});
 s+=T(1368,yT+118,'180,000 times',{s:108,f:'serif',a:'end',c:'#f7ffff'})+T(1368,yT+160,'cheaper in 21 years',{s:30,a:'end',c:k.soft})+T(1368,yT+dec+100,'95% cheaper',{s:80,f:'serif',a:'end',c:'#ff8fa8'})+T(1368,yT+dec+144,'between 2007 and 2008 alone',{s:28,a:'end',c:k.soft});
 return s;}});

// ---------- 9 a bookcase of Wikipedias
K.poster({slug:'wikipedia-shelves',section:S,theme:'tan',title:'Urdu leads India’s languages on Wikipedia\nwith 7.5 lakh articles. Hindi has 1.7 lakh',deck:'Articles in 20 scheduled languages of India, December 2026. One book stands for 2,000 articles. English, with 72.8 lakh, would fill 37 such shelves.',source:'Wikipedia, List of Wikipedias, December 2026. Urdu also checked on the page about the Urdu Wikipedia.',
links:['https://en.wikipedia.org/wiki/List_of_Wikipedias','https://en.wikipedia.org/wiki/Urdu_Wikipedia'],draw:k=>{
 const n={Urdu:747514,Bengali:196626,Tamil:193284,Hindi:172718,Telugu:132687,Marathi:104931,Malayalam:89680,Punjabi:59853,Kannada:36538,Gujarati:30987,Nepali:30211,Assamese:28148,Sindhi:24212,Odia:21446,Santali:16800,Maithili:14408,Sanskrit:12603,Kashmiri:12074,Meitei:10534,Konkani:3648};
 const col={Urdu:'#1b6b74',Bengali:'#b5382a',Tamil:'#d98e04',Hindi:'#e2571b',Telugu:'#5b3a8e',Marathi:'#2f7d4f',Malayalam:'#c23b6b',Punjabi:'#2b61a8',Kannada:'#a3541f',Gujarati:'#3f8f8a',Nepali:'#8b2e4f',Assamese:'#6b8e23',Sindhi:'#c98a1b',Odia:'#3b5ba5',Santali:'#b0483a',Maithili:'#2e8a6a',Sanskrit:'#7a4fa3',Kashmiri:'#d0702a',Meitei:'#3a7ca5',Konkani:'#a8324a'};
 const bk=l=>Math.round(n[l]/2000),rows=[[['Urdu',94]],[['Urdu',94]],[['Urdu',93]],[['Urdu',93]],[['Bengali']],[['Tamil']],[['Hindi']],[['Telugu'],['Punjabi']],[['Marathi'],['Malayalam']],[['Kannada'],['Gujarati'],['Nepali'],['Assamese'],['Sindhi']],[['Odia'],['Santali'],['Maithili'],['Sanskrit'],['Kashmiri'],['Meitei'],['Konkani']]];
 const x0=72,x1=1368,y0=k.top+2,y1=1652,side=18,xi=x0+side+8,wi=x1-x0-2*side-16,rh=(y1-y0-14)/11,bd=31,pit=wi/98,R=rnd(17);let s=`<defs>${lin('wd9',[[0,'#b57a42'],[1,'#8f5a2b']])}${lin('bk9',[[0,'#3a2110'],[1,'#54331a']])}${lin('sp9',[[0,'#fff',.0],[.25,'#fff',.26],[.55,'#fff',0],[1,'#000',.28]],0)}</defs>`;let total=0;
 s+=B(x0,y0,x1-x0,y1-y0,'#7a4a22',10)+B(x0+side,y0+14,x1-x0-2*side,y1-y0-14,'url(#bk9)');
 const book=(x,yb,l,j)=>{const h=rh-bd-9-R()*15,w=pit-1.1,c0=d3.hsl(col[l]);c0.l=Math.max(.22,Math.min(.66,c0.l+(R()-.5)*.17));c0.h+=(R()-.5)*14;const c=c0.formatHex(),y=yb-h,t=R();let g=B(x,y,w,h,c,1.6);if(t<.4)g+=B(x,y+7,w,2.6,'#f6e2b3')+B(x,y+h-12,w,2.6,'#f6e2b3');else if(t<.68)g+=B(x+2,y+h*.24,w-4,h*.34,'#f6e2b3',1);else if(t<.84)g+=B(x,y+h*.62,w,5,'#2b1708');return g+B(x,y,w,h,'url(#sp9)',1.6);};
 rows.forEach((r,q)=>{const yb=y0+14+(q+1)*rh-bd,small=q>8,cell=wi/r.length;
  s+=B(x0+side,yb,x1-x0-2*side,bd,'url(#wd9)')+B(x0+side,yb,x1-x0-2*side,2.5,'#d9a066')+(q<10?B(x0+side,yb+bd,x1-x0-2*side,7,'#1f0f05',0,'opacity=".45"'):'');let x=xi;
  r.forEach(([l,m],g)=>{const c=m||bk(l);total+=c;const bx=small?xi+cell*g+(cell-c*pit)/2:x;for(let j=0;j<c;j++)s+=book(bx+j*pit,yb,l,j);
   const txt=l==='Urdu'&&q?'Urdu, continued':null,fz=q===10?20.5:22,w1=width(l,fz,'plex',600),num=inr(n[l]);if(txt)s+=T(bx+2,yb+23,txt,{s:21,w:400,c:'#ffe9c9',ok:true});else{const wt=w1+9+width(num,fz,'plex',400),tx=small?bx+c*pit/2-wt/2:bx+2;s+=T(tx,yb+23,l,{s:fz,w:600,c:'#fff8ea',ok:true})+T(tx+w1+9,yb+23,num,{s:fz,c:'#ffe9c9',ok:true});}
   x+=c*pit+(small?0:pit*(98-(bk(r[0][0])+(r[1]?bk(r[1][0]):0)))*(r.length>1?1:0));});
  if(q===6){const px=xi+pit*92,yy=yb;s+=P(`M${px-22} ${yy-30}h44l-6 30h-32z`,'#d98e04')+['-26 -58','-12 -70','6 -72','22 -60','-2 -52'].map(o=>{const[a,b]=o.split(' ').map(Number);return P(`M${px} ${yy-30}Q${px+a*.4} ${yy+b} ${px+a} ${yy+b}Q${px+a*.9} ${yy-38} ${px} ${yy-30}Z`,'#4f8a3c');}).join('');}
 });
 console.log('books',total);return s;}});

// ---------- 10 a silicon wafer shared out
K.poster({slug:'chip-wafer',section:S,theme:'indigo',title:'One Taiwanese company earns 74 of every\n100 dollars spent on contract chips',deck:'Share of revenue among firms that make chips designed by others, July to September 2026. One square on the wafer is 0.1% of the market.',source:'TrendForce, 10 December 2026, with the full table from Evertiq.',
links:['https://www.trendforce.com/presscenter/news/20261210-13349.html','https://evertiq.com/news/2026-12-14-top-ten-foundries-revenue-reaches-record-609-billion'],draw:k=>{
 const Rw=594,cx=720,cy=k.top+Rw+1,Ri=Rw-14;let c=0,cells=[],off=0;
 find:for(let z=33.6;z>31;z-=.01)for(const o of[0,.1,.2,.3,.4,.5]){const a=[];const m=Math.ceil(Ri/z)+1;for(let r=-m;r<m;r++)for(let q=-m;q<m;q++){const x=(q+.5)*z,y=(r+o)*z;if([[x,y],[x+z,y],[x,y+z],[x+z,y+z]].every(([u,v])=>u*u+v*v<=Ri*Ri))a.push([x,y,r,q]);}if(a.length===1000){c=z;cells=a;off=o;break find;}}
 // shares worked out from revenue and rounded to whole squares, 1,000 in all. From the bottom row up
 const g=[['tsmc',740],['Samsung',54,'5.4%','#facc15'],['SMIC',51,'5.1%','#fb7a3c'],['UMC',37,'3.7%','#f472b6'],['GlobalFoundries',30,'3.0%','#4ade80'],['Huahong',23,'2.2%','#ff5d6c'],['four',31,'','#ffe9a8'],['Others',34,'3.4%','#aeb4d6']];
 cells.sort((a,b)=>b[2]-a[2]||a[3]-b[3]);const own=[];g.forEach(([n,m],i)=>{for(let j=0;j<m;j++)own.push(i);});
 const iri=d3.interpolateRgbBasis(['#3b3fd8','#7c4dff','#c04df0','#5f6bff','#22b8ee','#35e0d0','#3f8cff','#3b3fd8']);
 let s=`<defs>${rad('wf10',[[0,'#2b2f7a'],[.93,'#23205f'],[1,'#585fae']])}<symbol id="die" viewBox="0 0 30 30"><g fill="#05082a" opacity=".3"><rect x="4" y="4" width="9" height="12" rx="1"/><rect x="15" y="4" width="11" height="5" rx="1"/><rect x="15" y="11" width="11" height="5" rx="1"/><rect x="4" y="18" width="22" height="2.6" rx="1"/><rect x="4" y="22.6" width="6" height="3.4" rx="1"/><rect x="12" y="22.6" width="14" height="3.4" rx="1"/></g></symbol></defs>`;
 s+=C(cx,cy,Rw,'url(#wf10)')+`<circle cx="${cx}" cy="${cy}" r="${Rw-3}" fill="none" stroke="#a7adf5" stroke-width="3" opacity=".7"/>`+P(`M${cx-15} ${cy+Rw+1}L${cx} ${cy+Rw-17}L${cx+15} ${cy+Rw+1}Z`,'#191150');
 const mid={};cells.forEach(([x,y,r],i)=>{const o=own[i],a=(Math.atan2(y+c/2,x+c/2)/Math.PI/2+1.1)%1,rr=Math.hypot(x,y)/Ri,f=o?g[o][3]:iri(.5+.5*Math.sin(a*2*Math.PI+rr*2.6));(mid[o]??=[]).push([x,y]);s+=B(cx+x+1.1,cy+y+1.1,c-2.2,c-2.2,f,2.6)+`<use href="#die" x="${(cx+x+1.1).toFixed(1)}" y="${(cy+y+1.1).toFixed(1)}" width="${(c-2.2).toFixed(1)}" height="${(c-2.2).toFixed(1)}"/>`;});
 // labels in the four corners
 const ends={};cells.forEach(([x,y])=>{const e=ends[y]??=[x,x];e[0]=Math.min(e[0],x);e[1]=Math.max(e[1],x);});
 const tag=(i,sd,ly,l1,l2,z=46)=>{const q=mid[i],hit=q.filter(p=>p[0]===ends[p[1]][sd<0?0:1]).sort((a,b)=>sd<0?a[1]-b[1]:b[1]-a[1])[0]||q[0],px=cx+hit[0]+(sd<0?-3:c+3),py=cy+hit[1]+c/2,tx=sd<0?72:1368,a=sd<0?'start':'end',w=Math.max(width(l1,26,'plex',600),l2?width(l2,z,'serif'):0),ex=tx+(sd<0?w+12:-w-12);return T(tx,ly,l1,{s:26,w:600,a})+(l2?T(tx,ly+z*.92,l2,{s:z,f:'serif',a,c:g[i][3]}):'')+P(`M${ex} ${ly-8}H${sd<0?Math.max(ex+4,px-34):Math.min(ex-4,px+34)}L${px} ${py}`,'none',`stroke="${g[i][3]}" stroke-width="2.4" stroke-linejoin="round"`)+C(px,py,4.5,g[i][3]);};
 const Yc=v=>cy+v;s+=tag(7,1,k.top+34,'All others','3.4%')+tag(5,1,k.top+124,'Huahong','2.2%')+tag(3,1,k.top+214,'UMC','3.7%')+tag(1,1,k.top+304,'Samsung','5.4%',46);
 s+=T(72,k.top+34,'Tower, Nexchip, VIS',{s:26,w:600})+T(72,k.top+66,'and PSMC, under 1% each',{s:23,c:k.soft})+tag(4,-1,k.top+150,'GlobalFoundries','3.0%')+tag(2,-1,k.top+262,'SMIC','5.1%');
 {const hit=mid[6].filter(p=>p[0]===ends[p[1]][0]).sort((a,b)=>a[1]-b[1])[0],px=cx+hit[0]-3,py=cy+hit[1]+c/2;s+=P(`M${72+width('Tower, Nexchip, VIS',26,'plex',600)+12} ${k.top+26}H${px-30}L${px} ${py}`,'none',`stroke="${g[6][3]}" stroke-width="2.4" stroke-linejoin="round"`)+C(px,py,4.5,g[6][3]);}
 s+=T(72,1522,'TSMC, Taiwan',{s:28,w:600})+T(72,1640,'74%',{s:140,f:'serif',c:'#8fd8ff'})+T(1368,1596,'$60.9 billion',{s:50,f:'serif',a:'end',c:'#fff'})+T(1368,1632,'earned by the top ten',{s:23,a:'end',c:k.soft});
 console.log('square',c.toFixed(2),'px, squares',cells.length,own.length);return s;}});
