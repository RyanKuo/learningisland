const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./planetIntro-DlDPIzju.js","./three-vendor-BjvdPLdc.js","./autoQuality-RfPCt7cb.js","./sfx-E2MVLzWP.js","./planetIslands3d-BcJdmZqW.js","./coastalBasalt-l5wi2iOo.js","./profiles-BqhcJJfD.js","./profiles-vBhPAp4w.css","./passport-C_vLMk1m.js","./saveSync-Cpat4z7u.js","./typewriter-0fYJTSD2.js","./colorRoles-BzR_hB-H.js","./palette-85Vo8qD4.js","./hubCarousel3d-VzmKt5RV.js"])))=>i.map(i=>d[i]);
import{A as gt,S as _,n as mt}from"./sfx-E2MVLzWP.js";import{i as yt,l as ot,a as xt,b as kt}from"./profiles-BqhcJJfD.js";import{g as B,I as wt,o as $t,_ as rt}from"./passport-C_vLMk1m.js";import{o as ct,a as dt,c as Et,e as St,i as Lt,t as It,b as Pt}from"./saveSync-Cpat4z7u.js";import{a as qt}from"./colorRoles-BzR_hB-H.js";import"./typewriter-0fYJTSD2.js";import"./palette-85Vo8qD4.js";const f=[{id:"g12",gradePill:"一二年級",title:"玄武岩風島",gradeSub:"國小一・二年級",desc:"西岸小村・小菜苗家園、旋轉風車與鐘塔，搭配全字芫荽注音與動手教具。",accent:"#e06d53",borderColor:"#f0947e",icon:"🌱",lat:16,lon:0,url:"./demo12.html",playable:!0},{id:"g3",gradePill:"三年級",title:"珊瑚環礁",gradeSub:"國小三年級",desc:"白沙環礁圍住淺藍潟湖、紅白高大燈塔與海龜沙灘（建造中，敬請期待）。",accent:"#1fa195",borderColor:"#66cfc4",icon:"🪸",lat:-18,lon:74,url:"",playable:!1},{id:"g4",gradePill:"四年級",title:"河谷山島",gradeSub:"國小四年級",desc:"農場、市集、造橋、果園、工地、碼頭、水庫、高山與天文望遠鏡八大工程。",accent:"#4da83b",borderColor:"#84cf72",icon:"⛰️",lat:20,lon:146,url:"./demo4.html",playable:!0},{id:"g5",gradePill:"五年級",title:"金秋梯田島",gradeSub:"國小五年級",desc:"層層暖金梯田、巨型金黃大樹與港邊帆船（建造中，敬請期待）。",accent:"#e69f19",borderColor:"#f2c363",icon:"🌾",lat:-16,lon:-142,url:"",playable:!1},{id:"g6",gradePill:"六年級",title:"雲海星象島",gradeSub:"國小六年級",desc:"岩盤高地、星象圓頂天文台與參天古檜木林（建造中，敬請期待）。",accent:"#5c6cd6",borderColor:"#9aa5f0",icon:"🔭",lat:14,lon:-72,url:"",playable:!1}],at="g12-planet-intro-style",Dt=`
.planet-wrap {
  position: fixed;
  inset: 0;
  z-index: 160;
  background: radial-gradient(circle at 52% 40%, #fffdf4 0%, #e5f6ff 48%, #c7ebff 100%);
  overflow: hidden;
  user-select: none;
  cursor: grab;
}
.planet-wrap.drag { cursor: grabbing; }
.planet-wrap canvas { display: block; width: 100%; height: 100%; }
.planet-title {
  position: fixed;
  top: 26px;
  left: 0;
  right: 0;
  text-align: center;
  pointer-events: none;
  z-index: 2;
}
.planet-title h1 {
  margin: 0;
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 900;
  color: #264152;
  letter-spacing: 0.08em;
  text-shadow: 0 3px 16px rgba(255, 255, 255, 0.9);
}
.planet-title .sub {
  margin-top: 6px;
  font-size: 16px;
  font-weight: 700;
  color: #4f6c7d;
}
.planet-hint {
  position: fixed;
  left: 50%;
  bottom: 30px;
  transform: translateX(-50%);
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.planet-cta {
  appearance: none;
  cursor: pointer;
  border: 3px solid #e06d53;
  background: linear-gradient(180deg, #ff8569 0%, #ea5d47 100%);
  color: #ffffff;
  font-family: inherit;
  font-size: 21px;
  font-weight: 800;
  padding: 12px 32px;
  border-radius: 999px;
  box-shadow: 0 6px 0 #c14431, 0 12px 28px rgba(234, 93, 71, 0.32);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.planet-cta:hover { transform: translateY(-2px); }
.planet-cta:active { transform: translateY(2px); box-shadow: 0 2px 0 #c14431; }
.planet-tip {
  background: rgba(255, 255, 255, 0.94);
  color: #466070;
  font-size: 15px;
  font-weight: 700;
  padding: 6px 16px;
  border-radius: 999px;
  box-shadow: 0 4px 12px rgba(40, 80, 110, 0.1);
}
.planet-flash {
  position: fixed;
  inset: 0;
  z-index: 5;
  pointer-events: none;
  background: radial-gradient(circle, #fffef5 0%, #e4f6ff 100%);
  opacity: 0;
  transition: opacity 0.65s ease;
}
.planet-wrap.fallback-2d {
  cursor: default;
}
.planet-fallback-2d {
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 110px 20px 140px;
  pointer-events: none;
}
.planet-fallback-orb {
  width: min(220px, 54vw);
  height: min(220px, 54vw);
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #9ce8ff 0%, #4cb3e8 58%, #2e7cb8 100%);
  border: 6px solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 20px 44px rgba(42, 102, 148, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(64px, 14vw, 96px);
}
.planet-fallback-note {
  background: rgba(255, 255, 255, 0.92);
  color: #365063;
  font-size: 14.5px;
  font-weight: 700;
  padding: 7px 16px;
  border-radius: 999px;
  box-shadow: 0 4px 12px rgba(40, 80, 110, 0.12);
}
`;function _t(){if(document.getElementById(at))return;const t=document.createElement("style");t.id=at,t.textContent=Dt,document.head.appendChild(t)}function nt(t){return _t(),new Promise(e=>{var v;(v=document.querySelector(".planet-wrap"))==null||v.remove();const n=document.createElement("div");n.className="planet-wrap fallback-2d",n.innerHTML=`
      <div class="planet-fallback-2d">
        <div class="planet-fallback-orb" aria-hidden="true">🏝️</div>
        <div class="planet-fallback-note">${t.fmt("已切換為 2D 輕量畫面，點下方按鈕就能選島主出發！")}</div>
      </div>
      <div class="planet-title">
        <h1>${t.fmt(t.title)}</h1>
        <div class="sub">${t.fmt("海面上五座學習島・點下方按鈕選島主出發")}</div>
      </div>
      <div class="planet-hint">
        <button class="planet-cta" id="btn-planet-enter">${t.fmt("✨ 選擇島主・出發！")}</button>
        <div class="planet-tip">${t.fmt(t.hint)}</div>
      </div>
      <div class="planet-flash"></div>
    `,document.body.appendChild(n);const a=n.querySelector("#btn-planet-enter");let s=!1,d=!1;const p=()=>{s||(s=!0,n.querySelector(".planet-hint").style.display="none",n.style.transition="opacity 0.28s ease",n.style.opacity="0",window.setTimeout(()=>{n.remove(),e()},290))};a.addEventListener("click",m=>{m.stopPropagation(),!(d||s)&&(t.onEnterRequest?t.onEnterRequest(()=>{d=!0,p()}):(d=!0,p()))})})}qt();function Tt(){const t=new URLSearchParams(window.location.search).get("hub2d");if(t==="1"||t==="true")return!0;if(t==="0"||t==="false")return!1;try{return localStorage.getItem(_.HUB_LIGHT_2D)==="1"}catch{return!1}}function Ht(t){try{localStorage.setItem(_.HUB_LIGHT_2D,t?"1":"0")}catch{}}let x=!0,h="",H="",u=0,k=null,o=null,A=0,g=!1,w=Tt(),$=!1,L="",st=0;const b=()=>$||w,At="";function i(t){return x?It(t):Pt(t)}function F(){const t=ot();return t.profiles.find(e=>e.id===t.activeId)??t.profiles[0]}function M(t){try{const e=localStorage.getItem(mt(t))??localStorage.getItem(_.G12_SAVE_PREFIX);if(!e)return 0;const n=JSON.parse(e);return Array.isArray(n.doneSteps)?n.doneSteps.length:0}catch{return 0}}function ut(t){const e=B(t),n=new Set;for(const a of e.unlocked)(a==="g12"||a==="g3"||a==="g4")&&n.add(a);return n}function C(t){const e=B(t),n=f.findIndex(a=>a.id===e.start);return n>=0?n:0}function q(t){const e=document.querySelector("#hub-toast");e&&(e.textContent=t,e.classList.add("show"),window.clearTimeout(st),st=window.setTimeout(()=>e.classList.remove("show"),4200))}function Ct(t,e){var n,a;if(e==="g12"){const s=M(t);return{count:s,total:15,label:`已拼上 ${s} 片拼圖`}}if(e==="g4"){const s=((a=(n=xt(t))==null?void 0:n.learned)==null?void 0:a.length)??0;return{count:s,total:24,label:`已拼上 ${s} 片拼圖`}}return{count:0,total:1,label:"建造中・敬請期待"}}function Bt(t){return k&&k==="backup"?`
      <div class="hub-modal-bg" id="hub-modal-bg">
        <div class="hub-modal" role="dialog" aria-modal="true">
          <div class="hub-modal-head">
            <h2>💾 ${i("存檔備份與還原")}</h2>
            <button class="hub-modal-close" id="btn-modal-close" aria-label="關閉">✕</button>
          </div>
          <p>${i("可隨時匯出存檔（.json）備份到 OneDrive，換電腦再匯入還原所有島主的進度。")}</p>
          <div class="hub-modal-row">
            <button class="hub-modal-btn primary" id="btn-export">💾 ${i("匯出全部存檔")}</button>
            <button class="hub-modal-btn" id="btn-import">📂 ${i("匯入存檔")}</button>
            
            <input type="file" id="file-import" accept=".json,application/json" style="display:none" />
          </div>
          <div class="hub-modal-note">${h?i(h):""}</div>
        </div>
      </div>
    `:""}function Ft(t){if(!b())return"";const e=f.map((a,s)=>{const d=t.has(a.id),p=d&&a.playable&&!!a.url,v=!a.playable,m=v?"探索地形":p?"進入":"🔒 未開放";return`
      <div class="hub-fb-card ${s===u?"active":""} ${!d&&a.playable?"locked":""}" data-fb-idx="${s}" style="--card-accent:${a.accent}" role="listitem">
        <div class="hub-fb-card-icon" aria-hidden="true">${a.icon}</div>
        <div class="hub-fb-card-grade">${i(a.gradePill)}</div>
        <h3 class="hub-fb-card-title">${i(a.title)}</h3>
        <button type="button" class="hub-fb-card-enter" data-fb-enter="${s}" ${p||v?"":"disabled"}>${i(m)}</button>
      </div>
    `}).join("");return`
    <section class="hub-fallback-area" id="hub-fallback-2d" aria-label="2D 島嶼選單">
      ${$?`
      <div class="hub-fallback-banner" role="status"${L?` title="${L.replace(/"/g,"&quot;")}"`:""}>
        <div class="hub-fb-msg">
          <p class="hub-fb-title">⚠️ ${i("目前裝置無法顯示 3D 畫面，已改用 2D 選單")}</p>
          <p class="hub-fb-sub">${i("可以直接點下方島嶼進關卡，或試試重新整理。")}</p>
        </div>
        <div class="hub-fb-actions">
          <button type="button" class="hub-fb-btn primary" id="btn-fb-reload">🔄 ${i("重新整理")}</button>
          <a class="hub-fb-btn" id="btn-fb-home" href="./hub.html">🏠 ${i("回首頁")}</a>
        </div>
      </div>
    `:`
      <div class="hub-fallback-banner light-mode" role="status">
        <div class="hub-fb-msg">
          <p class="hub-fb-title">⚡ ${i("已開啟輕量 2D 模式（舊電腦與平板更順暢）")}</p>
          <p class="hub-fb-sub">${i("點選下方島嶼即可直接進關卡，隨時都能切回 3D 浮空島。")}</p>
        </div>
        <div class="hub-fb-actions">
          <button type="button" class="hub-fb-btn primary" id="btn-fb-enable-3d">✨ ${i("切回 3D 模式")}</button>
        </div>
      </div>
    `}
      <div class="hub-fallback-grid" role="list">${e}</div>
    </section>
  `}function Mt(t){var a;const e=document.getElementById("hub-root");if(!e)return;const n=t instanceof Error?t.message:String(t??"");e.innerHTML=`
    <div class="hub-fatal-wrap">
      <div class="hub-fatal-card" role="alert"${n?` title="${n.replace(/"/g,"&quot;")}"`:""}>
        <div style="font-size:44px" aria-hidden="true">🏝️</div>
        <h2>${i("大廳畫面暫時無法載入")}</h2>
        <p>${i("可能是裝置記憶體不足或瀏覽器暫時忙碌，請按下方按鈕重新整理或回到首頁。")}</p>
        <div class="hub-fb-actions" style="justify-content:center;">
          <button type="button" class="hub-fb-btn primary" id="btn-fatal-reload">🔄 ${i("重新整理")}</button>
          <a class="hub-fb-btn" id="btn-fatal-home" href="./hub.html">🏠 ${i("回首頁")}</a>
        </div>
      </div>
    </div>
  `,(a=e.querySelector("#btn-fatal-reload"))==null||a.addEventListener("click",()=>window.location.reload())}async function it(t,e){const n="./island-terrain.html?island="+t.id;if(!t.playable){window.location.href=n;return}if(!e.has(t.id)||!t.url)return;kt(null);try{sessionStorage.removeItem(_.RETURN_URL)}catch{}const a=document.getElementById("hub-dive-flash");if(a&&(a.style.opacity="1"),o)try{await o.diveIntoActive()}catch(s){I(s)}window.location.href=t.url}function bt(){if(A++,o){try{o.dispose()}catch{}o=null}const t=document.getElementById("hub-stage"),e=document.getElementById("hub-labels");t&&(t.innerHTML=""),e&&(e.innerHTML="")}function I(t){console.warn("[hub] #hub-stage 3D 場景初始化或繪製失敗，切換為 2D 選單模式：",t),$=!0,L=t instanceof Error?t.message:String(t??""),bt(),document.body.classList.add("hub-fallback-2d"),c()}async function pt(t){if(t.disable3d||b())return nt({...t,disable3d:!0});try{return await(await rt(()=>import("./planetIntro-DlDPIzju.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]),import.meta.url)).showPlanetIntro(t)}catch(e){return console.warn("[hub] planetIntro 模組載入失敗，改用 2D 畫面：",e),nt({...t,disable3d:!0})}}function lt(t){if(w=t,Ht(t),t){bt(),c(),q("⚡ 已開啟輕量 2D 模式，下次打開也會省電秒開");return}$=!1,L="",c(),D(),q("✨ 正在切換回 3D 浮空島大廳…")}function c(){var R,U,z,O,V,G,Y,K,X,J,Q,W,Z,tt,et;const t=document.getElementById("hub-root");if(!t)return;const e=F(),n=B(e.id),a=ut(e.id),s=f[u]??f[0],d=a.has(s.id),p=d&&s.playable&&!!s.url,v="./island-terrain.html?island="+s.id,m=!s.playable,E=Ct(e.id,s.id),ft=E.total>0?Math.min(100,Math.round(E.count/E.total*100)):0;if(document.body.classList.toggle("no-bpmf",!x),document.body.classList.toggle("hub-fallback-2d",b()),o)try{o.refreshLabels(i,a)}catch(l){I(l);return}let P=s.desc,T="進入";s.playable?d||(P=`還沒開放：先把「${wt[n.start]}」玩完，再從島上的碼頭搭船過去！`,T="🔒 未開放"):(T="探索地形",P={g3:"沿著白沙與潟湖看看淺礁，找出沙洲上的抵達點和潮汐觀察點。",g5:"沿著水圳看金色梯田，從田畔聚落找到上層林地的水源觀察點。",g6:"從低處港灣望向山腳薄霧和北側主峰，找找星象觀測站的位置。"}[s.id]??P);const ht=f.map((l,r)=>`<button class="hub-grade-tab ${r===u?"active":""}" data-tab-idx="${r}">${i(l.gradePill)}</button>`).join(""),vt=f.map((l,r)=>`<button class="hub-dot ${r===u?"active":""}" data-dot-idx="${r}" aria-label="第 ${r+1} 座島"></button>`).join("");t.innerHTML=`
    <div class="hub-top-bar">
      <div class="hub-grade-tabs">${ht}</div>
      <div class="hub-swipe-hint">${i(b()?"點選下方島嶼卡片即可切換或進入關卡":"左右滑動轉動島嶼・上下滑動調整仰角")}</div>
    </div>

    <button class="hub-player-btn" id="btn-switch-player">
      <span>👤</span>
      <span>${i(e.name)}・${i(e.islandName)}</span>
    </button>

    <div class="hub-toast" id="hub-toast"></div>

    ${Ft(a)}

    <div class="hub-bottom-wrap">
      <div class="hub-focus-card" style="--card-accent:${s.accent}">
        <div class="hub-card-icon">${s.icon}</div>
        <div class="hub-card-body">
          <div class="hub-card-title-row">
            <h2 class="hub-card-title">${i(s.title)}</h2>
            <span class="hub-card-sub">${i(s.gradeSub)}</span>
          </div>
          <p class="hub-card-desc">${i(P)}</p>
          <div class="hub-progress-row">
            <div class="hub-progress-track">
              <div class="hub-progress-fill" style="width:${p?Math.max(ft,E.count>0?8:0):0}%"></div>
            </div>
            <span class="hub-progress-text">${i(m?"地形探索":E.label)}</span>
          </div>
        </div>
        <div>
          <button class="hub-enter-btn" id="btn-enter-island" ${p||m?"":"disabled"}>${i(T)}</button>
          ${s.playable?`<a href="${v}" style="display:block;text-align:center;margin-top:6px;color:inherit">${i("地形預覽")}</a>`:""}
        </div>
      </div>
      <div class="hub-dots">${vt}</div>
    </div>

    <nav class="hub-dock" aria-label="大廳工具列">
      <button class="hub-dock-btn ${x?"on":""}" id="btn-dock-bpmf"><span class="ic">ㄅ</span><span class="txt">${x?"注音：開":"注音：關"}</span></button>
      <button class="hub-dock-btn ${w?"on":""}" id="btn-dock-2d" aria-pressed="${w?"true":"false"}"><span class="ic">⚡</span><span class="txt">${i(w?"2D 輕量：開":"2D 輕量：關")}</span></button>
      <button class="hub-dock-btn" id="btn-dock-player"><span class="ic">👤</span><span class="txt">${i("切換島主")}</span></button>
      <button class="hub-dock-btn" id="btn-dock-backup"><span class="ic">💾</span><span class="txt">${i("存檔備份")}</span></button>
      
      <button class="hub-dock-btn" id="btn-dock-planet"><span class="ic">🌍</span><span class="txt">${i("海洋星球")}</span></button>
    </nav>

    ${Bt()}
  `,t.querySelectorAll("[data-tab-idx], [data-dot-idx]").forEach(l=>{l.addEventListener("click",()=>{const r=Number(l.dataset.tabIdx??l.dataset.dotIdx??0);u=r,o==null||o.selectIndex(r),c()})}),(R=t.querySelector("#btn-fb-reload"))==null||R.addEventListener("click",()=>window.location.reload()),(U=t.querySelector("#btn-fb-enable-3d"))==null||U.addEventListener("click",()=>lt(!1)),t.querySelectorAll("[data-fb-idx]").forEach(l=>{l.addEventListener("click",()=>{u=Number(l.dataset.fbIdx??0),c()})}),t.querySelectorAll("[data-fb-enter]").forEach(l=>{l.addEventListener("click",r=>{r.stopPropagation();const S=Number(l.dataset.fbEnter??0),y=f[S];y&&(u=S,it(y,a))})}),(z=t.querySelector("#btn-enter-island"))==null||z.addEventListener("click",()=>{it(s,a)});const N=()=>{ct({requireLogin:!1,fmt:i,g12Pieces:M,onEnter:l=>{dt(),u=C(l.id),o==null||o.selectIndex(u),c()}})};(O=t.querySelector("#btn-switch-player"))==null||O.addEventListener("click",N),(V=t.querySelector("#btn-dock-player"))==null||V.addEventListener("click",N),(G=t.querySelector("#btn-dock-bpmf"))==null||G.addEventListener("click",()=>{x=!x,c()}),(Y=t.querySelector("#btn-dock-2d"))==null||Y.addEventListener("click",()=>{lt(!w)}),(K=t.querySelector("#btn-dock-backup"))==null||K.addEventListener("click",()=>{k="backup",c()}),(X=t.querySelector("#btn-dock-passport"))==null||X.addEventListener("click",()=>{k="passport",c()}),(J=t.querySelector("#btn-dock-planet"))==null||J.addEventListener("click",()=>{g||(g=!0,o==null||o.setPaused(!0),(async()=>{try{await pt({title:"學習島",hint:b()?"目前為 2D 輕量畫面，點一下按鈕回到群島大廳":"拖曳轉一轉海洋星球，點一下回到群島大廳",disable3d:b(),fmt:i,on3dFailed:l=>I(l)})}finally{g=!1,b()||(o?o.setPaused(!1):D())}})())});const j=()=>{k=null,c()};if((Q=t.querySelector("#btn-modal-close"))==null||Q.addEventListener("click",j),(W=t.querySelector("#hub-modal-bg"))==null||W.addEventListener("click",l=>{l.target===l.currentTarget&&j()}),k==="backup"){(Z=t.querySelector("#btn-export"))==null||Z.addEventListener("click",async()=>{const r=await St();h=r.where==="disk"?`✅ 備份存好了：${r.path}`:r.where==="browser"?"✅ 已下載存檔備份（.json），存進 OneDrive 就能帶到別台電腦用！":"⚠️ 備份沒有存成功，請再試一次。",c()}),(tt=t.querySelector("#btn-open-backup"))==null||tt.addEventListener("click",()=>void $t());const l=t.querySelector("#file-import");(et=t.querySelector("#btn-import"))==null||et.addEventListener("click",()=>l==null?void 0:l.click()),l==null||l.addEventListener("change",async()=>{var S;const r=(S=l.files)==null?void 0:S[0];if(r)try{h=`✅ 匯入成功（共還原 ${await Lt(r)} 筆學習島資料）！`,c()}catch(y){window.alert(y instanceof Error?y.message:"匯入失敗，請確認檔案格式。")}finally{l.value=""}})}}async function D(){if(b()||o||g)return;const t=++A;try{const{mountHubCarousel:e}=await rt(async()=>{const{mountHubCarousel:d}=await import("./hubCarousel3d-VzmKt5RV.js");return{mountHubCarousel:d}},__vite__mapDeps([13,1,2,3,4,5,6,7,8,9,10,11,12]),import.meta.url);if(t!==A||b()||o||g)return;const n=document.getElementById("hub-stage"),a=document.getElementById("hub-labels");if(!n||!a)return;const s=F();o=e({container:n,labelsLayer:a,initialIndex:u,unlockedIds:ut(s.id),fmt:i,onActiveChange:d=>{u=d,c()},onError:d=>I(d)})}catch(e){I(e)}}async function Nt(){try{const t=F();u=C(t.id),c();const e=!yt(ot().activeId);let n=null;e?(g=!0,n=pt({title:"學習島",hint:b()?"點一下下方按鈕選島主出發！":"點一下星球或下方按鈕選島主出發！也可以拖著轉一轉",disable3d:b(),fmt:i,on3dFailed:s=>{$=!0,L=s instanceof Error?s.message:String(s??"")},onEnterRequest:s=>{ct({requireLogin:!0,fmt:i,g12Pieces:M,onEnter:d=>{dt();const p=C(d.id);u=p,o==null||o.selectIndex(p),c(),s(f[p].id)}})}}).catch(s=>{console.warn("[hub] planetIntro failed:",s)}).finally(()=>{g=!1})):b()||D();const a=await Et();a.status==="hydrated"?(h="☁️ 已自動從 saves/learning-island-saves.json 載入最新跨電腦存檔！",c(),q(h)):a.status==="pushed"?(h="☁️ 已自動備份本機存檔到 saves/learning-island-saves.json（OneDrive 可同步）。",c()):a.status==="synced"&&(h="☁️ 已連結 saves/learning-island-saves.json，關閉視窗會自動同步存檔。",c()),n&&(await n,$?(document.body.classList.add("hub-fallback-2d"),c()):b()||D())}catch(t){console.warn("[hub] bootHub failed:",t),Mt(t)}}window.addEventListener(gt.PASSPORT_SYNC,t=>{const e=t.detail;if(e.status==="error"){H=e.message,q(H);const n=document.querySelector("#passport-note");n&&(n.textContent=H)}});window.addEventListener("keydown",t=>{var e,n,a;t.key==="F11"&&(t.preventDefault(),document.fullscreenElement?(a=document.exitFullscreen)==null||a.call(document):(n=(e=document.documentElement).requestFullscreen)==null||n.call(e))});Nt();export{f as H,_t as e,nt as s};
