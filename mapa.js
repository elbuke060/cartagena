/* Mapa 3D del viaje. Usa window.MAPA (mapa-datos.js) y three.js r128. 1 unidad = 100 m. */
{
const M=window.MAPA,$=s=>document.querySelector(s);
/* parada: [lugar, hora, título, nota]. El modo de llegada y la ruta vienen de M.r[día]. */
const V={
17:['Mié','Un día en Lima',[['laero','11:25','Llegas a Lima','Aeropuerto Jorge Chávez'],['lmira','13:00','Almuerzo en Miraflores','En el lugar que más les guste'],['lmal','15:00','Café y malecón','Larcomar; luego, cena temprana cerca'],['laero','22:15','De vuelta al aeropuerto','Tu vuelo sale a la 01:50']]],
18:['Jue','Llegada y primer paseo',[['lima','01:50','Vuelo desde Lima','Unos 2.500 km hacia el norte, 6 h 50 min. Duerme lo que puedas'],['air','08:40','Aeropuerto Rafael Núñez','Acuerda la tarifa del taxi antes de subir'],['hotel','09:30','Dejar maletas en el hotel','OZ Grand, Bocagrande'],['nia','10:15','Desayuno en Nía Bakery','Junto a la Plaza de los Coches'],['camellon','11:30','Camellón de los Mártires','Foto con la Torre del Reloj detrás'],['sierpe','11:50','Calle de la Sierpe','Foto con los murales grandes'],['trinidad','12:15','Plaza de la Trinidad','Foto en las gradas de la iglesia'],['sanjuan','12:35','Calle San Juan','Foto con los adornos colgantes'],['pepina','13:00','Almuerzo en La Cocina de Pepina','Getsemaní'],['hotel','15:00','Check-in y siesta','OZ Grand, Bocagrande'],['torre','16:30','Torre del Reloj','Foto desde afuera, con la torre completa'],['aduana','16:50','Plaza de la Aduana','Junto a la Plaza de los Coches'],['psd','17:25','Plaza Santo Domingo','Foto con la Gertrudis de Botero'],['baluarte','17:50','Atardecer en la muralla','Baluarte de Santo Domingo'],['trinidad','19:30','Cena en la Plaza de la Trinidad','Getsemaní de noche'],['hotel','21:30','De vuelta al hotel','OZ Grand, Bocagrande']]],
19:['Vie','El cumpleaños de Anea',[['hotel','08:30','Desayuno sorpresa','En el hotel'],['serrezuela','10:30','Siete Infantes y La Serrezuela','Fotos con balcones; a las 13:00, Sabine Bistró'],['hotel','14:30','Siesta y arreglarse','OZ Grand, Bocagrande'],['alyzia','17:15','Brindis en Alyzia Rooftop','Azotea del Hotel Movich'],['torre','18:45','Suben al coche eléctrico','Junto a la Torre del Reloj'],['alma','20:00','Cena de cumpleaños en Alma','El coche los deja en la puerta'],['hotel','22:30','Regreso al hotel','Queda en Bocagrande: mejor en taxi']]],
20:['Sáb','Castillo, balcones y catamarán',[['hotel','08:00','Desayuno en el hotel','Incluido'],['castillo','09:00','Castillo San Felipe','Lleva agua y sombrero'],['zapatos','10:45','Las Botas Viejas','Foto detrás del Castillo'],['choco','11:15','Museo del Chocolate','Frente al castillo, punto aproximado'],['juan','13:00','Almuerzo en Juan del Mar','Plaza de San Diego'],['bovedas','14:15','Las Bóvedas','Foto bajo los arcos; artesanías'],['hobo','14:35','Calle de la Cochera del Hobo','Foto con balcones y buganvillas'],['bodeguita','15:45','Check-in del catamarán','Muelle por confirmar'],['bodeguita','16:30','Catamarán por la bahía','Recorrido de ejemplo hasta el atardecer'],['cande','20:00','Cena en Candé','Música y danza en vivo, San Diego'],['hotel','22:15','Mochila para la isla','OZ Grand, Bocagrande']]],
21:['Dom','Rumbo a Corona Island',[['hotel','06:15','Taxi al muelle','Desayuno para llevar'],['bodeguita','07:00','Muelle','Confirma con la isla de cuál sale el bote'],['snorkel','09:00','Buceo o snorkel','Corales del Rosario, punto aproximado'],['corona','13:00','Corona Island','Almuerzo y noche en la isla, punto aproximado']]],
22:['Lun','Día completo en la isla',[['corona','08:00','Día completo en Corona Island','Kayak, playa, hamaca y atardecer. Segunda noche en la isla']]],
23:['Mar','Regreso a la ciudad y despedida',[['corona','08:00','Última mañana en la isla','Playa y almuerzo'],['nautico','16:00','Club Náutico','El bote sale de la isla a las 15:00'],['hotel','16:30','Check-in en el hotel','OZ Grand, Bocagrande'],['vitrola','20:00','Cena de despedida en La Vitrola','Centro histórico'],['hotel','22:00','Maletas listas','OZ Grand, Bocagrande']]],
24:['Mié','Regreso',[['hotel','06:00','Desayuno para llevar','OZ Grand, Bocagrande'],['air','06:30','Aeropuerto Rafael Núñez','Check-in del vuelo'],['bogota','09:20','Vuelo a Bogotá','AV8423. Unos 660 km hacia el sur']]]};
const MODO={walk:['A pie','#e0186c'],taxi:['Taxi','#7a2be0'],boat:['Lancha','#ffffff'],cat:['Catamarán','#ffffff'],plane:['Avión','#ffffff'],coche:['Coche eléctrico','#e0186c'],chiva:['Chiva','#e0186c']};
const ZLIMA=[['Miraflores',22,-42,3,130],['Barranco',31,-73,3,130],['San Isidro',12,-18,30,260],['Callao',-85,22,40,420],['Lima',18,38,40,420]],LIMA=17,CONTI=[['Perú',5,-46,18,400],['Ecuador',-11,-1.5,18,400],['Colombia',14,21,18,400],['Brasil',52,-25,18,400],['Venezuela',47,41,18,400],['Panamá',-22,46.5,18,400],['Chile',34,-108,18,400],['Bolivia',56,-78,18,400],['Océano Pacífico',-45,-30,18,400],['Mar Caribe',-3,75,18,400]];
M.r[17]=M.lima.r;M.r[18].unshift(['plane',[]]);
/* dos noches en Corona: el catamarán y Candé pasan al sábado y La Vitrola al martes */
{const r=M.r,o22=r[22],o23=r[23],a=M.p.hobo,b=M.p.bodeguita;r[20]=[...r[20].slice(0,6),['taxi',[a[0],a[1],b[0],b[1]]],o23[7],o23[8],o23[9]];r[23]=o22;r[22]=[]}
const ZONAS=[['Centro amurallado',-2.4,7.2,3,60],['Getsemaní',3.6,1.6,3,60],['Bocagrande',-9,-16,8,75],['Manga',12,-7,8,75],['Castillogrande',-3,-28,8,75],['La Popa',25,-.4,8,90],['Tierra Bomba',-20,-78,60,420],['Barú',-105,-215,120,900],['Islas del Rosario',-207,-262,20,900],['Cartagena',4,5,110,900]];
/* lima y bogota viven en el mapa del continente (C), con sus coordenadas reales */
const C=M.cont.p,P={...M.p,...M.lima.p,lima:C.lima,bogota:C.bogota},LEJOS={lima:'Lima',bogota:'Bogotá'};let conti=false;
const escena=()=>conti?2:dia===LIMA?1:0,lugar=l=>conti?C[l]:LEJOS[l]?null:P[l];
/* videos cortos de cada lugar: [archivo, título, autor, página en Pexels, ¿solo de referencia?] */
const PX='https://www.pexels.com/video/';
const CLIP={
'17-13:00':['lima','Miraflores desde el aire','Aaron Hairston',PX+'lima-aerial-19909707/'],
'18-16:50':['sanpedro','Plaza de San Pedro Claver','Enrique',PX+'aerial-historic-drone-colombia-3940078/'],
'18-17:25':['plaza','Las plazas del centro histórico','Enrique',PX+'aerial-historic-drone-colombia-3940084/'],
'18-17:50':['atardecer','Atardecer sobre la bahía','Luis Adolfo Burgos',PX+'colombia-atardecer-botes-centrohistorico-4299532/'],
'19-10:30':['sandiego','Las calles de San Diego','Enrique',PX+'aerial-historic-drone-colombia-3940070/'],
'19-17:15':['cupulas','Las cúpulas al caer la tarde','Enrique',PX+'aerial-historic-drone-colombia-3940061/'],
'20-13:00':['centro','La ciudad amurallada desde el aire','Enrique',PX+'drone-footage-of-cartagena-city-3940064/'],
'20-14:35':['sandiego','Balcones y buganvillas de San Diego','Enrique',PX+'aerial-historic-drone-colombia-3940070/'],
'20-16:30':['bahia','La bahía de Cartagena','',PX+'amanecer-cartagena-de-indias-colombia-15618305/'],
'21-09:00':['corales','Agua turquesa entre manglares','Taryn Elliott',PX+'drone-footage-of-a-beautiful-scenery-of-a-tropical-island-6003442/',1],
'21-13:00':['isla','Una isla del Caribe','Adrien JACTA',PX+'hotels-on-island-13086629/',1],
'22-08:00':['playa','Playa de arena blanca y mar turquesa','',PX+'drone-footage-of-a-beach-in-the-caribbean-12021278/',1],
'23-08:00':['islas','Islas en el mar Caribe','Hiurich G.',PX+'aerial-view-of-a-small-tropical-island-13330454/',1],
'23-16:30':['bocagrande','Bocagrande, donde está el hotel','',PX+'cartagena-4k-19258325/']};
const dias=Object.keys(V).map(Number),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;

$('#m-dias').innerHTML=dias.map(d=>`<button type="button" data-d="${d}" aria-pressed="false">${V[d][0]} ${d}</button>`).join('');
const vista=$('#m-vista'),pinsEl=$('#m-pins'),svg=$('#m-lineas'),lista=$('#m-lista'),play=$('#m-play');
let dia=0,paradas=[],tramos=[],pines=[],pos=0,k=0,u=0,fase='fin',espera=0,andando=false,hora=12,g3=null;

/* ---------- escena ---------- */
let R,E,E2,G1,G2,G3,verEsc=-1,cam,mar,sol,amb,rutas=[],viaj={},okGL=false;
const cT={x:0,z:0,r:40,th:-.5,ph:.95,y:0,pie:0},cG={...cT},mano={sig:true},vel={};
/* resorte amortiguado: nunca salta de velocidad aunque cambie el destino */
function resorte(k,de,a,T,dt){const w=2/T,x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x),c=de-a,v=vel[k]||0,t=(v+w*c)*dt;vel[k]=(v-w*t)*e;return a+(c+t)*e}
const radio=l=>LEJOS[l]?46:l==='air'||l==='laero'||l==='snorkel'?26:l==='corona'?13:8,sua=x=>x*x*(3-2*x);
let visto='walk',apar=0,morro=0,pieH=120,lento=16,ratio=1,dtG=.016;
const col=h=>new THREE.Color(h);
function iniciar(){
  R=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
  ratio=Math.min(devicePixelRatio||1,2);R.setPixelRatio(ratio);R.autoClear=false;
  vista.prepend(R.domElement);
  E=new THREE.Scene();E2=new THREE.Scene();cam=new THREE.PerspectiveCamera(38,1,.1,1000);
  E.fog=new THREE.Fog('#bfe8ee',50,200);
  sol=new THREE.DirectionalLight('#fff',.75);amb=new THREE.HemisphereLight('#fff','#b59a78',.62);E.add(sol,sol.target,amb);
  E2.add(new THREE.HemisphereLight('#fff','#ccc',.75));const l2=new THREE.DirectionalLight('#fff',.45);l2.position.set(-2,4,3);E2.add(l2);
  mar=new THREE.Mesh(new THREE.PlaneGeometry(9000,9000).rotateX(-Math.PI/2),new THREE.ShaderMaterial({
    uniforms:{c:{value:col('#1493a0')},f:{value:col('#bfe8ee')},n:{value:50},l:{value:200},t:{value:0},s:{value:1},m:{value:0}},
    vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
    fragmentShader:'precision highp float;varying vec3 w;uniform vec3 c,f;uniform float n,l,t,s,m;float o(vec2 p){return smoothstep(.86,1.,sin(p.x*9.+sin(p.y*7.+t)*1.4+t)*sin(p.y*13.-t*.7+sin(p.x*5.)*1.2));}void main(){vec3 k=c+vec3(.10)*mix(o(w.xz/s),o(w.xz/s*.5),m);float d=distance(w,cameraPosition);gl_FragColor=vec4(mix(k,f,smoothstep(n,l,d)),1.);}'}));
  E.add(mar);
  G1=new THREE.Group();G2=new THREE.Group();G3=new THREE.Group();E.add(G1,G2,G3);let G=G1;
  const lam=(c,o)=>new THREE.MeshLambertMaterial({color:c,...o});
  const forma=a=>{const s=new THREE.Shape();for(let i=0;i<a.length;i+=2)i?s.lineTo(a[i],a[i+1]):s.moveTo(a[0],a[1]);return s};
  const arriba=lam('#c9d09a'),borde=lam('#f3e2b4');
  M.land.forEach(a=>{const isla=a[0]<-150,m=new THREE.Mesh(new THREE.ExtrudeGeometry(forma(a),{depth:.08,bevelEnabled:false}),[isla?lam('#8fb374'):arriba,borde]);m.rotation.x=-Math.PI/2;G.add(m)});
  const agua=lam('#2a9fa8');
  M.water.forEach(a=>{const m=new THREE.Mesh(new THREE.ShapeGeometry(forma(a)),agua);m.rotation.x=-Math.PI/2;m.position.y=.092;G.add(m)});
  /* calles, murallas y pista: cintas unidas en una sola malla */
  const cinta=(ls,an,y,h,c)=>{const p=[];ls.forEach(([a,w])=>{for(let i=0;i+3<a.length;i+=2){const x=a[i],z=-a[i+1],X=a[i+2],Z=-a[i+3],d=Math.hypot(X-x,Z-z)||1,nx=-(Z-z)/d*w,nz=(X-x)/d*w,ex=(X-x)/d*w*.6,ez=(Z-z)/d*w*.6;
      const q=[[x+nx-ex,z+nz-ez],[X+nx+ex,Z+nz+ez],[X-nx+ex,Z-nz+ez],[x-nx-ex,z-nz-ez]];
      const T=(A,B,C)=>p.push(...A,...B,...C),v=(j,yy)=>[q[j][0],yy,q[j][1]];
      T(v(0,y+h),v(1,y+h),v(2,y+h));T(v(0,y+h),v(2,y+h),v(3,y+h));
      if(h>.01)for(let j=0;j<4;j++){const n=(j+1)%4;T(v(j,y),v(n,y),v(n,y+h));T(v(j,y),v(n,y+h),v(j,y+h))}}});
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeVertexNormals();
    G.add(new THREE.Mesh(g,lam(c,{side:THREE.DoubleSide})))};
  cinta(M.roads.map(a=>[a.slice(1),a[0]?.075:.032]),0,.1,0,'#e9dfb6');
  cinta(M.runway.map(a=>[a,.24]),0,.105,0,'#6d7478');
  cinta(M.walls.map(a=>[a,.05]),0,.08,.17,'#b99a6b');
  /* edificios */
  let sem=7;const az=()=>(sem=(sem*16807)%2147483647)/2147483647;
  const fach=['#f5b915','#5cb8dc','#f29ab9','#f28a45','#f6e6bb','#fff4e0','#ea7466','#84d0c2','#f8d777'].map(col),tejas=['#c9603c','#b9532f','#d5764c'].map(col),torres=['#ffffff','#eef3f4','#dfe9ec','#f5ecdf'].map(col);
  const TR=(pp,nn,cc)=>(a,b,c,c0)=>{const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=Math.hypot(x,y,z)||1;pp.push(...a,...b,...c);for(let i=0;i<3;i++){nn.push(x/l,y/l,z/l);cc.push(c0.r,c0.g,c0.b)}};
  const edificios=lista=>{const pp=[],nn=[],cc=[];const tri=TR(pp,nn,cc);lista.forEach(b=>{let q=[];for(let i=1;i<b.length;i+=2)q.push(new THREE.Vector2(b[i],b[i+1]));if(THREE.ShapeUtils.isClockWise(q))q.reverse();
    const alto=b[0]>.14,y0=.08,y1=y0+b[0]*(alto?1.05:1.9),cf=(alto?torres:fach)[az()*(alto?torres:fach).length|0],ct=alto?cf:tejas[az()*3|0];
    q.forEach((a,i)=>{const n=q[(i+1)%q.length],A=[a.x,y0,-a.y],B=[n.x,y0,-n.y],C=[n.x,y1,-n.y],D=[a.x,y1,-a.y];tri(A,B,C,cf);tri(A,C,D,cf)});
    THREE.ShapeUtils.triangulateShape(q,[]).forEach(f=>tri(...f.map(i=>[q[i].x,y1,-q[i].y]),ct))});
  const gb=new THREE.BufferGeometry();[['position',pp],['normal',nn],['color',cc]].forEach(([n,a])=>gb.setAttribute(n,new THREE.Float32BufferAttribute(a,3)));
  G.add(new THREE.Mesh(gb,lam('#fff',{vertexColors:true})))};edificios(M.b);
  /* hitos */
  const caja=(w,h,d,c,x=0,y=0,z=0)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),lam(c));m.position.set(x,y+h/2,z);return m};
  const cil=(a,b,h,c,x=0,y=0,z=0,n=16)=>{let g=new THREE.CylinderGeometry(a,b,h,n);if(n<9){g=g.toNonIndexed();g.computeVertexNormals()}const m=new THREE.Mesh(g,lam(c));m.position.set(x,y+h/2,z);return m};
  const en=(l,...o)=>{const g=new THREE.Group();g.add(...o);g.position.set(P[l][0],.08,-P[l][1]);G.add(g);return g};
  en('torre',caja(.62,.26,.16,'#f5c84a'),caja(.17,.62,.17,'#f8dc8a'),caja(.21,.03,.21,'#fff',0,.62),cil(0,.13,.3,'#c9502e',0,.65,0,8),caja(.09,.09,.18,'#fff',0,.44));
  const cas=en('castillo',cil(1.0,1.25,.22,'#a98a5e',0,0,0,4),cil(.72,.9,.24,'#b99a6b',.05,.22,0,4),cil(.42,.56,.24,'#c8ab7c',.1,.46,0,4),caja(.2,.14,.16,'#d8bf92',.1,.7),caja(.012,.4,.012,'#fff',.1,.8),caja(.17,.1,.01,'#f5b915',.19,1.1));cas.rotation.y=.3;
  en('popa',cil(.5,3.4,1.9,'#7da667',0,0,0,18),caja(.7,.26,.4,'#fff',0,1.9),caja(.16,.42,.16,'#fff',-.25,1.9));
  en('serrezuela',new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,.24,24,1,true),lam('#fff',{side:THREE.DoubleSide})));
  const igl=en('naval',caja(.3,.24,.2,'#e6cf9c',.1),cil(.09,.09,.08,'#e6cf9c',.1,.24));const cu=new THREE.Mesh(new THREE.SphereGeometry(.1,16,8,0,7,0,1.6),lam('#d9803f'));cu.position.set(.1,.32,0);igl.add(cu);
  const palma=(x,z,s)=>{const g=new THREE.Group();g.add(cil(.03,.05,.7,'#9a7448',0,0,0,5));for(let i=0;i<6;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(.09,.55,3),lam('#3f8f55'));h.scale.z=.35;h.rotation.set(0,i*1.047,-1.95,'YXZ');h.position.set(Math.cos(i*1.047)*.22,.66,-Math.sin(i*1.047)*.22);g.add(h)}g.scale.setScalar(s);g.position.set(x,.08,z);G.add(g)};
  const [ix,iy]=P.corona;const choza=en('corona',caja(.5,.22,.4,'#e8c98f'),cil(0,.46,.32,'#b98a4a',0,.22,0,4),caja(.32,.16,.28,'#fff',.75,0,.3),cil(0,.3,.22,'#b98a4a',.75,.16,.3,4),caja(.32,.16,.28,'#fff',-.7,0,.35),cil(0,.3,.22,'#b98a4a',-.7,.16,.35,4));choza.scale.setScalar(.9);
  const tierra=(x,y)=>M.land.some(a=>{let r=false;for(let i=0,j=a.length-2;i<a.length;j=i,i+=2)if((a[i+1]>y)!==(a[j+1]>y)&&x<(a[j]-a[i])*(y-a[i+1])/(a[j+1]-a[i+1])+a[i])r=!r;return r});
  for(let i=0;i<70;i++){const a=i*2.4,r=.9+az()*3.6;if(tierra(ix+Math.cos(a)*r,iy-Math.sin(a)*r*.6))palma(ix+Math.cos(a)*r,-iy+Math.sin(a)*r*.6,.6+az()*.5)}
  [[-12.6,-21],[-12.9,-19],[-12.2,-23.4],[-10.7,-13],[-5.8,4.2],[-4.9,6.3],[2.2,2.4],[2.7,2.1]].forEach(p=>palma(p[0],-p[1],.55));
  /* Lima */
  G=G2;const Q=M.lima,tl=lam('#cfc6a6'),bl=lam('#b79a72');
  Q.land.forEach(a=>{const m=new THREE.Mesh(new THREE.ExtrudeGeometry(forma(a),{depth:.08,bevelEnabled:false}),[tl,bl]);m.rotation.x=-Math.PI/2;G.add(m)});
  const pq=lam('#8fb374');Q.parks.forEach(a=>{const m=new THREE.Mesh(new THREE.ShapeGeometry(forma(a)),pq);m.rotation.x=-Math.PI/2;m.position.y=.095;G.add(m)});
  cinta(Q.roads.map(a=>[a.slice(1),a[0]?.1:.035]),0,.1,0,'#f1e9cb');cinta(Q.runway.map(a=>[a,.24]),0,.105,0,'#6d7478');edificios(Q.b);
  en('lbar',caja(.5,.04,.12,'#8a5a34',0,.16),caja(.5,.05,.015,'#6b4226',0,.2,.055),caja(.5,.05,.015,'#6b4226',0,.2,-.055),caja(.05,.18,.14,'#c9603c',-.25),caja(.05,.18,.14,'#c9603c',.25));
  const fa=en('lfaro',cil(.09,.12,.2,'#fff'),cil(.085,.09,.14,'#2b5fb0',0,.2),cil(.08,.085,.14,'#fff',0,.34),cil(.075,.08,.14,'#2b5fb0',0,.48),cil(.05,.05,.1,'#f5c84a',0,.62),cil(0,.08,.08,'#c9502e',0,.72));fa.scale.setScalar(1.3);
  /* terminal nueva del Jorge Chávez, entre las dos pistas y paralela a ellas */
  en('laero',caja(4,.35,1.1,'#f4f7f8',.2,0,-1),caja(4.3,.06,1.3,'#4fb3d9',.2,.35,-1),caja(.16,.95,.16,'#fff',3,0,-1.2),caja(.3,.16,.3,'#2c3f4a',3,.95,-1.2)).rotation.y=-1.117;
  for(let i=0;i<9;i++){const a=P.lmal,b=P.lfaro,f=i/8;palma(a[0]+(b[0]-a[0])*f+.25+az()*.2,-(a[1]+(b[1]-a[1])*f)-.2-az()*.2,.4)}
  /* continente: países reales, para los vuelos */
  G=G3;const pais=['#cdbf94','#e8a87a','#a9c08a'].map(c=>lam(c)),costa=lam('#f3e2b4');
  M.cont.land.forEach(a=>{const f=forma(a.slice(1)),m=new THREE.Mesh(new THREE.ExtrudeGeometry(f,{depth:a[0]?.5:.3,bevelEnabled:false}),[pais[a[0]],costa]);m.rotation.x=-Math.PI/2;G.add(m)});
  for(const l in C)G.add(cil(1.1,1.1,.1,'#ffffff',C[l][0],.5,-C[l][1],28),cil(.75,.75,.1,'#d6246e',C[l][0],.56,-C[l][1],28));
  /* vehículos: miran a +x y miden cerca de 1 */
  const V3=(n,...o)=>{const g=new THREE.Group();g.add(...o);g.visible=false;E2.add(g);viaj[n]=g;return g};
  const rueda=(x,z,r=.12)=>{const m=cil(r,r,.08,'#222');m.rotation.x=Math.PI/2;m.position.set(x,r,z);return m};
  const gente=(x,z,c,pelo)=>{const g=new THREE.Group();g.add(cil(.09,.16,.5,c,0,.12),cil(.05,.05,.14,'#2b3a55',0,0));const h=new THREE.Mesh(new THREE.SphereGeometry(.13,14,10),lam('#c98d62'));h.position.y=.75;const p=new THREE.Mesh(new THREE.SphereGeometry(.145,14,10,0,7,0,1.5),lam(pelo));p.position.y=.77;g.add(h,p);g.position.set(x,0,z);return g};
  V3('walk',gente(0,-.2,'#d6246e','#3a2217'),gente(0,.2,'#1d7fd1','#1c1a17'));
  const ruedas=(a,b,r)=>[rueda(a,b,r),rueda(a,-b,r),rueda(-a,b,r),rueda(-a,-b,r)];
  V3('taxi',caja(1.1,.24,.5,'#ffc61a',0,.1),caja(.58,.22,.44,'#2c3f4a',-.05,.34),caja(.6,.03,.46,'#ffc61a',-.05,.56),caja(.2,.09,.12,'#fff',-.05,.59),...ruedas(.34,.24));
  V3('chiva',caja(1.4,.16,.56,'#d6246e',0,.14),caja(1.2,.14,.56,'#f5b915',-.08,.3),caja(1.1,.24,.5,'#5b2a12',-.12,.44),caja(1.3,.07,.62,'#1d9d6c',-.08,.68),caja(.8,.14,.4,'#4fb3d9',-.2,.75),...ruedas(.42,.27,.14));
  V3('coche',caja(.62,.2,.44,'#7a2340',-.25,.26),caja(.1,.3,.44,'#7a2340',-.52,.4),caja(.5,.03,.5,'#f5e6c8',-.32,.8),caja(.34,.16,.44,'#7a2340',.22,.22),caja(.05,.3,.05,'#d9b25a',.36,.3),caja(.08,.08,.08,'#ffe9a8',.4,.4),...ruedas(.18,.26,.18).slice(2),rueda(.28,.26,.13),rueda(.28,-.26,.13));
  const casco=(c,l,a)=>{const s=new THREE.Shape();s.moveTo(-l/2,-a);s.lineTo(l*.2,-a);s.quadraticCurveTo(l*.45,-a*.7,l*.58,0);s.quadraticCurveTo(l*.45,a*.7,l*.2,a);s.lineTo(-l/2,a);const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.2,bevelEnabled:false}),lam(c));m.rotation.x=-Math.PI/2;return m};
  V3('boat',casco('#fff',1.2,.24),caja(.5,.03,.42,'#d6246e',-.12,.52),...[[-.33,.18],[-.33,-.18],[.1,.18],[.1,-.18]].map(p=>caja(.03,.34,.03,'#ddd',p[0],.19,p[1])),caja(.14,.26,.2,'#333',-.64,.06));
  const h1=casco('#fff',1.3,.09),h2=casco('#fff',1.3,.09);h1.position.z=.27;h2.position.z=-.27;
  const vg=new THREE.BufferGeometry();vg.setAttribute('position',new THREE.Float32BufferAttribute([.05,.36,0,.05,1.6,0,-.62,.42,.1, .1,.34,0,.07,1.45,0,.6,.26,0],3));vg.computeVertexNormals();
  V3('cat',h1,h2,caja(.8,.06,.62,'#e8d3a8',-.1,.18),caja(.03,1.4,.03,'#888',.07,.24),new THREE.Mesh(vg,lam('#fff',{side:THREE.DoubleSide,emissive:'#555'})));
  const fus=cil(.1,.1,1.1,'#fff');fus.rotation.z=Math.PI/2;fus.position.set(0,.3,0);const nar=new THREE.Mesh(new THREE.SphereGeometry(.1,14,10),lam('#fff'));nar.scale.x=1.8;nar.position.set(.55,.3,0);
  V3('plane',fus,nar,caja(.24,.025,1.3,'#e3e9ec',.02,.27),caja(.14,.02,.46,'#e3e9ec',-.48,.34),caja(.18,.3,.03,'#d6246e',-.48,.36));
  viaj.plane.add(...[[.34,0],[-.1,.14],[-.1,-.14]].map(p=>rueda(p[0],p[1],.07)));
  fundir(G1);fundir(G2);fundir(G3);R.domElement.addEventListener('webglcontextlost',e=>e.preventDefault());R.domElement.addEventListener('webglcontextrestored',()=>{medir();pedir()});okGL=true;medir();
}
/* une todas las piezas fijas en una o dos mallas: muchas menos órdenes de dibujo */
function fundir(G){
  G.updateMatrixWorld(true);const cub=[[],[]];
  G.traverse(m=>{if(!m.isMesh)return;const ms=[].concat(m.material),g=m.geometry.index?m.geometry.toNonIndexed():m.geometry;g.applyMatrix4(m.matrixWorld);cub[ms[0].side===THREE.DoubleSide?1:0].push([g,ms])});
  while(G.children.length)G.remove(G.children[0]);
  cub.forEach((l,k)=>{if(!l.length)return;const n=l.reduce((a,q)=>a+q[0].attributes.position.count,0),p=new Float32Array(n*3),o=new Float32Array(n*3),c=new Uint8Array(n*4).fill(255);let i=0;
    l.forEach(([g,ms])=>{const A=g.attributes,N=A.position.count,gr=ms.length>1?g.groups:[{start:0,count:N,materialIndex:0}];p.set(A.position.array.subarray(0,N*3),i*3);o.set(A.normal.array.subarray(0,N*3),i*3);
      gr.forEach(q=>{const mt=ms[q.materialIndex],m=mt.color;for(let j=q.start;j<Math.min(N,q.start+q.count);j++){const v=mt.vertexColors?A.color.array:null,t=(i+j)*4;c[t]=255*(v?v[j*3]:m.r);c[t+1]=255*(v?v[j*3+1]:m.g);c[t+2]=255*(v?v[j*3+2]:m.b)}});i+=N;g.dispose()});
    const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.BufferAttribute(p,3));b.setAttribute('normal',new THREE.BufferAttribute(o,3));b.setAttribute('color',new THREE.BufferAttribute(c,4,true));
    G.add(new THREE.Mesh(b,new THREE.MeshLambertMaterial({vertexColors:true,side:k?THREE.DoubleSide:THREE.FrontSide})))});
}
/* cinta de ruta: ancho constante en pantalla y avance pintado en el shader */
function ruta(pts,c){
  const n=pts.length,p=[],o=[],l=[],ix=[];let s=0;const L=[0];for(let i=1;i<n;i++)L.push(s+=pts[i].distanceTo(pts[i-1]));
  const dir=(a,b)=>{const x=b.x-a.x,z=b.z-a.z,d=Math.hypot(x,z)||1;return[-z/d,x/d]};
  for(let i=0;i<n;i++){const a=dir(pts[Math.max(0,i-1)],pts[Math.max(1,i)]),b=dir(pts[Math.min(i,n-2)],pts[Math.min(i+1,n-1)]);let x=a[0]+b[0],z=a[1]+b[1],d=Math.hypot(x,z)||1;x/=d;z/=d;const m=Math.min(1.8,1/Math.max(.3,x*b[0]+z*b[1]));
    for(const q of[1,-1]){p.push(pts[i].x,pts[i].y,pts[i].z);o.push(x*q*m,z*q*m);l.push(L[i])}if(i)ix.push(i*2-2,i*2-1,i*2,i*2-1,i*2+1,i*2)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('o',new THREE.Float32BufferAttribute(o,2));g.setAttribute('l',new THREE.Float32BufferAttribute(l,1));g.setIndex(ix);
  const m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthTest:false,side:THREE.DoubleSide,uniforms:{w:{value:.1},a:{value:0},c:{value:col(c)}},
    vertexShader:'attribute vec2 o;attribute float l;uniform float w;varying float L;void main(){L=l;gl_Position=projectionMatrix*viewMatrix*vec4(position.x+o.x*w,position.y,position.z+o.y*w,1.);}',
    fragmentShader:'precision highp float;varying float L;uniform float a,w;uniform vec3 c;void main(){if(L<=a)gl_FragColor=vec4(c,1.);else{gl_FragColor=vec4(mix(c,vec3(1.),.15),mod(L,w*6.)>w*4.2?.0:.85);}}'}));
  m.frustumCulled=false;E2.add(m);return m;
}
const v3=l=>new THREE.Vector3(P[l][0],LEJOS[l]?.66:.12,-P[l][1]);
function puntos(t,a,b){
  if(t[0]==='plane'){const [A,B]=[a,b].map(l=>new THREE.Vector3(C[l][0],.66,-C[l][1])),r=[],alt=Math.min(14,A.distanceTo(B)*.13);const S=x=>{x=Math.min(1,Math.max(0,x));return x*x*x*(x*(6*x-15)+10)};for(let i=0;i<=160;i++){const s=i/160,p=A.clone().lerp(B,s);p.y=.66+alt*S((s-.03)/.4)*S((.97-s)/.4);r.push(p)}return r}
  const r=[];for(let i=0;i<t[1].length;i+=2)r.push(new THREE.Vector3(t[1][i],.12,-t[1][i+1]));
  if(t[0]==='boat'||t[0]==='cat')return new THREE.CatmullRomCurve3(r,false,'centripetal').getPoints(r.length*8);
  return r;
}
const largo=a=>{let s=0;for(let i=2;i<a.length;i+=2)s+=Math.hypot(a[i]-a[i-2],a[i+1]-a[i-1]);return s};
const km=n=>n<10?Math.max(1,Math.round(n))*100+' m':(n/10).toFixed(1).replace('.',',')+' km';
function en(T,s){const L=T.L;let i=1;while(i<L.length-1&&L[i]<s)i++;const f=Math.min(1,Math.max(0,(s-L[i-1])/((L[i]-L[i-1])||1)));return[T.p[i-1].clone().lerp(T.p[i],f),i]}

