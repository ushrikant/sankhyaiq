// Ten posters for Money & Economy. Every figure is read from ../data/money-and-economy/*.json, see ../facts/money-and-economy.json for the sources
const K=require('../kit'),fs=require('fs'),sharp=require('sharp'),{T,C,B,P,Ln,G,arc,polar,d3,geo,rad,lin,fmt,inr,width,ratio,n2}=K;
const D=n=>JSON.parse(fs.readFileSync(`${__dirname}/../data/money-and-economy/${n}.json`)),SEC='money-and-economy',ink=(bg,a='#ffffff',b='#15161c')=>ratio(bg,a)>=ratio(bg,b)?a:b;
const dark=(c,t)=>d3.interpolateRgb(c,'#000')(t),light=(c,t)=>d3.interpolateRgb(c,'#fff')(t);
const poly=pts=>'M'+pts.map(p=>n2(p[0])+' '+n2(p[1])).join('L')+'Z';

// ---------- 1. every year of the Sensex
K.poster({slug:'sensex-blocks',section:SEC,theme:'charcoal',title:'The Sensex rose in 28 of 36 years.\nIn its worst, 2008, it lost 52%',deck:'Every year from 1990 to 2025, stacked by how much the BSE Sensex gained or lost in it. Measured from one year end close to the next, without dividends.',source:'BSE year end closing values, 1989 to 2025. Yearly changes worked out by SankhyaIQ.',
links:['https://www.bseindices.com/Downloads/SENSEX40Paper.pdf'],draw:k=>{const lv=D('sensex').levels,ys=Object.keys(lv).map(Number).sort((a,b)=>a-b),r=ys.slice(1).map(y=>[y,(lv[y]/lv[y-1]-1)*100]),n=15,cw=k.w/n,bw=cw-7,bh=143,y0=1572,dx=11,dy=9;let s='';
 const col=v=>v<-50?'#b3001b':v<-20?'#e02f3f':v<-10?'#ff5a5f':v<0?'#ff9a8b':v<10?'#e4f1a1':v<20?'#bfe58a':v<30?'#92d489':v<40?'#5fc08f':v<50?'#35a99a':v<70?'#1f8fa8':v<80?'#1c76ae':'#2b5bb8';
 const stack=d3.range(n).map(i=>r.filter(([,v])=>Math.floor((v+60)/10)===i).sort((a,b)=>b[0]-a[0]));
 s+=B(k.L-20,y0,k.w+40,10,'#3b4252',5);
 stack.forEach((st,i)=>{const x=k.L+i*cw+1;st.forEach(([y,v],j)=>{const c=col(v),top=y0-(j+1)*bh,h=bh-5;
   s+=P(`M${n2(x+bw)} ${top}l${dx} ${-dy}v${h}l${-dx} ${dy}Z`,dark(c,.42))+(j===st.length-1?P(`M${n2(x)} ${top}l${dx} ${-dy}h${n2(bw)}l${-dx} ${dy}Z`,light(c,.45)):'')+B(x,top,bw,h,c,2)+B(x+5,top+5,bw-10,h-10,'none',3,`stroke="${ink(c)}" stroke-opacity=".22" stroke-width="1.5"`);
   s+=T(x+bw/2,top+66,y,{s:36,f:'serif',a:'middle',c:ink(c)})+T(x+bw/2,top+103,(v>0?'+':'−')+Math.abs(Math.round(v))+'%',{s:24,w:600,a:'middle',c:ink(c)});});});
 for(let i=0;i<=n;i++){const v=-60+i*10,x=k.L+i*cw-(i?3:-2);s+=Ln(x,y0+10,x,y0+20,'#8a90a0',2)+T(x,y0+48,v===0?'0':(v>0?'+':'−')+Math.abs(v)+'%',{s:v?21:30,w:v?500:700,a:'middle',c:v?k.soft:'#fff'});}
 const dn=r.filter(q=>q[1]<0).length,up=r.length-dn;
 s+=T(k.L,k.top+150,dn,{s:210,f:'serif',c:'#ff5a5f'})+T(k.L+104,k.top+92,'years down',{s:40,f:'serif'})+T(k.L+104,k.top+136,'Average fall '+Math.abs(d3.mean(r.filter(q=>q[1]<0),q=>q[1])).toFixed(0)+'%',{s:26,c:k.soft});
 s+=T(k.R,k.top+150,up,{s:210,f:'serif',a:'end',c:'#92d489'})+T(k.R-190,k.top+92,'years up',{s:40,f:'serif',a:'end'})+T(k.R-190,k.top+136,'Average rise '+d3.mean(r.filter(q=>q[1]>0),q=>q[1]).toFixed(0)+'%',{s:26,a:'end',c:k.soft});
 return s;}});

