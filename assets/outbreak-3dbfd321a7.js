'use strict';
const manifest={"styles": ["pine", "ash", "coyote", "night", "slate", "olive", "arid", "pine", "ash", "arid", "olive", "slate"], "pics": ["assets/pics0-205d38d3d5.jpg", "assets/pics1-33a557865a.jpg", "assets/pics2-c4d9777f00.jpg", "assets/pics3-801f5f5f00.jpg", "assets/pics4-dc2bed909f.jpg", "assets/pics5-583c295ba2.jpg", "assets/pics6-f14131a64c.jpg", "assets/pics7-a01c74e061.jpg", "assets/pics8-3c000b7c82.jpg", "assets/pics9-7e4d5672e5.jpg", "assets/pics10-8c085caaea.jpg", "assets/pics11-9c27f12e67.jpg"], "env": ["assets/env0-c1bedae92a.jpg", "assets/env1-e19de3e4d6.jpg", "assets/env2-9b2c5af3fe.jpg"], "tapes": ["assets/tapes0-ca5f523d00.png", "assets/tapes1-9167b40777.png", "assets/tapes2-22ba3c646d.png", "assets/tapes3-0679c2197b.png", "assets/tapes4-d2c12bb713.png", "assets/tapes5-486230fdd7.png", "assets/tapes6-1596c24e69.png", "assets/tapes7-79bd97ef89.png", "assets/tapes8-1ff99cde65.png", "assets/tapes9-bddbb86564.png", "assets/tapes10-2ae8fa9da2.png", "assets/tapes11-0171c0c3be.png"], "camo": {"arid": "assets/arid-b0c127c1dd.png", "ash": "assets/ash-8a071d6774.png", "coyote": "assets/coyote-ed8cc7ed33.png", "night": "assets/night-21e16f41de.png", "olive": "assets/olive-471aef4446.png", "pine": "assets/pine-7fca9cfbc4.png", "slate": "assets/slate-30ebdb7a21.png"}, "objects": ["assets/operator-0-0cfd815692.bin", "assets/operator-1-4db69eeda7.bin", "assets/operator-2-9e963d3509.bin", "assets/operator-3-ea531ef727.bin", "assets/operator-4-1068aac39b.bin", "assets/operator-5-bc94a739e6.bin", "assets/operator-6-ebe6261106.bin", "assets/operator-7-38bd831ef6.bin", "assets/operator-8-ebf522b3c7.bin", "assets/operator-9-f3d02eb232.bin", "assets/operator-10-9850ba8231.bin", "assets/operator-11-fd63f9016e.bin", "assets/yard-4b9e3f5790.bin"]};
const shaders={"depth-vert": "precision highp float;\nprecision highp int;\nlayout(location=0) in vec3 a;\nlayout(location=1) in vec2 info;\nlayout(location=2) in vec3 norm;\nlayout(location=3) in vec4 color;\nlayout(location=4) in vec2 uv;\nlayout(location=5) in vec4 skin;\nuniform vec4 U[69];\nout vec3 vP,vN,vLocal,vAlbedo;\nout vec2 vUV;\nflat out int mat;\nout float ao;\nconst vec3 sun=vec3(.589,-.618,.521);\nvec3 solar(vec3 p){\n vec3 x=normalize(vec3(-sun.y,sun.x,0.));\n return vec3(dot(p,x)/23.,dot(p,cross(sun,x))/23.,-dot(p,sun)/60.);\n}\nmat2 rr(float t){return mat2(cos(t),sin(t),-sin(t),cos(t));}\nvoid main(){\n int kind=int(U[4].w);\n bool human=kind==1||kind==3;\n mat=int(info.x+.5);vAlbedo=color.rgb;ao=info.y/255.;vUV=uv;\n vec3 p=a/(human?10000.:256.),n=norm;\n vLocal=p;\n if(human){\n  // Each rigid segment receives one affine transform. Blend only at\n  // the joints of continuous cloth. Skin indices are packed as bytes.\n  int leftRow=24+3*int(skin.x*255.+.5);\n  int rightRow=24+3*int(skin.y*255.+.5);\n  vec4 rx=U[leftRow],ry=U[leftRow+1],rz=U[leftRow+2];\n  if(skin.z>0.){\n   rx=mix(rx,U[rightRow],skin.z);\n   ry=mix(ry,U[rightRow+1],skin.z);\n   rz=mix(rz,U[rightRow+2],skin.z);\n  }\n  vec4 orig=vec4(p,1.);\n  p=vec3(dot(rx,orig),dot(ry,orig),dot(rz,orig));\n  n=vec3(dot(rx.xyz,n),dot(ry.xyz,n),dot(rz.xyz,n));\n  mat2 facing=rr(-U[5].x);\n  p.x+=U[11].z;p.z+=U[10].z;\n  p.xy=facing*p.xy;n.xy=facing*n.xy;\n  p+=U[4].xyz;\n }\n vP=p;vN=n;\n if(kind>=2){gl_Position=vec4(solar(p),1.);return;}\n vec3 d=p-U[0].xyz;\n float z=dot(d,U[3].xyz);\n gl_Position=vec4(dot(d,U[1].xyz)*U[1].w,dot(d,U[2].xyz)*U[2].w,z*1.00084-.084,z);\n}\n", "depth-frag": "precision highp float;\nout vec4 outColor;\nvoid main(){outColor=vec4(1.);}\n", "scene-vert": "precision highp float;\nprecision highp int;\nlayout(location=0) in vec3 a;\nlayout(location=1) in vec2 info;\nlayout(location=2) in vec3 norm;\nlayout(location=3) in vec4 color;\nlayout(location=4) in vec2 uv;\nlayout(location=5) in vec4 skin;\nuniform vec4 U[69];\nout vec3 vP,vN,vLocal,vAlbedo;\nout vec2 vUV;\nflat out int mat;\nout float ao;\nconst vec3 sun=vec3(.589,-.618,.521);\nvec3 solar(vec3 p){\n vec3 x=normalize(vec3(-sun.y,sun.x,0.));\n return vec3(dot(p,x)/23.,dot(p,cross(sun,x))/23.,-dot(p,sun)/60.);\n}\nmat2 rr(float t){return mat2(cos(t),sin(t),-sin(t),cos(t));}\nvoid main(){\n int kind=int(U[4].w);\n bool human=kind==1||kind==3;\n mat=int(info.x+.5);vAlbedo=color.rgb;ao=info.y/255.;vUV=uv;\n vec3 p=a/(human?10000.:256.),n=norm;\n vLocal=p;\n if(human){\n  // Each rigid segment receives one affine transform. Blend only at\n  // the joints of continuous cloth. Skin indices are packed as bytes.\n  int leftRow=24+3*int(skin.x*255.+.5);\n  int rightRow=24+3*int(skin.y*255.+.5);\n  vec4 rx=U[leftRow],ry=U[leftRow+1],rz=U[leftRow+2];\n  if(skin.z>0.){\n   rx=mix(rx,U[rightRow],skin.z);\n   ry=mix(ry,U[rightRow+1],skin.z);\n   rz=mix(rz,U[rightRow+2],skin.z);\n  }\n  vec4 orig=vec4(p,1.);\n  p=vec3(dot(rx,orig),dot(ry,orig),dot(rz,orig));\n  n=vec3(dot(rx.xyz,n),dot(ry.xyz,n),dot(rz.xyz,n));\n  mat2 facing=rr(-U[5].x);\n  p.x+=U[11].z;p.z+=U[10].z;\n  p.xy=facing*p.xy;n.xy=facing*n.xy;\n  p+=U[4].xyz;\n }\n vP=p;vN=n;\n if(kind>=2){gl_Position=vec4(solar(p),1.);return;}\n vec3 d=p-U[0].xyz;\n float z=dot(d,U[3].xyz);\n gl_Position=vec4(dot(d,U[1].xyz)*U[1].w,dot(d,U[2].xyz)*U[2].w,z*1.00084-.084,z);\n}\n", "scene-frag": "precision highp float;\nprecision highp int;\nuniform vec4 U[69];\nuniform sampler2D asphaltMap,stoneMap,wallMap,camoMap,tapeMap,shadowMap,surfaceMap,mirrorMap;\nin vec3 vP,vN,vLocal,vAlbedo;\nin vec2 vUV;\nflat in int mat;\nin float ao;\nout vec4 outColor;\nconst vec3 sun=vec3(.589,-.618,.521);\nfloat sat(float f){return clamp(f,0.,1.);}\nvec3 solar(vec3 p){\n vec3 x=normalize(vec3(-sun.y,sun.x,0.));\n return vec3(dot(p,x)/23.,dot(p,cross(sun,x))/23.,-dot(p,sun)/60.);\n}\nfloat visible(vec3 n){\n vec3 l=solar(vP+n*.018)*.5+.5;\n if(l.x<0.||l.y<0.||l.x>=1.||l.y>=1.)return 1.;\n float z=l.z-.00041;\n float value=0.;\n for(int i=-1;i<=1;++i)for(int j=-1;j<=1;++j)value+=step(z,texture(shadowMap,l.xy+vec2(i,j)/1536.).r);\n return value/9.;\n}\n// Height gradient in screen-space converted to a tangent-space perturbation.\nvec3 bump(vec3 n,float height){\n vec3 dp1=dFdx(vP),dp2=dFdy(vP);\n vec3 r1=cross(dp2,n),r2=cross(n,dp1);\n float det=dot(dp1,r1);\n return normalize(n-sign(det)*(dFdx(height)*r1+dFdy(height)*r2)/max(abs(det),.000001));\n}\nfloat hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}\nvoid main(){\n if(U[4].w==2.){outColor=vec4(1.);return;}\n vec3 n=normalize(vN+vec3(.00002)),v=normalize(U[0].xyz-vP);\n bool dynamicModel=U[4].w==1.;\n vec3 base=vAlbedo;\n vec3 p=vLocal;\n float weather=0.,water=0.,wet=0.,spec=.086,gloss=37.;\n bool mirror=U[3].w>.5;\n vec3 geom=n;\n float dist=length(U[0].xyz-vP);\n bool road=!dynamicModel&&p.z<.012&&n.z>.9&&p.z>-.004;\n if(mirror&&p.z<.016&&!dynamicModel)discard;\n if(mirror){\n    float shade=.36+.62*max(0.,dot(n,sun));\n    vec3 t=dynamicModel?vec3(.18,.205,.202):base;\n    if(mat==31)t=vec3(.54,.51,.48);\n    if(mat==37)t=vec3(1.65,1.4,1.);\n    if(mat==38)t=vec3(.51,.59,.67);\n    outColor=vec4(mix(t*sqrt(shade),vec3(.73,.816,.87),1.-exp(-.018*dist)),1.);return;\n }\n vec3 glow=vec3(0.);\n float occ=ao;\n if(dynamicModel){\n  if(mat==4||mat==6||mat==23){\n   vec2 fabric=vec2(p.x+.58*p.y,p.z+.285*p.y);\n   base*=texture(camoMap,fabric).rgb;\n   float grain=texture(surfaceMap,fabric*.65).a;\n   base*=.865+.22*grain;\n   n=bump(n,.0007*grain);\n   if(abs(p.x)>.182&&abs(p.y-.025)<.052&&abs(p.z-1.39+.108*U[5].w)<.056){\n    base=vec3(.13,.149,.14);\n    float u=p.z-1.39+.108*U[5].w+.45*abs(p.y-.025);\n    if(abs(p.y-.025)<.035&&((u>.015&&u<.031)||(u>-.006&&u<.008)))base=U[7].rgb;\n   }\n  }\n  if(mat==15)base=texture(tapeMap,vec2(vUV.x,1.-vUV.y)).rgb;\n  if(mat==0||mat==1||mat==2){spec=.057;gloss=28.;occ=mix(.48,1.,ao);base*=vec3(1.03,.966,.934);}\n  else spec=mat==13?.155:mat==25?.006:.048;\n  if(mat==12&&p.y<-.115&&p.z>1.10&&p.z<1.36)base=mix(base,U[7].rgb,.29);\n  if(mat==3&&p.x>.11&&p.z<1.06&&U[6].x>.2)glow=U[7].rgb*U[6].x*2.;\n  glow+=U[7].rgb*U[6].w*.58;\n }else{\n  vec3 b=abs(n);vec2 uv=b.z>.63?p.xy:b.x>b.y?p.yz:p.xz;\n  vec3 stone=texture(stoneMap,uv*.42).rgb;\n  vec4 surface=texture(surfaceMap,p.xy/32.+.5);\n  float wash=texture(surfaceMap,uv*.061).g;\n  weather=texture(surfaceMap,uv*.28).g;\n  float streak=texture(surfaceMap,uv*vec2(.326,.024)).g;\n  float rough=stone.r;\n  if(road){\n   vec3 asphalt=texture(asphaltMap,uv*.29).rgb;\n   vec3 detail=texture(asphaltMap,uv*1.6+.38).rgb;\n   float grain=detail.r-.34;\n   float ruts=abs(abs(mod(p.x+.035*p.y+3.75,7.5)-3.75)-.85);\n   float tire=(1.-smoothstep(.055,.165,ruts))*(.35+weather);\n   float depression=(surface.g-.5)*1.41+(weather-.5)*.34+(asphalt.r-.31)*.22+grain*.073-.066*tire;\n   wet=smoothstep(-.21,.102,depression);\n   water=smoothstep(.085,.124,depression);\n   base=asphalt*vec3(.99,1.016,1.065)+.026;\n   base*=.724+.52*surface.b+.48*grain-.18*tire;\n   base=mix(base,base*vec3(.51,.555,.59),wet);\n   if(mat==35)base=mix(base,vAlbedo*(.65+.43*rough),smoothstep(.14,.4,asphalt.r+weather*.39)*.92);\n   n=bump(n,mix(.017*asphalt.r+.013*detail.r+.006*rough,.00032*weather,water));\n   occ*=surface.r;\n   spec=mix(.052,.38,wet);gloss=mix(14.,125.,wet);\n  }else if(mat==31){\n   float edge=smoothstep(.03,.7,p.z+.45*(weather-.68));\n   base=stone*vec3(1.07,1.051,1.02)*(.63+.64*wash)*(.71+.56*streak);\n   base=mix(base*vec3(.56,.5,.455),base,edge);\n   n=bump(n,.012*rough);\n  }else if(mat==32){\n   float peel=texture(wallMap,uv*.47).r;\n   base*=.20+peel*1.13;\n   n=bump(n,.006*peel);\n  }else if(mat==33){\n   vec3 dir=reflect(-v,n);\n   base=mix(vec3(.08,.14,.19),vec3(.64,.78,.86),smoothstep(-.18,.47,dir.z))*(.78+.4*streak);\n   spec=.61;gloss=148.;\n  }else if(mat==37){glow=base*1.45;}\n  else if(mat==35){base*=.38+1.08*rough;}\n  else if(mat==38){\n   vec2 tile=vec2((p.x+p.y)*.51,p.z*.302);\n   vec2 w=fract(tile);\n   float windows=step(.105,w.x)*step(.284,w.y)*step(w.y,.905);\n   float hue=hash(floor(tile));\n   float row=hash(vec2(floor(tile.y),floor(p.x*.08)));\n   vec3 glass=mix(vec3(.09,.136,.17),vec3(.29,.414,.49),hue*.73+row*.27);\n   glass*=.63+.37*smoothstep(.83,.9,1.-abs(w.x-.56));\n   base=mix(vec3(.463,.465,.459)*(.57+rough*.52+streak*.29),glass,windows);\n   base*=.57+.43*smoothstep(.03,.23,w.y);\n   glow+=vec3(.78,.485,.193)*step(.967,hue)*windows*.32;\n  }else{\n   float wear=smoothstep(.62,.79,.64*weather+.36*streak+.11*(rough-.41));\n   base*=.49+1.08*rough;\n   if(mat==36||mat==30){\n    float grime=smoothstep(.02,.96,p.z+.6*(weather-.52));\n    base*=.97*(.66+.66*streak)*(.62+.38*grime);\n    base=mix(base,vec3(.227,.127,.067)*(.6+weather),wear*.87);\n    n=bump(n,.005*rough+.002*weather);spec=.213;gloss=61.;\n   }\n  }\n  if(b.z<.9)base*=.64+.36*smoothstep(.015,.77,p.z);\n  if(p.z<.22){\n   for(int i=0;i<12;i++){\n    vec3 d=vP-U[12+i].xyz;\n    occ*=1.-.69*(1.-smoothstep(.003,.31,dot(d,d)))*U[12+i].w;\n   }\n  }\n }\n occ=clamp(occ,.1,1.);\n float key=sat(dot(n,sun)),shadow=visible(geom);\n float ndv=sat(dot(v,n));\n float bounce=.48+.52*n.z;\n vec3 hemi=vec3(.192,.302,.443)*(.5+.55*bounce)+vec3(.183,.127,.08)*max(0.,-n.z);\n vec3 sunlight=vec3(1.88,1.443,.925);\n vec3 illumination=hemi+sunlight*key*shadow;\n illumination+=vec3(.083,.117,.149)*sat(-n.x*.77+n.y*.54+n.z*.60);\n float specular=pow(sat(dot(normalize(v+sun),n)),gloss)*shadow*spec;\n if(dynamicModel)illumination+=vec3(.095,.095,.104)*(.6+.69*ndv);\n vec3 c=base*base*illumination*occ*occ+specular*sunlight+glow;\n if(dynamicModel)c+=pow(1.-ndv,3.)*vec3(.089,.135,.207)*occ*(.35+sat(n.z)*1.37);\n c+=vec3(.028,.047,.078)*pow(1.-ndv,4.)*occ*(dynamicModel?.075:.4);\n if(road){\n  vec3 delta=vP-U[0].xyz;\n  vec2 screen=vec2(dot(delta,U[1].xyz)*U[1].w,dot(delta,U[2].xyz)*U[2].w)/max(.015,dot(delta,U[3].xyz))*.5+.5;\n  vec2 distort=vec2(dot(n.xy,U[1].xy),dot(n.xy,U[3].xy));\n  vec3 refl=texture(mirrorMap,screen+distort*.116+vec2(.0025,-.005)*(weather-.5)).rgb;\n  float fresnel=.064+.91*pow(1.-ndv,3.38);\n  float weight=(.074+.32*wet+.64*water)*fresnel;\n  c=mix(c,refl*refl,weight*occ);\n }\n // Warm key light, cool sky fill and a soft shoulder on sunlit highlights.\n float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,.928);\n c=sqrt(max(vec3(0.),c*1.125/(1.+.45*c)));\n c=c*1.067-.024;\n float sunward=pow(max(0.,dot(-v,sun)),5.);\n vec3 mistColor=mix(vec3(.733,.806,.857),vec3(.994,.836,.664),sunward);\n float mist=1.-exp(-max(0.,dist-1.7)*(.0057+.013*smoothstep(15.,45.,dist)));\n c=mix(c,mistColor,mist);\n c+=vec3(.133,.081,.039)*sunward*min(1.,dist*.093);\n outColor=vec4(c,1.);\n}\n", "sky-vert": "precision highp float;\nout vec2 xy;\nvoid main(){xy=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(xy,1.,1.);}\n", "sky-frag": "precision highp float;\nuniform vec4 U[24];in vec2 xy;out vec4 outColor;\nuniform sampler2D surfaceMap;\nconst vec3 sun=vec3(.589,-.618,.521);\nvoid main(){\n vec3 d=normalize(U[3].xyz+xy.x*U[1].xyz/U[1].w+xy.y*U[2].xyz/U[2].w);\n float mu=max(0.,dot(sun,d));\n float h=max(0.,d.z);\n vec3 haze=mix(vec3(.875,.868,.814),vec3(1.,.828,.638),mu*mu);\n vec3 col=mix(haze,vec3(.158,.339,.52),1.-exp(-3.6*h));\n vec2 p=d.xy/(h+.105)*vec2(.113,.185)+vec2(.54+U[0].w*.00035,.039);\n vec2 field=texture(surfaceMap,p).bg;\n float clouds=field.x*.78+.16*field.y+.06*texture(surfaceMap,p*5.1).g;\n float density=smoothstep(.452,.625,clouds)*smoothstep(0.,.116,h);\n vec3 cloud=mix(vec3(.97,.957,.9),vec3(.398,.475,.56),smoothstep(.496,.714,clouds));\n cloud+=vec3(.25,.15,.047)*pow(mu,6.);\n col=mix(col,cloud,density*.88);\n col+=vec3(1.,.783,.505)*(.39*pow(mu,9.)+.68*pow(mu,112.)+.8*smoothstep(.99968,1.,mu))*(1.-density*.73);\n outColor=vec4(col,1.);\n}\n"};
const boxes=[[-6.0, 4.5, 1.8, 0.6, 1.05], [5.0, 7.0, 2.2, 0.6, 1.05], [-3.5, -8.5, 2.0, 0.6, 1.05], [11.5, 5.0, 0.8, 1.3, 1.5], [-12.4, -4.8, 0.08, 0.08, 3.08], [-12.4, 1.0, 0.08, 0.08, 3.08], [-6.65, -3.44, 2.3, 1.14, 2.62], [5.3, -4.93, 1.14, 2.44, 2.62], [0.85, 3.72, 1.14, 2.07, 2.62], [8.52, 1.09, 0.71, 0.71, 1.23], [10.11, 1.12, 0.71, 0.71, 1.74], [-9.27, 9.43, 0.71, 0.71, 1.54], [-7.58, 9.57, 0.71, 0.71, 1.23], [8.3, -10.18, 0.71, 0.71, 1.23], [-1.22, 10.04, 0.71, 0.71, 1.64], [-1.45, -2.93, 0.71, 0.71, 1.23], [-9.37, -7.85, 0.51, 1, 1], [-11.23, -1.2, 0.08, 0.08, 1.26], [-11.23, -7.9, 0.08, 0.08, 1.26], [-11.23, -12.6, 0.08, 0.08, 1.26], [-11.23, 1.2, 0.08, 0.08, 1.26], [-11.23, 7.9, 0.08, 0.08, 1.26], [-11.23, 12.6, 0.08, 0.08, 1.26], [-13.3, 12.7, 0.08, 0.08, 9.6], [13.5, -13.2, 0.08, 0.08, 9.6], [13.2, 12.6, 0.08, 0.08, 9.6], [-13.0, -12.4, 0.08, 0.08, 9.6]];
'use strict';
const names=['Ward','Vega','Rook','Brooks','Park','Reyes','Stone','Lin','Ellis','Costa','Hayes','Kerr'];
const roles=['Squad lead','Field medic','Engineer','Scout','Comms','Pilot','Recovery','Signals','Rescue','Navigator','Transport','Commander'];
const female=[0,1,0,1,0,1,0,1,0,1,0,1];
const pi=Math.PI,{hypot,abs,cos,sin,max,min,atan2,floor}=Math,clamp=(x,a,b)=>max(a,min(b,x));
const angle=x=>atan2(sin(x),cos(x)),lerp=(a,b,t)=>a+(b-a)*t;
const fx=[],log=[],U=new Float32Array(276);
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
 Object.assign(p,{x,y,z:terrain(x,y),vz:0,grounded:true,dir:p.team?pi:0,pitch:-.045,hp:100,low:false,phase:random()*pi*2,walk:0,run:0,arm:0,cd:0,move:0,hurt:0,inv:init?.85:1.55,down:0,focus:null,nav:0,aimWait:.3+random()*.46,way:null,dodge:random()>.5?1:-1,velocity:0,vx:0,vy:0,stepX:0,stepY:0,body:p.team?pi:0,twist:0,bend:0,tilt:0,air:0,crouch:0,land:0,landingTime:1,grace:.08,buffer:0,hand:0,boom:1,camStep:0,heat:0,vent:false});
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
const follow=(v,target,hz,dt)=>v+(target-v)*(-Math.expm1(-hz*dt));
function move(a,x,y,dt,run){
 const r=.30,player=a===me,oldX=a.x,oldY=a.y,oldZ=a.z,onFloor=a.grounded;
 const wanted=hypot(x,y)/dt,braking=wanted<.03||x*a.vx+y*a.vy<0;
 // Fast initial response with a short easing tail, reduced control in air.
 let response=onFloor?(player?(braking?25:15):10.6):(wanted>0?5.4:1.6);
 a.vx=follow(a.vx,x/dt,response,dt);a.vy=follow(a.vy,y/dt,response,dt);
 if(wanted<.03&&hypot(a.vx,a.vy)<.05)a.vx=a.vy=0;
 const travel=(axis,v)=>{
  if(abs(v)<1e-6)return;
  const hit=t=>blocked(a.x+(axis?0:t),a.y+(axis?t:0),r,a.z);
  if(hit(v)){
   let lo=0,hi=v;
   for(let n=0;n<6;n++){let mid=(lo+hi)*.5;if(hit(mid))hi=mid;else lo=mid;}
   v=lo;if(axis)a.vy=0;else a.vx=0;
  }
  if(axis)a.y+=v;else a.x+=v;
 };
 travel(0,a.vx*dt);travel(1,a.vy*dt);
 let floorAt=terrain(a.x,a.y);
 for(const b of boxes)if(oldZ>=b[4]-.016&&abs(a.x-b[0])<b[2]+r&&abs(a.y-b[1])<b[3]+r)floorAt=max(floorAt,b[4]);
 a.vz-=16*dt;a.z+=a.vz*dt;
 a.grounded=a.z<=floorAt||(onFloor&&oldZ-floorAt<=.19&&a.vz<=0);
 a.landingTime+=dt;
 if(a.grounded){
  if(!onFloor&&a.vz< -1.5){a.land=clamp(-a.vz*.18,0,1);a.landingTime=0;if(player)sound('land',0);}
  if(onFloor)a.camStep+=oldZ-floorAt;
  a.z=floorAt;a.vz=0;a.grace=.085;
 }else a.grace=max(0,a.grace-dt);
 a.camStep=follow(a.camStep,0,17,dt);
 const dx=a.x-oldX,dy=a.y-oldY,d=hypot(dx,dy),v=a.velocity=d/dt;
 const rgt=dx*cos(a.dir)-dy*sin(a.dir),fwd=dy*cos(a.dir)+dx*sin(a.dir);
 const groundSpeed=min(1,v/1.8);
 a.run=follow(a.run,run?clamp((v-3.7)/2.2,0,1):0,9,dt);
 a.walk=follow(a.walk,groundSpeed,v<.1?17:14,dt);
 a.crouch=follow(a.crouch,a.low?1:0,15,dt);
 a.air=follow(a.air,a.grounded?0:1,19,dt);
 a.hand=follow(a.hand,a.arm>.1?1:0,a.arm>.1?28:8,dt);
 const footWas=floor(a.phase/pi);
 const stride=clamp(.99+v*.30,1.0,2.98)*(1-.19*a.crouch);
 a.phase+=pi*2*d/stride*(1-.82*a.air);
 if(player&&footWas!==floor(a.phase/pi)&&v>1&&a.grounded&&a.landingTime>.12)sound('step',.3,(footWas%2?-.17:.17));
 // Pelvis and shoulders follow independently. The head tracks the view first.
 // Use velocity, independent of frame duration. Blend through a sideways
 // step on reversals instead of snapping from one twist extreme to the other.
 const localY=fwd/dt,localX=rgt/dt;
 const rear=clamp((-localY-.13)/1.38,0,1);
 const directional=1-1.78*rear*rear*(3-2*rear);
 let desired=clamp(atan2(localX,abs(localY)+.30),-.55,.55)*groundSpeed*directional;
 let delta=angle(a.dir+desired-a.body);
 a.body+=clamp(delta,-1.13,1.13)*(-Math.expm1(-13*dt));
 a.body=a.dir-clamp(angle(a.dir-a.body),-.68,.68);
 a.twist=angle(a.dir-a.body);
 const side=dx*cos(a.body)-dy*sin(a.body),front=dy*cos(a.body)+dx*sin(a.body);
 a.stepX=follow(a.stepX,side/max(d,.0001),19,dt);
 a.stepY=follow(a.stepY,front/max(d,.0001),19,dt);
 a.tilt=follow(a.tilt,clamp(localX*.008-.012*a.twist,-.059,.059),10,dt);
 a.bend=follow(a.bend,clamp(localY*.020+.09*a.crouch,-.032,.167),10,dt);
}
function compression(a){const t=a.landingTime*16;return a.land*t*Math.exp(1-t);}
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
   a.buffer=input.jump?.115:max(0,a.buffer-dt);input.jump=false;
   if(a.buffer>0&&a.grace>0){a.vz=5.14;a.grounded=false;a.grace=a.buffer=0;sound('jump',0);}
   move(a,(input.x*cos(a.dir)+input.y*sin(a.dir))*speed,(input.y*cos(a.dir)-input.x*sin(a.dir))*speed,dt,running);
   if(a.vent||a.cd<-.12)a.heat=max(0,a.heat-dt*(a.vent?.81:.65));if(a.heat<=0)a.vent=false;
   camera(aspect,dt);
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
function camera(aspect,dt=0){
 let a=me,dir=a.dir,p=a.pitch+shake*.079;
 const bob=a.walk*(1-a.air)*(1-.82*zoom)*(first?1:.55);
 let z=a.z+a.camStep+1.59-.405*a.crouch-.09*compression(a)-(.011+.009*a.run)*bob*cos(a.phase*2);
 let sway=first?.017*bob*sin(a.phase):0;
 let x=a.x+cos(dir)*sway,y=a.y-sin(dir)*sway,d=0;
 if(!first||!a.hp){
  let behind=a.hp?2.87-zoom*1.19+.21*a.run:3.9,side=.56-zoom*.18+.36*a.tilt;
  if(!a.hp){dir+=.29*(2.55-a.down);p=-.29;}
  let dx=-sin(dir)*behind*cos(p)+cos(dir)*side,dy=-cos(dir)*behind*cos(p)-sin(dir)*side,dz=.26-sin(p)*behind;
  let t=wall(x,y,z,dx,dy,dz,1,.16);
  if(t<a.boom)a.boom=t;else if(dt)a.boom=follow(a.boom,t,9,dt);
  t=min(t,a.boom);d=behind*t;
  x+=dx*t;y+=dy*t;z+=dz*t;
 }
 aim([x,y,z],dir,p,aspect,(1.08-.32*zoom+.09*a.run)*(aspect<1.1?1.18:1));
 cam.distance=d;
}
// Fit the rest pose once, before its animation and both detail meshes are built.
// The same profile is shared by garment, harness and joint centers.
const builds=[1,.84,1.085,.93,.87,.89,.99,.87,1.04,1.015,.94,.9];
function athletic(bin,id){
 const f=female[id],mass=builds[id],shoulder=chestHeight(f),elbow=elbowHeight(f);
 const hip=.945-.056*f,knee=.507-.029*f;
 const [n,k]=new Uint32Array(bin,0,2),xyz=new Int16Array(bin,8,12*n),bytes=new Uint8Array(bin,8,24*n);
 const normals=new Int8Array(bin,8,24*n),faces=new Uint16Array(bin,8+n*24,k);
 const ease=(lo,hi,x)=>{const t=clamp((x-lo)/(hi-lo),0,1);return t*t*(3-2*t);};
 const bump=(x,r)=>{let u=x/r;return Math.exp(-u*u);};
 for(let i=0;i<n;i++){
  const q=i*24,v=12*i,mat=bytes[q+6],j=bytes[q+20],l=bytes[q+21];
  const x=xyz[v]/10000,y=xyz[v+1]/10000,z=xyz[v+2]/10000;
  let X=x,Y=y,Z=z;
  const s=x<0?-1:1,u=abs(x);
  if(mat===0||mat===1||mat===2||mat===25||j===2||j===9||j===13)continue;
  if(mat===3){X+=s*.008*mass;}
  else if(mat===4||mat===23){
   const upper=ease(hip+.02,shoulder-.11,z)*(1-ease(shoulder+.009,shoulder+.096,z));
   const cuff=ease(elbow-.214,elbow-.068,z);
   const bicep=bump(z-(shoulder-.164),.094);
   const delt=bump(z-(shoulder-.037),.097);
   const forearm=bump(z-(elbow-.093),.078);
   const outer=ease(.113-.017*f,.21-.029*f,u);
   const arm=(j>=3&&j<7)?1:((l===3||l===5)?bytes[q+22]/255:0);
   const armFit=max(arm,outer*ease(shoulder-.3,shoulder-.14,z));
   const armLine=(.204-.025*f)+.14*(shoulder-z)+(id===2||id===8||id===9?.014:0);
   const midY=-.023+max(0,elbow-z)*.68;
   const fullness=.204*delt+.314*bicep+.155*forearm;
   const delta=.008+.018*cuff+.006*upper;
   const sleeveX=delta+clamp(u-armLine,-.052,.068)*fullness+.006*delt+.011*bicep;
   const bodyX=u*(.034+.108*upper);
   X+=s*mass*lerp(bodyX,sleeveX,armFit);
   Y+=mass*lerp((y-.011)*(.027+.074*upper),(y-midY)*fullness*.88,armFit);
   Z+=mass*delt*outer*.010;
  }else if(mat===6){
   // Quads taper towards the knee. Preserve the trouser seam and boot cuff.
   const thigh=bump(z-(hip-.163),.144),calf=bump(z-(knee-.184),.102);
   const radial=.105*thigh+.064*calf;
   const t=ease(.032,.15,u);
   X+=s*mass*(.007*thigh*t+.003*calf*t+(u-.11)*radial*ease(.024,.10,u)+.036*u*ease(hip-.04,hip+.05,z));
   Y+=mass*((y-.018)*radial+.0025*thigh-.002*calf);
  }else if(j===1){
   // Single, time-invariant fit for the entire vest, webbing and back plate.
   X*=1+.107*mass;Y=(y-.012)*(1+.087*mass)+.012;
  }else if(j===0){X*=1+.039*mass;Y*=1+.035*mass;}
  else if(j===7||j===11){
   X+=s*(z>knee+.12?.014:.004)*mass;
   Y+=.005*mass;
  }else if(j===10||j===14){X+=s*.003*mass;Y-=.011;}
  else if((j===8||j===12)&&mat===18)Z=max(.035,z);
  else if((j===8||j===12)&&z>.2)X+=s*.002*mass;
  xyz[v]=Math.round(X*10000);xyz[v+1]=Math.round(Y*10000);xyz[v+2]=Math.round(Z*10000);
 }
 // Area-weighted sleeve and trouser normals keep specular light on the new surface.
 const sum=new Float32Array(3*n);
 for(let i=0;i<k;i+=3){
  const a=faces[i],b=faces[i+1],c=faces[i+2],m=bytes[a*24+6];
  if(m!==4&&m!==6&&m!==23)continue;
  const x=xyz[b*12]-xyz[a*12],y=xyz[b*12+1]-xyz[a*12+1],z=xyz[b*12+2]-xyz[a*12+2];
  const X=xyz[c*12]-xyz[a*12],Y=xyz[c*12+1]-xyz[a*12+1],Z=xyz[c*12+2]-xyz[a*12+2];
  const nx=y*Z-z*Y,ny=z*X-x*Z,nz=x*Y-y*X;
  for(let r=i;r<i+3;r++){const l=faces[r]*3;sum[l]+=nx;sum[l+1]+=ny;sum[l+2]+=nz;}
 }
 for(let i=0;i<n;i++){
  const p=3*i,q=24*i+8,x=sum[p],y=sum[p+1],z=sum[p+2];
  if(x===0&&y===0&&z===0)continue;
  const k=(x*normals[q]+y*normals[q+1]+z*normals[q+2]>=0?1:-1)*76/hypot(x,y,z);
  const X=k*x+.4*normals[q],Y=k*y+.4*normals[q+1],Z=k*z+.4*normals[q+2];
  const a=127/max(1,hypot(X,Y,Z));
  normals[q]=Math.round(a*X);normals[q+1]=Math.round(a*Y);normals[q+2]=Math.round(a*Z);
 }
 return bin;
}

