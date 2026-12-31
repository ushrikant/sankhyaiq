const K=require('../kit'),fs=require('fs'),{T,C,B,P,Ln,G,arc,polar,d3,geo,rad,lin,fmt}=K;
// ---------- Moon calendar
K.poster({slug:'moon-calendar-2027',section:'science-and-space',theme:'indigo',title:'Every Moon of 2027.\nIt will be full on 12 nights',deck:'The shape of the Moon at 9 pm Indian time on each night of the year. The night closest to each full Moon is in yellow, with the date.',source:'Calculated by SankhyaIQ with the PyEphem astronomy library. Dates and times are for India.',
links:['https://rhodesmill.org/pyephem/'],draw:k=>{const m=JSON.parse(fs.readFileSync(__dirname+'/../data/moon2027.json')),M='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),x0=150,dx=(1368-x0-17)/30,y0=k.top+52,dy=(k.bottom-y0-30)/11.35,r=16.6;let s='';
 const full=m.full.map(f=>{const[d,mo]=f.split(' ');return M.indexOf(mo)*100+ +d;});
 for(let d=1;d<=31;d+=1)if(d%5===0||d===1)s+=T(x0+(d-1)*dx,y0-34,d,{s:23,a:'middle',c:k.soft});
 M.forEach((n,i)=>s+=T(72,y0+i*dy+12,n,{s:34,f:'serif'}));
 for(const[mo,d,f,wax]of m.days){const x=x0+(d-1)*dx,y=y0+(mo-1)*dy,isF=full.includes((mo-1)*100+d);s+=C(x,y,r,'#2a2560');if(isF)s+=C(x,y,r+9,'#facc15','opacity=".22"');
  if(f>.004){const q=Math.abs(1-2*f)*r,side=wax?1:0,sweep=f<.5?(wax?0:1):(wax?1:0);const lit=isF?'#facc15':'#f3f1ff';s+=f>.996?C(x,y,r,lit):P(`M${x} ${y-r}A${r} ${r} 0 0 ${side} ${x} ${y+r}A${q.toFixed(2)} ${r} 0 0 ${sweep} ${x} ${y-r}Z`,lit);}
  if(isF){s+=C(x-5,y-4,3.6,'#d9a90a')+C(x+6,y+3,4.6,'#d9a90a')+C(x-3,y+8,2.6,'#d9a90a')+T(x,y+r+30,`${d} ${M[mo-1]}`,{s:21,w:600,a:'middle',c:'#facc15'});}}
 return s;}});
// ---------- 100 grandmasters
K.poster({slug:'hundred-grandmasters',section:'people-and-society',theme:'forest',title:'India now has 100 chess\ngrandmasters. In 1988 it had one',deck:'Each pawn is one Indian grandmaster, in the order they earned the title. Number 100 came in November 2026.',source:'Wikipedia list of Indian chess players, December 2026. FIDE awards the title.',
links:['https://en.wikipedia.org/wiki/List_of_Indian_chess_players'],draw:k=>{const y=fs.readFileSync(__dirname+'/../data/chess.txt','utf8').trim().split(',').map(Number),n=10,q=114,x0=720-q*5,y0=k.top+6;let s='';
 const era=v=>v<2000?0:v<2010?1:v<2020?2:3,col=['#ff4d4d','#ffb703','#14704a','#1d4ed8'],name=['Before 2000','2000s','2010s','2020s'];
 const pawn=(cx,cy,c,z=1)=>G(`translate(${cx} ${cy}) scale(${z})`,`<g fill="${c}"><circle cy="-22" r="12"/><path d="M-13 -9h26v6h-6c1 12 5 20 12 27h-38c7-7 11-15 12-27h-6z"/><rect x="-22" y="27" width="44" height="8" rx="3"/></g>`);
 const crown=(cx,cy,c)=>G(`translate(${cx} ${cy})`,`<g fill="${c}"><path d="M-22 24l-6-38 14 13 14-25 14 25 14-13-6 38z"/><rect x="-24" y="27" width="48" height="8" rx="3"/><circle cx="-28" cy="-17" r="4"/><circle cy="-30" r="4.5"/><circle cx="28" cy="-17" r="4"/></g>`);
 const who={0:'Anand',6:'Humpy',51:'Pragg',59:'Gukesh',87:'Divya',99:'Anuj'};s+=B(x0-10,y0-10,q*10+20,q*10+20,'#0a3a26',10);
 y.forEach((v,i)=>{const c=i%n,r=Math.floor(i/n),x=x0+c*q,yy=y0+r*q,d=(c+r)%2;s+=B(x,yy,q,q,d?'#a9cfa0':'#f1f3e2');const f=col[era(v)];s+=(who[i]?crown:pawn)(x+q/2,yy+44,f);s+=T(x+q/2,yy+q-9,who[i]||v,{s:who[i]?21:20,w:who[i]?700:500,a:'middle',c:'#10301f'});});
 const ly=y0+q*10+50,ws=name.map((t,i)=>K.width(t+': '+y.filter(v=>era(v)===i).length,26,'plex',500)+64);let x=720-(d3.sum(ws)-24)/2;s+=B(x-24,ly-33,d3.sum(ws)+18,50,'#f1f3e2',25);name.forEach((t,i)=>{s+=B(x,ly-20,24,24,col[i],5)+T(x+34,ly+1,`${t}: ${y.filter(v=>era(v)===i).length}`,{s:26,w:500,c:'#10301f'});x+=ws[i];});
 return s;}});