/* ---------- día y paradas ---------- */
function elegir(d,auto){
  dia=d;paradas=V[d][2];
  document.querySelectorAll('#m-dias button').forEach(b=>{const s=+b.dataset.d===d;b.setAttribute('aria-pressed',s);if(s)b.parentNode.scrollTo({left:b.offsetLeft-b.parentNode.offsetLeft-60,behavior:quieto?'auto':'smooth'})});
  lista.innerHTML=paradas.map((p,i)=>{const t=i&&M.r[d][i-1],m=t?MODO[t[0]][0]+(t[1].length?' · '+km(largo(t[1])):''):'';
    return `<li><button type="button" data-i="${i}"><i>${i+1}</i><time>${p[1]}</time><span>${p[2]}<small>${m?m+'. ':''}${p[3]}</small></span></button></li>`}).join('');
  const g={};paradas.forEach((p,i)=>(g[p[0]]=g[p[0]]||[]).push(i));
  pinsEl.querySelectorAll('.m-pin').forEach(x=>x.remove());svg.innerHTML='';
  pines=Object.keys(g).map(l=>{const b=document.createElement('button');b.type='button';b.className='m-pin';b.textContent=g[l].map(i=>i+1).join(' · ');b.setAttribute('aria-label',paradas[g[l][0]][2]);b.onclick=()=>{const s=g[l].find(i=>i>pos);ir(s===undefined?g[l][0]:s)};pinsEl.append(b);
    const n=document.createElementNS('http://www.w3.org/2000/svg','line');n.setAttribute('stroke','#fff');n.setAttribute('stroke-width','2');svg.append(n);return{l,is:g[l],b,n,an:b.offsetWidth}});
  if(okGL){rutas.forEach(r=>{E2.remove(r.m);r.m.geometry.dispose();r.m.material.dispose()});
    rutas=M.r[d].map((t,i)=>{const p=puntos(t,paradas[i][0],paradas[i+1][0]),L=[0];for(let j=1;j<p.length;j++)L.push(L[j-1]+p[j].distanceTo(p[j-1]));return{p,L,tot:L[L.length-1],modo:t[0],m:ruta(p,MODO[t[0]][1])}});verEsc=verEsc<0?-1:9}
  pos=k=0;u=0;fase='fin';if(!quieto)apar=0;marcar();general();parar();if(auto)tocar();
}
function general(){
  conti=!!LEJOS[paradas[pos][0]];
  let a=1e9,b=-1e9,c=1e9,d=-1e9;(okGL?rutas.filter(r=>(r.modo==='plane')===conti).flatMap(r=>r.p):[]).forEach(p=>{a=Math.min(a,p.x);b=Math.max(b,p.x);c=Math.min(c,p.z);d=Math.max(d,p.z)});if(a>b)return;
  const as=vista.clientWidth/vista.clientHeight||1,ex=Math.max((b-a)/Math.min(1.5,as),(d-c)*.95,5);
  Object.assign(cG,{x:(a+b)/2,z:(c+d)/2+ex*.1,r:ex*1.8,ph:.8,th:0});mano.sig=false;cT.th-=Math.round(cT.th/(2*Math.PI))*2*Math.PI;pedir();
}
/* tarjeta de video: aparece al llegar a un lugar con clip y se reproduce unos segundos */
const vb=document.createElement('figure');vb.className='m-video';vb.innerHTML='<video muted playsinline loop preload="none"></video><button type="button" class="tocar" aria-label="Reproducir video">▶</button><i></i><figcaption><b></b><small></small></figcaption>';vista.append(vb);
const vv=vb.querySelector('video'),VER=6.5;vv.muted=true;
const clipDe=()=>CLIP[dia+'-'+paradas[pos][1]];
function ocultar(){vb.classList.remove('on');vv.pause()}
function clip(){const c=clipDe();if(!c)return ocultar();
  if(vv.dataset.s!==c[0]){vv.dataset.s=c[0];vv.poster='videos/'+c[0]+'.jpg';vv.src='videos/'+c[0]+'.mp4'}
  vb.querySelector('b').textContent=c[1]+(c[4]?' (imagen de referencia)':'');
  const s=vb.querySelector('small');s.textContent='Video: '+(c[2]||'autor en Pexels')+' · ';const a=document.createElement('a');a.href=c[3];a.textContent='Pexels';a.target='_blank';a.rel='noopener';s.append(a);
  vb.classList.remove('on');void vb.offsetWidth;vb.classList.add('on');try{vv.currentTime=0}catch(_){}vv.muted=true;const p=vv.play();if(p)p.then(()=>vb.classList.remove('bloq')).catch(()=>vb.classList.add('bloq'))}