// Rigid links, in bind space: pelvis, rib cage, skull, two arm pairs,
// then thigh, calf, sole and kneecap on each side.
const chestHeight=f=>1.475-.115*f;
const elbowHeight=f=>chestHeight(f)-(.326-.030*f);
function fitRig(bin,id){
 const [n,k]=new Uint32Array(bin,0,2),xyz=new Int16Array(bin,8,n*12),bytes=new Uint8Array(bin,8,n*24);
 const faces=new Uint16Array(bin,8+n*24,k),f=female[id],broad=id===2||id===8||id===9;
 const shoulder=chestHeight(f),elbow=elbowHeight(f),hip=.945-.056*f,knee=.507-.029*f;
 const below=shoulder-(f?(broad?.17:.133):broad?.236:.202);
 const groups=new Int32Array(n),hmin=new Int16Array(n),hmax=new Int16Array(n);
 const inside=new Uint8Array(n),out=new Int16Array(n);
 const ease=(lo,hi,x)=>{const u=clamp((x-lo)/(hi-lo),0,1);return u*u*(3-2*u);};
 // Use actual triangle connectivity to separate the sleeves from the shirt
 // below the armpits, and to attach each piece of hard gear as one shell.
 for(let i=0;i<n;i++){
  const m=bytes[i*24+6],h=xyz[i*12+2];
  const type=m===4||m===23?(h<below*10000?1:0):m>=10&&m<23?2:0;
  inside[i]=type;groups[i]=i;hmin[i]=hmax[i]=h;out[i]=abs(xyz[i*12]);
 }
 function root(a){while(groups[a]!==a){groups[a]=groups[groups[a]];a=groups[a];}return a;}
 function link(a,b){
  if(!inside[a]||inside[a]!==inside[b])return;
  a=root(a);b=root(b);if(a===b)return;
  groups[b]=a;hmin[a]=min(hmin[a],hmin[b]);hmax[a]=max(hmax[a],hmax[b]);out[a]=max(out[a],out[b]);
 }
 for(let i=0;i<k;i+=3){
  const a=faces[i],b=faces[i+1],c=faces[i+2];
  if(inside[a]||inside[b]){link(a,b);link(b,c);link(c,a);}
 }
 for(let i=0;i<n;i++){
  const pos=i*24,m=bytes[pos+6],x=xyz[12*i]*.0001,z=xyz[12*i+2]*.0001;
  const g=root(i),mid=(hmin[g]+hmax[g])*.00005;
  const arm=x>0?3:5,leg=x>0?7:11;
  let a=1,b=1,t=0;
  if(m===0||m===1||m===2||m===25){
   // Neck flex is confined to the collar, including the ears and jaw in the skull.
   a=1;b=2;t=m===0?ease(shoulder+.012,shoulder+.067,z):1;
  }else if(m===3){a=arm+1;}
  else if(m===4||m===23){
   const low=inside[i]===1;
   const sleeve=low?(out[g]>=(f?2520:2730)?1:0):ease(.07,.77,bytes[pos+20]/255);
   const weight=low?sleeve:lerp(ease((broad?.181:.155)-.019*f,(broad?.219:.204)-.019*f,abs(x)),sleeve,ease(below,shoulder-.06,z));
   if(weight>=.999){a=arm;b=arm+1;t=1-ease(elbow-.047,elbow+.047,z);}
   else if(weight>0){a=1;b=arm;t=weight;}
   else if(z<hip+.21){a=0;b=1;t=ease(hip+.035,hip+.20,z);}
   else if(z>shoulder+.01){a=1;b=2;t=ease(shoulder+.012,shoulder+.067,z);}
  }else if(m===6){
   if(z>knee+.12){
    a=0;b=leg;
    // Keep the center seam together at the pelvis.
    t=1-ease(hip-.141,hip+.012,z);
    t*=lerp(ease(.003,.076,abs(x)),1,1-ease(hip-.225,hip-.107,z));
   }else if(z<.23){a=leg+1;}
   else if(z>=knee){a=leg+3;b=leg;t=ease(knee,knee+.068,z);}
   else{a=leg+3;b=leg+1;t=ease(0,.067,knee-z);}
  }else if(m===7){a=leg+2;}
  else if(inside[i]===2){
   // A tall radio aerial belongs to the pack even where it passes the head.
   if(m===14&&xyz[12*i+1]<-1390&&mid>shoulder-.18)a=1;
   else if(mid>shoulder+.063)a=2;
   else if(mid<.29){
    a=mid>.077?leg+1:leg+2;
   }else if(mid<.645){
    a=abs(mid-knee)<.049?leg+3:mid>knee?leg:leg+1;
   }else if(mid<hip-.052)a=leg;
   else if(mid<hip+.137&&hmax[g]*.0001<hip+.173)a=0;
   else a=1;
  }
  if(t>=.999)a=b;
  if(a===b||t<=.001||t>=.999){b=a;t=0;}
  bytes[pos+20]=a;bytes[pos+21]=b;bytes[pos+22]=Math.round(255*t);bytes[pos+23]=0;
 }
 // Diffuse the short transition from the yoke to each sleeve along actual
 // garment edges. This avoids dragging a strip of the ribs into the elbow.
 const weights=new Float32Array(n),total=new Float32Array(n),count=new Uint16Array(n);
 const zone=[];
 for(let i=0;i<n;i++){
  let q=i*24,m=bytes[q+6];if(m!==4&&m!==23)continue;
  let a=bytes[q+20],b=bytes[q+21],z=xyz[12*i+2]*.0001;
  weights[i]=(a>=3&&a<=6)?1:(b===3||b===5)?bytes[q+22]/255:0;
  if(z>elbow+.052&&z<shoulder+.035&&abs(xyz[i*12])>1110)zone.push(i);
 }
 const edges=[];
 for(let i=0;i<k;i+=3){
  let a=faces[i],b=faces[i+1],c=faces[i+2],m=bytes[a*24+6];
  if(m!==4&&m!==23)continue;
  edges.push(a,b,c);count[a]+=2;count[b]+=2;count[c]+=2;
 }
 for(let iter=0;iter<9;iter++){
  total.fill(0);
  for(let i=0;i<edges.length;i+=3){
   let a=edges[i],b=edges[i+1],c=edges[i+2];
   total[a]+=weights[b]+weights[c];total[b]+=weights[a]+weights[c];total[c]+=weights[a]+weights[b];
  }
  for(const i of zone)if(count[i])weights[i]=.24*weights[i]+.76*total[i]/count[i];
 }
 for(const i of zone){
  const q=i*24,w=ease(.02,.976,weights[i]),arm=xyz[12*i]>0?3:5;
  bytes[q+20]=w===1?arm:1;bytes[q+21]=w===0?1:arm;bytes[q+22]=w===1?0:Math.round(255*w);
 }
 return athletic(bin,id);
}
// Concatenate a local rotation about an anatomical pivot onto a parent.
// Each 3 by 4 matrix maps original model space directly to a posed limb.
function joint(M,id,parent,x,y,z,pitch,roll=0,yaw=0,level=false){
 const X=cos(pitch),S=sin(pitch),Y=cos(roll),T=sin(roll),Z=cos(yaw),W=sin(yaw);
 const a=Z*Y,b=Z*T*S-W*X,c=Z*T*X+W*S;
 const d=W*Y,e=W*T*S+Z*X,f=W*T*X-Z*S;
 const g=-T,h=Y*S,l=Y*X;
 for(let r=0;r<3;r++){
  const j=parent*12+r*4,o=id*12+r*4;
  const A=M[j],B=M[j+1],C=M[j+2],origin=x*A+y*B+z*C+M[j+3];
  const u=level?(r===0?a:r===1?d:g):A*a+B*d+C*g;
  const v=level?(r===0?b:r===1?e:h):A*b+B*e+C*h;
  const w=level?(r===0?c:r===1?f:l):A*c+B*f+C*l;
  M[o]=u;M[o+1]=v;M[o+2]=w;M[o+3]=origin-u*x-v*y-w*z;
 }
}
const bindRoot=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0]);
function skeleton(a){
 const M=a.bones||(a.bones=new Float32Array(180));
 M.set(bindRoot);
 const f=female[a.id],hip=.945-.056*f,knee=.507-.029*f,shoulder=chestHeight(f),elbow=elbowHeight(f);
 const sprint=a.run,hand=a.hand,air=a.air,c=a.crouch,step=U[22],drive=U[44];
 const yaw=clamp(-.72*a.twist,-.42,.42)+drive*(.036+.015*sprint)*(1-.76*hand);
 const breathing=.004*sin(U[47])*(1-step);
 const incline=-a.bend+breathing;
 joint(M,1,0,0,.008,hip+.083,incline,a.tilt,yaw);
 const natural=[.18,-.11,.055,.15,.085,-.14,.20,-.06,.09,-.12,.1,.01][a.id];
 joint(M,2,1,0,.012,shoulder+.044,clamp(.53*a.pitch-.85*incline,-.53,.5),-.82*a.tilt,clamp(-a.twist-yaw,-.39,.39)-natural*.80+.009*sin(U[47]*.5));
 for(let j=0;j<2;j++){
  const s=j?-1:1,L=7+j*4,A=3+j*2,q=32+j*4;
  const lift=U[q],lower=U[q+1],spread=-U[q+3];
  joint(M,L,0,s*.108,0,hip,lift,spread);
  joint(M,L+1,L,s*.112,0,knee,lower);
  joint(M,L+2,L+1,s*.133,0,.074,lift+lower+U[q+2],0,0,true);
  joint(M,L+3,L,s*.112,0,knee,.50*lower);
  const swing=drive*s,reach=hand*(j?.17:1);
  const upper=lerp(-.08-.14*step+swing*(.32+.135*sprint)+.10*s*air,.96+.62*a.pitch,reach);
  const lowerArm=lerp(.15+.47*step+.38*sprint+.18*c+.19*air+.07*swing,.26,reach);
  const tuck=(.039+.044*step+.045*reach+(a.id===2||a.id===8||a.id===9?.084:0))*s;
  joint(M,A,1,s*(.20-.021*f+.032*builds[a.id]),.013,shoulder,upper,tuck);
  joint(M,A+1,A,s*(.248-.027*f+.025*builds[a.id]),-.006,elbow,lowerArm,s*(.038+.08*step+.041*reach));
 }
 U.set(M,96);
}