// ---------- the world from New Delhi
K.poster({slug:'world-from-new-delhi',section:'maps-and-geography',theme:'cobalt',title:'Six in ten people on Earth live\nwithin 5,000 km of New Delhi',deck:'A map centred on New Delhi. Every place sits at its true distance and direction from the city. The map stops at 13,000 km.',source:'Natural Earth for land. Counted by SankhyaIQ from 2019 country populations and 2.3 lakh towns in GeoNames.',
links:['https://www.naturalearthdata.com/','https://www.geonames.org/'],draw:k=>{const R=596,KM=13000,z=v=>R*v/KM,cx=720,cy=k.top+R-10,pr=d3.geoAzimuthalEquidistant().rotate([-77.209,-28.6139]).scale(R*6371.0088/KM).translate([cx,cy]).clipAngle(KM/6371.0088*180/Math.PI).precision(.2),path=d3.geoPath(pr).digits(1);let s=`<defs>${rad('sea',[[0,'#2f62ee'],[1,'#0b2a96']])}<clipPath id="c5"><circle cx="${cx}" cy="${cy}" r="${z(5000)}"/></clipPath></defs>`;
 const d=path(geo('land50'));s+=C(cx,cy,R,'url(#sea)')+P(d,'#86a2f2')+`<g clip-path="url(#c5)">${C(cx,cy,z(5000),'#2456e6')}${P(d,'#ffe88a')}</g>`+P(path(geo('india')),'#ff9f1c');
 for(const km of[5000,10000])s+=`<circle cx="${cx}" cy="${cy}" r="${z(km)}" fill="none" stroke="#fff" stroke-width="${km===5000?5:1.8}" ${km===5000?'':'stroke-dasharray="3 10" stroke-linecap="round" opacity=".8"'}/>`;
 for(const[km,a]of[[5000,180],[10000,196]]){const[x,y]=polar(cx,cy,z(km),a);s+=B(x-80,y-21,160,42,km===5000?'#ffffff':'#0a1f6b',21)+T(x,y+9,fmt(km)+' km',{s:26,w:600,a:'middle',c:km===5000?'#0a2ba0':'#ffffff'});}
 const L={'Dubai':[-14,-4,'end'],'Moscow':[-16,-2,'end'],'London':[-16,-2,'end'],'Cairo':[-15,6,'end'],'Nairobi':[-16,2,'end'],'Singapore':[16,4],'Tokyo':[16,0],'Sydney':[-16,-2,'end'],'New York':[16,-2],'Cape Town':[16,4]};
 for(const[n,la,lo,km]of JSON.parse(fs.readFileSync(__dirname+'/../data/delhi.json'))){if(!L[n])continue;const[x,y]=pr([lo,la]),[a,b,an='start']=L[n];const wd=Math.max(K.width(n,24,'plex',600),K.width(fmt(km)+' km',21,'plex',500))+20,bx=an==='end'?x+a-wd+8:x+a-8;s+=B(bx,y+b-24,wd,58,'#0a1f6b',10,'opacity=".86"')+C(x,y,8,'#fff','stroke="#0a1f6b" stroke-width="3"')+T(x+a+(an==='end'?-2:2),y+b,n,{s:24,w:600,a:an,c:'#fff'})+T(x+a+(an==='end'?-2:2),y+b+25,fmt(km)+' km',{s:21,w:500,a:an,c:'#ffe88a'});}
 s+=C(cx,cy,10,'#fff','stroke="#b5001b" stroke-width="6"')+T(cx+18,cy+34,'New Delhi',{s:26,w:700,c:'#0a1f6b',halo:'#ffb648',hw:6});return s;}});
