
(function(){
const R = String.raw;
const n2 = (x,d=2)=>{ const s=(Math.round(x*10**d)/10**d).toFixed(d).replace(/\.?0+$/,''); return s==='-0'?'0':s; };
const z0 = x=>Math.abs(x)<1e-9?0:x;
const rad = d=>d*Math.PI/180;
const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" style="max-width:${w}px;width:100%" role="img" fill="none" stroke="currentColor" stroke-width="1.6" font-family="sans-serif" font-size="13">${b}</svg>`;
const ln=(a,b,c,d,o='')=>`<line x1="${a.toFixed?a.toFixed(1):a}" y1="${(+b).toFixed(1)}" x2="${(+c).toFixed(1)}" y2="${(+d).toFixed(1)}" ${o}/>`;
const tx=(x,y,s,a='middle',o='')=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a}" fill="currentColor" stroke="none" ${o}>${s}</text>`;
const ci=(x,y,r,f='none',o='')=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" fill="${f}" ${o}/>`;
const bx=(x,y,w,h,s='',o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" ${o}/>`+(s?tx(x+w/2,y+h/2+4.5,s):'');
const ar=(a,b,c,d,o='')=>{const t=Math.atan2(d-b,c-a),k=8;const p=q=>`${(c-k*Math.cos(t+q)).toFixed(1)},${(d-k*Math.sin(t+q)).toFixed(1)}`;
  return ln(a,b,c,d,o)+`<polygon points="${(+c).toFixed(1)},${(+d).toFixed(1)} ${p(.4)} ${p(-.4)}" fill="currentColor" stroke="none"/>`;};
const dash='stroke-dasharray="5 4"';
const hatch=(x,y,w)=>{let s=ln(x,y,x+w,y);for(let i=0;i<w;i+=8)s+=ln(x+i+6,y,x+i,y+8,'stroke-width="1"');return s;};
const F={R:1,P:1,H:1,C:2,S:3,E:3};
const PN={R:'revolute (hinge)',P:'prismatic (slider)',H:'screw',C:'cylindrical',S:'spherical (ball and socket)',E:'planar'};
const PW={R:'a pin hinge',P:'a square bar sliding in a square slot',H:'a threaded bolt in a nut',C:'a round rod that can slide and turn in a round hole',S:'a ball in a socket',E:'a flat block free on a flat table'};

const figLoop=(ps)=>{const k=ps.length,w=60+k*84;let b='';b+=bx(2,30,42,34,'')+hatch(2,64,42)+tx(23,51,'1');
  ps.forEach((p,i)=>{const x=44+i*84;b+=ln(x,47,x+18,47)+ci(x+32,47,14)+tx(x+32,52,String.fromCharCode(65+i))+ln(x+46,47,x+60,47);
    const last=i===k-1;b+=bx(x+60,30,24,34,'')+tx(x+72,51,last?'1':String(i+2));if(last)b+=hatch(x+60,64,24);});
  return svg(w,86,b);};
const figFourBar=()=>svg(260,150,hatch(20,130,50)+hatch(180,130,50)+ln(45,130,75,50)+ln(75,50,185,30)+ln(185,30,205,130)+[[45,130],[75,50],[185,30],[205,130]].map(p=>ci(p[0],p[1],5,'white')).join('')+tx(48,85,'2')+tx(130,32,'3')+tx(208,80,'4')+tx(125,140,'1 (frame)'));
const figSlider=()=>svg(300,130,hatch(20,105,50)+ln(45,105,85,40)+ln(85,40,210,92)+bx(192,80,38,25)+hatch(170,105,90)+ci(45,105,5,'white')+ci(85,40,5,'white')+ci(210,92,5,'white')+tx(53,70,'2')+tx(150,56,'3')+tx(242,96,'4','start')+tx(120,120,'1 (frame)'));
const figTriple=()=>svg(320,170,hatch(15,150,50)+hatch(135,150,50)+hatch(255,150,50)+ln(40,150,70,60)+ln(70,60,160,40)+ln(160,40,160,150)+ln(160,40,250,60)+ln(250,60,280,150)+[[40,150],[70,60],[160,40],[160,150],[250,60],[280,150]].map(p=>ci(p[0],p[1],5,'white')).join('')+tx(42,105,'2')+tx(110,42,'3')+tx(172,100,'4')+tx(212,42,'5')+tx(280,105,'6')+tx(160,28,'one pin, three links'));
const figBlock=(dist=true)=>svg(560,170,tx(20,62,'r')+ar(28,58,78,58)+ci(92,58,14)+tx(92,63,'Σ')+tx(76,48,'+')+tx(82,88,'−')+ar(106,58,170,58)+tx(138,50,'ε = r − m')+bx(170,38,80,40,'G')+ar(250,58,310,58)+tx(280,50,'u')+bx(310,38,80,40,'P')+
  (dist?ar(390,58,426,58)+ci(440,58,14)+tx(440,63,'Σ')+ar(440,12,440,44)+tx(452,20,'d','start')+tx(420,52,'+')+tx(428,38,'+')+ar(454,58,540,58):ar(390,58,540,58))+tx(546,62,'v')+
  ln(490,58,490,135)+ar(490,135,350,135)+bx(270,115,80,40,'H')+ln(270,135,92,135)+ar(92,135,92,72)+tx(180,128,'m = Hv')+tx(210,30,'controller')+tx(350,30,'system')+tx(310,168,'sensor'));
const figArm=(t1,t2,L1,L2,o={})=>{const s=o.s||42,ox=o.ox||110,oy=o.oy||190,ax=ox+s*L1*Math.cos(rad(t1)),ay=oy-s*L1*Math.sin(rad(t1)),bx_=ax+s*L2*Math.cos(rad(t1+t2)),by=ay-s*L2*Math.sin(rad(t1+t2));
  let b=ar(ox-90,oy,ox+190,oy,'stroke-width="1"')+ar(ox,oy+20,ox,12,'stroke-width="1"')+tx(ox+192,oy+16,'x')+tx(ox-12,18,'y');
  b+=ln(ox,oy,ax,ay,'stroke-width="4"')+ln(ax,ay,bx_,by,'stroke-width="4"')+ci(ox,oy,6,'white')+ci(ax,ay,6,'white')+ci(bx_,by,5,'currentColor');
  const ex=ax+38*Math.cos(rad(t1)),ey=ay-38*Math.sin(rad(t1));b+=ln(ax,ay,ex,ey,dash+' stroke-width="1"');
  b+=(t2>0?tx(ax+14,ay+16,'A'):tx(ax-14,ay-8,'A'))+tx(bx_+12,by-6,'B','start')+tx(ox+34,oy-8,'θ₁')+tx(ex+4,ey+(t2>0?-8:16),'θ₂','start');
  if(o.d!==undefined){const y=oy-s*o.d;b+=ln(ox-90,y,ox+190,y,'stroke-width="3"')+tx(ox+150,y-7,'obstacle, y = d');}
  if(o.w!==undefined){const x=ox+s*o.w;b+=ln(x,oy,x,14,'stroke-width="3"')+tx(x+7,30,'wall, x = w','start');}
  if(o.cap)b+=o.cap; return svg(ox+215,oy+30,b);};
const figGraph=(N,E,hh)=>{let b='';E.forEach(([a,c,w])=>{const p=N[a],q=N[c],mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,t=Math.atan2(q[1]-p[1],q[0]-p[0]);b+=ln(p[0],p[1],q[0],q[1])+ci(mx-Math.sin(t)*11,my+Math.cos(t)*11,9,'white','stroke="none"')+`<text x="${(mx-Math.sin(t)*11).toFixed(1)}" y="${(my+Math.cos(t)*11+4.5).toFixed(1)}" text-anchor="middle" fill="#000" stroke="none">${w}</text>`;});
  Object.keys(N).forEach(k=>{b+=ci(N[k][0],N[k][1],15,'white')+`<text x="${N[k][0]}" y="${N[k][1]+4.5}" text-anchor="middle" fill="#000" stroke="none">${k}</text>`+(hh?tx(N[k][0],N[k][1]>125?N[k][1]+29:N[k][1]-21,'h='+hh[k]):'');});return svg(420,220,b);};
const figDiff=()=>svg(330,230,bx(110,40,110,140)+bx(92,120,16,50,'','fill="currentColor"')+bx(222,120,16,50,'','fill="currentColor"')+ci(165,62,9)+tx(178,66,'castor','start','font-size="11"')+ar(165,145,165,8)+tx(178,14,'X_R','start')+ar(165,145,40,145)+tx(30,140,'Y_R')+ln(165,195,230,195)+ln(100,195,165,195)+ln(100,190,100,200)+ln(165,190,165,200)+ln(230,190,230,200)+tx(132,212,'l')+tx(198,212,'l')+tx(262,150,'wheel 1','start')+tx(262,166,'(right)','start')+tx(60,176,'wheel 2')+tx(60,192,'(left)'));
const figFeet=(down,cog)=>{const P={1:[40,30],2:[120,30],3:[40,130],4:[120,130]};const d=down.map(i=>P[i]);let b=`<rect x="40" y="30" width="80" height="100" ${dash} stroke-width="1"/>`;
  if(d.length>=2)b+=`<polygon points="${d.map(p=>p.join()).join(' ')}" fill="currentColor" fill-opacity="0.12"/>`;
  Object.keys(P).forEach(k=>{const on=down.includes(+k);b+=ci(P[k][0],P[k][1],7,on?'currentColor':'white')+tx(P[k][0]+(P[k][0]<80?-16:16),P[k][1]+5,k);});
  b+=ln(cog[0]-6,cog[1]-6,cog[0]+6,cog[1]+6)+ln(cog[0]-6,cog[1]+6,cog[0]+6,cog[1]-6)+tx(cog[0]-10,cog[1]+16,'COG','start');return svg(170,160,b);};
const figH=(on,lab)=>{const sw=(x,y,n)=>{const c=on.includes(n);return ln(x,y-24,x,y-10)+(c?ln(x,y-10,x,y+10,'stroke-width="3"'):ln(x,y+10,x-11,y-8))+ln(x,y+10,x,y+24)+tx(x+(x<90?-20:20),y+5,n);};
  return svg(190,180,ln(50,18,140,18)+tx(95,13,'+V')+sw(50,46,'A')+sw(140,46,'C')+ln(50,70,50,96)+ln(140,70,140,96)+ln(50,83,80,83)+ci(95,83,15)+tx(95,88,'M')+ln(110,83,140,83)+sw(50,120,'B')+sw(140,120,'D')+ln(50,144,140,144)+tx(95,158,'0 V')+tx(95,175,lab));};
const figDH=()=>svg(430,250,ar(90,210,90,25)+tx(76,30,'Z','end')+tx(77,34,'i−1','start','font-size="10"')+ar(90,210,150,232)+tx(156,238,'X i−1','start')+ln(90,110,300,60,'stroke-width="3"')+tx(190,72,'L (common normal)')+ar(300,60,372,43)+tx(378,46,'X i','start')+ar(300,60,345,150)+tx(350,160,'Z i','start')+ln(300,60,300,130,dash)+tx(288,140,'Z i−1 direction','middle','font-size="11"')+tx(316,112,'α')+
  ln(90,110,150,132,dash)+tx(150,116,'θ')+ln(70,110,70,210)+ln(64,110,76,110)+ln(64,210,76,210)+tx(58,165,'D')+ci(90,110,4,'currentColor')+ci(300,60,4,'currentColor'));
const figRqt=(N,E,W=520,H=200)=>{let b='';E.forEach(([a,c])=>{const p=N[a],q=N[c];const px=p.x+p.w/2,qx=q.x-q.w/2;b+=ar(px,p.y,qx,q.y);});
  Object.values(N).forEach(p=>{b+=p.t?bx(p.x-p.w/2,p.y-15,p.w,30,p.s):`<ellipse cx="${p.x}" cy="${p.y}" rx="${p.w/2}" ry="19"/>`+tx(p.x,p.y+4.5,p.s,'middle','font-size="12"');if(p.l)b+=tx(p.x,p.y-24,p.l);});return svg(W,H,b);};
const figRobot=()=>svg(330,210,bx(30,170,70,22)+hatch(20,192,90)+ln(65,170,65,110,'stroke-width="7"')+ln(65,105,150,55,'stroke-width="7"')+ln(150,55,220,100,'stroke-width="7"')+ci(65,105,10,'white')+ci(150,55,10,'white')+ln(220,100,220,120,'stroke-width="4"')+ln(208,120,232,120)+ln(208,120,208,138)+ln(232,120,232,138)+bx(200,146,40,26)+hatch(180,172,80)+bx(262,20,60,40,'PC')+ln(262,40,190,30,dash)+ln(190,30,152,46,dash));
const figSteps=()=>{const c=(f)=>{let s='';for(let i=0;i<=100;i++){s+=(i?'L':'M')+(40+i*3.2).toFixed(1)+','+(130-70*f(i/10)).toFixed(1);}return `<path d="${s}"/>`;};
  return svg(400,170,ar(40,145,385,145,'stroke-width="1"')+ar(40,145,40,12,'stroke-width="1"')+ln(40,60,360,60,dash)+tx(378,64,'r')+c(t=>1-Math.exp(-t))+c(t=>1-Math.exp(-0.45*t)*Math.cos(2.4*t))+`<path d="M40,130 L72,120 L120,95 L170,65 L215,30 L235,10"/>`+tx(250,20,'unstable','start')+tx(108,20,'hunting','start')+tx(200,162,'time')+tx(330,80,'well damped'));};

const cs_hit=(p,q,t)=>{const c=(a,b,d)=>(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]);const X=(a,b,d,e)=>c(a,b,d)*c(a,b,e)<0&&c(d,e,a)*c(d,e,b)<0;
  for(let i=0;i<3;i++)if(X(p,q,t[i],t[(i+1)%3]))return true;const s=[0,1,2].map(i=>c(t[i],t[(i+1)%3],q));return s.every(v=>v>0)||s.every(v=>v<0);};
const cs_grid=(T,L1,L2,n)=>{const g=[];for(let i=0;i<n;i++){const a=(-180+360*(i+.5)/n)*Math.PI/180,A=[L1*Math.cos(a),L1*Math.sin(a)],h1=T.some(t=>cs_hit([0,0],A,t));g.push([]);for(let j=0;j<n;j++){const b=a+(-180+360*(j+.5)/n)*Math.PI/180;g[i].push(h1||T.some(t=>cs_hit(A,[A[0]+L2*Math.cos(b),A[1]+L2*Math.sin(b)],t))?1:0);}}return g;};

const cs_regions=(g,wrap)=>{const n=g.length,s=g.map(r=>r.slice()),out=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(!s[i][j]){let k=0;const st=[[i,j]];s[i][j]=2;while(st.length){const [x,y]=st.pop();k++;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{let u=x+dx,v=y+dy;if(wrap){u=(u+n)%n;v=(v+n)%n;}if(u>=0&&v>=0&&u<n&&v<n&&!s[u][v]){s[u][v]=2;st.push([u,v]);}});}out.push(k);}return out;};
const figWork=(T,L1,L2,q)=>{const s=30,X=x=>120+s*x,Y=y=>120-s*y;let b=ln(8,120,232,120,'stroke-width="0.7"')+ln(120,8,120,232,'stroke-width="0.7"')+ci(120,120,s*L1,'none',dash+' stroke-width="0.8"')+ci(120,120,s*(L1+L2),'none',dash+' stroke-width="0.8"');
  T.forEach((t,i)=>{const c=[0,1].map(k=>(t[0][k]+t[1][k]+t[2][k])/3),m=Math.hypot(c[0],c[1]);b+=`<polygon points="${t.map(p=>X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1)).join(' ')}" fill="currentColor" fill-opacity="0.5"/>`+tx(X(c[0]+c[0]/m*1.1),Y(c[1]+c[1]/m*1.1)+4,'T'+(i+1),'middle','style="paint-order:stroke;stroke:#fff;stroke-width:4px"');});
  const a=rad(q[0]),e=rad(q[0]+q[1]),A=[L1*Math.cos(a),L1*Math.sin(a)];b+=ln(X(0),Y(0),X(A[0]),Y(A[1]),'stroke-width="4"')+ln(X(A[0]),Y(A[1]),X(A[0]+L2*Math.cos(e)),Y(A[1]+L2*Math.sin(e)),'stroke-width="4"')+ci(120,120,5,'white')+ci(X(A[0]),Y(A[1]),5,'white');return svg(240,240,b);};
const figC=(g,lab,pts)=>{const n=g.length,w=200/n;let d='';for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(g[i][j]){let k=i;while(k<n&&g[k][j])k++;d+=`M${(40+i*w).toFixed(1)} ${(210-(j+1)*w).toFixed(1)}h${((k-i)*w).toFixed(1)}v${w.toFixed(2)}H${(40+i*w).toFixed(1)}z`;i=k;}
  let b=`<path d="${d}" fill="currentColor" fill-opacity="0.55" stroke="none"/>`+`<rect x="40" y="10" width="200" height="200"/>`+['−180','0','180'].map((s,i)=>tx(40+100*i,225,s,'middle','font-size="11"')+tx(35,214-100*i,s,'end','font-size="11"')).join('')+tx(140,240,'θ₁ (degrees)')+tx(8,115,'θ₂','start');
  (pts||[]).forEach(([a,c,s])=>{const x=40+(a+180)/1.8,y=210-(c+180)/1.8;b+=ci(x,y,4,'white')+tx(x+7,y-5,s,'start');});if(lab)b+=tx(140,255,lab);return svg(250,262,b);};
