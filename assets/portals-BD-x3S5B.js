const i=["Portal I","Portal II","Portal III","Portal IV"];function r(t,e="",l=""){const a=i[t-1],p=t===1?"#/ulrich-channel":t===4?"#/dialogues?scene=adler-final-1":`#/portal-placeholder?from=${t}`;return{render:()=>`<div class="portal-page portal-page--${t}" role="region" aria-label="${a}">
      ${e}
      <div class="portal-center">
        <div class="portal-glow" aria-hidden="true"></div>
        <button type="button" class="portal-door" data-button-style="none"
          aria-label="放大${a}" aria-expanded="false" aria-controls="portal-entrance">${l}</button>
        <a class="portal-entrance" id="portal-entrance" href="${p}"
          aria-label="进入${a}" hidden></a>
      </div>
    </div>`,mount(s){const o=s.querySelector(".portal-door"),c=s.querySelector(".portal-entrance");function d(){const n=c.hidden;c.hidden=!n,o.setAttribute("aria-expanded",String(n)),o.setAttribute("aria-label",`${n?"缩小":"放大"}${a}`)}return o.addEventListener("click",d),()=>o.removeEventListener("click",d)}}}const b=r(1),u=Array.from({length:14},(t,e)=>`<span class="tomb t${e+1}"></span>`).join(""),h=r(2,`
  <div class="portal-ground" aria-hidden="true"></div>
  <div class="portal-tombstones" aria-hidden="true">${u}</div>
`),$=r(3,"","这是幻觉？梦境？抑或是真实？"),m=r(4),v={render(){const t=new URLSearchParams(location.hash.split("?")[1]).get("from"),e=t&&/^[1-4]$/.test(t)?Number(t):null,l=e?i[e-1]:"Portal",a=e?`#/portal-${e}`:"#/game-entry";return`<div class="portal-page portal-placeholder">
      <div>
        <h1 tabindex="-1">${l}</h1>
        <p>此处内容待添加。</p>
        <a class="pixel-button" href="${a}">${e?"返回传送门":"返回入口"}</a>
      </div>
    </div>`}};export{m as portalFour,b as portalOne,v as portalPlaceholder,$ as portalThree,h as portalTwo};