function marcar(){clip();
  const p=paradas[pos];$('#m-hora').textContent=`${p[1]} · parada ${pos+1} de ${paradas.length}`;$('#m-tit').textContent=p[2];$('#m-det').textContent=p[3];
  lista.querySelectorAll('button').forEach((b,i)=>{b.setAttribute('aria-current',i===pos);if(i===pos&&lista.scrollHeight>lista.clientHeight+4)lista.scrollTo({top:b.offsetTop-lista.offsetTop-90,behavior:quieto?'auto':'smooth'})});
  if(!quieto&&$('.m-ahora').animate)$('.m-ahora').animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.8,.3,1)'});
  pines.forEach(q=>q.b.classList.toggle('on',q.is.includes(pos)));hora=+p[1].slice(0,2)+(+p[1].slice(3))/60;pedir();
}
function acercar(){const l=paradas[pos][0],p=P[l];conti=!!LEJOS[l];Object.assign(cG,{x:p[0],z:-p[1],r:radio(l),ph:.95});mano.sig=true;pedir()}
function ir(i){parar();if(i!==pos&&!quieto)apar=0;pos=k=i;u=0;fase='fin';marcar();acercar()}
function tocar(){if(pos>=paradas.length-1){pos=k=0;marcar()}k=pos;u=0;fase='pausa';espera=clipDe()?VER:quieto?2:1.1;andando=true;acercar();boton()}
function parar(){andando=false;boton()}
function boton(){play.textContent=andando?'Pausar':fase==='meta'?(dia<24?'Siguiente día':'Repetir'):u>0?'Seguir':'Ver recorrido'}
play.onclick=()=>{if(andando)return parar();if(fase==='meta')return elegir(dia<24?dia+1:17,true);if(u>0){andando=true;mano.sig=true;boton();pedir()}else tocar()};
$('#m-ant').onclick=()=>ir(Math.max(0,pos-1));$('#m-sig').onclick=()=>ir(Math.min(paradas.length-1,pos+1));
$('#m-dias').onclick=e=>{const b=e.target.closest('button');if(b)elegir(+b.dataset.d)};
lista.onclick=e=>{const b=e.target.closest('button');if(b)ir(+b.dataset.i)};
const zoom=f=>{cG.r=Math.min(900,Math.max(3,cG.r*f));pedir()};
$('#m-mas').onclick=()=>zoom(.65);$('#m-menos').onclick=()=>zoom(1.5);$('#m-todo').onclick=()=>{parar();general()};