// Solve each two-segment leg once per pose. The stance foot travels opposite
// the displacement of the hips. Swing clears the surface before heel strike.
function pose(a){
 const f=female[a.id],c=a.crouch,air=a.air,step=a.walk*(1-air),sprint=a.run;
 const pace=clamp((a.velocity-1.4)/4.8,0,1);
 const duty=.574-.285*pace+.055*c;
 const span=(.99+.30*min(a.velocity,6.5))*(1-.19*c)*duty;
 const cycle=a.phase/(2*pi),pulse=cos(2*a.phase-.37);
 const breathe=turn*2.43+1.7*a.id;
 let sink=.318*c+compression(a)*.094+(.071+.042*pace+.016*pulse)*step*(1-c*.4)+.047*air;
 sink+=.005-.0006*sin(breathe);
 const sway=-sin(a.phase-.1)*(.010-.004*pace)*step;
 U.set([a.x,a.y,a.z,1,a.body,a.phase,step,f,a.hand,a.pitch,sprint,a.inv*.075,...teamRGB[a.team],c],16);
 for(let j=0;j<2;j++){
  let ph=(cycle+j*.5)%1, swing=clamp((ph-duty)/(1-duty),0,1);
  const wave=sin(pi*swing),kick=wave*wave;
  const offset=(ph<duty?.5-ph/duty:-.5+swing*swing*(3-2*swing)-.06*sin(2*pi*swing))*span*step;
  let front=offset*a.stepY+.078*c+(j?-.19:.23)*air;
  let side=offset*a.stepX*.69-sway+.038*c*(j?-1:1);
  side=j?min(.084,side):max(-.084,side);
  const toe=clamp(a.stepY,0,1);
  const foot=-wave*step*(.23+.72*toe*(.58+.42*pace))*(1.46-swing)-.23*air;
  const toeDrop=max(0,-.217*sin(foot)-.10*(1-cos(foot)));
  const targetLift=(kick*(.105+.136*pace)*step*(1.28-.6*swing)+(j?.21:.125)*air)*(1-.56*c);
  const lift=.5*(toeDrop+targetLift+Math.sqrt((toeDrop-targetLift)**2+.000016));
  const thigh=.438-.027*f,shin=.433-.029*f;
  const rise=thigh+shin-sink-lift;
  const d=Math.sqrt(front*front+side*side+rise*rise);
  const knee=min(2.50,Math.acos(clamp((d*d-thigh*thigh-shin*shin)/(2*thigh*shin),-.999,.999)));
  const root=clamp(atan2(front,rise)+atan2(shin*sin(knee),thigh+shin*cos(knee)),-.96,2.12);
  
  U.set([root,-knee,foot-root+knee,atan2(side,hypot(front,rise))],32+4*j);
 }
 U.set([a.tilt,a.bend,.028-sink,a.twist,-cos(a.phase+(.5-duty)*pi)*step*clamp(a.stepY+.18*a.stepX,-1,1),air,sway,breathe],40);
 skeleton(a);
}
function actor(a,shadow=false){
 // Compute one pose per frame and reuse it for the shadow, water and color passes.
 if(shadow){pose(a);a.savedPose??=new Float32Array(32);a.savedPose.set(U.subarray(16,48));U[19]=3;}
 else {U.set(a.savedPose,16);U.set(a.bones,96);}
 gpu(a.id,U);
}
function drawScene(aspect){
 U.fill(0,16);
 const menu=mode==='menu';
 let models=roster;
 if(menu){
  aim([.68,-1.64,1.41],-.39,-.196,aspect,1.02);
  const dir=pi-.24+sin(turn*.48)*.27;
  models=[{id:hero,slot:0,x:0,y:0,z:0,team:0,hp:100,dir,body:dir,phase:0,velocity:0,walk:0,run:0,crouch:0,inv:0,pitch:0,hand:0,air:0,tilt:0,bend:0,twist:0,stepX:0,stepY:0,land:0,landingTime:1}];
 }else camera(aspect);
 for(let a of models)U.set([a.x,a.y,a.z,a.hp?1:0],48+4*a.slot);
 U[19]=2;gpu(14,U);
 for(const a of models)if(a.hp)actor(a,true);
 // Mirror the view about the pavement. Use simplified models in the reflection.
 U[15]=1;U[19]=0;U[2]*=-1;U[10]*=-1;U[14]*=-1;
 gpu(13,U);gpu(12,U);
 for(let a of models)if(a.hp&&(a.x-U[0])**2+(a.y-U[1])**2<60)actor(a);
 U[15]=0;U[19]=0;U[2]*=-1;U[10]*=-1;U[14]*=-1;
 gpu(13,U);gpu(12,U);
 for(let a of models){
  if(!a.hp||a===me&&cam.distance<.81)continue;
  let dx=a.x-cam.o[0],dy=a.y-cam.o[1],f=dx*cam.f[0]+dy*cam.f[1],r=dx*cam.r[0]+dy*cam.r[1];
  if(f< -.48||abs(r)>max(0,f)*aspect/cam.lens+1.45)continue;
  if(a!==me&&!a.team&&(f<.88&&abs(r)<.78||f<cam.distance-.18&&abs(r)<.39&&f>0))continue;
  actor(a);
 }
}
// One world-aligned map holds contact shading, water accumulation and tileable noise.
function groundMaps(){
 const n=512,texels=new Uint8Array(n*n*4),noise=new Float32Array(n*n);
 let seed=9527;
 for(let i=0;i<noise.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;noise[i]=seed/4294967296;}
 function sample(x,y,k){
  x*=k;y*=k;const a=x|0,b=y|0;
  x-=a;y-=b;x=x*x*(3-2*x);y=y*y*(3-2*y);
  const p=a+((b%k)<<9),q=a+(((b+1)%k)<<9),r=a===k-1?1-k:1;
  return lerp(lerp(noise[p],noise[p+r],x),lerp(noise[q],noise[q+r],x),y);
 }
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const u=(i+.5)/n,v=(j+.5)/n,x=u*32-16,y=v*32-16,off=(i+n*j)*4;
  let ds=min(14.95-abs(x),14.98-abs(y),abs(x+11.56));
  for(const b of boxes){
   const dx=max(abs(x-b[0])-b[2],0),dy=max(abs(y-b[1])-b[3],0);
   ds=min(ds,dx*dx+dy*dy<4?Math.sqrt(dx*dx+dy*dy):2);
  }
  const f0=sample(u,v,4),f1=sample(u,v,8),f2=sample(u,v,16),f3=sample(u,v,32),f4=sample(u,v,64),f5=sample(u,v,128),f6=sample(u,v,256);
  texels[off]=255*clamp(1-.34*Math.exp(-2.4*ds)-.38*Math.exp(-12*ds),.23,1);
  texels[off+1]=255*(.09*f0+.18*f1+.31*f2+.20*f3+.13*f4+.06*f5+.03*f6);
  texels[off+2]=255*(.39*f0+.25*f1+.16*f2+.10*f3+.05*f4+.03*f5+.02*f6);
  texels[off+3]=255*noise[i+n*j];
 }
 return texels;
}
// Merge nearby vertices within the same material. Keep the original skinned
// position so that seams on the jacket and boots follow the same joints.
function simplify(bin,shadow){
 const [n,k]=new Uint32Array(bin,0,2),src=new Int16Array(bin,8,n*12),bytes=new Uint8Array(bin,8,24*n);
 const idx=new Uint16Array(bin,8+n*24,k),mapping=new Uint16Array(n),clusters=new Map();
 const out=new Uint8Array(24*n),tris=new Uint16Array(k);
 let num=0,count=0;
 for(let i=0;i<n;i++){
  let off=12*i,mat=bytes[24*i+6],q=shadow?405:mat<3?112:179;
  const key=Math.round(src[off]/q)+256*Math.round(src[off+1]/q)+65536*Math.round(src[off+2]/q)+(shadow?0:16777216*mat);
  let p=clusters.get(key);
  if(p===undefined){p=num++;clusters.set(key,p);out.set(bytes.subarray(24*i,24*i+24),p*24);}
  mapping[i]=p;
 }
 for(let i=0;i<k;i+=3){
  const a=mapping[idx[i]],b=mapping[idx[i+1]],c=mapping[idx[i+2]];
  if(a===b||b===c||a===c)continue;
  tris[count++]=a;tris[count++]=b;tris[count++]=c;
 }
 const pack=new ArrayBuffer(8+num*24+count*2);
 new Uint32Array(pack,0,2).set([num,count]);
 new Uint8Array(pack,8,24*num).set(out.subarray(0,num*24));
 new Uint16Array(pack,8+num*24,count).set(tris.subarray(0,count));
 return pack;
}