// ---------- 2. GST month by month
K.poster({slug:'gst-calendar',section:SEC,theme:'maroon',title:'April is the big month for GST.\nIn 2026 it brought in Rs 2.43 lakh crore',deck:'GST collected in each month, in lakh crore rupees, before refunds. Each patch is as large as its amount. April takes in the tax on sales made in March.',source:'GST Network nine year report and monthly revenue releases to November 2026. Up to early 2026 the figures include the compensation cess.',
links:['https://tutorial.gst.gov.in/offlineutilities/gst_statistics/9YearsReport.pdf'],draw:k=>{const g=D('gst').fy,M='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),v={};
 Object.entries(g).forEach(([f,a])=>a.forEach((x,i)=>{const y=+f.slice(0,4)+(i>8?1:0),m=(i+3)%12;if(x)v[y+'-'+m]=x/1e5;}));D('gst2627').months.forEach((x,i)=>v['2026-'+(i+3)]=x/1e5);
 const mx=d3.max(Object.values(v)),x0=164,cs=(k.R-x0-6)/12,y0=k.top+44,S=cs-13;let s='<defs>';
 const pr=['<circle cx="7" cy="7" r="2"/><circle cx="0" cy="0" r="2"/><circle cx="14" cy="0" r="2"/><circle cx="0" cy="14" r="2"/><circle cx="14" cy="14" r="2"/>','<path d="M0 0h14v3H0zM0 7h14v3H0z"/>','<path d="M0 0h7v7H0zM7 7h7v7H7z"/>','<path d="M-2 9l5-5 5 5 5-5 5 5v3l-5-5-5 5-5-5-5 5z"/>','<path d="M7 2l1.6 3.4L12 7 8.6 8.6 7 12 5.4 8.6 2 7l3.4-1.6z"/>','<path d="M0 0h3v14H0zM7 0h3v14H7z"/>','<path d="M0 14L14 0h-4L0 10zM14 14v-4l-4 4z"/>','<path d="M5 0h4v5h5v4H9v5H5V9H0V5h5z"/>','<circle cx="7" cy="7" r="3.4" fill="none" stroke="#000" stroke-width="1.6"/>','<path d="M7 1l6 6-6 6-6-6z" fill="none" stroke="#000" stroke-width="1.5"/>'];
 pr.forEach((p,i)=>s+=`<pattern id="q${i}" width="14" height="14" patternUnits="userSpaceOnUse">${p}</pattern>`);s+='</defs>';
 const col=q=>q<.5?'#8fd8ea':q<1?'#f7ede2':q<1.5?'#ffd77a':q<2?'#ffa62b':'#ff6b35',H=cs*10;
 // binding of the quilt
 s+=B(x0-13,y0-13,cs*12+26,H+26,'#ffb703',8)+B(x0-13,y0-13,cs*12+26,H+26,'none',8,'stroke="#2c0a0a" stroke-width="13" stroke-dasharray="13 13" stroke-opacity=".28"')+B(x0-4,y0-4,cs*12+8,H+8,'#240707',2);
 M.forEach((m,i)=>s+=T(x0+(i+.5)*cs,y0-26,m,{s:i===3?32:24,w:i===3?700:500,a:'middle',c:i===3?'#ffb703':k.soft}));
 for(let r=0;r<10;r++){const y=2017+r;s+=T(x0-28,y0+(r+.5)*cs+13,y,{s:40,f:'serif',a:'end'});const best=d3.max(M.map((_,m)=>v[y+'-'+m]||0));
  for(let m=0;m<12;m++){const x=x0+m*cs,yy=y0+r*cs,q=v[y+'-'+m];s+=B(x+2,yy+2,cs-4,cs-4,(r+m)%2?'#4a1518':'#3b0f12',3);if(!q){s+=Ln(x+22,yy+22,x+cs-22,yy+cs-22,'#6b2a2c',2,'stroke-dasharray="6 6"')+Ln(x+cs-22,yy+22,x+22,yy+cs-22,'#6b2a2c',2,'stroke-dasharray="6 6"');continue;}
   const a=S*Math.sqrt(q/mx),c=col(+q.toFixed(2)),cx=x+cs/2,cy=yy+cs/2,top=q===best&&y>2017;s+=B(cx-a/2,cy-a/2,a,a,c,3)+B(cx-a/2,cy-a/2,a,a,`url(#q${r})`,3,'opacity=".13"')+(a>44?B(cx-a/2+4.5,cy-a/2+4.5,a-9,a-9,'none',2,`stroke="#5a1212" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="6 4"`):'');
   if(top)s+=B(cx-a/2-1,cy-a/2-1,a+2,a+2,'none',4,'stroke="#ffffff" stroke-width="5"');
   s+=a>49?T(cx,cy+(a>64?8.5:7.5),q.toFixed(2),{s:a>64?24:21,w:700,a:'middle',c:'#2c0a0a',halo:c,hw:a>64?6:3}):T(cx,cy+a/2+23,q.toFixed(2),{s:22,w:600,a:'middle',c:'#fffaf0'});}}
 const ly=y0+H+72;let x=x0-13;s+=B(x+2,ly-24,34,34,'none',4,'stroke="#fff" stroke-width="5"')+T(x+52,ly+2,'Top month of the year. It has been April in every year since 2018 except 2020,',{s:26})+T(x+52,ly+36,'when the lockdown made it the lowest. 2026 is counted up to November.',{s:26});
 return s;}});

