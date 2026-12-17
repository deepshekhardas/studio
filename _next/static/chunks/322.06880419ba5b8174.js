"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[322],{5322:(e,t,o)=>{o.r(t),o.d(t,{default:()=>v});var a=o(2095),r=o(6071),n=o(6564);let{sin:i,cos:l,PI:s,pow:c,abs:f,sign:d}=Math,u=2*s,m=(e,t,o)=>new n.Pq0(e,t,o),p=[[-.24,.34,-.36],[.58,.26,.32],[.18,-.18,.13]],h=`
attribute float occlusion;
varying vec3 N;
varying vec2 tex;
varying float ao;
uniform float time;
void main(){
 tex=uv;
 N=normalMatrix*normal;
 ao=occlusion;
 float f=.021*sin(uv.x*37.699+time)*sin(time*.45);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*f,1.);
}`,x=`
varying vec3 N;
varying vec2 tex;
varying float ao;
uniform float time;
uniform float style;
float rand(vec2 p) {vec3 p3=fract(p.xyx*.1031); p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float lobe(float a,float b,float r){float x=(a-b)/r;return exp(-x*x);}
float box(float a,float b,float r,float softness){return 1.-smoothstep(r,r+softness,abs(a-b));}
void main(){
 vec3 n=normalize(N);
 float v=tex.y;
 float flutes=style<.5?32.:style<1.5?42.:52.;
 float strip=v*flutes;
 float edge=fract(strip)-.5;
 float pitch=max(.001,fwidth(strip));
 float sharpness=1.-smoothstep(.26,.85,pitch);
 float line=box(edge,0.,.033,.055+pitch*.4)*sharpness;
 vec3 sweep=normalize(dFdx(n)*dFdy(tex.x)-dFdy(n)*dFdx(tex.x)+vec3(.000000001));
 float bevel=sign(edge)*lobe(abs(edge),.075,.045);
 float fine=rand(vec2(floor(v*2300.),floor(tex.x*26.)))-.5;
 vec3 metal=normalize(n+sweep*((.14*bevel+.052*edge)*sharpness+fine*.014));
 vec3 r=reflect(vec3(0.,0.,-1.),metal);
 float h=dot(r,normalize(vec3(-.30,.90,.32)));
 float w=dot(r,normalize(vec3(.98,.06,.2)));
 // Graduated softboxes and black flags across a cool studio cyclorama.
 float light=.066+.26*max(.0,h)+.08*max(0.,-w);
 light+=.60*lobe(h,.77,.19)+.44*box(h,.72,.06,.08);
 light+=.55*lobe(w,-.72,.22)*(.54+.42*r.z)+.28*box(w,-.64,.04,.09);
 light+=.68*lobe(h,-.43,.12)+.42*box(h,-.39,.017,.04);
 light+=.53*lobe(w,.8,.098)+.55*lobe(w,.73,.025);
 light+=.52*lobe(h,.24,.044)*max(0.,r.z);
 light*=1.-.8*box(h,.0,.085,.12);
 float fresnel=pow(1.-abs(n.z),3.);
 light+=.6*fresnel;
 float highlight=light*mix(.24,1.,ao);
 vec3 color=vec3(.94,.96,1.)*highlight+vec3(.008,.008,.01);
 color=mix(color,vec3(.97,.965,.94),smoothstep(.84,1.42,highlight)*.63);
 color+=vec3(.045,.06,.085)*lobe(h,-.74,.18)*ao;
 color*=1.-.86*line;
 color+=.21*vec3(.94,.97,1.)*lobe(edge,.085,.027)*ao*sharpness;
 float cut=abs(fract((v+.07)*3.)-.5);
 float aa=max(fwidth(v)*3.,.003);
 float band=1.-smoothstep(.012,.012+aa,cut);
 float trace=1.-smoothstep(.004,.004+aa,abs(cut-.038));
 float gate=smoothstep(-.1,.15,sin(tex.x*18.84955+2.*cos(v*6.283185)+.23*sin(time*.55)));
 vec3 lime=vec3(.808,1.,.24);
 color+=lime*.06*lobe(cut,0.,.08)*gate;
 color=mix(color,lime*(.54+.32*ao+.16*light),max(band,trace*.75)*gate);
 color+=vec3((rand(gl_FragCoord.xy)-.5)*.034+fine*.023);
 gl_FragColor=vec4(clamp(color,.013,1.),1.);
}`;var w=o(5883);function v({index:e,active:t,paused:o,show:s,lost:g}){let b=(0,r.useRef)(null),y=(0,r.useRef)(null),M=(0,r.useEffectEvent)(s),z=(0,r.useEffectEvent)(g);return(0,r.useEffect)(()=>{let t=function(e,t,o,a){let r,s,v,g,b,y,M,z,A=e.clientWidth<470||navigator.hardwareConcurrency<4,E=e.getContext("webgl2",{alpha:!0,antialias:!A,powerPreference:"low-power"}),k=new n.B69,F=new n.ubm(24,1,1,50);F.position.z=21,F.updateMatrixWorld();let S=function(e=0,t=336,o=72){let a=new n.O9p(...p[e]);function r(t){let o=2.18+.34*l(4*t);return(0===e?m(1.04*(i(t)+2*i(2*t)),l(t)-2*l(2*t),-1.21*i(3*t)):1===e?m(2.64*l(t),2.64*i(t),1.28*i(3*t)):m(o*l(t)*1.1,o*i(t),1.46*i(2*t))).applyEuler(a)}let s=[],h=[],x=[],w=[],v=Array.from({length:56},(e,t)=>r(t*u/56));for(let a=0;a<=t;a++){let n=a/t,m=n*u,p=r(m),g=r(m-.01),b=r(m+.01),y=b.clone().sub(g).normalize(),M=b.add(g).addScaledVector(p,-2),z=y.clone().cross(M).normalize(),A=z.clone().cross(y),E=[.6*i(3*m+.36)+.15,2*m+.4,m+.25*i(4*m)][e],k=[.86+.08*i(3*m),1.08,1.05][e],F=[.63,.44,.72][e],S=[.61,.42,.55][e],B=A.clone().multiplyScalar(l(E)).addScaledVector(z,i(E)),Y=z.clone().multiplyScalar(l(E)).addScaledVector(A,-i(E));for(let e=0;e<=o;e++){let r=u*e/o,m=l(r),g=i(r),b=p.clone().addScaledVector(B,k*d(m)*c(f(m),S)).addScaledVector(Y,F*d(g)*c(f(g),S)),y=b.clone().sub(p).normalize(),M=0;for(let e of v){let t=e.x-b.x,o=e.y-b.y,a=e.z-b.z,r=t*y.x+o*y.y+a*y.z,n=t*t+o*o+a*a;r>0&&(M+=r/(.2+n*n))}w.push(Math.exp(-(.49*M))),s.push(b.x,b.y,b.z),h.push(n,e/o);let z=a*(o+1)+e;a<t&&e<o&&x.push(z,z+1,z+o+1,z+1,z+o+2,z+o+1)}}let g=new n.LoY;g.setIndex(x),g.setAttribute("position",new n.qtW(s,3)),g.setAttribute("uv",new n.qtW(h,2)),g.setAttribute("occlusion",new n.qtW(w,1)),g.computeVertexNormals();let b=g.getAttribute("normal");function y(e,t){let o=new n.Pq0().fromBufferAttribute(b,e).add(new n.Pq0().fromBufferAttribute(b,t)).normalize();b.setXYZ(e,o.x,o.y,o.z),b.setXYZ(t,o.x,o.y,o.z)}for(let e=0;e<=t;e++)y(e*(o+1),e*(o+1)+o);for(let e=0;e<=o;e++)y(e,t*(o+1)+e);g.center();let M=g.boundingBox.getSize(new n.Pq0),z=7.16/Math.max(M.x,M.y);return g.scale(z,z,z),g}(t,E?A?210:300:120,E?A?48:64:28),B=E?(r=new w.WebGLRenderer({canvas:e,context:E,alpha:!0,antialias:!0}),s=new n.Z58,v=function(e=0){return new n.BKk({uniforms:{time:{value:0},style:{value:e}},vertexShader:h,fragmentShader:x,side:n.$EB})}(t),(g=new n.eaF(S,v)).matrixAutoUpdate=!1,(b=new n.YJl).rotation.set(1.19,0,-.53,"ZXY"),y=new n.eaF(new n.O3Y(3.97,.007,5,180),new n.V9B({color:0xc8ee98,transparent:!0,opacity:.44})),M=new n.eaF(new n.O3Y(3.97,.014,6,42,.47),new n.V9B({color:0xcfff4a})),(z=new n.eaF(new n.Gu$(.071,20,12),new n.V9B({color:0xd7ff58}))).position.set(3.539526104135456,1.7979585529549011,0),M.add(z),b.add(y,M),s.add(g,b),{size:e=>r.setSize(e,e,!1),draw(e,t){g.matrix.copy(e),g.matrixWorldNeedsUpdate=!0,v.uniforms.time.value=t,b.rotation.z=-.53+.28*Math.sin(.37*t),M.rotation.z=1.28*t,r.render(s,F)},dispose(){for(let e of[y,M,z])e.geometry.dispose(),e.material.dispose();v.dispose(),r.dispose()}}):function(e,t,o){let a=e.getContext("2d",{alpha:!0}),r=t.getAttribute("position"),i=t.getAttribute("normal"),l=t.getAttribute("uv"),s=t.getAttribute("occlusion"),c=t.index.array,f=new Float32Array(6*r.count),d=new Uint8ClampedArray(65536),u=new n.Pq0,m=new n.kn4,p=e=>Math.exp(-e*e);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let o=t/127.5-1,a=e/127.5-1,r=Math.sqrt(Math.max(0,1-o*o-a*a)),n=2*r*(.89*a-.32*o+.3*r)-.3,i=2*r*(.98*o+.2*r)-.2;d[256*e+t]=22+210*p((n-.72)/.23)+166*p((n+.44)/.11)+95*p((i+.72)/.24)+200*p((i-.77)/.14)+110*Math.pow(1-r,3)}let h=0,x,w;return{size:function(t){t!==h&&(h=e.width=e.height=t,x=new Float32Array(t*t),w=a.createImageData(t,t))},draw:function(e){if(!h)return;m.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse).multiply(e);let t=w.data;t.fill(0),x.fill(1/0);for(let t=0;t<r.count;t++){let o=6*t;u.fromBufferAttribute(r,t).applyMatrix4(m),f[o]=(1+u.x)*h/2,f[o+1]=(1-u.y)*h/2,f[o+2]=u.z,u.fromBufferAttribute(i,t).transformDirection(e),f[o+3]=(1+u.x)*127.5,f[o+4]=(1+u.y)*127.5,f[o+5]=l.getY(t)}for(let e=0;e<c.length;e+=3){let o=6*c[e],a=6*c[e+1],r=6*c[e+2],n=f[o],i=f[o+1],l=f[a],u=f[a+1],m=f[r],p=f[r+1],w=(u-p)*(n-m)+(m-l)*(i-p);if(1e-4>Math.abs(w))continue;let v=Math.max(0,Math.ceil(Math.min(n,l,m))),g=Math.min(h-1,Math.max(n,l,m)),b=Math.max(0,Math.ceil(Math.min(i,u,p))),y=Math.min(h-1,Math.max(i,u,p)),M=.24+.76*s.getX(c[e]);for(let e=b;e<=y;e++)for(let s=v;s<=g;s++){let c=((u-p)*(s-m)+(m-l)*(e-p))/w,v=((p-i)*(s-m)+(n-m)*(e-p))/w,g=1-c-v;if(c<0||v<0||g<0)continue;let b=c*f[o+2]+v*f[a+2]+g*f[r+2],y=e*h+s;if(b>=x[y])continue;x[y]=b;let z=f[o+3]*c+f[a+3]*v+f[r+3]*g|0,A=f[o+4]*c+f[a+4]*v+f[r+4]*g|0,E=f[o+5]*c+f[a+5]*v+f[r+5]*g,k=.018>Math.abs((E+.07)*3%1-.5),F=d[256*A+z]*M*(28*E%1<.12?.53:1);t[4*y]=k?202*M:.94*F,t[4*y+1]=k?255*M:.97*F,t[4*y+2]=k?55*M:F+3,t[4*y+3]=255}}a.putImageData(w,0,0)},dispose(){e.width=0}}}(e,S,F);e.dataset.renderer=E?"webgl":"software";let Y=S.getAttribute("position"),L=new n.kn4,q=new n.Pq0,C=new AbortController,P={signal:C.signal},W=!1,R=!1,V=!0,X=0,I=0,N=0,j=-1,D=0,_=0,H=0,U=0,Z=0,O=0,G=0,$=0,J=0,K=0,T=0,Q=0,ee=0,et=0,eo=0,ea=0,er=0,en=n.cj9.clamp,ei=()=>{W&&!X&&(X=requestAnimationFrame(el))};function el(e){if(X=0,!W)return;if(!V&&!R&&e-I<(E?1e3/(A?40:65):1e3/26))return void ei();let t=Math.min((e-I)/1e3,.09)||.016;I=e,!R&&j<0&&(N+=t,eo+=t*(.34+.075*Math.cos(.95*N)),U+=G*t,Z+=$*t,G*=Math.exp(-4.2*t),$*=Math.exp(-5*t),ea=.29*Math.sin(.76*N)+.38*ee+.72*et,er=.18*Math.sin(.54*N)-.25*et);let a=j<0?8:28;D=n.cj9.damp(D,U+eo+(R?0:.52*Q+1.25*et),a,t),_=n.cj9.damp(_,Z+ea,a,t),H=n.cj9.damp(H,O+er,a,t),k.rotation.set(_,D,H,"YXZ"),function(){L.makeRotationFromEuler(k.rotation);let e=1/0,t=-1/0,o=-1/0,a=1/0;for(let r=0;r<Y.count;r+=13){q.fromBufferAttribute(Y,r).applyMatrix4(L);let n=21/(21-q.z);e=Math.min(e,q.x*n),t=Math.max(t,q.x*n),a=Math.min(a,q.y*n),o=Math.max(o,q.y*n)}let r=Math.min(1.06,7.14/Math.max(t-e,o-a));k.scale.setScalar(r),k.position.set(-r*(t+e)/2,-r*(o+a)/2+.072*Math.sin(1.3*N),0),k.updateMatrix()}(),B.draw(k.matrix,N),V&&(V=!1,o()),R||ei()}function es(){let t=e.clientWidth;t&&(B.size(Math.min(E?A?580:1024:420,Math.round(t*Math.min(devicePixelRatio,1.55)))),ei())}let ec=new ResizeObserver(es);function ef(){if(!W||R)return;let t=e.getBoundingClientRect();et=en((Math.min(.51*innerHeight,.77*t.height)-t.top-t.height/2)/Math.max(.8*innerHeight,400),0,1)}function ed(e,t){U+=e,Z+=t,R&&(D+=e,_+=t,ei())}return ec.observe(e),es(),window.addEventListener("pointermove",function(e){-1===j&&!R&&W&&"touch"!==e.pointerType&&(Q=en(e.clientX/innerWidth*2-1,-1,1),ee=en(e.clientY/innerHeight*2-1,-1,1))},P),window.addEventListener("scroll",ef,{passive:!0,...P}),document.documentElement.addEventListener("pointerleave",()=>{Q=ee=0},P),e.addEventListener("pointerdown",t=>{t.isPrimary&&0===t.button&&(j=t.pointerId,e.setPointerCapture(j),J=t.clientX,K=t.clientY,T=t.timeStamp,G=$=0)},P),e.addEventListener("pointermove",t=>{if(t.pointerId!==j)return;let o=5.5/e.clientWidth,a=(t.clientX-J)*o,r=(t.clientY-K)*o,n=Math.max(.012,(t.timeStamp-T)/1e3);G=en(a/n,-5,5),$=en(r/n,-4,4),ed(a,r),J=t.clientX,K=t.clientY,T=t.timeStamp},P),e.addEventListener("lostpointercapture",e=>{e.pointerId===j&&(j=-1,(R||e.timeStamp-T>90)&&(G=$=0))},P),e.addEventListener("keydown",e=>{["ArrowRight","ArrowLeft","ArrowDown","ArrowUp","Home"].includes(e.key)&&(e.preventDefault(),"Home"===e.key?(Z=U=D=_=H=eo=ea=er=N=G=$=Q=ee=0,ei()):ed("ArrowLeft"===e.key?-.42:.42*("ArrowRight"===e.key),"ArrowUp"===e.key?-.35:.35*("ArrowDown"===e.key)))},P),e.addEventListener("webglcontextlost",a,P),{play(e,t){W=e,t&&!R&&(U=D-eo,Z=_-ea,O=H-er,G=$=Q=ee=0),R=t,cancelAnimationFrame(X),X=0,I=performance.now(),ef(),ei()},dispose(){W=!1,cancelAnimationFrame(X),C.abort(),ec.disconnect(),B.dispose(),S.dispose()}}}(b.current,e,()=>M(),()=>z());return y.current=t,()=>{t.dispose(),y.current=null}},[e]),(0,r.useEffect)(()=>{y.current?.play(t,o)},[e,t,o]),(0,a.jsx)("canvas",{ref:b,role:"group","aria-label":"Rotate sculpture. Drag or use the arrow keys. Home resets the view.",tabIndex:0},e)}}}]);