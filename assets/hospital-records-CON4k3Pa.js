import{e,i}from"./index-BD9zo6D-.js";const o="打开阿德勒的住院登记表",r="木桌上的住院病历册",c="木桌上的空白病历纸张",n="返回病历封面",p="住院登记表",d="记录日期",h="1993.11.01",u=[{label:"姓名",value:"阿德勒 · 霍夫曼"},{label:"科室",value:"神经内科 / 观察病区"},{label:"病房",value:"东楼 · 04"},{label:"联系人",value:"格蕾塔 · 霍夫曼"}],b=[{heading:"入院情况",text:"患者由家属陪同入院。安排常规检查与住院观察，详细情况另附。"}],g="记录单位",v="东楼观察病区",t={coverLabel:o,coverAlt:r,paperAlt:c,closeLabel:n,title:p,dateLabel:d,date:h,fields:u,sections:b,signatureLabel:g,signature:v},$=""+new URL("medical-folder-cover-CTvBQczY.png",import.meta.url).href,m=""+new URL("registration-paper-CljPDX11.png",import.meta.url).href,L={render:()=>`<section class="hospital-scene" aria-label="${e(t.title)}">
    <button class="hospital-cover" aria-label="${e(t.coverLabel)}"><img src="${$}" alt="${e(t.coverAlt)}" width="934" height="1198"></button>
    <div class="hospital-paper" hidden>
      <img class="hospital-paper-image" src="${m}" alt="${e(t.paperAlt)}" width="934" height="1198">
      <article class="hospital-registration" tabindex="0" aria-labelledby="registration-title">
        <h1 id="registration-title">${e(t.title)}</h1>
        <p class="hospital-registration-date">${e(t.dateLabel)}：${e(t.date)}</p>
        <dl>${t.fields.map(a=>`<div><dt>${e(a.label)}</dt><dd>${e(a.value)}</dd></div>`).join("")}</dl>
        ${t.sections.map(a=>`<section><h2>${e(a.heading)}</h2><p>${e(a.text)}</p></section>`).join("")}
        <p class="hospital-registration-signature">${e(t.signatureLabel)}<br>${e(t.signature)}</p>
      </article>
      <button class="close-button hospital-paper-close" aria-label="${e(t.closeLabel)}">${i("close")}</button>
    </div>
  </section>`,mount(a){const l=a.querySelector(".hospital-cover"),s=a.querySelector(".hospital-paper");l.onclick=()=>{l.hidden=!0,s.hidden=!1,a.querySelector(".hospital-registration").focus({preventScroll:!0})},a.querySelector(".hospital-paper-close").onclick=()=>{s.hidden=!0,l.hidden=!1,l.focus({preventScroll:!0})}}};export{L as default};