/* ---------- gestos: 1 dedo gira, 2 dedos acercan y mueven, botón derecho mueve ---------- */
const dedos=new Map();
const mover=(dx,dy)=>{const s=cG.r*.0013,c=Math.cos(cG.th),n=Math.sin(cG.th);cG.x-=(dx*c+dy*n)*s;cG.z-=(-dx*n+dy*c)*s;mano.sig=false};
vista.addEventListener('pointerdown',e=>{if(e.target.closest('button,.m-pie,.m-video'))return;dedos.set(e.pointerId,[e.clientX,e.clientY]);try{vista.setPointerCapture(e.pointerId)}catch(_){}});
vista.addEventListener('pointermove',e=>{const a=dedos.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1];
  if(dedos.size>1){const o=[...dedos].find(q=>q[0]!==e.pointerId)[1],d0=Math.hypot(a[0]-o[0],a[1]-o[1]),d1=Math.hypot(e.clientX-o[0],e.clientY-o[1]);if(d1>10)zoom(d0/d1);mover(dx/2,dy/2)}
  else if(e.buttons&2||e.shiftKey)mover(dx,dy);
  else{cG.th-=dx*.006;if(e.pointerType==='mouse')cG.ph=Math.min(1.35,Math.max(.15,cG.ph-dy*.005))}
  dedos.set(e.pointerId,[e.clientX,e.clientY]);pedir()});