const tri=(R,deg,z)=>[0,130,235].map(k=>[R*Math.cos(rad(deg))+z*Math.cos(rad(deg+k)),R*Math.sin(rad(deg))+z*Math.sin(rad(deg+k))]);
const SK=[
{ id:'mobility', name:'Joints and mobility', marks:8, learn:50, order:1,
lesson: R`<p>A <b>link</b> is a rigid body. A <b>pair</b> (joint) connects two links. Each pair allows some movements, called its <b>degrees of freedom</b> (DOF), \(f\).</p>
<table><tr><th>Letter</th><th>Pair</th><th>\(f\)</th><th>Allows</th></tr>
<tr><td>R</td><td>Revolute</td><td>1</td><td>turn (hinge)</td></tr><tr><td>P</td><td>Prismatic</td><td>1</td><td>slide</td></tr><tr><td>H</td><td>Screw</td><td>1</td><td>turn and slide locked together</td></tr><tr><td>C</td><td>Cylindrical</td><td>2</td><td>turn and slide separately</td></tr><tr><td>S</td><td>Spherical</td><td>3</td><td>turn about 3 axes (ball and socket)</td></tr><tr><td>E</td><td>Planar</td><td>3</td><td>slide 2 ways, turn once</td></tr></table>
<p><b>Mobility</b> \(M\) is the number of independent inputs needed to fix the position of the whole mechanism.</p>
<p><b>Where the formula comes from (3D).</b></p>
<ol><li>One free body has 6 DOF: 3 position, 3 orientation.</li><li>\(N\) free bodies have \(6N\).</li><li>One link is the fixed frame, so \(6(N-1)\).</li><li>A pair with freedom \(f_i\) removes \(6-f_i\).</li><li>With \(G\) pairs: \[M=6(N-1)-\sum_{i=1}^{G}(6-f_i)=6(N-G-1)+\sum_{i=1}^{G} f_i\]</li></ol>
<p>In a flat (2D) mechanism a free body has 3 DOF (x, y, angle), so replace 6 by 3: \(M=3(N-G-1)+\sum f_i\). This is Grübler's equation.</p>
<p><b>Traps.</b> (1) Count the frame as a link, once, even if it is drawn in several places. (2) A pin joining \(k\) links counts as \(k-1\) pairs. (3) If \(M\le 0\) but it still moves, it is <b>overconstrained</b>: the formula cannot see special geometry such as parallel axes.</p>
<p><b>Kutzbach criterion:</b> to control a mechanism you need as many inputs as its mobility.</p>`,
items:[
{ id:'mob-ex1', kind:'example', mins:8, src:'new',
 q:R`<p>Five moving links hang between three ground points. All joints are pins. Find the mobility of this flat mechanism.</p>${figTriple()}`,
 steps:[
 {t:R`<b>Links.</b> Moving links 2, 3, 4, 5, 6, plus the frame. The three ground points are one link. \(N=6\).`},
 {t:R`<b>Pairs.</b> Three ground pins (3). Pin 2-3 (1). Pin 5-6 (1). The top pin joins links 3, 4 and 5, so it counts \(3-1=2\). \(G=7\).`,hide:true},
 {t:R`<b>Freedoms.</b> All revolute, so \(\sum f_i=7\).`},
 {t:R`<b>Formula.</b> \(M=3(N-G-1)+\sum f_i=3(6-7-1)+7=1\).`,hide:true},
 {t:R`<b>Meaning.</b> One input, such as one motor on link 2, controls the whole mechanism.`}]},
{ id:'mob-ex2', kind:'example', mins:8, src:'new',
 q:R`<p>A closed chain in 3D starts and ends on the ground (link 1). Pair A is a pin hinge, B is a ball and socket, C is a ball and socket, D is a square slider. Find the mobility.</p>${figLoop(['R','S','S','P'])}`,
 steps:[
 {t:R`<b>Name the pairs.</b> A = R (\(f=1\)), B = S (3), C = S (3), D = P (1). \(\sum f_i=8\).`,hide:true},
 {t:R`<b>Links.</b> Both hatched blocks are the same ground, so \(N=4\). Pairs \(G=4\).`,hide:true},
 {t:R`\(M=6(N-G-1)+\sum f_i=6(4-4-1)+8=2\).`,hide:true},
 {t:R`<b>Explain it.</b> One of these is not useful motion. The link between the two balls can spin about its own axis without moving anything else. Only one input drives the slider.`}]},
{ id:'mob-g3d', kind:'question', mins:7, src:'new',
 gen(r){ let ps; do{ const k=r.int(4,5); ps=[]; for(let i=0;i<k;i++) ps.push(r.pick(['R','P','H','C','S','E','C','S'])); }while(ps.reduce((s,p)=>s+F[p],0)<7||ps.reduce((s,p)=>s+F[p],0)>11);
  const sum=ps.reduce((s,p)=>s+F[p],0),N=ps.length,M=6*(N-N-1)+sum;
  return {p:{ps},q:R`<p>A closed 3D chain starts and ends on the ground (link 1).</p>${figLoop(ps)}<ul>${ps.map((p,i)=>`<li>${String.fromCharCode(65+i)}: ${PW[p]}</li>`).join('')}</ul>`,
  parts:[{q:'Give the letter and degrees of freedom of each pair. Enter the total of the freedoms.',marks:5,ans:{v:sum,tol:0},scheme:[[3,'Every pair named correctly (lose 1 per mistake)'],[2,'Every freedom correct']],sol:ps.map((p,i)=>`${String.fromCharCode(65+i)} = ${p}, ${PN[p]}, f = ${F[p]}`).join('; ')+`. Total ${sum}.`},
  {q:'Find the mobility. Explain how you counted the links.',marks:5,ans:{v:M,tol:0},hint:'How many different pieces are there if both ground blocks are the same piece?',scheme:[[2,'Ground counted once'],[1,'Correct 3D formula'],[1,'Numbers put in correctly'],[1,'Correct answer']],sol:R`The ground is one link, so \(N=${N}\) and \(G=${N}\). \(M=6(${N}-${N}-1)+${sum}=${M}\).`}]};},
 check(p){ const f={R:1,P:1,H:1,C:2,S:3,E:3}; let s=0,lost=0; p.ps.forEach(x=>{s+=f[x];lost+=6-f[x];}); return [s,6*(p.ps.length-1)-lost]; }},
{ id:'mob-g2d', kind:'question', mins:6, src:'new',
 gen(r){ let N,M,b,G,a; do{N=r.int(4,8);M=r.int(1,2);b=r.int(0,2);G=(3*N-3-M)/2;a=G-2*b;}while(G%1||a<2);
  return {p:{N,a,b},q:R`<p>A flat linkage has ${N-1} moving links and a fixed frame. ${a} pins each join two links. ${b?`${b} ${b>1?'pins each join':'pin joins'} three links.`:''} There are no other joints.</p>`,
  parts:[{q:'How many pairs are there?',marks:2,ans:{v:G,tol:0},scheme:[[1,'A three-link pin counts as 2'],[1,'Correct total']],sol:`${a} + 2 × ${b} = ${G}`},
  {q:'Find the mobility.',marks:3,ans:{v:M,tol:0},scheme:[[1,'Frame included in N'],[1,'Correct 2D formula'],[1,'Correct answer']],sol:R`\(N=${N}\), \(G=${G}\), all \(f=1\): \(M=3(${N}-${G}-1)+${G}=${M}\).`}]};},
 check(p){const G=p.a+p.b*2;return [G,3*(p.N-1)-2*G];}},
{ id:'mob-q1', kind:'question', mins:10, src:'new',
 q:R`<p>Answer without notes.</p>`,
 parts:[{q:R`Derive the mobility equation for a <b>flat</b> mechanism with \(N\) links and \(G\) pairs, starting from one free link. Then say what changes in 3D.`,marks:8,hint:'Start with how many numbers place one free body on a table.',
  scheme:[[2,'One free body in 2D has 3 DOF: x, y and angle'],[1,'N bodies have 3N'],[1,'Frame fixed, so 3(N−1)'],[2,'Each pair removes 3 − f'],[1,'Correct final equation'],[1,'In 3D the 3 becomes 6: three positions and three orientations']],
  sol:R`One free link in a plane has 3 DOF. \(N\) links have \(3N\). One link is the frame, leaving \(3(N-1)\). A pair with freedom \(f_i\) removes \(3-f_i\). So \(M=3(N-1)-\sum(3-f_i)=3(N-G-1)+\sum f_i\). In 3D each free body has 6 DOF, so \(M=6(N-G-1)+\sum f_i\).`},
 {q:R`Four links are joined in a loop by four hinges with special angles. In 3D the formula gives \(-2\), but the loop moves. What is this called and why does it happen?`,marks:3,scheme:[[1,'Overconstrained mechanism'],[2,'The formula only counts constraints; special geometry makes some of them repeats of each other']],sol:R`It is an overconstrained mechanism (Bennett's linkage is the lecture example). The formula assumes every constraint is independent. With special lengths and angles, some constraints repeat each other, so more motion is left than the count says.`}]},
{ id:'mob-q2', kind:'question', mins:6, src:'new',
 q:R`<p>A motor drives this slider-crank.</p>${figSlider()}`,
 parts:[{q:'Name each pair and find the mobility.',marks:6,ans:{v:1,tol:0},scheme:[[2,'Three revolute pairs and one prismatic pair'],[1,'N = 4'],[1,'G = 4'],[1,'2D formula'],[1,'M = 1']],sol:R`Pairs: R (frame to 2), R (2 to 3), R (3 to 4), P (4 to frame). \(M=3(4-4-1)+4=1\). One motor controls it.`}]},
{ id:'mob-c1', kind:'card', mins:1, q:'Mobility equation in 3D?', a:R`\(M=6(N-G-1)+\sum f_i\)` },
{ id:'mob-c2', kind:'card', mins:1, q:'Mobility equation in 2D?', a:R`\(M=3(N-G-1)+\sum f_i\)` },
{ id:'mob-c3', kind:'card', mins:1, q:'Name the six pairs and their degrees of freedom.', a:'R 1, P 1, H 1, C 2, S 3, E 3' },
{ id:'mob-c4', kind:'card', mins:1, q:'How many pairs is one pin joining four links?', a:'3 (one less than the number of links)' },
{ id:'mob-c5', kind:'card', mins:1, q:'What is the difference between degrees of freedom and mobility in this course?', a:'Degrees of freedom describe one pair: how one link can move relative to its neighbour. Mobility is for the whole mechanism.' }
]},
{ id:'anatomy', name:'Robot anatomy and terms', marks:4, learn:25, order:2,
lesson: R`<p>Learn these seven parts with one line each. In an exam, always point to the part on the robot in the picture.</p>
<table><tr><th>Part</th><th>One line</th></tr><tr><td>Manipulator</td><td>The main body: the links and joints</td></tr><tr><td>End effector</td><td>The tool on the last link: gripper, welder, pen</td></tr><tr><td>Actuators</td><td>Cause the movement: motors, hydraulic or pneumatic cylinders</td></tr><tr><td>Sensors</td><td>Measure the robot itself (joint angle) and the outside world (camera, touch)</td></tr><tr><td>Controller</td><td>Oversees the motion: drives actuators and uses sensor feedback</td></tr><tr><td>Processor</td><td>Calculates the motions, such as joint angles for a target</td></tr><tr><td>Software</td><td>Operating system, robot software and the application</td></tr></table>
<p><b>Characteristics.</b> <b>Payload:</b> the most it can carry and stay in specification. <b>Reach:</b> the furthest distance it can reach. <b>Workspace:</b> the region it can reach. <b>Precision</b> (as the lecture defines it): how accurately it reaches a given point. <b>Repeatability:</b> how much repeated visits to the same place vary.</p>
<p><b>Reference frames.</b> <b>World:</b> all joints move together so the tool follows a line in x, y, z. <b>Joint:</b> one joint moves at a time, so the tool moves in an arc. <b>Tool:</b> motion is relative to the hand, useful for approaching or drilling.</p>
<p><b>Ways to program it.</b> Physical set-up (limit switches and a PLC), lead-through (a teach pendant moves each joint), walk-through (a person guides the arm and it plays back), and software (can use sensors and make decisions).</p>`,
items:[
{ id:'ana-ex1', kind:'example', mins:6, src:'new',
 q:R`<p>A robot arm sprays car doors. A technician moved the arm by hand once, and it repeats the motion. A camera checks that a door is present. Name five parts of its anatomy and the programming mode.</p>`,
 steps:[{t:'<b>Method.</b> For each part: name it, say what it does, point to it in this robot.'},{t:'Manipulator: the links and joints of the arm. End effector: the spray gun on the last link.'},{t:'Actuators: motors at the joints that move the links. Sensors: the camera (outside world) and joint encoders (the robot itself).',hide:true},{t:'Controller: compares wanted and measured joint positions and drives the motors.',hide:true},{t:'Programming mode: walk-through. A skilled person guides the motion and the robot plays it back.',hide:true}]},
{ id:'ana-q1', kind:'question', mins:8, src:'new', q:R`<p>The sketch shows a two-link arm with a gripper picking a box from a bench. A PC is connected to it.</p>${figRobot()}`,
 parts:[{q:'Describe seven parts of the anatomy of a robot, one line each. Refer to this robot.',marks:7,scheme:[[1,'Manipulator'],[1,'End effector (the gripper)'],[1,'Actuators'],[1,'Sensors'],[1,'Controller'],[1,'Processor'],[1,'Software']],sol:'Manipulator: the two links and their joints. End effector: the gripper that holds the box. Actuators: motors in the joints and gripper that cause movement. Sensors: joint encoders, and perhaps a camera or touch sensor for the box. Controller: drives the motors and uses the feedback. Processor: the CPU in the PC that calculates the motion. Software: operating system, ROS and the pick-and-place program.'}]},
{ id:'ana-q2', kind:'question', mins:6, src:'new', q:'<p>A robot is told to go to x = 500.0 mm five times. It stops at 503.1, 503.0, 503.1, 503.2 and 503.1 mm.</p>',
 parts:[{q:'Comment on its precision (as the lectures define it) and its repeatability.',marks:4,scheme:[[2,'Precision poor: about 3 mm from the target'],[2,'Repeatability good: visits vary by only 0.2 mm']],sol:'Precision is poor, because it stops about 3.1 mm from the target. Repeatability is good, because the visits differ by at most 0.2 mm. A calibration offset would fix most of the error.'},
 {q:'Which reference frame would you use to push a drill straight into a sloping surface? Why?',marks:3,scheme:[[1,'Tool frame'],[2,'Motion is defined relative to the hand, so moving along the tool axis drills straight in']],sol:'The tool reference frame. It is attached to the hand, so one move along the tool axis goes straight into the surface, whatever the slope.'}]},
{ id:'ana-q3', kind:'question', mins:6, src:'new', q:'<p>Compare two programming modes.</p>',
 parts:[{q:'Explain lead-through and software programming. Give one job that suits each.',marks:6,scheme:[[2,'Lead-through: teach pendant, one joint at a time'],[1,'Suitable job, such as a fixed pick-and-place'],[2,'Software: joint motion set by a program that can use sensors and decide'],[1,'Suitable job, such as sorting parts seen by a camera']],sol:'Lead-through: a person uses a teach pendant to move the joints one at a time through the sequence, which suits a fixed, repeated pick-and-place. Software: the motion is written as a program, so it can read sensors and make decisions, which suits sorting mixed parts with a camera.'}]},
{ id:'ana-c1', kind:'card', mins:1, q:'Name the seven parts of a robot.', a:'Manipulator, end effector, actuators, sensors, controller, processor, software' },
{ id:'ana-c2', kind:'card', mins:1, q:'Payload?', a:'The maximum weight a robot can carry and remain in specification' },
{ id:'ana-c3', kind:'card', mins:1, q:'Repeatability?', a:'The maximum variation in repeated visits to the same location' },
{ id:'ana-c5', kind:'card', mins:2, q:'Japanese robot classes 1 to 6?', a:'1 manual handling (crane), 2 fixed sequence (vending machine), 3 variable sequence, 4 playback (taught by hand), 5 numerical control (programmed), 6 intelligent (senses and adapts)' },
{ id:'ana-c6', kind:'card', mins:1, q:'The 1979 definition of a robot: key words?', a:'Reprogrammable, multifunctional manipulator' },
{ id:'ana-c4', kind:'card', mins:1, q:'World, joint and tool frames: how does the tool move in each?', a:'World: along x, y, z with all joints moving together. Joint: one joint at a time, in an arc. Tool: relative to the hand.' }
]},
{ id:'homog', name:'Homogeneous coordinates and frames', marks:6, learn:45, order:3,
lesson: R`<p><b>Why.</b> A 3×3 matrix can rotate a point but cannot shift it. Adding a fourth number lets one 4×4 matrix do both.</p>
<p>The vector \(\vec v=a\vec i+b\vec j+c\vec k\) is written \[\begin{bmatrix}x\\y\\z\\w\end{bmatrix},\qquad a=\frac{x}{w},\; b=\frac{y}{w},\; c=\frac{z}{w}\]</p>
<p>\(w\) is the <b>scale factor</b>.</p><ul><li>\(w=1\): an ordinary position.</li><li>\(w=2\): the same direction, half the size of the numbers written.</li><li>\(w=0\): a point at infinity, so it is a <b>direction</b> only. Write it as a unit vector.</li></ul>
<p>A <b>frame</b> (a set of axes fixed to an object) is a 4×4 matrix: \[\begin{bmatrix}n_x&o_x&a_x&P_x\\n_y&o_y&a_y&P_y\\n_z&o_z&a_z&P_z\\0&0&0&1\end{bmatrix}\]</p>
<p>The first three columns are its x, y and z axes: <b>orientation</b>, with \(w=0\). The last column is its origin: <b>position</b>, with \(w=1\). The axes have length 1, are at right angles (\(n\cdot o=0\)), and \(n\times o=a\).</p>
<p>Translation and rotation about Z: \[\begin{bmatrix}1&0&0&d_x\\0&1&0&d_y\\0&0&1&d_z\\0&0&0&1\end{bmatrix}\quad\begin{bmatrix}C&-S&0&0\\S&C&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix}\]</p>
<p>Here \(C=\cos\theta\), \(S=\sin\theta\). The matrix nearest the point acts first. \(T R\,p\) rotates, then moves. \(R\,T\,p\) moves, then rotates: a different answer.</p>
<p><b>Slide error:</b> one lecture slide prints \(y_1=x_2\sin\theta+y_2\sin\theta\). The second sine should be \(\cos\theta\). <b>In the exam write</b> \(y_1=x_2\sin\theta+y_2\cos\theta\).</p>`,
items:[
{ id:'hom-ex1', kind:'example', mins:8, src:'new', q:R`<p>A point is at (2, 0, 1) in a gripper frame. The gripper is turned 90° about Z, then placed at (5, 3, 0) in the world. Find the point in the world.</p>`,
 steps:[{t:R`Write the point with \(w=1\): \([2,0,1,1]^T\).`},{t:R`Rotation with \(C=0,S=1\) and position in one matrix: \[\begin{bmatrix}0&-1&0&5\\1&0&0&3\\0&0&1&0\\0&0&0&1\end{bmatrix}\]`,hide:true},{t:R`Multiply row by row: \(x=0(2)-1(0)+5=5\), \(y=1(2)+0+3=5\), \(z=1\), \(w=1\).`,hide:true},{t:R`<b>Check.</b> 2 along the gripper's x axis is 2 along world y. \(3+2=5\). Correct.`}]},
{ id:'hom-g1', kind:'question', mins:8, src:'new',
 gen(r){const th=r.pick([30,45,60,90,120,-90,-45]),px=r.int(1,5),py=r.int(-3,4),pz=r.int(0,3),dx=r.int(-4,6),dy=r.int(-4,6),dz=r.int(1,5),c=Math.cos(rad(th)),s=Math.sin(rad(th));const x=px*c-py*s+dx,y=px*s+py*c+dy;
 return {p:{th,px,py,pz,dx,dy,dz},q:R`<p>A frame is rotated by ${th}° about Z and its origin is at (${dx}, ${dy}, ${dz}). A point is at (${px}, ${py}, ${pz}) in that frame. Write the 4×4 matrix, then find the point in the world.</p>`,
 parts:[{q:'World x?',marks:3,ans:{v:z0(x),tol:0.02},scheme:[[2,'Correct matrix'],[1,'Correct x']],sol:R`\(x=${px}\cos(${th}°)-(${py})\sin(${th}°)+(${dx})=${n2(x,3)}\)`},{q:'World y?',marks:2,ans:{v:z0(y),tol:0.02},scheme:[[1,'Uses the second row'],[1,'Correct y']],sol:R`\(y=${px}\sin(${th}°)+(${py})\cos(${th}°)+(${dy})=${n2(y,3)}\)`},{q:'World z?',marks:1,ans:{v:pz+dz,tol:0},scheme:[[1,'Correct z']],sol:`z = ${pz} + ${dz} = ${pz+dz}`}]};},
 check(p){const m=Math.hypot(p.px,p.py),a=Math.atan2(p.py,p.px)+p.th*Math.PI/180;return [m*Math.cos(a)+p.dx,m*Math.sin(a)+p.dy,p.pz+p.dz];}},
{ id:'hom-q1', kind:'question', mins:8, src:'new', q:R`<p>Consider \([6,\,3,\,-9,\,3]^T\) and \([4,\,0,\,3,\,0]^T\).</p>`,
 parts:[{q:'What ordinary position does the first represent?',marks:2,scheme:[[1,'Divides by w = 3'],[1,'(2, 1, −3)']],sol:R`Divide by \(w=3\): (2, 1, −3).`},{q:'What does the second represent? Write it in its usual form.',marks:4,scheme:[[2,'w = 0 means a direction, a point at infinity'],[2,'Unit vector (0.8, 0, 0.6, 0)']],sol:R`\(w=0\), so it is a direction only. Its length is \(\sqrt{16+9}=5\), so the unit direction is \([0.8,0,0.6,0]^T\).`},{q:'Why does a translation matrix leave a direction unchanged?',marks:2,scheme:[[2,'The shift is multiplied by w, which is 0']],sol:R`Each row adds \(d\times w\). With \(w=0\) nothing is added.`}]},
{ id:'hom-q2', kind:'question', mins:8, src:'new', q:R`<p>A frame is \[\begin{bmatrix}0&?&1&4\\1&?&0&-2\\0&?&0&7\\0&0&0&1\end{bmatrix}\]</p>`,
 parts:[{q:R`Find the missing column.`,marks:4,hint:R`\(o=a\times n\).`,scheme:[[2,'Uses the cross product (or right angles, unit length and handedness)'],[2,'(0, 0, 1)']],sol:R`\(n=(0,1,0)\), \(a=(1,0,0)\). \(o=a\times n=(1,0,0)\times(0,1,0)=(0,0,1)\). Check: \(n\times o=(0,1,0)\times(0,0,1)=(1,0,0)=a\).`},{q:'Where is the origin of the frame, and which way does its z axis point?',marks:3,scheme:[[1,'Origin (4, −2, 7)'],[2,'z axis is column a, along world x']],sol:'The origin is the last column: (4, −2, 7). The z axis is the third column, (1, 0, 0), so it points along world x.'},{q:'The matrix has 12 useful numbers. How many are independent, and why?',marks:3,scheme:[[1,'6'],[2,'3 for position, 3 for orientation; the rest follow from unit length and right angles']],sol:'Six: three for position and three for orientation. The nine orientation numbers obey six rules (three unit lengths and three right angles), leaving three.'}]},
{ id:'hom-c1', kind:'card', mins:1, q:'What does w = 0 mean in homogeneous coordinates?', a:'A direction only: a point at infinity' },
{ id:'hom-c2', kind:'card', mins:1, q:'What do the four columns of a frame matrix mean?', a:'x axis (n), y axis (o), z axis (a), then the origin position P' },
{ id:'hom-c3', kind:'card', mins:1, q:'4×4 rotation about X by α?', a:R`\(\begin{bmatrix}1&0&0&0\\0&C&-S&0\\0&S&C&0\\0&0&0&1\end{bmatrix}\)` },
{ id:'hom-c5', kind:'card', mins:1, q:'How do you invert a 3×3 rotation matrix without calculating?', a:'Transpose it: swap rows and columns' },
{ id:'hom-c6', kind:'card', mins:1, q:'How far is a frame from the origin?', a:R`\(\sqrt{P_x^2+P_y^2+P_z^2}\), using the last column (with \(w=1\))` },
{ id:'hom-c4', kind:'card', mins:1, q:R`In \(T R\,p\), what happens first?`, a:'The rotation. The matrix nearest the point acts first.' }
]},
{ id:'dh', name:'Denavit–Hartenberg (DH) matrices', marks:9, learn:75, order:4,
lesson: R`<p><b>Idea.</b> A robot arm is a chain. If you know how to step from one joint's frame to the next, you multiply the steps to find the hand. DH shows each step needs only <b>four</b> numbers, not six.</p>${figDH()}
<p><b>Attaching a frame to link \(i\):</b></p><ol><li>Put \(Z_i\) along the axis of the next joint (joint \(i+1\)): the axis it turns about or slides along.</li><li>Put \(X_i\) at right angles to \(Z_{i-1}\) and \(Z_i\), pointing away from \(Z_{i-1}\), along their common normal.</li><li>\(Y_i\) completes the right-handed set.</li></ol>
<table><tr><th></th><th>Name</th><th>Meaning</th></tr><tr><td>\(\theta\)</td><td>Joint angle</td><td>angle from \(X_{i-1}\) to \(X_i\), about \(Z_{i-1}\)</td></tr><tr><td>\(D\)</td><td>Joint offset</td><td>distance between \(X_{i-1}\) and \(X_i\), along \(Z_{i-1}\)</td></tr><tr><td>\(L\)</td><td>Link length</td><td>shortest distance between \(Z_{i-1}\) and \(Z_i\), along \(X_i\)</td></tr><tr><td>\(\alpha\)</td><td>Link twist</td><td>angle from \(Z_{i-1}\) to \(Z_i\), about \(X_i\)</td></tr></table>
<p>The variable is \(\theta\) for a revolute joint and \(D\) for a prismatic one.</p>
<p><b>Order:</b> \(A=\text{Rot}_Z(\theta)\cdot\text{Trans}(L,0,D)\cdot\text{Rot}_X(\alpha)\)</p>
\[A=\begin{bmatrix}C\theta&-S\theta C\alpha&S\theta S\alpha&L\,C\theta\\S\theta&C\theta C\alpha&-C\theta S\alpha&L\,S\theta\\0&S\alpha&C\alpha&D\\0&0&0&1\end{bmatrix}\]
<p><b>Whole robot:</b> \(T_{0,n}=A_1A_2\cdots A_n\). The last column is the hand's position. The first three columns are its orientation.</p>`,
items:[
{ id:'dh-ex1', kind:'example', mins:12, src:'new', q:R`<p>A flat two-joint arm has link lengths \(L_1\) and \(L_2\) and both joints turn about parallel Z axes. Give the DH table, both matrices and the hand position.</p>`,
 steps:[{t:R`<b>Table.</b> Parallel axes mean no twist, and the arm is flat, so no offset.<table><tr><th>Link</th><th>\(\theta\)</th><th>\(D\)</th><th>\(L\)</th><th>\(\alpha\)</th></tr><tr><td>1</td><td>\(\theta_1\)</td><td>0</td><td>\(L_1\)</td><td>0</td></tr><tr><td>2</td><td>\(\theta_2\)</td><td>0</td><td>\(L_2\)</td><td>0</td></tr></table>`},
 {t:R`<b>Matrix.</b> Put \(C\alpha=1,S\alpha=0\): \[A_i=\begin{bmatrix}C_i&-S_i&0&L_iC_i\\S_i&C_i&0&L_iS_i\\0&0&1&0\\0&0&0&1\end{bmatrix}\]`,hide:true},
 {t:R`<b>Multiply</b> \(T=A_1A_2\). Last column, top row: \(C_1(L_2C_2)-S_1(L_2S_2)+L_1C_1=L_1C_1+L_2\cos(\theta_1+\theta_2)\).`,hide:true},
 {t:R`Second row: \(L_1S_1+L_2\sin(\theta_1+\theta_2)\).`,hide:true},{t:R`<b>Check.</b> With both angles 0 the hand is at \((L_1+L_2,0)\): a straight arm. Correct.`}]},
{ id:'dh-g1', kind:'question', mins:10, src:'new',
 gen(r){const th=r.pick([0,30,45,60,90,-30,-90,120]),al=r.pick([0,90,-90]),L=r.int(1,6)/2,D=r.int(0,6)/2,c=Math.cos(rad(th)),s=Math.sin(rad(th)),ca=Math.cos(rad(al)),sa=Math.sin(rad(al)),pz=r.int(1,3);
 const x=s*sa*pz+L*c,y=-c*sa*pz+L*s,z=ca*pz+D;
 return {p:{th,al,L,D,pz},q:R`<p>One link has \(\theta=${th}°\), \(D=${D}\), \(L=${L}\), \(\alpha=${al}°\).</p>`,
 parts:[{q:'Write the DH matrix with numbers. Enter the row 1, column 3 entry.',marks:5,ans:{v:z0(s*sa),tol:0.02},scheme:[[2,'General DH matrix recalled correctly'],[2,'Sines and cosines correct'],[1,'Entry correct']],sol:R`\[\begin{bmatrix}${n2(c,3)}&${n2(-s*ca,3)}&${n2(s*sa,3)}&${n2(L*c,3)}\\${n2(s,3)}&${n2(c*ca,3)}&${n2(-c*sa,3)}&${n2(L*s,3)}\\0&${n2(sa)}&${n2(ca)}&${n2(D)}\\0&0&0&1\end{bmatrix}\]`},
 {q:R`A tool tip is at (0, 0, ${pz}) in the new frame. Find its x in the old frame.`,marks:2,ans:{v:z0(x),tol:0.02},scheme:[[1,'Multiplies by [0, 0, tip, 1]'],[1,'Correct x']],sol:R`\(x=${pz}(${n2(s*sa,3)})+${n2(L*c,3)}=${n2(x,3)}\)`},
 {q:'Its y?',marks:1,ans:{v:z0(y),tol:0.02},scheme:[[1,'Correct y']],sol:R`\(y=${pz}(${n2(-c*sa,3)})+${n2(L*s,3)}=${n2(y,3)}\)`},{q:'Its z?',marks:1,ans:{v:z0(z),tol:0.02},scheme:[[1,'Correct z']],sol:R`\(z=${pz}(${n2(ca)})+${n2(D)}=${n2(z,3)}\)`}]};},
 check(p){const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0))),q=Math.PI/180,c=Math.cos(p.th*q),s=Math.sin(p.th*q),e=Math.cos(p.al*q),f=Math.sin(p.al*q);
  const A=mul(mul([[c,-s,0,0],[s,c,0,0],[0,0,1,0],[0,0,0,1]],[[1,0,0,p.L],[0,1,0,0],[0,0,1,p.D],[0,0,0,1]]),[[1,0,0,0],[0,e,-f,0],[0,f,e,0],[0,0,0,1]]);const v=mul(A,[[0],[0],[p.pz],[1]]);return [A[0][2],v[0][0],v[1][0],v[2][0]];}},
{ id:'dh-q1', kind:'question', mins:12, src:'new', q:'<p>Answer without notes.</p>',
 parts:[{q:'Explain, in steps, how to attach a frame to a link in the DH method.',marks:4,scheme:[[2,'Z along the axis of the next joint'],[1,'X perpendicular to the previous Z, along the common normal'],[1,'Y completes the right-handed frame']],sol:R`Put \(Z_i\) along the axis of joint \(i+1\) (its turning or sliding axis). Put \(X_i\) along the common normal between \(Z_{i-1}\) and \(Z_i\), pointing away from \(Z_{i-1}\). \(Y_i\) is at right angles to both, giving a right-handed frame.`},
 {q:R`Name and define \(\theta\), \(D\), \(L\) and \(\alpha\). Which belong to the joint and which to the link?`,marks:6,scheme:[[4,'One mark for each correct name and definition'],[1,'Joint: θ and D'],[1,'Link: L and α']],sol:R`\(\theta\): joint angle between \(X_{i-1}\) and \(X_i\). \(D\): joint offset, the distance between \(X_{i-1}\) and \(X_i\) along Z. \(L\): link length, the common normal distance between the Z axes. \(\alpha\): link twist, the angle between the Z axes. \(\theta,D\) belong to the joint. \(L,\alpha\) belong to the link.`},
 {q:'Write the three matrices and the order in which they are multiplied.',marks:6,scheme:[[2,'Rotation about Z by θ'],[1,'Translation (L, 0, D)'],[2,'Rotation about X by α'],[1,'Order RotZ, Trans, RotX']],sol:R`\[\begin{bmatrix}C\theta&-S\theta&0&0\\S\theta&C\theta&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix}\begin{bmatrix}1&0&0&L\\0&1&0&0\\0&0&1&D\\0&0&0&1\end{bmatrix}\begin{bmatrix}1&0&0&0\\0&C\alpha&-S\alpha&0\\0&S\alpha&C\alpha&0\\0&0&0&1\end{bmatrix}\] multiplied in that order, left to right.`},
 {q:'Why are four numbers enough, when a free body needs six?',marks:2,scheme:[[2,'Neighbouring links are joined, and the frame rules (X meets and is perpendicular to the previous Z) fix the other two']],sol:'The links are joined, and the rules for choosing the axes force X to cross and be at right angles to the previous Z. That fixes two of the six numbers.'}]},
{ id:'dh-q2', kind:'question', mins:14, src:'new', q:R`<p>A SCARA robot slides vertically by \(z\), then has two parallel vertical hinges with angles \(\theta_1,\theta_2\) and link lengths \(L_1,L_2\).</p>`,
 parts:[{q:'Write a DH table. Ignore any tool.',marks:6,scheme:[[2,'Row 1: D = z, others 0'],[2,'Row 2: θ₁ and L₁'],[2,'Row 3: θ₂ and L₂, all twists 0']],sol:R`<table><tr><th>Link</th><th>\(\theta\)</th><th>\(D\)</th><th>\(L\)</th><th>\(\alpha\)</th></tr><tr><td>1</td><td>0</td><td>\(z\)</td><td>0</td><td>0</td></tr><tr><td>2</td><td>\(\theta_1\)</td><td>0</td><td>\(L_1\)</td><td>0</td></tr><tr><td>3</td><td>\(\theta_2\)</td><td>0</td><td>\(L_2\)</td><td>0</td></tr></table> The assignment sheet uses a 90° twist in the last row. That only turns the last frame and does not change the position.`},
 {q:R`Find the hand position for \(z=0.3\), \(\theta_1=30°\), \(\theta_2=60°\), \(L_1=0.5\), \(L_2=0.4\) (metres).`,marks:5,scheme:[[2,'Adds the angles for link 2'],[1,'x = 0.433'],[1,'y = 0.65'],[1,'z = 0.3']],sol:R`\(x=0.5\cos30°+0.4\cos90°=0.433\). \(y=0.5\sin30°+0.4\sin90°=0.65\). \(z=0.3\).`},
 {q:'Explain how DH matrices give the hand position for a six-joint robot.',marks:3,scheme:[[1,'One DH matrix per joint and link'],[1,'Multiply in order from base to hand'],[1,'Last column is position, first three are orientation']],sol:R`Fill a table row for each link, turn each row into a DH matrix, and multiply: \(T_{0,6}=A_1A_2A_3A_4A_5A_6\). The last column gives the hand's position and the first three columns its orientation.`}]},
{ id:'dh-c1', kind:'card', mins:2, q:'Write the DH matrix.', a:R`\(\begin{bmatrix}C\theta&-S\theta C\alpha&S\theta S\alpha&LC\theta\\S\theta&C\theta C\alpha&-C\theta S\alpha&LS\theta\\0&S\alpha&C\alpha&D\\0&0&0&1\end{bmatrix}\)` },
{ id:'dh-c2', kind:'card', mins:1, q:'Order of the DH transforms?', a:R`Rotate about Z by \(\theta\), translate \((L,0,D)\), rotate about X by \(\alpha\)` },
{ id:'dh-c3', kind:'card', mins:1, q:'Memory aid: which DH parameters are measured between Z axes, and which between X axes?', a:R`“Lazy paradox”: L, α, Z and then D, θ, X. \(L\) and \(\alpha\) are measured between the Z axes. \(D\) and \(\theta\) are measured between the X axes.` },
{ id:'dh-c4', kind:'card', mins:1, q:'Which DH parameter is the variable for a revolute joint? A prismatic joint?', a:R`Revolute: \(\theta\). Prismatic: \(D\).` },
{ id:'dh-c5', kind:'card', mins:1, q:R`Hand of a flat two-link arm?`, a:R`\(x=L_1\cos\theta_1+L_2\cos(\theta_1+\theta_2)\), \(y=L_1\sin\theta_1+L_2\sin(\theta_1+\theta_2)\)` }
]},
{ id:'arm-geometry', name:'Two-link arm: position, reverse, clearance', marks:7, learn:50, order:5,
lesson: R`<p>A <b>2R arm</b> has two links and two hinges. \(\theta_1\) is measured from the x axis. \(\theta_2\) is measured from the <b>straight-on direction of link 1</b>. Anticlockwise is positive.</p>${figArm(35,40,2,1.6)}
<p><b>Forward kinematics</b> (angles to position):</p>
<p>Elbow \(A=(L_1\cos\theta_1,\;L_1\sin\theta_1)\)</p>
<p>Hand \(B=(L_1\cos\theta_1+L_2\cos(\theta_1+\theta_2),\;L_1\sin\theta_1+L_2\sin(\theta_1+\theta_2))\)</p>
<p><b>Read the figure first.</b> If \(\theta_2\) is drawn clockwise, it is negative. Work out the direction of link 2 from the x axis, then use that angle.</p>
<p><b>Inverse kinematics</b> (position to angles), with \(c^2=x^2+y^2\):</p>
\[\cos\theta_2=\frac{c^2-L_1^2-L_2^2}{2L_1L_2}\] \[\theta_1=\text{angle of }(x,y)-\text{angle of }(L_1+L_2\cos\theta_2,\;L_2\sin\theta_2)\]
<p>There are usually two answers (elbow up and elbow down). If \(\cos\theta_2\) is outside −1 to 1, the point cannot be reached. The first formula is the cosine rule on the triangle made by the two links.</p>
<p><b>Collision by union of spheres.</b> Cover the robot with spheres of radius \(R\) centred along its links. Clearance is \[d=\text{distance from the nearest centre to the obstacle}-R\] (also subtract the obstacle's own sphere radius if it has one). \(d>0\): safe. \(d=0\): touching. \(d\lt 0\): inside.</p>
<p>For a flat surface, only one coordinate matters. Wall on the right: use the largest x. Ceiling: use the largest y. The nearest centre decides, and the gap must be more than \(R\).</p>`,
items:[
{ id:'arm-ex1', kind:'example', mins:8, src:'new', q:R`<p>\(L_1=2\), \(L_2=1.5\), \(\theta_1=20°\). Link 2 is bent 100° <b>anticlockwise</b> from link 1. A machine guard forms a wall to the right at \(x=w\). Spheres have radius 0.3. Find A, B and the smallest safe \(w\).</p>${figArm(20,100,2,1.5,{w:2.6,oy:200})}`,
 steps:[{t:R`\(A=(2\cos20°,2\sin20°)=(1.879,\;0.684)\).`},{t:R`Anticlockwise means \(\theta_2=+100°\). Link 2 points at \(20°+100°=120°\).`,hide:true},{t:R`\(B=(1.879+1.5\cos120°,\;0.684+1.5\sin120°)=(1.129,\;1.983)\).`,hide:true},{t:R`For a wall on the right, compare the <b>x</b> values. The elbow is furthest right: 1.879.`,hide:true},{t:R`\(w_{min}=1.879+0.3=2.179\). At exactly this distance the sphere touches, so \(w\) must be more than 2.18.`}]},
{ id:'arm-g1', kind:'question', mins:8, src:'new',
 gen(r){const L1=r.int(2,5)/2,L2=r.int(2,5)/2,t1=r.pick([30,45,60,75,100,120,135,150]),t2=r.pick([-120,-90,-60,-45,-30,30,45,60]),R0=r.pick([0.1,0.2,0.25,0.4]);const ax=L1*Math.cos(rad(t1)),ay=L1*Math.sin(rad(t1)),bx_=ax+L2*Math.cos(rad(t1+t2)),by=ay+L2*Math.sin(rad(t1+t2)),far=Math.max(0,ax,bx_),who=far===0?'base':bx_>ax?'hand':'elbow';
 return {p:{L1,L2,t1,t2,R0},q:R`<p>\(L_1=${L1}\), \(L_2=${L2}\), \(\theta_1=${t1}°\). Link 2 is bent ${Math.abs(t2)}° ${t2>0?'anticlockwise':'clockwise'} from the direction of link 1. The base is at the origin. A wall to the right is at \(x=w\). Collision spheres of radius ${R0} cover the whole arm, from base to hand.</p>${figArm(t1,t2,L1,L2,{s:36,ox:150,oy:200})}`,
 parts:[{q:'Elbow x?',marks:1,ans:{v:z0(ax),tol:0.02},scheme:[[1,'L₁cosθ₁']],sol:`${L1} cos ${t1}° = ${n2(ax,3)}`},{q:'Elbow y?',marks:1,ans:{v:ay,tol:0.02},scheme:[[1,'L₁sinθ₁']],sol:`${L1} sin ${t1}° = ${n2(ay,3)}`},
 {q:'Hand x?',marks:2,ans:{v:z0(bx_),tol:0.02},scheme:[[1,'Correct direction of link 2'],[1,'Correct x']],sol:R`Link 2 points at \(${t1}${t2<0?t2:'+'+t2}=${t1+t2}°\). \(x=${n2(ax,3)}+${L2}\cos(${t1+t2}°)=${n2(bx_,3)}\)`},{q:'Hand y?',marks:2,ans:{v:z0(by),tol:0.02},scheme:[[1,'Same direction used'],[1,'Correct y']],sol:R`\(y=${n2(ay,3)}+${L2}\sin(${t1+t2}°)=${n2(by,3)}\)`},
 {q:'Smallest w that avoids a collision?',marks:3,hint:'Which point of the arm is furthest right? Do not forget the base.',ans:{v:far+R0,tol:0.02},scheme:[[1,'Picks the point furthest right'],[1,'Adds the sphere radius'],[1,'Correct value']],sol:`The point furthest right is the ${who}, at x = ${n2(far,3)}. w = ${n2(far,3)} + ${R0} = ${n2(far+R0,3)}. It must be more than this to be clear.`}]};},
 check(p){const q=Math.PI/180,rot=(v,a)=>[v[0]*Math.cos(a)-v[1]*Math.sin(a),v[0]*Math.sin(a)+v[1]*Math.cos(a)];const w=rot([p.L2,0],p.t2*q);const B=rot([p.L1+w[0],w[1]],p.t1*q),A=rot([p.L1,0],p.t1*q);const z=v=>Math.abs(v)<1e-9?0:v;return [z(A[0]),z(A[1]),z(B[0]),z(B[1]),Math.max(0,A[0],B[0])+p.R0];}},
{ id:'arm-g2', kind:'question', mins:9, src:'new',
 gen(r){const L1=r.int(2,5),L2=r.int(2,5),t2=r.pick([40,50,60,70,80,100,110]),t1=r.pick([10,20,30,40,50]);const x=Math.round((L1*Math.cos(rad(t1))+L2*Math.cos(rad(t1+t2)))*100)/100,y=Math.round((L1*Math.sin(rad(t1))+L2*Math.sin(rad(t1+t2)))*100)/100;
 const c2=(x*x+y*y-L1*L1-L2*L2)/(2*L1*L2),T2=Math.acos(c2),T1=Math.atan2(y,x)-Math.atan2(L2*Math.sin(T2),L1+L2*Math.cos(T2));
 return {p:{L1,L2,x,y},q:R`<p>\(L_1=${L1}\), \(L_2=${L2}\). The hand must reach (${x}, ${y}). Use the solution with positive \(\theta_2\).</p>`,
 parts:[{q:R`Find \(\theta_2\) in degrees.`,marks:3,ans:{v:T2/rad(1),tol:0.02},scheme:[[1,'Finds x² + y²'],[1,'Correct cosine'],[1,'Correct angle']],sol:R`\(c^2=${n2(x*x+y*y,3)}\). \(\cos\theta_2=\frac{${n2(x*x+y*y,3)}-${L1*L1}-${L2*L2}}{${2*L1*L2}}=${n2(c2,3)}\), so \(\theta_2=${n2(T2/rad(1),1)}°\).`},
 {q:R`Find \(\theta_1\) in degrees.`,marks:4,ans:{v:T1/rad(1),tol:0.03},scheme:[[1,'Angle of the target'],[2,'Angle between link 1 and the target line'],[1,'Correct difference']],sol:R`Target angle ${n2(Math.atan2(y,x)/rad(1),1)}°. The triangle adds ${n2(Math.atan2(L2*Math.sin(T2),L1+L2*Math.cos(T2))/rad(1),1)}°. \(\theta_1=${n2(T1/rad(1),1)}°\).`}]};},
 check(p){const c=Math.hypot(p.x,p.y),q=180/Math.PI;const E=Math.acos((p.L1**2+p.L2**2-c*c)/(2*p.L1*p.L2)),B=Math.acos((p.L1**2+c*c-p.L2**2)/(2*p.L1*c));return [180-E*q,(Math.asin(p.y/c)-B)*q].map((v,i)=>i&&p.x<0?(Math.PI-Math.asin(p.y/c)-B)*q:v);}},
{ id:'arm-q1', kind:'question', mins:9, src:'new', q:R`<p>An arm has \(L_1=1.2\) and \(L_2=0.9\).</p>`,
 parts:[{q:'What shape is the region the hand can reach, if the joints turn freely?',marks:3,scheme:[[1,'A ring (annulus) centred on the base'],[1,'Outer radius 2.1'],[1,'Inner radius 0.3']],sol:R`A ring. The outer radius is \(L_1+L_2=2.1\) and the inner radius is \(L_1-L_2=0.3\).`},{q:'Can it reach (1.8, 1.2)? Show why using the inverse equation.',marks:3,scheme:[[1,'c² = 4.68'],[1,'cosθ₂ = 1.125'],[1,'More than 1, so no']],sol:R`\(c^2=3.24+1.44=4.68\). \(\cos\theta_2=(4.68-1.44-0.81)/2.16=1.125>1\), so it is out of reach. (Distance 2.163 is more than 2.1.)`},{q:'A target inside the ring has two solutions. How should a planner choose?',marks:2,scheme:[[2,'Compare collisions, joint limits and how far the joints must move']],sol:'Choose the one that avoids obstacles, stays inside the joint limits and needs the smaller or smoother movement from where the arm is now.'}]},
{ id:'arm-c1', kind:'card', mins:1, q:R`What is \(\theta_2\) measured from?`, a:'The straight-on direction of link 1, not the x axis' },
{ id:'arm-c2', kind:'card', mins:1, q:R`Inverse kinematics: formula for \(\cos\theta_2\)?`, a:R`\(\dfrac{x^2+y^2-L_1^2-L_2^2}{2L_1L_2}\)` },
{ id:'arm-c3', kind:'card', mins:1, q:'Union of spheres: how is clearance found?', a:'Smallest distance between a robot sphere centre and an obstacle centre, minus the two radii. Positive safe, zero touching, negative inside.' }
]},
{ id:'diff-drive', name:'Differential drive', marks:8, learn:45, order:6,
lesson: R`<p>A <b>differential drive</b> robot has two wheels driven separately, side by side, and a castor for balance. It steers by turning them at different speeds.</p>${figDiff()}
<p>\(r\) = wheel radius. \(l\) = distance from the centre to each wheel, so the wheels are \(2l\) apart. \(\dot\varphi_1,\dot\varphi_2\) = wheel speeds in rad/s.</p>
<p><b>Two rules for a wheel.</b> Rolling: ground speed \(=r\dot\varphi\). Sliding: it cannot move sideways, so \(\dot y_R=0\).</p>
<p><b>Derivation.</b> Turn only wheel 1. It moves at \(r\dot\varphi_1\) while wheel 2 stays still. The centre is halfway between them, so it moves at half that speed: \(r\dot\varphi_1/2\). The robot pivots about wheel 2 at distance \(2l\), so it turns at \(r\dot\varphi_1/2l\). Wheel 2 gives the same speed but the opposite turn. Add the two:</p>
\[\dot x_R=\frac{r(\dot\varphi_1+\dot\varphi_2)}{2}\qquad \dot y_R=0\qquad \dot\theta=\frac{r(\dot\varphi_1-\dot\varphi_2)}{2l}\]
<p>With wheel 1 on the right, positive \(\dot\theta\) is anticlockwise. If a question labels the wheels the other way, the sign changes: check by asking which way the robot turns if only that wheel goes forward.</p>
<p><b>Backwards</b> (wanted motion to wheel speeds): \[\dot\varphi_1=\frac{\dot x_R+l\dot\theta}{r}\qquad \dot\varphi_2=\frac{\dot x_R-l\dot\theta}{r}\]</p>
<p><b>In the world:</b> the robot faces angle \(\theta\), so \(\dot x_I=\dot x_R\cos\theta\) and \(\dot y_I=\dot x_R\sin\theta\).</p>
<p><b>Turning circle radius</b> \(=\dot x_R/\dot\theta\). Equal speeds: straight. Equal and opposite: spins on the spot.</p>`,
items:[
{ id:'dd-ex1', kind:'example', mins:7, src:'new', q:R`<p>\(r=0.1\) m, \(l=0.2\) m. The right wheel turns at 6 rad/s and the left at 2 rad/s. The robot faces \(\theta=90°\). Describe its motion.</p>`,
 steps:[{t:R`Speed: \(\dot x_R=0.1(6+2)/2=0.4\) m/s forwards.`},{t:R`Turn: \(\dot\theta=0.1(6-2)/0.4=1\) rad/s, anticlockwise.`,hide:true},{t:R`World: \(\dot x_I=0.4\cos90°=0\), \(\dot y_I=0.4\sin90°=0.4\) m/s.`,hide:true},{t:R`Path: a circle of radius \(0.4/1=0.4\) m, with its centre to the left. <b>Check:</b> the faster right wheel is on the outside, so it curves left. Correct.`,hide:true}]},
{ id:'dd-g1', kind:'question', mins:6, src:'new',
 gen(r){const rr=r.pick([0.05,0.1,0.2,0.25,0.3]),l=r.pick([0.1,0.15,0.2,0.4,0.5]);let a,b;do{a=r.int(-6,9);b=r.int(-6,9);}while(a===b||a===-b);const v=rr*(a+b)/2,w=rr*(a-b)/(2*l);
 return {p:{rr,l,a,b},q:R`<p>A differential drive robot has wheel radius ${rr} m and wheels ${n2(2*l)} m apart. The right wheel turns at ${a} rad/s and the left at ${b} rad/s.</p>`,
 parts:[{q:'Forward speed in m/s? (Negative means backwards.)',marks:3,ans:{v,tol:0.02,unit:'m/s'},scheme:[[2,'Correct formula'],[1,'Correct value']],sol:R`\(${rr}(${a}+(${b}))/2=${n2(v,4)}\) m/s`},{q:'Turning rate in rad/s? (Anticlockwise positive.)',marks:3,ans:{v:w,tol:0.02,unit:'rad/s'},scheme:[[1,'Uses the full wheel separation'],[1,'Right minus left'],[1,'Correct value']],sol:R`\(${rr}(${a}-(${b}))/${n2(2*l)}=${n2(w,4)}\) rad/s`},{q:'Radius of the circle the centre follows, in metres (positive)?',marks:2,ans:{v:Math.abs(v/w),tol:0.02,unit:'m'},scheme:[[1,'Speed divided by turning rate'],[1,'Correct value']],sol:`${n2(Math.abs(v),4)} / ${n2(Math.abs(w),4)} = ${n2(Math.abs(v/w),3)} m`}]};},
 check(p){const vr=p.rr*p.a,vl=p.rr*p.b,W=2*p.l;const w=(vr-vl)/W;const d=vl/w;const R1=d+p.l;return [w*R1,w,Math.abs(R1)];}},
{ id:'dd-g2', kind:'question', mins:6, src:'new',
 gen(r){const rr=r.pick([0.05,0.1,0.2,0.25]),l=r.pick([0.1,0.2,0.25,0.3]),v=r.pick([0,0.2,0.5,1]),w=r.pick([-2,-1,-0.5,0.5,1,1.5]);const a=(v+l*w)/rr,b=(v-l*w)/rr;
 return {p:{rr,l,v,w},q:R`<p>Wheel radius ${rr} m, wheels ${n2(2*l)} m apart. The robot must ${v?`move forward at ${v} m/s while turning`:'turn on the spot'} ${w>0?'anticlockwise':'clockwise'} at ${Math.abs(w)} rad/s.</p>`,
 parts:[{q:'Speed of the right wheel in rad/s?',marks:3,ans:{v:z0(a),tol:0.02,unit:'rad/s'},scheme:[[1,'Sets up both equations'],[1,'Solves for the right wheel'],[1,'Correct value and sign']],sol:R`\((${v}+${l}(${w}))/${rr}=${n2(a,3)}\)`},{q:'Speed of the left wheel in rad/s?',marks:3,ans:{v:z0(b),tol:0.02,unit:'rad/s'},scheme:[[2,'Solves for the left wheel'],[1,'Correct value and sign']],sol:R`\((${v}-${l}(${w}))/${rr}=${n2(b,3)}\)`}]};},
 check(p){const S=2*p.v/p.rr,D=2*p.l*p.w/p.rr;const z=x=>Math.abs(x)<1e-9?0:x;return [z((S+D)/2),z((S-D)/2)];}},
{ id:'dd-g3', kind:'question', mins:6, src:'new, same skill as Quiz 8',
 gen(r){const deg=r.pick([30,45,60,120,135,150,-30,-60]),a=r.int(1,5),b=r.pick([0,0,1,2,-2]),w=r.int(-3,4),inv=r.pick([false,true]),c=Math.cos(rad(deg)),s=Math.sin(rad(deg));const x=inv?a*c+b*s:a*c-b*s,y=inv?-a*s+b*c:a*s+b*c;
 return {p:{deg,a,b,w,inv},q:R`<p>The robot frame is turned ${deg}° from the world frame. The velocity in the ${inv?'world':'robot'} frame is \([${a},\;${b},\;${w}]^T\) (x, y, turning rate). Find it in the ${inv?'robot':'world'} frame.</p>`,
 parts:[{q:'x component?',marks:2,ans:{v:z0(x),tol:0.02},scheme:[[1,'Correct matrix (check which way you are going)'],[1,'Correct value']],sol:inv?R`\(${a}\cos(${deg}°)+(${b})\sin(${deg}°)=${n2(x,3)}\)`:R`\(${a}\cos(${deg}°)-(${b})\sin(${deg}°)=${n2(x,3)}\)`},{q:'y component?',marks:2,ans:{v:z0(y),tol:0.02},scheme:[[1,'Second row'],[1,'Correct value']],sol:inv?R`\(-${a}\sin(${deg}°)+(${b})\cos(${deg}°)=${n2(y,3)}\)`:R`\(${a}\sin(${deg}°)+(${b})\cos(${deg}°)=${n2(y,3)}\)`},{q:'Turning rate?',marks:1,ans:{v:w,tol:0},scheme:[[1,'Unchanged']],sol:`${w}. Both frames share the same vertical axis, so it does not change.`}]};},
 check(p){const q=Math.PI/180,m=Math.hypot(p.a,p.b),t=Math.atan2(p.b,p.a)+(p.inv?-1:1)*p.deg*q,z=v=>Math.abs(v)<1e-9?0:v;return [z(m*Math.cos(t)),z(m*Math.sin(t)),p.w];}},
{ id:'dd-q1', kind:'question', mins:12, src:'new', q:R`<p>Answer without notes.</p>`,
 parts:[{q:'State the rolling and sliding constraints for a wheel.',marks:3,scheme:[[2,'Rolling: ground speed = radius × angular speed'],[1,'Sliding: no sideways speed']],sol:R`Rolling: \(\dot x=r\dot\varphi\). Sliding: \(\dot y=0\), the wheel cannot slip sideways.`},{q:'Derive the forward speed and turning rate of a differential drive robot. Explain each step.',marks:9,scheme:[[2,'Wheel 1 alone: wheel moves at rφ̇₁, centre at half that'],[2,'Wheel 1 alone: pivots about wheel 2, turning at rφ̇₁/2l'],[2,'Wheel 2 gives the same speed and the opposite turn'],[1,'No sideways speed'],[2,'Adds them to the final equations']],sol:R`Turn wheel 1 only. Its contact moves at \(r\dot\varphi_1\) and wheel 2 is still, so the robot pivots about wheel 2: \(2l\dot\theta=r\dot\varphi_1\). The centre is halfway, so it moves at \(r\dot\varphi_1/2\). Turn wheel 2 only: the centre moves at \(r\dot\varphi_2/2\) and it turns the other way, \(-r\dot\varphi_2/2l\). Neither wheel slides, so \(\dot y_R=0\). Adding: \(\dot x_R=r(\dot\varphi_1+\dot\varphi_2)/2\), \(\dot\theta=r(\dot\varphi_1-\dot\varphi_2)/2l\).`}]},
{ id:'dd-c1', kind:'card', mins:1, q:'Differential drive: forward speed?', a:R`\(\dot x_R=\dfrac{r(\dot\varphi_1+\dot\varphi_2)}{2}\)` },
{ id:'dd-c2', kind:'card', mins:1, q:'Differential drive: turning rate?', a:R`\(\dot\theta=\dfrac{r(\dot\varphi_1-\dot\varphi_2)}{2l}\), wheel 1 on the right, anticlockwise positive` },
{ id:'dd-c3', kind:'card', mins:1, q:'Wheel speeds for a wanted motion?', a:R`\(\dot\varphi_1=(\dot x_R+l\dot\theta)/r\), \(\dot\varphi_2=(\dot x_R-l\dot\theta)/r\)` },
{ id:'dd-c4', kind:'card', mins:1, q:R`Matrix that turns world velocity into robot-frame velocity?`, a:R`\(\begin{bmatrix}\cos\theta&\sin\theta&0\\-\sin\theta&\cos\theta&0\\0&0&1\end{bmatrix}\)` }
]},
{ id:'legs', name:'Legs, wheels and stability', marks:7, learn:40, order:7,
lesson: R`<p><b>Locomotion</b> is how a mobile robot moves itself through the world.</p>
<table><tr><th></th><th>Wheels</th><th>Legs</th></tr><tr><td>Good</td><td>simple mechanism; very efficient on flat ground (10 to 100 times better than legs); balance is usually easy</td><td>cope with rough ground, steps and gaps</td></tr><tr><td>Bad</td><td>poor on rough ground, stairs and gaps; cannot step over things</td><td>many joints, so complex, heavy, hard to control; use more power</td></tr><tr><td>Use</td><td>warehouse, vacuum cleaner</td><td>disaster site, forest</td></tr></table>
<p>A leg needs at least 2 DOF. Three is more common. A fourth adds an ankle. More DOF gives more gaits and terrains but more weight, power and control effort.</p>
<p><b>Static stability:</b> the centre of gravity (COG) stays above the area inside the feet on the ground. It would not fall if frozen. This needs at least three feet down, so walking needs at least four legs. <b>Dynamic stability:</b> it must keep moving to stay up. It needs fast control and can use fewer feet, like human running.</p>

${figFeet([1,2,3],[66,66])}
<p><b>Foot-fall notation.</b> A comma means one after another. A hyphen means together. (1,2,3,4): lift one leg at a time, so three feet are always down. (1-4,2-3): legs move in pairs, so only two feet are down.</p>
<p>With four legs, only one-at-a-time sequences can be statically stable, and only if the robot shifts its COG inside the triangle of the three feet. There are 26 possible sequences for four legs and 6 of these are stable.</p>
<p>(1,2-3,4) fails while legs 2 and 3 are both lifted.</p>`,
items:[
{ id:'leg-ex1', kind:'example', mins:7, src:'new', q:'<p>A six-legged robot uses the sequence (1-3-5, 2-4-6). Explain the notation and decide whether it can be statically stable.</p>',
 steps:[{t:'Hyphens mean together: legs 1, 3 and 5 lift at the same time.'},{t:'The comma means next: then legs 2, 4 and 6 lift together. Then it repeats.',hide:true},{t:'Count the feet on the ground: three at every moment.',hide:true},{t:'It can be statically stable, provided the COG stays inside the triangle of the three feet that are down. Static stability also needs the feet to be spread out: here two on one side and one on the other.',hide:true}]},
{ id:'leg-q1', kind:'question', mins:9, src:'new', q:'<p>A four-legged robot can use (1,4,2,3), (1,3-4,2) or (1-3,2-4).</p>',
 parts:[{q:'Explain what each sequence means.',marks:6,scheme:[[2,'First: one leg at a time in that order'],[2,'Second: leg 1, then legs 3 and 4 together, then leg 2'],[2,'Third: legs 1 and 3 together, then 2 and 4 together']],sol:'(1,4,2,3): leg 1, then 4, then 2, then 3, one at a time. (1,3-4,2): leg 1, then legs 3 and 4 together, then leg 2. (1-3,2-4): legs 1 and 3 together, then legs 2 and 4 together.'},{q:'Which can be statically stable? Say what else is needed.',marks:5,scheme:[[1,'Only the first'],[2,'It keeps three feet down all the time'],[1,'The others drop to two feet at some moment'],[1,'COG must be shifted inside the support triangle']],sol:'Only (1,4,2,3), because three feet are always on the ground. The other two have moments with only two feet down, which gives a line and not an area. The robot must also shift its centre of gravity into the triangle of the three feet before each lift.'}]},
{ id:'leg-q2', kind:'question', mins:10, src:'new', q:'<p>A company needs a robot to inspect a chemical plant with stairs, grated floors and pipes on the ground. Another robot will carry boxes on the smooth floor next door.</p>',
 parts:[{q:'Recommend legs or wheels for each. Give two reasons and one drawback each time.',marks:8,scheme:[[1,'Inspection: legs'],[2,'Two reasons: stairs, stepping over pipes, uneven ground'],[1,'Drawback: complex, heavy, power, control'],[1,'Boxes: wheels'],[2,'Two reasons: efficient on flat floor, simple, balance easy'],[1,'Drawback: cannot use stairs or cross gaps']],sol:'Inspection: legs. They can climb stairs and step over pipes, and they need only separate footholds on uneven floor. The drawback is mechanical complexity, with more weight, power use and control effort. Boxes: wheels. They are far more efficient on a flat floor and simple to build and control, with little balance trouble. The drawback is that they cannot deal with stairs or gaps.'},{q:'Explain static and dynamic stability, with an example of each.',marks:4,scheme:[[2,'Static: COG over the area between the feet, stable at every moment, with an example'],[2,'Dynamic: must keep moving, fast control, with an example']],sol:'Static: the centre of gravity stays over the support area, so it stands even if it stops at any moment. Example: a four-legged robot lifting one leg at a time. Dynamic: it stays up only by moving and correcting quickly. Example: a one-legged hopper or a running biped.'}]},
{ id:'leg-q3', kind:'question', mins:6, src:'new', q:'<p>List sequences for three legs.</p>',
 parts:[{q:'How many different repeating foot-fall sequences are there for three legs? List them.',marks:4,ans:{v:6,tol:0},hint:'All together, one then two, or one at a time. A repeating sequence can start anywhere.',scheme:[[1,'(1-2-3)'],[2,'(1,2-3), (2,1-3), (3,1-2)'],[1,'(1,2,3) and (1,3,2)']],sol:'Six: (1-2-3); (1,2-3), (2,1-3), (3,1-2); (1,2,3), (1,3,2).'},{q:'Is any of them statically stable? Why?',marks:2,scheme:[[2,'No: lifting any leg leaves at most two feet down']],sol:'No. Lifting even one leg leaves two feet, which give no support area (unless the feet are very large).'}]},
{ id:'leg-c1', kind:'card', mins:1, q:'Comma and hyphen in foot-fall notation?', a:'Comma: one after another. Hyphen: at the same time.' },
{ id:'leg-c2', kind:'card', mins:1, q:'Static stability?', a:'COG stays over the area inside the feet that are down. At least three feet down at all times.' },
{ id:'leg-c3', kind:'card', mins:1, q:'Dynamic stability?', a:'The robot must keep moving to stay up. Needs fast control. Fewer than three feet can be down.' },
{ id:'leg-c4', kind:'card', mins:1, q:'How many sequences for four legs, and how many can be statically stable?', a:'26, and 6 of them' },
{ id:'leg-c5', kind:'card', mins:1, q:'Two advantages of wheels? Two of legs?', a:'Wheels: simple; very efficient on flat ground. Legs: rough terrain; crossing gaps and steps.' }
]},
{ id:'steer', name:'Manoeuvrability of wheeled robots', marks:2, learn:25, order:20,
lesson: R`<p><b>Manoeuvrability</b> is the ways a robot can move. <b>Controllability</b> is how easy it is to control. More of one usually means less of the other.</p>
<p>Each fixed or steered wheel cannot slide sideways, so the robot must turn about a point on the line through that wheel's axle. The point where all these lines meet is the <b>instantaneous centre of rotation (ICR)</b>.</p>
<ul><li>Differential drive: both axles share one line, so the ICR can be anywhere on that line.</li><li>Bicycle or car: the front and rear axle lines cross at one point.</li></ul>
<p><b>Degree of mobility</b> \(\delta_m=3-\text{rank}\,C_1\). The rank is the number of independent no-sideways-slip rules. It is what you can change at once using wheel speeds.</p>
<p><b>Degree of steerability</b> \(\delta_s\): how many wheels can be steered independently.</p>
<p><b>Degree of manoeuvrability</b> \(\delta_M=\delta_m+\delta_s\).</p>
<table><tr><th>Robot</th><th>Rank</th><th>\(\delta_m\)</th><th>\(\delta_s\)</th><th>\(\delta_M\)</th></tr><tr><td>Differential drive</td><td>1</td><td>2</td><td>0</td><td>2</td></tr><tr><td>Bicycle</td><td>2</td><td>1</td><td>1</td><td>2</td></tr><tr><td>Car (Ackerman)</td><td>2</td><td>1</td><td>1</td><td>2</td></tr><tr><td>All omni wheels</td><td>0</td><td>3</td><td>0</td><td>3</td></tr></table>
<p>A car steers two wheels, but they are linked, so they count once. Castors and omni wheels add no rule.</p>
<p>At least two wheels are needed. More than three need suspension to keep them all on the ground.</p>`,
items:[
{ id:'st-ex1', kind:'example', mins:6, src:'new', q:'<p>A robot has one steered driving wheel at the front and two fixed wheels on one rear axle. Find its three degrees.</p>',
 steps:[{t:'The two rear wheels share an axle line, so they give one independent rule.'},{t:R`The steered front wheel gives another. Rank 2, so \(\delta_m=3-2=1\).`,hide:true},{t:R`One steered wheel: \(\delta_s=1\).`,hide:true},{t:R`\(\delta_M=1+1=2\), the same as a car.`,hide:true}]},
{ id:'st-q1', kind:'question', mins:7, src:'new', q:'<p>Compare a differential drive robot and a car.</p>',
 parts:[{q:'Give the degrees of mobility, steerability and manoeuvrability of each.',marks:6,scheme:[[3,'Differential drive 2, 0, 2'],[3,'Car 1, 1, 2']],sol:'Differential drive: 2, 0, 2. Car: 1, 1, 2.'},{q:'Use the ICR to explain why only one can turn on the spot.',marks:4,scheme:[[1,'ICR is where the axle lines meet'],[2,'Differential drive: ICR can be at its centre'],[1,'Car: limited steering angle keeps the ICR outside the car']],sol:'The robot turns about its ICR. The differential drive ICR can be anywhere on the shared axle line, including the midpoint between the wheels, so it can spin on the spot. A car\'s ICR is where the front and rear axle lines cross. The limited steering angle keeps this point outside the car.'}]},
{ id:'st-q2', kind:'question', mins:5, src:'new', q:'<p>A robot has three omni wheels.</p>', parts:[{q:'State its degree of manoeuvrability and what that means. Give one disadvantage.',marks:4,scheme:[[1,'3'],[2,'It can move in x, y and turn at once, in any combination'],[1,'More difficult to control, or less grip and accuracy']],sol:'It is 3 (mobility 3, steerability 0). It can move in any direction and turn at the same time. The price is harder control, because the wheel speeds must be coordinated.'}]},
{ id:'st-q3', kind:'question', mins:5, src:'new', q:'<p>A robot has two wheels that are steered <b>independently</b>.</p>', parts:[{q:'Find its three degrees.',marks:4,scheme:[[1,'Rank 2'],[1,'Mobility 1'],[1,'Steerability 2'],[1,'Manoeuvrability 3']],sol:R`The two wheels give two independent rules, so rank 2 and \(\delta_m=1\). Two independent steering inputs give \(\delta_s=2\). \(\delta_M=3\).`}]},
{ id:'st-c4', kind:'card', mins:1, q:'A car parallel parks in two arcs. What changes between them?', a:'The steering is reversed, so the ICR moves to the other side of the car. It is always on the line of the rear axle.' },
{ id:'st-c1', kind:'card', mins:1, q:'What is the ICR?', a:'Instantaneous centre of rotation: the point where all the wheel axle lines meet and about which the robot turns' },
{ id:'st-c2', kind:'card', mins:1, q:'Degree of manoeuvrability?', a:R`\(\delta_M=\delta_m+\delta_s\), with \(\delta_m=3-\text{rank}\,C_1\)` },
{ id:'st-c3', kind:'card', mins:1, q:'Mobility, steerability and manoeuvrability of a differential drive robot and a car?', a:'Differential drive 2, 0, 2. Car 1, 1, 2.' }
]},
{ id:'planning', name:'Motion planning ideas and planners', marks:7, learn:55, order:8,
lesson: R`<p>A robot's <b>configuration</b> \(q\) is the list of its joint values. The set of all configurations is the <b>configuration space</b> (C-space). A two-joint arm has a flat, two-number C-space, so the whole arm becomes <b>one point</b>. Points where the robot hits something form \(C_{obs}\). The rest is \(C_{free}\).</p>
<p>A joint that turns freely wraps round: 0° and 360° are the same. So regions touching opposite edges of the map are joined.</p>
<p><b>Path planning</b> is geometry only: find configurations \(q(s)\), \(s\) from 0 to 1, from start to goal, all in \(C_{free}\). <b>Motion planning</b> finds a time \(T\) and controls \(u(t)\) that drive the real robot from the start state to the goal state, staying in \(C_{free}\). So it adds timing, speed, acceleration, forces and actuator limits. A path may be drawn that the robot is too fast or too weak to follow.</p>
<p><b>Completeness.</b> <b>Complete:</b> finds a solution in bounded time if one exists, or reports failure. <b>Resolution complete:</b> the same, for a chosen grid size. <b>Probabilistically complete:</b> the chance of finding a solution tends to 1 as time goes on.</p>
<p><b>Planner families</b></p>
<ul><li><b>Grid:</b> cut the space into cells, drop blocked cells, search the graph. Simple, but \(k\) cells per joint gives \(k^n\) cells for \(n\) joints.</li>
<li><b>Potential field:</b> the goal attracts, obstacles repel, follow the total force. Fast, but can stick in a <b>local minimum</b>.</li>
<li><b>PRM</b> (roadmap): sample random configurations, discard collisions, join each to its nearest neighbours by collision-free links, then search the graph. Good for many queries in a fixed scene.</li>
<li><b>RRT</b> (tree): grow from the start. Pick a random sample, find the nearest tree node, step towards the sample, keep the step if it is collision free, stop at the goal. Good for a single query.</li></ul>
<p>Sampling methods avoid mapping all of C-space, which is what makes six or more joints practical.</p>`,
items:[
{ id:'pl-ex1', kind:'example', mins:8, src:'new', q:'<p>A drone must fly through a window. A path planner returns a zigzag line that never touches the wall. Explain why this may not be enough and what motion planning adds.</p>',
 steps:[{t:'<b>Define.</b> Path planning finds a collision-free set of configurations from start to goal. It says nothing about time.'},{t:'<b>Problem.</b> The drone has mass. At speed it cannot turn a sharp corner, so it swings wide and may hit the frame.',hide:true},{t:'<b>What motion planning adds.</b> It finds the time and the control inputs, using the dynamics, with limits on speed, acceleration and thrust.',hide:true},{t:'<b>Finish with the constraint.</b> The motion must reach the goal state and stay in free space at every moment from 0 to T.',hide:true}]},
{ id:'pl-g1', kind:'question', mins:4, src:'new', gen(r){const n=r.int(2,7),res=r.pick([5,10,15,20,30]);const k=360/res;return {p:{n,res},q:`<p>An arm has ${n} joints. Each turns through 360° and is divided into steps of ${res}°.</p>`,parts:[{q:'How many cells are in the C-space grid?',marks:3,ans:{v:k**n,tol:0.01},scheme:[[1,'Cells per joint'],[1,'Power of the number of joints'],[1,'Correct value']],sol:R`\(360/${res}=${k}\) per joint. \(${k}^{${n}}=${(k**n).toPrecision(4)}\).`},{q:'What does this say about grid planners?',marks:2,scheme:[[2,'Cells grow exponentially with joints, so grids are impractical for many joints']],sol:'The number of cells grows exponentially with the number of joints. Grids work for 2 or 3 joints but not for a 6 or 7 joint arm. Use sampling methods instead.'}]};},check(p){let t=1;for(let i=0;i<p.n;i++)t*=360/p.res;return [t];}},
{ id:'pl-q1', kind:'question', mins:12, src:'new', q:'<p>A seven-joint arm works in a kitchen that rarely changes. It must answer many planning requests.</p>',
 parts:[{q:'Describe the PRM method step by step.',marks:7,scheme:[[1,'Sample random configurations'],[1,'Discard samples in collision'],[2,'Connect each to its k nearest neighbours with a local planner, checking the link'],[1,'Result is a graph (roadmap)'],[2,'Add start and goal, then search with Dijkstra or A*']],sol:'Sample configurations at random. Use collision detection to throw away those in C-obs. Try to connect each remaining sample to its nearest neighbours, keeping only collision-free links. This gives a roadmap graph. For a request, connect the start and goal to the roadmap and search for the cheapest path with Dijkstra or A*.'},{q:'Why does it suit this job better than RRT?',marks:3,scheme:[[2,'The roadmap is built once and reused for many queries'],[1,'RRT grows a new tree from each start']],sol:'The scene is fixed, so one roadmap can serve many requests. RRT starts a new tree for each request, so it suits single queries.'},{q:'In what sense is PRM complete?',marks:2,scheme:[[2,'Probabilistically: the chance of finding a path tends to 1 with more samples']],sol:'It is probabilistically complete. If a path exists, the chance of finding it tends to 1 as the number of samples grows. It cannot prove that no path exists.'}]},
{ id:'pl-q2', kind:'question', mins:10, src:'new', q:'<p>A mobile robot uses a potential field.</p>',
 parts:[{q:'Explain how the method works.',marks:4,scheme:[[1,'Goal attracts'],[1,'Each obstacle repels'],[2,'Forces are added and the robot follows the total towards a minimum']],sol:R`The goal gives an attractive force and each obstacle a repulsive one. The total is \(F(q)=F_{goal}(q)+\sum_i F_{B_i}(q)\). The robot moves along this force, down the potential, towards a minimum at the goal.`},{q:'The robot stops inside a U-shaped wall facing it, short of the goal. Why? Suggest a fix.',marks:4,scheme:[[2,'Local minimum: attraction and repulsion cancel'],[2,'A sensible fix']],sol:'It is in a local minimum: the pull of the goal and the push of the walls cancel, so the total force is zero. Fixes: add random moves to escape, or use a global planner such as A* or RRT to give waypoints round the wall.'},{q:'Give one advantage of the method.',marks:1,scheme:[[1,'Fast to compute, or reacts in real time']],sol:'It is quick to compute, so it can run in real time as the robot moves.'}]},
{ id:'pl-q3', kind:'question', mins:9, src:'new', q:'<p>Answer without notes.</p>',
 parts:[{q:'Write the RRT algorithm as numbered steps.',marks:6,scheme:[[1,'Tree starts at the start configuration'],[1,'Random sample'],[1,'Nearest node in the tree'],[1,'Step from it towards the sample'],[1,'Add only if collision free'],[1,'Repeat until the goal is reached or a limit is hit']],sol:'1. Start a tree with the start configuration. 2. Pick a random sample (sometimes the goal itself). 3. Find the tree node nearest to it. 4. Move a small step from that node towards the sample. 5. If the step is collision free, add it to the tree. 6. If the new node is at the goal, trace back the path. Otherwise repeat, up to a limit.'},{q:'What are C-free and C-obs? Why plan there and not in the workspace?',marks:4,scheme:[[2,'Collision-free and colliding configurations'],[2,'The whole robot becomes a single point']],sol:'C-free holds all configurations with no collision. C-obs holds those where the robot hits an obstacle or itself. In C-space the whole robot is one point, so planning becomes moving a point through free space.'}]},
{ id:'pl-c1', kind:'card', mins:1, q:'Path planning or motion planning: what is the difference?', a:'Path: geometry only, a set of collision-free configurations. Motion: also time, controls and dynamics.' },
{ id:'pl-c2', kind:'card', mins:1, q:'Three kinds of completeness?', a:'Complete, resolution complete, probabilistically complete' },
{ id:'pl-c3', kind:'card', mins:1, q:'Main weakness of potential fields?', a:'Local minima' },
{ id:'pl-c4', kind:'card', mins:1, q:'Four parts of a sampling planner?', a:'Sample C-space; test for collision; find nearby samples; a local planner to connect them' },
{ id:'pl-c5', kind:'card', mins:1, q:'PRM or RRT: which for one query, which for many?', a:'RRT for one query. PRM for many queries in the same scene.' }
]},
{ id:'search', name:'Graph search: Dijkstra and A*', marks:4, learn:40, order:9,
lesson: R`<p>A planner often ends with a <b>graph</b>: nodes are configurations, edges are safe moves, and each edge has a cost. We want the cheapest route.</p>
<p><b>What you keep for each node</b></p><ul><li><code>past_cost</code>: cheapest known cost from the start. It begins at infinity (0 for the start).</li><li><code>parent</code>: the node you came from on that route.</li><li><code>heuristic_cost_to_go</code>, \(h\): an optimistic guess of the cost left.</li></ul>
<p><b>OPEN</b> holds nodes found but not finished, sorted by \(f=\text{past\_cost}+h\). <b>CLOSED</b> holds finished nodes.</p>
<p><b>A* loop</b></p><ol><li>Take the node with the smallest \(f\) from OPEN. Put it in CLOSED.</li><li>If it is the goal, stop and follow the parents back.</li><li>For each neighbour not in CLOSED: new cost = past_cost + edge cost.</li><li>If that beats its past_cost, update the cost and the parent, and put it in OPEN.</li><li>Repeat. If OPEN is empty, there is no route.</li></ol>
<p><b>Dijkstra</b> is the same with \(h=0\): it spreads out evenly. A* leans towards the goal, so it usually opens fewer nodes.</p>
<p><b>The guess must never be too high.</b> If \(h\) never overestimates, A* finds the cheapest route. If it overestimates, A* may be quicker but can return a worse route. Straight-line distance ignoring obstacles is safe.</p>
<p><b>On paper,</b> write one row per step: current node, CLOSED, then each open node as cost, parent and \(f\).</p>`,
items:[
{ id:'gs-ex1', kind:'example', mins:10, src:'new', q:R`<p>Find the cheapest route from S to G with A*. The \(h\) values are beside the nodes.</p>${figGraph({S:[40,110],A:[150,45],B:[150,175],C:[270,45],D:[270,175],G:[380,110]},[['S','A',2],['S','B',5],['A','B',2],['A','C',6],['B','D',3],['C','G',2],['D','C',1],['D','G',5]],{S:7,A:6,B:5,C:2,D:3,G:0})}`,
 steps:[{t:R`Start: OPEN = {S}. Take S. A: cost 2, \(f=8\). B: cost 5, \(f=10\).`},{t:R`Take A (8). B through A: \(2+2=4\), better than 5, so update B: parent A, \(f=9\). C: \(2+6=8\), \(f=10\).`,hide:true},{t:R`Take B (9). D: \(4+3=7\), parent B, \(f=10\).`,hide:true},{t:R`C and D tie at 10. Take D. C through D: \(7+1=8\), not better than 8, so no change. G: \(7+5=12\), \(f=12\).`,hide:true},{t:R`Take C (10). G through C: \(8+2=10\), better than 12. Parent C, \(f=10\).`,hide:true},{t:R`Take G (10). Stop. Follow the parents: G, C, A, S. Route <b>S-A-C-G, cost 10</b>. (S-A-B-D-C-G also costs 10. We kept the first one found.)`}]},
{ id:'gs-g1', kind:'question', mins:10, src:'new',
 gen(r){const V=['S','A','B','C','D','G'],P={S:[40,110],A:[150,45],B:[150,175],C:[270,45],D:[270,175],G:[380,110]};let E,dist,best,cnt;
  const all=(E)=>{const out=[];const go=(p,c)=>{const u=p[p.length-1];if(u==='G'){out.push([c,p.join('-')]);return;}E.forEach(([a,b,w])=>{const v=a===u?b:b===u?a:null;if(v&&!p.includes(v))go(p.concat(v),c+w);});};go(['S'],0);return out.sort((x,y)=>x[0]-y[0]);};
  do{E=[['S','A'],['S','B'],['A','C'],['B','D'],['C','G'],['D','G'],['A','B'],['C','D'],['A','D']].map(e=>[e[0],e[1],2*r.int(1,6)]);
   dist={};V.forEach(v=>dist[v]=v==='G'?0:1e9);for(let i=0;i<8;i++)E.forEach(([a,b,w])=>{dist[a]=Math.min(dist[a],dist[b]+w);dist[b]=Math.min(dist[b],dist[a]+w);});const o=all(E);best=o[0];cnt=o.filter(x=>x[0]===best[0]).length;}while(cnt>1||best[1].length<7);
  const h={};V.forEach(v=>h[v]=Math.min(dist[v]/2,6));
  
  const pc={S:0},par={},open=['S'],closed=[],rows=[];while(open.length){open.sort((a,b)=>pc[a]+h[a]-pc[b]-h[b]||(a<b?-1:1));const u=open.shift();closed.push(u);if(u!=='G')E.forEach(([a,b,w])=>{const v=a===u?b:b===u?a:null;if(v&&!closed.includes(v)&&pc[u]+w<(pc[v]===undefined?1e9:pc[v])){pc[v]=pc[u]+w;par[v]=u;if(!open.includes(v))open.push(v);}});
   rows.push(`<tr><td>${u}</td><td>${open.slice().sort((a,b)=>pc[a]+h[a]-pc[b]-h[b]).map(v=>`${v}: ${pc[v]} via ${par[v]}, f ${pc[v]+h[v]}`).join('; ')||'none'}</td></tr>`);if(u==='G')break;}
  const path=[];for(let v='G';v;v=par[v])path.unshift(v);
  return {p:{E},q:R`<p>Use A* to find the cheapest route from S to G. The \(h\) values are beside the nodes. Show OPEN at every step.</p>${figGraph(P,E,h)}`,
  parts:[{q:'Cost of the cheapest route?',marks:5,ans:{v:pc.G,tol:0},scheme:[[2,'Takes the smallest f each time'],[2,'Updates cost and parent when a cheaper way is found'],[1,'Correct cost']],sol:`<table><tr><th>Taken</th><th>OPEN after this step</th></tr>${rows.join('')}</table>Cost ${pc.G}.`},{q:'The route? (Write it like S-A-C-G.)',marks:2,ans:{text:path.join('-')},scheme:[[2,'Follows the parents back from G']],sol:path.join('-')}]};},
 check(p){const V=['S','A','B','C','D','G'],d={};V.forEach(v=>d[v]=v==='S'?0:1e9);for(let i=0;i<6;i++)p.E.forEach(([a,b,w])=>{if(d[a]+w<d[b])d[b]=d[a]+w;if(d[b]+w<d[a])d[a]=d[b]+w;});return [d.G];}},
{ id:'gs-q1', kind:'question', mins:7, src:'new', q:'<p>Explain, for A*:</p>',
 parts:[{q:R`What happens if \(h=0\) for every node?`,marks:2,scheme:[[2,'It becomes Dijkstra: still the cheapest route, but usually more nodes opened']],sol:'It behaves exactly like Dijkstra. It still finds the cheapest route but has no pull towards the goal, so it usually opens more nodes.'},{q:R`What can go wrong if \(h\) is too large? Why might someone still do it?`,marks:3,scheme:[[2,'May return a route that is not the cheapest'],[1,'Often faster, fewer nodes opened']],sol:'A* may finish with a route that is not the cheapest, because a node on the best route looked too expensive. It often opens fewer nodes, so people accept a slightly worse route for speed.'},{q:'Name a good heuristic for a robot moving on a floor and say why it is safe.',marks:2,scheme:[[1,'Straight-line distance to the goal'],[1,'No real route can be shorter, so it never overestimates']],sol:'Straight-line distance to the goal, ignoring obstacles. No real route can be shorter, so it never overestimates.'}]},
{ id:'gs-c1', kind:'card', mins:1, q:'How does A* order the OPEN list?', a:R`By \(f=\) past cost + heuristic cost to go, smallest first` },
{ id:'gs-c2', kind:'card', mins:1, q:'A* with zero heuristic is…', a:'Dijkstra' },
{ id:'gs-c5', kind:'card', mins:1, q:'What does the search become if every edge costs 1 and there is no heuristic?', a:'Breadth-first search. (Quiz 7 gives this answer for constant weights without saying that the heuristic must be zero.)' },
{ id:'gs-c3', kind:'card', mins:1, q:'What must the heuristic never do if you want the cheapest route?', a:'Overestimate the remaining cost' },
{ id:'gs-c4', kind:'card', mins:1, q:'What is in CLOSED?', a:'Nodes that have been fully explored' }
]},
{ id:'moveit', name:'MoveIt', marks:4, learn:40, order:15,
lesson: R`<p><b>MoveIt</b> is the ROS framework for planning arm motions. Its centre is the <code>move_group</code> node, which joins up planning, robot models, the scene and execution. You use it through RViz, or through C++ or Python (<code>moveit_py</code>).</p>
<ul><li><b>URDF:</b> the robot's links, joints, shapes and collision shapes.</li><li><b>SRDF:</b> adds meaning, such as <b>move groups</b>: joints planned together. The Panda robot has <code>panda_arm</code>, <code>hand</code> and <code>panda_arm_hand</code>.</li><li><b>Planning scene:</b> the robot plus the obstacles. An obstacle you add must be <b>published</b> or the planner ignores it.</li></ul>
<p><b>Python pattern:</b> create <code>MoveItPy</code>, get a planning component for a group, set the start state, set the goal, plan, execute. A goal can be a named pose, a set of joint values, or a hand pose (<code>PoseStamped</code>, solved by inverse kinematics).</p>
<p><b>PoseStamped:</b> position (x, y, z), orientation (a quaternion; <code>w = 1</code> alone means no rotation) and a header with the <b>frame</b> it is measured in.</p>
<p><b>CollisionObject:</b> a frame, an id, a list of shapes, a list of their poses and an operation such as ADD. A box's pose is at its <b>centre</b>.</p>
<p><b>Picking up an object: the <code>Grasp</code> message</b></p>
<table><tr><th>Field</th><th>Purpose</th></tr><tr><td>pre_grasp_posture</td><td>finger joint positions before the grasp: hand open</td></tr><tr><td>pre_grasp_approach</td><td>direction to move towards the object, with a desired and a minimum distance</td></tr><tr><td>grasp_pose</td><td>position and orientation of the hand at the grasp, in a named frame</td></tr><tr><td>grasp_posture</td><td>finger joint positions, and effort, that close on the object</td></tr><tr><td>post_grasp_retreat</td><td>direction and distance to move away once it is held</td></tr></table>
<p><b>Posture</b> means fingers. <b>Pose</b> means where the hand is. <b>Approach</b> and <b>retreat</b> are straight movements.</p>`,
items:[
{ id:'mv-ex1', kind:'example', mins:7, src:'new', q:'<p>A gripper picks a cup from a shelf. Put the parts of a grasp in order and say what each does here.</p>',
 steps:[{t:'<b>Open.</b> pre_grasp_posture: the fingers open wider than the cup.'},{t:'<b>Move in.</b> pre_grasp_approach: move forwards along the hand\'s own axis, for example 10 cm wanted and at least 5 cm.',hide:true},{t:'<b>Arrive.</b> grasp_pose: the hand is level, centred on the cup, given in the shelf or base frame.',hide:true},{t:'<b>Close.</b> grasp_posture: the finger positions and effort that hold the cup.',hide:true},{t:'<b>Leave.</b> post_grasp_retreat: lift straight up so the cup does not scrape the shelf.',hide:true}]},
{ id:'mv-q1', kind:'question', mins:9, src:'new', q:R`<p>Explain what each line does and why it is needed.</p><pre>1 panda = MoveItPy(node_name="moveit_py")
2 arm = panda.get_planning_component("panda_arm")
3 arm.set_start_state_to_current_state()
4 goal = PoseStamped()
5 goal.header.frame_id = "panda_link0"
6 goal.pose.position.z = 0.6
7 goal.pose.orientation.w = 1.0
8 arm.set_goal_state(pose_stamped_msg=goal, pose_link="panda_link8")
9 result = arm.plan()
10 panda.execute(result.trajectory, controllers=[])</pre>`,
 parts:[{q:'Lines 1 to 3',marks:3,scheme:[[1,'Connects to MoveIt as a node'],[1,'Chooses the group of joints to plan for'],[1,'Plans from where the arm is now']],sol:'Line 1 creates the MoveIt interface as a ROS node. Line 2 selects the arm move group, so only those joints are planned. Line 3 makes the plan start from the arm\'s present position.'},{q:'Lines 4 to 8',marks:5,scheme:[[1,'Stamped pose holds position, orientation and frame'],[1,'Frame: measured from the robot base'],[1,'Height 0.6 m'],[1,'w = 1: no rotation'],[1,'The pose is a goal for link 8, near the hand']],sol:'A PoseStamped is built. The frame says the numbers are measured from the base link. The target is 0.6 m up with no rotation (x and y stay 0). Line 8 asks for link 8 to reach that pose, which MoveIt solves with inverse kinematics.'},{q:'Lines 9 and 10',marks:2,scheme:[[1,'Computes a collision-free trajectory'],[1,'Sends it to the controllers']],sol:'Line 9 asks the planner for a trajectory. Line 10 sends it to the robot\'s controllers to move the arm. A real program should first check that the plan succeeded.'}]},
{ id:'mv-q2', kind:'question', mins:7, src:'new', q:'<p>A table top is 1.0 m by 0.6 m by 0.05 m thick. Its top surface is 0.4 m above the base frame, and its centre is 0.5 m in front of the robot (x).</p>',
 parts:[{q:'Give the box dimensions and position for a CollisionObject.',marks:3,hint:'The position is the centre of the box.',scheme:[[1,'Dimensions, matching the axes you chose'],[2,'z of the centre is 0.4 − 0.025 = 0.375']],sol:'With the long side across the robot (y): dimensions (0.6, 1.0, 0.05), position (0.5, 0, 0.375). The z is the centre of the box, 0.025 m below the top.'},{q:'The arm still plans straight through the table. Give the most likely reason.',marks:2,scheme:[[2,'The object was not added or published to the planning scene']],sol:'The object was not published to (or applied to) the planning scene, so the planner does not know about it.'},{q:'What does an SRDF add to a URDF?',marks:2,scheme:[[2,'Meaning for planning, mainly move groups']],sol:'It adds meaning on top of the geometry, mainly the move groups: which joints and links are planned together.'}]},
{ id:'mv-q3', kind:'question', mins:6, src:'new', q:'<p>A gripper keeps knocking a bottle over before it closes.</p>',
 parts:[{q:'Which parts of the grasp description would you check first? Explain two.',marks:4,scheme:[[2,'Approach: direction or distance wrong'],[2,'Posture before the grasp: fingers not open enough, or grasp pose off-centre']],sol:'Check the pre-grasp approach: it should move in along the hand\'s axis from far enough away, not sideways into the bottle. Check the pre-grasp posture: the fingers must be open wider than the bottle. The grasp pose could also be off-centre.'},{q:'What is the difference between a posture and a pose here?',marks:2,scheme:[[1,'Posture: finger joint values'],[1,'Pose: position and orientation of the hand']],sol:'A posture is a set of finger joint values. A pose is the position and orientation of the whole hand in a frame.'}]},
{ id:'mv-c1', kind:'card', mins:1, q:'What does SRDF describe that URDF does not?', a:'Move groups: joints and links that are planned together' },
{ id:'mv-c2', kind:'card', mins:1, q:'Order the five main steps of a grasp.', a:'Open the fingers, approach, reach the grasp pose, close the fingers, retreat' },
{ id:'mv-c3', kind:'card', mins:1, q:'What is stored in a PoseStamped?', a:'Position, orientation (quaternion) and a header with the frame and time' },
{ id:'mv-c4', kind:'card', mins:1, q:'Where is the position of a box collision object measured?', a:'At its centre' }
]},
{ id:'ros-basics', name:'ROS 2: ideas and commands', marks:7, learn:50, order:10,
lesson: R`<p><b>ROS 2</b> is a framework for building a robot from many small programs.</p>
<ul><li><b>Node:</b> one running program with one job.</li><li><b>Topic:</b> a named stream of messages. Nodes <b>publish</b> or <b>subscribe</b>. Many to many, one way, and neither side needs to know the other.</li><li><b>Service:</b> request and reply, for something quick.</li><li><b>Action:</b> goal, feedback, result, and can be cancelled. For long tasks.</li><li><b>ROS graph:</b> nodes joined by topics. Any node can be swapped if it uses the same topics and message types: a simulator for a real robot, for example.</li><li><b>Discovery:</b> ROS 2 has no central master. Nodes announce themselves to others with the same <code>ROS_DOMAIN_ID</code>.</li></ul>
<p>Message layouts live in <code>.msg</code>, <code>.srv</code> (request, response) and <code>.action</code> (goal, result, feedback) files.</p>
<p><b>Package:</b> code, data and launch files for one purpose. <b>Workspace:</b> a folder of packages: <code>src</code> (your code), <code>build</code>, <code>install</code>, <code>log</code>.</p>
<table><tr><th>Command</th><th>Does</th></tr>
<tr><td><code>source …/setup.bash</code></td><td>tells this terminal where ROS or your workspace is</td></tr>
<tr><td><code>ros2 pkg create</code></td><td>makes a new package</td></tr><tr><td><code>colcon build</code></td><td>builds all packages in the workspace</td></tr>
<tr><td><code>ros2 run pkg exe</code></td><td>starts one node</td></tr><tr><td><code>ros2 launch pkg file</code></td><td>starts many nodes, with settings, from one file</td></tr>
<tr><td><code>ros2 topic list</code></td><td>lists topics</td></tr><tr><td><code>ros2 topic echo t</code></td><td>prints messages arriving on t</td></tr><tr><td><code>ros2 topic pub t type msg</code></td><td>publishes to t from the terminal</td></tr><tr><td><code>ros2 topic info t</code></td><td>message type and number of publishers and subscribers</td></tr><tr><td><code>ros2 topic type t</code></td><td>just the message type</td></tr><tr><td><code>ros2 topic hz t</code></td><td>how often messages arrive</td></tr>
<tr><td><code>ros2 bag record / play</code></td><td>saves messages, and plays them back</td></tr></table>
<p><b>rviz</b> shows robot data in 3D. <b>Gazebo</b> simulates the robot and its world. <b>rqt_graph</b> draws the ROS graph.</p>`,
items:[
{ id:'rb-ex1', kind:'example', mins:6, src:'new', q:'<p>You have written a package in <code>~/robot_ws/src</code>. Give the commands, in order, to build it, start its node and check that messages are arriving. Explain each.</p>',
 steps:[{t:R`<code>source /opt/ros/lyrical/setup.bash</code>: makes ROS commands and base packages available in this terminal.`},{t:R`<code>cd ~/robot_ws</code> then <code>colcon build</code>: builds every package in <code>src</code> and fills <code>build</code> and <code>install</code>. Run it from the top of the workspace.`,hide:true},{t:R`<code>source install/setup.bash</code>: adds your own packages to this terminal.`,hide:true},{t:R`<code>ros2 run my_pkg my_node</code>: starts one executable from the package.`,hide:true},{t:R`In a second sourced terminal: <code>ros2 topic list</code>, then <code>ros2 topic echo /name</code> to see the messages.`,hide:true}]},
{ id:'rb-q1', kind:'question', mins:9, src:'new', q:'<p>Explain the purpose of each in one or two sentences.</p>',
 parts:[['ros2 bag record','Saves the messages on chosen topics to a file. They can be played back later to test or debug without the robot.','Records messages from topics','Allows replay later'],['ros2 pkg create','Creates a new package with the right folders and files, such as package.xml and setup.py.','Makes a new package','With the standard files'],['ros2 topic type','Prints the message type used by a topic, so you know what to publish or how to subscribe.','Prints the message type','Needed to publish or subscribe correctly'],['A workspace','A folder that holds one or more packages in src, and their built output in build and install.','Folder holding packages','src, build and install'],['ROS_DOMAIN_ID','A number that separates groups of ROS nodes on a network. Only nodes with the same number discover each other.','Separates groups of nodes','Same number needed for discovery'],['rviz','A 3D viewer for robot data such as the model, camera images and laser scans. It displays data and does not simulate physics.','3D visualisation tool','Shows data from topics']].map(x=>({q:x[0].startsWith('ros2')?`<code>${x[0]}</code>`:x[0],marks:2,scheme:[[1,x[2]],[1,x[3]]],sol:x[1]}))},
{ id:'rb-q2', kind:'question', mins:8, src:'new', q:'<p>Choose a topic, a service or an action for each job, with a reason.</p>',
 parts:[['A laser scanner sending 10 scans a second','Topic','a continuous one-way stream that several nodes may want'],['Asking a node to reset its position to zero','Service','a quick request with one reply'],['Driving to the kitchen, with progress reports, and able to stop early','Action','a long task that needs feedback and cancelling']].map(x=>({q:x[0],marks:3,scheme:[[1,x[1]],[2,'Reason: '+x[2]]],sol:`${x[1]}: it is ${x[2]}.`})).concat([{q:'Give two benefits of building a robot as a graph of nodes.',marks:4,scheme:[[2,'First benefit, explained'],[2,'Second benefit, explained']],sol:'Nodes can be swapped if they use the same topics and message types, so a simulator can replace the real robot. Messages can be logged and replayed for debugging without changing the other nodes. (Also: reuse of code, or spreading work over several computers.)'}])},
{ id:'rb-q3', kind:'question', mins:6, src:'new', q:'<p>ROS 1 needed a program called <code>roscore</code>. ROS 2 does not.</p>',
 parts:[{q:'Explain how ROS 2 nodes find each other.',marks:4,scheme:[[1,'Decentralised'],[1,'A node announces itself when it starts'],[1,'Others with the same domain ID reply and connect'],[1,'They repeat announcements and say when they leave']],sol:'There is no central process. A starting node announces itself to others on the network with the same domain ID. They reply with their details and connections are made. Nodes keep announcing themselves and say when they go offline.'},{q:'Give one advantage.',marks:1,scheme:[[1,'No single point of failure']],sol:'There is no single process whose failure stops the whole system.'}]},
{ id:'rb-q4', kind:'question', mins:5, src:'new, same skill as Quiz 4', q:'<p>You want a new Python node that can be started with <code>ros2 run</code>.</p>',
 parts:[{q:'List the seven steps in order, from an empty disk to a running node.',marks:7,scheme:[[1,'Workspace with a src folder'],[1,'ros2 pkg create, inside src'],[1,'Write the node code'],[1,'Add the entry point to setup.py'],[1,'colcon build, from the top of the workspace'],[1,'Source install/setup.bash'],[1,'ros2 run']],sol:'1. Create a workspace with a src folder. 2. In src, run ros2 pkg create. 3. Write the node. 4. Add its entry point to setup.py. 5. Run colcon build at the top of the workspace. 6. Source install/setup.bash. 7. Start it with ros2 run.'},{q:'What does an entry point line such as <code>ping = my_pkg.ping_node:main</code> mean?',marks:2,scheme:[[2,'Executable name ping runs the function main in file ping_node of package my_pkg']],sol:'It lets ros2 run my_pkg ping start the function main in the file ping_node.py of my_pkg.'}]},
{ id:'rb-c1', kind:'card', mins:1, q:'Topic, service or action: when do you use each?', a:'Topic: continuous stream. Service: quick request and reply. Action: long task with feedback and cancel.' },
{ id:'rb-c2', kind:'card', mins:1, q:R`<code>colcon build</code>?`, a:'Builds the packages in a workspace. Run it from the top workspace folder.' },
{ id:'rb-c3', kind:'card', mins:1, q:R`<code>ros2 topic info</code> or <code>ros2 topic echo</code>?`, a:'info: type and number of publishers and subscribers. echo: prints the messages themselves.' },
{ id:'rb-c4', kind:'card', mins:1, q:R`<code>ros2 run</code> or <code>ros2 launch</code>?`, a:'run starts one node. launch starts several, with their settings, from a launch file.' },
{ id:'rb-c5', kind:'card', mins:1, q:'What is in package.xml and setup.py?', a:'package.xml: information about the package and what it depends on. setup.py: install rules and the entry points that ros2 run uses.' }
]},
{ id:'ros-names', name:'ROS 2: names, namespaces, remapping', marks:5, learn:35, order:11,
lesson: R`<p>Every node and topic has a <b>full name</b> starting with <code>/</code>. A <b>namespace</b> is a folder for names, so two robots can both have a topic called <code>scan</code>: <code>/robot1/scan</code> and <code>/robot2/scan</code>.</p>
<p><b>How a topic name in the code becomes a full name</b>, for node <code>cam</code> in namespace <code>/bot</code>:</p>
<table><tr><th>Kind</th><th>Written</th><th>Full name</th></tr><tr><td>Base</td><td><code>image</code></td><td><code>/bot/image</code></td></tr><tr><td>Relative</td><td><code>left/image</code></td><td><code>/bot/left/image</code></td></tr><tr><td>Absolute</td><td><code>/image</code></td><td><code>/image</code></td></tr><tr><td>Private</td><td><code>~/image</code></td><td><code>/bot/cam/image</code></td></tr></table>
<p><b>Changing names when you start a node.</b> Add <code>--ros-args</code>, then <code>-r old:=new</code> for each change.</p>
<ul><li><code>-r __node:=bob</code> renames the node (<code>__name</code> also works). A node name cannot contain a slash.</li><li><code>-r __ns:=/bot</code> sets the namespace.</li><li><code>-r topic:=chatter</code> renames a topic. The left side must match the name in the code.</li></ul>
<p>Changes combine. With <code>-r __ns:=/bot -r topic:=chatter</code> the topic is <code>/bot/chatter</code>. With <code>-r topic:=/chatter</code> it is <code>/chatter</code>, because an absolute name ignores the namespace.</p>
<p><b>They talk only if the full topic names are the same</b> and the message types match.</p>
<p><b>Reading an rqt_graph:</b> for each node, write its namespace, its name and its topic. Then find the command that gives all three. Watch the arrows: publisher to topic to subscriber.</p>`,
items:[
{ id:'rn-ex1', kind:'example', mins:7, src:'new', q:R`<p>The code for <code>talker</code> names its node <code>talker</code> and publishes on <code>topic</code>. What do these make?</p><pre>A  ros2 run demo talker --ros-args -r __ns:=/arm
B  ros2 run demo talker --ros-args -r __node:=t2 -r topic:=/arm/topic
C  ros2 run demo talker --ros-args -r __ns:=/arm -r topic:=/news</pre>`,
 steps:[{t:R`A: node <code>/arm/talker</code>, topic <code>/arm/topic</code>. The namespace goes on both.`},{t:R`B: node <code>/t2</code> with no namespace. The topic was given in full: <code>/arm/topic</code>.`,hide:true},{t:R`C: node <code>/arm/talker</code>, but the topic is <code>/news</code>, because it starts with a slash.`,hide:true},{t:'So A and B publish on the same topic although their nodes are in different namespaces.',hide:true}]},
{ id:'rn-g1', kind:'question', mins:5, src:'new',
 gen(r){const node=r.pick(['camera','lidar','driver','logger']),top=r.pick(['image','scan','cmd','status']),ns=r.pick(['','/robot1','/left','/base']),rn=r.pick(['','front','unit2']),kind=r.pick(['none','rel','abs']),nt=r.pick(['data','feed','raw']);
 const args=[];if(rn)args.push(`-r __node:=${rn}`);if(ns)args.push(`-r __ns:=${ns}`);if(kind==='rel')args.push(`-r ${top}:=${nt}`);if(kind==='abs')args.push(`-r ${top}:=/shared/${nt}`);
 const name=rn||node,fn=`${ns}/${name}`,ft=kind==='abs'?`/shared/${nt}`:`${ns}/${kind==='rel'?nt:top}`;const priv=r.pick([true,false]);
 return {p:{},q:`<p>In the code, the node is named <code>${node}</code> and publishes on <code>${top}</code>. It is started with:</p><pre>ros2 run my_pkg ${node}${args.length?' --ros-args '+args.join(' '):''}</pre>`,
 parts:[{q:'Full name of the node?',marks:2,ans:{text:fn},scheme:[[1,'Correct node name'],[1,'Correct namespace']],sol:`<code>${fn}</code>`},{q:'Full name of the topic?',marks:2,ans:{text:ft},scheme:[[1,'Remap applied'],[1,'Namespace added only if the name has no leading slash']],sol:`<code>${ft}</code>`},{q:`The same node also uses the private name <code>~/debug</code>. What is its full name?`,marks:1,ans:{text:`${fn}/debug`},scheme:[[1,'Namespace, node name, then debug']],sol:`<code>${fn}/debug</code>`}]};}},
{ id:'rn-q1', kind:'question', mins:9, src:'new', q:R`<p>The code for <code>talker</code> uses node name <code>talker</code> and topic <code>topic</code>. The code for <code>listener</code> uses node name <code>listener</code> and topic <code>topic</code>. Write the command that starts each lettered node.</p>${figRqt({P:{x:70,y:50,w:110,s:'/talker',l:'P'},Q:{x:70,y:140,w:120,s:'/hall/talker',l:'Q'},t1:{t:1,x:250,y:50,w:80,s:'/topic'},t2:{t:1,x:250,y:140,w:100,s:'/hall/news'},R:{x:430,y:50,w:120,s:'/ears',l:'R'},S:{x:430,y:140,w:140,s:'/listener',l:'S'}},[['P','t1'],['Q','t2'],['t1','R'],['t2','S']])}<p>The package is <code>demo</code>.</p>`,
 parts:[{q:'P',marks:1,scheme:[[1,'No remapping']],sol:R`<code>ros2 run demo talker</code>`},{q:'Q',marks:3,scheme:[[1,'--ros-args'],[1,'Namespace /hall'],[1,'Topic remapped to news']],sol:R`<code>ros2 run demo talker --ros-args -r __ns:=/hall -r topic:=news</code>`},{q:'R',marks:2,scheme:[[2,'Node renamed to ears']],sol:R`<code>ros2 run demo listener --ros-args -r __node:=ears</code>`},{q:'S',marks:3,scheme:[[1,'Node not renamed and not in a namespace'],[2,'Topic remapped to the full name /hall/news']],sol:R`<code>ros2 run demo listener --ros-args -r topic:=/hall/news</code>`}]},
{ id:'rn-q2', kind:'question', mins:5, src:'new', q:R`<p>A student starts <code>talker --ros-args -r __ns:=/r1</code> and <code>listener</code> with no changes. Both use <code>topic</code>. Nothing is received.</p>`,
 parts:[{q:'Why?',marks:2,scheme:[[2,'Full topic names differ: /r1/topic and /topic']],sol:R`The talker publishes on <code>/r1/topic</code> and the listener subscribes to <code>/topic</code>. The full names differ.`},{q:'Give two different ways to fix it by changing only the listener command.',marks:4,scheme:[[2,'Put the listener in namespace /r1'],[2,'Remap its topic to /r1/topic']],sol:R`<code>-r __ns:=/r1</code>, or <code>-r topic:=/r1/topic</code>, each after <code>--ros-args</code>.`}]},
{ id:'rn-c1', kind:'card', mins:1, q:'How do you put a node in namespace /bot from the command line?', a:R`<code>--ros-args -r __ns:=/bot</code>` },
{ id:'rn-c2', kind:'card', mins:1, q:R`Node <code>/bot/cam</code> uses <code>~/image</code>. Full name?`, a:R`<code>/bot/cam/image</code>` },
{ id:'rn-c3', kind:'card', mins:1, q:'What does a leading slash do to a topic name?', a:'Makes it absolute: the namespace is ignored' }
]},
{ id:'ros-code', name:'ROS 2: Python nodes and launch files', marks:6, learn:60, order:12,
lesson: R`<p>Almost every simple node has the same shape. Learn this one well.</p>
<pre>1  import rclpy
2  from rclpy.node import Node
3  from std_msgs.msg import Float64
4
5  class HotAlarm(Node):
6    def __init__(self):
7      super().__init__('hot_alarm')
8      self.sub = self.create_subscription(
9          Float64, 'temperature', self.on_temp, 10)
10     self.pub = self.create_publisher(Float64, 'excess', 10)
11
12   def on_temp(self, msg):
13     if msg.data > 50.0:
14       out = Float64()
15       out.data = msg.data - 50.0
16       self.pub.publish(out)
17
18 def main(args=None):
19   rclpy.init(args=args)
20   node = HotAlarm()
21   rclpy.spin(node)
22   node.destroy_node()
23   rclpy.shutdown()</pre>
<ul><li><b>1 to 3:</b> the ROS Python library, the Node class and the message type.</li><li><b>5:</b> our class is a kind of Node, so it gets all ROS features.</li><li><b>7:</b> starts the Node part and gives the node its name.</li><li><b>8 to 9:</b> message type, topic, function to call, queue size. ROS calls <code>on_temp</code> each time a message arrives.</li><li><b>10:</b> a publisher: type, topic, queue size.</li><li><b>12:</b> the <b>callback</b>. <code>msg.data</code> is the value.</li><li><b>19:</b> starts ROS communication. Must come before any node.</li><li><b>21:</b> <b>spin</b> keeps the program alive and runs callbacks. Without it the program ends and no callback runs.</li><li><b>22 to 23:</b> tidy up.</li></ul>
<p>The queue size (10) is how many messages are held if they arrive faster than they are handled.</p>
<p>To publish at a fixed rate, use a timer: <code>self.create_timer(0.5, self.tick)</code> calls <code>tick</code> every 0.5 s.</p>
<p><b>Launch file</b> (Python): a function <code>generate_launch_description()</code> returns a <code>LaunchDescription</code> holding a list of <code>Node(...)</code> entries. Each has <code>package</code>, <code>executable</code>, <code>name</code>, and may have <code>namespace</code>, <code>output='screen'</code> and <code>remappings=[('old','new')]</code>.</p>`,
items:[
{ id:'rc-ex1', kind:'example', mins:10, src:'new', q:'<p>Write a node called <code>counter</code> that publishes 0, 1, 2, … as an <code>Int32</code> on <code>count</code>, twice a second.</p>',
 steps:[{t:R`<b>Imports and class.</b><pre>import rclpy
from rclpy.node import Node
from std_msgs.msg import Int32

class Counter(Node):
  def __init__(self):
    super().__init__('counter')</pre>`},{t:R`<b>Publisher, timer and memory</b>, still inside <code>__init__</code>.<pre>    self.pub = self.create_publisher(Int32, 'count', 10)
    self.timer = self.create_timer(0.5, self.tick)
    self.i = 0</pre>`,hide:true},{t:R`<b>Callback.</b><pre>  def tick(self):
    msg = Int32()
    msg.data = self.i
    self.pub.publish(msg)
    self.i += 1</pre>`,hide:true},{t:R`<b>Main.</b><pre>def main(args=None):
  rclpy.init(args=args)
  node = Counter()
  rclpy.spin(node)
  node.destroy_node()
  rclpy.shutdown()</pre>`,hide:true},{t:R`<b>Check.</b> <code>self.i</code> must start before the timer uses it, and twice a second means a period of 0.5 s.`}]},
{ id:'rc-q1', kind:'question', mins:10, src:'new', q:R`<p>Explain each line or group, and why the program needs it.</p><pre>1  class Beacon(Node):
2    def __init__(self):
3      super().__init__('beacon')
4      self.pub = self.create_publisher(String, 'status', 10)
5      self.timer = self.create_timer(2.0, self.send)
6      self.n = 0
7    def send(self):
8      msg = String()
9      msg.data = 'alive %d' % self.n
10     self.pub.publish(msg)
11     self.get_logger().info(msg.data)
12     self.n += 1</pre>`,
 parts:[{q:'Lines 1 and 3',marks:3,scheme:[[1,'Inherits from Node'],[1,'Calls the Node constructor'],[1,'Sets the node name']],sol:'Beacon inherits from Node, so it can publish, use timers and log. Line 3 runs the Node set-up and registers the name beacon in the ROS graph.'},{q:'Line 4',marks:3,scheme:[[1,'Creates a publisher'],[1,'String type on topic status'],[1,'Queue of 10']],sol:'It creates a publisher of String messages on the topic status. It is needed so send() has something to publish with. The 10 is the queue size.'},{q:'Line 5',marks:2,scheme:[[1,'Every 2 seconds'],[1,'Calls send, so messages repeat']],sol:'It makes a timer that calls send every 2 seconds, so messages go out regularly with no loop in our code.'},{q:'Lines 8 to 10',marks:3,scheme:[[1,'Creates an empty message'],[1,'Fills its data field'],[1,'Sends it to all subscribers']],sol:'They make a String message, put the text and count in its data field, and publish it to every subscriber of the topic.'},{q:'Lines 11 and 12',marks:2,scheme:[[1,'Logs to the terminal'],[1,'Counts up for the next message']],sol:'Line 11 prints the text in the ROS log so we can see it working. Line 12 increases the counter so each message is different.'}]},
{ id:'rc-q2', kind:'question', mins:14, src:'new', q:'<p>A sensor publishes a distance in metres as <code>Float64</code> on <code>range</code>.</p>',
 parts:[{q:'Write a complete Python node called <code>guard</code> that publishes a <code>Bool</code> on <code>stop</code>: true if the distance is under 0.3 m, otherwise false.',marks:14,scheme:[[2,'Correct imports, including both message types'],[2,'Class from Node, constructor and name'],[2,'Subscription with type, topic, callback and queue'],[2,'Publisher with type and topic'],[3,'Callback compares, fills and publishes a Bool'],[3,'main: init, create, spin, shutdown in order']],sol:R`<pre>import rclpy
from rclpy.node import Node
from std_msgs.msg import Float64, Bool

class Guard(Node):
  def __init__(self):
    super().__init__('guard')
    self.sub = self.create_subscription(Float64, 'range', self.check, 10)
    self.pub = self.create_publisher(Bool, 'stop', 10)

  def check(self, msg):
    out = Bool()
    out.data = msg.data &lt; 0.3
    self.pub.publish(out)

def main(args=None):
  rclpy.init(args=args)
  node = Guard()
  rclpy.spin(node)
  node.destroy_node()
  rclpy.shutdown()

if __name__ == '__main__':
  main()</pre>`}]},
{ id:'rc-q3', kind:'question', mins:10, src:'new', q:'<p>Package <code>demo</code> has executables <code>talker</code> and <code>listener</code>, which both use the topic <code>topic</code>.</p>',
 parts:[{q:'Write a Python launch file that starts both in namespace <code>robot1</code>, talking on <code>news</code>.',marks:9,scheme:[[2,'Imports LaunchDescription and Node'],[2,'generate_launch_description returns a LaunchDescription with a list'],[2,'package, executable and name for both'],[1,'Namespace on both'],[2,'Same remapping on both']],sol:R`<pre>from launch import LaunchDescription
from launch_ros.actions import Node

def generate_launch_description():
  return LaunchDescription([
    Node(package='demo', executable='talker', name='talker',
         namespace='robot1', output='screen',
         remappings=[('topic', 'news')]),
    Node(package='demo', executable='listener', name='listener',
         namespace='robot1', output='screen',
         remappings=[('topic', 'news')]),
  ])</pre>`},{q:R`<code>ros2 launch</code> cannot find the file. The code is correct. What is probably missing?`,marks:3,scheme:[[2,'setup.py data_files must install the launch folder'],[1,'Rebuild and source again']],sol:R`The launch folder is not listed in <code>data_files</code> in <code>setup.py</code>, so it was not installed. Add it, run <code>colcon build</code> and source <code>install/setup.bash</code> again.`}]},
{ id:'rc-q4', kind:'question', mins:8, src:'new, same skill as Quiz 8', q:R`<p>In the code, <code>talker</code> and <code>listener</code> both use the topic <code>chatter</code>. A launch file starts:</p><pre>Node(package='d', executable='talker', name='a')
Node(package='d', executable='talker', name='b',
     namespace='den', remappings=[('chatter','radio')])
Node(package='d', executable='listener', name='c',
     remappings=[('chatter','den/radio')])
Node(package='d', executable='listener', name='e',
     namespace='den')</pre>`,
 parts:[{q:'Give the full node and topic name for each.',marks:8,scheme:[[2,'/a on /chatter'],[2,'/den/b on /den/radio'],[2,'/c on /den/radio'],[2,'/den/e on /den/chatter']],sol:'/a publishes on /chatter. /den/b publishes on /den/radio. /c subscribes to /den/radio. /den/e subscribes to /den/chatter.'},{q:'Who hears whom?',marks:2,scheme:[[1,'c hears b'],[1,'e hears nobody, and nobody hears a']],sol:'c hears b, because both use /den/radio. e hears nobody and nobody hears a.'}]},
{ id:'rc-c1', kind:'card', mins:1, q:R`What does <code>rclpy.spin(node)</code> do?`, a:'Keeps the program running and calls the callbacks when messages or timers arrive' },
{ id:'rc-c2', kind:'card', mins:1, q:R`Four things given to <code>create_subscription</code>?`, a:'Message type, topic name, callback function, queue size' },
{ id:'rc-c3', kind:'card', mins:1, q:'Order of calls in main?', a:R`<code>init</code>, create the node, <code>spin</code>, <code>destroy_node</code>, <code>shutdown</code>` },
{ id:'rc-c4', kind:'card', mins:1, q:'What must a Python launch file define?', a:R`<code>generate_launch_description()</code>, returning a <code>LaunchDescription</code>` }
]},
{ id:'urdf', name:'URDF robot descriptions', marks:7, learn:55, order:13,
lesson: R`<p><b>URDF</b> (Unified Robot Description Format; the assignment sheet says “Universal”) is an <b>XML</b> (eXtensible Markup Language) file that describes a robot as a <b>tree</b> of links and joints. It cannot describe a closed loop.</p>
<pre>&lt;robot name="demo"&gt;
  &lt;link name="base"&gt;
    &lt;visual&gt;
      &lt;origin xyz="0 0 0.1" rpy="0 0 0"/&gt;
      &lt;geometry&gt;&lt;cylinder length="0.2" radius="0.05"/&gt;&lt;/geometry&gt;
      &lt;material name="red"/&gt;
    &lt;/visual&gt;
  &lt;/link&gt;
  &lt;link name="arm"/&gt;
  &lt;joint name="turn" type="revolute"&gt;
    &lt;parent link="base"/&gt; &lt;child link="arm"/&gt;
    &lt;origin xyz="0 0 0.2" rpy="0 0 0"/&gt;
    &lt;axis xyz="0 0 1"/&gt;
    &lt;limit lower="-1.57" upper="1.57" effort="10" velocity="3"/&gt;
  &lt;/joint&gt;
&lt;/robot&gt;</pre>
<ul><li><b>Link:</b> a rigid part. <code>visual</code> is what you see. A cylinder or box is drawn <b>centred</b> on its origin: this one runs from z = 0 to 0.2.</li>
<li><b>Joint origin:</b> where the child's frame sits, measured from the parent's frame, when the joint is at 0.</li>
<li><b>Axis:</b> the line it turns about or slides along.</li>
<li><b>Types:</b> <code>fixed</code>; <code>revolute</code> (turns, with limits); <code>continuous</code> (turns for ever, no limits needed); <code>prismatic</code> (slides, with limits).</li>
<li><b>Units:</b> metres and radians. <code>rpy</code> is roll, pitch, yaw: rotation about x, y, z. 1.5708 is 90°.</li></ul>
<p><b>To sketch one:</b> (1) read only the joints and draw the tree: parent, joint, child; (2) place each frame using the joint origins; (3) draw the shapes; (4) add the joint axes and limits.</p>
<p><b>To move it:</b></p><pre>ros2 topic pub --once /joint_states sensor_msgs/msg/JointState
 "{header: auto, name: ['turn'], position: [1.57],
   velocity: [0.0], effort: [0.0]}"</pre>
<p>Names and positions are matched in order. <code>header: auto</code> fills in the current time. ROS uses the time stamp to keep joint positions and frames in step, so a message without a proper time may be ignored.</p>`,
items:[
{ id:'ur-ex1', kind:'example', mins:12, src:'new', q:R`<p>Describe this mechanism and find the height of the camera when <code>raise</code> is at its upper limit.</p><pre>&lt;joint name="fix" type="fixed"&gt;
  &lt;parent link="world"/&gt;&lt;child link="base"/&gt;&lt;/joint&gt;
&lt;joint name="raise" type="prismatic"&gt;
  &lt;parent link="base"/&gt;&lt;child link="mast"/&gt;
  &lt;origin xyz="0 0 0.3"/&gt;&lt;axis xyz="0 0 1"/&gt;
  &lt;limit lower="0" upper="0.5" effort="10" velocity="1"/&gt;&lt;/joint&gt;
&lt;joint name="pan" type="continuous"&gt;
  &lt;parent link="mast"/&gt;&lt;child link="camera"/&gt;
  &lt;origin xyz="0 0 0.2"/&gt;&lt;axis xyz="0 0 1"/&gt;&lt;/joint&gt;</pre>`,
 steps:[{t:'<b>Tree.</b> world, fix (fixed), base, raise (prismatic), mast, pan (continuous), camera.'},{t:'<b>Motion.</b> The mast slides up and down by up to 0.5 m. The camera turns about the vertical without limit.',hide:true},{t:'<b>Height.</b> base to mast frame: 0.3 plus the slide 0.5 = 0.8. Mast to camera: 0.2. Total 1.0 m.',hide:true},{t:R`<b>Command.</b> <code>name: ['raise','pan'], position: [0.5, 1.57]</code> raises it fully and turns the camera 90°.`,hide:true}]},
{ id:'ur-g1', kind:'question', mins:9, src:'new',
 gen(r){const h=r.int(1,5)/10,a=r.int(2,8)/10,tk=r.int(1,4)/10,up=r.int(2,6)/10,s=r.step(0,up,0.1),deg=r.pick([30,45,60,90,-30,-90,120]);const S=Math.round(s*10)/10;const x=a*Math.cos(rad(deg)),y=a*Math.sin(rad(deg)),z=h+S+tk;
 return {p:{h,a,tk,S,deg},q:R`<pre>&lt;joint name="spin" type="revolute"&gt;
  &lt;parent link="base"/&gt;&lt;child link="column"/&gt;
  &lt;origin xyz="0 0 ${h}"/&gt;&lt;axis xyz="0 0 1"/&gt;
  &lt;limit lower="-2.1" upper="2.1" effort="5" velocity="1"/&gt;&lt;/joint&gt;
&lt;joint name="lift" type="prismatic"&gt;
  &lt;parent link="column"/&gt;&lt;child link="tool"/&gt;
  &lt;origin xyz="${a} 0 ${tk}"/&gt;&lt;axis xyz="0 0 1"/&gt;
  &lt;limit lower="0" upper="${up}" effort="5" velocity="1"/&gt;&lt;/joint&gt;</pre><p>The command sends <code>name: ['lift','spin'], position: [${S}, ${n2(rad(deg),4)}]</code>.</p>`,
 parts:[{q:'What angle is spin sent, in degrees?',marks:1,ans:{v:deg,tol:0.01},scheme:[[1,'Second position belongs to the second name']],sol:`${n2(rad(deg),4)} rad = ${deg}°`},{q:'x of the tool frame in the base frame?',marks:3,ans:{v:z0(x),tol:0.02},scheme:[[2,'The offset turns with spin'],[1,'Correct value']],sol:`${a} cos(${deg}°) = ${n2(x,3)}`},{q:'y?',marks:2,ans:{v:z0(y),tol:0.02},scheme:[[2,'Correct value']],sol:`${a} sin(${deg}°) = ${n2(y,3)}`},{q:'z?',marks:2,ans:{v:z,tol:0.01},scheme:[[1,'Adds both joint origins and the slide'],[1,'Correct value']],sol:`${h} + ${tk} + ${S} = ${n2(z,2)}`}]};},
 check(p){const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,k)=>s+v*b[k][j],0)));const t=p.deg*Math.PI/180,T=(x,y,z)=>[[1,0,0,x],[0,1,0,y],[0,0,1,z],[0,0,0,1]];const M=mul(mul(mul(T(0,0,p.h),[[Math.cos(t),-Math.sin(t),0,0],[Math.sin(t),Math.cos(t),0,0],[0,0,1,0],[0,0,0,1]]),T(p.a,0,p.tk)),T(0,0,p.S));return [p.deg,M[0][3],M[1][3],M[2][3]].map(v=>Math.abs(v)<1e-9?0:v);}},
{ id:'ur-q1', kind:'question', mins:14, src:'new', q:R`<pre>&lt;joint name="weld" type="fixed"&gt;
  &lt;parent link="world"/&gt;&lt;child link="rail"/&gt;&lt;/joint&gt;
&lt;joint name="slide" type="prismatic"&gt;
  &lt;parent link="rail"/&gt;&lt;child link="cart"/&gt;
  &lt;origin xyz="0 0 0.1"/&gt;&lt;axis xyz="1 0 0"/&gt;
  &lt;limit lower="-0.5" upper="0.5" effort="10" velocity="1"/&gt;&lt;/joint&gt;
&lt;joint name="swing" type="revolute"&gt;
  &lt;parent link="cart"/&gt;&lt;child link="pole"/&gt;
  &lt;origin xyz="0 0 0.05"/&gt;&lt;axis xyz="0 1 0"/&gt;
  &lt;limit lower="-1.5708" upper="1.5708" effort="5" velocity="2"/&gt;&lt;/joint&gt;</pre><p>The rail is a long box. The cart is a small box. The pole is a thin cylinder standing on the cart.</p>`,
 parts:[{q:'Draw the tree and sketch the mechanism. Label links and joints.',marks:7,scheme:[[3,'Tree: world, rail, cart, pole with the right joints'],[2,'Sketch: cart above a rail along x, pole on the cart'],[2,'Joint axes: slide along x, swing about y']],sol:R`${svg(320,170,bx(20,125,270,12)+hatch(30,137,250)+bx(130,95,60,28,'cart')+ci(160,95,5,'white')+ln(160,90,205,25,'stroke-width="5"')+ln(160,90,160,20,dash)+ar(200,109,250,109)+tx(256,105,'slide (x)','start')+tx(215,30,'pole','start')+tx(120,85,'swing (y)','end')+tx(60,120,'rail'))} Tree: world, weld (fixed), rail, slide (prismatic), cart, swing (revolute), pole.`},{q:'Describe the motion.',marks:3,scheme:[[1,'Cart slides 0.5 m each way along x'],[2,'Pole swings 90° each way about y, in the x-z plane']],sol:'The cart slides along the rail in x by up to 0.5 m either way. The pole swings about the y axis by up to 90° either way, so it moves in the x-z plane.'},{q:R`Complete <code>name</code> and <code>position</code> in a <code>/joint_states</code> message that puts the cart at its positive limit and the pole at −45°.`,marks:4,scheme:[[2,'Both joint names in matching order'],[1,'0.5'],[1,'−0.7854 (radians)']],sol:R`<code>name: ['slide','swing'], position: [0.5, -0.7854]</code>`}]},
{ id:'ur-q2', kind:'question', mins:12, src:'new', q:'<p>A turntable is a cylinder of radius 0.15 m and height 0.04 m. It sits directly on top of a base box 0.3 × 0.3 × 0.1 m and turns without limit about the vertical. The base stands on the floor, with its frame at floor level.</p>',
 parts:[{q:'Write the URDF links and joint. Leave out colours.',marks:10,scheme:[[2,'Base box with visual origin z = 0.05'],[3,'Turntable cylinder with visual origin z = 0.02 (frame at its bottom)'],[1,'Joint type continuous'],[2,'Joint origin z = 0.1'],[1,'Axis 0 0 1'],[1,'Correct parent and child']],sol:R`<pre>&lt;link name="base"&gt;&lt;visual&gt;
  &lt;origin xyz="0 0 0.05" rpy="0 0 0"/&gt;
  &lt;geometry&gt;&lt;box size="0.3 0.3 0.1"/&gt;&lt;/geometry&gt;&lt;/visual&gt;&lt;/link&gt;
&lt;link name="table"&gt;&lt;visual&gt;
  &lt;origin xyz="0 0 0.02" rpy="0 0 0"/&gt;
  &lt;geometry&gt;&lt;cylinder length="0.04" radius="0.15"/&gt;&lt;/geometry&gt;&lt;/visual&gt;&lt;/link&gt;
&lt;joint name="turn" type="continuous"&gt;
  &lt;parent link="base"/&gt;&lt;child link="table"/&gt;
  &lt;origin xyz="0 0 0.1" rpy="0 0 0"/&gt;
  &lt;axis xyz="0 0 1"/&gt;
&lt;/joint&gt;</pre>Other correct choices of frame are fine if the shapes end up in the same place.`},{q:'Why can URDF not describe a delta robot properly?',marks:2,scheme:[[2,'A delta robot has closed loops and URDF is a tree']],sol:'Its arms join again at the platform, forming closed loops. URDF is a tree, where each link has only one parent.'}]},
{ id:'ur-c1', kind:'card', mins:1, q:'Four common URDF joint types?', a:'fixed, revolute (limits), continuous (no limits), prismatic (slides, limits)' },
{ id:'ur-c2', kind:'card', mins:1, q:'What does a joint origin mean?', a:"Where the child's frame sits in the parent's frame when the joint is at 0" },
{ id:'ur-c3', kind:'card', mins:1, q:'Where is a URDF cylinder drawn relative to its visual origin?', a:'Centred on it, half above and half below' },
{ id:'ur-c4', kind:'card', mins:1, q:R`Why <code>header: auto</code>?`, a:'It fills the time stamp with the current time' },
{ id:'ur-c5', kind:'card', mins:1, q:'Units and order of rpy?', a:'Radians: roll (x), pitch (y), yaw (z)' }
]},
{ id:'loop', name:'Closed-loop control and disturbance', marks:4, learn:40, order:14,
lesson: R`<p><b>Open loop:</b> the controller acts without looking at the result. Simple and cheap, but any mistake in the model or any disturbance goes straight to the output. <b>Feed forward:</b> also open loop, but it measures the disturbances and allows for them. <b>Closed loop:</b> measure the output, compare it with what you want, and act on the difference (the <b>error</b>).</p>${figBlock()}
<p>\(r\) wanted value, \(\varepsilon\) error, \(G\) controller gain, \(u\) drive signal, \(P\) the system, \(d\) disturbance, \(v\) output, \(H\) sensor.</p>
<p><b>Derivation.</b> Write what each block says:</p>
\[m=Hv,\quad \varepsilon=r-m,\quad u=G\varepsilon,\quad v=Pu+d\]
<p>Put them together: \(v=GP(r-Hv)+d\). Collect \(v\): \(v(1+GPH)=GPr+d\). So</p>
\[v=\frac{GP}{1+GPH}\,r+\frac{1}{1+GPH}\,d\]
<p><b>High gain.</b> As \(G\to\infty\) the first fraction tends to \(1/H\) and the second to 0. So \(v\to r/H\), and with \(H=1\) the output equals the wanted value, whatever \(d\) or \(P\) are. Only the sensor matters, so it must be accurate.</p>
<p><b>Trouble with high gain.</b> Real systems have delay. By the time the controller sees the output, it has pushed too far, so it overshoots, then corrects too far the other way. This is <b>hunting</b>, and it can become unstable. High gain also amplifies sensor noise and can push the actuator to its limit. Example: a shower with a long pipe.</p>`,
items:[
{ id:'lp-ex1', kind:'example', mins:8, src:'new', q:R`<p>\(P=2\), \(H=1\), \(r=10\) and a steady disturbance \(d=-3\). Compare \(G=2\) and \(G=50\).</p>`,
 steps:[{t:R`\(G=2\): \(GP=4\). \(v=\frac{4}{5}(10)+\frac{1}{5}(-3)=7.4\).`},{t:R`\(G=50\): \(GP=100\). \(v=\frac{100}{101}(10)+\frac{1}{101}(-3)=9.871\).`,hide:true},{t:R`Error falls from 2.6 to 0.129. The disturbance now adds only −0.03.`,hide:true},{t:'<b>But</b> \(G=50\) reacts 25 times harder to each error, so any delay or noise can make it hunt.'.replace(/\(G=50\\?\)/,R`\(G=50\)`),hide:true}]},
{ id:'lp-g1', kind:'question', mins:6, src:'new',
 gen(r){const G=r.pick([1,2,5,10,20,50,100]),P=r.pick([0.5,1,2,4]),H=r.pick([1,1,0.5,2]),rr=r.int(2,12),d=r.pick([-4,-3,-2,2,3,5]);const q=1+G*P*H,v=(G*P*rr+d)/q;
 return {p:{G,P,H,rr,d},q:R`<p>A closed loop has \(G=${G}\), \(P=${P}\), \(H=${H}\), \(r=${rr}\) and a constant disturbance \(d=${d}\) added at the output.</p>`,
 parts:[{q:'Find the output v.',marks:4,ans:{v,tol:0.01},scheme:[[2,'Correct formula with both terms'],[1,'Numbers put in'],[1,'Correct value']],sol:R`\(v=\frac{${n2(G*P)}(${rr})+(${d})}{1+${n2(G*P*H)}}=${n2(v,4)}\)`},{q:'How much of v comes from the disturbance?',marks:2,ans:{v:d/q,tol:0.01},scheme:[[1,'d / (1 + GPH)'],[1,'Correct value']],sol:R`\(${d}/${n2(q)}=${n2(d/q,4)}\)`},{q:'What would v tend to with very high gain?',marks:2,ans:{v:rr/H,tol:0.001},scheme:[[2,'r / H']],sol:R`\(r/H=${rr}/${H}=${n2(rr/H,3)}\)`}]};},
 check(p){const f=(d)=>{let a=-1e4,b=1e4;for(let i=0;i<200;i++){const m=(a+b)/2;(p.P*p.G*(p.rr-p.H*m)+d-m>0)?a=m:b=m;}return (a+b)/2;};const v=f(p.d);return [v,v-f(0),p.rr/p.H];}},
{ id:'lp-q1', kind:'question', mins:10, src:'new', q:'<p>An oven has a heater, a thermostat and a door that people keep opening.</p>',
 parts:[{q:'Draw the closed loop and label every signal for this oven.',marks:5,scheme:[[2,'Loop with comparison, controller, system, sensor'],[2,'Signals labelled: wanted temperature, error, heater power, real temperature, measured temperature'],[1,'Door opening shown as the disturbance']],sol:R`${figBlock()} r: wanted temperature. ε: temperature error. G: thermostat. u: heater power. P: oven. d: heat lost through the door. v: real temperature. H: temperature sensor. m: measured temperature.`},{q:'Would open loop control work here? Explain.',marks:3,scheme:[[1,'Poorly'],[2,'It cannot see the temperature drop, or changes in the oven']],sol:'Not well. A fixed heater setting cannot react when the door is opened or the room is colder. The temperature drifts and nothing corrects it.'},{q:'Name three effects of raising the gain a lot.',marks:3,scheme:[[1,'Smaller steady error'],[1,'Less effect from the disturbance'],[1,'Hunting or instability because of delay, or noise amplified']],sol:'The steady error gets smaller. The disturbance matters less. The temperature may hunt above and below the target because of the delay in heating.'}]},
{ id:'lp-c1', kind:'card', mins:1, q:'Closed-loop output with a disturbance?', a:R`\(v=\dfrac{GP}{1+GPH}r+\dfrac{1}{1+GPH}d\)` },
{ id:'lp-c2', kind:'card', mins:1, q:'What does v tend to for very high gain?', a:R`\(r/H\), and the disturbance term goes to 0` },
{ id:'lp-c5', kind:'card', mins:1, q:'Steady-state error of a loop with P = 1, H = 1, gain G and input r?', a:R`\(\dfrac{r}{1+G}\)` },
{ id:'lp-c3', kind:'card', mins:1, q:'What is hunting and what causes it?', a:'Swinging above and below the target. High gain with delay round the loop.' },
{ id:'lp-c4', kind:'card', mins:1, q:'Open loop, feed forward, closed loop?', a:'Open: no measurement. Feed forward: measures disturbances. Closed: measures the output and uses the error.' }
]},
{ id:'laplace', name:'Laplace, transfer functions, final value', marks:5, learn:60, order:16,
lesson: R`<p>The <b>Laplace transform</b> turns a differential equation in time \(t\) into ordinary algebra in \(s\).</p>
\[F(s)=\int_0^\infty F(t)\,e^{-st}\,dt\]
<p><b>Memorise</b> (starting from rest):</p>
<table><tr><th>Time</th><th>Laplace</th></tr><tr><td>step of height \(A\)</td><td>\(A/s\)</td></tr><tr><td>impulse</td><td>1</td></tr><tr><td>ramp \(kt\)</td><td>\(k/s^2\)</td></tr><tr><td>\(\sin\omega t\)</td><td>\(\omega/(s^2+\omega^2)\)</td></tr><tr><td>\(dx/dt\)</td><td>\(sX(s)\)</td></tr><tr><td>\(d^2x/dt^2\)</td><td>\(s^2X(s)\)</td></tr><tr><td>\(\int x\,dt\)</td><td>\(X(s)/s\)</td></tr></table>
<p><b>Step from the definition:</b> \(\int_0^\infty 1\cdot e^{-st}dt=\left[-\tfrac1s e^{-st}\right]_0^\infty=0-(-\tfrac1s)=\tfrac1s\).</p>
<p><b>Transfer function</b> = output ÷ input, in \(s\).</p>
<p><b>Final value theorem:</b> where the output settles: \[\lim_{t\to\infty}x(t)=\lim_{s\to0}sX(s)\] Use it only if the output really settles.</p>
<p><b>The routine</b></p><ol><li>Swap each derivative for a power of \(s\).</li><li>Collect the output on one side.</li><li>Divide to get output ÷ input.</li><li>Multiply by the input, such as \(A/s\).</li><li>Multiply by \(s\), then put \(s=0\).</li></ol>
<p><b>Second-order system:</b> \(m\ddot x+D\dot x+Hx=Ki\). \(m\): mass (inertia). \(D\): damping. \(H\): spring stiffness. \(K\): force per amp. Then \[\frac{X(s)}{I(s)}=\frac{K}{ms^2+Ds+H}\] and a step \(A\) settles at \(KA/H\). Low damping makes it overshoot and ring first. High damping makes it slow.</p>${figSteps()}`,
items:[
{ id:'la-ex1', kind:'example', mins:10, src:'new', q:R`<p>A spring-loaded valve obeys \(0.2\ddot x+3\dot x+50x=4i\), with \(x\) in metres and \(i\) in amps. Find the transfer function and where it settles after the current steps from 0 to 1.5 A.</p>`,
 steps:[{t:R`Laplace, from rest: \(0.2s^2X+3sX+50X=4I\).`},{t:R`Collect \(X\): \(X(0.2s^2+3s+50)=4I\), so \(\dfrac{X}{I}=\dfrac{4}{0.2s^2+3s+50}\).`,hide:true},{t:R`Step input: \(I=1.5/s\). \(X=\dfrac{6}{s(0.2s^2+3s+50)}\).`,hide:true},{t:R`Final value: \(\lim_{s\to0}sX=6/50=0.12\) m.`,hide:true},{t:R`<b>Check.</b> At rest the derivatives are 0, so \(50x=4(1.5)\) and \(x=0.12\). Same answer.`},{t:R`<b>Describe it.</b> \(D^2=9\) is less than \(4mH=40\), so it overshoots and rings before settling at 0.12 m.`}]},
{ id:'la-g1', kind:'question', mins:9, src:'new',
 gen(r){const m=r.pick([0.1,0.2,0.5,1,2]),D=r.pick([2,3,5,8,10]),H=r.pick([20,25,40,50,80]),K=r.pick([1,2,4,5]),A=r.pick([0.5,1,2,3]);const osc=D*D<4*m*H;
 return {p:{m,D,H,K,A},q:R`<p>An actuator obeys \(${m}\ddot x+${D}\dot x+${H}x=${K}i\) (metres, amps). The current steps from 0 to ${A} A.</p>`,
 parts:[{q:'Write the transfer function X(s)/I(s).',marks:4,scheme:[[2,'Derivatives replaced by s and s²'],[1,'X collected'],[1,'Correct fraction']],sol:R`\(\dfrac{X}{I}=\dfrac{${K}}{${m}s^2+${D}s+${H}}\)`},{q:'Use the final value theorem to find where it settles, in metres.',marks:4,ans:{v:K*A/H,tol:0.01,unit:'m'},scheme:[[1,'Input is A/s'],[1,'Theorem stated'],[2,'Correct value']],sol:R`\(\lim_{s\to0}s\cdot\dfrac{${K}}{${m}s^2+${D}s+${H}}\cdot\dfrac{${A}}{s}=\dfrac{${n2(K*A)}}{${H}}=${n2(K*A/H,4)}\) m`},{q:'Will it overshoot? Say how you know.',marks:2,scheme:[[2,'Compares D² with 4mH and concludes correctly']],sol:`D² = ${D*D} and 4mH = ${n2(4*m*H)}. ${osc?'D² is smaller, so it is underdamped: it overshoots and rings.':D*D===4*m*H?'They are equal: it is critically damped, with no overshoot.':'D² is larger, so it is overdamped: no overshoot.'}`}]};},
 check(p){let x=0,v=0;const dt=1e-4;for(let i=0;i<400000;i++){v+=dt*(p.K*p.A-p.D*v-p.H*x)/p.m;x+=dt*v;if(i%2000===0&&Math.abs(v)<1e-9&&i>50000)break;}return [x];}},
{ id:'la-c1', kind:'card', mins:1, q:'Definition of the Laplace transform?', a:R`\(F(s)=\int_0^\infty F(t)e^{-st}dt\)` },
{ id:'la-c2', kind:'card', mins:1, q:'Laplace of a step of height A? Of dx/dt and d²x/dt² from rest?', a:R`\(A/s\), \(sX\), \(s^2X\)` },
{ id:'la-c3', kind:'card', mins:1, q:'Final value theorem?', a:R`\(\lim_{t\to\infty}x(t)=\lim_{s\to0}sX(s)\), if it settles` },
{ id:'la-c4', kind:'card', mins:1, q:R`Transfer function of \(m\ddot x+D\dot x+Hx=Ki\)?`, a:R`\(\dfrac{K}{ms^2+Ds+H}\)` },
{ id:'la-c5', kind:'card', mins:1, q:'DC motor: angle over voltage?', a:R`\(\dfrac{k}{s[(Ls+R)(Js+b)+kK]}\)` }
]},
{ id:'pid', name:'PID control and simulation', marks:2, learn:35, order:17,
lesson: R`<p>A <b>PID controller</b> adds three actions on the error \(\varepsilon\):</p>
\[u=K_P\,\varepsilon+K_I\int\varepsilon\,dt+K_D\frac{d\varepsilon}{dt}\qquad G(s)=K_P+\frac{K_I}{s}+K_Ds\]
<ul><li><b>Proportional:</b> push in proportion to the error now. More gives a faster response but more overshoot. Under a steady load, a <b>steady-state error</b> is left.</li><li><b>Integral:</b> adds up past error, so it removes the steady-state error. Too much causes overshoot and slow swings.</li><li><b>Differential:</b> reacts to how fast the error changes, so it acts as a brake and damps the swings. It cannot control alone, because a constant error gives it nothing. It amplifies noise.</li></ul>
<p><b>Ziegler–Nichols tuning.</b> Set \(K_I=K_D=0\). Raise \(K_P\) until the output swings steadily. Note that gain \(K_u\) and the period \(T_u\).</p>
<table><tr><th></th><th>\(K_P\)</th><th>\(K_I\)</th><th>\(K_D\)</th></tr><tr><td>P</td><td>0.5 \(K_u\)</td><td></td><td></td></tr><tr><td>PI</td><td>0.45 \(K_u\)</td><td>1.2 \(K_P/T_u\)</td><td></td></tr><tr><td>PID</td><td>0.6 \(K_u\)</td><td>2 \(K_P/T_u\)</td><td>\(K_PT_u/8\)</td></tr></table>
<p><b>Slide difference:</b> the lecture prints \(K_u\), not \(K_P\), in the last two columns. <b>In the exam write the table above</b>, with \(K_P\), and add “\(K_P\) is the value from the first column”. Do not use the slide version: it gives gains that are too high.</p>
<p><b>In a computer,</b> sampled every \(T\): \[u_k=u_{k-1}+K_P(\varepsilon_k-\varepsilon_{k-1})+K_IT\varepsilon_k+\frac{K_D}{T}(\varepsilon_k-2\varepsilon_{k-1}+\varepsilon_{k-2})\]</p>
<p><b>Euler's method</b> simulates a system in small steps: new value = old value + rate × \(dt\). Split a second-order equation into two first-order ones using \(v=dx/dt\). A smaller \(dt\) is more accurate but slower.</p>`,
items:[
{ id:'pi-ex1', kind:'example', mins:7, src:'new', q:R`<p>A robot joint holding a weight stops 3° short. Raising \(K_P\) makes it shake. What would you change and why?</p>`,
 steps:[{t:'<b>Diagnose.</b> 3° short under a constant load is a steady-state error. P control needs some error to make any torque.'},{t:R`<b>Add integral.</b> The error keeps adding up until the torque holds the weight with no error left.`,hide:true},{t:R`<b>Shaking.</b> High \(K_P\) with delay causes hunting. Lower \(K_P\) a little and add \(K_D\), which brakes the joint as it nears the target.`,hide:true},{t:R`<b>Limit.</b> Keep \(K_I\) small enough to avoid slow overshoot and \(K_D\) small enough not to amplify sensor noise.`,hide:true}]},
{ id:'pi-g1', kind:'question', mins:7, src:'new',
 gen(r){const Kp=r.int(1,6),Ki=r.int(1,8)/2,Kd=r.int(1,5)/10,T=r.pick([0.1,0.2,0.5]),e2=r.int(6,10),e1=e2-r.int(1,3),e0=e1-r.int(1,3),u=r.int(2,20);const P=Kp*(e0-e1),I=Ki*T*e0,D=Kd/T*(e0-2*e1+e2),v=u+P+I+D;
 return {p:{Kp,Ki,Kd,T,e0,e1,e2,u},q:R`<p>A digital PID has \(K_P=${Kp}\), \(K_I=${Ki}\), \(K_D=${Kd}\) and samples every ${T} s. The last three errors were ${e2}, ${e1} and ${e0} (newest). The previous output was ${u}.</p>`,
 parts:[{q:'Find the new output.',marks:5,ans:{v:z0(v),tol:0.01},scheme:[[2,'Correct update formula'],[2,'All three terms correct'],[1,'Correct total']],sol:R`P: \(${Kp}(${e0-e1})=${n2(P,3)}\). I: \(${Ki}(${T})(${e0})=${n2(I,3)}\). D: \(\frac{${Kd}}{${T}}(${e0-2*e1+e2})=${n2(D,3)}\). New output \(${u}+(${n2(P,3)})+${n2(I,3)}+(${n2(D,3)})=${n2(v,3)}\).`}]};},
 check(p){const f=(a,b,S)=>p.Kp*a+p.Ki*p.T*S+p.Kd*(a-b)/p.T;const v=p.u+f(p.e0,p.e1,p.e0+p.e1+p.e2)-f(p.e1,p.e2,p.e1+p.e2);return [Math.abs(v)<1e-9?0:v];}},
{ id:'pi-q1', kind:'question', mins:10, src:'new', q:'<p>Answer without notes.</p>',
 parts:[{q:'Draw a PID controller and write its equation in time and in s.',marks:6,scheme:[[2,'Three parallel paths added together'],[2,'Time equation'],[2,'Laplace form']],sol:R`The error goes into three parallel boxes, \(K_P\varepsilon\), \(K_I\int\varepsilon\,dt\) and \(K_D\,d\varepsilon/dt\), and the outputs are added to give \(u\). \(G(s)=K_P+K_I/s+K_Ds\).`},{q:R`A motor swings steadily when \(K_P=8\), with a period of 0.5 s. Give Ziegler–Nichols PID gains.`,marks:4,scheme:[[1,'K_u = 8, T_u = 0.5 identified'],[1,'K_P = 4.8'],[1,'K_I = 2K_P/T_u = 19.2'],[1,'K_D = K_P T_u/8 = 0.3']],sol:R`\(K_P=0.6(8)=4.8\). \(K_I=2(4.8)/0.5=19.2\). \(K_D=4.8(0.5)/8=0.3\). (The slide version with \(K_u\) gives \(K_I=32\), \(K_D=0.5\).)`}]},
{ id:'pi-q2', kind:'question', mins:7, src:'new', q:R`<p>Simulate \(2\ddot x+4\dot x+10x=0\) with Euler's method, \(dt=0.1\), starting at \(x=1\), \(v=0\).</p>`,
 parts:[{q:'Write the two first-order equations.',marks:2,scheme:[[1,'dx = v dt'],[1,'dv = −(4v + 10x)/2 dt']],sol:R`\(dx=v\,dt\) and \(dv=-(2v+5x)\,dt\).`},{q:'Find x and v after two steps, using old values for both updates.',marks:4,scheme:[[2,'Step 1: x = 1, v = −0.5'],[2,'Step 2: x = 0.95, v = −0.9']],sol:R`Step 1: \(x=1+0=1\), \(v=0-(0+5)(0.1)=-0.5\). Step 2: \(x=1-0.05=0.95\), \(v=-0.5-(-1+5)(0.1)=-0.9\).`}]},
{ id:'pi-c1', kind:'card', mins:1, q:'What does each of P, I and D do?', a:'P: reacts to error now. I: removes steady-state error. D: damps swings.' },
{ id:'pi-c2', kind:'card', mins:1, q:'PID in Laplace form?', a:R`\(K_P+K_I/s+K_Ds\)` },
{ id:'pi-c3', kind:'card', mins:1, q:'How do you find the Ziegler–Nichols ultimate gain?', a:R`Turn off I and D. Raise \(K_P\) until the output swings steadily. That gain is \(K_u\) and the period is \(T_u\).` },
{ id:'pi-c7', kind:'card', mins:1, q:'Ziegler–Nichols PID gains from \\(K_u\\) and \\(T_u\\)?', a:R`\(K_P=0.6K_u\), \(K_I=2K_P/T_u\), \(K_D=K_PT_u/8\)` },
{ id:'pi-c4', kind:'card', mins:1, q:'One step of Euler’s method?', a:R`\(x_{n+1}=x_n+\dot x\,dt\)` }
]},
{ id:'motor-drive', name:'H-bridges and servos', marks:3, learn:30, order:18,
lesson: R`<p>A computer pin gives a few milliamps. A motor needs amps. A <b>transistor</b> (usually a power MOSFET) acts as a switch. A diode across the motor protects the switch from the voltage spike when the motor is turned off.</p>
<p>An <b>H-bridge</b> uses four switches so current can flow through the motor either way.</p>${figH(['A','D'],'A and D on')}
<table><tr><th>On</th><th>Result</th></tr><tr><td>A and D</td><td>turns one way (clockwise)</td></tr><tr><td>C and B</td><td>current reversed: turns the other way</td></tr><tr><td>B and D</td><td><b>brake</b>: the motor is short-circuited. It acts as a generator and its own current opposes the motion. A and C together also brake, for the same reason</td></tr><tr><td>none</td><td><b>freewheel</b>: no current, friction slows it</td></tr><tr><td>A and B (or C and D)</td><td><b>never</b>: short circuit from supply to ground</td></tr></table>
<p><b>Speed:</b> switch A on and off quickly while D stays on. This is <b>pulse width modulation (PWM)</b>. Duty cycle = on time ÷ whole period. Average voltage = duty × supply.</p>
<p>A <b>servo</b> = actuator + position sensor + controller, in a closed loop. A radio-control servo is told its angle by a pulse of 1 to 2 ms, repeated every 20 ms. 1.5 ms is the centre. A potentiometer measures the real angle.</p>`,
items:[
{ id:'hb-ex1', kind:'example', mins:6, src:'new', q:'<p>A cart motor runs from 12 V through an H-bridge. It must go forwards at about a quarter power, stop quickly at a wall, then reverse at full speed. Give the switch states.</p>',
 steps:[{t:'Forwards: D on, A switched with a 25% duty cycle. Average voltage 0.25 × 12 = 3 V.'},{t:'Stop quickly: A and C off, B and D on. The motor is shorted and brakes itself.',hide:true},{t:'Reverse: B and D off first, then C and B on fully.',hide:true},{t:'<b>Safety:</b> leave a short gap with everything off when changing over, so A and B are never on together.',hide:true}]},
{ id:'hb-g1', kind:'question', mins:4, src:'new',
 gen(r){const V=r.pick([5,6,9,12,24]),f=r.pick([500,1000,2000,5000]),d=r.pick([10,20,25,40,60,75,80]);return {p:{V,f,d},q:`<p>An H-bridge runs a motor from ${V} V with PWM at ${f} Hz. The top switch is on for ${n2(d*10000/f,3)} µs in each period.</p>`,parts:[{q:'Duty cycle in percent?',marks:2,ans:{v:d,tol:0.01,unit:'%'},scheme:[[1,'Period = 1/f'],[1,'On time ÷ period']],sol:`Period = ${n2(1e6/f,1)} µs. Duty = ${d}%.`},{q:'Average motor voltage?',marks:1,ans:{v:V*d/100,tol:0.01,unit:'V'},scheme:[[1,'Duty × supply']],sol:`${d/100} × ${V} = ${n2(V*d/100,3)} V`}]};},check(p){const on=p.d*10000/p.f*1e-6;return [on*p.f*100,p.V*on/(1/p.f)];}},
{ id:'hb-q1', kind:'question', mins:9, src:'new', q:`<p>Switch states are shown.</p>${figH(['B','D'],'state 1')}${figH(['C','B'],'state 2')}`,
 parts:[{q:'What does the motor do in each state? Explain using the current.',marks:5,scheme:[[3,'State 1: braking; motor shorted, generated current opposes motion'],[2,'State 2: turns the opposite way to A and D; current reversed']],sol:'State 1: both ends of the motor are joined to 0 V, so it is short-circuited. While turning it generates a voltage, which drives a current that opposes the motion, so it brakes. State 2: current flows from C through the motor to B, the reverse of the A and D path, so it turns the other way.'},{q:'What happens if A and B close together? How is it avoided?',marks:3,scheme:[[2,'Supply shorted to ground, very large current, damage'],[1,'Dead time or interlocking logic']],sol:'The supply is shorted straight to ground through two switches. A very large current destroys them. Use a short dead time or logic that prevents both being on.'}]},
{ id:'hb-q2', kind:'question', mins:6, src:'new', q:'<p>A radio-control servo turns a robot head.</p>',
 parts:[{q:'Name the three parts of a servo and explain how it holds its angle when pushed.',marks:5,scheme:[[3,'Actuator, position sensor (transducer), controller'],[2,'Push creates an error, so the controller drives the motor back']],sol:'A motor with gears, a potentiometer that measures the angle, and a controller. If the head is pushed, the measured angle differs from the commanded one. The controller drives the motor to reduce this error.'},{q:'How is the angle commanded?',marks:2,scheme:[[1,'Pulse width 1 to 2 ms'],[1,'Every 20 ms']],sol:'By the width of a pulse, from 1 ms at one end to 2 ms at the other, repeated about every 20 ms.'}]},
{ id:'hb-c1', kind:'card', mins:1, q:'H-bridge: which switches brake the motor?', a:'Both lower switches on (B and D), which shorts the motor. Both upper switches (A and C) also brake it.' },
{ id:'hb-c2', kind:'card', mins:1, q:'H-bridge: how is speed controlled?', a:'PWM: switch one device on and off; the duty cycle sets the average voltage' },
{ id:'hb-c3', kind:'card', mins:1, q:'Three parts of a servo?', a:'Actuator, transducer (position sensor), controller' }
]},
{ id:'sensors', name:'Actuators and sensors', marks:2, learn:35, order:19,
lesson: R`<table><tr><th></th><th>For</th><th>Against</th></tr><tr><td><b>Hydraulic</b> (oil)</td><td>huge force for its size, stiff, no sparks</td><td>costly, plumbing, leaks</td></tr><tr><td><b>Pneumatic</b> (air)</td><td>cheap, clean, no fire risk</td><td>air squashes, so precise control is hard; noisy</td></tr><tr><td><b>Electric</b></td><td>easy and accurate to control, clean, common</td><td>low power for its weight, gears add backlash, sparks</td></tr></table>
<p><b>Pascal's principle:</b> pressure is the same throughout an enclosed fluid, so \(F_b=F_a(r_b/r_a)^2\). Power = pressure × flow rate.</p>
<p><b>Stepper motor:</b> turns in fixed steps as coils are switched on in turn, so it can hold a position without a sensor.</p><ul><li>Full step: AB, BC, CD, DA. Most torque.</li><li>Half step: A, AB, B, BC, C, … Twice the resolution, less torque.</li><li>Microstep: share current between two coils for very fine steps.</li></ul>
<p>With \(X\) stator poles and \(Y\) rotor poles, one step is \(\left|\dfrac{360}{Y}-\dfrac{360}{X}\right|\) degrees.</p>
<p><b>Measuring chain:</b> transducer (turns the quantity into a signal), signal conditioning (amplify, filter, isolate, linearise), display or recorder. An ideal transducer is linear, selective, fast, easy to service and does not disturb what it measures.</p>
<p><b>Position sensors:</b> potentiometer (cheap, wears), LVDT (moving iron core between coils, very long life), optical encoder.</p>
<p><b>Gray code</b> changes only one bit between neighbours, so an encoder on a boundary is wrong by at most one step. Binary to Gray: copy the first bit, then XOR each neighbouring pair. Gray to binary: copy the first bit, then XOR each new Gray bit with the last binary bit you found.</p>`,
items:[
{ id:'se-ex1', kind:'example', mins:6, src:'new', q:'<p>Convert binary 1101 to Gray, then convert it back.</p>',
 steps:[{t:'Copy the first bit: 1.'},{t:R`XOR neighbours: \(1\oplus1=0\), \(1\oplus0=1\), \(0\oplus1=1\). Gray = 1011.`,hide:true},{t:R`Back: copy 1. Then \(1\oplus0=1\), \(1\oplus1=0\), \(0\oplus1=1\). Binary = 1101. Correct.`,hide:true}]},
{ id:'se-g1', kind:'question', mins:4, src:'new',
 gen(r){const a=r.int(3,15),b=r.int(3,15),g=x=>x^(x>>1),s=x=>x.toString(2).padStart(4,'0');return {p:{},q:'<p>Use four bits.</p>',parts:[{q:`Convert binary ${s(a)} to Gray code.`,marks:2,ans:{text:s(g(a))},scheme:[[1,'First bit copied'],[1,'Neighbours XORed correctly']],sol:`${s(g(a))}`},{q:`Convert Gray code ${s(g(b))} to binary.`,marks:2,ans:{text:s(b)},scheme:[[1,'First bit copied'],[1,'Each new bit XORed with the last binary bit']],sol:`${s(b)}`}]};}},
{ id:'se-g2', kind:'question', mins:5, src:'new',
 gen(r){const [X,Y]=r.pick([[4,3],[6,4],[8,6],[12,8],[12,10],[8,10],[6,8]]),ra=r.int(1,4),k=r.int(3,8),F0=r.pick([100,150,200,250,400]);const st=Math.abs(360/Y-360/X);return {p:{X,Y,ra,k,F0},q:`<p>Two short calculations.</p>`,parts:[{q:`A stepper has ${X} stator poles and ${Y} rotor poles. How many full steps make one turn?`,marks:3,ans:{v:360/st,tol:0.001},scheme:[[2,'Step angle'],[1,'360 ÷ step angle']],sol:R`Step \(=|360/${Y}-360/${X}|=${n2(st,2)}°\). Steps \(=360/${n2(st,2)}=${n2(360/st)}\).`},{q:`A hydraulic lift has a small piston of radius ${ra} cm and a large one of radius ${ra*k} cm. What force, in newtons, comes from pushing with ${F0} N?`,marks:3,ans:{v:F0*k*k,tol:0.001,unit:'N'},scheme:[[1,'Equal pressure'],[1,'Radius ratio squared'],[1,'Correct force']],sol:R`\(${F0}\times(${ra*k}/${ra})^2=${F0*k*k}\) N`}]};},
 check(p){const A=Math.PI*p.ra**2,B=Math.PI*(p.ra*p.k)**2;return [p.X*p.Y/Math.abs(p.X-p.Y),p.F0/A*B];}},
{ id:'se-q1', kind:'question', mins:8, src:'new', q:'<p>Choose hydraulic, pneumatic or electric actuators for each and justify.</p>',
 parts:[['A digger arm','Hydraulic','very high force from a small cylinder, and stiff'],['A fast gripper that only opens and closes in a food factory','Pneumatic','cheap, clean, and only two positions are needed'],['A precise pick-and-place arm for circuit boards','Electric','accurate, easy to control in a closed loop, and clean']].map(x=>({q:x[0],marks:3,scheme:[[1,x[1]],[2,'Reason: '+x[2]]],sol:`${x[1]}: ${x[2]}.`}))},
{ id:'se-c5', kind:'card', mins:1, q:'Lever: what load balances force F?', a:'Force × its distance from the fulcrum = load × its distance from the fulcrum' },
{ id:'se-c6', kind:'card', mins:1, q:'Two gears in mesh: how do their speeds compare?', a:'Speed × number of teeth is the same for both, and they turn in opposite directions' },
{ id:'se-c7', kind:'card', mins:1, q:'Transistor driving a relay: why the resistor, the diode and the relay?', a:'Resistor limits the base current. Diode absorbs the voltage spike when the coil turns off. Relay switches the load and isolates it from the computer.' },
{ id:'se-c1', kind:'card', mins:1, q:'Why do encoders use Gray code?', a:'Only one bit changes between neighbours, so a reading on a boundary is wrong by at most one step' },
{ id:'se-c2', kind:'card', mins:1, q:'Main drawback of pneumatic actuators for precise motion?', a:'Air is compressible, so position control is hard' },
{ id:'se-c3', kind:'card', mins:1, q:'Full step and half step sequences?', a:'Full: AB, BC, CD, DA. Half: A, AB, B, BC, C, CD, D, DA.' },
{ id:'se-c4', kind:'card', mins:1, q:'Five features of an ideal transducer?', a:'Linear, selective, does not disturb the quantity, fast enough, serviceable' }
]},
{ id:'robot-types', name:'Robot types and the Jacobian', marks:2, learn:30, order:21,
lesson: R`<p>Three joints can place a hand anywhere in 3D. The main types are named by their joints, from the base out.</p>
<table><tr><th>Type</th><th>Joints</th><th>Position</th><th>Use</th></tr><tr><td>Cartesian</td><td>PPP</td><td>\((x,y,z)\)</td><td>easy to control, box-shaped workspace, bulky</td></tr><tr><td>Cylindrical (polar)</td><td>RPP or PRP</td><td>\((H\cos\theta,\,H\sin\theta,\,z)\)</td><td>reaching into shelves</td></tr><tr><td>Spherical</td><td>RRP</td><td>\((L\cos\theta\cos\phi,\,L\cos\theta\sin\phi,\,L\sin\theta)\)</td><td>long reach from one point</td></tr><tr><td>SCARA</td><td>RRP</td><td>2R arm in x-y, plus \(z\)</td><td>fast pick and place, stiff vertically</td></tr><tr><td>Articulated</td><td>RRR</td><td>2R arm in a vertical plane, turned by \(\phi\)</td><td>most flexible, reaches round things</td></tr></table>
<p>Here \(\theta\) is the angle above the ground and \(\phi\) the angle round the base.</p>
<p>To set the hand's <b>orientation</b> too, add a wrist with three more joints: roll, pitch and yaw. If the three axes meet at one point it is a <b>spherical wrist</b>. More than six joints gives many ways to reach the same pose: useful for avoiding obstacles, but the inverse problem has endless solutions.</p>
<p><b>Jacobian \(J\):</b> a table of slopes that turns small joint changes into small hand movements: \[\begin{bmatrix}dx\\dy\end{bmatrix}=J\begin{bmatrix}d\theta_1\\d\theta_2\end{bmatrix},\quad J=\begin{bmatrix}\partial x/\partial\theta_1&\partial x/\partial\theta_2\\\partial y/\partial\theta_1&\partial y/\partial\theta_2\end{bmatrix}\]</p>
<p>To move the hand by a small amount, use \(d\theta=J^{-1}dx\). It is only accurate for <b>small</b> steps, because the slopes change as the arm moves. If \(\det J=0\) (arm straight), there is no inverse: a <b>singularity</b>.</p>`,
items:[
{ id:'rt-ex1', kind:'example', mins:8, src:'new', q:R`<p>Find the Jacobian of a flat two-link arm and evaluate it for \(L_1=L_2=1\), \(\theta_1=0\), \(\theta_2=90°\).</p>`,
 steps:[{t:R`\(x=L_1\cos\theta_1+L_2\cos(\theta_1+\theta_2)\), \(y=L_1\sin\theta_1+L_2\sin(\theta_1+\theta_2)\).`},{t:R`Differentiate: \[J=\begin{bmatrix}-L_1S_1-L_2S_{12}&-L_2S_{12}\\L_1C_1+L_2C_{12}&L_2C_{12}\end{bmatrix}\]`,hide:true},{t:R`Numbers: \(S_1=0,C_1=1,S_{12}=1,C_{12}=0\). \(J=\begin{bmatrix}-1&-1\\1&0\end{bmatrix}\).`,hide:true},{t:R`<b>Meaning.</b> Turning joint 1 by 0.01 rad moves the hand by (−0.01, 0.01).`}]},
{ id:'rt-g1', kind:'question', mins:6, src:'new',
 gen(r){const L=r.int(2,6)/2,t=r.pick([15,30,45,60,75]),f=r.pick([20,30,45,60,90,120,150]);const x=L*Math.cos(rad(t))*Math.cos(rad(f)),y=L*Math.cos(rad(t))*Math.sin(rad(f)),z=L*Math.sin(rad(t));return {p:{L,t,f},q:R`<p>A spherical robot has its arm extended to ${L} m, raised ${t}° above the ground and turned ${f}° round from the x axis.</p>`,parts:[{q:'x?',marks:2,ans:{v:z0(x),tol:0.02},scheme:[[1,'Ground distance is L cosθ'],[1,'Correct x']],sol:`${L} cos${t}° cos${f}° = ${n2(x,3)}`},{q:'y?',marks:1,ans:{v:y,tol:0.02},scheme:[[1,'Correct y']],sol:`${L} cos${t}° sin${f}° = ${n2(y,3)}`},{q:'z?',marks:1,ans:{v:z,tol:0.02},scheme:[[1,'L sinθ']],sol:`${L} sin${t}° = ${n2(z,3)}`}]};},
 check(p){const q=Math.PI/180;let v=[p.L,0,0];const a=p.t*q;v=[v[0]*Math.cos(a),0,v[0]*Math.sin(a)];const b=p.f*q;const X=v[0]*Math.cos(b);return [Math.abs(X)<1e-9?0:X,v[0]*Math.sin(b),v[2]];}},
{ id:'rt-q1', kind:'question', mins:9, src:'new', q:'<p>Answer without notes.</p>',
 parts:[{q:'Recommend a robot type for placing chips on a circuit board quickly. Justify and give its joints.',marks:4,scheme:[[1,'SCARA'],[1,'RRP'],[2,'Fast in the horizontal plane, stiff vertically, easy to program']],sol:'SCARA, joints RRP. Its two parallel vertical hinges move quickly over the board and the slide presses down. It is stiff vertically and gives way slightly sideways, which helps insertion.'},{q:'A six-joint arm has a spherical wrist. What does this mean and why is it useful?',marks:4,scheme:[[2,'Three wrist axes meet at one point'],[2,'Position and orientation can be solved separately']],sol:'The three wrist axes meet at one point. Turning the wrist does not move that point, so the first three joints set position and the last three set orientation. This makes the inverse problem simpler.'},{q:'Why must Jacobian steps be small?',marks:2,scheme:[[2,'It is a straight-line approximation that changes with the angles']],sol:'The Jacobian gives the slopes at one position. They change as the arm moves, so a large step gives a wrong result. Take small steps and recalculate.'}]},
{ id:'rt-c1', kind:'card', mins:1, q:'Joints of Cartesian, spherical, SCARA and articulated robots?', a:'PPP, RRP, RRP, RRR' },
{ id:'rt-c2', kind:'card', mins:1, q:'What does the Jacobian do?', a:'Turns small joint changes into small hand movements. Its inverse does the reverse.' },
{ id:'rt-c3', kind:'card', mins:1, q:'What is a spherical wrist?', a:'A wrist whose three axes meet at one point' }
]},
{ id:'cspace', name:'Reading a configuration space figure', marks:6, learn:45, order:8.5,
lesson: R`<p>The arm has two joints, so two numbers \((\theta_1,\theta_2)\) describe the whole pose. That pair is <b>one point</b> in the configuration space (C-space). Moving the arm traces a line of points.</p>
${figWork([tri(1.3,60,.45),tri(3,-60,.45)],2,1.5,[150,-60])}${figC(cs_grid([tri(1.3,60,.45),tri(3,-60,.45)],2,1.5,60),'shaded = C-obs, white = C-free')}
<p><b>How each obstacle looks</b></p><ul>
<li><b>T1 is inside the inner circle</b>, so <b>link 1</b> can hit it. When link 1 hits, no \(\theta_2\) helps. Every \(\theta_2\) is blocked, which gives a <b>full vertical bar</b> at the angle of T1 (here 60°). The parts sticking out of the bar are link 2 hitting T1.</li>
<li><b>T2 is between the circles</b>, so only <b>link 2</b> can reach it. It gives a <b>small island</b> near \(\theta_1=-60°\).</li></ul>
<p>Nearer obstacles give wider bars. The \(\theta_1\) position of the shape is the direction of the obstacle from the base.</p>
<p><b>The torus.</b> \(-180°\) and \(180°\) are the same angle. So the left edge joins the right edge, and the top joins the bottom. A square joined this way is the surface of a doughnut, called a <b>torus</b>.</p>
<p><b>Counting separate free regions.</b> Always join the edges first.</p><ul><li>Islands only: 1 region.</li><li>One full bar: still <b>1 region</b>, because you can go round the other way through the edge.</li><li>Two separate full bars: <b>2 regions</b>. Three: 3.</li></ul>
<p><b>Why it matters.</b> The arm can move between two poses without a collision only if both points are in the same region. If they are in different regions, no planner can find a path.</p>
<p><b>Read the axes first.</b> Exam figures often run from 0 to 2π, not −180° to 180°. It is the same space, cut at a different place: −90° is the same as 3π/2.</p>`,
items:[
{ id:'cs-ex1', kind:'example', mins:8, src:'new, same skill as Autumn 2024 Q6b', q:R`<p>Link lengths are 2 and 1.5. Explain this C-space. Can the arm go from P to Q? From P to S?</p>${figWork([tri(1.3,60,.5),tri(1.3,-120,.5)],2,1.5,[0,40])}${figC(cs_grid([tri(1.3,60,.5),tri(1.3,-120,.5)],2,1.5,60),'',[[-20,0,'P'],[150,-40,'Q'],[-60,100,'S']])}`,
 steps:[{t:'<b>Bars.</b> T1 is in direction 60° and T2 in direction −120°. Both are inside the inner circle, so link 1 hits each of them whatever θ₂ is. That gives two full bars, at θ₁ = 60° and −120°.'},{t:'<b>Bumps on the bars.</b> With link 1 just clear, a folded link 2 can still hit the triangle.',hide:true},{t:'<b>Regions.</b> Join left and right edges. The part left of −120° and the part right of 60° are one region. The middle is another. So there are 2.',hide:true},{t:'<b>P to S:</b> yes, both are in the middle region. <b>P to Q:</b> no. They are in different regions, so link 1 would have to pass through a triangle.',hide:true}]},
{ id:'cs-g1', kind:'question', mins:7, src:'new, same skill as Autumn 2025 Q5c',
 gen(r){const L1=2,L2=1.5;let k,base,T,near,tries=0;const big=(T,n)=>cs_regions(cs_grid(T,L1,L2,n),true).filter(v=>v>n*n*.004).length;
  do{k=r.int(1,3);base=r.int(-170,170);T=[];near=[];for(let i=0;i<k;i++){const n=r.pick([true,true,false]);near.push(n);T.push(tri(n?r.pick([1.1,1.2,1.3]):r.pick([2.9,3]),base+i*360/Math.max(k,2)+r.int(-8,8),n?.45:.35));}}while(++tries<30&&(big(T,48)!==Math.max(1,near.filter(x=>x).length)||big(T,60)!==Math.max(1,near.filter(x=>x).length)));
  const g=cs_grid(T,L1,L2,60),bars=near.filter(x=>x).length,ans=Math.max(1,bars);
  return {p:{T,ans},q:R`<p>A 2R arm has link lengths 2 and 1.5. Both joints turn freely. The figures show its workspace and its C-space.</p>${figWork(T,L1,L2,[base+180/Math.max(k,2),20])}${figC(g)}`,
  parts:[{q:'How many obstacles make a full vertical bar?',marks:2,ans:{v:bars,tol:0},scheme:[[1,'Uses obstacles inside the inner circle'],[1,'Correct number']],sol:`${bars}. Only obstacles inside the inner circle can be hit by link 1, and then every θ₂ is blocked. (${near.map((n,i)=>`T${i+1}: ${n?'inside, bar':'outside, island'}`).join('; ')}.)`},{q:'How many separate connected free regions are there?',marks:3,ans:{v:ans,tol:0},scheme:[[1,'Joins opposite edges (torus)'],[1,'Correct number'],[1,'Reason given']],sol:`${ans}. ${bars===0?'With only islands, everything around them is connected.':bars===1?'One bar does not split the space, because the left and right edges are joined and the arm can go round the other way.':`${bars} bars cut the ring of θ₁ values into ${bars} pieces.`}`}]};},
 check(p){const n=48,z=cs_regions(cs_grid(p.T,2,1.5,n),true).filter(v=>v>n*n*.004).length;const g=cs_grid(p.T,2,1.5,72);let c=0;for(let i=0;i<72;i++)if(g[i].every(v=>v)&&!g[(i+71)%72].every(v=>v))c++;return [c,z];}},
{ id:'cs-q2', kind:'question', mins:9, src:'new, same skill as Autumn 2025 Q5b and Autumn 2023 Q5a', q:R`<p>Three triangles are shown, then the C-space of each one alone, in mixed order.</p>${figWork([tri(1.2,90,.5),tri(3,0,.45),tri(1.9,-135,.5)],2,1.5,[30,60])}${figC(cs_grid([tri(1.9,-135,.5)],2,1.5,60),'Map A')}${figC(cs_grid([tri(1.2,90,.5)],2,1.5,60),'Map B')}${figC(cs_grid([tri(3,0,.45)],2,1.5,60),'Map C')}`,
 parts:[{q:'Match T1, T2 and T3 to maps A, B and C. Justify each choice.',marks:9,scheme:[[3,'T1 is map B, with reason'],[3,'T2 is map C, with reason'],[3,'T3 is map A, with reason']],sol:'T1 is map B. It is in direction 90° and well inside the reach of link 1, so it gives a full bar at θ₁ = 90°. T2 is map C. It is in direction 0° and beyond link 1, so only link 2 hits it, which gives an island round θ₁ = 0°. T3 is map A. It is in direction −135°, near the tip of link 1, so its shape is centred on θ₁ = −135°. Check the direction first, then bar or island.'}]},
{ id:'cs-c1', kind:'card', mins:1, q:'What does a full vertical bar in a 2R C-space mean?', a:'Link 1 hits the obstacle at that θ₁, so every θ₂ is blocked. The obstacle is within the length of link 1.' },
{ id:'cs-c2', kind:'card', mins:1, q:'What does an island in a 2R C-space mean?', a:'Only link 2 can hit that obstacle, and only for some pairs of angles.' },
{ id:'cs-c3', kind:'card', mins:1, q:'Why is the C-space of a 2R arm a torus?', a:'−180° and 180° are the same for both joints, so left joins right and top joins bottom.' },
{ id:'cs-c4', kind:'card', mins:1, q:'How many free regions do one, two and three full bars leave?', a:'1, 2 and 3, once the edges are joined.' }
]},
{ id:'wheels', name:'Rolling and sliding rules for a wheel', marks:2, learn:20, order:5.5,
lesson: R`<p>To model any wheeled robot, start with one wheel. A fixed wheel obeys two rules (<b>constraints</b>).</p>
${svg(420,150,ci(90,75,45)+ln(20,120,170,120)+ar(90,75,165,75)+tx(168,64,'ẋ = r φ̇','start')+ln(90,75,90,120)+tx(80,102,'r')+tx(90,16,'side view: rolls')+bx(310,45,24,60,'','fill="currentColor"')+ar(322,40,322,12)+tx(334,18,'forward: free to roll','start','font-size="11"')+ln(345,75,385,75,dash)+ln(360,66,372,84)+ln(372,66,360,84)+tx(322,130,'top view: ẏ = 0, no side slip'))}
<p><b>1. Rolling:</b> \(\dot x=r\dot\varphi\). The forward speed equals the wheel radius times its turning speed. The wheel does not spin on the spot or skid along.</p>
<p><b>2. Sliding:</b> \(\dot y=0\). The wheel has no speed sideways, along its axle.</p>
<p><b>What they do to a whole robot.</b> The robot can only move in ways that satisfy both rules at every wheel at once. The rolling rule links wheel speeds to robot speed. The sliding rule stops a car or differential drive from moving directly sideways. It must steer or turn first. Every fixed or steered wheel removes freedom. Castors and omni wheels do not.</p>
<p><b>Which rule is broken?</b> Look at how the tyre moves over the ground.</p>
<table><tr><th>Situation</th><th>Rule broken</th></tr><tr><td>Fast round an icy bend, drifting outwards</td><td>Sliding: the car moves sideways</td></tr><tr><td>Brakes lock on ice, the car keeps going forwards</td><td>Rolling: \(\dot\varphi=0\) but \(\dot x\neq0\)</td></tr><tr><td>Wheels spin when pulling away, a burnout</td><td>Rolling: \(r\dot\varphi>\dot x\)</td></tr><tr><td>Normal straight driving</td><td>Neither</td></tr></table>`,
items:[
{ id:'wh-ex1', kind:'example', mins:4, src:'new', q:R`<p>A car wheel of radius 0.3 m turns at 40 rad/s. The car moves forwards at 10 m/s with no sideways movement. Which rule is broken?</p>`,
 steps:[{t:R`Rolling rule: \(\dot x\) should be \(0.3(40)=12\) m/s.`},{t:'The real speed is 10 m/s, so the rolling rule is broken. The tyre surface goes 2 m/s too fast: the wheel is spinning.',hide:true},{t:R`Sliding rule: \(\dot y=0\), so it holds.`,hide:true}]},
{ id:'wh-g1', kind:'question', mins:4, src:'new',
 gen(r){const R0=r.pick([0.2,0.25,0.3,0.35,0.4]),w=r.int(4,30),e=r.pick([-3,-2,-1,1,2,3]),x=Math.round((R0*w+e*0.5)*100)/100>0?Math.round((R0*w+e*0.5)*100)/100:Math.round((R0*w+1.5)*100)/100;const sl=Math.round((R0*w-x)*100)/100;
 return {p:{R0,w,x},q:R`<p>A wheel of radius ${R0} m turns at ${w} rad/s. Its centre moves forwards at ${x} m/s and does not move sideways.</p>`,
 parts:[{q:'What forward speed does the rolling rule require, in m/s?',marks:2,ans:{v:R0*w,tol:0.01},scheme:[[1,'Uses ẋ = rφ̇'],[1,'Correct value']],sol:`${R0} × ${w} = ${n2(R0*w)} m/s`},
 {q:'How fast does the tyre surface slip over the ground, in m/s? Give the size only.',marks:2,ans:{v:Math.abs(sl),tol:0.02},scheme:[[1,'Difference of the two speeds'],[1,'Correct value']],sol:`|${n2(R0*w)} − ${x}| = ${n2(Math.abs(sl))} m/s`},
 {q:'Which rule is broken, and is the wheel spinning or skidding?',marks:2,scheme:[[1,'Rolling'],[1,'Correct choice with a reason']],sol:sl>0?'Rolling. The tyre surface is faster than the robot, so the wheel is spinning. There is no sideways movement, so the sliding rule holds.':'Rolling. The robot is faster than the tyre surface, so the wheel is skidding, as under heavy braking. There is no sideways movement, so the sliding rule holds.'}]};},
 check(p){const turn=2*Math.PI/p.w,roll=2*Math.PI*p.R0/turn;return [roll,Math.abs(roll-p.x)];}},
{ id:'wh-c1', kind:'card', mins:1, q:'Rolling constraint of a wheel?', a:R`\(\dot x=r\dot\varphi\): no spinning or skidding` },
{ id:'wh-c2', kind:'card', mins:1, q:'Sliding constraint of a wheel?', a:R`\(\dot y=0\): no movement sideways, along the axle` },
{ id:'wh-c3', kind:'card', mins:1, q:'Locked wheels on ice, or drifting in a bend: which rule breaks?', a:'Locked wheels: rolling. Drifting: sliding.' }
]},
{ id:'ros-launch', name:'ROS 2: launch files and their graph', marks:4, learn:35, order:12.5,
lesson: R`<p>A <b>launch file</b> starts many nodes with one command, with their names, namespaces and remaps already set: <code>ros2 launch my_pkg start.launch.py</code>. It can be written in Python (recommended), XML or YAML.</p>
<pre>1  from launch import LaunchDescription
2  from launch_ros.actions import Node
3
4  def generate_launch_description():
5    return LaunchDescription([
6      Node(package='py_pubsub',
7           executable='talker',
8           name='cam',
9           namespace='bot',
10          remappings=[('topic', 'image')],
11          output='screen'),
12     Node(package='py_pubsub',
13          executable='listener',
14          name='viewer',
15          remappings=[('topic', '/bot/image')])
16   ])</pre>
<ul><li><b>1, 2:</b> the classes needed.</li><li><b>4:</b> ROS looks for a function with exactly this name.</li><li><b>5:</b> it returns the list of things to start.</li><li><b>6, 7:</b> which package, and which program in it.</li><li><b>8, 9:</b> node name and namespace. The full name is <code>/bot/cam</code>.</li><li><b>10:</b> replace <code>topic</code> in the code with <code>image</code>.</li><li><b>11:</b> print its messages in this terminal.</li></ul>
<p><b>Draw the graph in four steps.</b></p><ol><li>For each node, write its full name: namespace + name.</li><li>Take the topic in the code. Apply the remap.</li><li>If the result starts with <code>/</code>, it is final. If not, put the namespace in front.</li><li>Draw ovals for nodes and boxes for topics. Arrows go publisher → topic → subscriber. Equal full topic names share one box.</li></ol>
<p>Above, <code>/bot/cam</code> publishes on <code>/bot/image</code> and <code>/viewer</code> listens there, so they connect.</p>
<p><b>Papers up to 2025 use ROS 1 XML.</b> There <code>pkg</code> is the package, <code>type</code> is the program, <code>&lt;remap from="a" to="b"/&gt;</code> is a remap, and <code>&lt;group ns="x"&gt;</code> puts everything inside it in namespace x. The four steps are the same.</p>`,
items:[
{ id:'rl-ex1', kind:'example', mins:8, src:'new, same skill as January 2025 Q2', q:R`<p>The code for <code>talker</code> publishes on <code>topic</code> and <code>listener</code> subscribes to <code>topic</code>. Find who hears whom.</p><pre>Node(package='p', executable='talker', name='t1')
Node(package='p', executable='listener', name='l1')
Node(package='p', executable='talker', name='t2', namespace='a',
     remappings=[('topic','news')])
Node(package='p', executable='listener', name='l2', namespace='a',
     remappings=[('topic','/topic')])
Node(package='p', executable='listener', name='l3',
     remappings=[('topic','a/news')])</pre>`,
 steps:[{t:'<code>/t1</code> publishes on <code>/topic</code>. <code>/l1</code> listens on <code>/topic</code>.'},{t:'<code>/a/t2</code>: remap gives <code>news</code>, no leading slash, so add the namespace: <code>/a/news</code>.',hide:true},{t:'<code>/a/l2</code>: the remap gives <code>/topic</code>, which starts with a slash, so the namespace is ignored.',hide:true},{t:'<code>/l3</code>: <code>a/news</code> has no leading slash and the node has no namespace, so it is <code>/a/news</code>.',hide:true},{t:'<b>Graph:</b> <code>/t1</code> → <code>/topic</code> → <code>/l1</code> and <code>/a/l2</code>. <code>/a/t2</code> → <code>/a/news</code> → <code>/l3</code>.',hide:true}]},
{ id:'rl-g1', kind:'question', mins:7, src:'new',
 gen(r){const ns=r.pick(['arm','base','cam','lab']),w=r.pick(['data','news','scan','cmd']);const N=[];const add=(e,n)=>{const s=r.pick(['',ns]),m=r.pick([null,w,'/'+w,ns+'/'+w,'/'+ns+'/'+w].filter(x=>!(s&&x===ns+'/'+w)));N.push({e,n,s,m});};add('talker','t1');add('talker','t2');add('listener','l1');add('listener','l2');add('listener','l3');
  const full=x=>{const t=x.m||'topic';return t[0]==='/'?t:(x.s?'/'+x.s:'')+'/'+t;};const h=N.filter(x=>x.e==='listener'&&full(x)===full(N[0])).length;
  return {p:{N},q:R`<p>In the code, <code>talker</code> publishes on <code>topic</code> and <code>listener</code> subscribes to <code>topic</code>. A launch file starts:</p><pre>${N.map(x=>`Node(package='p', executable='${x.e}', name='${x.n}'${x.s?`, namespace='${x.s}'`:''}${x.m?`,\n     remappings=[('topic','${x.m}')]`:''})`).join('\n')}</pre>`,
  parts:[{q:'Full topic name used by t1?',marks:2,ans:{text:full(N[0])},scheme:[[1,'Applies the remap'],[1,'Adds the namespace only if there is no leading slash']],sol:`<code>${full(N[0])}</code>`},{q:'Full topic name used by l3?',marks:2,ans:{text:full(N[4])},scheme:[[1,'Applies the remap'],[1,'Correct full name']],sol:`<code>${full(N[4])}</code>`},{q:'How many listeners receive messages from t1?',marks:2,ans:{v:h,tol:0},scheme:[[1,'Full topic name for every listener'],[1,'Correct count']],sol:`${h}. Topics: ${N.map(x=>`${x.n} <code>${full(x)}</code>`).join(', ')}.`}]};},
 check(p){const f=x=>{const q=(x.m||'topic').split('/');return '/'+(q[0]===''?q.slice(1):[x.s].concat(q)).filter(Boolean).join('/');};const T=p.N.map(f);return [T.slice(2).filter(t=>t===T[0]).length];}},
{ id:'rl-c1', kind:'card', mins:1, q:'What must a Python launch file define, and what does it return?', a:R`<code>generate_launch_description()</code>, returning a <code>LaunchDescription([...])</code> of <code>Node</code> entries` },
{ id:'rl-c2', kind:'card', mins:1, q:'How do you run a launch file?', a:R`<code>ros2 launch package_name file.launch.py</code>` },
{ id:'rl-c3', kind:'card', mins:1, q:'In ROS 1 XML, what do pkg, type and group ns mean?', a:'pkg: package. type: the program to run. group ns: puts every node inside it in that namespace.' }
]}
];
const EX={
anatomy:[
{ id:'ana-c7', kind:'card', mins:1, q:'Three features of a robot?', a:'Senses, decides (program), acts. Also: reprogrammable and multifunctional.' },
{ id:'ana-c8', kind:'card', mins:1, q:'Who gave us "robot" and "robotics"?', a:'"Robot": Karel Čapek, 1920 play, from Czech robota (forced labour). "Robotics": Isaac Asimov.' },
{ id:'ana-c9', kind:'card', mins:1, q:'Precision, repeatability, payload, workspace?', a:'Precision: how close to the target. Repeatability: how alike repeated visits are. Payload: most weight within specification. Workspace: all points it can reach.' }],
homog:[
{ id:'hom-q3', kind:'question', mins:9, src:'new, same skill as Autumn 2026 Q1d and January 2022 Q3a', q:R`<p>Describe what each matrix does to a point.</p>\[A=\begin{bmatrix}1&0&0&0\\0&1&0&0\\0&0&1&5\\0&0&0&1\end{bmatrix}\quad B=\begin{bmatrix}1&0&0&0\\0&1&0&0\\0&0&-1&0\\0&0&0&1\end{bmatrix}\]\[C=\begin{bmatrix}0&-1&0&0\\1&0&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix}\quad D=\begin{bmatrix}2&0&0&0\\0&2&0&0\\0&0&2&0\\0&0&0&1\end{bmatrix}\]`,
 parts:[{q:'Matrix A',marks:2,scheme:[[1,'Translation'],[1,'5 along Z']],sol:'Moves the point 5 along Z. The top-left 3×3 is the identity, so nothing turns.'},{q:'Matrix B',marks:2,scheme:[[1,'Mirror'],[1,'In the XY plane']],sol:'Mirrors the point in the XY plane: z becomes −z.'},{q:'Matrix C',marks:3,scheme:[[1,'Rotation'],[1,'About Z'],[1,'+90° (cos = 0, sin = 1)']],sol:'Turns the point 90° anticlockwise about Z, since cos θ = 0 and sin θ = 1.'},{q:'Matrix D. Then change one number in the identity matrix to get the same effect.',marks:3,scheme:[[1,'Scales all lengths by 2'],[2,'Bottom-right entry 0.5: w is halved, so x/w doubles']],sol:R`Doubles all lengths. The same effect: identity with the bottom-right number changed to 0.5, because \(x/0.5=2x\).`}]},
{ id:'hom-c7', kind:'card', mins:1, q:'Why use homogeneous coordinates in robotics? Two reasons.', a:'One 4×4 matrix can rotate and translate, so steps join by multiplying. They can also hold directions (w = 0), not only positions.' },
{ id:'hom-c8', kind:'card', mins:1, q:'4×4 rotation about Z by θ? Translation by (a, b, c)?', a:R`\(\begin{bmatrix}C&-S&0&0\\S&C&0&0\\0&0&1&0\\0&0&0&1\end{bmatrix}\), \(\begin{bmatrix}1&0&0&a\\0&1&0&b\\0&0&1&c\\0&0&0&1\end{bmatrix}\)` }],
mobility:[
{ id:'mob-c9', kind:'card', mins:2, q:'PERCHS: name, freedoms and an example of each?', a:'P prismatic 1 (drawer). E planar 3 (mouse on a desk). R revolute 1 (door hinge). C cylindrical 2 (door bolt that slides and turns). H helical or screw 1 (nut on a bolt). S spherical 3 (hip joint).' },
],
'diff-drive':[
],
legs:[
{ id:'leg-c6', kind:'card', mins:1, q:'Cost of transport?', a:R`Energy per unit weight per unit distance, \(\dfrac{E}{mgd}\). No units, so it compares any type of locomotion.` },
{ id:'leg-c7', kind:'card', mins:1, q:'Why does a horse change gait with speed?', a:'Each gait has its own cheapest speed. It switches to whichever gait has the lowest cost of transport.' }],
steer:[
{ id:'st-c5', kind:'card', mins:1, q:'Tricycle with one steered front wheel: mobility, steerability, manoeuvrability?', a:'1, 1, 2' },
{ id:'st-c6', kind:'card', mins:1, q:'Define mobility, steerability and manoeuvrability in words.', a:'Mobility: how many ways it can move at once by changing wheel speeds only. Steerability: how many wheels can be steered independently. Manoeuvrability: the two added together.' }],
search:[
{ id:'gs-ex2', kind:'example', mins:12, src:'new, same skill as January 2025 Q5 and Autumn 2023 Q5b', q:R`<p>Find the arrays after <b>two</b> passes of the A* loop, from node 1 to node 5. The \(h\) values are beside the nodes. What are the cost matrix entries for (2,4) and (1,5)?</p>${figGraph({1:[40,110],2:[170,45],3:[170,175],4:[300,45],5:[380,150]},[[1,2,4],[1,3,2],[2,3,1],[2,4,5],[3,4,8],[3,5,10],[4,5,2]],{1:9,2:6,3:7,4:2,5:0})}`,
 steps:[{t:R`<b>Cost matrix.</b> Row and column are the two nodes. (2,4) = 5. Nodes 1 and 5 have no direct edge, so (1,5) = \(\infty\). The matrix is the same across its diagonal when edges go both ways.`},{t:R`<b>Start.</b> OPEN = {1}, past_cost = [0, ∞, ∞, ∞, ∞].`},{t:R`<b>Pass 1.</b> current = 1. Node 2: cost 4, \(f=10\). Node 3: cost 2, \(f=9\). CLOSED = {1}, OPEN = {3, 2}.`,hide:true},{t:R`<b>Pass 2.</b> current = 3, the smallest \(f\). Node 2: \(2+1=3\), better than 4, so change its cost to 3 and its parent to 3. Node 4: \(2+8=10\), \(f=12\). Node 5: \(2+10=12\), \(f=12\).`,hide:true},{t:R`<b>Answer.</b> current = 3. CLOSED = {1, 3}. OPEN = {2 (f = 9), 4 (12), 5 (12)}. past_cost = [0, 3, 2, 10, 12]. parent = [none, 3, 1, 3, 3].`,hide:true},{t:'<b>Watch out.</b> Node 5 is the goal and has a cost, but the search is not finished. It ends only when node 5 is taken from OPEN.',hide:true}]},
{ id:'gs-q2', kind:'question', mins:10, src:'new, same skill as January 2022 Q6 and Autumn 2022 Q7', q:R`<p>Use the same graph. The goal is node 5.</p>${figGraph({1:[40,110],2:[170,45],3:[170,175],4:[300,45],5:[380,150]},[[1,2,4],[1,3,2],[2,3,1],[2,4,5],[3,4,8],[3,5,10],[4,5,2]])}`,
 parts:[{q:R`What is the largest value allowed for \(h_1\) if A* must return the best route?`,marks:3,ans:{v:10,tol:0},hint:'It may not be more than the true cheapest cost from node 1 to node 5.',scheme:[[2,'True cheapest cost to the goal: 1-3-2-4-5'],[1,'10']],sol:R`The true cheapest cost is \(2+1+5+2=10\) by 1-3-2-4-5. So \(h_1\le10\).`},{q:R`Largest \(h_3\)?`,marks:2,ans:{v:8,tol:0},scheme:[[2,'3-2-4-5 costs 8, less than 3-5 at 10']],sol:R`\(1+5+2=8\) by 3-2-4-5. The direct edge costs 10.`},{q:'Why does the limit matter?',marks:3,scheme:[[1,'h must not overestimate'],[2,'Otherwise the best route looks too expensive, and the goal can be taken first by a worse route']],sol:R`A* stops when the goal has the smallest \(f\). If \(h\) is too large on the best route, those nodes look worse than they are, and the search can finish by a dearer route first.`},{q:'Give the role and structure of OPEN, CLOSED, past_cost and parent.',marks:8,scheme:[[2,'OPEN: list of found but unexplored nodes, sorted by past_cost + h'],[2,'CLOSED: list of explored nodes, not looked at again'],[2,'past_cost: one number per node, best cost so far from the start'],[2,'parent: one node per node, used to trace the route back']],sol:'OPEN: a list of nodes found but not explored, sorted by estimated total cost, so the best is taken next. CLOSED: a list of nodes already explored. past_cost: an array with the cheapest cost found so far from the start to each node, infinity at first. parent: an array with the node each one was reached from. Following it back from the goal gives the route.'}]},
{ id:'gs-c6', kind:'card', mins:1, q:'What goes in an A* cost matrix when two nodes have no edge?', a:'Infinity (some versions use −1). It means no direct move.' },
{ id:'gs-c7', kind:'card', mins:1, q:'Largest safe heuristic value for a node?', a:'The true cheapest cost from that node to the goal' }],
moveit:[
{ id:'mv-c5', kind:'card', mins:1, q:'What does the trajectory execution manager do?', a:'Sends the planned trajectory to the robot\'s controllers and monitors it' }],
'ros-basics':[
{ id:'rb-c6', kind:'card', mins:1, q:'Twist message?', a:'Linear and angular velocity, each with x, y, z. Used to drive a robot, for example linear.x forward and angular.z turning.' },
{ id:'rb-c7', kind:'card', mins:1, q:'What does the TF library do?', a:'Keeps track of all the coordinate frames over time and converts points from one frame to another' },
{ id:'rb-c8', kind:'card', mins:1, q:'What is a bag file?', a:'A recording of messages on topics, which can be played back later with the same timing' }],
loop:[
],
laplace:[
{ id:'la-c6', kind:'card', mins:1, q:'Why does an actuator with no spring not settle after a step?', a:R`Its transfer function has an extra \(1/s\), so the final value goes to infinity. A constant force keeps it moving.` }],
pid:[
{ id:'pi-c5', kind:'card', mins:1, q:'Discrete PID update?', a:R`\(u_k=u_{k-1}+K_P(e_k-e_{k-1})+K_ITe_k+\frac{K_D}{T}(e_k-2e_{k-1}+e_{k-2})\)` },
{ id:'pi-c6', kind:'card', mins:1, q:'Which PID action fixes steady-state error? Overshoot?', a:'Integral fixes steady-state error. Derivative reduces overshoot.' }],
sensors:[
{ id:'se-c8', kind:'card', mins:1, q:'Five ports of a five-port valve?', a:'One supply, two to the ends of the cylinder, two exhausts' }],
planning:[
{ id:'pl-c9', kind:'card', mins:1, q:'Grid, potential field, sampling: main weakness of each?', a:'Grid: cells grow as k to the power n. Potential field: local minima. Sampling: only probabilistically complete, and poor in narrow gaps.' }]
};
const PT={
loop:[
],
'motor-drive':[
],
homog:[
],
anatomy:[
],
dh:[
{ id:'dh-q3', kind:'question', mins:14, src:'new, same skill as January 2022 Q3c, Autumn 2024 Q3b and Autumn 2025 Q3c', q:R`<p>Joint 1 turns the arm about the vertical by \(\theta_1\). Joint 2 is a hinge at height \(h\), and \(\theta_2\) is the angle of the arm <b>from the vertical</b>. Joint 3 slides the hand out to a distance \(d\) from the hinge.</p>${svg(300,215,hatch(40,190,110)+ln(95,190,95,95,'stroke-width="5"')+ci(95,90,9,'white')+ln(95,80,95,15,dash)+ln(101,83,170,50,'stroke-width="6"')+ln(170,50,225,24,'stroke-width="3"')+ci(225,24,5,'currentColor')+tx(118,56,'θ₂')+tx(178,66,'d')+tx(78,145,'h')+tx(118,180,'θ₁','start')+tx(236,28,'hand','start'))}`,
 parts:[{q:'Name this robot configuration and give its three pairs in order.',marks:2,scheme:[[1,'Spherical'],[1,'RRP']],sol:'Spherical. Its pairs are R, R, P. (The lectures use “polar” for the cylindrical robot, R, P, P.)'},
 {q:'Write its DH table.',marks:6,scheme:[[2,'Row 1: θ₁, h, 0, −90°'],[2,'Row 2: θ₂, 0, 0, 90°'],[2,'Row 3: 0, d, 0, 0']],hint:'Z0 is vertical, Z1 lies along the hinge, and Z2 lies along the arm.',sol:R`<table><tr><th>Link</th><th>\(\theta\)</th><th>\(D\)</th><th>\(L\)</th><th>\(\alpha\)</th></tr><tr><td>1</td><td>\(\theta_1\)</td><td>\(h\)</td><td>0</td><td>−90°</td></tr><tr><td>2</td><td>\(\theta_2\)</td><td>0</td><td>0</td><td>90°</td></tr><tr><td>3</td><td>0</td><td>\(d\)</td><td>0</td><td>0</td></tr></table>Both twists may have the opposite sign if you draw \(Z_1\) the other way. That is also correct if your \(\theta_2\) matches it.`},
 {q:R`Take \(h=0.5\), \(d=2\), \(\theta_1=90°\), \(\theta_2=60°\). Find the y coordinate of the hand.`,marks:3,ans:{v:1.732,tol:0.01},scheme:[[2,'y = d sin θ₂ sin θ₁'],[1,'1.73']],sol:R`\(y=d\sin\theta_2\sin\theta_1=2\times0.866\times1=1.732\)`},
 {q:'Find the z coordinate.',marks:2,ans:{v:1.5,tol:0.01},scheme:[[2,'z = h + d cos θ₂ = 1.5']],sol:R`\(z=h+d\cos\theta_2=0.5+2\times0.5=1.5\)`}]}],
'robot-types':[
],
urdf:[
{ id:'ur-q3', kind:'question', mins:16, src:'new file; same questions as January 2025 Q3b, Autumn 2025 Q3b and January 2023 Q3c', q:R`<pre>&lt;joint name="fix" type="fixed"&gt;
  &lt;parent link="world"/&gt;&lt;child link="base"/&gt;&lt;/joint&gt;
&lt;joint name="turn" type="revolute"&gt;
  &lt;parent link="base"/&gt;&lt;child link="post"/&gt;
  &lt;origin xyz="0 0 0.1"/&gt;&lt;axis xyz="0 0 1"/&gt;
  &lt;limit lower="-3.14" upper="3.14" effort="10" velocity="1"/&gt;&lt;/joint&gt;
&lt;joint name="lift" type="prismatic"&gt;
  &lt;parent link="post"/&gt;&lt;child link="carriage"/&gt;
  &lt;origin xyz="0 0 0.3"/&gt;&lt;axis xyz="0 0 1"/&gt;
  &lt;limit lower="0" upper="0.6" effort="10" velocity="1"/&gt;&lt;/joint&gt;
&lt;joint name="reach" type="prismatic"&gt;
  &lt;parent link="carriage"/&gt;&lt;child link="hand"/&gt;
  &lt;origin xyz="0.2 0 0"/&gt;&lt;axis xyz="1 0 0"/&gt;
  &lt;limit lower="0" upper="0.5" effort="10" velocity="1"/&gt;&lt;/joint&gt;</pre>`,
 parts:[{q:'What does URDF stand for, and how many degrees of freedom does this mechanism have?',marks:3,scheme:[[1,'Unified Robot Description Format'],[2,'3: the fixed joint adds none']],sol:'Unified Robot Description Format. It has 3 degrees of freedom: one turn and two slides. The fixed joint adds none.'},
 {q:'Name the robot configuration and explain how you know.',marks:3,scheme:[[1,'Cylindrical'],[2,'R about z, P along z, P outwards']],sol:'Cylindrical. The joints from the base are a turn about vertical, a vertical slide and a slide outwards: R, P, P.'},
 {q:'Sketch it with the joints and links labelled.',marks:5,scheme:[[2,'Base, post, carriage and hand joined in order'],[2,'Arrows for the turn, lift and reach'],[1,'Offsets or limits marked']],sol:svg(310,205,hatch(50,185,110)+bx(75,165,60,20,'base')+ln(105,165,105,30,'stroke-width="7"')+bx(88,82,34,28,'')+ln(122,96,205,96,'stroke-width="5"')+bx(205,84,42,24,'hand')+tx(66,45,'post')+tx(56,100,'carriage')+ar(150,75,150,38)+tx(158,55,'lift 0 to 0.6','start')+ar(165,122,240,122)+tx(166,140,'reach 0 to 0.5','start')+tx(150,175,'turn ±3.14 rad about z','start'))},
 {q:'How high is the hand frame above the base frame when lift is at its upper limit, in metres?',marks:2,ans:{v:1.0,tol:0.005},scheme:[[2,'0.1 + 0.3 + 0.6 = 1.0']],sol:'0.1 + 0.3 + 0.6 = 1.0 m'},
 {q:'How does ROS use this file to show the mechanism moving on the screen?',marks:5,scheme:[[1,'robot_state_publisher reads the URDF'],[1,'Joint positions arrive on /joint_states'],[2,'It works out each link\'s frame and publishes the transforms (tf)'],[1,'RViz draws the links in those places']],sol:'The <code>robot_state_publisher</code> node reads the URDF. Joint positions arrive as messages on the <code>/joint_states</code> topic, from a slider window, your own node or the real robot. For each message it works out where every link frame is and publishes these as transforms (tf). RViz draws each link shape at its frame, so the model moves whenever new joint positions arrive.'}]}],
legs:[
],
steer:[
],
planning:[
],
search:[
{ id:'gs-q3', kind:'question', mins:15, src:'new graph, same skill as January 2025 Q5b-c and Autumn 2023 Q5b', q:R`<p>A* goes from node 1 to node 5. The \(h\) values are beside the nodes. The cost matrix has a row and a column for each node.</p>${figGraph({1:[40,110],2:[170,45],3:[170,175],4:[300,45],5:[380,150]},[[1,2,3],[1,3,6],[2,3,2],[2,4,7],[3,4,1],[3,5,9],[4,5,4]],{1:9,2:6,3:5,4:4,5:0})}`,
 parts:[{q:'Give the cost matrix entries for (3,1), (4,3), (2,2) and (2,5).',marks:4,scheme:[[2,'6 and 1'],[1,'(2,2) = 0'],[1,'(2,5) = ∞ (or −1), no edge']],sol:R`(3,1) = 6 and (4,3) = 1, because edges work both ways. (2,2) = 0. (2,5) = \(\infty\), because there is no edge.`},
 {q:'Give OPEN, CLOSED, current, past_cost and parent after one pass of the loop.',marks:7,scheme:[[1,'current = 1'],[1,'CLOSED = {1}'],[2,'OPEN = {2, 3}, sorted by f = 9, 11'],[2,'past_cost = [0, 3, 6, ∞, ∞]'],[1,'parent of 2 and 3 is 1']],sol:R`current = 1, CLOSED = {1}, OPEN = {2 (\(3+6=9\)), 3 (\(6+5=11\))}. past_cost = [0, 3, 6, ∞, ∞]. parent = [none, 1, 1, none, none].`},
 {q:'What is past_cost for node 3 after the second pass?',marks:3,ans:{v:5,tol:0},scheme:[[1,'current = 2'],[2,'3 + 2 = 5 is less than 6']],sol:'current = 2. Going through node 2 costs 3 + 2 = 5, less than 6, so past_cost becomes 5 and its parent becomes 2.'},
 {q:'What is the cost of the best route when the search ends?',marks:3,ans:{v:10,tol:0},scheme:[[2,'1-2-3-4-5'],[1,'3 + 2 + 1 + 4 = 10']],sol:'1-2-3-4-5 costs 3 + 2 + 1 + 4 = 10.'},
 {q:'Explain what the loop does with each neighbour of the current node.',marks:5,scheme:[[1,'Skips neighbours in CLOSED'],[2,'Tentative cost = past_cost of current + edge cost, compared with the stored one'],[2,'If lower: store cost and parent, and put it in OPEN in order of cost + h']],sol:'It skips neighbours that are already in CLOSED. For each of the others it adds the edge cost to the past_cost of the current node. If this is lower than the stored past_cost, it stores the new cost, sets the parent to the current node and puts the neighbour in OPEN, sorted by past cost plus heuristic.'}]}],
moveit:[
],
'ros-basics':[
],
'ros-names':[
],
'ros-code':[
],
sensors:[
{ id:'se-c9', kind:'card', mins:1, q:'Name a pneumatic actuator that is not a cylinder.', a:'The McKibben artificial muscle: a rubber tube in a woven sleeve. Air pressure makes it fatter and shorter, so it pulls like a muscle.' }],
laplace:[
{ id:'la-c7', kind:'card', mins:1, q:R`“Draw the actuator” for \(m\ddot x+b\dot x+Hx=AP\). What must the sketch show?`, a:'A cylinder with the pressure P entering, a piston of area A and mass m, a rod moving by x, damping b at the wall and a return spring H fixed to a wall.' }]
};
const W={"mobility": [8, 1], "anatomy": [3, 3], "homog": [5, 2], "dh": [8, 4], "urdf": [6, 5], "loop": [6, 6], "laplace": [5, 7], "pid": [4, 8], "motor-drive": [2, 9], "diff-drive": [5, 10], "wheels": [2, 11], "steer": [5, 12], "legs": [4, 13], "ros-basics": [4, 14], "ros-names": [3, 15], "ros-code": [5, 16], "ros-launch": [4, 17], "arm-geometry": [2, 20], "cspace": [6, 21], "search": [5, 22], "planning": [3, 23], "moveit": [3, 24], "sensors": [1.5, 18], "robot-types": [0.5, 19]};
SK.forEach(s=>{(EX[s.id]||[]).concat(PT[s.id]||[]).forEach(x=>s.items.push(x));s.marks=W[s.id][0];s.order=W[s.id][1];});
StudyTrainer.add({ code:'CS422', name:'Robotics', exam:'2027-01-19T09:30',
 
skills:SK,
papers:[]
});
})();
