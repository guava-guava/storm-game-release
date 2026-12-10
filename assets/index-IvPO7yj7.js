import{e as t,c as r}from"./index-BD9zo6D-.js";import{c as p}from"./kenney-close-default-o56BALC8.js";const y="03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4",g={entryWalkieTalkieHash:y},b=""+new URL("storm-title-RmaX_i9b.webp",import.meta.url).href,A="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVQYlWNgoAo4d/b0f2wYruD/z8//sWEUU/BKoiuijsNhAACn1UNXyzSE8AAAAABJRU5ErkJggg==",f={render:()=>`<section class="entry-page">
    <div class="entry-hero" aria-label="${t(r.title)}">
      <img class="entry-visual" src="${b}" width="780" height="1180" alt="${t(r.imageAlt)}" fetchpriority="high">
      <a class="pixel-button entry-start" data-button-style="button-3" href="#/dialogues">${t(r.start)}</a>
      <div class="entry-scroll-hint" role="img" aria-label="${t(r.scrollHint)}"><img class="ui-pixel-arrow-small" src="${A}" width="32" height="32" alt=""></div>
    </div>
    <div class="entry-information">
      <h2 class="ui-section-heading">${t(r.introductionHeading)}</h2>
      <p>${t(r.introduction)}</p>
      ${r.sections.map(e=>`<section><h2 class="ui-section-heading">${t(e.title)}</h2>${e.paragraphs?.map(s=>`<p>${t(s)}</p>`).join("")??""}${e.items?`<${e.ordered?"ol":"ul"}>${e.items.map(s=>`<li>${t(s)}</li>`).join("")}</${e.ordered?"ol":"ul"}>`:""}</section>`).join("")}
    </div>
    <div class="entry-actions"><button class="pixel-button" data-button-style="button-1" id="entry-copyright-open" aria-haspopup="dialog">${t(r.copyright)}</button><button class="pixel-button" data-button-style="button-1" id="entry-creator-open" aria-haspopup="dialog">${t(r.creatorStatement.title)}</button></div>
    <div class="entry-secret-code"><span class="entry-secret-slots" aria-hidden="true"><i></i><i></i><i></i><i></i></span><input class="entry-secret-input" aria-label="隐藏数字入口" type="text" inputmode="numeric" enterkeyhint="done" pattern="[0-9]{4}" maxlength="4" autocomplete="off" spellcheck="false"></div>
    <dialog class="entry-copyright ui-text-panel" id="entry-copyright" aria-labelledby="entry-copyright-title">
      <header><h2 id="entry-copyright-title">${t(r.copyright)}</h2><button class="close-button" id="entry-copyright-close" aria-label="${t(r.closeCopyright)}"><img src="${p}" width="40" height="32" alt=""></button></header>
      <div class="entry-dialog-body ui-text-panel-body"><p>${t(r.creditsIntro)}</p>
      ${r.credits.map(e=>`<article><h3><a href="${t(e.url)}" target="_blank" rel="noopener noreferrer">${t(e.name)}</a></h3><p class="credit-author">${t(e.author)}</p><p>${t(e.description)}</p><p>${t(e.license)}</p></article>`).join("")}</div>
    </dialog>
    <dialog class="entry-copyright ui-text-panel" id="entry-creator" aria-labelledby="entry-creator-title">
      <header><h2 id="entry-creator-title">${t(r.creatorStatement.title)}</h2><button class="close-button" id="entry-creator-close" aria-label="${t(r.creatorStatement.close)}"><img src="${p}" width="40" height="32" alt=""></button></header>
      <div class="entry-dialog-body ui-text-panel-body">${r.creatorStatement.paragraphs.map(e=>`<p>${t(e)}</p>`).join("")}</div>
    </dialog>
  </section>`,mount(e){const s=()=>e.style.setProperty("--entry-screen-height",`${e.clientHeight}px`);s();const c=new ResizeObserver(s);c.observe(e);const i=e.querySelector(".entry-secret-input"),d=e.querySelectorAll(".entry-secret-slots i");i.oninput=async()=>{i.value=i.value.replace(/[^0-9]/g,"").slice(0,4),d.forEach((l,u)=>{l.textContent=i.value[u]??""});const a=i.value;if(a.length!==4)return;const n=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(a)),o=Array.from(new Uint8Array(n),l=>l.toString(16).padStart(2,"0")).join("");e.contains(i)&&i.value===a&&o===g.entryWalkieTalkieHash&&(location.hash="#/walkie-talkie")},i.onkeydown=a=>{a.key==="Enter"&&(a.preventDefault(),i.blur())};const h=["copyright","creator"].map(a=>{const n=e.querySelector(`#entry-${a}`);return e.querySelector(`#entry-${a}-open`).onclick=()=>n.showModal(),e.querySelector(`#entry-${a}-close`).onclick=()=>n.close(),n.onclick=o=>{if(o.target!==n)return;const l=n.getBoundingClientRect();(o.clientX<l.left||o.clientX>l.right||o.clientY<l.top||o.clientY>l.bottom)&&n.close()},n});return()=>{c.disconnect(),e.style.removeProperty("--entry-screen-height"),h.forEach(a=>a.close())}}};export{f as default};
