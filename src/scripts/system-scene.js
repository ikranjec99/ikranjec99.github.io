// A procedural, interactive three-layer system architecture. Three.js renders the
// full scene when WebGL is available; the matching local Canvas renderer is an offline fallback.
const constrainedDevice = () => matchMedia('(max-width: 720px), (pointer: coarse)').matches || (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4) || navigator.connection?.saveData === true;
const pixelRatio = () => Math.min(devicePixelRatio || 1, constrainedDevice() ? 1.25 : 2);
const sceneFrameInterval = () => constrainedDevice() ? 1000 / 30 : 1000 / 60;
const TAU=Math.PI*2;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const SLAB={w:4.05,d:2.58,h:.24};
const INITIAL={rx:.53,ry:-.63,spread:1.27};
const FRAME={width:5.85,height:5.65};
const layerSpecs=[
  {id:'frontend',level:1,color:'#89d8ff',body:'#253248'},
  {id:'backend',level:0,color:'#baaaff',body:'#302b4c'},
  {id:'infrastructure',level:-1,color:'#7ee6c4',body:'#203941'},
];
const ports=[[-1.72,-1.03],[1.72,-1.03],[-1.72,1.03],[1.72,1.03]];
function rectangle(x,z,w,d){return [[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2],[x-w/2,z-d/2]];}
function buildLayer(spec){
  const blocks=[],traces=[],points=[];
  const block=(x,z,w,d,h,color,options={})=>blocks.push({x,y:.145+h/2,z,w,d,h,color,...options});
  const trace=(path,options={})=>traces.push({path,y:.155,color:spec.color,opacity:.48,...options});
  const dot=(x,z,y=.175,r=.035)=>points.push({x,z,y,r,color:spec.color});
  // Anodized housing, a continuous light seam, and a recessed black-glass top.
  blocks.push(
    {x:0,y:-.145,z:0,w:3.88,d:2.41,h:.09,color:'#111725',rounded:true},
    {x:0,y:-.088,z:0,w:4.08,d:2.61,h:.022,color:spec.color,light:true,rounded:true,sideOnly:true},
    {x:0,y:.116,z:0,w:3.91,d:2.44,h:.045,color:'#171d2d',rounded:true,outline:true}
  );
  trace(rectangle(0,0,3.79,2.32),{opacity:.68,y:.151});
  for(const [x,z] of ports){
    block(x,z,.24,.24,.045,'#34425a',{outline:true,rounded:true});block(x,z,.105,.105,.025,spec.color,{y:.209,light:true});
    dot(x,z,.24,.036);
  }
  // Vent slots and machine-cut status lights on the outer face.
  for(let i=0;i<11;i++)blocks.push({x:-1.57+i*.17,y:.012,z:1.297,w:.085,d:.018,h:.027,color:i<3?spec.color:'#3a465b',light:i<3});
  for(let i=0;i<5;i++)blocks.push({x:1.44+i*.1,y:.014,z:1.297,w:.035,d:.022,h:.035,color:i===4?spec.color:'#364359',light:i===4});
  if(spec.id==='frontend'){
    // Interface layer: a legible abstract application layout, not a copied software UI.
    block(-1.28,0,.68,1.64,.075,'#233348',{outline:true,rounded:true});
    block(.37,-.43,2.13,.77,.075,'#23374a',{outline:true,rounded:true});
    block(-.16,.54,1.05,.72,.075,'#243348',{outline:true,rounded:true});
    block(.94,.54,1.05,.72,.075,'#243348',{outline:true,rounded:true});
    for(let i=0;i<4;i++){block(-1.28,-.58+i*.32,.42,.045,.024,i===0?spec.color:'#63859e',{y:.236,light:i===0});}
    block(-.36,-.63,.37,.075,.025,spec.color,{y:.236,light:true});
    for(let i=0;i<5;i++){block(-.3+i*.29,-.34,.15,.12+i*.045,.027,i===4?spec.color:'#527c93',{y:.236,light:i===4});}
    for(let i=0;i<2;i++){block(-.28,.38+i*.24,.65,.045,.024,'#63859e',{y:.236});block(.84,.38+i*.24,.65,.045,.024,'#63859e',{y:.236});}
    trace([[-1.72,1.03],[-1.48,1.03],[-1.48,.93],[-.65,.93]],{opacity:.75});
    trace([[1.72,-1.03],[1.57,-1.03],[1.57,-.85],[.82,-.85]],{opacity:.75});
    dot(1.37,-.65,.24,.04);
  }else if(spec.id==='backend'){
    // Service layer: a central compute package and independent service modules.
    block(0,0,1.15,1.14,.20,'#514768',{outline:true,rounded:true});
    block(0,0,.83,.82,.055,'#29243e',{y:.368,outline:true,rounded:true});
    trace(rectangle(0,0,.67,.66),{y:.399,opacity:.94});
    block(0,0,.32,.32,.025,spec.color,{y:.415,light:true,rounded:true});
    dot(0,0,.46,.043);
    for(let i=0;i<7;i++){
      const p=-.45+i*.15;
      for(const sign of [-1,1]){
        block(p,sign*.59,.055,.18,.026,'#9180ba',{y:.282});
        block(sign*.59,p,.18,.055,.026,'#9180ba',{y:.282});
      }
    }
    for(const x of [-1.15,1.15])for(const z of [-.61,.61]){
      block(x,z,.62,.48,.12,'#30354b',{outline:true,rounded:true});
      block(x,z,.34,.23,.025,'#62558d',{y:.275,rounded:true});dot(x+.16,z-.10,.29,.03);
      trace([[Math.sign(x)*.52,z*.38],[Math.sign(x)*.78,z*.38],[Math.sign(x)*.78,z],[x,z]],{opacity:.85});
    }
    for(const x of [-1,1]){trace([[x*1.72,1.03],[x*1.43,1.03],[x*1.43,.61],[x*1.15,.61]]);trace([[x*1.72,-1.03],[x*1.43,-1.03],[x*1.43,-.61],[x*1.15,-.61]]);}
    for(const p of [-.38,-.16,.16,.38]){trace([[p,-.52],[p,-.84],[p*.8,-1.05]],{opacity:.62});trace([[p,.52],[p,.84],[p*.8,1.05]],{opacity:.62});}
  }else{
    // Infrastructure layer: four compact compute racks, status lights, and fabric links.
    for(let i=0;i<4;i++){
      const x=-1.28+i*.85;
      block(x,-.05,.65,1.57,.24,'#2c424a',{outline:true,rounded:true});
      for(let j=0;j<4;j++){
        block(x,-.6+j*.37,.47,.15,.032,'#182c35',{y:.40,rounded:true});
        for(let k=0;k<3;k++)block(x-.135+k*.09,-.6+j*.37,.052,.04,.019,'#607e84',{y:.428});
        dot(x+.21,-.6+j*.37,.434,.022);
      }
      trace([[x,.78],[x,.97],[1.48,.97],[1.72,1.03]],{opacity:.55});
    }
    trace([[-1.72,-1.03],[-1.43,-1.03],[-1.43,-.88],[1.43,-.88],[1.72,-1.03]],{opacity:.8});
  }
  return {...spec,blocks,traces,points};
}
const model=layerSpecs.map(buildLayer);
function projection(w,h,rx,ry){
  const unit=Math.min(w/FRAME.width,h/FRAME.height),cx=w*.5,cy=h*.49;
  const cosX=Math.cos(rx),sinX=Math.sin(rx),cosY=Math.cos(ry),sinY=Math.sin(ry);
  const rotate=([x,y,z])=>{const a=x*cosY+z*sinY,b=-x*sinY+z*cosY;return[a,y*cosX-b*sinX,y*sinX+b*cosX];};
  const project=p=>{const[a,b,c]=rotate(p);return{x:cx+a*unit,y:cy-b*unit,z:c};};
  return{unit,cx,cy,rotate,project};
}
const faceDefs=[
  {indices:[0,1,5,4],normal:[0,-1,0],shade:.56},
  {indices:[3,7,6,2],normal:[0,1,0],shade:1.15},
  {indices:[0,3,2,1],normal:[0,0,-1],shade:.75},
  {indices:[4,5,6,7],normal:[0,0,1],shade:.87},
  {indices:[0,4,7,3],normal:[-1,0,0],shade:.72},
  {indices:[1,2,6,5],normal:[1,0,0],shade:.94},
];
function shaded(hex,mult,add=0){const value=parseInt(hex.slice(1),16);return `rgb(${clamp(Math.round((value>>16)*mult+add),0,255)},${clamp(Math.round(((value>>8)&255)*mult+add),0,255)},${clamp(Math.round((value&255)*mult+add),0,255)})`;}
function inside(x,y,polygon){let c=false;for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){const a=polygon[i],b=polygon[j];if((a.y>y)!==(b.y>y)&&x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)c=!c;}return c;}
function canvasRenderer(canvas){
  const ctx=canvas.getContext('2d');if(!ctx)return null;let w=1,h=1,dpr=1,pickFaces=[];
  function resize(width,height){w=Math.max(1,width);h=Math.max(1,height);dpr=pixelRatio();canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
  function draw(state){
    if(!ctx)return;const {rx,ry,spread,clock,active}=state,{unit,cx,cy,project,rotate}=projection(w,h,rx,ry);
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);pickFaces=[];const items=[];
    const glow=ctx.createRadialGradient(cx,cy,unit*.4,cx,cy,unit*3.1);glow.addColorStop(0,'#6779ff2a');glow.addColorStop(1,'#6779ff00');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
    const depth=points=>points.reduce((sum,p)=>sum+p.z,0)/points.length;
    function line(a,b,color,alpha,width=1,order=0){const points=[project(a),project(b)];items.push({type:'line',points,depth:depth(points),order,objectDepth:depth(points),color:color+alpha,width});}
    function faceBox(box,yOffset,id,accent,activeLayer,order){
      const {x,y,z,w:width,h:height,d:length,color}=box,bx=width/2,by=height/2,bz=length/2;
      const vertices=[[-bx,-by,-bz],[bx,-by,-bz],[bx,by,-bz],[-bx,by,-bz],[-bx,-by,bz],[bx,-by,bz],[bx,by,bz],[-bx,by,bz]].map(([u,v,t])=>project([x+u,y+yOffset+v,z+t]));
      const objectDepth=project([x,y+yOffset,z]).z;
      for(const face of faceDefs){if(rotate(face.normal)[2]<=.001||(box.sideOnly&&face.normal[1]!==0))continue;const points=face.indices.map(i=>vertices[i]);items.push({type:'face',points,depth:depth(points),order,objectDepth,color:box.light?color:shaded(color,face.shade,activeLayer?9:0),highlight:box.base?shaded(color,face.shade+.48,activeLayer?13:0):null,stroke:box.base||box.outline?accent+(box.base?(activeLayer?'bf':'69'):'47'):'#10172825',id,base:box.base});}
    }
    for(const layer of model){
      const y=layer.level*spread,hot=active===layer.id,order=(layer.level+1)*20;
      // Draw the housing and glass deck before surface details. Sorting whole faces
      // by average depth alone would incorrectly cover small chips with the deck.
      faceBox(layer.blocks[0],y,layer.id,layer.color,hot,order);
      faceBox({x:0,y:0,z:0,...SLAB,color:layer.body,base:true},y,layer.id,layer.color,hot,order+1);
      faceBox(layer.blocks[1],y,layer.id,layer.color,hot,order+2);
      faceBox(layer.blocks[2],y,layer.id,layer.color,hot,order+3);
      for(const tr of layer.traces)for(let i=1;i<tr.path.length;i++){const a=tr.path[i-1],b=tr.path[i];const alpha=Math.round(Math.min(1,tr.opacity+(hot?.3:0))*255).toString(16).padStart(2,'0');line([a[0],y+tr.y,a[1]],[b[0],y+tr.y,b[1]],tr.color,alpha,hot?1.5:1,order+(tr.y>.3?8:4));}
      for(const box of layer.blocks.slice(3))faceBox(box,y,layer.id,layer.color,hot,order+(box.y-box.h/2>.35?7:box.y-box.h/2>.198?6:5));
      for(const dot of layer.points){const p=project([dot.x,y+dot.y,dot.z]);items.push({type:'dot',point:p,depth:p.z,objectDepth:p.z,order:order+9,color:dot.color,r:Math.max(1,unit*dot.r)*(hot?1.15:1)});}
    }
    for(let i=0;i<ports.length;i++){
      const [x,z]=ports[i];
      for(let gap=0;gap<2;gap++){
        const from=(gap-1)*spread+.22,to=gap*spread-.18,order=gap*20+10;
        line([x,from,z],[x,to,z],'#8299cf','30',3.5,order);line([x,from,z],[x,to,z],'#b0c5ff','70',.9,order+1);
        const t=((clock*.52+i*.25+gap*.5)%1+1)%1,p=project([x,from+t*(to-from),z]);items.push({type:'dot',point:p,depth:p.z,objectDepth:p.z,order:order+2,color:i%2?'#89d8ff':'#baaaff',r:Math.max(2,unit*.033)});
      }
    }
    items.sort((a,b)=>a.order-b.order||a.objectDepth-b.objectDepth||a.depth-b.depth);
    for(const item of items){
      if(item.type==='dot'){const{x,y}=item.point,r=item.r,aura=ctx.createRadialGradient(x,y,0,x,y,r*3.8);aura.addColorStop(0,item.color+'88');aura.addColorStop(1,item.color+'00');ctx.fillStyle=aura;ctx.beginPath();ctx.arc(x,y,r*3.8,0,TAU);ctx.fill();ctx.fillStyle=item.color;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();continue;}
      if(!('points' in item))continue;
      ctx.beginPath();item.points.forEach((point,i)=>i?ctx.lineTo(point.x,point.y):ctx.moveTo(point.x,point.y));
      if(item.type==='face'){ctx.closePath();if(item.highlight){const xs=item.points.map(p=>p.x),ys=item.points.map(p=>p.y);const gradient=ctx.createLinearGradient(Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys));gradient.addColorStop(0,item.highlight);gradient.addColorStop(1,item.color);ctx.fillStyle=gradient;}else ctx.fillStyle=item.color;ctx.fill();ctx.strokeStyle=item.stroke;ctx.lineWidth=item.base?1.15:.6;ctx.stroke();pickFaces.push({id:item.id,polygon:item.points});}else{ctx.strokeStyle=item.color;ctx.lineWidth=item.width;ctx.stroke();}
    }
  }
  return{resize,draw,pick(x,y){for(let i=pickFaces.length-1;i>=0;i--)if(inside(x,y,pickFaces[i].polygon))return pickFaces[i].id;return null;}};
}
function roundedSlab(THREE,w,d,h){
  const b=Math.min(.045,h*.22,w*.10,d*.10),r=Math.min(.15,w*.22,d*.22),x=-w/2+b,z=-d/2+b,W=w-2*b,D=d-2*b;
  const shape=new THREE.Shape();shape.moveTo(x+r,z);shape.lineTo(x+W-r,z);shape.quadraticCurveTo(x+W,z,x+W,z+r);shape.lineTo(x+W,z+D-r);shape.quadraticCurveTo(x+W,z+D,x+W-r,z+D);shape.lineTo(x+r,z+D);shape.quadraticCurveTo(x,z+D,x,z+D-r);shape.lineTo(x,z+r);shape.quadraticCurveTo(x,z,x+r,z);
  const geometry=new THREE.ExtrudeGeometry(shape,{depth:h-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:2,steps:1,curveSegments:5});geometry.translate(0,0,-(h-2*b)/2);geometry.rotateX(-Math.PI/2);return geometry;
}
function radialTexture(THREE){
  const canvas=document.createElement('canvas');canvas.width=64;canvas.height=64;const ctx=canvas.getContext('2d');const glow=ctx.createRadialGradient(32,32,1,32,32,31);glow.addColorStop(0,'#ffffffaa');glow.addColorStop(.2,'#ffffff55');glow.addColorStop(1,'#ffffff00');ctx.fillStyle=glow;ctx.fillRect(0,0,64,64);return new THREE.CanvasTexture(canvas);
}
function threeRenderer(THREE,mount){
  let renderer;try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:!constrainedDevice(),powerPreference:'low-power'});}catch{return null;}
  renderer.setPixelRatio(pixelRatio());renderer.setClearColor(0x000000,0);mount.append(renderer.domElement);
  const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-FRAME.width/2,FRAME.width/2,FRAME.height/2,-FRAME.height/2,.1,80);camera.position.set(0,0,10);
  const root=new THREE.Group();scene.add(root);
  scene.add(new THREE.HemisphereLight(0xc5d5ff,0x42405d,2.1));
  const key=new THREE.DirectionalLight(0xe4eaff,3.2);key.position.set(-4,7,5);scene.add(key);
  const rim=new THREE.DirectionalLight(0xa58bff,2.4);rim.position.set(4,2,-5);scene.add(rim);
  const secondary=new THREE.PointLight(0x80e7ba,18,9,2);secondary.position.set(2,-3,3);scene.add(secondary);
  const glowMap=radialTexture(THREE),pickables=[];
  const layerObjects=model.map(layer=>{
    const group=new THREE.Group();root.add(group);const bodyMat=new THREE.MeshPhysicalMaterial({color:layer.body,roughness:.29,metalness:.37,clearcoat:.65,clearcoatRoughness:.22,emissive:layer.color,emissiveIntensity:.028});
    const bodyGeometry=roundedSlab(THREE,SLAB.w,SLAB.d,SLAB.h),body=new THREE.Mesh(bodyGeometry,bodyMat);body.userData.layerId=layer.id;group.add(body);pickables.push(body);
    const edge=new THREE.LineSegments(new THREE.EdgesGeometry(bodyGeometry,32),new THREE.LineBasicMaterial({color:layer.color,transparent:true,opacity:.38}));group.add(edge);
    const traces=[];
    function line(path,y,color,opacity){const vertices=path.map(([x,z])=>new THREE.Vector3(x,y,z));const mesh=new THREE.Line(new THREE.BufferGeometry().setFromPoints(vertices),new THREE.LineBasicMaterial({color,transparent:true,opacity}));group.add(mesh);traces.push({mesh,opacity});}
    for(const trace of layer.traces)line(trace.path,trace.y,trace.color,trace.opacity);
    for(const box of layer.blocks){const geometry=box.rounded?roundedSlab(THREE,box.w,box.d,box.h):new THREE.BoxGeometry(box.w,box.h,box.d);const material=box.light?new THREE.MeshBasicMaterial({color:box.color}):new THREE.MeshStandardMaterial({color:box.color,roughness:.36,metalness:.24});const mesh=new THREE.Mesh(geometry,material);mesh.position.set(box.x,box.y,box.z);mesh.userData.layerId=layer.id;group.add(mesh);pickables.push(mesh);if(box.outline){const outline=new THREE.LineSegments(new THREE.EdgesGeometry(geometry,42),new THREE.LineBasicMaterial({color:layer.color,transparent:true,opacity:.28}));outline.position.copy(mesh.position);group.add(outline);}}
    const lights=[];
    for(const point of layer.points){const mesh=new THREE.Mesh(new THREE.SphereGeometry(point.r,12,8),new THREE.MeshBasicMaterial({color:point.color}));mesh.position.set(point.x,point.y,point.z);group.add(mesh);const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:glowMap,color:point.color,transparent:true,opacity:.5,depthWrite:false,blending:THREE.AdditiveBlending}));sprite.position.copy(mesh.position);sprite.scale.setScalar(point.r*6);group.add(sprite);lights.push({sprite,r:point.r});}
    return {layer,group,bodyMat,edge,traces,lights};
  });
  const buses=ports.map(([x,z],i)=>{const positions=new Float32Array(6),geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));const beam=new THREE.Line(geometry,new THREE.LineBasicMaterial({color:0x8299cf,transparent:true,opacity:.35}));beam.frustumCulled=false;root.add(beam);const color=i%2?'#76d4fd':'#b5a1ff',packet=new THREE.Mesh(new THREE.BoxGeometry(.075,.12,.075),new THREE.MeshBasicMaterial({color}));root.add(packet);const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glowMap,color,transparent:true,opacity:.6,depthWrite:false,blending:THREE.AdditiveBlending}));halo.scale.setScalar(.36);root.add(halo);return{x,z,positions,geometry,packet,halo};});
  const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();let w=1,h=1;
  function resize(width,height){w=Math.max(1,width);h=Math.max(1,height);renderer.setPixelRatio(pixelRatio());renderer.setSize(w,h,false);const aspect=w/h,half=Math.max(FRAME.height/2,FRAME.width/2/aspect);camera.left=-half*aspect;camera.right=half*aspect;camera.top=half;camera.bottom=-half;camera.updateProjectionMatrix();}
  function draw({rx,ry,spread,clock,active}){
    root.rotation.set(rx,ry,0);
    for(const obj of layerObjects){const hot=obj.layer.id===active;obj.group.position.y=obj.layer.level*spread;obj.bodyMat.emissiveIntensity=hot?.13:.035;obj.edge.material.opacity=hot?.85:.38;for(const tr of obj.traces)tr.mesh.material.opacity=Math.min(1,tr.opacity+(hot?.28:0));for(const light of obj.lights){light.sprite.material.opacity=hot?.8:.45;light.sprite.scale.setScalar(light.r*(hot?8:6));}}
    for(let i=0;i<buses.length;i++){const bus=buses[i],{x,z}=bus;bus.positions.set([x,-spread+.17,z,x,spread-.17,z]);bus.geometry.attributes.position.needsUpdate=true;const t=((clock*.32+i*.25)%1+1)%1,y=-spread+.22+t*(spread*2-.44);bus.packet.position.set(x,y,z);bus.halo.position.copy(bus.packet.position);}
    renderer.render(scene,camera);
  }
  function pick(x,y){pointer.set(x/w*2-1,-y/h*2+1);raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(pickables,false)[0];return hit?.object.userData.layerId??null;}
  return{renderer,resize,draw,pick,dispose(){scene.traverse(node=>{node.geometry?.dispose();if(node.material)node.material.dispose();});glowMap.dispose();renderer.dispose();}};
}
function initSystem(panel){
  const stage=panel.querySelector('[data-system-stage]'),canvas=panel.querySelector('[data-system-fallback]'),mount=panel.querySelector('[data-system-renderer]'),poster=panel.querySelector('[data-system-poster]');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=!('IntersectionObserver' in window),rx=INITIAL.rx,ry=INITIAL.ry,clock=0,last=0,raf=0,down=null,hovered=null,tiltX=0,tiltY=0,aimX=0,aimY=0,returnAt=0,started=false;
  let render=null;
  // The pre-rendered artwork is the initial frame. Only allocate a rendering
  // context after the visitor interacts, rather than doing expensive GPU/CPU
  // work while the hero and text are loading.
  const shouldAnimate=()=>!!render&&!motion.matches&&!constrainedDevice()&&visible&&!document.hidden;
  function draw(){
    if(!render)return;
    const moving=shouldAnimate()&&!down;
    render.draw({rx:rx+tiltX,ry:ry+tiltY+(moving?Math.sin(clock*.49)*.075:0),spread:INITIAL.spread+(moving?Math.sin(clock*.68)*.045:0),clock,active:hovered});
  }
  function resize(){if(!render)return;render.resize(stage.clientWidth,stage.clientHeight);draw();}
  function frame(time){
    raf=0;
    if(!shouldAnimate()){last=0;return;}
    if(last&&time-last<sceneFrameInterval()-1){raf=requestAnimationFrame(frame);return;}
    const dt=last?Math.min(time-last,100)/1000:0;last=time;clock+=dt;
    const ease=1-Math.exp(-dt*5);
    tiltX+=(aimX-tiltX)*ease;tiltY+=(aimY-tiltY)*ease;
    if(!down&&clock>=returnAt){
      const angle=Math.atan2(Math.sin(INITIAL.ry-ry),Math.cos(INITIAL.ry-ry));
      rx+=(INITIAL.rx-rx)*ease*.65;ry+=angle*ease*.65;
    }
    draw();raf=requestAnimationFrame(frame);
  }
  function refresh(){
    if(shouldAnimate()){if(!raf)raf=requestAnimationFrame(frame);}
    else{cancelAnimationFrame(raf);raf=0;last=0;tiltX=tiltY=0;if(visible&&!document.hidden)draw();}
  }
  function enableControls(){
    panel.dataset.interactive='true';
    stage.tabIndex=0;stage.setAttribute('role','group');stage.setAttribute('aria-label','Interactive layered system architecture');
    stage.setAttribute('aria-describedby','scene-hint');
  }
  function showPoster(){
    render=null;canvas.hidden=true;poster.hidden=false;delete panel.dataset.engine;
    delete panel.dataset.interactive;stage.removeAttribute('tabindex');stage.removeAttribute('role');stage.removeAttribute('aria-label');stage.removeAttribute('aria-describedby');
  }
  function ensureRenderer(){
    if(render)return true;
    render=canvasRenderer(canvas);
    if(!render){showPoster();return false;}
    resize();canvas.hidden=false;poster.hidden=true;panel.dataset.engine='canvas';
    refresh();maybeEnhance();return true;
  }
  function localPoint(e){const rect=stage.getBoundingClientRect();return{x:e.clientX-rect.left,y:e.clientY-rect.top};}
  stage.addEventListener('focus',ensureRenderer);
  stage.addEventListener('pointerenter',e=>{
    if(e.pointerType==='mouse'&&!constrainedDevice())ensureRenderer();
  });
  stage.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||!ensureRenderer())return;
    down={id:e.pointerId,x:e.clientX,y:e.clientY};hovered=null;aimX=aimY=0;stage.setPointerCapture(e.pointerId);draw();
  });
  stage.addEventListener('pointermove',e=>{
    if(down?.id===e.pointerId){
      ry+=(e.clientX-down.x)*.006;rx=clamp(rx+(e.clientY-down.y)*.006,.17,1.05);down.x=e.clientX;down.y=e.clientY;draw();return;
    }
    if(e.pointerType==='touch'||!render)return;
    const p=localPoint(e);hovered=render.pick(p.x,p.y);
    if(!motion.matches){aimY=(p.x/stage.clientWidth-.5)*.24;aimX=-(p.y/stage.clientHeight-.5)*.14;}
    draw();
  });
  stage.addEventListener('pointerleave',()=>{hovered=null;aimX=aimY=0;draw();});
  for(const event of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(event,e=>{
    if(down?.id!==e.pointerId)return;down=null;hovered=null;returnAt=clock+1.8;draw();
  });
  stage.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;
    if(!ensureRenderer())return;
    e.preventDefault();hovered=null;aimX=aimY=0;
    if(e.key==='Home'){rx=INITIAL.rx;ry=INITIAL.ry;}
    else if(e.key==='ArrowLeft')ry-=.12;
    else if(e.key==='ArrowRight')ry+=.12;
    else if(e.key==='ArrowUp')rx=clamp(rx-.10,.17,1.05);
    else if(e.key==='ArrowDown')rx=clamp(rx+.10,.17,1.05);
    returnAt=clock+5;draw();
  });
  function maybeEnhance(){
    // Keep phones, reduced-motion and data-saving visitors on the on-demand
    // canvas projection. Desktop visitors get the full Three.js scene on hover,
    // focus or drag; never import Three merely because the poster is visible.
    if(started||!render||!visible||motion.matches||constrainedDevice()||document.hidden||!window.WebGL2RenderingContext)return;
    started=true;
    // Bundled by Astro/Vite from the pinned npm dependency. No external runtime CDN.
    import('./three-engine.js').then(THREE=>{
      if(!visible||motion.matches||constrainedDevice()||document.hidden){started=false;return;}
      const enhanced=threeRenderer(THREE,mount);if(!enhanced)return;
      render=enhanced;resize();canvas.hidden=true;panel.dataset.engine='three';
      enhanced.renderer.domElement.addEventListener('webglcontextlost',event=>{
        event.preventDefault();enhanced.dispose();mount.replaceChildren();
        const fallback=canvasRenderer(canvas);
        if(fallback){render=fallback;canvas.hidden=false;panel.dataset.engine='canvas';resize();}
        else{cancelAnimationFrame(raf);raf=0;showPoster();}
      },{once:true});
    }).catch(()=>{mount.replaceChildren();if(render){canvas.hidden=false;panel.dataset.engine='canvas';}});
  }
  motion.addEventListener('change',()=>{if(motion.matches){rx=INITIAL.rx;ry=INITIAL.ry;aimX=aimY=0;}refresh();maybeEnhance();});
  if('ResizeObserver' in window)new ResizeObserver(resize).observe(stage);
  else window.addEventListener('resize',resize,{passive:true});
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh();maybeEnhance();}).observe(panel);
  document.addEventListener('visibilitychange',()=>{refresh();maybeEnhance();});
  enableControls();
}
// Ambient particles stay static on smaller devices and when the hero is off-screen.
function initAmbientField(canvas){
  const ctx=canvas.getContext('2d');if(!ctx)return;
  let seed=368911;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  const points=Array.from({length:105},()=>({x:random(),y:random(),size:.35+random()*.85,phase:random()*TAU,alpha:.12+random()*.4,depth:.3+random()*.7,color:random()>.93?'#b4a1ef':'#a7b3db'}));
  let w,h,dpr,raf=0,last=0,heroVisible=true;const motion=matchMedia('(prefers-reduced-motion: reduce)');let targetX=0,targetY=0,x=0,y=0;
  const shouldAnimate=()=>!motion.matches&&!document.hidden&&!constrainedDevice()&&heroVisible;
  function draw(time){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);x+=(targetX-x)*.036;y+=(targetY-y)*.036;for(const p of points){const sx=((p.x*w+x*p.depth)%w+w)%w,sy=((p.y*h+y*p.depth+time*.001*p.depth)%h+h)%h;ctx.globalAlpha=p.alpha*(.85+.15*Math.sin(time*.0006+p.phase));ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(sx,sy,p.size,0,TAU);ctx.fill();}ctx.globalAlpha=1;}
  function resize(){w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio||1,constrainedDevice()?1:1.5);canvas.width=w*dpr;canvas.height=h*dpr;refresh();}
  function animate(time){raf=0;if(!shouldAnimate())return;if(time-last>=1000/24){draw(time);last=time;}raf=requestAnimationFrame(animate);}
  function refresh(){cancelAnimationFrame(raf);raf=0;last=0;if(shouldAnimate())raf=requestAnimationFrame(animate);else draw(0);}
  window.addEventListener('resize',resize,{passive:true});
  window.addEventListener('pointermove',e=>{if(shouldAnimate()){targetX=(e.clientX/w-.5)*14;targetY=(e.clientY/h-.5)*14;}},{passive:true});
  motion.addEventListener('change',refresh);document.addEventListener('visibilitychange',refresh);
  const hero=document.querySelector('.atlas-hero');
  if(hero&&'IntersectionObserver' in window)new IntersectionObserver(([entry])=>{heroVisible=entry.isIntersecting;refresh();}).observe(hero);
  resize();
}
const systemScene=document.querySelector('[data-system-scene]');if(systemScene)initSystem(systemScene);
const ambient=document.querySelector('[data-ambient-field]');if(ambient)initAmbientField(ambient);
