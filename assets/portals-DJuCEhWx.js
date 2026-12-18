const i=["Portal I","Portal II","Portal III","Portal IV"];function o(a,t="",l=""){const e=i[a-1];return{render:()=>`<div class="portal-page portal-page--${a}" role="region" aria-label="${e}">
      ${t}
      <div class="portal-center">
        <div class="portal-glow" aria-hidden="true"></div>
        <button type="button" class="portal-door" data-button-style="none"
          aria-label="放大${e}" aria-expanded="false" aria-controls="portal-entrance">${l}</button>
        <a class="portal-entrance" id="portal-entrance" href="#/portal-placeholder?from=${a}"
          aria-label="进入${e}" hidden></a>
      </div>
    </div>`,mount(s){const r=s.querySelector(".portal-door"),c=s.querySelector(".portal-entrance");function d(){const n=c.hidden;c.hidden=!n,r.setAttribute("aria-expanded",String(n)),r.setAttribute("aria-label",`${n?"缩小":"放大"}${e}`)}return r.addEventListener("click",d),()=>r.removeEventListener("click",d)}}}const u=o(1),p=Array.from({length:14},(a,t)=>`<span class="tomb t${t+1}"></span>`).join(""),b=o(2,`
  <div class="portal-ground" aria-hidden="true"></div>
  <div class="portal-tombstones" aria-hidden="true">${p}</div>
`),h=o(3,"","这是幻觉？梦境？抑或是真实？"),v=o(4),$={render(){const a=new URLSearchParams(location.hash.split("?")[1]).get("from"),t=a&&/^[1-4]$/.test(a)?Number(a):null,l=t?i[t-1]:"Portal",e=t?`#/portal-${t}`:"#/game-entry";return`<div class="portal-page portal-placeholder">
      <div>
        <h1 tabindex="-1">${l}</h1>
        <p>此处内容待添加。</p>
        <a class="pixel-button" href="${e}">${t?"返回传送门":"返回入口"}</a>
      </div>
    </div>`}};export{v as portalFour,u as portalOne,$ as portalPlaceholder,h as portalThree,b as portalTwo};