// ---------- 4. banknotes in circulation. Height is the number of notes, width is the value of one note, so area is money
K.poster({slug:'notes-in-circulation',section:SEC,theme:'mint',title:'Rs 500 notes are 41% of India’s\nnotes and 86% of the money in them',deck:'Banknotes in circulation at the end of March 2026. Each pile is as tall as the number of notes and as wide as the value of one note, so its area is the money it holds.',source:'Reserve Bank of India, Annual Report 2025-26, table on banknotes in circulation.',
links:['https://rbi.org.in/Scripts/AnnualReportPublications.aspx?Id=1468'],draw:k=>{const d=D('notes'),R=Object.fromEntries(d.rows.map(r=>[r[0],r])),tot=d.total,two=R['Rs 2 and 5'],ord=[['Rs 500',500,'#087e8b'],['Rs 200',200,'#ec8a10'],['Rs 100',100,'#6a35a0'],['Rs 50',50,'#d81b60'],['Rs 20',20,'#2b9348'],['Rs 10',10,'#d0402b'],['Rs 2 and 5',two[2]*1e7/(two[1]*1e5),'#1b4f9c']];
 const nr=92,gap=14,W5=(k.w-4*nr-6*gap)/1.6,px=W5/500,y0=1574,H5=1096,py=H5/R['Rs 500'][1],slot=[W5,px*200,px*100,nr,nr,nr,nr],rn=d3.randomLcg(.37),L=10000*py;let s='',x=k.L;const cxs=[],tops=[];
 s+=B(k.L-22,y0,k.w+44,10,'#0b4a33',5);
 ord.forEach(([n,f,c],i)=>{const [,vol]=R[n],w=px*f,h=vol*py,bx=x+(slot[i]-w)/2,cx=x+slot[i]/2,jit=w>90?4:w>40?2:w>15?1:0;cxs.push(cx);tops.push(y0-h);
  for(let q=0;q<h-.5;q+=L){const hh=Math.min(L,h-q),t=rn()*.2,jx=(rn()-.5)*2*jit,f2=d3.interpolateRgb(light(c,.06),light(c,.3))(rn());s+=B(bx+jx,y0-q-hh+.8,w,hh-1.6,f2,w>40?3:0);if(w>90)for(let z=0;z<3;z++)s+=Ln(bx+jx+3,y0-q-hh+hh*(.28+z*.24),bx+jx+w-3,y0-q-hh+hh*(.28+z*.24),dark(c,.28),.9,'opacity=".45"');}
  if(w>40){const sw=w>300?64:w>150?34:w>90?20:10;for(let q=0;q<h-1;q+=L*10){const hh=Math.min(L*10,h-q);s+=B(cx-sw/2-1,y0-q-hh+3,sw+2,hh-6,'#fff7df',4)+B(cx-sw/2+sw*.16,y0-q-hh+3,sw*.1,hh-6,'#e9d9a8',0);}}
  s+=T(cx,y0+48,i===6?'Rs 2, 5':n,{s:i<3?38:29,f:'serif',a:'middle',c:k.ink});x+=slot[i]+gap;});
 // the label on the big pile, a plain made up note
 const nx=cxs[0],ny=1000,nw=452,nh=250,rose=(cx,cy,r,c)=>d3.range(18).map(i=>`<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${n2(r*.42)}" fill="none" stroke="${c}" stroke-width="1.6" transform="rotate(${i*10} ${cx} ${cy})"/>`).join('');
 s+=G(`rotate(-3 ${nx} ${ny})`,B(nx-nw/2+7,ny-nh/2+9,nw,nh,'#04333a',12,'opacity=".35"')+B(nx-nw/2,ny-nh/2,nw,nh,'#f4fffb',12)+B(nx-nw/2+11,ny-nh/2+11,nw-22,nh-22,'none',6,'stroke="#087e8b" stroke-width="3"')+`<g opacity=".34">${rose(nx+nw/2-92,ny-36,58,'#087e8b')}</g>`+T(nx-200,ny-18,'Rs 500',{s:104,f:'serif',c:'#065a64'})+T(nx-196,ny+38,fmt(Math.round(R['Rs 500'][1]/100))+' crore notes',{s:33,w:600,c:'#042c1a'})+T(nx-196,ny+82,'Rs '+(R['Rs 500'][2]/1e5).toFixed(2)+' lakh crore',{s:33,c:'#042c1a'}));
 for(const i of[1,2]){const r=R[ord[i][0]];s+=T(cxs[i],tops[i]-50,fmt(Math.round(r[1]/100))+' crore notes',{s:i===1?26:22,w:600,a:'middle'})+T(cxs[i],tops[i]-19,'Rs '+(r[2]/1e5).toFixed(2)+' lakh crore',{s:i===1?26:22,a:'middle',c:k.soft});}
 for(const i of[3,4,5,6]){const r=R[ord[i][0]];s+=T(cxs[i],tops[i]-42,fmt(Math.round(r[1]/100)),{s:26,w:600,a:'middle'})+T(cxs[i],tops[i]-16,'crore',{s:22,a:'middle',c:k.soft});}
 const lx=cxs[3]-nr/2,rx=k.R,sm=['Rs 50','Rs 20','Rs 10','Rs 2 and 5'].map(n=>R[n]),sv=d3.sum(sm,r=>r[1])/tot[0]*100,sr=d3.sum(sm,r=>r[2])/tot[1]*100,by=1046;
 s+=P(`M${lx} ${by+16}v-16H${rx}v16`,'none',`stroke="${k.ink}" stroke-width="2.5"`)+T(rx,by-70,'Rs 50 and below: '+sv.toFixed(0)+'% of the notes',{s:44,f:'serif',a:'end'})+T(rx,by-22,'and '+sr.toFixed(0)+'% of the money',{s:44,f:'serif',a:'end'});
 const hx=k.L+W5+56;s+=T(hx,k.top+128,fmt(Math.round(tot[0]/100)),{s:168,f:'serif',c:'#087e8b'})+T(hx+4,k.top+186,'crore notes in circulation,',{s:44,f:'serif'})+T(hx+4,k.top+238,'worth Rs '+(tot[1]/1e5).toFixed(2)+' lakh crore',{s:44,f:'serif'});
 s+=K.para(hx+4,k.top+318,'The Rs 2,000 note was withdrawn in 2023. 2.75 crore of them were still out, too few to draw here.',{s:28,width:640,lh:38,c:k.soft});
 return s;}});