['pointerup','pointercancel'].forEach(t=>vista.addEventListener(t,e=>dedos.delete(e.pointerId)));
vista.addEventListener('contextmenu',e=>e.preventDefault());
vista.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();zoom(Math.exp(e.deltaY*.008))}},{passive:false});

/* ---------- luz según la hora ---------- */
const LUZ=[[0,'#2f7fa8','#7fb0cf','#dbe6ff',.55,.6],[5.6,'#2f86a8','#a9c3d6','#e0e4ff',.56,.6],[7,'#1f9aa6','#ffe3c0','#ffe9c8',.66,.56],[10,'#1493a0','#bfe8ee','#fff8ea',.6,.54],[16,'#1493a0','#c6e8ea','#fff0d2',.64,.54],[17.8,'#2389a0','#ffc08f','#ffc48f',.8,.56],[19,'#2f7aa6','#a894c0','#e0d2ff',.6,.58],[20.5,'#2f7fa8','#7fb0cf','#dbe6ff',.55,.6],[24,'#2f7fa8','#7fb0cf','#dbe6ff',.55,.6]];
let hV=12;
function luz(h){let i=1;while(LUZ[i][0]<h&&i<LUZ.length-1)i++;const a=LUZ[i-1],b=LUZ[i],f=(h-a[0])/(b[0]-a[0]),m=n=>col(a[n]).lerp(col(b[n]),f);
  mar.material.uniforms.c.value=m(1);const c=m(2);E.fog.color.copy(c);mar.material.uniforms.f.value=c;R.setClearColor(c);sol.color=m(3);sol.intensity=a[4]+(b[4]-a[4])*f;amb.intensity=a[5]+(b[5]-a[5])*f;amb.color=m(3).lerp(col('#fff'),.5);
  const g=(h-6)/12.5*Math.PI,s=h>6&&h<18.6;sol.position.set(cT.x+(s?Math.cos(g)*60:-30),s?18+Math.sin(g)*50:60,cT.z+35);sol.target.position.set(cT.x,0,cT.z)}

