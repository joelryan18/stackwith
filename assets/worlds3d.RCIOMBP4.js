import{$ as ke,$a as rn,A as ot,Aa as kr,B as wr,Ba as Gr,C as Mr,Ca as Ut,D as br,E as Rr,F as Sr,Fa as zr,G as Zs,Ga as Vr,H as Cr,Ha as jr,I as us,Ia as vs,J as Qt,Ja as Kr,K as Oe,Ka as Ts,L as Be,La as ct,M as _r,Ma as Wr,N as Ne,Na as xs,O as de,Oa as Es,P as qt,Pa as As,Q as Js,Qa as Xr,R as Ir,Ra as ut,S as it,Sa as xe,T as $s,Ta as Qr,U as Q,Ua as qr,V as Pr,Va as Yr,W as Nr,Wa as Zt,X as vt,Xa as ze,Y as Ce,Ya as Zr,Z as G,Za as Jr,_ as fs,_a as nn,a as lr,aa as _e,ab as on,b as ls,ba as at,bb as $r,c as cr,ca as Re,cb as ys,d as Le,da as Te,db as Bt,e as Ze,ea as qe,eb as ws,f as rt,fa as Ge,fb as eo,g as ur,ga as ge,gb as to,h as Xs,ha as hs,hb as Ms,i as Qs,ia as lt,ib as Pt,j as fr,ja as ds,jb as kt,k as hr,ka as Hr,l as dr,la as Dr,lb as so,m as pr,ma as Ee,mb as no,n as mr,na as Lr,nb as ro,o as cs,oa as ps,ob as bs,p as gr,pa as en,q as It,qa as tn,r as vr,ra as Or,s as Tr,sa as Fr,t as Xt,ta as Ur,u as xr,ua as Br,v as Er,va as sn,w as qs,wa as me,x as Ar,xa as Yt,y as Ys,ya as ms,z as yr,za as gs}from"./atlas-core.DTRZNC3M.js";function an(f,e){if(e===Cr)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),f;if(e===Qt||e===us){let t=f.getIndex();if(t===null){let o=[],a=f.getAttribute("position");if(a!==void 0){for(let i=0;i<a.count;i++)o.push(i);f.setIndex(o),t=f.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),f}let n=t.count-2,s=[];if(e===Qt)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=f.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),f}var Rs=class extends ys{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new pn(t)}),this.register(function(t){return new wn(t)}),this.register(function(t){return new Mn(t)}),this.register(function(t){return new bn(t)}),this.register(function(t){return new gn(t)}),this.register(function(t){return new vn(t)}),this.register(function(t){return new Tn(t)}),this.register(function(t){return new xn(t)}),this.register(function(t){return new dn(t)}),this.register(function(t){return new En(t)}),this.register(function(t){return new mn(t)}),this.register(function(t){return new yn(t)}),this.register(function(t){return new An(t)}),this.register(function(t){return new fn(t)}),this.register(function(t){return new Rn(t)}),this.register(function(t){return new Sn(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=kt.extractUrlBase(e);o=kt.resolveURL(l,this.path)}else o=kt.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},i=new Bt(this.manager);i.setPath(this.path),i.setResponseType("arraybuffer"),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials),i.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},i=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(i.decode(new Uint8Array(e,0,4))===co){try{o[te.KHR_BINARY_GLTF]=new Cn(e)}catch(c){s&&s(c);return}r=JSON.parse(o[te.KHR_BINARY_GLTF].content)}else r=JSON.parse(i.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ln(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let c=this.pluginCallbacks[u](l);c.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[c.name]=c,o[c.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let c=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(c){case te.KHR_MATERIALS_UNLIT:o[c]=new hn;break;case te.KHR_DRACO_MESH_COMPRESSION:o[c]=new _n(r,this.dracoLoader);break;case te.KHR_TEXTURE_TRANSFORM:o[c]=new In;break;case te.KHR_MESH_QUANTIZATION:o[c]=new Pn;break;default:h.indexOf(c)>=0&&a[c]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+c+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Uo(){let f={};return{get:function(e){return f[e]},add:function(e,t){f[e]=t},remove:function(e){delete f[e]},removeAll:function(){f={}}}}var te={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},fn=class{constructor(e){this.parser=e,this.name=te.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,i=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new G(16777215);i.color!==void 0&&u.setRGB(i.color[0],i.color[1],i.color[2],Be);let c=i.range!==void 0?i.range:0;switch(i.type){case"directional":l=new Pt(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ms(u),l.distance=c;break;case"spot":l=new to(u),l.distance=c,i.spot=i.spot||{},i.spot.innerConeAngle=i.spot.innerConeAngle!==void 0?i.spot.innerConeAngle:0,i.spot.outerConeAngle=i.spot.outerConeAngle!==void 0?i.spot.outerConeAngle:Math.PI/4,l.angle=i.spot.outerConeAngle,l.penumbra=1-i.spot.innerConeAngle/i.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+i.type)}return l.position.set(0,0,0),l.decay=2,xt(l,i),i.intensity!==void 0&&(l.intensity=i.intensity),l.name=t.createUniqueName(i.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(i){return n._getNodeRef(t.cache,a,i)})}},hn=class{constructor(){this.name=te.KHR_MATERIALS_UNLIT}getMaterialType(){return ke}extendParams(e,t,n){let s=[];e.color=new G(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Be),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Oe))}return Promise.all(s)}},dn=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},pn=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ze}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(a,a)}return Promise.all(r)}},mn=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ze}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},gn=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ze}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new G(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Be)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Oe)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},vn=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ze}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Tn=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ze}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new G().setRGB(a[0],a[1],a[2],Be),Promise.all(r)}},xn=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ze}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},En=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ze}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new G().setRGB(a[0],a[1],a[2],Be),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Oe)),Promise.all(r)}},An=class{constructor(e){this.parser=e,this.name=te.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ze}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},yn=class{constructor(e){this.parser=e,this.name=te.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ze}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},wn=class{constructor(e){this.parser=e,this.name=te.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Mn=class{constructor(e){this.parser=e,this.name=te.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],i=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(i=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,i);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},bn=class{constructor(e){this.parser=e,this.name=te.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],i=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(i=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,i);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Rn=class{constructor(e){this.name=te.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let i=s.byteOffset||0,l=s.byteLength||0,u=s.count,c=s.byteStride,h=new Uint8Array(a,i,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,c,h,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*c);return o.decodeGltfBuffer(new Uint8Array(d),u,c,h,s.mode,s.filter),d})})}else return null}},Sn=class{constructor(e){this.name=te.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Ve.TRIANGLES&&l.mode!==Ve.TRIANGLE_STRIP&&l.mode!==Ve.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],i={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(i[l]=u,i[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),c=u.isGroup?u.children:[u],h=l[0].count,d=[];for(let v of c){let T=new vt,g=new Q,E=new $s,A=new Q(1,1,1),_=new me(v.geometry,v.material,h);for(let y=0;y<h;y++)i.TRANSLATION&&g.fromBufferAttribute(i.TRANSLATION,y),i.ROTATION&&E.fromBufferAttribute(i.ROTATION,y),i.SCALE&&A.fromBufferAttribute(i.SCALE,y),_.setMatrixAt(y,T.compose(g,E,A));for(let y in i)if(y==="_COLOR_0"){let K=i[y];_.instanceColor=new sn(K.array,K.itemSize,K.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&v.geometry.setAttribute(y,i[y]);Ce.prototype.copy.call(_,v),this.parser.assignFinalMaterial(_),d.push(_)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},co="glTF",Jt=12,oo={JSON:1313821514,BIN:5130562},Cn=class{constructor(e){this.name=te.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Jt),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==co)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Jt,r=new DataView(e,Jt),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let i=r.getUint32(o,!0);if(o+=4,i===oo.JSON){let l=new Uint8Array(e,Jt+o,a);this.content=n.decode(l)}else if(i===oo.BIN){let l=Jt+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},_n=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=te.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},i={},l={};for(let u in o){let c=Hn[u]||u.toLowerCase();a[c]=o[u]}for(let u in e.attributes){let c=Hn[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],d=Gt[h.componentType];l[c]=d.name,i[c]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(c,h){s.decodeDracoFile(u,function(d){for(let v in d.attributes){let T=d.attributes[v],g=i[v];g!==void 0&&(T.normalized=g)}c(d)},a,l,Be,h)})})}},In=class{constructor(){this.name=te.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Pn=class{constructor(){this.name=te.KHR_MESH_QUANTIZATION}},Ss=class extends Jr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,i=a*2,l=a*3,u=s-t,c=(n-t)/u,h=c*c,d=h*c,v=e*l,T=v-l,g=-2*d+3*h,E=d-h,A=1-g,_=E-h+c;for(let y=0;y!==a;y++){let K=o[T+y+a],F=o[T+y+i]*u,D=o[v+y+a],Z=o[v+y]*u;r[y]=A*K+_*F+g*D+E*Z}return r}},Bo=new $s,Nn=class extends Ss{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Bo.fromArray(r).normalize().toArray(r),r}},Ve={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Gt={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},io={9728:Xt,9729:qs,9984:xr,9985:Ar,9986:Er,9987:Ys},ao={33071:vr,33648:Tr,10497:It},ln={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hn={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Tt={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ko={CUBICSPLINE:void 0,LINEAR:Zs,STEP:Sr},cn={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Go(f){return f.DefaultMaterial===void 0&&(f.DefaultMaterial=new Zt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ls})),f.DefaultMaterial}function Nt(f,e,t){for(let n in t.extensions)f[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function xt(f,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(f.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function zo(f,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let c=e[l];if(c.POSITION!==void 0&&(n=!0),c.NORMAL!==void 0&&(s=!0),c.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(f);let o=[],a=[],i=[];for(let l=0,u=e.length;l<u;l++){let c=e[l];if(n){let h=c.POSITION!==void 0?t.getDependency("accessor",c.POSITION):f.attributes.position;o.push(h)}if(s){let h=c.NORMAL!==void 0?t.getDependency("accessor",c.NORMAL):f.attributes.normal;a.push(h)}if(r){let h=c.COLOR_0!==void 0?t.getDependency("accessor",c.COLOR_0):f.attributes.color;i.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(i)]).then(function(l){let u=l[0],c=l[1],h=l[2];return n&&(f.morphAttributes.position=u),s&&(f.morphAttributes.normal=c),r&&(f.morphAttributes.color=h),f.morphTargetsRelative=!0,f})}function Vo(f,e){if(f.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)f.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(f.morphTargetInfluences.length===t.length){f.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)f.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jo(f){let e,t=f.extensions&&f.extensions[te.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+un(t.attributes):e=f.indices+":"+un(f.attributes)+":"+f.mode,f.targets!==void 0)for(let n=0,s=f.targets.length;n<s;n++)e+=":"+un(f.targets[n]);return e}function un(f){let e="",t=Object.keys(f).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+f[t[n]]+";";return e}function Dn(f){switch(f){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ko(f){return f.search(/\.jpe?g($|\?)/i)>0||f.search(/^data\:image\/jpeg/)===0?"image/jpeg":f.search(/\.webp($|\?)/i)>0||f.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Wo=new vt,Ln=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Uo,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,s=navigator.userAgent.indexOf("Firefox")>-1,r=s?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||s&&r<98?this.textureLoader=new ws(this.options.manager):this.textureLoader=new so(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Bt(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Nt(r,a,s),xt(a,s),Promise.all(n._invokeAll(function(i){return i.afterRoot&&i.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,i=o.length;a<i;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let i=this.associations.get(o);i!=null&&this.associations.set(a,i);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[te.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(kt.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=ln[s.type],a=Gt[s.componentType],i=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new _e(l,o,i))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],i=ln[s.type],l=Gt[s.componentType],u=l.BYTES_PER_ELEMENT,c=u*i,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,v=s.normalized===!0,T,g;if(d&&d!==c){let E=Math.floor(h/d),A="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+E+":"+s.count,_=t.cache.get(A);_||(T=new l(a,E*d,s.count*d/u),_=new en(T,d/u),t.cache.add(A,_)),g=new tn(_,i,h%d/u,v)}else a===null?T=new l(s.count*i):T=new l(a,h,s.count*i),g=new _e(T,i,v);if(s.sparse!==void 0){let E=ln.SCALAR,A=Gt[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,K=new A(o[1],_,s.sparse.count*E),F=new l(o[2],y,s.sparse.count*i);a!==null&&(g=new _e(g.array.slice(),g.itemSize,g.normalized));for(let D=0,Z=K.length;D<Z;D++){let I=K[D];if(g.setX(I,F[D*i]),i>=2&&g.setY(I,F[D*i+1]),i>=3&&g.setZ(I,F[D*i+2]),i>=4&&g.setW(I,F[D*i+3]),i>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let i=n.manager.getHandler(o.uri);i!==null&&(a=i)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],i=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[i])return this.textureCache[i];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=io[h.magFilter]||qs,u.minFilter=io[h.minFilter]||Ys,u.wrapS=ao[h.wrapS]||It,u.wrapT=ao[h.wrapT]||It,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[i]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(c=>c.clone());let o=s.images[e],a=self.URL||self.webkitURL,i=o.uri||"",l=!1;if(o.bufferView!==void 0)i=n.getDependency("bufferView",o.bufferView).then(function(c){l=!0;let h=new Blob([c],{type:o.mimeType});return i=a.createObjectURL(h),i});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(i).then(function(c){return new Promise(function(h,d){let v=h;t.isImageBitmapLoader===!0&&(v=function(T){let g=new Js(T);g.needsUpdate=!0,h(g)}),t.load(kt.resolveURL(c,r.path),v,void 0,d)})}).then(function(c){return l===!0&&a.revokeObjectURL(i),c.userData.mimeType=o.mimeType||Ko(o.uri),c}).catch(function(c){throw console.error("THREE.GLTFLoader: Couldn't load texture",i),c});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[te.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[te.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let i=r.associations.get(o);o=r.extensions[te.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,i)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,i=this.cache.get(a);i||(i=new Gr,fs.prototype.copy.call(i,n),i.color.copy(n.color),i.map=n.map,i.sizeAttenuation=!1,this.cache.add(a,i)),n=i}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,i=this.cache.get(a);i||(i=new Yt,fs.prototype.copy.call(i,n),i.color.copy(n.color),i.map=n.map,this.cache.add(a,i)),n=i}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let i=this.cache.get(a);i||(i=n.clone(),r&&(i.vertexColors=!0),o&&(i.flatShading=!0),s&&(i.normalScale&&(i.normalScale.y*=-1),i.clearcoatNormalScale&&(i.clearcoatNormalScale.y*=-1)),this.cache.add(a,i),this.associations.set(i,this.associations.get(n))),n=i}e.material=n}getMaterialType(){return Zt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},i=r.extensions||{},l=[];if(i[te.KHR_MATERIALS_UNLIT]){let c=s[te.KHR_MATERIALS_UNLIT];o=c.getMaterialType(),l.push(c.extendParams(a,r,t))}else{let c=r.pbrMetallicRoughness||{};if(a.color=new G(1,1,1),a.opacity=1,Array.isArray(c.baseColorFactor)){let h=c.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Be),a.opacity=h[3]}c.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",c.baseColorTexture,Oe)),a.metalness=c.metallicFactor!==void 0?c.metallicFactor:1,a.roughness=c.roughnessFactor!==void 0?c.roughnessFactor:1,c.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",c.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",c.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Le);let u=r.alphaMode||cn.OPAQUE;if(u===cn.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===cn.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ke&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let c=r.normalTexture.scale;a.normalScale.set(c,c)}if(r.occlusionTexture!==void 0&&o!==ke&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ke){let c=r.emissiveFactor;a.emissive=new G().setRGB(c[0],c[1],c[2],Be)}return r.emissiveTexture!==void 0&&o!==ke&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Oe)),Promise.all(l).then(function(){let c=new o(a);return r.name&&(c.name=r.name),xt(c,r),t.associations.set(c,{materials:e}),r.extensions&&Nt(s,c,r),c})}createUniqueName(e){let t=ro.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[te.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(i){return lo(i,a,t)})}let o=[];for(let a=0,i=e.length;a<i;a++){let l=e[a],u=jo(l),c=s[u];if(c)o.push(c.promise);else{let h;l.extensions&&l.extensions[te.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=lo(new Re,l,t),s[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let i=0,l=o.length;i<l;i++){let u=o[i].material===void 0?Go(this.cache):this.getDependency("material",o[i].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(i){let l=i.slice(0,i.length-1),u=i[i.length-1],c=[];for(let d=0,v=u.length;d<v;d++){let T=u[d],g=o[d],E,A=l[d];if(g.mode===Ve.TRIANGLES||g.mode===Ve.TRIANGLE_STRIP||g.mode===Ve.TRIANGLE_FAN||g.mode===void 0)E=r.isSkinnedMesh===!0?new Or(T,A):new Te(T,A),E.isSkinnedMesh===!0&&E.normalizeSkinWeights(),g.mode===Ve.TRIANGLE_STRIP?E.geometry=an(E.geometry,us):g.mode===Ve.TRIANGLE_FAN&&(E.geometry=an(E.geometry,Qt));else if(g.mode===Ve.LINES)E=new gs(T,A);else if(g.mode===Ve.LINE_STRIP)E=new ms(T,A);else if(g.mode===Ve.LINE_LOOP)E=new kr(T,A);else if(g.mode===Ve.POINTS)E=new Ut(T,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(E.geometry.morphAttributes).length>0&&Vo(E,r),E.name=t.createUniqueName(r.name||"mesh_"+e),xt(E,r),g.extensions&&Nt(s,E,g),t.assignFinalMaterial(E),c.push(E)}for(let d=0,v=c.length;d<v;d++)t.associations.set(c[d],{meshes:e,primitives:d});if(c.length===1)return r.extensions&&Nt(s,c[0],r),c[0];let h=new Ee;r.extensions&&Nt(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,v=c.length;d<v;d++)h.add(c[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new hs(Ne.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ds(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),xt(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],i=[];for(let l=0,u=o.length;l<u;l++){let c=o[l];if(c){a.push(c);let h=new vt;r!==null&&h.fromArray(r.array,l*16),i.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Br(a,i)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],i=[],l=[],u=[];for(let c=0,h=s.channels.length;c<h;c++){let d=s.channels[c],v=s.samplers[d.sampler],T=d.target,g=T.node,E=s.parameters!==void 0?s.parameters[v.input]:v.input,A=s.parameters!==void 0?s.parameters[v.output]:v.output;T.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",E)),i.push(this.getDependency("accessor",A)),l.push(v),u.push(T))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(i),Promise.all(l),Promise.all(u)]).then(function(c){let h=c[0],d=c[1],v=c[2],T=c[3],g=c[4],E=[];for(let A=0,_=h.length;A<_;A++){let y=h[A],K=d[A],F=v[A],D=T[A],Z=g[A];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let I=n._createAnimationTracks(y,K,F,D,Z);if(I)for(let C=0;C<I.length;C++)E.push(I[C])}return new $r(r,void 0,E)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let i=0,l=s.weights.length;i<l;i++)a.morphTargetInfluences[i]=s.weights[i]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let i=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),i]).then(function(l){let u=l[0],c=l[1],h=l[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,Wo)});for(let d=0,v=c.length;d<v;d++)u.add(c[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],i=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return i&&a.push(i),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Fr:l.length>1?u=new Ee:l.length===1?u=l[0]:u=new Ce,u!==l[0])for(let c=0,h=l.length;c<h;c++)u.add(l[c]);if(r.name&&(u.userData.name=r.name,u.name=o),xt(u,r),r.extensions&&Nt(n,u,r),r.matrix!==void 0){let c=new vt;c.fromArray(r.matrix),u.applyMatrix4(c)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ee;n.name&&(r.name=s.createUniqueName(n.name)),xt(r,n),n.extensions&&Nt(t,r,n);let o=n.nodes||[],a=[];for(let i=0,l=o.length;i<l;i++)a.push(s.getDependency("node",o[i]));return Promise.all(a).then(function(i){for(let u=0,c=i.length;u<c;u++)r.add(i[u]);let l=u=>{let c=new Map;for(let[h,d]of s.associations)(h instanceof fs||h instanceof Js)&&c.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&c.set(h,d)}),c};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,i=[];Tt[r.path]===Tt.weights?e.traverse(function(h){h.morphTargetInfluences&&i.push(h.name?h.name:h.uuid)}):i.push(a);let l;switch(Tt[r.path]){case Tt.weights:l=nn;break;case Tt.rotation:l=rn;break;case Tt.position:case Tt.scale:l=on;break;default:switch(n.itemSize){case 1:l=nn;break;case 2:case 3:default:l=on;break}break}let u=s.interpolation!==void 0?ko[s.interpolation]:Zs,c=this._getArrayFromAccessor(n);for(let h=0,d=i.length;h<d;h++){let v=new l(i[h]+"."+Tt[r.path],t.array,c,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Dn(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof rn?Nn:Ss;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Xo(f,e,t){let n=e.attributes,s=new Pr;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],i=a.min,l=a.max;if(i!==void 0&&l!==void 0){if(s.set(new Q(i[0],i[1],i[2]),new Q(l[0],l[1],l[2])),a.normalized){let u=Dn(Gt[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new Q,i=new Q;for(let l=0,u=r.length;l<u;l++){let c=r[l];if(c.POSITION!==void 0){let h=t.json.accessors[c.POSITION],d=h.min,v=h.max;if(d!==void 0&&v!==void 0){if(i.setX(Math.max(Math.abs(d[0]),Math.abs(v[0]))),i.setY(Math.max(Math.abs(d[1]),Math.abs(v[1]))),i.setZ(Math.max(Math.abs(d[2]),Math.abs(v[2]))),h.normalized){let T=Dn(Gt[h.componentType]);i.multiplyScalar(T)}a.max(i)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}f.boundingBox=s;let o=new Nr;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,f.boundingSphere=o}function lo(f,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(i){f.setAttribute(a,i)})}for(let o in n){let a=Hn[o]||o.toLowerCase();a in f.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!f.index){let o=t.getDependency("accessor",e.indices).then(function(a){f.setIndex(a)});s.push(o)}return qt.workingColorSpace!==Be&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qt.workingColorSpace}" not supported.`),xt(f,e),Xo(f,e,t),Promise.all(s).then(function(){return e.targets!==void 0?zo(f,e.targets,t):f})}var On=new WeakMap,Cs=class extends ys{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){let r=new Bt(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Oe).catch(n)}decodeDracoFile(e,t,n,s,r=Be,o=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){let n=JSON.stringify(t);if(On.has(e)){let i=On.get(e);if(i.key===n)return i.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s,r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(i=>(s=i,new Promise((l,u)=>{s._callbacks[r]={resolve:l,reject:u},s.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(i=>this._createGeometry(i.geometry));return a.catch(()=>!0).then(()=>{s&&r&&this._releaseTask(s,r)}),On.set(e,{key:n,promise:a}),a}_createGeometry(e){let t=new Re;e.index&&t.setIndex(new _e(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let s=e.attributes[n],r=s.name,o=s.array,a=s.itemSize,i=new _e(o,a);r==="color"&&(this._assignVertexColorSpace(i,s.vertexColorSpace),i.normalized=!(o instanceof Float32Array)),t.setAttribute(r,i)}return t}_assignVertexColorSpace(e,t){if(t!==Oe)return;let n=new G;for(let s=0,r=e.count;s<r;s++)n.fromBufferAttribute(e,s).convertSRGBToLinear(),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Bt(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,r)=>{n.load(e,s,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{let s=n[0];e||(this.decoderConfig.wasmBinary=n[1]);let r=Qo.toString(),o=["/* draco decoder */",s,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(r){let o=r.data;switch(o.type){case"decode":s._callbacks[o.id].resolve(o);break;case"error":s._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,r){return s._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function Qo(){let f,e;onmessage=function(o){let a=o.data;switch(a.type){case"init":f=a.decoderConfig,e=new Promise(function(u){f.onModuleLoaded=function(c){u({draco:c})},DracoDecoderModule(f)});break;case"decode":let i=a.buffer,l=a.taskConfig;e.then(u=>{let c=u.draco,h=new c.Decoder;try{let d=t(c,h,new Int8Array(i),l),v=d.attributes.map(T=>T.array.buffer);d.index&&v.push(d.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:d},v)}catch(d){console.error(d),self.postMessage({type:"error",id:a.id,error:d.message})}finally{c.destroy(h)}});break}};function t(o,a,i,l){let u=l.attributeIDs,c=l.attributeTypes,h,d,v=a.GetEncodedGeometryType(i);if(v===o.TRIANGULAR_MESH)h=new o.Mesh,d=a.DecodeArrayToMesh(i,i.byteLength,h);else if(v===o.POINT_CLOUD)h=new o.PointCloud,d=a.DecodeArrayToPointCloud(i,i.byteLength,h);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!d.ok()||h.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+d.error_msg());let T={index:null,attributes:[]};for(let g in u){let E=self[c[g]],A,_;if(l.useUniqueIDs)_=u[g],A=a.GetAttributeByUniqueId(h,_);else{if(_=a.GetAttributeId(h,o[u[g]]),_===-1)continue;A=a.GetAttribute(h,_)}let y=s(o,a,h,g,E,A);g==="color"&&(y.vertexColorSpace=l.vertexColorSpace),T.attributes.push(y)}return v===o.TRIANGULAR_MESH&&(T.index=n(o,a,h)),o.destroy(h),T}function n(o,a,i){let u=i.num_faces()*3,c=u*4,h=o._malloc(c);a.GetTrianglesUInt32Array(i,c,h);let d=new Uint32Array(o.HEAPF32.buffer,h,u).slice();return o._free(h),{array:d,itemSize:1}}function s(o,a,i,l,u,c){let h=c.num_components(),v=i.num_points()*h,T=v*u.BYTES_PER_ELEMENT,g=r(o,u),E=o._malloc(T);a.GetAttributeDataArrayForAllPoints(i,c,g,T,E);let A=new u(o.HEAPF32.buffer,E,v).slice();return o._free(E),{name:l,array:A,itemSize:h}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}var Et={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ie=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},qo=new ds(-1,1,1,-1,0,1),Fn=class extends Re{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}},Yo=new Fn,Je=class{constructor(e){this._mesh=new Te(Yo,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,qo)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var At=class extends Ie{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof ge?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ge.clone(e.uniforms),this.material=new ge({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Je(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var $t=class extends Ie{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},_s=class extends Ie{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Is=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new de);this._width=n.width,this._height=n.height,t=new it(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ot}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new At(Et),this.copyPass.material.blending=Ze,this.clock=new no}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),i=this.renderer.state.buffers.stencil;i.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),i.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}$t!==void 0&&(o instanceof $t?n=!0:o instanceof _s&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ps=class extends Ie{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new G}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Ns=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}noise(e,t){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(e+t)*o,i=Math.floor(e+a),l=Math.floor(t+a),u=(3-Math.sqrt(3))/6,c=(i+l)*u,h=i-c,d=l-c,v=e-h,T=t-d,g,E;v>T?(g=1,E=0):(g=0,E=1);let A=v-g+u,_=T-E+u,y=v-1+2*u,K=T-1+2*u,F=i&255,D=l&255,Z=this.perm[F+this.perm[D]]%12,I=this.perm[F+g+this.perm[D+E]]%12,C=this.perm[F+1+this.perm[D+1]]%12,L=.5-v*v-T*T;L<0?n=0:(L*=L,n=L*L*this.dot(this.grad3[Z],v,T));let V=.5-A*A-_*_;V<0?s=0:(V*=V,s=V*V*this.dot(this.grad3[I],A,_));let M=.5-y*y-K*K;return M<0?r=0:(M*=M,r=M*M*this.dot(this.grad3[C],y,K)),70*(n+s+r)}noise3d(e,t,n){let s,r,o,a,l=(e+t+n)*.3333333333333333,u=Math.floor(e+l),c=Math.floor(t+l),h=Math.floor(n+l),d=1/6,v=(u+c+h)*d,T=u-v,g=c-v,E=h-v,A=e-T,_=t-g,y=n-E,K,F,D,Z,I,C;A>=_?_>=y?(K=1,F=0,D=0,Z=1,I=1,C=0):A>=y?(K=1,F=0,D=0,Z=1,I=0,C=1):(K=0,F=0,D=1,Z=1,I=0,C=1):_<y?(K=0,F=0,D=1,Z=0,I=1,C=1):A<y?(K=0,F=1,D=0,Z=0,I=1,C=1):(K=0,F=1,D=0,Z=1,I=1,C=0);let L=A-K+d,V=_-F+d,M=y-D+d,U=A-Z+2*d,B=_-I+2*d,q=y-C+2*d,J=A-1+3*d,ie=_-1+3*d,W=y-1+3*d,re=u&255,R=c&255,Y=h&255,k=this.perm[re+this.perm[R+this.perm[Y]]]%12,$=this.perm[re+K+this.perm[R+F+this.perm[Y+D]]]%12,j=this.perm[re+Z+this.perm[R+I+this.perm[Y+C]]]%12,pe=this.perm[re+1+this.perm[R+1+this.perm[Y+1]]]%12,he=.6-A*A-_*_-y*y;he<0?s=0:(he*=he,s=he*he*this.dot3(this.grad3[k],A,_,y));let ve=.6-L*L-V*V-M*M;ve<0?r=0:(ve*=ve,r=ve*ve*this.dot3(this.grad3[$],L,V,M));let be=.6-U*U-B*B-q*q;be<0?o=0:(be*=be,o=be*be*this.dot3(this.grad3[j],U,B,q));let se=.6-J*J-ie*ie-W*W;return se<0?a=0:(se*=se,a=se*se*this.dot3(this.grad3[pe],J,ie,W)),32*(s+r+o+a)}noise4d(e,t,n,s){let r=this.grad4,o=this.simplex,a=this.perm,i=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,u,c,h,d,v,T=(e+t+n+s)*i,g=Math.floor(e+T),E=Math.floor(t+T),A=Math.floor(n+T),_=Math.floor(s+T),y=(g+E+A+_)*l,K=g-y,F=E-y,D=A-y,Z=_-y,I=e-K,C=t-F,L=n-D,V=s-Z,M=I>C?32:0,U=I>L?16:0,B=C>L?8:0,q=I>V?4:0,J=C>V?2:0,ie=L>V?1:0,W=M+U+B+q+J+ie,re=o[W][0]>=3?1:0,R=o[W][1]>=3?1:0,Y=o[W][2]>=3?1:0,k=o[W][3]>=3?1:0,$=o[W][0]>=2?1:0,j=o[W][1]>=2?1:0,pe=o[W][2]>=2?1:0,he=o[W][3]>=2?1:0,ve=o[W][0]>=1?1:0,be=o[W][1]>=1?1:0,se=o[W][2]>=1?1:0,x=o[W][3]>=1?1:0,p=I-re+l,w=C-R+l,b=L-Y+l,S=V-k+l,H=I-$+2*l,N=C-j+2*l,z=L-pe+2*l,le=V-he+2*l,ce=I-ve+3*l,ae=C-be+3*l,fe=L-se+3*l,ye=V-x+3*l,Pe=I-1+4*l,et=C-1+4*l,je=L-1+4*l,Vt=V-1+4*l,wt=g&255,Mt=E&255,bt=A&255,Rt=_&255,rs=a[wt+a[Mt+a[bt+a[Rt]]]]%32,St=a[wt+re+a[Mt+R+a[bt+Y+a[Rt+k]]]]%32,os=a[wt+$+a[Mt+j+a[bt+pe+a[Rt+he]]]]%32,is=a[wt+ve+a[Mt+be+a[bt+se+a[Rt+x]]]]%32,as=a[wt+1+a[Mt+1+a[bt+1+a[Rt+1]]]]%32,tt=.6-I*I-C*C-L*L-V*V;tt<0?u=0:(tt*=tt,u=tt*tt*this.dot4(r[rs],I,C,L,V));let Fe=.6-p*p-w*w-b*b-S*S;Fe<0?c=0:(Fe*=Fe,c=Fe*Fe*this.dot4(r[St],p,w,b,S));let Ct=.6-H*H-N*N-z*z-le*le;Ct<0?h=0:(Ct*=Ct,h=Ct*Ct*this.dot4(r[os],H,N,z,le));let st=.6-ce*ce-ae*ae-fe*fe-ye*ye;st<0?d=0:(st*=st,d=st*st*this.dot4(r[is],ce,ae,fe,ye));let dt=.6-Pe*Pe-et*et-je*je-Vt*Vt;return dt<0?v=0:(dt*=dt,v=dt*dt*this.dot4(r[as],Pe,et,je,Vt)),27*(u+c+h+d+v)}};var es={name:"SSAOShader",defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new de},cameraProjectionMatrix:{value:new vt},cameraInverseProjectionMatrix:{value:new vt},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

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

		}`},ts={name:"SSAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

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

		}`},ss={name:"SSAOBlurShader",uniforms:{tDiffuse:{value:null},resolution:{value:new de}},vertexShader:`varying vec2 vUv;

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

		}`};var ns=class f extends Ie{constructor(e,t,n,s,r=32){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=t,this.scene=e,this.kernelRadius=8,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=new Map,this.generateSampleKernel(r),this.generateRandomKernelRotations();let o=new Dr;o.format=br,o.type=wr,this.normalRenderTarget=new it(this.width,this.height,{minFilter:Xt,magFilter:Xt,type:ot,depthTexture:o}),this.ssaoRenderTarget=new it(this.width,this.height,{type:ot}),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new ge({defines:Object.assign({},es.defines),uniforms:Ge.clone(es.uniforms),vertexShader:es.vertexShader,fragmentShader:es.fragmentShader,blending:Ze}),this.ssaoMaterial.defines.KERNEL_SIZE=r,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new Zr,this.normalMaterial.blending=Ze,this.blurMaterial=new ge({defines:Object.assign({},ss.defines),uniforms:Ge.clone(ss.uniforms),vertexShader:ss.vertexShader,fragmentShader:ss.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new ge({defines:Object.assign({},ts.defines),uniforms:Ge.clone(ts.uniforms),vertexShader:ts.vertexShader,fragmentShader:ts.fragmentShader,blending:Ze}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ge({uniforms:Ge.clone(Et.uniforms),vertexShader:Et.vertexShader,fragmentShader:Et.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:hr,blendDst:Qs,blendEquation:Xs,blendSrcAlpha:fr,blendDstAlpha:Qs,blendEquationAlpha:Xs}),this.fsQuad=new Je(null),this.originalClearColor=new G}dispose(){this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}render(e,t,n){switch(e.capabilities.isWebGL2===!1&&(this.noiseTexture.format=Mr),this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this.renderPass(e,this.ssaoMaterial,this.ssaoRenderTarget),this.renderPass(e,this.blurMaterial,this.blurRenderTarget),this.output){case f.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=Ze,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case f.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=Ze,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case f.OUTPUT.Depth:this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case f.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ze,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case f.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Ze,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=ur,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}renderPass(e,t,n,s,r){e.getClearColor(this.originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}renderOverride(e,t,n,s,r){e.getClearColor(this.originalClearColor);let o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}setSize(e,t){this.width=e,this.height=t,this.ssaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.blurRenderTarget.setSize(e,t),this.ssaoMaterial.uniforms.resolution.value.set(e,t),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(e,t)}generateSampleKernel(e){let t=this.kernel;for(let n=0;n<e;n++){let s=new Q;s.x=Math.random()*2-1,s.y=Math.random()*2-1,s.z=Math.random(),s.normalize();let r=n/e;r=Ne.lerp(.1,1,r*r),s.multiplyScalar(r),t.push(s)}}generateRandomKernelRotations(){let n=new Ns,s=4*4,r=new Float32Array(s);for(let o=0;o<s;o++){let a=Math.random()*2-1,i=Math.random()*2-1,l=0;r[o]=n.noise3d(a,i,l)}this.noiseTexture=new Ur(r,4,4,Rr,yr),this.noiseTexture.wrapS=It,this.noiseTexture.wrapT=It,this.noiseTexture.needsUpdate=!0}overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){let s=t.get(n);n.visible=s}),t.clear()}};ns.OUTPUT={Default:0,SSAO:1,Blur:2,Depth:3,Normal:4};var uo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Hs=class extends Ie{constructor(){super();let e=uo;this.uniforms=Ge.clone(e.uniforms),this.material=new Yr({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Je(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},qt.getTransfer(this._outputColorSpace)===_r&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===dr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===gr&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var fo={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new de(1/1024,1/512)}},vertexShader:`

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
	`};var ho={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new G(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var zt=class f extends Ie{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new G(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new it(r,o,{type:ot}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let h=new it(r,o,{type:ot});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new it(r,o,{type:ot});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=ho;this.highPassUniforms=Ge.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ge({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let i=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(i[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new de(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new Q(1,1,1),new Q(1,1,1),new Q(1,1,1),new Q(1,1,1),new Q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Et;this.copyUniforms=Ge.clone(u.uniforms),this.blendMaterial=new ge({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:rt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new G,this.oldClearAlpha=1,this.basic=new ke,this.fsQuad=new Je(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new de(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let i=0;i<this.nMips;i++)this.fsQuad.material=this.separableBlurMaterials[i],this.separableBlurMaterials[i].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[i].uniforms.direction.value=f.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[i]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[i].uniforms.colorTexture.value=this.renderTargetsHorizontal[i].texture,this.separableBlurMaterials[i].uniforms.direction.value=f.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[i]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[i];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new ge({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new ge({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};zt.BlurDirectionX=new de(1,0);zt.BlurDirectionY=new de(0,1);function yt(f,e=.12){return f.onBeforeCompile=t=>{t.vertexShader=`varying vec3 vAtlasSurface;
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
    `)},f.customProgramCacheKey=()=>"atlas-stone-surface-2-"+e,f}function $e(f,e=0){return f.onBeforeCompile=t=>{t.vertexShader=`varying vec3 vAtlasMetal;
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
    `)},f.customProgramCacheKey=()=>"atlas-brushed-metal-2-"+e,f}function Un(f,e){return f.onBeforeCompile=t=>{t.uniforms.uAtlasNight=e,t.vertexShader=`varying vec3 vAtlasMineral;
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
    `)},f.customProgramCacheKey=()=>"atlas-mineral-growth-1",f}function po({worlds:f,geo:e,mat:t,mesh:n,finishes:s,materials:r,random:o}){let a={value:0},i=new Ce,l=new G,u=[],c=e(new Ts(1,80)),h=e(new qe(1,1,1)),d=yt(t({color:"#3f4b41",roughness:.88,envMapIntensity:.32}),.24),v=$e(t({color:"#a79773",roughness:.3,metalness:.82,envMapIntensity:.85}),.14),T=t({color:"#e9c291",emissive:"#f6b96e",emissiveIntensity:.65,roughness:.35}),g=e(new ct(.82,.4,1,5,1));f.forEach((p,w)=>{let S=new me(g,d,58);for(let ce=0;ce<58;ce++){let ae=ce/58*Math.PI*2,fe=1.86+o()*.34,ye=.28+o()*.46;i.position.set(Math.cos(ae)*fe,-.23-ye*.32,Math.sin(ae)*fe),i.rotation.set((o()-.5)*.2,ae,(o()-.5)*.16),i.scale.set(.19+o()*.17,ye,.25+o()*.16),i.updateMatrix(),S.setMatrixAt(ce,i.matrix),S.setColorAt(ce,l.setHSL(.25+o()*.1,.09,.46+o()*.2))}S.castShadow=S.receiveShadow=!0,p.add(S);let H=[2.64,2.52,2.71,2.58][w],N=n(p,e(new xe(H,.014,6,160)),v,[0,-.145,0]);N.rotation.x=Math.PI/2,N.castShadow=!1;let z=t({color:"#e3c59b",emissive:"#d8ac72",emissiveIntensity:.6,transparent:!0,opacity:0,depthWrite:!1}),le=n(p,e(new xe(H+.055,.018,6,144)),z,[0,-.1,0]);le.rotation.x=Math.PI/2,le.castShadow=!1,u.push(le)});let E=t({color:"#497f79",metalness:.48,roughness:.14,clearcoat:1,clearcoatRoughness:.13,envMapIntensity:1.3},!0);E.onBeforeCompile=p=>{p.uniforms.uAtlasTime=a,p.vertexShader=`varying vec3 vPoolPosition;
`+p.vertexShader,p.vertexShader=p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPoolPosition = position;`),p.fragmentShader=`uniform float uAtlasTime;
varying vec3 vPoolPosition;
`+p.fragmentShader,p.fragmentShader=p.fragmentShader.replace("#include <color_fragment>",`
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
    `)},E.customProgramCacheKey=()=>"atlas-pool-caustic";let A=n(f[0],c,E,[-.28,.072,-1.15]);A.rotation.x=-Math.PI/2,A.scale.set(.45,.36,1),A.castShadow=!1;let _=n(f[0],e(new xe(.46,.035,10,80)),s.Chalk,[-.28,.069,-1.15]);_.rotation.x=Math.PI/2,_.scale.y=.8;let y=e(new lt(.014,.075,1,3));y.translate(0,.0375,0);let K=t({color:"#809660",roughness:.92,side:Le});K.onBeforeCompile=p=>{p.uniforms.uAtlasTime=a,p.vertexShader=`uniform float uAtlasTime;
`+p.vertexShader,p.vertexShader=p.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        transformed.x += sin(uAtlasTime * .85 + instanceMatrix[3].x * 3. + instanceMatrix[3].z * 2.) * position.y * .2;
      #endif
    `)},K.customProgramCacheKey=()=>"atlas-grass";let F=new me(y,K,760),D=Array.from({length:9},(p,w)=>[.53+Math.sin(w)*.16,-.85-w*.13]);for(let p=0;p<F.count;p++){let w=Math.PI+o()*Math.PI,b=1.15+o()*1.12,S=Math.cos(w)*b,H=Math.sin(w)*b,N=Math.hypot((S+.28)/.55,(H+1.15)/.45)<1,z=Math.abs(S+1.12)<.38,le=D.some(([ae,fe])=>Math.abs(S-ae)<.24&&Math.abs(H-fe)<.2);i.position.set(S,.045,H),i.rotation.set(0,o()*Math.PI,(o()-.5)*.18);let ce=N||z||le?0:.65+o()*.85;i.scale.set(ce,ce,ce),i.updateMatrix(),F.setMatrixAt(p,i.matrix),F.setColorAt(p,l.setHSL(.21+o()*.05,.23,.43+o()*.2))}F.receiveShadow=!0,f[0].add(F);let Z=[];f[1].traverse(p=>{p.isMesh&&p.material===s.Crystal&&Z.push(p)});let I=new Yt({color:"#c1e4df",transparent:!0,opacity:.24,depthWrite:!1});r.add(I),Z.forEach(p=>{let w=new gs(e(new Wr(p.geometry,28)),I);p.add(w)});let C=n(f[1],e(new As(.27,1)),s.Crystal,[1.1,1.6,.12]),L=n(f[1],e(new xe(.47,.012,6,64)),v,[1.1,1.6,.12]);L.rotation.set(.5,.2,.25);let V=new me(h,T,44);for(let p=0;p<V.count;p++){let w=p/V.count*Math.PI*2;i.position.set(Math.cos(w)*2.61,.61,Math.sin(w)*2.61),i.rotation.set(0,-w,0),i.scale.set(.015,.045,.12),i.updateMatrix(),V.setMatrixAt(p,i.matrix)}f[2].add(V);let M=n(f[2],e(new xe(1.44,.012,6,120)),v,[0,.086,0]);M.rotation.x=Math.PI/2,M.castShadow=!1,f[3].updateWorldMatrix(!0,!0);let U=new bs,B=new Q(0,-1,0),q=[],J=f[3].children.filter(p=>p.isMesh&&p.material===s.Porcelain);for(let p=-3;p<=3;p++)for(let w=-3;w<=3;w++){if(p*p+w*w>11||p<0&&w<0)continue;let b=p*.49,S=w*.49;U.set(new Q(b,4,S),B);let H=U.intersectObjects(J,!1)[0]?.point.y||0;for(let N=.21;N<H-.07;N+=.13)for(let z of[-1,1])o()>.45&&q.push([b+z*.165,N,S-.075,.008,.035,.065]),o()>.45&&q.push([b+.07,N,S+z*.175,.06,.035,.008])}let ie=new me(h,T,q.length);q.forEach(([p,w,b,S,H,N],z)=>{i.position.set(p,w,b),i.rotation.set(0,0,0),i.scale.set(S,H,N),i.updateMatrix(),ie.setMatrixAt(z,i.matrix)}),f[3].add(ie);let W=e(new Re);W.setAttribute("position",new at([0,.085,0,-.038,0,.022,0,-.085,0,0,.085,0,0,-.085,0,.038,0,.022],3)),W.computeVertexNormals();let re=t({color:"#e1b49a",roughness:.68,side:Le}),R=new me(W,re,28);R.frustumCulled=!1,f[0].add(R);let Y=Array.from({length:R.count},()=>o()*Math.PI*2),k=new Ee;k.position.set(1.1,1.6,.12),f[1].add(k);let $=e(new Xr(.13,0));for(let p=0;p<3;p++){let w=p/3*Math.PI*2,b=n(k,$,s.Crystal,[Math.cos(w)*.58,Math.sin(w)*.36,Math.sin(w)*.34]);b.rotation.set(.3,w,-.35),b.scale.set(.58,1.45,.58)}let j=new me(h,T,8);j.frustumCulled=!1,f[2].add(j);let pe=new jr,he=[[-1.64,.12,-.2],[-1.64,.12,1.12],[1.12,.12,1.12],[1.12,.12,-1.22],[-.88,.12,-1.22],[-.88,.12,-.2],[-1.64,.12,-.2]].map(p=>new Q(...p));for(let p=1;p<he.length;p++)pe.add(new Vr(he[p-1],he[p]));let ve=new Yt({color:"#bca889",transparent:!0,opacity:.36});r.add(ve);let be=new ms(e(new Re().setFromPoints(pe.getPoints(96))),ve);f[3].add(be);let se=new me(h,T,14);se.frustumCulled=!1,f[3].add(se);let x=new Q;return{windows:q.length,update(p,w,b=[0,0,0,0],S=0){a.value=p,T.emissiveIntensity=.5+S*3.1,I.opacity=.18+S*.18,C.position.y=1.6+Math.sin(p*.55)*.06,C.rotation.set(p*.06,p*.11,.2),L.rotation.z=.25+p*.035,k.rotation.set(.1,p*.14,-.12+Math.sin(p*.22)*.12),k.scale.setScalar(1+b[1]*.2);for(let H=0;H<R.count;H++){let N=Y[H],z=N+p*.13,le=.72+H%7*.21;i.position.set(Math.cos(z)*le,.45+H%5*.21+Math.sin(z*1.4+N)*.18,Math.sin(z)*le),i.rotation.set(z*.7,N+p*.27,Math.sin(p*.8+N)*.65),i.scale.setScalar(.34+b[0]*.38+H%3*.08),i.updateMatrix(),R.setMatrixAt(H,i.matrix)}R.instanceMatrix.needsUpdate=!0;for(let H=0;H<j.count;H++){let N=p*.24+H/j.count*Math.PI*2;i.position.set(Math.cos(N)*1.41,.12,Math.sin(N)*1.41),i.rotation.set(0,-N,0),i.scale.set(.026,.022+b[2]*.018,.1),i.updateMatrix(),j.setMatrixAt(H,i.matrix)}j.instanceMatrix.needsUpdate=!0;for(let H=0;H<se.count;H++){let N=(p*.035+H/se.count)%1;pe.getPoint(N,i.position),pe.getTangent(N,x),i.rotation.set(0,Math.atan2(x.x,x.z),0),i.scale.set(.025,.02+b[3]*.015,.08),i.updateMatrix(),se.setMatrixAt(H,i.matrix)}se.instanceMatrix.needsUpdate=!0,u.forEach((H,N)=>{H.material.opacity=N===w?.8:0,H.visible=N===w})}}}var Bn=(f,e,t)=>1-Math.pow(1-Ne.clamp((f-e)/(t-e),0,1),3);function mo({scene:f,root:e,geo:t,mat:n,materials:s}){let r={value:0},o={value:0},a={value:1},i={value:new G("#d97743")},l={value:new G("#245354")},u=new G("#245354"),c=new G("#254c73"),h=new G("#efac73"),d=new G("#92cbdc"),v=381,T=()=>(v=1664525*v+1013904223>>>0)/4294967296,g=x=>(s.add(x),x),E=new Ee;E.rotation.set(.16,-.34,-.22),e.add(E);let A=$e(n({color:"#768589",metalness:.96,roughness:.28,envMapIntensity:1.5}),.08),_=n({color:"#24383c",metalness:.82,roughness:.33,envMapIntensity:1.3}),y=$e(n({color:"#c26838",metalness:.8,roughness:.3,envMapIntensity:1.2}),.24),K=n({color:"#f1d7b1",emissive:"#efac73",emissiveIntensity:1.75,roughness:.3}),F=[],D=[],Z=(x,p,w=E)=>{let b=new Te(t(x),p);return w.add(b),b},I=new xs;I.moveTo(6.15,0),I.absarc(0,0,6.15,0,.4,!1),I.lineTo(Math.cos(.53)*5.49,Math.sin(.53)*5.49),I.absarc(0,0,5.49,.53,.12,!0),I.closePath();for(let x of[.17,.26,.35]){let p=new vs;p.absellipse(Math.cos(x)*5.87,Math.sin(x)*5.87,.027,.105,0,Math.PI*2,!0,x),I.holes.push(p)}let C=t(new Es(I,{depth:.14,steps:1,bevelEnabled:!0,bevelSegments:4,bevelSize:.015,bevelThickness:.018,curveSegments:24}));C.translate(-5.83,0,-.14);for(let x=0;x<12;x++){let p=x*Math.PI/6,w=new Ee;w.rotation.z=p,E.add(w);let b=new Te(C,x%4===1?y:A);b.position.set(5.83,0,-.11),b.castShadow=b.receiveShadow=!0,w.add(b),D.push(b),Z(new xe(6.12,.16,24,64,Math.PI/6*.77),A,w),Z(new xe(5.84,.065,16,64,Math.PI/6*.82),_,w);let S=Z(new xe(5.93,.026,12,64,Math.PI/6*.7),K,w);S.position.z=.09,Z(new qe(.15,.51,.5),x%3?A:y,w).position.set(6.01,-.16,0),F.push(w)}let L=new Ee;E.add(L),Z(new xe(5.55,.025,6,150,Math.PI*1.6),y,L).rotation.set(.4,.22,.45),Z(new xe(6.6,.012,5,180,Math.PI*1.8),A).rotation.set(.2,-.18,1.6);let U=new me(t(new qe(.025,1,.035)),y,96),B=new Ce;for(let x=0;x<U.count;x++){let p=x/U.count*Math.PI*2;B.position.set(Math.cos(p)*6.37,Math.sin(p)*6.37,.11),B.rotation.z=p-Math.PI/2,B.scale.set(1,x%8===0?.27:.105,1),B.updateMatrix(),U.setMatrixAt(x,B.matrix)}E.add(U);let q=t(new ct(.031,.031,.035,6));q.rotateX(Math.PI/2);let J=new me(q,A,96),ie=new me(t(new xe(.038,.009,6,16)),_,96);for(let x=0;x<J.count;x++){let w=Math.floor(x/8)*Math.PI/6+.04+x%8*.047;B.position.set(Math.cos(w)*6.14,Math.sin(w)*6.14,.165),B.rotation.set(0,0,w),B.scale.setScalar(1),B.updateMatrix(),J.setMatrixAt(x,B.matrix),ie.setMatrixAt(x,B.matrix)}E.add(J,ie);let W=t(new qe(1,1,1)),re=new me(W,_,72),R=new Ce;for(let x=0;x<re.count;x++){let p=T()*Math.PI*2,w=6.8+T()*2.8;R.position.set(Math.cos(p)*w,Math.sin(p)*w,(T()-.5)*5),R.rotation.set(T()*3,T()*3,T()*3);let b=.04+T()*.19;R.scale.set(b,b*(1+T()*3),b*.4),R.updateMatrix(),re.setMatrixAt(x,R.matrix)}E.add(re);let Y=new Ee;f.add(Y);let k=new Te(t(new ut(78,24,16)),g(new ge({side:cr,depthWrite:!1,uniforms:{uTime:r,uWarm:i,uCold:l,uNight:o},vertexShader:`
      varying vec3 vDirection;
      void main() {
        vDirection = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec3 vDirection;
      uniform float uTime;
      uniform float uNight;
      uniform vec3 uWarm;
      uniform vec3 uCold;
      void main() {
        vec3 d = normalize(vDirection);
        float vapor = sin(d.x * 8. + d.y * 5. + uTime * .025)
          * sin(d.z * 7. - d.y * 4. - uTime * .018) * .5 + .5;
        float horizon = pow(max(0., 1. - abs(d.y + .04)), 9.);
        float shaft = pow(max(0., dot(d, normalize(vec3(.35, .7, -.9)))), 7.);
        vec3 color = mix(vec3(.0018, .0045, .006), vec3(.0012, .0038, .008), uNight);
        color += uCold * horizon * (.018 + vapor * .012);
        color += uWarm * shaft * (.038 + vapor * .025);
        gl_FragColor = vec4(color, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})));k.frustumCulled=!1,k.renderOrder=-10,Y.add(k);let $=new Te(t(new lt(30,30)),g(new ge({transparent:!0,depthWrite:!1,blending:rt,uniforms:{uTime:r,uTint:i,uCold:l,uIntensity:a},vertexShader:`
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
      }`})));Y.add($);let j=new Float32Array(1100*3),pe=new Float32Array(1100),he=new Float32Array(1100);for(let x=0;x<pe.length;x++){let p=T()*Math.PI*2,w=5+T()*17;j[x*3]=Math.cos(p)*w,j[x*3+1]=(T()-.5)*26,j[x*3+2]=Math.sin(p)*w-6,pe[x]=.5+T()*2,he[x]=T()*Math.PI*2}let ve=t(new Re);ve.setAttribute("position",new _e(j,3)),ve.setAttribute("aSize",new _e(pe,1)),ve.setAttribute("aPhase",new _e(he,1));let be=new Ut(ve,g(new ge({transparent:!0,depthWrite:!1,blending:rt,uniforms:{uTime:r,uTint:i,uNight:o},vertexShader:`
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
      }`})));Y.add(be);let se=new Q;return{update({time:x,unfold:p,target:w,camera:b,after:S=0,arrival:H=1,assembly:N=1,color:z,night:le=0}){r.value=x,o.value=le,l.value.copy(u).lerp(c,le),K.emissive.copy(h).lerp(d,le*.75),K.emissiveIntensity=.75+Bn(N,.2,.94)*.6+le*.65,i.value.copy(z),Y.position.copy(w),k.position.copy(b.position).sub(w),b.getWorldDirection(se),$.position.copy(se).multiplyScalar(11),$.quaternion.copy(b.quaternion),a.value=.64+(1-p)*.25+le*.18,E.visible=p<.95||S>.05;let ce=(1+p*2.5)*(1.08-H*.08);E.scale.setScalar(ce),E.rotation.z=-.22+x*.022+(1-H)*.32,L.rotation.z=-x*.035,re.rotation.z=x*.012,F.forEach((ae,fe)=>{let ye=(fe+9)%12,Pe=(1-Bn(N,.05+ye*.018,.64+ye*.025))*(1-p),et=(1-Bn(N,.16+ye*.015,.81+ye*.015))*(1-p),je=fe*Math.PI/6;ae.position.x=Math.cos(je)*Pe*.12,ae.position.y=Math.sin(je)*Pe*.12,ae.position.z=Math.sin(x*.3+fe*.7)*.035*(1-p)+Pe*(.6+fe%3*.12),ae.rotation.y=p*(fe%2?.32:-.32),D[fe].rotation.y=.14+et*.72+p*.4,D[fe].rotation.z=et*-.08})},stats:{particles:pe.length,apertureSegments:F.length,apertureLeaves:D.length,apertureFasteners:J.count}}}function go(f,e,t){let n=new xs,s=f/2,r=e/2;return n.moveTo(-s+t,-r),n.lineTo(s-t,-r),n.quadraticCurveTo(s,-r,s,-r+t),n.lineTo(s,r-t),n.quadraticCurveTo(s,r,s-t,r),n.lineTo(-s+t,r),n.quadraticCurveTo(-s,r,-s,r-t),n.lineTo(-s,-r+t),n.quadraticCurveTo(-s,-r,-s+t,-r),n}function vo({root:f,geo:e,mat:t,mesh:n,materials:s,textures:r,colors:o,destinations:a,isDisposed:i}){let l=$e(t({color:"#a3b3ad",roughness:.26,metalness:.94,envMapIntensity:1.25})),u=$e(t({color:"#b9714c",roughness:.3,metalness:.84,envMapIntensity:1.1}),.24),c=t({color:"#e6edda",emissive:"#dfd7b9",emissiveIntensity:.85,roughness:.35,metalness:.55}),h=new Ee;f.add(h);let d=go(1.7,1.26,.16);d.holes.push(new vs(go(1.49,1.05,.08).getPoints(8).reverse()));let v=e(new Es(d,{depth:.075,steps:1,bevelEnabled:!0,bevelSegments:4,bevelSize:.023,bevelThickness:.023,curveSegments:16}));v.translate(0,0,-.04);let T=e(new qe(1.5,.018,.024)),g=e(new ut(.023,20,12)),E=e(new lt(1.42,.85)),A=e(new ct(.02,.02,.028,6));A.rotateX(Math.PI/2);let _=new ws,y=["anime","lab","arena","axon"],K=[],F=0,D=new Ce,Z=a.map((U,B)=>{let q=new Ee;h.add(q),n(q,v,B===1?u:l),n(q,T,B===1?u:l,[0,.29,.025]);for(let Y=0;Y<3;Y++)n(q,g,c,[-.55+Y*.105,.415,.027]);let J;K.push(new Promise(Y=>{J=Y}));let ie=_.load(`/assets/images/project-${y[B]}.webp`,Y=>{i()?Y.dispose():F++,J()},void 0,()=>J());ie.colorSpace=Oe,ie.repeat.set(1,.9),ie.offset.y=.05,ie.anisotropy=4,r.add(ie);let W=t({color:"#d9e5e0",map:ie,emissive:"#ffffff",emissiveMap:ie,emissiveIntensity:.28,roughness:.23,metalness:.05,clearcoat:.6,clearcoatRoughness:.2,envMapIntensity:.25,side:Le},!0),re=n(q,E,W,[0,-.13,.035]);re.castShadow=!1;let R=new me(A,u,4);return[[-.77,-.53],[.77,-.53],[-.77,.53],[.77,.53]].forEach(([Y,k],$)=>{D.position.set(Y,k,.057),D.updateMatrix(),R.setMatrixAt($,D.matrix)}),q.add(R),q}),I=n(h,e(new xe(1.3,.024,12,240)),u);I.rotation.set(.8,.3,-.5);let C=new me(e(new qe(.017,.07,.024)),l,64);for(let U=0;U<C.count;U++){let B=U/C.count*Math.PI*2;D.position.set(Math.cos(B)*1.31,Math.sin(B)*1.31,.02),D.rotation.z=B-Math.PI/2,D.scale.y=U%8===0?1.7:1,D.updateMatrix(),C.setMatrixAt(U,D.matrix)}I.add(C);let L=a.map((U,B)=>{let q=new zr(new Q,new Q(U[0]*.15,U[1]*.85,-1.2),new Q(U[0]*1.15,U[1]*.35,-1.1),new Q(...U)),J=t({color:o[B],metalness:.65,roughness:.32,emissive:o[B],emissiveIntensity:.18,transparent:!0,opacity:.4,depthWrite:!1}),ie={value:0},W={value:0};J.onBeforeCompile=R=>{R.uniforms.uRouteTime=ie,R.uniforms.uRouteSelection=W,R.vertexShader=`varying vec2 vRoute;
`+R.vertexShader,R.vertexShader=R.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRoute = uv;`),R.fragmentShader=`varying vec2 vRoute;
uniform float uRouteTime;
uniform float uRouteSelection;
`+R.fragmentShader,R.fragmentShader=R.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        float routeHead = fract(vRoute.x - uRouteTime * .12 + ${(.19*B).toFixed(2)});
        float routeTail = exp(-routeHead * 31.);
        totalEmissiveRadiance += diffuse * routeTail * (1.8 + uRouteSelection * 2.4);
      `)},J.customProgramCacheKey=()=>"atlas-route-current-"+B;let re=new Te(e(new qr(q,72,.012,6,!1)),J);return f.add(re),{curve:q,line:re,clock:ie,selection:W}}),V=new me(e(new ut(1,8,6)),c,12),M=new Ce;for(let U=0;U<V.count;U++)V.setColorAt(U,o[Math.floor(U/3)]);return V.frustumCulled=!1,f.add(V),{ready:Promise.all(K),update({time:U,unfold:B,arrival:q,focus:J,night:ie=0}){c.emissiveIntensity=.65+ie*1.6;let W=1-Ne.smoothstep(B,.05,.85);h.visible=V.visible=W>.01,h.scale.setScalar(W*(.85+q*.15)),h.rotation.set(.2+Math.sin(U*.12)*.08,-.38+Math.sin(U*.09)*.16,-.16),Z.forEach((re,R)=>{let Y=(R-1.5)*(.17+(1-q)*.2);re.position.set(Y*.78,Y*.32+J[R]*.11,Y*1.3+J[R]*.72),re.rotation.set(Y*.26,Y*.65*(1-J[R]),Y*-.34*(1-J[R])),re.scale.setScalar(1+J[R]*.12)}),I.rotation.z=-.5+U*.06,L.forEach(({curve:re,line:R,clock:Y,selection:k},$)=>{Y.value=U,k.value=J[$],R.visible=W>.01,R.material.opacity=(.38+J[$]*.38)*W,R.material.emissiveIntensity=.12+ie*.65+J[$]*.35;for(let j=0;j<3;j++)re.getPoint((U*.1+j/3+$*.19)%1,M.position),M.scale.setScalar((.022+J[$]*.022)*W),M.updateMatrix(),V.setMatrixAt($*3+j,M.matrix)}),V.instanceMatrix.needsUpdate=!0},stats(){return{coreFrames:Z.length,coreScreens:F,coreFasteners:16,coreGraduations:C.count,routeLights:V.count}}}}var To=Math.PI*2,Zo=Ne.smoothstep,Ls=(f,e,t)=>1-Math.pow(1-Ne.clamp((f-e)/(t-e),0,1),3);function xo(f){let e=new ps;e.background=new G("#242e32");let t=new lt(1,1),n=[];[{at:[-5,8,5],size:[5,8],color:"#fff0d1",power:4.1},{at:[6,3,-4],size:[2,10],color:"#c7edf7",power:3.6},{at:[1,-5,4],size:[8,2],color:"#7dada4",power:.85},{at:[-7,0,-3],size:[1.2,7],color:"#e4a178",power:2.2},{at:[0,10,-1],size:[8,5],color:"#eef5ed",power:1.5}].forEach(({at:o,size:a,color:i,power:l})=>{let u=new ke({color:new G(i).multiplyScalar(l),side:Le});n.push(u);let c=new Te(t,u);c.position.set(...o),c.scale.set(...a,1),c.lookAt(0,0,0),e.add(c)});let r=new Hr(f);try{return r.fromScene(e,.035)}finally{t.dispose(),n.forEach(o=>o.dispose()),r.dispose()}}function Eo(){return new At(new ge({depthTest:!1,depthWrite:!1,uniforms:{tDiffuse:{value:null},uResolution:{value:new de(1,1)},uFocus:{value:new de(.56,.57)},uTravel:{value:0},uNight:{value:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform vec2 uResolution;
      uniform vec2 uFocus;
      uniform float uTravel;
      uniform float uNight;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv - uFocus;
        float edge = smoothstep(.23, .8, length(p));
        // Less than a pixel of dispersion only at the periphery while moving.
        vec2 shift = p / uResolution * edge * uTravel * .65;
        vec3 color = texture2D(tDiffuse, vUv).rgb;
        color.r = texture2D(tDiffuse, vUv + shift).r;
        color.b = texture2D(tDiffuse, vUv - shift).b;
        float luma = dot(color, vec3(.2126, .7152, .0722));
        vec3 shadows = mix(vec3(.91, .98, 1.035), vec3(.86, .98, 1.08), uNight);
        vec3 highlights = vec3(1.035, 1.008, .965);
        color *= mix(shadows, highlights, smoothstep(.04, .8, luma));
        color *= 1. - edge * .13;
        gl_FragColor = vec4(color, 1.);
      }
    `}))}function Ao({root:f,worlds:e,geo:t,mat:n,materials:s,colors:r}){let o={value:0},a={value:0},i={value:new Ir},l={value:new G("#d4a272")},u=new G("#d4a272"),c=new G("#8ac8d3"),h={value:1},d={value:1},v={value:1},T=k=>(s.add(k),k),g=new Ee;g.position.z=-1.45,g.rotation.set(.12,-.15,-.08),f.add(g);let E=T(new ge({transparent:!0,depthWrite:!1,side:Le,extensions:{derivatives:!0},blending:rt,uniforms:{uTime:o,uTint:l,uVisibility:h,uFocus:i,uNight:a,uAssembly:d},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      uniform float uTime;
      uniform float uVisibility;
      uniform float uNight;
      uniform float uAssembly;
      uniform vec3 uTint;
      uniform vec4 uFocus;
      float fineLine(float value, float width) {
        float footprint = max(fwidth(value), .0005);
        return 1. - smoothstep(width, width + footprint * 1.3, abs(value));
      }
      void main() {
        vec2 p = (vUv - .5) * 2.;
        float r = length(p);
        float a = atan(p.y, p.x);
        float rim = fineLine(r - .965, .0011) + fineLine(r - .93, .0006) * .5;
        float band = smoothstep(.57, .67, r) * (1. - smoothstep(.9, .92, r));
        float phase = a + sin(a * 3. - uTime * .07) * .11;
        float wave = r * 40. + sin(phase * 4. + r * 4.) * .68;
        // Differentiate before fract: differentiating its seam creates wide
        // flashes and broken lines as the etching moves across pixel centers.
        float ringFootprint = max(fwidth(wave), .001);
        float rings = (1. - smoothstep(.012, .012 + ringFootprint * .72, abs(fract(wave) - .5))) * band;
        rings *= 1. - smoothstep(.48, 1., ringFootprint);
        float ribs = fineLine(sin(a * 96.), .035) * smoothstep(.937, .945, r) * (1. - smoothstep(.956, .963, r));
        float beam = pow(max(0., cos(a - uTime * .08)), 36.);
        float selected = pow(max(0., dot(normalize(p + .0001), normalize(vec2(-2.8, 2.55)))), 12.) * uFocus.x;
        selected += pow(max(0., dot(normalize(p + .0001), normalize(vec2(2.65, 2.2)))), 12.) * uFocus.y;
        selected += pow(max(0., dot(normalize(p + .0001), normalize(vec2(2.8, -2.2)))), 12.) * uFocus.z;
        selected += pow(max(0., dot(normalize(p + .0001), normalize(vec2(-2.75, -2.55)))), 12.) * uFocus.w;
        float inner = fineLine(r - .25 - sin(a * 6. + uTime * .12) * .006, .001);
        // One calibration sweep follows the physical lens seating. Its light
        // stays on the engraved lines; it never washes over the architecture.
        float calibrated = smoothstep(r - .1, r + .05, uAssembly * 1.18);
        float reading = exp(-pow((r - uAssembly * 1.22) * 24., 2.)) * (1. - smoothstep(.86, 1., uAssembly));
        float alpha = (rim * .24 + rings * (.025 + calibrated * .022 + beam * .1 + selected * .18 + reading * .28)
          + ribs * (.12 + calibrated * .16) + inner * .16) * uVisibility;
        alpha *= 1. + uNight * .22;
        vec3 color = mix(uTint, vec3(.35, .76, .8), smoothstep(-.5, .7, p.x));
        gl_FragColor = vec4(color * 1.1, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})),A=new Te(t(new Ts(5.95,192)),E);g.add(A);let _=n({color:"#91aaa9",roughness:.25,metalness:.94,envMapIntensity:1.15}),y=n({color:"#c58f66",roughness:.27,metalness:.88,envMapIntensity:1.2}),K=[[1.24,-.22],[1.34,-.22],[1.38,-.16],[1.38,-.07],[1.31,-.04],[1.31,.09],[1.27,.12],[1.24,.12]].map(([k,$])=>new de(k,$)),F=new Te(t(new Kr(K,128)),_);F.rotation.x=Math.PI/2,F.position.z=1.12,F.castShadow=F.receiveShadow=!0,g.add(F);let D=new Ee;D.position.z=1.02,g.add(D);let Z=new Te(t(new xe(1.61,.026,12,192)),y);Z.rotation.set(.44,.8,-.3);let I=new Te(t(new xe(1.78,.018,10,192)),_);I.rotation.set(-.72,-.22,.28),D.add(Z,I);let C=new me(t(new qe(.015,.055,.025)),y,96),L=new Ce;for(let k=0;k<C.count;k++){let $=k/C.count*To;L.position.set(Math.cos($)*1.38,Math.sin($)*1.38,1.31),L.rotation.z=$-Math.PI/2,L.scale.set(1,k%8?1:1.8,1),L.updateMatrix(),C.setMatrixAt(k,L.matrix)}g.add(C);let V=T(new ge({transparent:!0,depthWrite:!1,side:ls,uniforms:{uTime:o,uNight:a,uVisibility:h,uTint:l},vertexShader:`
      varying vec3 vNormal;
      varying vec3 vView;
      varying vec3 vLocal;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.);
        vNormal = normalize(normalMatrix * normal);
        vView = -view.xyz;
        vLocal = position;
        gl_Position = projectionMatrix * view;
      }
    `,fragmentShader:`
      varying vec3 vNormal;
      varying vec3 vView;
      varying vec3 vLocal;
      uniform float uTime;
      uniform float uNight;
      uniform float uVisibility;
      uniform vec3 uTint;
      void main() {
        float fresnel = pow(1. - max(0., dot(normalize(vNormal), normalize(vView))), 3.);
        float reflection = pow(max(0., dot(normalize(vNormal), normalize(vec3(-.5, .8, .4)))), 46.);
        float film = .5 + .5 * sin(fresnel * 12. + vLocal.y * 2.);
        vec3 color = mix(vec3(.22, .55, .6), uTint, film);
        color += reflection * vec3(.85, .94, .92);
        float alpha = fresnel * (.24 + uNight * .08) + reflection * .35 + .014;
        gl_FragColor = vec4(color, alpha * uVisibility);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})),M=new Te(t(new ut(1.24,64,32)),V);M.scale.z=.5,M.position.z=1.64,g.add(M);let U=960,B=U,q=new Float32Array(U*4),J=new Float32Array(U*3),ie=9031,W=()=>(ie=1664525*ie+1013904223>>>0)/4294967296;for(let k=0;k<U;k++)q.set([W()*To,W(),W(),W()],k*4);let re=t(new Re);re.setAttribute("position",new _e(J,3)),re.setAttribute("aOrbit",new _e(q,4));let R=new Ut(re,T(new ge({transparent:!0,depthWrite:!1,blending:rt,uniforms:{uTime:o,uVisibility:h,uTint:l,uPixelRatio:v,uNight:a},vertexShader:`
      attribute vec4 aOrbit;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vAlpha;
      varying float vMix;
      void main() {
        float a = aOrbit.x + uTime * (.018 + aOrbit.y * .012);
        float radius = 4.85 + aOrbit.y * 1.36;
        vec3 p = vec3(cos(a) * radius, sin(a) * radius, sin(a * 2. + aOrbit.z * 6.28) * .42 - .2);
        vec4 view = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * view;
        gl_PointSize = clamp((.35 + aOrbit.w * .8) * 44. * uPixelRatio / max(1., -view.z), .65, 3.5 * uPixelRatio);
        vAlpha = (.15 + aOrbit.w * .35) * (.45 + .55 * pow(.5 + .5 * cos(a + .8), 3.));
        vMix = .5 + .5 * cos(a);
      }
    `,fragmentShader:`
      uniform vec3 uTint;
      uniform float uVisibility;
      uniform float uNight;
      varying float vAlpha;
      varying float vMix;
      void main() {
        float d = length(gl_PointCoord - .5) * 2.;
        float alpha = (1. - smoothstep(.05, 1., d)) * vAlpha * uVisibility * (1. + uNight * .5);
        gl_FragColor = vec4(mix(uTint, vec3(.4, .8, .85), vMix) * 1.7, alpha);
      }
    `})));R.frustumCulled=!1,g.add(R);let Y=e.map((k,$)=>{let j={value:.25},pe=T(new ge({transparent:!0,depthWrite:!1,side:Le,blending:rt,uniforms:{uTime:o,uTint:{value:r[$]},uStrength:j,uNight:a},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }
      `,fragmentShader:`
        varying vec2 vUv;
        uniform float uTime;
        uniform vec3 uTint;
        uniform float uStrength;
        uniform float uNight;
        void main() {
          vec2 p = (vUv - .5) * 2.;
          float r = length(p);
          float a = atan(p.y, p.x);
          float ring = exp(-pow((r - .8) * 140., 2.));
          float pool = exp(-r * r * 5.) * .15;
          float arcs = exp(-pow((r - .87) * 170., 2.)) * pow(.5 + .5 * sin(a * 3. + uTime * .16), 8.);
          float alpha = (pool + ring * .5 + arcs * .4) * uStrength * (1. + uNight * .35);
          gl_FragColor = vec4(uTint, alpha);
        }
      `})),he=new Te(t(new lt(7.3,7.3)),pe);return he.position.y=-.44,he.rotation.x=-Math.PI/2,k.add(he),{halo:he,strength:j}});return{update({time:k,unfold:$,arrival:j,assembly:pe=1,focus:he,night:ve,mobile:be,ratio:se}){o.value=k,a.value=ve,i.value.set(...he),h.value=(1-Zo($,.12,.86))*(.45+j*.55),d.value=Ls(pe,.2,1),g.visible=h.value>.005,g.scale.setScalar(1+$*.7),l.value.copy(u).lerp(c,ve*.65),he.forEach((b,S)=>l.value.lerp(r[S],b*.55));let x=1-Ls(pe,.04,.65),p=1-Ls(pe,.15,.83),w=1-Ls(pe,.32,1);F.position.z=1.12+x*.82,C.position.z=x*.82,A.rotation.z=-x*.14,D.position.z=1.02+p*.48,D.rotation.z=k*.035+p*.42,Z.rotation.y=.8+Math.sin(k*.11)*.22+p*.55,I.rotation.x=-.72+Math.sin(k*.09)*.13-p*.7,M.position.z=1.64+w*1.35,M.scale.z=.5+w*.06,v.value=se,B=be?420:U,re.setDrawRange(0,B),Y.forEach(({strength:b,halo:S},H)=>{b.value=.14+he[H]*.68+$*.07,S.scale.setScalar(1+he[H]*.045)})},stats(){return{opticalEtchings:!0,opticalMotes:B,opticalGraduations:C.count,worldHalos:Y.length}}}}var ht=Ne.clamp,ne=Ne.lerp,ft=(f,e,t)=>{let n=ht((t-f)/(e-f),0,1);return n*n*(3-2*n)},yo=(f,e,t)=>1-Math.pow(1-ht((t-f)/(e-f),0,1),3),wo=["#070c0e","#0b1410","#071218","#170e09","#0c1415"].map(f=>new G(f)),Ht=["#e77b3b","#b9c384","#6cc6da","#f58a41","#9bced1"].map(f=>new G(f));async function pa(f,{signal:e}={}){let t=new Lr({canvas:f,alpha:!0,antialias:!0,stencil:!1,powerPreference:"high-performance"});t.outputColorSpace=Oe,t.toneMapping=cs,t.toneMappingExposure=1.03,t.shadowMap.enabled=!0,t.shadowMap.type=lr,t.shadowMap.autoUpdate=!1,t.info.autoReset=!1;let n=new ps,s=new hs(40,1,.1,150),r=new Ee;n.add(r);let o=new Set,a=new Set,i=new Set,l=new Cs().setDecoderPath("/assets/3d/draco/").setWorkerLimit(2),u,c=!1,h=1,d=-1,v=-1,T=-1,g=-1,E=-1,A=-1,_=-1,y=2.8,K=[0,0,0,0],F=-1,D=0,Z=0,I=-1,C=0,L=0,V=1,M,U=!1,B=!1,q=!1,J=1/0,ie=1/0,W=new bs,re=new de,R=new Q,Y=new Q,k=new G,$=new G,j=new Q,pe=new Q;function he(){c||(c=!0,ve(),o.forEach(S=>S.dispose()),a.forEach(S=>S.dispose()),i.forEach(S=>S.dispose()),u?.dispose(),n.traverse(S=>{S.isLight&&S.shadow?.dispose()}),l.dispose(),t.dispose())}function ve(){M&&(M.passes.forEach(S=>S.dispose()),M.ao?.noiseTexture?.dispose(),M.ao?.ssaoMaterial?.dispose(),M.composer.dispose(),M=null)}function be(){if(M||U)return;let S=new Is(t);M={composer:S,passes:[]};try{let H=new Ps(n,s),N=new ns(n,s,1,1,12);N.kernelRadius=.52,N.minDistance=8e-4,N.maxDistance=.035;let z=N.overrideVisibility.bind(N);N.overrideVisibility=()=>{z(),n.traverse(fe=>{fe.isMesh&&fe.material?.depthWrite===!1&&(fe.visible=!1)})},M.ao=N;let le=new zt(new de(1,1),.38,.4,1.25);M.bloom=le;let ce=Eo();M.optical=ce,M.passes.push(H,N,le,ce,new Hs);let ae=new At(fo);M.fxaa=ae,M.passes.push(ae),M.passes.forEach(fe=>S.addPass(fe))}catch(H){ve(),U=!0,console.warn("[atlas] Contact shading unavailable:",H.message)}}function se(S){return o.add(S),S}function x(S,H=!1){let N=H?new ze(S):new Zt(S);return a.add(N),N}function p(S,H,N,z=[0,0,0]){let le=new Te(H,N);return le.position.set(...z),le.castShadow=le.receiveShadow=!0,S.add(le),le}let w=71;function b(){return w=1664525*w+1013904223>>>0,w/4294967296}try{let Gn=function(m,P){let O=[],ee=[];P.forEach(([Ae,He,X,Ue])=>{ee.push([new Q(Ae,.055,He),new Q(Ae+.05,X*.77,He),X*.036]);for(let Ye=0;Ye<11;Ye++){let mt=Ye*2.399,Xe=new Q(Ae,X*(.35+Ye*.037),He),Qe=new Q(Ae+Math.cos(mt)*Ue*.62,X*(.62+b()*.27),He+Math.sin(mt)*Ue*.62);ee.push([Xe,Qe,X*.015]);for(let we=0;we<3;we++){let Kt=mt+(we-1)*.75;ee.push([Qe,new Q(Qe.x+Math.cos(Kt)*Ue*.32,Qe.y+X*(.06+b()*.11),Qe.z+Math.sin(Kt)*Ue*.32),X*.0045])}}for(let Ye=0;Ye<Math.round(1750*Ue/.62);Ye++){let mt=b()*Math.PI*2,Xe=b()*2-1,Qe=Math.cbrt(b())*Ue,we=Math.sqrt(1-Xe*Xe);O.push([Ae+Math.cos(mt)*Qe*we,X*.87+Xe*Qe*.66,He+Math.sin(mt)*Qe*we])}});let Ke=new me(St,st,O.length);kn+=O.length,O.forEach((Ae,He)=>{Se.position.set(...Ae),Se.rotation.set(b()*3,b()*6,b()*3);let X=.03+b()*.028;Se.scale.set(X,X,X),Se.updateMatrix(),Ke.setMatrixAt(He,Se.matrix),Ke.setColorAt(He,k.setHSL(.215+b()*.05,.25+b()*.2,.28+b()*.22))}),Ke.castShadow=Ke.receiveShadow=!0,m.add(Ke);let We=new me(Ct,Mo,ee.length);ee.forEach(([Ae,He,X],Ue)=>{Os.subVectors(He,Ae),Se.position.copy(Ae).add(He).multiplyScalar(.5),Se.quaternion.setFromUnitVectors(bo,Os.clone().normalize()),Se.scale.set(X,Os.length(),X),Se.updateMatrix(),We.setMatrixAt(Ue,Se.matrix)}),We.castShadow=We.receiveShadow=!0,m.add(We)},S=await fetch("/assets/3d/worlds-atlas.glb",{signal:e});if(!S.ok)throw new Error("Atlas asset: "+S.status);let H=await S.arrayBuffer();e?.throwIfAborted();let N=await new Rs().setDRACOLoader(l).parseAsync(H,"/assets/3d/");N.scene.traverse(m=>{m.isMesh&&(o.add(m.geometry),(Array.isArray(m.material)?m.material:[m.material]).forEach(P=>a.add(P)))}),e?.throwIfAborted();let z=[0,1,2,3].map(m=>N.scene.getObjectByName("world_"+m));if(z.some(m=>!m))throw new Error("Atlas is missing a world");r.add(N.scene);let le={value:0},ce={Porcelain:yt(x({color:"#d8d9c8",roughness:.48,metalness:.04,envMapIntensity:.55})),Chalk:yt(x({color:"#ede7d6",roughness:.78,envMapIntensity:.32}),.16),Basalt:yt(x({color:"#37483f",roughness:.79,envMapIntensity:.5}),.26),Vermilion:yt(x({color:"#bf5837",roughness:.42,metalness:.16,envMapIntensity:.72}),.1),Chrome:$e(x({color:"#bacac4",roughness:.21,metalness:1,envMapIntensity:1.3})),Copper:$e(x({color:"#b37b4b",roughness:.29,metalness:.88,envMapIntensity:1.15}),.18),Glass:x({color:"#294e57",roughness:.17,metalness:.4,clearcoat:.9,clearcoatRoughness:.1,envMapIntensity:1.2},!0),Seating:yt(x({color:"#d48d69",roughness:.39,metalness:.02,clearcoat:.25,clearcoatRoughness:.28,envMapIntensity:.5},!0),.04),Lantern:x({color:"#ead2a4",emissive:"#ffb05e",emissiveIntensity:.85,roughness:.18,clearcoat:.8,envMapIntensity:.4},!0),CrystalCore:Un(x({color:"#3d7f91",roughness:.17,metalness:.18,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1},!0),le),Moss:yt(x({color:"#4a6241",roughness:.97,envMapIntensity:.2}),.25),Crystal:Un(x({color:"#a7d0d6",roughness:.09,metalness:.035,clearcoat:1,clearcoatRoughness:.07,iridescence:.22,iridescenceIOR:1.35,iridescenceThicknessRange:[120,340],transmission:.5,thickness:.7,attenuationColor:"#6daeb8",attenuationDistance:1.8,ior:1.5,envMapIntensity:1.25},!0),le)};N.scene.traverse(m=>{if(!m.isMesh)return;let P=ce[m.material.name];P&&(m.material=P),m.castShadow=m.receiveShadow=!0,D++,Z+=(m.geometry.index?.count||m.geometry.attributes.position.count)/3}),u=xo(t),n.environment=u.texture;let ae=new Pt(16769461,2.45);ae.position.set(-5,10,7),ae.castShadow=!0,ae.shadow.mapSize.set(2048,2048),Object.assign(ae.shadow.camera,{left:-7,right:7,top:9,bottom:-9,near:.5,far:45}),ae.shadow.bias=-25e-5,ae.shadow.normalBias=.009,n.add(ae,ae.target);let fe=new Pt(10410222,2.25);fe.position.set(5,7,-7);let ye=new Pt(13492154,.38);ye.position.set(6,1,8);let Pe=new Pt(11584947,.62);Pe.position.set(-3,-7,8);let et=new eo(15068902,2635818,.45),je=new Ms(16760183,0,8,2);n.add(fe,fe.target,ye,ye.target,Pe,Pe.target,et,je);let Vt=new G("#ffe1b5"),wt=new G("#8cbed2"),Mt=new G("#9ed8ee"),bt=new G("#a6cdea"),Rt=new G("#6fa2c7"),rs=["#ffd298","#ffb16b","#8fe3ec","#ffb97d","#f1c799"].map(m=>new G(m)),St=se(new Re),os=[],is=[],as=[],tt=8,Fe=2;for(let m=0;m<=tt;m++){let P=m/tt;for(let O=0;O<=Fe;O++){let ee=O/Fe*2-1,Ke=Math.sin(P*Math.PI)*.42;os.push(ee*Ke,(P-.5)*1.9,Math.sin(P*Math.PI)*.18*(1-ee*ee)+ee*ee*.065),is.push(O/Fe,P)}}for(let m=0;m<tt;m++)for(let P=0;P<Fe;P++){let O=m*(Fe+1)+P,ee=O+Fe+1;as.push(O,ee,O+1,ee,ee+1,O+1)}St.setAttribute("position",new at(os,3)),St.setAttribute("uv",new at(is,2)),St.setIndex(as),St.computeVertexNormals();let Ct=se(new ct(.65,1,1,14,5)),st=x({color:"#a2b382",roughness:.78,side:Le,clearcoat:.15,clearcoatRoughness:.7,envMapIntensity:.4},!0),dt={value:0};st.onBeforeCompile=m=>{m.uniforms.uFoliageTime=dt,m.vertexShader=`uniform float uFoliageTime;
`+m.vertexShader,m.vertexShader=m.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          transformed.z += sin(uFoliageTime * 1.15 + instanceMatrix[3].x * 4. + instanceMatrix[3].z * 3.) * uv.y * uv.y * .085;
        #endif
      `)},st.customProgramCacheKey=()=>"atlas-curved-foliage";let Mo=x({color:"#6b6950",roughness:.92}),Se=new Ce,bo=new Q(0,1,0),Os=new Q,kn=0;Gn(z[0],[[-1.1,-.8,1.45,.62],[1.45,-.65,1.14,.48],[-.4,-1.7,.83,.38],[1.7,.3,1.05,.4]]),Gn(z[3],[[-1.32,-1.1,.52,.28],[-.7,-1.5,.61,.3],[-1.7,-.4,.45,.25]]);let Ro=se(new As(1,0)),Fs=new me(Ro,ce.Moss,100);for(let m=0;m<100;m++){let P=b()*Math.PI*2,O=1.2+b()*1.1;Se.position.set(Math.cos(P)*O,.065,Math.sin(P)*O),Se.rotation.set(b(),b()*6,0);let ee=.035+b()*.07;Se.scale.set(ee*1.7,ee*.5,ee),Se.updateMatrix(),Fs.setMatrixAt(m,Se.matrix)}Fs.receiveShadow=!0,z[0].add(Fs);let _t=new Ee;_t.position.set(.12,1.06,.08),_t.rotation.set(.3,.25,-.34),z[1].add(_t);let So=p(_t,se(new xe(1.88,.027,16,240)),ce.Chrome);So.rotation.x=.36,p(_t,se(new xe(1.67,.019,12,200)),ce.Copper).rotation.set(.75,-.55,.1),p(_t,se(new ut(.125,20,12)),ce.Chrome,[1.85,.35,0]);let zn=p(z[2],se(new Qr(.39,.105,224,32,2,3)),ce.Chrome,[0,.84,0]);zn.rotation.set(.1,.3,-.2);let Vn=po({worlds:z,geo:se,mat:x,mesh:p,finishes:ce,materials:a,random:b}),jn=mo({scene:n,root:r,geo:se,mat:x,materials:a}),Kn=Ao({root:r,worlds:z,geo:se,mat:x,materials:a,colors:Ht.slice(1)}),Co=se(new ct(2.8,2.8,2.15,16)),Wn=new ke;a.add(Wn);let _o=z.map((m,P)=>{let O=new Te(Co,Wn);return O.position.y=.55,O.visible=!1,O.userData.world=P,m.add(O),O}),Xn=[[-2.8,2.55,.15],[2.65,2.2,-.65],[2.8,-2.2,.15],[-2.75,-2.55,.6]],pt=[0,0,0,0],jt=[0,0,0,0],Dt=1,Lt=0,Qn=0,Io=se(new xe(2.87,.016,5,96)),Us=z.map((m,P)=>{let O=x({color:Ht[P+1],emissive:Ht[P+1],emissiveIntensity:.7,roughness:.32,metalness:.45,transparent:!0,opacity:.2,depthWrite:!1}),ee=p(m,Io,O,[0,-.05,0]);return ee.rotation.x=Math.PI/2,ee.castShadow=ee.receiveShadow=!1,ee}),Bs=vo({root:r,geo:se,mat:x,mesh:p,materials:a,textures:i,colors:Ht.slice(1),destinations:Xn,isDisposed:()=>c}),Po=[...a].filter(m=>m.isMeshStandardMaterial).map(m=>({material:m,intensity:m.envMapIntensity})),No=[Math.PI+.25,-.2,.52,Math.PI+.3],qn=z.map(m=>[m.rotation.x,m.rotation.z]),Yn=[.14,.2,.8,-.27,.5],Zn=[.32,.59,.48,.69,.54],Jn=[22.8,8.9,9.4,8.8,9],Ho=[[-.65,.2],[.95,-.3],[-.65,.6],[.75,.1]],Do=f.closest(".worlds"),Lo=[[[0,1.46,2.45],[-.28,.16,-1.15]],[[.1,1.9,.08],[1.1,1.6,.12]],[[-1.85,.45,-.8],[0,.9,0]],[[.95,1.52,1.87],[-1.32,.52,-1.1]]].map(m=>m.map(P=>new Q(...P)));return{resize(m,P,O){if(m=Math.max(1,Math.round(m)),P=Math.max(1,Math.round(P)),!(m===C&&P===L&&O===V)){if(C=m,L=P,V=O,q=m<=700,J=ie=1/0,h=m/Math.max(P,1),t.setPixelRatio(O),t.setSize(m,P,!1),s.aspect=h,s.updateProjectionMatrix(),B=m>=580&&P>=430&&t.capabilities.isWebGL2,B&&be(),M&&B){let ee=Math.min(O,1.2);M.composer.setPixelRatio(ee),M.composer.setSize(m,P),M.ao.setSize(Math.round(m*ee*.5),Math.round(P*ee*.5)),M.fxaa.material.uniforms.resolution.value.set(1/(m*ee),1/(P*ee)),M.optical.uniforms.uResolution.value.set(m*ee,P*ee)}t.shadowMap.needsUpdate=!0}},render({progress:m=0,turn:P=0,time:O=0,pointer:ee=[0,0],after:Ke=0,poster:We=!1,inspection:Ae=0,inspectionStage:He=1,night:X=0,detail:Ue=0}){if(c)return;let Ye=ht(O-Qn,0,.08);Qn=O;let mt=Ye>0?1-Math.exp(-Ye*9):1,Xe=We?1:1-Math.exp(-O*2.6);Dt=We?1:ht(O/2.4,0,1);let Qe=ht(m*4,0,4)*(1-ft(0,.38,Ke)),we=ne(Qe,ht(He,1,4),Ae),Kt=C>=580&&Math.abs(we-2)<.45?.5:0;ce.Crystal.transmission!==Kt&&(ce.Crystal.transmission=Kt,ce.Crystal.needsUpdate=!0);let De=Math.min(3,Math.floor(we)),gt=De+1,nt=ft(0,1,we-De),oe=ft(0,.8,we);Lt=De>0?ft(0,.28,nt)*(1-ft(.62,1,nt)):0;let Ot=C>1050&&!We?(1-oe)*(1-Ae)*(1-ft(0,.18,Ke)):0,$n=Math.max(1,ne(.86,.96,oe)/h);y=ne(2.8,14*$n,oe),r.position.x=0,r.position.y=Math.sin(O*.4)*.055*(1-oe),r.rotation.set(0,P+Math.sin(O*.13)*.035*(1-oe),(-.08-(1-Xe)*.16)*(1-oe)),z.forEach((Me,ue)=>{pt[ue]+=((I===ue?1:0)-pt[ue])*mt;let Ks=1-ft(.1,.66,Math.abs(we-ue-1));jt[ue]=Math.max(pt[ue]*(1-oe),Ks);let Ws=Xn[ue],Fo=Math.sin(O*.38+ue*1.6)*.065,Wt=(1-yo(.06+ue*.065,.8+ue*.065,Dt))*(1-oe);Me.position.set(Ws[0]*(1-oe)*(1+Wt*.07),ne(Ws[1]+Fo+pt[ue]*.28,(1.5-ue)*y,oe)+Wt*.22,ne(Ws[2],Ho[ue][1],oe)+Wt*(.62+ue*.08)),Me.rotation.x=qn[ue][0]+Wt*(ue%2?-.075:.075),Me.rotation.y=No[ue]+(ue%2?-.1:.1)*oe,Me.rotation.z=qn[ue][1]+Wt*(ue<2?-.035:.035),Me.scale.setScalar(ne(.7+pt[ue]*.075,1,oe)*ne(.92,1,Xe)),Us[ue].material.opacity=(.16+pt[ue]*.5)*(1-oe)+Ae*(.17+Ks*.25),Us[ue].material.emissiveIntensity=.7+Ks*.4+X*.28,Us[ue].visible=oe<.98||Ae>.01}),Bs.update({time:O,unfold:oe,arrival:yo(.12,.9,Dt),focus:pt,night:X}),Kn.update({time:O,unfold:oe,arrival:Xe,assembly:Dt,focus:jt,night:X,mobile:q,ratio:V});let ks=Ue*Ae,er=Me=>Me===0?.38:z[Me-1].position.y+.55+ks*[0,.28,.37,.04,.31][Me],tr=Me=>Me===0?0:z[Me-1].position.x,sr=De===0?ft(0,.5,we):nt;j.set(ne(tr(De),tr(gt),sr),ne(er(De),er(gt),sr),0);let nr=ne(Yn[De],Yn[gt],nt)+ee[0]*ne(.085,.035,oe)+.2*Ot,Gs=ne(Zn[De],Zn[gt],nt)-ee[1]*ne(.04,.018,oe)-ks*.08+.04*Ot,Oo=Lt*15,rr=q?ht((800-L)/100,0,1):0,or=q&&!We?ht((380-C)/60,0,1):0,zs=(ne(Jn[De],Jn[gt],nt)+Oo+(1-Xe)*2.4*(1-oe))*$n*ne(1,q?.97:1.06,Ae)*(1-ks*(q?.14:.23))*(1+rr*.12*oe+or*ne(.18,.1,oe))*ne(1,.89,Ot)+Math.exp(-O*1.6)*3*Ot;s.position.set(j.x+Math.sin(nr)*Math.cos(Gs)*zs,j.y+Math.sin(Gs)*zs,j.z+Math.cos(nr)*Math.cos(Gs)*zs),pe.copy(j),pe.x+=ee[0]*.025,s.lookAt(pe);let Vs=We||q?0:-C*(ne(ne(.055,.18,oe),.19,Ae)+.145*Ot),js=We?0:q?L*ne(.185+rr*.018+or*ne(.035,.018,oe),.225,Ae):L*(.07*(1-oe)+.02*Ot);(Vs!==J||js!==ie)&&(s.setViewOffset(C,L,Vs,js,C,L),J=Vs,ie=js,M&&(M.ao.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(s.projectionMatrix),M.ao.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(s.projectionMatrixInverse)));let ir=Math.abs(X-A)>.002,ar=Math.max(...jt)*oe;le.value=X,ae.color.copy(Vt).lerp(wt,X),ae.intensity=ne(2.65,.56,X)*(1-Lt*.12),ae.position.set(ne(-5,-7,X),j.y+ne(10,7,X),ne(7,4,X)),ae.target.position.copy(j),fe.color.copy(Mt).lerp(bt,X),fe.intensity=ne(1.65,2.3,X)*(1+ar*.13-Lt*.1),fe.target.position.copy(j),ye.intensity=ne(.28,.13,X),ye.position.y=j.y+1,ye.target.position.copy(j),Pe.intensity=ne(.43,.24,X),et.intensity=ne(.43,.18,X),je.color.copy(rs[De]).lerp(rs[gt],nt),je.position.set(j.x+.5,j.y+.18,1.1),je.intensity=(1.2+oe*1.6)*X+ar*.78*(1-X),ce.Lantern.emissiveIntensity=.65+X*3.35,ir&&(Po.forEach(({material:Me,intensity:ue})=>{Me.envMapIntensity=ue*ne(1,.5,X)}),M&&(M.bloom.strength=ne(.26,.44,X)),A=X),M&&(M.optical.uniforms.uNight.value=X,M.optical.uniforms.uTravel.value=De>0?Lt:Math.sin(oe*Math.PI),M.optical.uniforms.uFocus.value.set(ne(.57,.69,oe),ne(.58,.52,oe)));let Ft=ne(8.2,4.2,oe);if(Math.abs(E-Ft)>.025&&(Object.assign(ae.shadow.camera,{left:-Ft,right:Ft,top:Ft,bottom:-Ft}),ae.shadow.camera.updateProjectionMatrix(),t.shadowMap.needsUpdate=!0,E=Ft),fe.position.y=j.y+7,Pe.position.y=j.y-7,Pe.target.position.y=j.y,k.copy(wo[De]).lerp(wo[gt],nt),$.copy(Ht[De]).lerp(Ht[gt],nt),pt.forEach((Me,ue)=>$.lerp(Ht[ue+1],Me*.68*(1-oe))),$.lerp(Rt,X*.72),t.setClearColor(k,1),Do?.style.setProperty("--worlds-bg","#"+k.getHexString()),_t.rotation.y=.25+O*.045,zn.rotation.y=.3+O*.1,dt.value=O,Vn.update(O,I,jt,X),jn.update({time:O,unfold:oe,target:j,camera:s,after:Ke,arrival:Xe,assembly:Dt,color:$,night:X}),K=z.map((Me,ue)=>+(1-ft(.08,.72,Math.abs(we-ue-1))).toFixed(3)),F=we<.55?-1:ht(Math.round(we)-1,0,3),(ir||Math.abs(Ue-_)>4e-4||Math.abs(we-g)>4e-4||Math.abs(m-d)>4e-4||Math.abs(P-v)>4e-4||O-T>.6)&&(t.shadowMap.needsUpdate=!0,d=m,v=P,T=O,g=we,_=Ue),t.info.reset(),M&&B?M.composer.render():t.render(n,s),!t.info.render.triangles)throw new Error("Atlas frame contains no geometry")},hover(m){I=m},pick(m,P){return d>.1?-1:(re.set(m,P),W.setFromCamera(re,s),W.intersectObjects(_o,!1)[0]?.object.userData.world??-1)},landmarks(){return Y.setFromMatrixColumn(s.matrixWorld,0),z.map((m,P)=>(R.set(0,.2,0).applyMatrix4(m.matrixWorld).project(s),{x:(R.x*.5+.5)*C,y:(-R.y*.5+.5)*L,left:P===0||P===3}))},annotations(m){return m<0||m>=z.length?[]:Lo[m].map(P=>(R.copy(P).applyMatrix4(z[m].matrixWorld).project(s),{x:(R.x*.5+.5)*C,y:(-R.y*.5+.5)*L,visible:R.z>-1&&R.z<1}))},stats(){let m=z.map(P=>(R.set(0,.6,0).applyMatrix4(P.matrixWorld).project(s),{x:+(R.x*.5*C+C*.5).toFixed(1),y:+(-R.y*.5*L+L*.5).toFixed(1)}));return{worlds:z.length,authoredMeshes:D,authoredTriangles:Z,foliageLeaves:kn,opened:K,activeWorld:F,separation:+y.toFixed(2),contactShadows:!!M&&B,bloom:!!M&&B,windows:Vn.windows,hoveredWorld:I,...jn.stats,...Bs.stats(),...Kn.stats(),hitTargets:m,immersive:!0,orbital:!0,opticalGrading:!!M&&B,studioReflections:!0,choreography:{assembly:+Dt.toFixed(3),travel:+Lt.toFixed(3),emphasis:jt.map(P=>+P.toFixed(3))},crystalRefraction:ce.Crystal.transmission>0,lighting:A>.5?"night":"day",detailZoom:+Math.max(0,_).toFixed(3),resolution:[Math.round(C*V),Math.round(L*V)],drawCalls:t.info.render.calls,triangles:t.info.render.triangles,camera:s.position.toArray().map(P=>+P.toFixed(2))}},ready:Bs.ready,dispose:he}}catch(S){throw he(),S}finally{l.dispose()}}export{pa as createWorlds};
