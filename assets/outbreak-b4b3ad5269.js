'use strict';
const manifest={"styles": ["pine", "ash", "coyote", "night", "slate", "olive", "arid", "pine", "ash", "arid", "olive", "slate"], "pics": ["assets/pics0-205d38d3d5.jpg", "assets/pics1-33a557865a.jpg", "assets/pics2-c4d9777f00.jpg", "assets/pics3-801f5f5f00.jpg", "assets/pics4-dc2bed909f.jpg", "assets/pics5-583c295ba2.jpg", "assets/pics6-f14131a64c.jpg", "assets/pics7-a01c74e061.jpg", "assets/pics8-3c000b7c82.jpg", "assets/pics9-7e4d5672e5.jpg", "assets/pics10-8c085caaea.jpg", "assets/pics11-9c27f12e67.jpg"], "env": ["assets/env0-c1bedae92a.jpg", "assets/env1-e19de3e4d6.jpg", "assets/env2-9b2c5af3fe.jpg"], "tapes": ["assets/tapes0-ca5f523d00.png", "assets/tapes1-9167b40777.png", "assets/tapes2-22ba3c646d.png", "assets/tapes3-0679c2197b.png", "assets/tapes4-d2c12bb713.png", "assets/tapes5-486230fdd7.png", "assets/tapes6-1596c24e69.png", "assets/tapes7-79bd97ef89.png", "assets/tapes8-1ff99cde65.png", "assets/tapes9-bddbb86564.png", "assets/tapes10-2ae8fa9da2.png", "assets/tapes11-0171c0c3be.png"], "camo": {"arid": "assets/arid-b0c127c1dd.png", "ash": "assets/ash-8a071d6774.png", "coyote": "assets/coyote-ed8cc7ed33.png", "night": "assets/night-21e16f41de.png", "olive": "assets/olive-471aef4446.png", "pine": "assets/pine-7fca9cfbc4.png", "slate": "assets/slate-30ebdb7a21.png"}, "objects": ["assets/operator-0-0cfd815692.bin", "assets/operator-1-4db69eeda7.bin", "assets/operator-2-9e963d3509.bin", "assets/operator-3-ea531ef727.bin", "assets/operator-4-1068aac39b.bin", "assets/operator-5-bc94a739e6.bin", "assets/operator-6-ebe6261106.bin", "assets/operator-7-38bd831ef6.bin", "assets/operator-8-ebf522b3c7.bin", "assets/operator-9-f3d02eb232.bin", "assets/operator-10-9850ba8231.bin", "assets/operator-11-fd63f9016e.bin", "assets/yard-ebafaeb990.bin"]};
const shaders={"depth-vert": "precision highp float;\nlayout(location=0) in vec3 a;\nvoid main(){\n vec3 sun=vec3(0.5376,-0.448,0.7144),p=a/256.;\n vec3 x=normalize(vec3(-sun.y,sun.x,0.));\n gl_Position=vec4(dot(p,x)/23.,dot(p,cross(sun,x))/23.,-dot(p,sun)/60.,1.);\n}\n", "depth-frag": "precision highp float;\nout vec4 outColor;\nvoid main(){outColor=vec4(1.);}\n", "scene-vert": "precision highp float;\nprecision highp int;\nlayout(location=0) in vec3 a;\nlayout(location=1) in vec2 info;\nlayout(location=2) in vec3 norm;\nlayout(location=3) in vec4 color;\nlayout(location=4) in vec2 uv;\nlayout(location=5) in vec4 skin;\nuniform vec4 U[24];\nout vec3 vP,vN,vLocal,vAlbedo;\nout vec2 vUV;\nflat out int mat;\nout float ao;\nconst vec3 sun=vec3(0.5376,-0.448,0.7144);\nvec3 solar(vec3 p){\n vec3 x=normalize(vec3(-sun.y,sun.x,0.));\n return vec3(dot(p,x)/23.,dot(p,cross(sun,x))/23.,-dot(p,sun)/60.);\n}\nmat2 rr(float t){return mat2(cos(t),sin(t),-sin(t),cos(t));}\nvoid main(){\n int kind=int(U[4].w);\n mat=int(info.x+.5);vAlbedo=color.rgb;ao=info.y/255.;vUV=uv;\n vec3 p=a/(kind==1?10000.:256.),n=norm;\n vLocal=p;\n if(kind==1){\n  float yaw=U[5].x, phase=U[5].y, rate=U[5].z, f=U[5].w;\n  float attack=U[6].x, lean=U[6].y, run=U[6].z, breath=U[0].w;\n  float s=p.x>0.?1.:-1.,swing=sin(phase)*s*rate;\n  float crouch=U[7].w;\n  float bob=rate*(-.043+.034*cos(phase*2.))-crouch*.38;\n  float hip=.945-f*.056,knee=.51-.03*f,shoulder=1.475-f*.115;\n  if(skin.y>0.){\n   float root=(.41+run*.17)*swing+.08*rate+.68*crouch;\n   float lower=-(.08+.62*max(0.,s*cos(phase)))*rate-1.27*crouch;\n   vec2 joint=vec2(.018,knee);\n   float foot=1.-smoothstep(.09,.26,p.z);\n   float t=lower*skin.z;\n   vec2 o=p.yz;\n   p.yz=joint+rr(t)*(o-joint);\n   vec2 base=vec2(.015,hip);\n   p.yz=base+rr(root)*(p.yz-base);\n   p.yz=mix(o,p.yz,skin.y);\n   n.yz=rr((root+t)*skin.y)*n.yz;\n   float rise=.006*rate+.082*rate*max(0.,s*cos(phase));\n   p.z+=skin.y*foot*(-bob+rise-(p.z-o.y)*.88);\n   p.z+=smoothstep(.08,.42,o.y)*(1.-smoothstep(.42,.85,o.y))*skin.y*(-bob*.35);\n  }else{\n   if(skin.x>0.){\n    float w=skin.x;\n    float aim=s>0.?attack:0.;\n    float t=mix(-swing*.51+.09+.07*rate,1.28+lean*.7,aim);\n    float lower=mix(.18+.46*rate,.29,aim);\n    vec2 elbow=vec2(.02,shoulder-.32);\n    float elbowW=1.-smoothstep(shoulder-.39,shoulder-.24,p.z);\n    p.yz=elbow+rr(lower*elbowW*w)*(p.yz-elbow);\n    vec2 anchor=vec2(.026,shoulder);\n    p.yz=anchor+rr(t*w)*(p.yz-anchor);n.yz=rr((t+lower*elbowW)*w)*n.yz;\n    p.x-=s*w*(.023*rate+.145*aim)*elbowW;\n   }\n   float t=smoothstep(hip-.06,shoulder,p.z);\n   float turn=.11*sin(phase)*t*rate+sin(breath*1.9)*.015*t;\n   float bend=-(.09*rate+.081*run+.17*crouch)*t;\n   p.xy=rr(turn)*p.xy;n.xy=rr(turn)*n.xy;\n   p.yz=vec2(0.,hip)+rr(bend)*(p.yz-vec2(0.,hip));n.yz=rr(bend)*n.yz;\n   p.z+=sin(breath*2.6)*.006*t;\n   if(skin.w>0.){\n    float t2=-.07*skin.w+sin(breath*.91)*.045*skin.w;\n    p.xy=rr(t2)*p.xy;n.xy=rr(t2)*n.xy;\n   }\n  }\n  p.z+=bob+.032;\n  p.xy=rr(-yaw)*p.xy;n.xy=rr(-yaw)*n.xy;\n  p+=U[4].xyz;\n }\n vP=p;vN=n;\n if(kind==2){gl_Position=vec4(solar(p),1.);return;}\n vec3 d=p-U[0].xyz;\n float z=dot(d,U[3].xyz);\n gl_Position=vec4(dot(d,U[1].xyz)*U[1].w,dot(d,U[2].xyz)*U[2].w,z*1.00084-.084,z);\n}\n", "scene-frag": "precision highp float;\nprecision highp int;\nuniform vec4 U[24];\nuniform sampler2D asphaltMap,stoneMap,wallMap,camoMap,tapeMap,shadowMap;\nin vec3 vP,vN,vLocal,vAlbedo;\nin vec2 vUV;\nflat in int mat;\nin float ao;\nout vec4 outColor;\nconst vec3 sun=vec3(0.5376,-0.448,0.7144);\nfloat sat(float f){return clamp(f,0.,1.);}\nvec3 solar(vec3 p){\n vec3 x=normalize(vec3(-sun.y,sun.x,0.));\n return vec3(dot(p,x)/23.,dot(p,cross(sun,x))/23.,-dot(p,sun)/60.);\n}\nfloat visible(vec3 n){\n vec3 l=solar(vP+n*.018)*.5+.5;\n if(l.x<0.||l.y<0.||l.x>=1.||l.y>=1.)return 1.;\n float z=l.z-.00041;\n float value=0.;\n for(int i=-1;i<=1;++i)for(int j=-1;j<=1;++j)value+=step(z,texture(shadowMap,l.xy+vec2(i,j)/1536.).r);\n return value/9.;\n}\nvoid main(){\n if(U[4].w==2.){outColor=vec4(1.);return;}\n vec3 n=normalize(vN+vec3(.00002)),v=normalize(U[0].xyz-vP);\n bool dynamicModel=U[4].w==1.;\n vec3 base=vAlbedo;\n vec3 p=vLocal;\n float extra=0.,spec=.095;\n vec3 glow=vec3(0.);\n float occ=ao;\n if(dynamicModel){\n  if(mat==4||mat==6||mat==23){\n   base*=texture(camoMap,vec2(p.x+.58*p.y,p.z+.285*p.y)).rgb;\n   if(abs(p.x)>.182&&abs(p.y-.025)<.052&&abs(p.z-1.39+.108*U[5].w)<.056){\n    base=vec3(.13,.149,.14);\n    float u=p.z-1.39+.108*U[5].w+.45*abs(p.y-.025);\n    if(abs(p.y-.025)<.035&&((u>.015&&u<.031)||(u>-.006&&u<.008)))base=U[7].rgb;\n   }\n  }\n  if(mat==15)base=texture(tapeMap,vec2(vUV.x,1.-vUV.y)).rgb;\n  if(mat==0||mat==1||mat==2){spec=.024;occ=mix(.66,1.,ao);}\n  else spec=mat==13?.155:mat==25?.006:.048;\n  if(mat==12&&p.y<-.115&&p.z>1.10&&p.z<1.36)base=mix(base,U[7].rgb,.36);\n  if(mat==3&&p.x>.11&&p.z<1.06&&U[6].x>.2)glow=U[7].rgb*U[6].x*2.;\n  glow+=U[7].rgb*U[6].w*.58;\n }else{\n  vec3 b=abs(n);vec2 uv=b.z>.63?p.xy:b.x>b.y?p.yz:p.xz;\n  vec3 stone=texture(stoneMap,uv*.42).rgb;\n  float crack=stone.r;\n  if(mat==34||abs(p.z)<.002){\n   base=texture(asphaltMap,uv*.252).rgb*vec3(.97,1.1,1.23)+.072;\n   base*=.90+.24*texture(stoneMap,uv*.087).r;\n   spec=.14;\n  }else if(mat==31){base=stone*vec3(1.16,1.14,1.10);}\n  else if(mat==32){base*=.19+texture(wallMap,uv*.47).rgb*1.19;}\n  else if(mat==33){base+=.14*sin(p.z*4.)+.18*max(0.,v.z);spec=.52;}\n  else if(mat==37){glow=base*.98;}\n  else if(mat==35){base*=.43+.96*stone.r;}\n  else if(mat==38){float xx=fract((p.x+p.y)*.546),yy=fract(p.z*.315);\n    float windows=step(.12,xx)*step(.32,yy)*step(yy,.92);\n    float hue=fract(sin(dot(floor(vec2((p.x+p.y)*.546,p.z*.315)),vec2(7.13,8.41)))*651.32);\n    base=mix(vec3(.52,.535,.54)*(.7+stone.r*.53),vec3(.15,.22,.29)*(.79+hue*.73),windows);\n    base*=.85+.15*step(.09,yy);}\n  else base*=.52+.93*stone.rgb;\n  if(b.z<.9)base*=.66+.34*smoothstep(.02,1.25,p.z);\n  if(mat==36&&fract(p.z*4.8)<.018)base*=.74;\n  if(p.z<.22){\n   for(int i=0;i<12;i++){\n    vec3 d=vP-U[12+i].xyz;\n    vec2 q=d.xy+vec2(.26,-.22);\n    occ*=1.-.70*(1.-smoothstep(.03,.48,dot(d.xy,d.xy)))*U[12+i].w;\n    occ*=1.-.32*(1.-smoothstep(.01,1.02,dot(q,q)))*U[12+i].w;\n   }\n  }\n }\n if(!dynamicModel&&abs(p.z)<.002){spec=.004; n=vec3(0.,0.,1.);}\n occ=clamp(occ,.12,1.);float dist=length(U[0].xyz-vP);\n float key=sat(dot(n,sun)),shadow=visible(n);\n float ndv=sat(dot(v,n));\n float bounce=.47+.53*n.z;\n vec3 hemi=vec3(.225,.304,.435)*(.67+.42*bounce)+vec3(.132,.095,.066)*max(0.,-n.z);\n vec3 illumination=hemi+vec3(1.32,1.12,.80)*key*shadow;\n illumination+=vec3(.20,.27,.33)*sat(-n.x*.77+n.y*.54+n.z*.6);\n float specular=pow(sat(dot(normalize(v+sun),n)),32.)*shadow*spec;\n if(dynamicModel)illumination+=.11+vec3(.12,.12,.14)*ndv;\n vec3 c=base*base*illumination*occ*occ+specular+glow;\n if(dynamicModel)c+=pow(1.-ndv,3.)*vec3(.09,.13,.17)*occ*(.18+sat(n.z)*1.28);\n c+=vec3(.033,.051,.088)*pow(1.-ndv,4.)*occ*(dynamicModel?.08:.42);\n c=sqrt(max(c,vec3(0.)));\n c=(c-.39)*1.09+.414;\n float mist=1.-exp(-dist*(mat==38?.019:.010));\n c=mix(c,vec3(.724,.802,.856),sat(mist));\n outColor=vec4(c,1.);\n}\n", "sky-vert": "precision highp float;\nout vec2 xy;\nvoid main(){xy=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(xy,1.,1.);}\n", "sky-frag": "precision highp float;\nuniform vec4 U[24];in vec2 xy;out vec4 outColor;\nuniform sampler2D stoneMap;\nvoid main(){\n vec3 d=normalize(U[3].xyz+xy.x*U[1].xyz/U[1].w+xy.y*U[2].xyz/U[2].w);\n float t=clamp(d.z*1.25,0.,1.);vec3 c=mix(vec3(.87,.885,.87),vec3(.20,.42,.635),sqrt(t));\n vec2 q=d.xy/(max(.013,d.z)+.14)*.25;\n float n=texture(stoneMap,q*.10).r*.83+texture(stoneMap,q*.26).g*.52;\n c=mix(c,vec3(.96,.95,.914),smoothstep(.52,.86,n)*.48);\n c+=vec3(.65,.54,.33)*pow(max(0.,dot(d,vec3(.5376,-.448,.7144))),28.);\n outColor=vec4(c,1.);\n}\n"};
const boxes=[[-6.0, 4.5, 1.8, 0.6, 1.05], [5.0, 7.0, 2.2, 0.6, 1.05], [-3.5, -8.5, 2.0, 0.6, 1.05], [11.5, 5.0, 0.8, 1.3, 1.5], [-12.4, -4.8, 0.08, 0.08, 3.08], [-12.4, 1.0, 0.08, 0.08, 3.08], [-6.65, -3.44, 2.3, 1.14, 2.62], [5.3, -4.93, 1.14, 2.44, 2.62], [0.85, 3.72, 1.14, 2.07, 2.62], [8.52, 1.09, 0.71, 0.71, 1.23], [10.11, 1.12, 0.71, 0.71, 1.74], [-9.27, 9.43, 0.71, 0.71, 1.54], [-7.58, 9.57, 0.71, 0.71, 1.23], [8.3, -10.18, 0.71, 0.71, 1.23], [-1.22, 10.04, 0.71, 0.71, 1.64], [-1.45, -2.93, 0.71, 0.71, 1.23], [-9.37, -7.85, 0.51, 1, 1], [-11.23, -1.2, 0.08, 0.08, 1.26], [-11.23, -7.9, 0.08, 0.08, 1.26], [-11.23, -12.6, 0.08, 0.08, 1.26], [-11.23, 1.2, 0.08, 0.08, 1.26], [-11.23, 7.9, 0.08, 0.08, 1.26], [-11.23, 12.6, 0.08, 0.08, 1.26], [-13.3, 12.7, 0.08, 0.08, 9.6], [13.5, -13.2, 0.08, 0.08, 9.6], [13.2, 12.6, 0.08, 0.08, 9.6], [-13.0, -12.4, 0.08, 0.08, 9.6]];
'use strict';
const names=['Ward','Vega','Rook','Brooks','Park','Reyes','Stone','Lin','Ellis','Costa','Hayes','Kerr'];
const roles=['Squad lead','Field medic','Engineer','Scout','Comms','Pilot','Recovery','Signals','Rescue','Navigator','Transport','Commander'];
const female=[0,1,0,1,0,1,0,1,0,1,0,1];
const pi=Math.PI,{hypot,abs,cos,sin,max,min,atan2,floor}=Math,clamp=(x,a,b)=>max(a,min(b,x));
const angle=x=>atan2(sin(x),cos(x)),lerp=(a,b,t)=>a+(b-a)*t;
const fx=[],log=[],U=new Float32Array(96);
let sound=()=>{},mode='menu',score=[0,0],time=0,goal=75,limit=300,level=1,hero=0,roster=[],me=null,first=false,cam={},flash=0,hit=0,notify='',note=0,streak=0,zoom=0,heading=0,dmgbearing=0,shake=0,turn=0,random=Math.random;
const input={x:0,y:0,lookX:0,lookY:0,fire:false,jump:false,run:false,crouch:false,zoom:false};
const teamRGB=[[.1,.84,1],[1,.30,.08]];
const spawns=[[-1.9,-12.4],[1.6,-11.55],[-6.65,-10.6],[10.7,-12],[-10.2,-11.7],[5.8,-12.45],[1.8,12.4],[-3.4,12.4],[7.6,12.6],[-10.5,11.6],[11.5,10.5],[-6.5,12.4]];
const terrain=(x,y)=>x< -11.58&&abs(y)<14?.18:0;
function blocked(x,y,r=.32,z=0){
 if(x< -14.26+r||x>14.36-r||abs(y)>14.53-r)return true;
 for(const b of boxes)if(z<b[4]-.015&&abs(x-b[0])<b[2]+r&&abs(y-b[1])<b[3]+r)return true;
 return false;
}
function wall(x,y,z,dx,dy,dz,far,pad=0){
 const ix=1/(dx||1e-8),iy=1/(dy||1e-8),iz=1/(dz||1e-8);
 far=min(far,(dx>=0?14.56-pad-x:-14.41+pad-x)*ix,(dy>=0?14.7-pad-y:-14.7+pad-y)*iy);
 if(dz<0)far=min(far,(pad-z)*iz);
 for(const b of boxes){
  let tx=(b[0]-x)*ix,ty=(b[1]-y)*iy,wx=(b[2]+pad)*abs(ix),wy=(b[3]+pad)*abs(iy);
  let lo=max(tx-wx,ty-wy,0),hi=min(tx+wx,ty+wy,far);
  if(lo>hi)continue;
  let a=(-pad-z)*iz,c=(b[4]+pad-z)*iz;
  lo=max(lo,min(a,c));hi=min(hi,max(a,c));
  if(lo<=hi)far=lo;
 }
 return max(0,far);
}
function sight(a,b,pad=.02){
 let z=a.z+(a.low?1.05:1.4),dz=b.z+(b.low?1:1.32)-z;
 return wall(a.x,a.y,z,b.x-a.x,b.y-a.y,dz,1,pad)>.997;
}
const nodes=[],N=38;
for(let j=0;j<N;j++)for(let i=0;i<N;i++){
 let x=(i-18.5)*.75,y=(j-18.5)*.75;
 nodes.push({x,y,free:!blocked(x,y,.38),adj:[]});
}
for(let i=0;i<nodes.length;i++){
 const a=nodes[i];if(!a.free)continue;
 for(let k of [-1,1,N,-N,N+1,N-1,1-N,-1-N]){
  let b=nodes[i+k];if(b&&b.free&&abs(b.x-a.x)<1&&!blocked((a.x+b.x)/2,(a.y+b.y)/2,.36))a.adj.push(i+k);
 }
}
function nearest(p){
 let best=Infinity,id=0;
 for(let i=0;i<nodes.length;i++){
  let v=nodes[i];if(!v.free)continue;
  let f=(v.x-p.x)**2+(v.y-p.y)**2;if(f<best){best=f;id=i;}
 }
 return id;
}
const prev=new Int32Array(N*N),q=new Int32Array(N*N);
function route(a,b){
 let start=nearest(a),end=nearest(b);
 q[0]=start;prev.fill(-1);prev[start]=start;
 let last=1;
 for(let i=0;i<last&&prev[end]<0;i++){
  const cur=q[i];
  for(let nx of nodes[cur].adj){if(prev[nx]===-1){q[last++]=nx;prev[nx]=cur;}}
 }
 if(prev[end]<0)return nodes[start];
 let v=end;
 while(v!==start){
  let t=nodes[v];
  if(wall(a.x,a.y,.52,t.x-a.x,t.y-a.y,0,1,.33)>.995)return t;
  if(prev[v]===start)return t;
  v=prev[v];
 }
 return b;
}
function revive(p,init){
 let s=p.slot;
 if(!init){
  let best=-1e4;
  for(let j=p.team*6;j<p.team*6+6;j++){
   let [x,y]=spawns[j],value=2*random(),danger=29;
   for(const a of roster)if(a!==p&&a.hp>0){let r=hypot(a.x-x,a.y-y);if(r<1.28)value-=30;if(a.team!==p.team)danger=min(danger,r);}
   value+=danger;if(value>best){s=j;best=value;}
  }
 }
 const [x,y]=spawns[s];
 Object.assign(p,{x,y,z:terrain(x,y),vz:0,grounded:true,dir:p.team?pi:0,pitch:-.045,hp:100,low:false,phase:random()*pi*2,walk:0,run:0,arm:0,cd:0,move:0,hurt:0,inv:init?.85:1.55,down:0,focus:null,nav:0,aimWait:.3+random()*.46,way:null,dodge:random()>.5?1:-1,velocity:0,heat:0,vent:false});
 if(p===me){flash=hit=shake=zoom=0;streak=0;}
}
function start(id,difficulty=1){
 hero=id;level=difficulty;time=0;score=[0,0];mode='play';roster=[];fx.length=log.length=0;note=0;me=null;
 let ids=[id,...names.map((_,i)=>i).filter(i=>i!==id)];
 for(let i=0;i<12;i++){
  const a={id:ids[i],slot:i,team:i<6?0:1,k:0,d:0,assists:0,damage:0};roster.push(a);if(!i)me=a;revive(a,true);
 }
 camera(16/9);
}
function move(a,x,y,dt,run){
 let z0=a.z;
 a.vz-=16*dt;a.z+=a.vz*dt;
 const floorAt=terrain(a.x,a.y);
 if(a.z<=floorAt){a.z=floorAt;a.vz=0;a.grounded=true;}
 const r=.3;
 if(!blocked(a.x+x,a.y,r,a.z))a.x+=x;
 if(!blocked(a.x,a.y+y,r,a.z))a.y+=y;
 if(blocked(a.x,a.y,r,a.z)&&a.z<z0){
  for(const b of boxes)if(abs(a.x-b[0])<b[2]+r&&abs(a.y-b[1])<b[3]+r&&z0>=b[4]-.016&&a.z<b[4]){a.z=b[4];a.vz=0;a.grounded=true;}
 }
 a.velocity=hypot(x,y)/dt;
 a.walk=lerp(a.walk,min(1,a.velocity/2.55),min(1,dt*12));
 a.run=lerp(a.run,run?1:0,min(1,dt*9));a.phase+=dt*(4.5+a.velocity*2.25);
}
function tag(a,b){
 if(b.inv>0||b.hp<=0)return;
 let amount=a===me?36:25;
 b.hp=max(0,b.hp-amount);b.hurt=2.95;a.damage+=amount;
 if(a===me){hit=.18;sound('hit',0);}
 if(b===me){flash=.85;dmgbearing=atan2(a.x-b.x,a.y-b.y);sound('hurt',0);}
 if(!b.hp){
  b.down=2.55;a.k++;b.d++;score[a.team]++;
  log.unshift({killer:a.id,victim:b.id,team:a.team,t:time});log.length=min(4,log.length);
  if(a===me){streak++;notify='TAGGED  '+names[b.id].toUpperCase()+(streak>1?'   ×'+streak:'');note=1.12;hit=.35;sound('tag',0);}
  if(b===me){b.by=a.id;streak=0;note=0;}
 }
}
function emit(a,b,x,y,z){
 a.inv=0;a.arm=1;
 let sx=a.x+sin(a.dir)*.48+cos(a.dir)*.24,sy=a.y+cos(a.dir)*.48-sin(a.dir)*.24,sz=a.z+1.38-.118*female[a.id]-(a.low?.39:0);
 fx.push({x:sx,y:sy,z:sz,tx:x,ty:y,tz:z,dur:.135,a:a.slot,team:a.team,impact:!!b});
 if(a===me){shake=.066;a.cd=.172;a.heat=min(1,a.heat+.128);if(a.heat>=1){a.vent=true;sound('vent',0);}}
 else a.cd=(.39+random()*.245)*[1.18,1,.84][level];
 const d=hypot(a.x-me.x,a.y-me.y);sound('pulse',d,(cos(me.dir)*(a.x-me.x)-sin(me.dir)*(a.y-me.y))/(d+.1));
 if(b)tag(a,b);
}
function shoot(){
 const [x,y,z]=cam.o,[dx,dy,dz]=cam.f;
 let nearest=wall(x,y,z,dx,dy,dz,46),victim=null;
 for(const a of roster){
  if(!a.team||!a.hp)continue;
  const rx=a.x-x,ry=a.y-y,d=(rx*dx+ry*dy)/(dx*dx+dy*dy);
  if(d<=0||d>nearest+.18)continue;
  let off=hypot(rx-d*dx,ry-d*dy),h=z+d*dz-a.z;
  if(off<(h>1.48?.278:.385)&&h>-.03&&h<1.89-female[a.id]*.1){
   if(!sight(me,a,.005))continue;
   nearest=d;victim=a;
  }
 }
 emit(me,victim,x+nearest*dx,y+nearest*dy,z+nearest*dz);
}
function bot(a,dt){
 a.nav-=dt;a.aimWait-=dt;
 if(a.nav<=0||!a.focus||!a.focus.hp){
  let best=1e6,t=null;
  for(let b of roster)if(a.team!==b.team&&b.hp>0){
   let value=hypot(a.x-b.x,a.y-b.y)+(!sight(a,b)?13:0)+(b.inv>0?7:0)-(a.focus===b?1:0);
   if(value<best){t=b;best=value;}
  }
  if(t!==a.focus)a.aimWait=.3+random()*.38;
  a.focus=t;a.nav=.23+random()*.15;
  if(t)a.way=route(a,t);
  if(random()<.18)a.dodge*=-1;
 }
 let tx=0,ty=0,t=a.focus;
 if(t){
  const dx=t.x-a.x,dy=t.y-a.y,d=max(.001,hypot(dx,dy)),clear=sight(a,t);
  let way=a.way||t,wx=way.x-a.x,wy=way.y-a.y;
  let targetAngle=clear?atan2(dx,dy):atan2(wx,wy);
  a.dir+=clamp(angle(targetAngle-a.dir),-dt*5,dt*5);
  if(clear&&d<14){
   let closing=clamp((d-7)*.33,-.6,.84);
   tx=dx/d*closing+dy/d*a.dodge*.59;ty=dy/d*closing-dx/d*a.dodge*.59;
  }else{let m=max(.16,hypot(wx,wy));tx=wx/m;ty=wy/m;}
  if(clear&&a.cd<=0&&a.aimWait<=0&&abs(angle(a.dir-targetAngle))<.29&&d<22){
   let chance=[.18,.36,.57][level]*clamp(1.27-d*.031,.53,1.12)*(t===me?.76:1);
   const ok=random()<chance;
   emit(a,ok?t:null,t.x+(ok?0:random()*1.9-.95),t.y+(ok?0:random()*1.9-.95),t.z+(ok?1.21:random()*2.3));
  }
 }
 for(let b of roster)if(b!==a&&b.hp){
  let x=a.x-b.x,y=a.y-b.y,r=hypot(x,y);
  if(r<1.25){tx+=x/(r+.001)*(1.25-r)*1.7;ty+=y/(r+.001)*(1.25-r)*1.7;}
 }
 let m=dt*(2.67+level*.24)/max(1,hypot(tx,ty));
 move(a,tx*m,ty*m,dt,false);
}
function tick(dt,aspect){
 if(mode!=='play')return;
 time+=dt;hit=max(0,hit-dt);note=max(0,note-dt);flash=max(0,flash-dt*1.85);shake=max(0,shake-dt);zoom=lerp(zoom,input.zoom&&me.hp?1:0,min(1,dt*14));
 for(let i=fx.length-1;i>=0;i--){fx[i].dur-=dt;if(fx[i].dur<-.16)fx.splice(i,1);}
 for(let a of roster){
  if(!a.hp){if((a.down-=dt)<=0)revive(a,false);continue;}
  a.inv=max(0,a.inv-dt);a.cd-=dt;a.arm=max(0,a.arm-dt*3.3);a.hurt-=dt;
  if(a.hurt<0)a.hp=min(100,a.hp+dt*19);
  if(a===me){
   a.dir+=input.lookX*dt;a.pitch=clamp(a.pitch+input.lookY*dt,-1.12,.95);
   let running=input.run&&!input.zoom&&!input.crouch&&!input.fire;
   a.low=input.crouch;
   let speed=dt*(running?6.4:a.low?1.85:input.zoom?2.45:4.13)/max(1,hypot(input.x,input.y));
   if(input.jump&&a.grounded){a.vz=5.14;a.grounded=false;sound('jump',0);}input.jump=false;
   move(a,(input.x*cos(a.dir)+input.y*sin(a.dir))*speed,(input.y*cos(a.dir)-input.x*sin(a.dir))*speed,dt,running);
   if(a.vent||a.cd<-.12)a.heat=max(0,a.heat-dt*(a.vent?.81:.65));if(a.heat<=0)a.vent=false;
   camera(aspect);
   if(input.fire&&a.cd<=0&&!a.vent)shoot();
  }else bot(a,dt);
  if(score[a.team]>=goal)break;
 }
 if(max(...score)>=goal||time>=limit){mode='end';sound('end',0);}
}
function aim(o,yaw,pitch,aspect,fov){
 let c=cos(yaw),s=sin(yaw),sp=sin(pitch),cp=cos(pitch),f=[s*cp,c*cp,sp],r=[c,-s,0],up=[-s*sp,-c*sp,cp];
 let lens=1/Math.tan(fov*.5);
 U.set([...o,turn,...r,lens/aspect,...up,lens,...f,0]);
 cam={o,f,r,up,aspect,lens};
}
function camera(aspect){
 let a=me,dir=a.dir,p=a.pitch+shake*.079;
 let z=a.z+(a.low?1.13:1.59)+.015*a.walk*sin(a.phase*2),x=a.x,y=a.y,d=0;
 if(!first||!a.hp){
  let behind=a.hp?2.38-zoom*.86:3.9,side=.52-zoom*.16;
  if(!a.hp){dir+=.29*(2.55-a.down);p=-.29;}
  let dx=-sin(dir)*behind*cos(p)+cos(dir)*side,dy=-cos(dir)*behind*cos(p)-sin(dir)*side,dz=.26-sin(p)*behind;
  let t=wall(x,y,z,dx,dy,dz,1,.16);d=behind*t;
  x+=dx*t;y+=dy*t;z+=dz*t;
 }
 aim([x,y,z],dir,p,aspect,(1.11-.34*zoom)*(aspect<1.1?1.18:1));
 cam.distance=d;
}
function actor(a){
 U.set([a.x,a.y,a.z,1,a.dir,a.phase,a.walk,female[a.id],a.arm,a.pitch,a.run,a.inv*.075,...teamRGB[a.team],a.low?1:0],16);
 gpu(a.id,U);
}
function drawScene(aspect){
 U.fill(0,16);U[19]=0;
 if(mode==='menu'){
  aim([.68,-1.64,1.41],-.39,-.196,aspect,1.02);
  U.set([0,0,0,1],48);gpu(13,U);gpu(12,U);
  actor({id:hero,x:0,y:0,z:0,team:0,dir:pi-.24+sin(turn*.48)*.27,phase:0,walk:0,run:0,low:false,inv:0,pitch:0,arm:0});
  return;
 }
 camera(aspect);
 for(let a of roster)U.set([a.x,a.y,a.z,a.hp?1:0],48+4*a.slot);
 gpu(13,U);gpu(12,U);
 for(let a of roster){
  if(!a.hp||a===me&&cam.distance<.81)continue;
  let dx=a.x-cam.o[0],dy=a.y-cam.o[1],f=dx*cam.f[0]+dy*cam.f[1],r=dx*cam.r[0]+dy*cam.r[1];
  if(f< -1.45||abs(r)>max(0,f)*aspect/cam.lens+2.65)continue;
  actor(a);
 }
}
const get=id=>document.getElementById(id);
const screenGL=get('world'),overlay=get('hud'),ctx=overlay.getContext('2d');
const gl=screenGL.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});
const buffers=[],skins=[],tapes=[];
let pass,scene,sky,depthTexture,depthFrame,emptyVAO;
let W=1,H=1,aspect=1,px=1;
function resize(){
 W=innerWidth;H=innerHeight;aspect=W/(mode==="menu"?screenGL.clientHeight:H);px=Math.min(devicePixelRatio||1,1.75,Math.sqrt(2073600/(W*H)));
 screenGL.width=Math.round(W*px);screenGL.height=Math.round(H*px);
 overlay.width=Math.round(W*px);overlay.height=Math.round(H*px);ctx.setTransform(px,0,0,px,0,0);
}
function compileProgram(name){
 const program=gl.createProgram();
 for(const type of ['vert','frag']){
  const shader=gl.createShader(type==='vert'?gl.VERTEX_SHADER:gl.FRAGMENT_SHADER);
  gl.shaderSource(shader,'#version 300 es\n'+shaders[name+'-'+type]);
  gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(name+' '+gl.getShaderInfoLog(shader));
  gl.attachShader(program,shader);
 }
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 ['asphaltMap','stoneMap','wallMap','camoMap','tapeMap','shadowMap'].forEach((name,i)=>{const l=gl.getUniformLocation(program,name);if(l!==null)gl.uniform1i(l,i);});
 return {program,u:gl.getUniformLocation(program,'U[0]')};
}
function bind(unit,texture){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,texture);}
function upload(bin){
 const [n,idx]=new Uint32Array(bin,0,2),vao=gl.createVertexArray();
 if(8+24*n+2*idx!==bin.byteLength)throw Error('Invalid character data');
 gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ARRAY_BUFFER,new Uint8Array(bin,8,24*n),gl.STATIC_DRAW);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(bin,8+24*n,idx),gl.STATIC_DRAW);
 const types=[gl.SHORT,gl.UNSIGNED_BYTE,gl.BYTE,gl.UNSIGNED_BYTE,gl.UNSIGNED_SHORT,gl.UNSIGNED_BYTE];
 [0,6,8,12,16,20].forEach((ofs,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,[3,2,3,4,2,4][i],types[i],i>=2,24,ofs);});
 return {vao,count:idx};
}
async function texture(uri,unit){
 const image=new Image();image.src=uri;await image.decode();const t=gl.createTexture();bind(unit,t);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.generateMipmap(gl.TEXTURE_2D);
 return t;
}
async function prepare(data){
 if(!gl)throw Error('Enable WebGL 2 in your browser or open this file in Chrome.');
 if(!globalThis.DecompressionStream)throw Error('Open this file in a recent version of Chrome or Safari.');
 resize();addEventListener('resize',resize);
 scene=compileProgram('scene');sky=compileProgram('sky');pass=compileProgram('depth');emptyVAO=gl.createVertexArray();
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 depthFrame=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,depthFrame);
 depthTexture=gl.createTexture();bind(5,depthTexture);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,1536,1536,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,depthTexture,0);
 gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('The graphics device did not initialize the depth buffer.');
 let loaded=0;
 const pieces=3+Object.keys(data.camo).length+12+13;
 const progress=()=>{
   const percent=Math.round(++loaded*100/pieces);
   get('progress').style.width=percent+'%';
   get('msg').textContent=percent<100?'Loading Daybreak Yard   '+percent+'%':'Entering Daybreak Yard';
 };
 const loadTexture=async(url,unit)=>{const t=await texture(url,unit);progress();return t;};
 const patterns={};
 const tasks=[...data.env.map((url,i)=>loadTexture(url,i)),
 ...Object.entries(data.camo).map(async ([id,uri])=>{patterns[id]=await loadTexture(uri,3);}),
 ...data.tapes.map(async (url,i)=>{tapes[i]=await loadTexture(url,4);})];
 let cursor=0;
 async function loadMeshes(){
   while(cursor<data.objects.length){
    const i=cursor++;
    const response=await fetch(data.objects[i]);
    if(!response.ok)throw Error('A model failed to load. Please reload the game.');
    const packed=await response.arrayBuffer();
    const magic=new Uint8Array(packed,0,2);
    const bytes=magic[0]===31&&magic[1]===139?await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():packed;
    buffers[i]=upload(bytes);progress();
   }
 }
 await Promise.all([...tasks,loadMeshes(),loadMeshes(),loadMeshes(),loadMeshes()]);
 data.styles.forEach((key,i)=>skins[i]=patterns[key]);
 U[19]=2;gpu(14,U);U[19]=0;drawScene(aspect);
 if(gl.getError()!==gl.NO_ERROR)throw Error('Unable to draw the 3D yard. Try Chrome with hardware acceleration enabled.');
}
function gpu(id,u){
 let p=id===13?sky:id===14?pass:scene;
 if(id===14){
  gl.bindFramebuffer(gl.FRAMEBUFFER,depthFrame);gl.viewport(0,0,1536,1536);gl.clear(gl.DEPTH_BUFFER_BIT);bind(5,null);id=12;
 }else if(id===13){
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,screenGL.width,screenGL.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);bind(5,depthTexture);
 }
 gl.useProgram(p.program);
 if(p.u!==null)gl.uniform4fv(p.u,id===13?u.subarray(0,16):u);
 if(id===13){gl.bindVertexArray(emptyVAO);gl.drawArrays(gl.TRIANGLES,0,3);return;}
 if(id<12){bind(3,skins[id]);bind(4,tapes[id]);}
 const b=buffers[id];gl.bindVertexArray(b.vao);gl.drawElements(gl.TRIANGLES,b.count,gl.UNSIGNED_SHORT,0);
}
const cyan='#65e1ff',orange='#ff8652',white='#f8fbf9',back='#07111ad9';
let board=false,autoPaused=false;
function text2(s,x,y,h=14,c=white,align='left',font='mono'){
 ctx.fillStyle=c;ctx.textAlign=align;ctx.textBaseline='middle';
 ctx.font=(font==='mono'?'bold '+h+'px Menlo,monospace':'900 '+h+'px "Helvetica Neue",Arial,sans-serif');ctx.fillText(s,x,y);
}
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h);}
function line(x,y,x1,y1,w,c){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x1,y1);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke();}
function project(x,y,z){
 const X=x-cam.o[0],Y=y-cam.o[1],Z=z-cam.o[2],f=cam.f,r=cam.r,u=cam.up;
 let d=X*f[0]+Y*f[1]+Z*f[2];
 if(d<.04)return null;
 let k=.5*H*cam.lens/d;return [W/2+(X*r[0]+Y*r[1])*k,H/2-(X*u[0]+Y*u[1]+Z*u[2])*k,d];
}
function tagColor(a){return a.team?orange:cyan;}
function hud(){
 ctx.clearRect(0,0,W,H);
 if(mode==='menu'||!me)return;
 const w=W/2,h=H/2,small=W<760||H<510,edge=small?12:26;
 const pad='ontouchstart' in window&&matchMedia('(pointer:coarse)').matches;
 const vignette=ctx.createRadialGradient(w,h,H*.27,w,h,Math.hypot(w,h)*1.03);
 vignette.addColorStop(0,'#030b1400');vignette.addColorStop(1,flash>0?'rgba(195,47,21,'+flash+')':'#02091162');
 rect(0,0,W,H,vignette);
 for(const p of fx){
  let a=project(p.x,p.y,p.z),b=project(p.tx,p.ty,p.tz);
  if(!b||b[2]<.15)continue;
  if(!p.a&&first)a=[w+H*.19,H*.93,1];
  if(!a)continue;
  let tint=p.team?orange:cyan;
  ctx.globalAlpha=clamp(p.dur/.14,0,1);
  const startX=lerp(b[0],a[0],ctx.globalAlpha),startY=lerp(b[1],a[1],ctx.globalAlpha);
  line(startX,startY,b[0],b[1],7,tint+'6a');line(startX,startY,b[0],b[1],2.6,tint);line(startX,startY,b[0],b[1],1.1,white);
  ctx.globalAlpha=clamp((p.dur+.16)*3.6,0,1);
  for(let j=0;j<8;j++){
   const angle=j*2.4+p.a,rad=(.16-p.dur)*clamp(960/b[2],27,125)*(.5+.14*(j%4));
   line(b[0]+sin(angle)*rad,b[1]+cos(angle)*rad+rad*rad*.014,b[0]+sin(angle)*(rad+4),b[1]+cos(angle)*(rad+4)+rad*rad*.014,2,tint);
  }
  ctx.globalAlpha=1;
 }
 for(let a of roster){
  if(!a.hp||a===me||!me.hp)continue;
  let b=project(a.x,a.y,a.z+2.02-female[a.id]*.115);
  if(!b||b[2]<1.25||b[0]<0||b[0]>W||b[1]<45||b[1]>H)continue;
  if(!sight(me,a))continue;
  const [x,y,d]=b,c=tagColor(a);
  if(a.team){ctx.save();ctx.translate(x,y);ctx.rotate(pi*.25);rect(-4,-4,8,8,'#281b12');rect(-3,-3,6,6,c);ctx.restore();}
  else{line(x-5,y-3,x,y+1,3,c);line(x,y+1,x+5,y-3,3,c);}
  if((!small&&d<10.5)||a.hurt>2){
   let label=names[a.id].toUpperCase();rect(x-31,y-24,62,17,back);text2(label,x,y-15,11,c,'center');
   if(a.hp<100){rect(x-22,y-6,44,2,back);rect(x-22,y-6,.44*a.hp,2,c);}
  }
 }
 if(me.hp){
  if(flash>.05){let phi=dmgbearing-me.dir;ctx.save();ctx.translate(w,h);ctx.rotate(phi);rect(-30,-89,60,4,orange);ctx.restore();}
  const col=hit>.18?orange:white;
  ctx.shadowColor='#151c20';ctx.shadowBlur=3;
  for(let k=0;k<4;k++){
   let a=k*pi*.5;let r=5+shake*51;
   line(w+cos(a)*r,h+sin(a)*r,w+cos(a)*(r+6),h+sin(a)*(r+6),1.9,col);
   if(hit>0){a+=pi*.25;line(w+cos(a)*9,h+sin(a)*9,w+cos(a)*17,h+sin(a)*17,2.4,col);}
  }
  rect(w-1,h-1,2,2,col);
  if(note>0)text2(notify,w,h+48,13,white,'center');
  ctx.shadowBlur=0;
  if(me.vent)text2('COOLING',w,h+72,13,orange,'center');
 }
 const clock=Math.ceil(max(0,limit-time));
 const y0=small?8:20,sw=small?44:66;
 rect(w-36-sw,y0,72+sw*2,39,back);
 rect(w-36-sw,y0,sw,3,cyan);rect(w+36,y0,sw,3,orange);
 text2(score[0],w-36-sw/2,y0+22,23,cyan,'center','sans');
 text2(score[1],w+36+sw/2,y0+22,23,orange,'center','sans');
 text2(floor(clock/60)+':'+String(clock%60).padStart(2,'0'),w,y0+21,15,white,'center');
 rect(w-45,y0+39,90,20,'#101820c4');text2('FIRST TO '+goal,w,y0+49,10,white,'center');
 if(!small){
  const sz=clamp(W*.123,122,175),s=sz/30;
  ctx.save();ctx.translate(edge+sz/2,edge+sz/2);
  rect(-sz/2,-sz/2,sz,sz,'#05131ecf');ctx.strokeStyle='#c6dde565';ctx.strokeRect(-sz/2,-sz/2,sz,sz);
  for(let [x,y,rx,ry,height] of boxes)rect((x-rx)*s,(-y-ry)*s,rx*2*s,ry*2*s,height>1.7?'#a3bfc984':'#879fa74a');
  for(let a of roster)if(a.hp&&a!==me&&(!a.team||a.cd>.08||a.hurt>2.35))rect(a.x*s-2.5,-a.y*s-2.5,5,5,tagColor(a));
  ctx.translate(me.x*s,-me.y*s);ctx.rotate(me.dir);ctx.fillStyle=white;ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(5,5);ctx.lineTo(0,3);ctx.lineTo(-5,5);ctx.fill();ctx.restore();
  text2('DAYBREAK YARD',edge,edge+sz+14,11,white);
  for(let j=0;j<log.length;j++){
   let a=log[j];if(time-a.t>4.2)continue;
   let top=edge+j*24;rect(W-edge-158,top,158,21,'#09131caa');
   text2(names[a.killer].toUpperCase(),W-edge-147,top+11,12,a.team?orange:cyan);
   text2('›',W-edge-78,top+10,15,white,'center');
   text2(names[a.victim].toUpperCase(),W-edge-10,top+11,12,a.team?cyan:orange,'right');
  }
 }
 let base=H-edge;
 if(pad){base=H-11;}
 const sx=pad?w-90:edge,span=small?138:211;
 if(!pad){
  rect(sx,base-58,span,58,back);
  text2(names[hero].toUpperCase(),sx+13,base-36,small?14:18,white,'left','sans');
  text2(Math.ceil(me.hp),sx+span-11,base-36,19,cyan,'right','sans');
  rect(sx+12,base-18,span-24,6,'#3c5361');rect(sx+12,base-18,(span-24)*me.hp/100,6,cyan);
  const x=W-edge-span;
  rect(x,base-58,span,58,back);text2('PULSE',x+12,base-36,15,white,'left','sans');
  text2(me.vent?'VENT':Math.ceil((1-me.heat)*100)+'%',x+span-12,base-36,14,white,'right');
  for(let i=0;i<8;i++)rect(x+12+(span-23)/8*i,base-18,(span-23)/8-3,6,i<8*(1-me.heat)?(me.vent?orange:cyan):'#3c5361');
  if(!small&&time<12){rect(w-174,base-31,348,31,back);text2('SHIFT  Sprint    V  Camera    ESC  Pause',w,base-15,12,white,'center');}
 }else{rect(sx,base-14,180,12,back);rect(sx,base-14,1.8*me.hp,5,cyan);rect(sx,base-7,180*(1-me.heat),4,orange);}
 if(!me.hp&&mode==='play'){
  rect(w-134,h-40,268,80,back);text2('TAGGED BY '+names[me.by].toUpperCase(),w,h-13,13,orange,'center');
  text2('RETURN IN '+Math.ceil(me.down),w,h+15,23,white,'center','sans');
 }
 if(board||mode==='end')scores();
}
function scores(){
 const end=mode==='end',width=min(780,W-28),height=min(H*.92,424),x=W/2-width/2,y=H/2-height/2;
 rect(0,0,W,H,'#02070ba1');rect(x,y,width,height,'#08131af7');
 const row=height/11;
 text2(end?(score[0]===score[1]?'DRAW':score[0]>score[1]?'VICTORY':'DEFEAT'):'DAYBREAK YARD',W/2,y+row,row*.73,white,'center','sans');
 for(let k=0;k<2;k++){
  const players=roster.filter(a=>a.team===k).sort((a,b)=>b.k-a.k||a.d-b.d);
  let start=x+width*(k*.5+.03),w=width*.44,c=k?orange:cyan;
  text2((k?'ORANGE   ':'BLUE   ')+score[k],start,y+row*2.3,min(18,w*.083),c,'left','sans');
  text2('K    D',start+w,y+row*2.3,min(14,w*.066),c,'right');
  players.forEach((a,i)=>{
   let yy=y+row*(3.35+i);
   if(a===me)rect(start-5,yy-row*.44,w+10,row*.89,'#36627288');
   text2(names[a.id].toUpperCase(),start,yy,min(w*.083,15),white);
   text2(String(a.k).padStart(2)+'   '+String(a.d).padStart(2),start+w,yy,min(14,w*.066),white,'right');
  });
 }
 if(end)text2('CLICK OR PRESS ENTER FOR ROSTER',W/2,y+height-row*.92,min(width*.029,14),'#ffb565','center');
}
const pressed=new Set(),buttons=[],touch={x:0,y:0,pulse:false,zoom:false};
let ac=null,bus=null,last=0,locked=false,dragging=false,mouseX=0,mouseY=0,left=false,right=false,stickId=-1,swipeId=-1,oldPad=[],endedAt=0,frameTime=0,ready=false;
function initSound(){
 if(!window.AudioContext)return;
 if(!ac){ac=new AudioContext();bus=ac.createGain();bus.gain.value=get('audio').checked?.34:0;bus.connect(ac.destination);}
 if(ac.state==='suspended')ac.resume().catch(()=>{});
}
sound=(name,dist,pan=0)=>{
 if(!ac||!get('audio').checked||dist>19)return;
 const o=ac.createOscillator(),vol=ac.createGain(),t=ac.currentTime;
 const [a,b,d,k,type]=({pulse:[540,65,.14,.24,'triangle'],tag:[690,1420,.24,.18,'sine'],hurt:[142,50,.22,.22,'sawtooth'],hit:[980,720,.075,.26,'sine'],vent:[440,130,.5,.14,'triangle'],jump:[146,220,.16,.12,'triangle'],end:[315,660,.78,.27,'triangle'],ready:[320,780,.3,.16,'sine']})[name];
 o.type=type;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);vol.gain.setValueAtTime(k/(1+dist*.52),t);vol.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(vol);if(ac.createStereoPanner){const spatial=ac.createStereoPanner();spatial.pan.value=clamp(pan,-1,1);vol.connect(spatial);spatial.connect(bus);}else vol.connect(bus);
 o.start(t);o.stop(t+d+.01);
};
function choose(i){
 hero=(i+12)%12;
 get('operator').textContent=names[hero];get('role').textContent=roles[hero];
 buttons.forEach((b,j)=>{b.classList.toggle('active',hero===j);b.setAttribute('aria-pressed',String(j===hero));});
}
function resetKeys(){
 pressed.clear();left=right=board=dragging=input.fire=input.jump=touch.pulse=touch.zoom=false;touch.x=touch.y=0;stickId=swipeId=-1;get('stick').style.transform='';
}
function cursorGrab(){
 if(matchMedia('(pointer:coarse)').matches||!screenGL.requestPointerLock)return;
 try{const request=screenGL.requestPointerLock();if(request?.catch)request.catch(()=>{});}catch(e){}
}
function unlock(){if(document.pointerLockElement)document.exitPointerLock();}
function pause(){
 if(mode!=='play')return;
 mode='pause';resetKeys();unlock();get('pause').hidden=false;get('mobile').hidden=true;get('pov').checked=first;
}
function enter(){
 try{initSound();}catch(e){ac=null;}resetKeys();last=performance.now();get('pause').hidden=true;
 if(mode==='menu'){document.body.classList.remove('menu');resize();start(hero,+get('level').value);get('menu').hidden=true;sound('ready',0);}
 else if(mode==='pause')mode='play';
 get('mobile').hidden=false;screenGL.focus();cursorGrab();
}
function leave(){
 mode='menu';resetKeys();unlock();get('pause').hidden=get('mobile').hidden=true;get('menu').hidden=false;
 document.body.classList.add('menu');resize();choose(hero);
}
function flip(){first=!first;get('pov').checked=first;}
function look(x,y){
 if(mode!=='play'||!me?.hp)return;
 let k=.000205*Number(get('sense').value)*(1-.5*zoom);
 me.dir+=x*k;me.pitch=clamp(me.pitch-y*k,-1.12,.95);
}
function mainControls(){
 get('deploy').onclick=enter;get('leave').onclick=leave;get('continue').onclick=enter;
 get('instructions').onclick=()=>get('controls').showModal();get('close').onclick=()=>get('controls').close();
 get('pov').onchange=()=>first=get('pov').checked;
 get('audio').onchange=()=>{if(bus)bus.gain.value=get('audio').checked?.34:0;};
 get('view').onclick=flip;get('stop').onclick=pause;
 for(let id of ['tap','hop','aim']){
  const b=get(id);b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);if(id==='tap')touch.pulse=true;if(id==='hop')input.jump=true;if(id==='aim')touch.zoom=true;};
  b.onlostpointercapture=b.onpointercancel=b.onpointerup=()=>{if(id==='tap')touch.pulse=false;if(id==='aim')touch.zoom=false;};
 }
 document.addEventListener('pointerlockchange',()=>{
  const prev=locked;locked=document.pointerLockElement===screenGL;
  if(prev&&!locked&&mode==='play')pause();
 });
 screenGL.oncontextmenu=e=>e.preventDefault();
 screenGL.onpointerdown=e=>{
  if(mode==='end'){if(performance.now()>endedAt+550)leave();return;}
  if(mode!=='play')return;
  if(e.pointerType==='touch'){
   screenGL.setPointerCapture(e.pointerId);
   if(e.clientX<W*.42&&stickId===-1){stickId=e.pointerId;stick(e);}else if(swipeId===-1){swipeId=e.pointerId;mouseX=e.clientX;mouseY=e.clientY;}return;
  }
  if(!locked){dragging=true;cursorGrab();}
  if(e.button===0)left=true;if(e.button===2)right=true;
 };
 function stick(e){
  const r=get('zone').getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2,v=max(40,hypot(x,y));
  touch.x=x/v;touch.y=-y/v;get('stick').style.transform='translate('+touch.x*38+'px,'+(-touch.y*38)+'px)';
 }
 addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'){
   if(e.pointerId===swipeId){look((e.clientX-mouseX)*2.16,(e.clientY-mouseY)*2.16);mouseX=e.clientX;mouseY=e.clientY;}
   if(e.pointerId===stickId)stick(e);
  }
 });
 document.addEventListener('mousemove',e=>{if(locked||dragging)look(e.movementX||0,e.movementY||0);});
 function release(e){
  if(e.pointerType==='touch'){
   if(e.pointerId===swipeId)swipeId=-1;
   if(e.pointerId===stickId){stickId=-1;touch.x=touch.y=0;get('stick').style.transform='';}
  }else{if(e.button===0)left=false;if(e.button===2)right=false;dragging=false;}
 }
 addEventListener('pointerup',release);addEventListener('pointercancel',release);
 // Some engines only emit mouse button events while the cursor is captured.
 document.addEventListener('mousedown',e=>{if(locked&&mode==='play'){if(!e.button)left=true;if(e.button===2)right=true;}});
 document.addEventListener('mouseup',e=>{if(!e.button)left=false;if(e.button===2)right=false;});
 addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||get('controls').open)return;
  const c=e.code;
  if(mode==='menu'&&e.target.tagName!=='SELECT'){
   if(['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(c)){e.preventDefault();choose(hero+({ArrowRight:1,ArrowLeft:-1,ArrowUp:-4,ArrowDown:4})[c]);}
   if(c==='Enter'&&!e.repeat&&e.target.tagName!=='BUTTON'){e.preventDefault();enter();}return;
  }
  if(mode==='end'&&c==='Enter'&&!e.repeat){leave();return;}
  if(mode==='pause'){if((c==='KeyP'||c==='Escape')&&!e.repeat)enter();return;}
  if(mode!=='play')return;
  e.preventDefault();pressed.add(c);
  if(e.repeat)return;
  if(c==='KeyP'||c==='Escape')pause();
  if(c==='KeyV')flip();
  if(c==='Space')input.jump=true;
 });
 addEventListener('keyup',e=>pressed.delete(e.code));
 addEventListener('blur',()=>{resetKeys();pause();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
}
function controls(){
 let pad=null;
 try{if(navigator.getGamepads)pad=Array.from(navigator.getGamepads()).find(Boolean);}catch(e){}
 const b=i=>!!pad?.buttons?.[i]?.pressed,edge=i=>b(i)&&!oldPad[i],axis=i=>{let v=pad?.axes?.[i]||0;return abs(v)<.16?0:Math.sign(v)*(abs(v)-.16)/.84;};
 if(pad){
  if(mode==='menu'){
   if(edge(14)||edge(15)||edge(12)||edge(13))choose(hero+(edge(15)?1:edge(14)?-1:edge(12)?-4:4));
   if(edge(0))enter();
  }else if(mode==='pause'){if(edge(9)||edge(0))enter();else if(edge(1))leave();}
  else if(mode==='end'){if(edge(0))leave();}
  else{if(edge(9))pause();if(edge(0))input.jump=true;if(edge(3))flip();}
  oldPad=pad.buttons.map(v=>v.pressed);
 }else oldPad=[];
 const v=k=>pressed.has(k)?1:0;
 input.x=v('KeyD')-v('KeyA')+axis(0)+touch.x;
 input.y=v('KeyW')-v('KeyS')-axis(1)+touch.y;
 input.run=!!(v('ShiftLeft')||v('ShiftRight')||b(10)||touch.y>.91);
 input.crouch=!!(v('KeyC')||b(1));
 input.fire=left||!!v('KeyF')||b(7)||touch.pulse;
 input.zoom=right||!!v('KeyQ')||b(6)||touch.zoom;
 const rot=2.36*(1-zoom*.52);
 input.lookX=rot*(axis(2)+v('ArrowRight')-v('ArrowLeft'));input.lookY=rot*.75*(-axis(3)+v('ArrowUp')-v('ArrowDown'));
 board=!!v('Tab')||b(8);
}
function frame(now){
 let dt=clamp((now-last)/1000,0,.075);last=now;controls();
 if(mode==='play'||mode==='menu')turn+=dt;
 if(mode==='play'){
  while(dt>.000001&&mode==='play'){let step=min(1/60,dt);tick(step,aspect);dt-=step;}
  if(mode==='end'){endedAt=now;get('mobile').hidden=true;resetKeys();unlock();}
 }
 if(mode!=='pause'){drawScene(aspect);hud();}
 requestAnimationFrame(frame);
}
async function boot(){
 const data=manifest;
 data.pics.forEach((pic,i)=>{
  const btn=document.createElement('button');btn.className='card';
  const img=document.createElement('img');img.src=pic;img.alt='';img.draggable=false;
  const name=document.createElement('span');name.textContent=names[i];btn.append(img,name);btn.onclick=()=>{choose(i);btn.blur();};
  get('cards').append(btn);buttons.push(btn);
 });
 await prepare(data);choose(0);mainControls();ready=true;
 get('load').hidden=true;get('menu').hidden=false;
 last=performance.now();requestAnimationFrame(frame);
}
boot().catch(e=>{get('load').hidden=false;get('msg').textContent=e.message;get('retry').hidden=false;get('retry').onclick=()=>location.reload();get('msg').style.maxWidth='80vw';console.error(e);});