/* ---------- cuadro ---------- */
let W=0,H=0,marco=0,ant=0,visible=true,rumbo=0;
document.fonts&&document.fonts.ready.then(()=>{anZ.length=0;pines.forEach(p=>p.an=p.b.offsetWidth);pedir()});
function medir(){pieH=$('.m-pie').offsetHeight;W=vista.clientWidth;H=vista.clientHeight;if(!W||!H)return;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();pedir()}
function pedir(){if(okGL&&!marco&&visible)marco=requestAnimationFrame(cuadro)}
const q=()=>new THREE.Vector3();
function cuadro(t){
  marco=0;const real=t-ant,dt=dtG=Math.min(.08,Math.max(.001,real/1000||.016));ant=t;
  if(real<120){lento+=(real-lento)*.04;if(lento>23&&ratio>1){ratio=Math.max(1,ratio-.25);lento=16;R.setPixelRatio(ratio)}}
  if(!W||!H){medir();if(!W||!H){setTimeout(pedir,300);return}}
  let modo='walk',donde,sube=0;
  if(andando){
    if(fase==='pausa'){espera-=dt;if(espera<=0){if(k>=rutas.length){fase='meta';andando=false;boton();LEJOS[paradas[pos][0]]?acercar():general()}else{fase='va';u=0;conti=rutas[k].modo==='plane';ocultar()}}}
    else if(fase==='va'){const T=rutas[k],s=quieto?1:dt/Math.min(9,Math.max(2.2,1.4+Math.sqrt(T.tot)*.55));u=Math.min(1,u+s);
      if(u>=1){k++;pos=k;u=0;fase='pausa';espera=k>=rutas.length?1.6:quieto?2.4:1.7;marcar();if(clipDe())espera=Math.max(espera,VER);acercar()}}
  }
  if(fase==='va'){const T=rutas[k],e=u*u*(3-2*u),[p,i]=en(T,e*T.tot);donde=p;modo=T.modo;const d=T.p[Math.min(T.p.length-1,i+0)].clone().sub(T.p[i-1]);const r=Math.atan2(-d.z,d.x);sube=Math.atan2(d.y,Math.hypot(d.x,d.z))*.8;let dr=((r-rumbo+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;rumbo+=dr*Math.min(1,dt*9);
    if(mano.sig){cG.x=p.x;cG.z=p.z;const m=Math.sin(Math.PI*Math.min(1,Math.max(0,e)));const r0=radio(paradas[k][0]),r1=radio(paradas[k+1][0]),base=Math.min(150,Math.max(7,T.tot*(T.modo==='plane'?.55:.5)));cG.r=r0+(r1-r0)*e+Math.max(0,base-Math.max(r0,r1))*m;cG.ph=.88}}
  else{const l=paradas[pos][0];donde=v3(l);modo=LEJOS[l]?'plane':l==='snorkel'||l==='bodeguita'?'boat':'walk'}
  /* cambio de mapa (ciudad, Lima o continente): corte con fundido, sin volar entre mapas */
  const es=escena();if(es!==verEsc){const pri=verEsc<0;verEsc=es;[G1,G2,G3].forEach((g,i)=>g.visible=i===es);rutas.forEach(r=>r.m.visible=(r.modo==='plane')===conti);
    if(conti){const v=rutas.find(r=>r.modo==='plane');if(v)rumbo=Math.atan2(v.p[0].z-v.p[v.p.length-1].z,v.p[v.p.length-1].x-v.p[0].x)}
    Object.assign(cT,{x:cG.x,z:cG.z,r:cG.r*1.3,th:cG.th,ph:cG.ph,y:0});for(const n in vel)vel[n]=0;pines.forEach(p=>p.ox=undefined);
    if(!pri&&!quieto&&R.domElement.animate)R.domElement.animate([{opacity:.35},{opacity:1}],{duration:450,easing:'ease-out'})}
  let mov=0;const T=dedos.size?.09:fase==='va'?.3:.5;
  for(const n of['x','z','r','th','ph']){if(quieto){cT[n]=cG[n];continue}const g=n==='r',d=g?Math.log(cG.r/cT.r):cG[n]-cT[n];cT[n]=g?Math.exp(resorte(n,Math.log(cT.r),Math.log(cG.r),T,dt)):resorte(n,cT[n],cG[n],T,dt);mov+=Math.abs(d)/(n==='x'||n==='z'?cT.r:1)}
  for(const n in cT)if(!isFinite(cT[n])){if(!isFinite(cG[n]))cG[n]={x:0,z:0,r:40,th:0,ph:.9}[n]||0;cT[n]=n==='pie'?pieH:cG[n]||0;vel[n]=0}
  const yG=mano.sig?donde.y*.75:0;cT.y=quieto?yG:resorte('y',cT.y,yG,.35,dt);cT.pie=quieto||!cT.pie?pieH:resorte('pie',cT.pie,pieH,.3,dt);
  hV+=(hora-hV)*(quieto?1:1-Math.exp(-dt*2));mov+=Math.abs(hora-hV)*.05;luz(hV);
  const sp=Math.sin(cT.ph),cp=Math.cos(cT.ph),alto=cT.y;
  cam.position.set(cT.x+Math.sin(cT.th)*sp*cT.r,cp*cT.r+alto+.2,cT.z+Math.cos(cT.th)*sp*cT.r);cam.lookAt(cT.x,alto,cT.z);cam.setViewOffset(W,H,0,(cT.pie+12)*.42,W,H);cam.near=cT.r*.03;cam.far=cT.r*9+60;cam.updateProjectionMatrix();cam.updateMatrixWorld();
  const n0=cT.r*1.6,n1=cT.r*6;E.fog.near=n0;E.fog.far=n1;const U=mar.material.uniforms;U.n.value=n0;U.l.value=n1;const esc=Math.log2(cT.r),ent=Math.floor(esc);U.s.value=Math.pow(2,ent)*.12;U.m.value=esc-ent;U.t.value=quieto?0:t*.0009;
  const w=cT.r*.0048*Math.min(1.5,Math.max(1,620/H));rutas.forEach((r,i)=>{r.m.material.uniforms.w.value=w;r.m.material.uniforms.a.value=i<k?1e6:i===k&&fase==='va'?(u*u*(3-2*u))*r.tot:-1});
  if(quieto){visto=modo;apar=1}else if(visto!==modo){apar-=dt*7;if(apar<=0){apar=0;visto=modo}}else apar=Math.min(1,apar+dt*4.5);
  for(const n in viaj)viaj[n].visible=n===visto&&apar>.01;const g=viaj[visto];g.position.copy(donde);g.scale.setScalar(Math.max(.001,sua(apar))*cT.r*(visto==='walk'?.075:.062));g.rotation.order='YZX';g.rotation.y=fase==='va'||visto!=='walk'?rumbo:cT.th-Math.PI/2;
  morro+=(sube-morro)*Math.min(1,dt*5);g.rotation.z=visto==='plane'?morro:0;if(visto==='walk'&&fase==='va'&&!quieto)g.position.y+=Math.abs(Math.sin(t*.011))*cT.r*.006;
  R.clear();R.render(E,cam);R.clearDepth();R.render(E2,cam);
  pines3();
  if((andando||mov>.002||(!quieto&&visible))&&!document.hidden)pedir();
}
ZLIMA.forEach(z=>{z[5]=1;ZONAS.push(z)});CONTI.forEach(z=>{z[5]=2;ZONAS.push(z)});
const zEl=ZONAS.map(z=>{const s=document.createElement('span');s.className='m-zona';s.textContent=z[0];pinsEl.append(s);return s}),anZ=[];
function pines3(){
  const pr=(x,y,z)=>{const p=new THREE.Vector3(x,y,z).project(cam);return[(p.x+1)/2*W,(1-p.y)/2*H,p.z<1]};
  const pie=pieH+24,sig=quieto?1:1-Math.exp(-dtG*10),L=pines.map(p=>{const g=lugar(p.l),a=g?pr(g[0],conti?.66:.12,-g[1]):[-1e4,0,false],an=p.an;return{p,ax:a[0],ay:a[1],x:a[0],y:a[1]-(p.is.includes(pos)&&fase!=='va'?H*.13+12:38),an,v:a[2]&&a[0]>-10&&a[0]<W+10&&a[1]>-10&&a[1]<H-pie+30}}).filter(o=>{if(o.p.v!==o.v){o.p.v=o.v;o.p.b.classList.toggle('fuera',!o.v);o.p.n.style.opacity=o.v?1:0;if(o.v)o.p.ox=undefined}return o.v});
  L.sort((a,b)=>a.ax-b.ax||a.ay-b.ay);
  const topes=o=>{const d=o.y<186?W-64:W-4;o.x=Math.min(d-o.an/2,Math.max(o.an/2+4,o.x));o.y=Math.min(H-pie-6,Math.max(20,o.y))};
  for(let n=0;n<40;n++){L.forEach(topes);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],ox=(a.an+b.an)/2+4-Math.abs(b.x-a.x),oy=34-Math.abs(b.y-a.y);if(ox>0&&oy>0){if(ox<oy*1.4){const s=(b.x>=a.x?1:-1)*ox/2;a.x-=s;b.x+=s}else{const s=(b.y>=a.y?1:-1)*oy/2;a.y-=s;b.y+=s}}}}
  L.forEach(o=>{topes(o);const p=o.p,x=o.x-o.ax,y=o.y-o.ay;if(p.ox===undefined){p.ox=x;p.oy=y}p.ox+=(x-p.ox)*sig;p.oy+=(y-p.oy)*sig;o.x=o.ax+p.ox;o.y=o.ay+p.oy;o.p.b.style.transform=`translate(${(o.x-o.an/2).toFixed(1)}px,${(o.y-15).toFixed(1)}px)`;const n=o.p.n;n.setAttribute('x1',o.x);n.setAttribute('y1',o.y+13);n.setAttribute('x2',o.ax);n.setAttribute('y2',o.ay)});
  ZONAS.forEach((z,i)=>{const a=pr(z[1],.3,-z[2]),s=zEl[i],an=anZ[i]||(anZ[i]=s.offsetWidth),ok=(z[5]||0)===verEsc&&cT.r>z[3]&&cT.r<z[4]&&a[2]&&a[0]>an/2&&a[0]<W-an/2&&a[1]>10&&a[1]<H-pie&&!L.some(o=>Math.abs(o.x-a[0])<(an+o.an)/2+2&&Math.abs(o.y-a[1])<26);s.style.opacity=ok?1:0;s.style.transform=`translate(${(a[0]-an/2).toFixed(1)}px,${(a[1]-11).toFixed(1)}px)`});
}
try{iniciar()}catch(e){console.error(e);const a=document.createElement('p');a.style.cssText='padding:20px;font-weight:700';a.textContent='Este navegador no pudo abrir el mapa 3D. La lista de paradas funciona igual.';vista.prepend(a)}
if(okGL){const rz=new ResizeObserver(()=>{medir();if(!mano.sig&&!andando)general()});rz.observe(vista);new ResizeObserver(()=>{pieH=$('.m-pie').offsetHeight;pedir()}).observe($('.m-pie'));
  const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;pedir()});io.observe(vista);document.addEventListener('visibilitychange',pedir)}
/* botón en cada día de la línea de tiempo */
dias.forEach(d=>{const s=$('#dia-'+d+' .dh > div:last-child');if(!s)return;const b=document.createElement('button');b.type='button';b.className='ver3d';b.textContent='Ver este día en el mapa';b.onclick=()=>{$('#m-dias').scrollIntoView({behavior:quieto?'auto':'smooth'});elegir(d,true)};s.append(document.createElement('br'),b)});
const hoy=new Date(),dh=hoy.getFullYear()===2027&&hoy.getMonth()===1&&V[hoy.getDate()]?hoy.getDate():18;
elegir(dh);Object.assign(cT,cG,{r:cG.r*1.5});
window.__mapa={elegir,ir,tocar,estado:()=>({dia,pos,k,u,fase,andando,...cT,y:cT.y,visto,ratio,avion:okGL?+viaj.plane.position.y.toFixed(2):0})};
}
