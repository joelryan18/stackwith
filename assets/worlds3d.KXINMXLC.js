import{b as Fo,c as Ne,d as bt,e as Xt,f as No,g as Uo,h as Lo}from"./atlas-core.NRKSZT7O.js";import{A as Qe,Aa as po,B as to,Ba as mo,C as ao,D as oo,E as so,Ea as vo,Ha as go,Ia as xo,Ja as Eo,K as pt,Ka as Bt,L as ro,M as io,Ma as Mo,N as qe,Na as Ke,O as de,Oa as To,P as no,Pa as Wt,Qa as jt,Ra as Qt,S as Xe,Sa as yo,Ta as vt,U as Z,Ua as me,Va as bo,Wa as wo,X as xa,Xa as So,Ya as Ro,Z as Oe,Za as Co,_ as te,_a as Po,a as ja,aa as zt,ba as mt,c as Qa,d as dt,da as Dt,e as Le,ea as Ze,eb as Ao,f as At,fa as ke,fb as Ma,g as qa,ga as Ye,gb as Do,h as pa,ha as Ge,hb as Io,i as ma,ia as we,j as Xa,ja as lo,jb as Ho,k as Za,ka as yt,kb as It,l as Ya,m as Ka,n as $a,na as co,o as Vt,oa as Ce,ob as _o,p as Ja,pa as uo,q as va,qa as ho,qb as qt,t as ga,va as fo,ya as he,z as eo,za as Ea}from"./atlas-core.JLHB7GI5.js";var Ta=new WeakMap,Zt=class extends Ao{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,a,o){let s=new Ma(this.manager);s.setPath(this.path),s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,r=>{this.parse(r,t,o)},a,o)}parse(e,t,a=()=>{}){this.decodeDracoFile(e,t,null,null,pt).catch(a)}decodeDracoFile(e,t,a,o,s=ro,r=()=>{}){let n={attributeIDs:a||this.defaultAttributeIDs,attributeTypes:o||this.defaultAttributeTypes,useUniqueIDs:!!a,vertexColorSpace:s};return this.decodeGeometry(e,n).then(t).catch(r)}decodeGeometry(e,t){let a=JSON.stringify(t);if(Ta.has(e)){let l=Ta.get(e);if(l.key===a)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let o,s=this.workerNextTaskID++,r=e.byteLength,n=this._getWorker(s,r).then(l=>(o=l,new Promise((m,y)=>{o._callbacks[s]={resolve:m,reject:y},o.postMessage({type:"decode",id:s,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return n.catch(()=>!0).then(()=>{o&&s&&this._releaseTask(o,s)}),Ta.set(e,{key:a,promise:n}),n}_createGeometry(e){let t=new Ze;e.index&&t.setIndex(new mt(e.index.array,1));for(let a=0;a<e.attributes.length;a++){let o=e.attributes[a],s=o.name,r=o.array,n=o.itemSize,l=new mt(r,n);s==="color"&&(this._assignVertexColorSpace(l,o.vertexColorSpace),l.normalized=!(r instanceof Float32Array)),t.setAttribute(s,l)}return t}_assignVertexColorSpace(e,t){if(t!==pt)return;let a=new te;for(let o=0,s=e.count;o<s;o++)a.fromBufferAttribute(e,o).convertSRGBToLinear(),e.setXYZ(o,a.r,a.g,a.b)}_loadLibrary(e,t){let a=new Ma(this.manager);return a.setPath(this.decoderPath),a.setResponseType(t),a.setWithCredentials(this.withCredentials),new Promise((o,s)=>{a.load(e,o,void 0,s)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(a=>{let o=a[0];e||(this.decoderConfig.wasmBinary=a[1]);let s=ns.toString(),r=["/* draco decoder */",o,"","/* worker */",s.substring(s.indexOf("{")+1,s.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([r]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let o=new Worker(this.workerSourceURL);o._callbacks={},o._taskCosts={},o._taskLoad=0,o.postMessage({type:"init",decoderConfig:this.decoderConfig}),o.onmessage=function(s){let r=s.data;switch(r.type){case"decode":o._callbacks[r.id].resolve(r);break;case"error":o._callbacks[r.id].reject(r);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+r.type+'"')}},this.workerPool.push(o)}else this.workerPool.sort(function(o,s){return o._taskLoad>s._taskLoad?-1:1});let a=this.workerPool[this.workerPool.length-1];return a._taskCosts[e]=t,a._taskLoad+=t,a})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function ns(){let u,e;onmessage=function(r){let n=r.data;switch(n.type){case"init":u=n.decoderConfig,e=new Promise(function(y){u.onModuleLoaded=function(w){y({draco:w})},DracoDecoderModule(u)});break;case"decode":let l=n.buffer,m=n.taskConfig;e.then(y=>{let w=y.draco,E=new w.Decoder;try{let S=t(w,E,new Int8Array(l),m),L=S.attributes.map(R=>R.array.buffer);S.index&&L.push(S.index.array.buffer),self.postMessage({type:"decode",id:n.id,geometry:S},L)}catch(S){console.error(S),self.postMessage({type:"error",id:n.id,error:S.message})}finally{w.destroy(E)}});break}};function t(r,n,l,m){let y=m.attributeIDs,w=m.attributeTypes,E,S,L=n.GetEncodedGeometryType(l);if(L===r.TRIANGULAR_MESH)E=new r.Mesh,S=n.DecodeArrayToMesh(l,l.byteLength,E);else if(L===r.POINT_CLOUD)E=new r.PointCloud,S=n.DecodeArrayToPointCloud(l,l.byteLength,E);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!S.ok()||E.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+S.error_msg());let R={index:null,attributes:[]};for(let se in y){let O=self[w[se]],F,G;if(m.useUniqueIDs)G=y[se],F=n.GetAttributeByUniqueId(E,G);else{if(G=n.GetAttributeId(E,r[y[se]]),G===-1)continue;F=n.GetAttribute(E,G)}let V=o(r,n,E,se,O,F);se==="color"&&(V.vertexColorSpace=m.vertexColorSpace),R.attributes.push(V)}return L===r.TRIANGULAR_MESH&&(R.index=a(r,n,E)),r.destroy(E),R}function a(r,n,l){let y=l.num_faces()*3,w=y*4,E=r._malloc(w);n.GetTrianglesUInt32Array(l,w,E);let S=new Uint32Array(r.HEAPF32.buffer,E,y).slice();return r._free(E),{array:S,itemSize:1}}function o(r,n,l,m,y,w){let E=w.num_components(),L=l.num_points()*E,R=L*y.BYTES_PER_ELEMENT,se=s(r,y),O=r._malloc(R);n.GetAttributeDataArrayForAllPoints(l,w,se,R,O);let F=new y(r.HEAPF32.buffer,O,L).slice();return r._free(O),{name:m,array:F,itemSize:E}}function s(r,n){switch(n){case Float32Array:return r.DT_FLOAT32;case Int8Array:return r.DT_INT8;case Int16Array:return r.DT_INT16;case Int32Array:return r.DT_INT32;case Uint8Array:return r.DT_UINT8;case Uint16Array:return r.DT_UINT16;case Uint32Array:return r.DT_UINT32}}}var st={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ht=class extends Ne{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,a){let o=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,n;this.inverse?(r=0,n=1):(r=1,n=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(o.REPLACE,o.REPLACE,o.REPLACE),s.buffers.stencil.setFunc(o.ALWAYS,r,4294967295),s.buffers.stencil.setClear(n),s.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(o.EQUAL,1,4294967295),s.buffers.stencil.setOp(o.KEEP,o.KEEP,o.KEEP),s.buffers.stencil.setLocked(!0)}},Yt=class extends Ne{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Kt=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let a=e.getSize(new de);this._width=a.width,this._height=a.height,t=new Xe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qe}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xt(st),this.copyPass.material.blending=Le,this.clock=new _o}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),a=!1;for(let o=0,s=this.passes.length;o<s;o++){let r=this.passes[o];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(o),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),r.needsSwap){if(a){let n=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}Ht!==void 0&&(r instanceof Ht?a=!0:r instanceof Yt&&(a=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let a=this._width*this._pixelRatio,o=this._height*this._pixelRatio;this.renderTarget1.setSize(a,o),this.renderTarget2.setSize(a,o);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(a,o)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var $t=class extends Ne{constructor(e,t,a=null,o=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=a,this.clearColor=o,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new te}render(e,t,a){let o=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=o}};var Jt=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,a){return e[0]*t+e[1]*a}dot3(e,t,a,o){return e[0]*t+e[1]*a+e[2]*o}dot4(e,t,a,o,s){return e[0]*t+e[1]*a+e[2]*o+e[3]*s}noise(e,t){let a,o,s,r=.5*(Math.sqrt(3)-1),n=(e+t)*r,l=Math.floor(e+n),m=Math.floor(t+n),y=(3-Math.sqrt(3))/6,w=(l+m)*y,E=l-w,S=m-w,L=e-E,R=t-S,se,O;L>R?(se=1,O=0):(se=0,O=1);let F=L-se+y,G=R-O+y,V=L-1+2*y,ie=R-1+2*y,ae=l&255,X=m&255,ne=this.perm[ae+this.perm[X]]%12,A=this.perm[ae+se+this.perm[X+O]]%12,C=this.perm[ae+1+this.perm[X+1]]%12,D=.5-L*L-R*R;D<0?a=0:(D*=D,a=D*D*this.dot(this.grad3[ne],L,R));let H=.5-F*F-G*G;H<0?o=0:(H*=H,o=H*H*this.dot(this.grad3[A],F,G));let v=.5-V*V-ie*ie;return v<0?s=0:(v*=v,s=v*v*this.dot(this.grad3[C],V,ie)),70*(a+o+s)}noise3d(e,t,a){let o,s,r,n,m=(e+t+a)*.3333333333333333,y=Math.floor(e+m),w=Math.floor(t+m),E=Math.floor(a+m),S=1/6,L=(y+w+E)*S,R=y-L,se=w-L,O=E-L,F=e-R,G=t-se,V=a-O,ie,ae,X,ne,A,C;F>=G?G>=V?(ie=1,ae=0,X=0,ne=1,A=1,C=0):F>=V?(ie=1,ae=0,X=0,ne=1,A=0,C=1):(ie=0,ae=0,X=1,ne=1,A=0,C=1):G<V?(ie=0,ae=0,X=1,ne=0,A=1,C=1):F<V?(ie=0,ae=1,X=0,ne=0,A=1,C=1):(ie=0,ae=1,X=0,ne=1,A=1,C=0);let D=F-ie+S,H=G-ae+S,v=V-X+S,N=F-ne+2*S,I=G-A+2*S,k=V-C+2*S,j=F-1+3*S,re=G-1+3*S,z=V-1+3*S,le=y&255,d=w&255,B=E&255,ce=this.perm[le+this.perm[d+this.perm[B]]]%12,ue=this.perm[le+ie+this.perm[d+ae+this.perm[B+X]]]%12,U=this.perm[le+ne+this.perm[d+A+this.perm[B+C]]]%12,ve=this.perm[le+1+this.perm[d+1+this.perm[B+1]]]%12,ge=.6-F*F-G*G-V*V;ge<0?o=0:(ge*=ge,o=ge*ge*this.dot3(this.grad3[ce],F,G,V));let pe=.6-D*D-H*H-v*v;pe<0?s=0:(pe*=pe,s=pe*pe*this.dot3(this.grad3[ue],D,H,v));let ye=.6-N*N-I*I-k*k;ye<0?r=0:(ye*=ye,r=ye*ye*this.dot3(this.grad3[U],N,I,k));let Y=.6-j*j-re*re-z*z;return Y<0?n=0:(Y*=Y,n=Y*Y*this.dot3(this.grad3[ve],j,re,z)),32*(o+s+r+n)}noise4d(e,t,a,o){let s=this.grad4,r=this.simplex,n=this.perm,l=(Math.sqrt(5)-1)/4,m=(5-Math.sqrt(5))/20,y,w,E,S,L,R=(e+t+a+o)*l,se=Math.floor(e+R),O=Math.floor(t+R),F=Math.floor(a+R),G=Math.floor(o+R),V=(se+O+F+G)*m,ie=se-V,ae=O-V,X=F-V,ne=G-V,A=e-ie,C=t-ae,D=a-X,H=o-ne,v=A>C?32:0,N=A>D?16:0,I=C>D?8:0,k=A>H?4:0,j=C>H?2:0,re=D>H?1:0,z=v+N+I+k+j+re,le=r[z][0]>=3?1:0,d=r[z][1]>=3?1:0,B=r[z][2]>=3?1:0,ce=r[z][3]>=3?1:0,ue=r[z][0]>=2?1:0,U=r[z][1]>=2?1:0,ve=r[z][2]>=2?1:0,ge=r[z][3]>=2?1:0,pe=r[z][0]>=1?1:0,ye=r[z][1]>=1?1:0,Y=r[z][2]>=1?1:0,h=r[z][3]>=1?1:0,i=A-le+m,f=C-d+m,p=D-B+m,g=H-ce+m,T=A-ue+2*m,M=C-U+2*m,P=D-ve+2*m,$=H-ge+2*m,J=A-pe+3*m,K=C-ye+3*m,oe=D-Y+3*m,xe=H-h+3*m,be=A-1+4*m,ze=C-1+4*m,De=D-1+4*m,St=H-1+4*m,it=se&255,nt=O&255,lt=F&255,ct=G&255,Lt=n[it+n[nt+n[lt+n[ct]]]]%32,ut=n[it+le+n[nt+d+n[lt+B+n[ct+ce]]]]%32,Ot=n[it+ue+n[nt+U+n[lt+ve+n[ct+ge]]]]%32,kt=n[it+pe+n[nt+ye+n[lt+Y+n[ct+h]]]]%32,Gt=n[it+1+n[nt+1+n[lt+1+n[ct+1]]]]%32,Be=.6-A*A-C*C-D*D-H*H;Be<0?y=0:(Be*=Be,y=Be*Be*this.dot4(s[Lt],A,C,D,H));let Pe=.6-i*i-f*f-p*p-g*g;Pe<0?w=0:(Pe*=Pe,w=Pe*Pe*this.dot4(s[ut],i,f,p,g));let ht=.6-T*T-M*M-P*P-$*$;ht<0?E=0:(ht*=ht,E=ht*ht*this.dot4(s[Ot],T,M,P,$));let We=.6-J*J-K*K-oe*oe-xe*xe;We<0?S=0:(We*=We,S=We*We*this.dot4(s[kt],J,K,oe,xe));let et=.6-be*be-ze*ze-De*De-St*St;return et<0?L=0:(et*=et,L=et*et*this.dot4(s[Gt],be,ze,De,St)),27*(y+w+E+S+L)}};var _t={name:"SSAOShader",defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new de},cameraProjectionMatrix:{value:new xa},cameraInverseProjectionMatrix:{value:new xa},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;

		uniform vec3 kernel[ KERNEL_SIZE ];

		uniform vec2 resolution;

		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraInverseProjectionMatrix;

		uniform float kernelRadius;
		uniform float minDistance; // avoid artifacts caused by neighbour fragments with minimal depth difference
		uniform float maxDistance; // avoid the influence of fragments which are too far away

		varying vec2 vUv;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {

			return texture2D( tDepth, screenPosition ).x;

		}

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		float getViewZ( const in float depth ) {

			#if PERSPECTIVE_CAMERA == 1

				return perspectiveDepthToViewZ( depth, cameraNear, cameraFar );

			#else

				return orthographicDepthToViewZ( depth, cameraNear, cameraFar );

			#endif

		}

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth, const in float viewZ ) {

			float clipW = cameraProjectionMatrix[2][3] * viewZ + cameraProjectionMatrix[3][3];

			vec4 clipPosition = vec4( ( vec3( screenPosition, depth ) - 0.5 ) * 2.0, 1.0 );

			clipPosition *= clipW; // unprojection.

			return ( cameraInverseProjectionMatrix * clipPosition ).xyz;

		}

		vec3 getViewNormal( const in vec2 screenPosition ) {

			return unpackRGBToNormal( texture2D( tNormal, screenPosition ).xyz );

		}

		void main() {

			float depth = getDepth( vUv );

			if ( depth == 1.0 ) {

				gl_FragColor = vec4( 1.0 ); // don't influence background
				
			} else {

				float viewZ = getViewZ( depth );

				vec3 viewPosition = getViewPosition( vUv, depth, viewZ );
				vec3 viewNormal = getViewNormal( vUv );

				vec2 noiseScale = vec2( resolution.x / 4.0, resolution.y / 4.0 );
				vec3 random = vec3( texture2D( tNoise, vUv * noiseScale ).r );

				// compute matrix used to reorient a kernel vector

				vec3 tangent = normalize( random - viewNormal * dot( random, viewNormal ) );
				vec3 bitangent = cross( viewNormal, tangent );
				mat3 kernelMatrix = mat3( tangent, bitangent, viewNormal );

				float occlusion = 0.0;

				for ( int i = 0; i < KERNEL_SIZE; i ++ ) {

					vec3 sampleVector = kernelMatrix * kernel[ i ]; // reorient sample vector in view space
					vec3 samplePoint = viewPosition + ( sampleVector * kernelRadius ); // calculate sample point

					vec4 samplePointNDC = cameraProjectionMatrix * vec4( samplePoint, 1.0 ); // project point and calculate NDC
					samplePointNDC /= samplePointNDC.w;

					vec2 samplePointUv = samplePointNDC.xy * 0.5 + 0.5; // compute uv coordinates

					float realDepth = getLinearDepth( samplePointUv ); // get linear depth from depth texture
					float sampleDepth = viewZToOrthographicDepth( samplePoint.z, cameraNear, cameraFar ); // compute linear depth of the sample view Z value
					float delta = sampleDepth - realDepth;

					if ( delta > minDistance && delta < maxDistance ) { // if fragment is before sample point, increase occlusion

						occlusion += 1.0;

					}

				}

				occlusion = clamp( occlusion / float( KERNEL_SIZE ), 0.0, 1.0 );

				gl_FragColor = vec4( vec3( 1.0 - occlusion ), 1.0 );

			}

		}`},Ft={name:"SSAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDepth;

		uniform float cameraNear;
		uniform float cameraFar;

		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		void main() {

			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Nt={name:"SSAOBlurShader",uniforms:{tDiffuse:{value:null},resolution:{value:new de}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDiffuse;

		uniform vec2 resolution;

		varying vec2 vUv;

		void main() {

			vec2 texelSize = ( 1.0 / resolution );
			float result = 0.0;

			for ( int i = - 2; i <= 2; i ++ ) {

				for ( int j = - 2; j <= 2; j ++ ) {

					vec2 offset = ( vec2( float( i ), float( j ) ) ) * texelSize;
					result += texture2D( tDiffuse, vUv + offset ).r;

				}

			}

			gl_FragColor = vec4( vec3( result / ( 5.0 * 5.0 ) ), 1.0 );

		}`};var Ut=class u extends Ne{constructor(e,t,a,o,s=32){super(),this.width=a!==void 0?a:512,this.height=o!==void 0?o:512,this.clear=!0,this.camera=t,this.scene=e,this.kernelRadius=8,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=new Map,this.generateSampleKernel(s),this.generateRandomKernelRotations();let r=new co;r.format=oo,r.type=to,this.normalRenderTarget=new Xe(this.width,this.height,{minFilter:ga,magFilter:ga,type:Qe,depthTexture:r}),this.ssaoRenderTarget=new Xe(this.width,this.height,{type:Qe}),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new we({defines:Object.assign({},_t.defines),uniforms:Ge.clone(_t.uniforms),vertexShader:_t.vertexShader,fragmentShader:_t.fragmentShader,blending:Le}),this.ssaoMaterial.defines.KERNEL_SIZE=s,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new Po,this.normalMaterial.blending=Le,this.blurMaterial=new we({defines:Object.assign({},Nt.defines),uniforms:Ge.clone(Nt.uniforms),vertexShader:Nt.vertexShader,fragmentShader:Nt.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new we({defines:Object.assign({},Ft.defines),uniforms:Ge.clone(Ft.uniforms),vertexShader:Ft.vertexShader,fragmentShader:Ft.fragmentShader,blending:Le}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new we({uniforms:Ge.clone(st.uniforms),vertexShader:st.vertexShader,fragmentShader:st.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Za,blendDst:ma,blendEquation:pa,blendSrcAlpha:Xa,blendDstAlpha:ma,blendEquationAlpha:pa}),this.fsQuad=new bt(null),this.originalClearColor=new te}dispose(){this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}render(e,t,a){switch(e.capabilities.isWebGL2===!1&&(this.noiseTexture.format=ao),this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this.renderPass(e,this.ssaoMaterial,this.ssaoRenderTarget),this.renderPass(e,this.blurMaterial,this.blurRenderTarget),this.output){case u.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=Le,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case u.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=Le,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case u.OUTPUT.Depth:this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case u.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Le,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case u.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=a.texture,this.copyMaterial.blending=Le,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=qa,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}renderPass(e,t,a,o,s){e.getClearColor(this.originalClearColor);let r=e.getClearAlpha(),n=e.autoClear;e.setRenderTarget(a),e.autoClear=!1,o!=null&&(e.setClearColor(o),e.setClearAlpha(s||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=n,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}renderOverride(e,t,a,o,s){e.getClearColor(this.originalClearColor);let r=e.getClearAlpha(),n=e.autoClear;e.setRenderTarget(a),e.autoClear=!1,o=t.clearColor||o,s=t.clearAlpha||s,o!=null&&(e.setClearColor(o),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=n,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}setSize(e,t){this.width=e,this.height=t,this.ssaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.blurRenderTarget.setSize(e,t),this.ssaoMaterial.uniforms.resolution.value.set(e,t),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(e,t)}generateSampleKernel(e){let t=this.kernel;for(let a=0;a<e;a++){let o=new Z;o.x=Math.random()*2-1,o.y=Math.random()*2-1,o.z=Math.random(),o.normalize();let s=a/e;s=qe.lerp(.1,1,s*s),o.multiplyScalar(s),t.push(o)}}generateRandomKernelRotations(){let a=new Jt,o=4*4,s=new Float32Array(o);for(let r=0;r<o;r++){let n=Math.random()*2-1,l=Math.random()*2-1,m=0;s[r]=a.noise3d(n,l,m)}this.noiseTexture=new fo(s,4,4,so,eo),this.noiseTexture.wrapS=va,this.noiseTexture.wrapT=va,this.noiseTexture.needsUpdate=!0}overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(a){t.set(a,a.visible),(a.isPoints||a.isLine)&&(a.visible=!1)})}restoreVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(a){let o=t.get(a);a.visible=o}),t.clear()}};Ut.OUTPUT={Default:0,SSAO:1,Blur:2,Depth:3,Normal:4};var Oo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ea=class extends Ne{constructor(){super();let e=Oo;this.uniforms=Ge.clone(e.uniforms),this.material=new So({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new bt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},no.getTransfer(this._outputColorSpace)===io&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ya?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ka?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$a?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Vt?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ja&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ko={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new de(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
		precision highp float;

		uniform sampler2D tDiffuse;

		uniform vec2 resolution;

		varying vec2 vUv;

		// FXAA 3.11 implementation by NVIDIA, ported to WebGL by Agost Biro (biro@archilogic.com)

		//----------------------------------------------------------------------------------
		// File:        es3-keplerFXAAassetsshaders/FXAA_DefaultES.frag
		// SDK Version: v3.00
		// Email:       gameworks@nvidia.com
		// Site:        http://developer.nvidia.com/
		//
		// Copyright (c) 2014-2015, NVIDIA CORPORATION. All rights reserved.
		//
		// Redistribution and use in source and binary forms, with or without
		// modification, are permitted provided that the following conditions
		// are met:
		//  * Redistributions of source code must retain the above copyright
		//    notice, this list of conditions and the following disclaimer.
		//  * Redistributions in binary form must reproduce the above copyright
		//    notice, this list of conditions and the following disclaimer in the
		//    documentation and/or other materials provided with the distribution.
		//  * Neither the name of NVIDIA CORPORATION nor the names of its
		//    contributors may be used to endorse or promote products derived
		//    from this software without specific prior written permission.
		//
		// THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS ''AS IS'' AND ANY
		// EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
		// IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
		// PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL THE COPYRIGHT OWNER OR
		// CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
		// EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
		// PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
		// PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY
		// OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
		// (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
		// OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
		//
		//----------------------------------------------------------------------------------

		#ifndef FXAA_DISCARD
			//
			// Only valid for PC OpenGL currently.
			// Probably will not work when FXAA_GREEN_AS_LUMA = 1.
			//
			// 1 = Use discard on pixels which don't need AA.
			//     For APIs which enable concurrent TEX+ROP from same surface.
			// 0 = Return unchanged color on pixels which don't need AA.
			//
			#define FXAA_DISCARD 0
		#endif

		/*--------------------------------------------------------------------------*/
		#define FxaaTexTop(t, p) texture2D(t, p, -100.0)
		#define FxaaTexOff(t, p, o, r) texture2D(t, p + (o * r), -100.0)
		/*--------------------------------------------------------------------------*/

		#define NUM_SAMPLES 5

		// assumes colors have premultipliedAlpha, so that the calculated color contrast is scaled by alpha
		float contrast( vec4 a, vec4 b ) {
			vec4 diff = abs( a - b );
			return max( max( max( diff.r, diff.g ), diff.b ), diff.a );
		}

		/*============================================================================

									FXAA3 QUALITY - PC

		============================================================================*/

		/*--------------------------------------------------------------------------*/
		vec4 FxaaPixelShader(
			vec2 posM,
			sampler2D tex,
			vec2 fxaaQualityRcpFrame,
			float fxaaQualityEdgeThreshold,
			float fxaaQualityinvEdgeThreshold
		) {
			vec4 rgbaM = FxaaTexTop(tex, posM);
			vec4 rgbaS = FxaaTexOff(tex, posM, vec2( 0.0, 1.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaE = FxaaTexOff(tex, posM, vec2( 1.0, 0.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaN = FxaaTexOff(tex, posM, vec2( 0.0,-1.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaW = FxaaTexOff(tex, posM, vec2(-1.0, 0.0), fxaaQualityRcpFrame.xy);
			// . S .
			// W M E
			// . N .

			bool earlyExit = max( max( max(
					contrast( rgbaM, rgbaN ),
					contrast( rgbaM, rgbaS ) ),
					contrast( rgbaM, rgbaE ) ),
					contrast( rgbaM, rgbaW ) )
					< fxaaQualityEdgeThreshold;
			// . 0 .
			// 0 0 0
			// . 0 .

			#if (FXAA_DISCARD == 1)
				if(earlyExit) FxaaDiscard;
			#else
				if(earlyExit) return rgbaM;
			#endif

			float contrastN = contrast( rgbaM, rgbaN );
			float contrastS = contrast( rgbaM, rgbaS );
			float contrastE = contrast( rgbaM, rgbaE );
			float contrastW = contrast( rgbaM, rgbaW );

			float relativeVContrast = ( contrastN + contrastS ) - ( contrastE + contrastW );
			relativeVContrast *= fxaaQualityinvEdgeThreshold;

			bool horzSpan = relativeVContrast > 0.;
			// . 1 .
			// 0 0 0
			// . 1 .

			// 45 deg edge detection and corners of objects, aka V/H contrast is too similar
			if( abs( relativeVContrast ) < .3 ) {
				// locate the edge
				vec2 dirToEdge;
				dirToEdge.x = contrastE > contrastW ? 1. : -1.;
				dirToEdge.y = contrastS > contrastN ? 1. : -1.;
				// . 2 .      . 1 .
				// 1 0 2  ~=  0 0 1
				// . 1 .      . 0 .

				// tap 2 pixels and see which ones are "outside" the edge, to
				// determine if the edge is vertical or horizontal

				vec4 rgbaAlongH = FxaaTexOff(tex, posM, vec2( dirToEdge.x, -dirToEdge.y ), fxaaQualityRcpFrame.xy);
				float matchAlongH = contrast( rgbaM, rgbaAlongH );
				// . 1 .
				// 0 0 1
				// . 0 H

				vec4 rgbaAlongV = FxaaTexOff(tex, posM, vec2( -dirToEdge.x, dirToEdge.y ), fxaaQualityRcpFrame.xy);
				float matchAlongV = contrast( rgbaM, rgbaAlongV );
				// V 1 .
				// 0 0 1
				// . 0 .

				relativeVContrast = matchAlongV - matchAlongH;
				relativeVContrast *= fxaaQualityinvEdgeThreshold;

				if( abs( relativeVContrast ) < .3 ) { // 45 deg edge
					// 1 1 .
					// 0 0 1
					// . 0 1

					// do a simple blur
					return mix(
						rgbaM,
						(rgbaN + rgbaS + rgbaE + rgbaW) * .25,
						.4
					);
				}

				horzSpan = relativeVContrast > 0.;
			}

			if(!horzSpan) rgbaN = rgbaW;
			if(!horzSpan) rgbaS = rgbaE;
			// . 0 .      1
			// 1 0 1  ->  0
			// . 0 .      1

			bool pairN = contrast( rgbaM, rgbaN ) > contrast( rgbaM, rgbaS );
			if(!pairN) rgbaN = rgbaS;

			vec2 offNP;
			offNP.x = (!horzSpan) ? 0.0 : fxaaQualityRcpFrame.x;
			offNP.y = ( horzSpan) ? 0.0 : fxaaQualityRcpFrame.y;

			bool doneN = false;
			bool doneP = false;

			float nDist = 0.;
			float pDist = 0.;

			vec2 posN = posM;
			vec2 posP = posM;

			int iterationsUsed = 0;
			int iterationsUsedN = 0;
			int iterationsUsedP = 0;
			for( int i = 0; i < NUM_SAMPLES; i++ ) {
				iterationsUsed = i;

				float increment = float(i + 1);

				if(!doneN) {
					nDist += increment;
					posN = posM + offNP * nDist;
					vec4 rgbaEndN = FxaaTexTop(tex, posN.xy);
					doneN = contrast( rgbaEndN, rgbaM ) > contrast( rgbaEndN, rgbaN );
					iterationsUsedN = i;
				}

				if(!doneP) {
					pDist += increment;
					posP = posM - offNP * pDist;
					vec4 rgbaEndP = FxaaTexTop(tex, posP.xy);
					doneP = contrast( rgbaEndP, rgbaM ) > contrast( rgbaEndP, rgbaN );
					iterationsUsedP = i;
				}

				if(doneN || doneP) break;
			}


			if ( !doneP && !doneN ) return rgbaM; // failed to find end of edge

			float dist = min(
				doneN ? float( iterationsUsedN ) / float( NUM_SAMPLES - 1 ) : 1.,
				doneP ? float( iterationsUsedP ) / float( NUM_SAMPLES - 1 ) : 1.
			);

			// hacky way of reduces blurriness of mostly diagonal edges
			// but reduces AA quality
			dist = pow(dist, .5);

			dist = 1. - dist;

			return mix(
				rgbaM,
				rgbaN,
				dist * .5
			);
		}

		void main() {
			const float edgeDetectionQuality = .2;
			const float invEdgeDetectionQuality = 1. / edgeDetectionQuality;

			gl_FragColor = FxaaPixelShader(
				vUv,
				tDiffuse,
				resolution,
				edgeDetectionQuality, // [0,1] contrast needed, otherwise early discard
				invEdgeDetectionQuality
			);

		}
	`};var Go={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new te(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var wt=class u extends Ne{constructor(e,t,a,o){super(),this.strength=t!==void 0?t:1,this.radius=a,this.threshold=o,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new te(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Xe(s,r,{type:Qe}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let w=0;w<this.nMips;w++){let E=new Xe(s,r,{type:Qe});E.texture.name="UnrealBloomPass.h"+w,E.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(E);let S=new Xe(s,r,{type:Qe});S.texture.name="UnrealBloomPass.v"+w,S.texture.generateMipmaps=!1,this.renderTargetsVertical.push(S),s=Math.round(s/2),r=Math.round(r/2)}let n=Go;this.highPassUniforms=Ge.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=o,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let w=0;w<this.nMips;w++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[w])),this.separableBlurMaterials[w].uniforms.invSize.value=new de(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let y=st;this.copyUniforms=Ge.clone(y.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:y.vertexShader,fragmentShader:y.fragmentShader,blending:At,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new te,this.oldClearAlpha=1,this.basic=new zt,this.fsQuad=new bt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let a=Math.round(e/2),o=Math.round(t/2);this.renderTargetBright.setSize(a,o);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(a,o),this.renderTargetsVertical[s].setSize(a,o),this.separableBlurMaterials[s].uniforms.invSize.value=new de(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2)}render(e,t,a,o,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=a.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let n=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[l].uniforms.direction.value=u.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=u.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),n=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){let t=[];for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(e*e))/e);return new we({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new we({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};wt.BlurDirectionX=new de(1,0);wt.BlurDirectionY=new de(0,1);function rt(u,e=.12){return u.onBeforeCompile=t=>{t.vertexShader=`varying vec3 vAtlasSurface;
`+t.vertexShader,t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAtlasSurface = position;`),t.fragmentShader=`
      varying vec3 vAtlasSurface;
      float atlasHash(vec3 p) {
        p = fract(p * .3183099 + vec3(.1, .2, .3));
        p *= 17.;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }
      float atlasNoise(vec3 p) {
        vec3 i = floor(p), f = fract(p);
        f = f * f * (3. - 2. * f);
        return mix(mix(mix(atlasHash(i), atlasHash(i + vec3(1,0,0)), f.x),
          mix(atlasHash(i + vec3(0,1,0)), atlasHash(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(atlasHash(i + vec3(0,0,1)), atlasHash(i + vec3(1,0,1)), f.x),
          mix(atlasHash(i + vec3(0,1,1)), atlasHash(i + vec3(1,1,1)), f.x), f.y), f.z);
      }
    `+t.fragmentShader,t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float atlasFootprint = length(fwidth(vAtlasSurface)) * 56.;
      float atlasGrain = mix(.5, atlasNoise(vAtlasSurface * 56.), 1. - smoothstep(.65, 1.8, atlasFootprint));
      float atlasVein = atlasNoise(vAtlasSurface * 3.2);
      float atlasStratum = sin(vAtlasSurface.y * 52. + atlasVein * 3.) * .5 + .5;
      diffuseColor.rgb *= 1. - ${e.toFixed(3)} * (.55 * atlasGrain + .3 * atlasVein + .15 * atlasStratum);
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor = clamp(roughnessFactor + (atlasGrain - .5) * .12, .08, 1.);
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      // Surface-gradient bump mapping keeps the grain attached to the stone
      // when the camera moves, instead of perturbing a screen-space axis.
      vec3 atlasDx = dFdx(-vViewPosition), atlasDy = dFdy(-vViewPosition);
      vec3 atlasRx = cross(atlasDy, normal), atlasRy = cross(normal, atlasDx);
      float atlasDet = dot(atlasDx, atlasRx);
      float atlasHeight = atlasGrain * .0035 + atlasVein * .007;
      vec3 atlasGradient = sign(atlasDet) * (dFdx(atlasHeight) * atlasRx + dFdy(atlasHeight) * atlasRy);
      normal = normalize(max(abs(atlasDet), .000001) * normal - atlasGradient);
    `)},u.customProgramCacheKey=()=>"atlas-stone-surface-2-"+e,u}function Ve(u,e=0){return u.onBeforeCompile=t=>{t.vertexShader=`varying vec3 vAtlasMetal;
`+t.vertexShader,t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAtlasMetal = position;`),t.fragmentShader=`varying vec3 vAtlasMetal;
`+t.fragmentShader,t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float atlasTarnish = smoothstep(.3, .78, sin(vAtlasMetal.x * 5. + sin(vAtlasMetal.z * 7.))
        * cos(vAtlasMetal.y * 8. - vAtlasMetal.z * 3.) * .5 + .5);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.63, .82, .76), atlasTarnish * ${e.toFixed(3)});
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      float machining = vAtlasMetal.y * 285. + sin(vAtlasMetal.x * 3.) * .7;
      float detail = 1. - smoothstep(.4, 1.5, fwidth(machining));
      float groove = sin(machining) * .5 + .5;
      roughnessFactor = clamp(roughnessFactor + (groove - .5) * .1 * detail + atlasTarnish * ${e.toFixed(3)} * .2, .08, .7);
    `)},u.customProgramCacheKey=()=>"atlas-brushed-metal-2-"+e,u}function ba(u,e){return u.onBeforeCompile=t=>{t.uniforms.uAtlasNight=e,t.vertexShader=`varying vec3 vAtlasMineral;
`+t.vertexShader,t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAtlasMineral = position;`),t.fragmentShader=`varying vec3 vAtlasMineral;
uniform float uAtlasNight;
`+t.fragmentShader,t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float mineralWave = vAtlasMineral.y * 45. + sin(vAtlasMineral.x * 12. + vAtlasMineral.z * 9.) * .8;
      float mineralFootprint = fwidth(mineralWave);
      float mineralLine = pow(.5 + .5 * sin(mineralWave), 18.) * (1. - smoothstep(.6, 2., mineralFootprint));
      float mineralCloud = sin(vAtlasMineral.x * 7. - vAtlasMineral.y * 4.)
        * sin(vAtlasMineral.z * 8. + vAtlasMineral.y * 5.) * .5 + .5;
      diffuseColor.rgb *= .91 + mineralCloud * .09;
    `).replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      totalEmissiveRadiance += vec3(.045, .22, .29) * (mineralLine * .8 + mineralCloud * .12) * uAtlasNight;
    `)},u.customProgramCacheKey=()=>"atlas-mineral-growth-1",u}function Vo({worlds:u,geo:e,mat:t,mesh:a,finishes:o,materials:s,random:r}){let n={value:0},l=new Oe,m=new te,y=[],w=e(new Mo(1,80)),E=e(new Ye(1,1,1)),S=rt(t({color:"#3f4b41",roughness:.88,envMapIntensity:.32}),.24),L=Ve(t({color:"#a79773",roughness:.3,metalness:.82,envMapIntensity:.85}),.14),R=t({color:"#e9c291",emissive:"#f6b96e",emissiveIntensity:.65,roughness:.35}),se=e(new Ke(.82,.4,1,5,1));u.forEach((i,f)=>{let g=new he(se,S,58);for(let J=0;J<58;J++){let K=J/58*Math.PI*2,oe=1.86+r()*.34,xe=.28+r()*.46;l.position.set(Math.cos(K)*oe,-.23-xe*.32,Math.sin(K)*oe),l.rotation.set((r()-.5)*.2,K,(r()-.5)*.16),l.scale.set(.19+r()*.17,xe,.25+r()*.16),l.updateMatrix(),g.setMatrixAt(J,l.matrix),g.setColorAt(J,m.setHSL(.25+r()*.1,.09,.46+r()*.2))}g.castShadow=g.receiveShadow=!0,i.add(g);let T=[2.64,2.52,2.71,2.58][f],M=a(i,e(new me(T,.014,6,160)),L,[0,-.145,0]);M.rotation.x=Math.PI/2,M.castShadow=!1;let P=t({color:"#e3c59b",emissive:"#d8ac72",emissiveIntensity:.6,transparent:!0,opacity:0,depthWrite:!1}),$=a(i,e(new me(T+.055,.018,6,144)),P,[0,-.1,0]);$.rotation.x=Math.PI/2,$.castShadow=!1,y.push($)});let O=t({color:"#497f79",metalness:.48,roughness:.14,clearcoat:1,clearcoatRoughness:.13,envMapIntensity:1.3},!0);O.onBeforeCompile=i=>{i.uniforms.uAtlasTime=n,i.vertexShader=`varying vec3 vPoolPosition;
`+i.vertexShader,i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPoolPosition = position;`),i.fragmentShader=`uniform float uAtlasTime;
varying vec3 vPoolPosition;
`+i.fragmentShader,i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 poolUv = vPoolPosition.xy * 9.;
      float poolWave = sin(poolUv.x + sin(poolUv.y * 1.2 + uAtlasTime * .22))
        * sin(poolUv.y - sin(poolUv.x * .8 - uAtlasTime * .17));
      float caustic = pow(1. - abs(poolWave), 16.);
      diffuseColor.rgb += vec3(.13, .21, .12) * caustic;
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      float ripple = length(vPoolPosition.xy + vec2(.25, -.2)) * 48. - uAtlasTime * 1.6;
      float waterHeight = sin(ripple) * .002 + poolWave * .004;
      vec3 waterDx = dFdx(-vViewPosition), waterDy = dFdy(-vViewPosition);
      vec3 waterRx = cross(waterDy, normal), waterRy = cross(normal, waterDx);
      float waterDet = dot(waterDx, waterRx);
      vec3 waterGradient = sign(waterDet) * (dFdx(waterHeight) * waterRx + dFdy(waterHeight) * waterRy);
      normal = normalize(max(abs(waterDet), .000001) * normal - waterGradient);
    `)},O.customProgramCacheKey=()=>"atlas-pool-caustic";let F=a(u[0],w,O,[-.28,.072,-1.15]);F.rotation.x=-Math.PI/2,F.scale.set(.45,.36,1),F.castShadow=!1;let G=a(u[0],e(new me(.46,.035,10,80)),o.Chalk,[-.28,.069,-1.15]);G.rotation.x=Math.PI/2,G.scale.y=.8;let V=e(new yt(.014,.075,1,3));V.translate(0,.0375,0);let ie=t({color:"#809660",roughness:.92,side:dt});ie.onBeforeCompile=i=>{i.uniforms.uAtlasTime=n,i.vertexShader=`uniform float uAtlasTime;
`+i.vertexShader,i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        transformed.x += sin(uAtlasTime * .85 + instanceMatrix[3].x * 3. + instanceMatrix[3].z * 2.) * position.y * .2;
      #endif
    `)},ie.customProgramCacheKey=()=>"atlas-grass";let ae=new he(V,ie,760),X=Array.from({length:9},(i,f)=>[.53+Math.sin(f)*.16,-.85-f*.13]);for(let i=0;i<ae.count;i++){let f=Math.PI+r()*Math.PI,p=1.15+r()*1.12,g=Math.cos(f)*p,T=Math.sin(f)*p,M=Math.hypot((g+.28)/.55,(T+1.15)/.45)<1,P=Math.abs(g+1.12)<.38,$=X.some(([K,oe])=>Math.abs(g-K)<.24&&Math.abs(T-oe)<.2);l.position.set(g,.045,T),l.rotation.set(0,r()*Math.PI,(r()-.5)*.18);let J=M||P||$?0:.65+r()*.85;l.scale.set(J,J,J),l.updateMatrix(),ae.setMatrixAt(i,l.matrix),ae.setColorAt(i,m.setHSL(.21+r()*.05,.23,.43+r()*.2))}ae.receiveShadow=!0,u[0].add(ae);let ne=[];u[1].traverse(i=>{i.isMesh&&i.material===o.Crystal&&ne.push(i)});let A=new Ea({color:"#c1e4df",transparent:!0,opacity:.24,depthWrite:!1});s.add(A),ne.forEach(i=>{let f=new mo(e(new To(i.geometry,28)),A);i.add(f)});let C=a(u[1],e(new Qt(.27,1)),o.Crystal,[1.1,1.6,.12]),D=a(u[1],e(new me(.47,.012,6,64)),L,[1.1,1.6,.12]);D.rotation.set(.5,.2,.25);let H=new he(E,R,44);for(let i=0;i<H.count;i++){let f=i/H.count*Math.PI*2;l.position.set(Math.cos(f)*2.61,.61,Math.sin(f)*2.61),l.rotation.set(0,-f,0),l.scale.set(.015,.045,.12),l.updateMatrix(),H.setMatrixAt(i,l.matrix)}u[2].add(H);let v=a(u[2],e(new me(1.44,.012,6,120)),L,[0,.086,0]);v.rotation.x=Math.PI/2,v.castShadow=!1,u[3].updateWorldMatrix(!0,!0);let N=new qt,I=new Z(0,-1,0),k=[],j=u[3].children.filter(i=>i.isMesh&&i.material===o.Porcelain);for(let i=-3;i<=3;i++)for(let f=-3;f<=3;f++){if(i*i+f*f>11||i<0&&f<0)continue;let p=i*.49,g=f*.49;N.set(new Z(p,4,g),I);let T=N.intersectObjects(j,!1)[0]?.point.y||0;for(let M=.21;M<T-.07;M+=.13)for(let P of[-1,1])r()>.45&&k.push([p+P*.165,M,g-.075,.008,.035,.065]),r()>.45&&k.push([p+.07,M,g+P*.175,.06,.035,.008])}let re=new he(E,R,k.length);k.forEach(([i,f,p,g,T,M],P)=>{l.position.set(i,f,p),l.rotation.set(0,0,0),l.scale.set(g,T,M),l.updateMatrix(),re.setMatrixAt(P,l.matrix)}),u[3].add(re);let z=e(new Ze);z.setAttribute("position",new Dt([0,.085,0,-.038,0,.022,0,-.085,0,0,.085,0,0,-.085,0,.038,0,.022],3)),z.computeVertexNormals();let le=t({color:"#e1b49a",roughness:.68,side:dt}),d=new he(z,le,28);d.frustumCulled=!1,u[0].add(d);let B=Array.from({length:d.count},()=>r()*Math.PI*2),ce=new Ce;ce.position.set(1.1,1.6,.12),u[1].add(ce);let ue=e(new yo(.13,0));for(let i=0;i<3;i++){let f=i/3*Math.PI*2,p=a(ce,ue,o.Crystal,[Math.cos(f)*.58,Math.sin(f)*.36,Math.sin(f)*.34]);p.rotation.set(.3,f,-.35),p.scale.set(.58,1.45,.58)}let U=new he(E,R,8);U.frustumCulled=!1,u[2].add(U);let ve=new Eo,ge=[[-1.64,.12,-.2],[-1.64,.12,1.12],[1.12,.12,1.12],[1.12,.12,-1.22],[-.88,.12,-1.22],[-.88,.12,-.2],[-1.64,.12,-.2]].map(i=>new Z(...i));for(let i=1;i<ge.length;i++)ve.add(new xo(ge[i-1],ge[i]));let pe=new Ea({color:"#bca889",transparent:!0,opacity:.36});s.add(pe);let ye=new po(e(new Ze().setFromPoints(ve.getPoints(96))),pe);u[3].add(ye);let Y=new he(E,R,14);Y.frustumCulled=!1,u[3].add(Y);let h=new Z;return{windows:k.length,update(i,f,p=[0,0,0,0],g=0){n.value=i,R.emissiveIntensity=.5+g*3.1,A.opacity=.18+g*.18,C.position.y=1.6+Math.sin(i*.55)*.06,C.rotation.set(i*.06,i*.11,.2),D.rotation.z=.25+i*.035,ce.rotation.set(.1,i*.14,-.12+Math.sin(i*.22)*.12),ce.scale.setScalar(1+p[1]*.2);for(let T=0;T<d.count;T++){let M=B[T],P=M+i*.13,$=.72+T%7*.21;l.position.set(Math.cos(P)*$,.45+T%5*.21+Math.sin(P*1.4+M)*.18,Math.sin(P)*$),l.rotation.set(P*.7,M+i*.27,Math.sin(i*.8+M)*.65),l.scale.setScalar(.34+p[0]*.38+T%3*.08),l.updateMatrix(),d.setMatrixAt(T,l.matrix)}d.instanceMatrix.needsUpdate=!0;for(let T=0;T<U.count;T++){let M=i*.24+T/U.count*Math.PI*2;l.position.set(Math.cos(M)*1.41,.12,Math.sin(M)*1.41),l.rotation.set(0,-M,0),l.scale.set(.026,.022+p[2]*.018,.1),l.updateMatrix(),U.setMatrixAt(T,l.matrix)}U.instanceMatrix.needsUpdate=!0;for(let T=0;T<Y.count;T++){let M=(i*.035+T/Y.count)%1;ve.getPoint(M,l.position),ve.getTangent(M,h),l.rotation.set(0,Math.atan2(h.x,h.z),0),l.scale.set(.025,.02+p[3]*.015,.08),l.updateMatrix(),Y.setMatrixAt(T,l.matrix)}Y.instanceMatrix.needsUpdate=!0,y.forEach((T,M)=>{T.material.opacity=M===f?.8:0,T.visible=M===f})}}}var wa=(u,e,t)=>1-Math.pow(1-qe.clamp((u-e)/(t-e),0,1),3);function zo({scene:u,root:e,geo:t,mat:a,materials:o}){let s={value:0},r={value:0},n={value:1},l={value:new te("#d97743")},m={value:new te("#245354")},y=new te("#245354"),w=new te("#254c73"),E=new te("#efac73"),S=new te("#92cbdc"),L=381,R=()=>(L=1664525*L+1013904223>>>0)/4294967296,se=h=>(o.add(h),h),O=new Ce;O.rotation.set(.16,-.34,-.22),e.add(O);let F=Ve(a({color:"#768589",metalness:.96,roughness:.28,envMapIntensity:1.5}),.08),G=a({color:"#24383c",metalness:.82,roughness:.33,envMapIntensity:1.3}),V=Ve(a({color:"#c26838",metalness:.8,roughness:.3,envMapIntensity:1.2}),.24),ie=a({color:"#f1d7b1",emissive:"#efac73",emissiveIntensity:1.75,roughness:.3}),ae=[],X=[],ne=(h,i,f=O)=>{let p=new ke(t(h),i);return f.add(p),p},A=new Wt;A.moveTo(6.15,0),A.absarc(0,0,6.15,0,.4,!1),A.lineTo(Math.cos(.53)*5.49,Math.sin(.53)*5.49),A.absarc(0,0,5.49,.53,.12,!0),A.closePath();for(let h of[.17,.26,.35]){let i=new Bt;i.absellipse(Math.cos(h)*5.87,Math.sin(h)*5.87,.027,.105,0,Math.PI*2,!0,h),A.holes.push(i)}let C=t(new jt(A,{depth:.14,steps:1,bevelEnabled:!0,bevelSegments:4,bevelSize:.015,bevelThickness:.018,curveSegments:24}));C.translate(-5.83,0,-.14);for(let h=0;h<12;h++){let i=h*Math.PI/6,f=new Ce;f.rotation.z=i,O.add(f);let p=new ke(C,h%4===1?V:F);p.position.set(5.83,0,-.11),p.castShadow=p.receiveShadow=!0,f.add(p),X.push(p),ne(new me(6.12,.16,24,64,Math.PI/6*.77),F,f),ne(new me(5.84,.065,16,64,Math.PI/6*.82),G,f);let g=ne(new me(5.93,.026,12,64,Math.PI/6*.7),ie,f);g.position.z=.09,ne(new Ye(.15,.51,.5),h%3?F:V,f).position.set(6.01,-.16,0),ae.push(f)}let D=new Ce;O.add(D),ne(new me(5.55,.025,6,150,Math.PI*1.6),V,D).rotation.set(.4,.22,.45),ne(new me(6.6,.012,5,180,Math.PI*1.8),F).rotation.set(.2,-.18,1.6);let N=new he(t(new Ye(.025,1,.035)),V,96),I=new Oe;for(let h=0;h<N.count;h++){let i=h/N.count*Math.PI*2;I.position.set(Math.cos(i)*6.37,Math.sin(i)*6.37,.11),I.rotation.z=i-Math.PI/2,I.scale.set(1,h%8===0?.27:.105,1),I.updateMatrix(),N.setMatrixAt(h,I.matrix)}O.add(N);let k=t(new Ke(.031,.031,.035,6));k.rotateX(Math.PI/2);let j=new he(k,F,96),re=new he(t(new me(.038,.009,6,16)),G,96);for(let h=0;h<j.count;h++){let f=Math.floor(h/8)*Math.PI/6+.04+h%8*.047;I.position.set(Math.cos(f)*6.14,Math.sin(f)*6.14,.165),I.rotation.set(0,0,f),I.scale.setScalar(1),I.updateMatrix(),j.setMatrixAt(h,I.matrix),re.setMatrixAt(h,I.matrix)}O.add(j,re);let z=t(new Ye(1,1,1)),le=new he(z,G,72),d=new Oe;for(let h=0;h<le.count;h++){let i=R()*Math.PI*2,f=6.8+R()*2.8;d.position.set(Math.cos(i)*f,Math.sin(i)*f,(R()-.5)*5),d.rotation.set(R()*3,R()*3,R()*3);let p=.04+R()*.19;d.scale.set(p,p*(1+R()*3),p*.4),d.updateMatrix(),le.setMatrixAt(h,d.matrix)}O.add(le);let B=new Ce;u.add(B);let ce=new ke(t(new vt(78,24,16)),se(new we({side:Qa,depthWrite:!1,uniforms:{uTime:s,uWarm:l,uCold:m,uNight:r},vertexShader:`
      varying vec3 vDirection;
      void main() {
        vDirection = mat3(viewMatrix) * position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec3 vDirection;
      uniform float uTime;
      uniform float uNight;
      uniform vec3 uWarm;
      uniform vec3 uCold;
      float fleck(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float grain(vec2 v){
        vec2 i=floor(v), f=fract(v);
        f=f*f*(3.-2.*f);
        return mix(mix(fleck(i),fleck(i+vec2(1.,0.)),f.x),
          mix(fleck(i+vec2(0.,1.)),fleck(i+1.),f.x),f.y);
      }
      float cloud(vec2 q){
        float v=0.,a=.52;
        for(int i=0;i<5;i++){
          v+=a*grain(q);
          q=mat2(1.24,1.62,-1.62,1.24)*q+13.8;
          a*=.49;
        }
        return v;
      }
      float stars(vec2 p){
        vec2 i=floor(p);
        vec2 point=vec2(fleck(i+11.),fleck(i+19.))*.72+.14;
        vec2 d=fract(p)-point;
        float light=fleck(i);
        float w=max(.025,fwidth(p.x)*.62);
        return smoothstep(.903,1.,light)*(.78+.22*sin(uTime+light*175.))*exp(-dot(d,d)/(w*w));
      }
      void main() {
        vec2 p=vDirection.xy/max(.05,-vDirection.z);
        vec2 q=mat2(.94,-.34,.34,.94)*p+vec2(uTime*.0017,0.);
        float v=cloud(q*vec2(6.,13.)+31.);
        float gas=cloud(q*vec2(12.,28.)+v*3.4);
        float band=exp(-abs(q.y+.16*v-.083)*9.);
        float dust=band*smoothstep(.23,.9,.68*gas+.32*v);
        vec3 accent=mix(uWarm,vec3(.078,.44,.79),uNight*.76);
        vec3 color=vec3(.003,.006,.015)+vec3(.017,.041,.083)*v*v;
        color+=dust*dust*(vec3(.035,.05,.16)+accent*.48+uCold*.32);
        color+=vec3(.6,.78,1.)*(stars(q*66.)*.69+stars(q*144.+3.)*.25)*(.52+dust);
        // A sliver of the sunlit limb behind each rotating model.
        float rim=abs(length(p-vec2(.42,-1.36))-1.18);
        color+=(vec3(.08,.18,.39)+accent*.48)*
          (.24*exp(-rim*340.)+.108*exp(-rim*45.)+.032*exp(-rim*10.));
        gl_FragColor = vec4(color, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})));ce.frustumCulled=!1,ce.renderOrder=-10,B.add(ce);let ue=new ke(t(new yt(30,30)),se(new we({transparent:!0,depthWrite:!1,blending:At,uniforms:{uTime:s,uTint:l,uCold:m,uIntensity:n},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 vUv;
      uniform float uTime;
      uniform vec3 uTint;
      uniform vec3 uCold;
      uniform float uIntensity;
      float hash(vec2 p) {
        vec3 q = fract(vec3(p.xyx) * .1031);
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y) * q.z);
      }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3. - 2. * f);
        return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x),
          mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y);
      }
      float vapor(vec2 p) {
        mat2 spin = mat2(.8, -.6, .6, .8);
        float value = noise(p) * .57;
        p = spin * p * 2.07;
        value += noise(p) * .28;
        p = spin * p * 2.11;
        return value + noise(p) * .15;
      }
      void main() {
        vec2 p = vUv * 2. - 1.;
        float r = length(p);
        float flow = vapor(p * 3. + vec2(uTime * .009, -uTime * .007));
        float wisps = vapor(p * 7. + flow * 2.7 + vec2(0., uTime * .012));
        float cloud = smoothstep(.23, .78, wisps) * exp(-r * r * 3.8);
        // Diagonal, uneven shafts give the space depth without hiding objects.
        float beamX = p.x + p.y * .6 + .07;
        float shafts = exp(-pow(beamX * 8., 2.)) * (.45 + wisps * .55);
        float filament = exp(-pow((r - .42 - flow * .08) * 33., 2.));
        float edge = 1. - smoothstep(.48, .96, r);
        float alpha = (cloud * .058 + shafts * .018 + filament * .023) * edge * uIntensity;
        vec3 color = mix(uTint, uCold * 2., smoothstep(-.1, .45, p.x + p.y * .3));
        gl_FragColor = vec4(color, alpha);
      }`})));B.add(ue);let U=new Float32Array(1100*3),ve=new Float32Array(1100),ge=new Float32Array(1100);for(let h=0;h<ve.length;h++){let i=R()*Math.PI*2,f=5+R()*17;U[h*3]=Math.cos(i)*f,U[h*3+1]=(R()-.5)*26,U[h*3+2]=Math.sin(i)*f-6,ve[h]=.5+R()*2,ge[h]=R()*Math.PI*2}let pe=t(new Ze);pe.setAttribute("position",new mt(U,3)),pe.setAttribute("aSize",new mt(ve,1)),pe.setAttribute("aPhase",new mt(ge,1));let ye=new vo(pe,se(new we({transparent:!0,depthWrite:!1,blending:At,uniforms:{uTime:s,uTint:l,uNight:r},vertexShader:`
      uniform float uTime;
      uniform float uNight;
      attribute float aSize;
      attribute float aPhase;
      varying float vAlpha;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * .035 + aPhase) * .7;
        p.y += sin(uTime * .05 + aPhase * 2.) * .9;
        vec4 view = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * view;
        gl_PointSize = clamp(aSize * 38. / max(1., -view.z), .7, 5.);
        vAlpha = (.17 + uNight * .17 + .12 * sin(aPhase + uTime * .25)) * smoothstep(1., 4., -view.z);
      }`,fragmentShader:`
      uniform vec3 uTint;
      varying float vAlpha;
      void main() {
        float falloff = max(0., 1. - length(gl_PointCoord - .5) * 2.);
        gl_FragColor = vec4(mix(uTint, vec3(.75, .9, 1.), .45) * 1.6, falloff * falloff * vAlpha);
      }`})));B.add(ye);let Y=new Z;return{update({time:h,unfold:i,target:f,camera:p,after:g=0,arrival:T=1,assembly:M=1,color:P,night:$=0}){s.value=h,r.value=$,m.value.copy(y).lerp(w,$),ie.emissive.copy(E).lerp(S,$*.75),ie.emissiveIntensity=.75+wa(M,.2,.94)*.6+$*.65,l.value.copy(P),B.position.copy(f),ce.position.copy(p.position).sub(f),p.getWorldDirection(Y),ue.position.copy(Y).multiplyScalar(11),ue.quaternion.copy(p.quaternion),n.value=.64+(1-i)*.25+$*.18,O.visible=i<.95||g>.05;let J=(1+i*2.5)*(1.08-T*.08);O.scale.setScalar(J),O.rotation.z=-.22+h*.022+(1-T)*.32,D.rotation.z=-h*.035,le.rotation.z=h*.012,ae.forEach((K,oe)=>{let xe=(oe+9)%12,be=(1-wa(M,.05+xe*.018,.64+xe*.025))*(1-i),ze=(1-wa(M,.16+xe*.015,.81+xe*.015))*(1-i),De=oe*Math.PI/6;K.position.x=Math.cos(De)*be*.12,K.position.y=Math.sin(De)*be*.12,K.position.z=Math.sin(h*.3+oe*.7)*.035*(1-i)+be*(.6+oe%3*.12),K.rotation.y=i*(oe%2?.32:-.32),X[oe].rotation.y=.14+ze*.72+i*.4,X[oe].rotation.z=ze*-.08})},stats:{particles:ve.length,apertureSegments:ae.length,apertureLeaves:X.length,apertureFasteners:j.count}}}function Bo(u,e,t){let a=new Wt,o=u/2,s=e/2;return a.moveTo(-o+t,-s),a.lineTo(o-t,-s),a.quadraticCurveTo(o,-s,o,-s+t),a.lineTo(o,s-t),a.quadraticCurveTo(o,s,o-t,s),a.lineTo(-o+t,s),a.quadraticCurveTo(-o,s,-o,s-t),a.lineTo(-o,-s+t),a.quadraticCurveTo(-o,-s,-o+t,-s),a}function Wo({root:u,geo:e,mat:t,mesh:a,materials:o,textures:s,colors:r,destinations:n,isDisposed:l}){let m=Ve(t({color:"#a3b3ad",roughness:.26,metalness:.94,envMapIntensity:1.25})),y=Ve(t({color:"#b9714c",roughness:.3,metalness:.84,envMapIntensity:1.1}),.24),w=t({color:"#e6edda",emissive:"#dfd7b9",emissiveIntensity:.85,roughness:.35,metalness:.55}),E=new Ce;u.add(E);let S=Bo(1.7,1.26,.16);S.holes.push(new Bt(Bo(1.49,1.05,.08).getPoints(8).reverse()));let L=e(new jt(S,{depth:.075,steps:1,bevelEnabled:!0,bevelSegments:4,bevelSize:.023,bevelThickness:.023,curveSegments:16}));L.translate(0,0,-.04);let R=e(new Ye(1.5,.018,.024)),se=e(new vt(.023,20,12)),O=e(new yt(1.42,.85)),F=e(new Ke(.02,.02,.028,6));F.rotateX(Math.PI/2);let G=new Do,V=["anime","lab","arena","axon"],ie=[],ae=0,X=new Oe,ne=n.map((N,I)=>{let k=new Ce;E.add(k),a(k,L,I===1?y:m),a(k,R,I===1?y:m,[0,.29,.025]);for(let B=0;B<3;B++)a(k,se,w,[-.55+B*.105,.415,.027]);let j;ie.push(new Promise(B=>{j=B}));let re=G.load(`/assets/images/project-${V[I]}.webp`,B=>{l()?B.dispose():ae++,j()},void 0,()=>j());re.colorSpace=pt,re.repeat.set(1,.9),re.offset.y=.05,re.anisotropy=4,s.add(re);let z=t({color:"#d9e5e0",map:re,emissive:"#ffffff",emissiveMap:re,emissiveIntensity:.28,roughness:.23,metalness:.05,clearcoat:.6,clearcoatRoughness:.2,envMapIntensity:.25,side:dt},!0),le=a(k,O,z,[0,-.13,.035]);le.castShadow=!1;let d=new he(F,y,4);return[[-.77,-.53],[.77,-.53],[-.77,.53],[.77,.53]].forEach(([B,ce],ue)=>{X.position.set(B,ce,.057),X.updateMatrix(),d.setMatrixAt(ue,X.matrix)}),k.add(d),k}),A=a(E,e(new me(1.3,.024,12,240)),y);A.rotation.set(.8,.3,-.5);let C=new he(e(new Ye(.017,.07,.024)),m,64);for(let N=0;N<C.count;N++){let I=N/C.count*Math.PI*2;X.position.set(Math.cos(I)*1.31,Math.sin(I)*1.31,.02),X.rotation.z=I-Math.PI/2,X.scale.y=N%8===0?1.7:1,X.updateMatrix(),C.setMatrixAt(N,X.matrix)}A.add(C);let D=n.map((N,I)=>{let k=new go(new Z,new Z(N[0]*.15,N[1]*.85,-1.2),new Z(N[0]*1.15,N[1]*.35,-1.1),new Z(...N)),j=t({color:r[I],metalness:.65,roughness:.32,emissive:r[I],emissiveIntensity:.18,transparent:!0,opacity:.4,depthWrite:!1}),re={value:0},z={value:0};j.onBeforeCompile=d=>{d.uniforms.uRouteTime=re,d.uniforms.uRouteSelection=z,d.vertexShader=`varying vec2 vRoute;
`+d.vertexShader,d.vertexShader=d.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRoute = uv;`),d.fragmentShader=`varying vec2 vRoute;
uniform float uRouteTime;
uniform float uRouteSelection;
`+d.fragmentShader,d.fragmentShader=d.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        float routeHead = fract(vRoute.x - uRouteTime * .12 + ${(.19*I).toFixed(2)});
        float routeTail = exp(-routeHead * 31.);
        totalEmissiveRadiance += diffuse * routeTail * (1.8 + uRouteSelection * 2.4);
      `)},j.customProgramCacheKey=()=>"atlas-route-current-"+I;let le=new ke(e(new wo(k,72,.012,6,!1)),j);return u.add(le),{curve:k,line:le,clock:re,selection:z}}),H=new he(e(new vt(1,8,6)),w,12),v=new Oe;for(let N=0;N<H.count;N++)H.setColorAt(N,r[Math.floor(N/3)]);return H.frustumCulled=!1,u.add(H),{ready:Promise.all(ie),update({time:N,unfold:I,arrival:k,focus:j,night:re=0}){w.emissiveIntensity=.65+re*1.6;let z=1-qe.smoothstep(I,.05,.85);E.visible=H.visible=z>.01,E.scale.setScalar(z*(.85+k*.15)),E.rotation.set(.2+Math.sin(N*.12)*.08,-.38+Math.sin(N*.09)*.16,-.16),ne.forEach((le,d)=>{let B=(d-1.5)*(.17+(1-k)*.2);le.position.set(B*.78,B*.32+j[d]*.11,B*1.3+j[d]*.72),le.rotation.set(B*.26,B*.65*(1-j[d]),B*-.34*(1-j[d])),le.scale.setScalar(1+j[d]*.12)}),A.rotation.z=-.5+N*.06,D.forEach(({curve:le,line:d,clock:B,selection:ce},ue)=>{B.value=N,ce.value=j[ue],d.visible=z>.01,d.material.opacity=(.38+j[ue]*.38)*z,d.material.emissiveIntensity=.12+re*.65+j[ue]*.35;for(let U=0;U<3;U++)le.getPoint((N*.1+U/3+ue*.19)%1,v.position),v.scale.setScalar((.022+j[ue]*.022)*z),v.updateMatrix(),H.setMatrixAt(ue*3+U,v.matrix)}),H.instanceMatrix.needsUpdate=!0},stats(){return{coreFrames:ne.length,coreScreens:ae,coreFasteners:16,coreGraduations:C.count,routeLights:H.count}}}}var Je=qe.clamp,q=qe.lerp,$e=(u,e,t)=>{let a=Je((t-u)/(e-u),0,1);return a*a*(3-2*a)},jo=(u,e,t)=>1-Math.pow(1-Je((t-u)/(e-u),0,1),3),Qo=["#070c0e","#0b1410","#071218","#170e09","#0c1415"].map(u=>new te(u)),gt=["#e77b3b","#b9c384","#6cc6da","#f58a41","#9bced1"].map(u=>new te(u));async function fr(u,{signal:e}={}){let t=new uo({canvas:u,alpha:!0,antialias:!0,stencil:!1,powerPreference:"high-performance"});t.outputColorSpace=pt,t.toneMapping=Vt,t.toneMappingExposure=1.03,t.shadowMap.enabled=!0,t.shadowMap.type=ja,t.shadowMap.autoUpdate=!1,t.info.autoReset=!1;let a=new ho,o=new lo(40,1,.1,150),s=new Ce;a.add(s);let r=new Set,n=new Set,l=new Set,m=new Zt().setDecoderPath("/assets/3d/draco/").setWorkerLimit(2),y,w=!1,E=1,S=-1,L=-1,R=-1,se=-1,O=-1,F=-1,G=-1,V=2.8,ie=[0,0,0,0],ae=-1,X=0,ne=0,A=-1,C=0,D=0,H=1,v,N=!1,I=!1,k=!1,j=1/0,re=1/0,z=new qt,le=new de,d=new Z,B=new Z,ce=new te,ue=new te,U=new Z,ve=new Z;function ge(){w||(w=!0,pe(),r.forEach(g=>g.dispose()),n.forEach(g=>g.dispose()),l.forEach(g=>g.dispose()),y?.dispose(),a.traverse(g=>{g.isLight&&g.shadow?.dispose()}),m.dispose(),t.dispose())}function pe(){v&&(v.passes.forEach(g=>g.dispose()),v.ao?.noiseTexture?.dispose(),v.ao?.ssaoMaterial?.dispose(),v.composer.dispose(),v=null)}function ye(){if(v||N)return;let g=new Kt(t);v={composer:g,passes:[]};try{let T=new $t(a,o),M=new Ut(a,o,1,1,12);M.kernelRadius=.52,M.minDistance=8e-4,M.maxDistance=.035;let P=M.overrideVisibility.bind(M);M.overrideVisibility=()=>{P(),a.traverse(oe=>{oe.isMesh&&oe.material?.depthWrite===!1&&(oe.visible=!1)})},v.ao=M;let $=new wt(new de(1,1),.38,.4,1.25);v.bloom=$;let J=Uo();v.optical=J,v.passes.push(T,M,$,J,new ea);let K=new Xt(ko);v.fxaa=K,v.passes.push(K),v.passes.forEach(oe=>g.addPass(oe))}catch(T){pe(),N=!0,console.warn("[atlas] Contact shading unavailable:",T.message)}}function Y(g){return r.add(g),g}function h(g,T=!1){let M=T?new Co(g):new Ro(g);return n.add(M),M}function i(g,T,M,P=[0,0,0]){let $=new ke(T,M);return $.position.set(...P),$.castShadow=$.receiveShadow=!0,g.add($),$}let f=71;function p(){return f=1664525*f+1013904223>>>0,f/4294967296}try{let Ra=function(c,x){let b=[],W=[];x.forEach(([fe,Se,_,Ae])=>{W.push([new Z(fe,.055,Se),new Z(fe+.05,_*.77,Se),_*.036]);for(let Ue=0;Ue<11;Ue++){let at=Ue*2.399,_e=new Z(fe,_*(.35+Ue*.037),Se),Fe=new Z(fe+Math.cos(at)*Ae*.62,_*(.62+p()*.27),Se+Math.sin(at)*Ae*.62);W.push([_e,Fe,_*.015]);for(let Ee=0;Ee<3;Ee++){let Ct=at+(Ee-1)*.75;W.push([Fe,new Z(Fe.x+Math.cos(Ct)*Ae*.32,Fe.y+_*(.06+p()*.11),Fe.z+Math.sin(Ct)*Ae*.32),_*.0045])}}for(let Ue=0;Ue<Math.round(1750*Ae/.62);Ue++){let at=p()*Math.PI*2,_e=p()*2-1,Fe=Math.cbrt(p())*Ae,Ee=Math.sqrt(1-_e*_e);b.push([fe+Math.cos(at)*Fe*Ee,_*.87+_e*Fe*.66,Se+Math.sin(at)*Fe*Ee])}});let Ie=new he(ut,We,b.length);Sa+=b.length,b.forEach((fe,Se)=>{Te.position.set(...fe),Te.rotation.set(p()*3,p()*6,p()*3);let _=.03+p()*.028;Te.scale.set(_,_,_),Te.updateMatrix(),Ie.setMatrixAt(Se,Te.matrix),Ie.setColorAt(Se,ce.setHSL(.215+p()*.05,.25+p()*.2,.28+p()*.22))}),Ie.castShadow=Ie.receiveShadow=!0,c.add(Ie);let He=new he(ht,qo,W.length);W.forEach(([fe,Se,_],Ae)=>{ta.subVectors(Se,fe),Te.position.copy(fe).add(Se).multiplyScalar(.5),Te.quaternion.setFromUnitVectors(Xo,ta.clone().normalize()),Te.scale.set(_,ta.length(),_),Te.updateMatrix(),He.setMatrixAt(Ae,Te.matrix)}),He.castShadow=He.receiveShadow=!0,c.add(He)},g=await fetch("/assets/3d/worlds-atlas.glb",{signal:e});if(!g.ok)throw new Error("Atlas asset: "+g.status);let T=await g.arrayBuffer();e?.throwIfAborted();let M=await new Fo().setDRACOLoader(m).parseAsync(T,"/assets/3d/");M.scene.traverse(c=>{c.isMesh&&(r.add(c.geometry),(Array.isArray(c.material)?c.material:[c.material]).forEach(x=>n.add(x)))}),e?.throwIfAborted();let P=[0,1,2,3].map(c=>M.scene.getObjectByName("world_"+c));if(P.some(c=>!c))throw new Error("Atlas is missing a world");s.add(M.scene);let $={value:0},J={Porcelain:rt(h({color:"#d8d9c8",roughness:.48,metalness:.04,envMapIntensity:.55})),Chalk:rt(h({color:"#ede7d6",roughness:.78,envMapIntensity:.32}),.16),Basalt:rt(h({color:"#37483f",roughness:.79,envMapIntensity:.5}),.26),Vermilion:rt(h({color:"#bf5837",roughness:.42,metalness:.16,envMapIntensity:.72}),.1),Chrome:Ve(h({color:"#bacac4",roughness:.21,metalness:1,envMapIntensity:1.3})),Copper:Ve(h({color:"#b37b4b",roughness:.29,metalness:.88,envMapIntensity:1.15}),.18),Glass:h({color:"#294e57",roughness:.17,metalness:.4,clearcoat:.9,clearcoatRoughness:.1,envMapIntensity:1.2},!0),Seating:rt(h({color:"#d48d69",roughness:.39,metalness:.02,clearcoat:.25,clearcoatRoughness:.28,envMapIntensity:.5},!0),.04),Lantern:h({color:"#ead2a4",emissive:"#ffb05e",emissiveIntensity:.85,roughness:.18,clearcoat:.8,envMapIntensity:.4},!0),CrystalCore:ba(h({color:"#3d7f91",roughness:.17,metalness:.18,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1},!0),$),Moss:rt(h({color:"#4a6241",roughness:.97,envMapIntensity:.2}),.25),Crystal:ba(h({color:"#a7d0d6",roughness:.09,metalness:.035,clearcoat:1,clearcoatRoughness:.07,iridescence:.22,iridescenceIOR:1.35,iridescenceThicknessRange:[120,340],transmission:.5,thickness:.7,attenuationColor:"#6daeb8",attenuationDistance:1.8,ior:1.5,envMapIntensity:1.25},!0),$)};M.scene.traverse(c=>{if(!c.isMesh)return;let x=J[c.material.name];x&&(c.material=x),c.castShadow=c.receiveShadow=!0,X++,ne+=(c.geometry.index?.count||c.geometry.attributes.position.count)/3}),y=No(t),a.environment=y.texture;let K=new It(16769461,2.45);K.position.set(-5,10,7),K.castShadow=!0,K.shadow.mapSize.set(2048,2048),Object.assign(K.shadow.camera,{left:-7,right:7,top:9,bottom:-9,near:.5,far:45}),K.shadow.bias=-25e-5,K.shadow.normalBias=.009,a.add(K,K.target);let oe=new It(10410222,2.25);oe.position.set(5,7,-7);let xe=new It(13492154,.38);xe.position.set(6,1,8);let be=new It(11584947,.62);be.position.set(-3,-7,8);let ze=new Io(15068902,2635818,.45),De=new Ho(16760183,0,8,2);a.add(oe,oe.target,xe,xe.target,be,be.target,ze,De);let St=new te("#ffe1b5"),it=new te("#8cbed2"),nt=new te("#9ed8ee"),lt=new te("#a6cdea"),ct=new te("#6fa2c7"),Lt=["#ffd298","#ffb16b","#8fe3ec","#ffb97d","#f1c799"].map(c=>new te(c)),ut=Y(new Ze),Ot=[],kt=[],Gt=[],Be=8,Pe=2;for(let c=0;c<=Be;c++){let x=c/Be;for(let b=0;b<=Pe;b++){let W=b/Pe*2-1,Ie=Math.sin(x*Math.PI)*.42;Ot.push(W*Ie,(x-.5)*1.9,Math.sin(x*Math.PI)*.18*(1-W*W)+W*W*.065),kt.push(b/Pe,x)}}for(let c=0;c<Be;c++)for(let x=0;x<Pe;x++){let b=c*(Pe+1)+x,W=b+Pe+1;Gt.push(b,W,b+1,W,W+1,b+1)}ut.setAttribute("position",new Dt(Ot,3)),ut.setAttribute("uv",new Dt(kt,2)),ut.setIndex(Gt),ut.computeVertexNormals();let ht=Y(new Ke(.65,1,1,14,5)),We=h({color:"#a2b382",roughness:.78,side:dt,clearcoat:.15,clearcoatRoughness:.7,envMapIntensity:.4},!0),et={value:0};We.onBeforeCompile=c=>{c.uniforms.uFoliageTime=et,c.vertexShader=`uniform float uFoliageTime;
`+c.vertexShader,c.vertexShader=c.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          transformed.z += sin(uFoliageTime * 1.15 + instanceMatrix[3].x * 4. + instanceMatrix[3].z * 3.) * uv.y * uv.y * .085;
        #endif
      `)},We.customProgramCacheKey=()=>"atlas-curved-foliage";let qo=h({color:"#6b6950",roughness:.92}),Te=new Oe,Xo=new Z(0,1,0),ta=new Z,Sa=0;Ra(P[0],[[-1.1,-.8,1.45,.62],[1.45,-.65,1.14,.48],[-.4,-1.7,.83,.38],[1.7,.3,1.05,.4]]),Ra(P[3],[[-1.32,-1.1,.52,.28],[-.7,-1.5,.61,.3],[-1.7,-.4,.45,.25]]);let Zo=Y(new Qt(1,0)),aa=new he(Zo,J.Moss,100);for(let c=0;c<100;c++){let x=p()*Math.PI*2,b=1.2+p()*1.1;Te.position.set(Math.cos(x)*b,.065,Math.sin(x)*b),Te.rotation.set(p(),p()*6,0);let W=.035+p()*.07;Te.scale.set(W*1.7,W*.5,W),Te.updateMatrix(),aa.setMatrixAt(c,Te.matrix)}aa.receiveShadow=!0,P[0].add(aa);let ft=new Ce;ft.position.set(.12,1.06,.08),ft.rotation.set(.3,.25,-.34),P[1].add(ft);let Yo=i(ft,Y(new me(1.88,.027,16,240)),J.Chrome);Yo.rotation.x=.36,i(ft,Y(new me(1.67,.019,12,200)),J.Copper).rotation.set(.75,-.55,.1),i(ft,Y(new vt(.125,20,12)),J.Chrome,[1.85,.35,0]);let Ca=i(P[2],Y(new bo(.39,.105,224,32,2,3)),J.Chrome,[0,.84,0]);Ca.rotation.set(.1,.3,-.2);let Pa=Vo({worlds:P,geo:Y,mat:h,mesh:i,finishes:J,materials:n,random:p}),Aa=zo({scene:a,root:s,geo:Y,mat:h,materials:n}),Da=Lo({root:s,worlds:P,geo:Y,mat:h,materials:n,colors:gt.slice(1)}),Ko=Y(new Ke(2.8,2.8,2.15,16)),Ia=new zt;n.add(Ia);let $o=P.map((c,x)=>{let b=new ke(Ko,Ia);return b.position.y=.55,b.visible=!1,b.userData.world=x,c.add(b),b}),Ha=[[-2.8,2.55,.15],[2.65,2.2,-.65],[2.8,-2.2,.15],[-2.75,-2.55,.6]],tt=[0,0,0,0],Rt=[0,0,0,0],xt=1,Et=0,_a=0,Jo=Y(new me(2.87,.016,5,96)),oa=P.map((c,x)=>{let b=h({color:gt[x+1],emissive:gt[x+1],emissiveIntensity:.7,roughness:.32,metalness:.45,transparent:!0,opacity:.2,depthWrite:!1}),W=i(c,Jo,b,[0,-.05,0]);return W.rotation.x=Math.PI/2,W.castShadow=W.receiveShadow=!1,W}),sa=Wo({root:s,geo:Y,mat:h,mesh:i,materials:n,textures:l,colors:gt.slice(1),destinations:Ha,isDisposed:()=>w}),es=[...n].filter(c=>c.isMeshStandardMaterial).map(c=>({material:c,intensity:c.envMapIntensity})),ts=[Math.PI+.25,-.2,.52,Math.PI+.3],Fa=P.map(c=>[c.rotation.x,c.rotation.z]),Na=[.14,.2,.8,-.27,.5],Ua=[.32,.59,.48,.69,.54],La=[22.8,8.9,9.4,8.8,9],as=[[-.65,.2],[.95,-.3],[-.65,.6],[.75,.1]],os=u.closest(".worlds"),ss=[[[0,1.46,2.45],[-.28,.16,-1.15]],[[.1,1.9,.08],[1.1,1.6,.12]],[[-1.85,.45,-.8],[0,.9,0]],[[.95,1.52,1.87],[-1.32,.52,-1.1]]].map(c=>c.map(x=>new Z(...x)));return{resize(c,x,b){if(c=Math.max(1,Math.round(c)),x=Math.max(1,Math.round(x)),!(c===C&&x===D&&b===H)){if(C=c,D=x,H=b,k=c<=700,j=re=1/0,E=c/Math.max(x,1),t.setPixelRatio(b),t.setSize(c,x,!1),o.aspect=E,o.updateProjectionMatrix(),I=c>=580&&x>=430&&t.capabilities.isWebGL2,I&&ye(),v&&I){let W=Math.min(b,1.2);v.composer.setPixelRatio(W),v.composer.setSize(c,x),v.ao.setSize(Math.round(c*W*.5),Math.round(x*W*.5)),v.fxaa.material.uniforms.resolution.value.set(1/(c*W),1/(x*W)),v.optical.uniforms.uResolution.value.set(c*W,x*W)}t.shadowMap.needsUpdate=!0}},render({progress:c=0,turn:x=0,time:b=0,pointer:W=[0,0],after:Ie=0,poster:He=!1,inspection:fe=0,inspectionStage:Se=1,night:_=0,detail:Ae=0}){if(w)return;let Ue=Je(b-_a,0,.08);_a=b;let at=Ue>0?1-Math.exp(-Ue*9):1,_e=He?1:1-Math.exp(-b*2.6);xt=He?1:Je(b/2.4,0,1);let Fe=Je(c*4,0,4)*(1-$e(0,.38,Ie)),Ee=q(Fe,Je(Se,1,4),fe),Ct=C>=580&&Math.abs(Ee-2)<.45?.5:0;J.Crystal.transmission!==Ct&&(J.Crystal.transmission=Ct,J.Crystal.needsUpdate=!0);let Re=Math.min(3,Math.floor(Ee)),ot=Re+1,je=$e(0,1,Ee-Re),Q=$e(0,.8,Ee);Et=Re>0?$e(0,.28,je)*(1-$e(.62,1,je)):0;let Mt=C>1050&&!He?(1-Q)*(1-fe)*(1-$e(0,.18,Ie)):0,Oa=Math.max(1,q(.86,.96,Q)/E);V=q(2.8,14*Oa,Q),s.position.x=0,s.position.y=Math.sin(b*.4)*.055*(1-Q),s.rotation.set(0,x+Math.sin(b*.13)*.035*(1-Q),(-.08-(1-_e)*.16)*(1-Q)),P.forEach((Me,ee)=>{tt[ee]+=((A===ee?1:0)-tt[ee])*at;let fa=1-$e(.1,.66,Math.abs(Ee-ee-1));Rt[ee]=Math.max(tt[ee]*(1-Q),fa);let da=Ha[ee],is=Math.sin(b*.38+ee*1.6)*.065,Pt=(1-jo(.06+ee*.065,.8+ee*.065,xt))*(1-Q);Me.position.set(da[0]*(1-Q)*(1+Pt*.07),q(da[1]+is+tt[ee]*.28,(1.5-ee)*V,Q)+Pt*.22,q(da[2],as[ee][1],Q)+Pt*(.62+ee*.08)),Me.rotation.x=Fa[ee][0]+Pt*(ee%2?-.075:.075),Me.rotation.y=ts[ee]+(ee%2?-.1:.1)*Q,Me.rotation.z=Fa[ee][1]+Pt*(ee<2?-.035:.035),Me.scale.setScalar(q(.7+tt[ee]*.075,1,Q)*q(.92,1,_e)),oa[ee].material.opacity=(.16+tt[ee]*.5)*(1-Q)+fe*(.17+fa*.25),oa[ee].material.emissiveIntensity=.7+fa*.4+_*.28,oa[ee].visible=Q<.98||fe>.01}),sa.update({time:b,unfold:Q,arrival:jo(.12,.9,xt),focus:tt,night:_}),Da.update({time:b,unfold:Q,arrival:_e,assembly:xt,focus:Rt,night:_,mobile:k,ratio:H});let ra=Ae*fe,ka=Me=>Me===0?.38:P[Me-1].position.y+.55+ra*[0,.28,.37,.04,.31][Me],Ga=Me=>Me===0?0:P[Me-1].position.x,Va=Re===0?$e(0,.5,Ee):je;U.set(q(Ga(Re),Ga(ot),Va),q(ka(Re),ka(ot),Va),0);let za=q(Na[Re],Na[ot],je)+W[0]*q(.085,.035,Q)+.2*Mt,ia=q(Ua[Re],Ua[ot],je)-W[1]*q(.04,.018,Q)-ra*.08+.04*Mt,rs=Et*15,na=k?Je((800-D)/100,0,1):0,la=k&&!He?Je((380-C)/60,0,1):0,ca=(q(La[Re],La[ot],je)+rs+(1-_e)*2.4*(1-Q))*Oa*q(1,k?.97:1.06,fe)*(1-ra*(k?.14:.23))*(1+na*.12*Q+la*q(.18,.1,Q)+(1-fe)*Q*(na*.18+la*.17))*q(1,.89,Mt)+Math.exp(-b*1.6)*3*Mt;o.position.set(U.x+Math.sin(za)*Math.cos(ia)*ca,U.y+Math.sin(ia)*ca,U.z+Math.cos(za)*Math.cos(ia)*ca),ve.copy(U),ve.x+=W[0]*.025,o.lookAt(ve);let ua=He||k?0:-C*(q(q(.055,.151,Q),.171,fe)+.145*Mt),ha=He?0:k?D*q(.185+na*.018+la*q(.035,.028,Q),.225,fe):D*(.07*(1-Q)+.02*Mt);(ua!==j||ha!==re)&&(o.setViewOffset(C,D,ua,ha,C,D),j=ua,re=ha,v&&(v.ao.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(o.projectionMatrix),v.ao.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(o.projectionMatrixInverse)));let Ba=Math.abs(_-F)>.002,Wa=Math.max(...Rt)*Q;$.value=_,K.color.copy(St).lerp(it,_),K.intensity=q(2.65,.56,_)*(1-Et*.12),K.position.set(q(-5,-7,_),U.y+q(10,7,_),q(7,4,_)),K.target.position.copy(U),oe.color.copy(nt).lerp(lt,_),oe.intensity=q(1.65,2.3,_)*(1+Wa*.13-Et*.1),oe.target.position.copy(U),xe.intensity=q(.28,.13,_),xe.position.y=U.y+1,xe.target.position.copy(U),be.intensity=q(.43,.24,_),ze.intensity=q(.43,.18,_),De.color.copy(Lt[Re]).lerp(Lt[ot],je),De.position.set(U.x+.5,U.y+.18,1.1),De.intensity=(1.2+Q*1.6)*_+Wa*.78*(1-_),J.Lantern.emissiveIntensity=.65+_*3.35,Ba&&(es.forEach(({material:Me,intensity:ee})=>{Me.envMapIntensity=ee*q(1,.5,_)}),v&&(v.bloom.strength=q(.26,.44,_)),F=_),v&&(v.optical.uniforms.uNight.value=_,v.optical.uniforms.uTravel.value=Re>0?Et:Math.sin(Q*Math.PI),v.optical.uniforms.uFocus.value.set(q(.57,.69,Q),q(.58,.52,Q)));let Tt=q(8.2,4.2,Q);if(Math.abs(O-Tt)>.025&&(Object.assign(K.shadow.camera,{left:-Tt,right:Tt,top:Tt,bottom:-Tt}),K.shadow.camera.updateProjectionMatrix(),t.shadowMap.needsUpdate=!0,O=Tt),oe.position.y=U.y+7,be.position.y=U.y-7,be.target.position.y=U.y,ce.copy(Qo[Re]).lerp(Qo[ot],je),ue.copy(gt[Re]).lerp(gt[ot],je),tt.forEach((Me,ee)=>ue.lerp(gt[ee+1],Me*.68*(1-Q))),ue.lerp(ct,_*.72),t.setClearColor(ce,1),os?.style.setProperty("--worlds-bg","#"+ce.getHexString()),ft.rotation.y=.25+b*.045,Ca.rotation.y=.3+b*.1,et.value=b,Pa.update(b,A,Rt,_),Aa.update({time:b,unfold:Q,target:U,camera:o,after:Ie,arrival:_e,assembly:xt,color:ue,night:_}),ie=P.map((Me,ee)=>+(1-$e(.08,.72,Math.abs(Ee-ee-1))).toFixed(3)),ae=Ee<.55?-1:Je(Math.round(Ee)-1,0,3),(Ba||Math.abs(Ae-G)>4e-4||Math.abs(Ee-se)>4e-4||Math.abs(c-S)>4e-4||Math.abs(x-L)>4e-4||b-R>.6)&&(t.shadowMap.needsUpdate=!0,S=c,L=x,R=b,se=Ee,G=Ae),t.info.reset(),v&&I?v.composer.render():t.render(a,o),!t.info.render.triangles)throw new Error("Atlas frame contains no geometry")},hover(c){A=c},pick(c,x){return S>.1?-1:(le.set(c,x),z.setFromCamera(le,o),z.intersectObjects($o,!1)[0]?.object.userData.world??-1)},landmarks(){return B.setFromMatrixColumn(o.matrixWorld,0),P.map((c,x)=>(d.set(0,.2,0).applyMatrix4(c.matrixWorld).project(o),{x:(d.x*.5+.5)*C,y:(-d.y*.5+.5)*D,left:x===0||x===3}))},annotations(c){return c<0||c>=P.length?[]:ss[c].map(x=>(d.copy(x).applyMatrix4(P[c].matrixWorld).project(o),{x:(d.x*.5+.5)*C,y:(-d.y*.5+.5)*D,visible:d.z>-1&&d.z<1}))},stats(){let c=P.map(x=>(d.set(0,.6,0).applyMatrix4(x.matrixWorld).project(o),{x:+(d.x*.5*C+C*.5).toFixed(1),y:+(-d.y*.5*D+D*.5).toFixed(1)}));return{worlds:P.length,authoredMeshes:X,authoredTriangles:ne,foliageLeaves:Sa,opened:ie,activeWorld:ae,separation:+V.toFixed(2),contactShadows:!!v&&I,bloom:!!v&&I,windows:Pa.windows,hoveredWorld:A,...Aa.stats,...sa.stats(),...Da.stats(),hitTargets:c,immersive:!0,orbital:!0,opticalGrading:!!v&&I,studioReflections:!0,choreography:{assembly:+xt.toFixed(3),travel:+Et.toFixed(3),emphasis:Rt.map(x=>+x.toFixed(3))},crystalRefraction:J.Crystal.transmission>0,lighting:F>.5?"night":"day",detailZoom:+Math.max(0,G).toFixed(3),resolution:[Math.round(C*H),Math.round(D*H)],drawCalls:t.info.render.calls,triangles:t.info.render.triangles,camera:o.position.toArray().map(x=>+x.toFixed(2))}},ready:sa.ready,dispose:ge}}catch(g){throw ge(),g}finally{m.dispose()}}export{fr as createWorlds};