const farModels=[],castModels=[];
const get=id=>document.getElementById(id);
const screenGL=get('world'),overlay=get('hud'),ctx=overlay.getContext('2d');
const gl=screenGL.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});
const buffers=[],skins=[],tapes=[];
let reflected,mirrorTarget;
let pass,scene,sky,depthTexture,depthFrame,emptyVAO;
let W=1,H=1,aspect=1,px=1;
let scale3D=1,slow=0,fast=0;
function resizeWorld(){
 screenGL.width=Math.round(W*px*scale3D);screenGL.height=Math.round(H*px*scale3D);
}
function adapt(now){
 if(mode!=='play'){slow=fast=0;return;}
 if(now>0&&now<.11){
  slow=clamp(slow+(now>.025?1:-1),0,33);
  fast=clamp(fast+(now<.018?1:-3),0,160);
  let next=scale3D;
  if(slow>=32)next=max(.67,scale3D-.115);
  if(fast>=155)next=min(1,scale3D+.045);
  if(next!==scale3D){scale3D=next;slow=fast=0;resizeWorld();}
 }
}
function resize(){
 W=innerWidth;H=innerHeight;aspect=W/(mode==="menu"?screenGL.clientHeight:H);px=Math.min(devicePixelRatio||1,1.75,Math.sqrt(2073600/(W*H)));
 if(mode==='menu')scale3D=1;resizeWorld();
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
 ['asphaltMap','stoneMap','wallMap','camoMap','tapeMap','shadowMap','surfaceMap','mirrorMap'].forEach((name,i)=>{const l=gl.getUniformLocation(program,name);if(l!==null)gl.uniform1i(l,i);});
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
 const ext=gl.getExtension('EXT_texture_filter_anisotropic');
 if(ext)gl.texParameterf(gl.TEXTURE_2D,ext.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
 return t;
}
async function prepare(data){
 if(!gl)throw Error('Enable WebGL 2 in your browser or open this file in Chrome.');
 if(!globalThis.DecompressionStream)throw Error('Open this file in a recent version of Chrome or Safari.');
 resize();addEventListener('resize',resize);
 scene=compileProgram('scene');sky=compileProgram('sky');pass=compileProgram('depth');emptyVAO=gl.createVertexArray();
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
 bind(6,gl.createTexture());
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,512,512,0,gl.RGBA,gl.UNSIGNED_BYTE,groundMaps());
 gl.generateMipmap(gl.TEXTURE_2D);
 mirrorTarget=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,mirrorTarget);
 reflected=gl.createTexture();bind(7,reflected);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,512,320,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 for(const dim of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,dim,gl.CLAMP_TO_EDGE);
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,reflected,0);
 const zBuf=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,zBuf);
 gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,512,320);
 gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,zBuf);
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('The graphics device did not initialize reflections.');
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
    if(i<12)fitRig(bytes,i);buffers[i]=upload(bytes);if(i<12){castModels[i]=upload(simplify(bytes,true));farModels[i]=upload(simplify(bytes,false));}progress();
   }
 }
 await Promise.all([...tasks,loadMeshes(),loadMeshes(),loadMeshes(),loadMeshes()]);
 data.styles.forEach((key,i)=>skins[i]=patterns[key]);
 U[19]=2;drawScene(aspect);
 if(gl.getError()!==gl.NO_ERROR)throw Error('Unable to draw the 3D yard. Try Chrome with hardware acceleration enabled.');
}
function gpu(id,u){
 let p=id===13?sky:id===14||u[19]===3?pass:scene;
 if(id===14){
  gl.bindFramebuffer(gl.FRAMEBUFFER,depthFrame);gl.viewport(0,0,1536,1536);gl.clear(gl.DEPTH_BUFFER_BIT);bind(5,null);id=12;
 }else if(id===13){
  if(u[15]===1){
   bind(7,null);gl.bindFramebuffer(gl.FRAMEBUFFER,mirrorTarget);gl.viewport(0,0,512,320);
  }else{
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);bind(7,reflected);gl.viewport(0,0,screenGL.width,screenGL.height);
  }gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);bind(5,depthTexture);
 }
 gl.useProgram(p.program);
 if(p.u!==null)gl.uniform4fv(p.u,id===13?u.subarray(0,16):u);
 if(id===13){gl.bindVertexArray(emptyVAO);gl.drawArrays(gl.TRIANGLES,0,3);return;}
 if(id<12){bind(3,skins[id]);bind(4,tapes[id]);}
 let b=buffers[id];
 if(id<12&&(u[19]===3||u[15]===1))b=castModels[id]||b;
 else if(id<12&&((u[16]-u[0])**2+(u[17]-u[1])**2)>42)b=farModels[id]||b;gl.bindVertexArray(b.vao);gl.drawElements(gl.TRIANGLES,b.count,gl.UNSIGNED_SHORT,0);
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
 const [a,b,d,k,type]=({step:[120,42,.084,.090,'triangle'],land:[140,31,.164,.16,'triangle'],pulse:[540,65,.14,.24,'triangle'],tag:[690,1420,.24,.18,'sine'],hurt:[142,50,.22,.22,'sawtooth'],hit:[980,720,.075,.26,'sine'],vent:[440,130,.5,.14,'triangle'],jump:[146,220,.16,.12,'triangle'],end:[315,660,.78,.27,'triangle'],ready:[320,780,.3,.16,'sine']})[name];
 o.type=type;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);vol.gain.setValueAtTime(k/(1+dist*.52),t);vol.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(vol);if(ac.createStereoPanner){const spatial=ac.createStereoPanner();spatial.pan.value=clamp(pan,-1,1);vol.connect(spatial);spatial.connect(bus);}else vol.connect(bus);
 o.start(t);o.stop(t+d+.01);
 if((name==='step'||name==='land')&&ac.createBufferSource){
  const b=ac.createBuffer(1,Math.ceil(ac.sampleRate*d),ac.sampleRate),q=b.getChannelData(0);
  let v=0;
  for(let i=0;i<q.length;i++){
   v=.69*v+.31*(Math.random()*2-1);
   q[i]=v*.144*Math.exp(-5*i/q.length);
  }
  let source=ac.createBufferSource();source.buffer=b;source.connect(bus);source.start(t);
 }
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
 let dt=clamp((now-last)/1000,0,.075);last=now;adapt(dt);controls();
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
