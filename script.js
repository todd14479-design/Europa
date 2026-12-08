const $=id=>document.getElementById(id),GM=1000,RJ=8,A=1.2,SP=[2,5,10];
const DF=[{n:'Легко',TL:900,CR:24,CV:3.2,FU:220,SR:125},{n:'Средне',TL:540,CR:12,CV:1.6,FU:130,SR:140},{n:'Сложно',TL:360,CR:8,CV:.8,FU:90,SR:150}];let dif=1,TL=540,CR=12,CV=1.6,FU=130,SR=140;
const M=[{n:'Ио',r:30,R:2,g:8,c:['#e8c85a','#b7792b']},{n:'Европа',r:44,R:1.8,g:7,c:['#e2dccb','#8a5a3c']},{n:'Ганимед',r:66,R:2.8,g:14,c:['#8c8579','#c4baa4']},{n:'Каллисто',r:110,R:2.6,g:10,c:['#4e4640','#8a7c6c']}];
M.forEach(m=>m.w=Math.sqrt(GM/m.r**3));
let S,plan=[],tgt=6,si=0,camShip=1,mode='menu',runs=[],pi,bonus,log,fb,keys={f:0,b:0,l:0,r:0},trail=[],fr=0;
const R=new THREE.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));document.body.prepend(R.domElement);
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(55,1,.5,3000),look=new THREE.Vector3();
function tex(c1,c2,b){const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');g.fillStyle=c1;g.fillRect(0,0,256,128);for(let i=0;i<(b?45:120);i++){g.fillStyle=c2;g.globalAlpha=.25+Math.random()*.3;if(b)g.fillRect(0,Math.random()*128,256,2+Math.random()*9);else{g.beginPath();g.arc(Math.random()*256,Math.random()*128,2+Math.random()*10,0,7);g.fill()}}return new THREE.CanvasTexture(c)}
sc.add(new THREE.AmbientLight(0xffffff,.55));const sun=new THREE.PointLight(0xffffff,1.1);sun.position.set(300,250,200);sc.add(sun);
const jup=new THREE.Mesh(new THREE.SphereGeometry(RJ,40,24),new THREE.MeshLambertMaterial({map:tex('#d8b48a','#a6603a',1)}));sc.add(jup);
M.forEach(m=>{m.o=new THREE.Mesh(new THREE.SphereGeometry(m.R,24,16),new THREE.MeshLambertMaterial({map:tex(m.c[0],m.c[1])}));sc.add(m.o);
const p=[];for(let i=0;i<=128;i++)p.push(new THREE.Vector3(Math.cos(i/128*6.2832)*m.r,0,Math.sin(i/128*6.2832)*m.r));sc.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(p),new THREE.LineBasicMaterial({color:0x334466})));
m.l=document.createElement('div');m.l.className='lab';m.l.textContent=m.n;document.body.appendChild(m.l)});
const ring=new THREE.Mesh(new THREE.RingGeometry(8.6,9,48).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x44ff88,side:2}));sc.add(ring);
const ship=new THREE.Mesh(new THREE.ConeGeometry(1.6,5,12).rotateX(Math.PI/2),new THREE.MeshBasicMaterial({color:0x44e0ff}));sc.add(ship);
const sl=document.createElement('div');sl.className='lab';sl.textContent='🚀';document.body.appendChild(sl);
const st=[];for(let i=0;i<900;i++){const u=Math.random()*2-1,t=Math.random()*6.2832,q=Math.sqrt(1-u*u);st.push(new THREE.Vector3(q*Math.cos(t)*1000,u*1000,q*Math.sin(t)*1000))}sc.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(st),new THREE.PointsMaterial({size:2,color:0xffffff})));
function mkLine(n,col){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setDrawRange(0,0);const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:col}));l.frustumCulled=false;sc.add(l);return l}
const pl=mkLine(500,0x55ff99),tr=mkLine(300,0x4488ff);
function rs(){R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',rs);rs();
function mpos(m,t){const a=m.ph+m.w*t;return[Math.cos(a)*m.r,Math.sin(a)*m.r]}
function acc(x,y,t){let d=x*x+y*y,k=-GM/(d*Math.sqrt(d)),ax=k*x,ay=k*y;for(const m of M){const a=m.ph+m.w*t,dx=m.r*Math.cos(a)-x,dy=m.r*Math.sin(a)-y,q=dx*dx+dy*dy+.3,kk=m.g/(q*Math.sqrt(q));ax+=kk*dx;ay+=kk*dy}return[ax,ay]}
function step(s,h,ux,uy){s.vx+=ux*h;s.vy+=uy*h;let[ax,ay]=acc(s.x,s.y,s.t);s.vx+=ax*h/2;s.vy+=ay*h/2;s.x+=s.vx*h;s.y+=s.vy*h;s.t+=h;[ax,ay]=acc(s.x,s.y,s.t);s.vx+=ax*h/2;s.vy+=ay*h/2}
function init(){const a=Math.random()*6.28,r=SR,v=Math.sqrt(GM/r)*.9;S={x:Math.cos(a)*r,y:Math.sin(a)*r,vx:-Math.sin(a)*v,vy:Math.cos(a)*v,fuel:FU,t:0};M.forEach(m=>m.ph=Math.random()*6.28);fb=M.map(()=>({in:0}));pi=0;bonus=0;log=[];trail=[];si=0;$('wp').textContent='⏩ 2×'}
function route(){return plan.map(i=>M[i].n).concat('Европа').join(' → ')}
function showMenu(n=0){mode='menu';$('ov').style.display='block';if(n>1)return showPlan();const P=[['🎯','Цель','Долети до <b>Европы</b> — спутника Юпитера — и выйди на её орбиту.<br><br>Для этого попади в <b style="color:#6f9">зелёное кольцо</b> вокруг неё на малой скорости относительно Европы. Число в верхней панели станет зелёным — это победа.<br><br>Проигрыш: упасть на Юпитер или спутник, улететь из системы или не успеть по времени.'],['🕹️','Управление','Удерживай кнопки внизу экрана:<br>▲ — разгон, ▼ — торможение, ◀ ▶ — поворот траектории (на компьютере WASD или стрелки).<br><br>Зелёная линия — прогноз твоего пути. Пролёт рядом со спутником меняет скорость бесплатно — это <b>гравитационный манёвр</b>, он экономит топливо.<br><br>Кнопки ⏩ и 🎥 меняют скорость времени и камеру.']],p=P[n];$('ov').innerHTML=`<p style="opacity:.7">Шаг ${n+1} из 3</p><h1>${p[0]} ${p[1]}</h1><p style="font-size:17px">${p[2]}</p><p>${n?'<button class="go" style="background:#345" onclick="showMenu('+(n-1)+')">← Назад</button>':''}<button class="go" onclick="showMenu(${n+1})">Далее →</button></p>`}
function showPlan(){mode='menu';$('ov').style.display='block';$('ov').innerHTML=`<p style="opacity:.7">Шаг 3 из 3</p><h1>⚙️ Настрой миссию</h1><h3>Сложность</h3><div id="df"></div><h3>План пролётов (до 3)</h3><div><button class="ch" onclick="add(3)">+ Каллисто</button><button class="ch" onclick="add(2)">+ Ганимед</button><button class="ch" onclick="add(0)">+ Ио</button><button class="ch" onclick="plan=[];pr()">✖ Сброс</button></div><p id="pr"></p><p>Целевая высота пролёта: <b id="tv">${tgt}</b> ед. <input type="range" min="2" max="15" value="${tgt}" oninput="tgt=+this.value;$('tv').textContent=tgt" style="width:100%"></p><button class="go" style="background:#345" onclick="showMenu(1)">←</button><button class="go" onclick="start()">🚀 СТАРТ</button>`;pr();rdf()}
function rdf(){const d=DF[dif];$('df').innerHTML=DF.map((x,i)=>`<button class="ch" style="${i==dif?'background:#4f8cff':''}" onclick="dif=${i};rdf()">${x.n}</button>`).join('')+`<p>Топливо ${d.FU}%, время ${d.TL} с, захват: ближе ${d.CR} и медленнее ${d.CV}</p>`}
function add(i){if(plan.length<3)plan.push(i);pr()}function pr(){$('pr').textContent='Маршрут: '+route()}
function start(){({TL,CR,CV,FU,SR}=DF[dif]);init();mode='fly';$('ov').style.display='none'}
function finish(win,why){mode='end';let fl=Math.round(S.fuel*4),tb=Math.round(Math.max(0,TL-S.t)*2),sc2=Math.round(win?1000+fl+tb+bonus:bonus*.3);
runs.push({r:route()+' ['+DF[dif].n+']',w:win,s:sc2,f:Math.round(S.fuel),t:Math.round(S.t)});const best=Math.max(...runs.map(x=>x.s));
$('ov').style.display='block';$('ov').innerHTML=`<h1>${win?'🏆 Победа!':'💥 Миссия провалена'}</h1><p>${why}</p><h3>Очки: ${sc2}</h3><p>${win?`Захват: 1000 + топливо ${fl} + время ${tb} + бонусы ${bonus}`:`Только бонусы за пролёты: ${Math.round(bonus*.3)}`}<br>Бонус: +150 за пролёт по плану, +100 если высота в пределах ±3 от целевой (${tgt}).</p><h3>Пролёты</h3><p>${log.map(l=>`${l.n}: высота ${l.a.toFixed(1)}, ΔV ${l.d>0?'+':''}${l.d.toFixed(2)}${l.ok?' ✓':''}`).join('<br>')||'не было'}</p><h3>Сравнение маршрутов</h3><table><tr><th>Маршрут</th><th>Итог</th><th>Очки</th><th>Топл.</th><th>Время</th></tr>${runs.slice(-6).map(x=>`<tr><td>${x.r}</td><td class="${x.w?'ok':'bad'}">${x.w?'успех':'провал'}</td><td>${x.s}${x.s==best?' ⭐':''}</td><td>${x.f}</td><td>${x.t}</td></tr>`).join('')}</table><p><button class="go" onclick="start()">↻ Ещё раз</button><button class="go" onclick="showPlan()">Новый план</button></p>`}
function fin(m,j){const f=fb[j],a=f.min-m.R,d=Math.hypot(S.vx,S.vy)-f.v0;let ok=0;if(plan[pi]===j){pi++;ok=1;bonus+=150;if(Math.abs(a-tgt)<=3)bonus+=100}log.push({n:m.n,a,d,ok});$('lg').textContent=`Пролёт ${m.n}: высота ${a.toFixed(1)}, ΔV ${d>0?'+':''}${d.toFixed(2)}`}
function tick(h){const sp=Math.hypot(S.vx,S.vy),ux=S.vx/sp,uy=S.vy/sp,f=keys.f-keys.b,l=keys.l-keys.r;let tx=0,ty=0;
if((f||l)&&S.fuel>0){tx=A*(f*ux-l*uy);ty=A*(f*uy+l*ux);S.fuel-=10*h*Math.min(1,Math.hypot(f,l))}
step(S,h,tx,ty);
if(S.x*S.x+S.y*S.y<RJ*RJ)return finish(0,'Зонд сгорел в атмосфере Юпитера.');
if(S.x*S.x+S.y*S.y>260*260)return finish(0,'Зонд покинул систему Юпитера.');
if(S.t>TL)return finish(0,'Время вышло.');
M.forEach((m,j)=>{const[mx,my]=mpos(m,S.t),d=Math.hypot(S.x-mx,S.y-my),q=fb[j];
if(d<m.R)return finish(0,'Столкновение: '+m.n+'.');
if(d<22){if(!q.in){q.in=1;q.min=d;q.v0=sp}q.min=Math.min(q.min,d)}else if(q.in){q.in=0;fin(m,j)}
if(j==1&&mode=='fly'){const a=S.t*m.w+m.ph,rv=Math.hypot(S.vx+Math.sin(a)*m.r*m.w,S.vy-Math.cos(a)*m.r*m.w);if(d<CR&&rv<CV)finish(1,'Зонд захвачен гравитацией Европы!')}})}
function predict(){const p={...S},a=pl.geometry.attributes.position;let n=0;for(let i=0;i<500;i++){step(p,.3,0,0);a.setXYZ(i,p.x,0,-p.y);n++;if(p.x*p.x+p.y*p.y<RJ*RJ)break}a.needsUpdate=true;pl.geometry.setDrawRange(0,n)}
document.querySelectorAll('[data-k]').forEach(e=>{const k=e.dataset.k,on=v=>ev=>{ev.preventDefault();keys[k]=v;e.classList.toggle('on',!!v)};e.onpointerdown=on(1);['pointerup','pointerleave','pointercancel'].forEach(t=>e['on'+t]=on(0))});
const KM={ArrowUp:'f',w:'f',ArrowDown:'b',s:'b',ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r'};
addEventListener('keydown',e=>{if(KM[e.key])keys[KM[e.key]]=1});addEventListener('keyup',e=>{if(KM[e.key])keys[KM[e.key]]=0});
$('wp').onpointerdown=()=>{si=(si+1)%3;$('wp').textContent='⏩ '+SP[si]+'×'};
$('cm').onpointerdown=()=>{camShip^=1;$('cm').textContent=camShip?'🎥 Корабль':'🎥 Система'};
let last=performance.now(),v3=new THREE.Vector3();
function lab(el,x,z){v3.set(x,0,z).project(cam);el.style.display=v3.z<1?'block':'none';el.style.left=(v3.x*.5+.5)*innerWidth+'px';el.style.top=(-v3.y*.5+.5)*innerHeight+'px'}
function loop(now){requestAnimationFrame(loop);const dt=Math.min((now-last)/1000,.05);last=now;
if(!S){init();showMenu()}
if(mode=='fly'){let near=M.some(m=>{const[mx,my]=mpos(m,S.t);return Math.hypot(S.x-mx,S.y-my)<30}),sd=dt*Math.min(SP[si],near?2:99),n=Math.ceil(sd/.03),h=sd/n;
for(let i=0;i<n&&mode=='fly';i++)tick(h);
if(++fr%3==0&&mode=='fly'){predict()}
if(fr%4==0){trail.push([S.x,S.y]);if(trail.length>300)trail.shift();const a=tr.geometry.attributes.position;trail.forEach((p,i)=>a.setXYZ(i,p[0],0,-p[1]));a.needsUpdate=true;tr.geometry.setDrawRange(0,trail.length)}}
M.forEach(m=>{const[x,y]=mpos(m,S.t);m.o.position.set(x,0,-y);m.o.rotation.y+=dt*.3;lab(m.l,x,-y-m.R-1)});
const em=M[1].o.position;ring.position.copy(em);ring.scale.setScalar(CR/9);jup.rotation.y+=dt*.2;
ship.position.set(S.x,0,-S.y);ship.lookAt(S.x+S.vx,0,-S.y-S.vy);ship.material.color.setHex(keys.f||keys.b||keys.l||keys.r?0xffaa33:0x44e0ff);ship.scale.setScalar(camShip?1:2.2);lab(sl,S.x,-S.y-3);
const asp=innerWidth/innerHeight,H=asp<1?360:240;let cp=camShip?new THREE.Vector3(S.x,48,-S.y+38):new THREE.Vector3(0,H,H*.55),lt=camShip?[S.x,0,-S.y]:[0,0,0];
cam.position.lerp(cp,.06);look.lerp(new THREE.Vector3(...lt),.08);cam.lookAt(look);R.render(sc,cam);
const sp=Math.hypot(S.vx,S.vy),m=M[1],a=S.t*m.w+m.ph,de=Math.hypot(S.x-em.x,S.y+em.z),rv=Math.hypot(S.vx+Math.sin(a)*m.r*m.w,S.vy-Math.cos(a)*m.r*m.w);
$('ft').textContent=Math.max(0,S.fuel/FU*100).toFixed(0)+'%';$('fb').style.width=Math.max(0,S.fuel/FU*100)+'%';$('tm').textContent=Math.max(0,TL-S.t).toFixed(0)+' с';$('sp').textContent=sp.toFixed(1);
$('eu').innerHTML=`Европа: расстояние ${de.toFixed(0)}, отн. скорость <b class="${rv<1?'ok':'bad'}">${rv.toFixed(2)}</b> (нужно &lt;${CV} при &lt;${CR})`;
$('pl2').textContent='План: '+plan.map((j,i)=>(i<pi?'✓ ':'')+M[j].n).concat('Европа').join(' → ')+' · цель высоты '+tgt}
requestAnimationFrame(loop);
