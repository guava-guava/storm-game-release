import{e}from"./index-Cu2M5WD7.js";const i="打开阿德勒的住院登记表",o="木桌上的住院病历册",r="木桌上的空白病历纸张",c="关闭页面",n="住院登记表",p="记录日期",d="20██.10.01",h=[{label:"姓名",value:"阿德勒 · 霍夫曼"},{label:"年龄",value:"12"},{label:"科室",value:"神经内科 / 观察病区"},{label:"病房",value:"东楼 · 04"},{label:"联系人",value:"格蕾塔 · 霍夫曼"}],u=[{heading:"入院情况",text:"患者疑似产生幻觉，有明显的被害妄想倾向，言辞激烈，暂无攻击性。"}],b="记录单位",g="东楼观察病区",t={coverLabel:i,coverAlt:o,paperAlt:r,closeLabel:c,title:n,dateLabel:p,date:d,fields:h,sections:u,signatureLabel:b,signature:g},v=""+new URL("medical-folder-cover-CTvBQczY.png",import.meta.url).href,$=""+new URL("registration-paper-CljPDX11.png",import.meta.url).href,f={render:()=>`<section class="hospital-scene" aria-label="${e(t.title)}">
    <button class="hospital-cover" aria-label="${e(t.coverLabel)}"><img src="${v}" alt="${e(t.coverAlt)}" width="934" height="1198"></button>
    <div class="hospital-paper" hidden>
      <img class="hospital-paper-image" src="${$}" alt="${e(t.paperAlt)}" width="934" height="1198">
      <article class="hospital-registration" tabindex="0" aria-labelledby="registration-title">
        <h1 id="registration-title">${e(t.title)}</h1>
        <p class="hospital-registration-date">${e(t.dateLabel)}：${e(t.date)}</p>
        <dl>${t.fields.map(a=>`<div><dt>${e(a.label)}</dt><dd>${e(a.value)}</dd></div>`).join("")}</dl>
        ${t.sections.map(a=>`<section><h2>${e(a.heading)}</h2><p>${e(a.text)}</p></section>`).join("")}
        <p class="hospital-registration-signature">${e(t.signatureLabel)}<br>${e(t.signature)}</p>
        <button class="pixel-button hospital-paper-close" data-button-style="button-1">${e(t.closeLabel)}</button>
      </article>
    </div>
  </section>`,mount(a){const l=a.querySelector(".hospital-cover"),s=a.querySelector(".hospital-paper");l.onclick=()=>{l.hidden=!0,s.hidden=!1,a.querySelector(".hospital-registration").focus({preventScroll:!0})},a.querySelector(".hospital-paper-close").onclick=()=>{s.hidden=!0,l.hidden=!1,l.focus({preventScroll:!0})}}};export{f as default};
