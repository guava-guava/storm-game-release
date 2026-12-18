import{e as r}from"./index-X3NFN8Rl.js";import P from"./greta-calendar-DvDpUxwI.js";import{d as j,l as v,u as G}from"./greta-blog-r4C3aj0H.js";import{c as _}from"./button-close-default-C292fi1b.js";import"./encrypted-content-BDJy4Yf3.js";const R=""+new URL("alpine-meadow-lake-DnueQ-XE.png",import.meta.url).href,N=""+new URL("autumn-park-portrait-B1KfR5Wt.png",import.meta.url).href,X=""+new URL("moonlit-lake-BGSp5rx9.png",import.meta.url).href,Q=""+new URL("mountain-stream-CBvhHt13.png",import.meta.url).href,W=""+new URL("sunlit-forest-60slKeci.png",import.meta.url).href,Y=`今天整座山都被浓雾覆盖，能见度不到二十米。

世界只剩下眼前这一小段路，但我并不讨厌这种天气。`,F=`差一点没赶上最后一班火车，原因是山顶的日落。

每次我都告诉自己：看五分钟就走。结果总是看半个小时。

太阳落山的速度比想象中快。

但真正变暗的过程又非常缓慢。`,V=`德国的夏天有时也会很热。

今天爬山的时候带了三升水。

最后还是全部喝完了。`,J=`今天在山里遇见一个损坏的路标。

箭头被风吹歪了。

我站在那里研究了十分钟。

最后决定相信直觉。

结果走错了。

多走了将近四公里。

不过因此看见一个很漂亮的小湖。

所以我决定原谅那个路标。`,K=`自从阿德勒住院以来，我已经很久没有出门了。

山路上几乎没有人。脚踩进泥土和落叶的声音令人怀念。

回顾这一年，我去了很多地方。

有些山峰已经记不清名字，但我还记得山顶上的风。

希望明年还能继续出发。阿德勒也很久没有出门了，再不出去他就要长蘑菇了。

我明天会再去哥廷根大学附属医院(UMG)看看阿德勒的。`,O=[{id:"post-1",allowComment:!1,titleZh:"山间行走",titleEn:'On the "Flâneur" in the Paris Arcades — Notes on Walter Benjamin',date:"2009-10-14 16:45",comments:[{author:"Julien_Sorbonne09",content:"Hi Greta, how are you?",date:"2009-10-14 18:20"},{author:"Greta Hofmann (Host)",content:"Hi",date:"2009-10-14 19:05",isHost:!0}]},{id:"post-2",allowComment:!1,titleZh:"在路上",titleEn:'3:00 AM with "To the Lighthouse": The Desolation and Comfort of Time Passing',date:"2009-10-29 03:12",comments:[{author:"Clara_Bookworm",content:"Hi",date:"2009-10-29 09:40"}]},{id:"post-3",allowComment:!1,titleZh:"无止境的攀登",titleEn:"Falling Leaves, Piano, and Rilke: For Autumn & The Duino Elegies",date:"2009-11-15 19:30",comments:[]},{id:"post-4",allowComment:!1,titleZh:"在山上",titleEn:`Echoes of Prague: Inside the Attic Shadows of Kafka's "Metamorphosis"`,date:"2009-11-21 21:05",comments:[{author:"Prof_Michel",content:"Hi Greta, how are you?",date:"2009-12-03 10:15"}]},{id:"post-5",allowComment:!1,titleZh:"阿德勒",titleEn:"About Adler",date:"2009-11-27 21:05",comments:[{author:"Lena",content:"格蕾塔，你还好吗？你最近简直要累坏了。",date:"2009-11-28 10:15"}]}],z=Object.assign({"./posts/public/post-1.html":Y,"./posts/public/post-2.html":F,"./posts/public/post-3.html":V,"./posts/public/post-4.html":J,"./posts/public/post-5.html":K});function tt(e,s){return[...new Map(e.map(a=>[a.id,a])).values()].map(a=>{const o=z[`./posts/${s}/${a.id}.html`];if(o===void 0)throw new Error(`Missing Greta post: ${a.id}`);return{...a,paragraphs:o.trim().split(/\r?\n\s*\r?\n/),day:a.date.slice(0,10)}}).sort((a,o)=>o.date.localeCompare(a.date))}const H=tt(O,"public"),$=P,et=[{id:"photo-1",titleZh:"月夜湖畔",imageUrl:"moonlit-lake.png"},{id:"photo-2",titleZh:"秋日公园人像",imageUrl:"autumn-park-portrait.png"},{id:"photo-3",titleZh:"林间日光",imageUrl:"sunlit-forest.png"},{id:"photo-4",titleZh:"高山草甸与湖泊",imageUrl:"alpine-meadow-lake.png"},{id:"photo-5",titleZh:"山间溪流",imageUrl:"mountain-stream.png"}],T="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVQYlWNgIBX8//n5/7mzp//jlMSpACZJvgKCVhDlSGwAAF7rQ1fj1WE0AAAAAElFTkSuQmCC",U="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVQYlWNgIBacO3v6//+fn/8TVIBTEbICrIpIUkCeI3EBABTCQ1d5I0wVAAAAAElFTkSuQmCC",at=Object.assign({"./assets/alpine-meadow-lake.png":R,"./assets/autumn-park-portrait.png":N,"./assets/moonlit-lake.png":X,"./assets/mountain-stream.png":Q,"./assets/sunlit-forest.png":W}),c=et.map(e=>({...e,url:at[`./assets/${e.imageUrl}`]})),k="2009-11",g=new Set([...H,...$].filter(e=>e.day.startsWith(k)).map(e=>Number(e.day.slice(-2)))),L=new Set($.filter(e=>e.day.startsWith(k)).map(e=>Number(e.day.slice(-2)))),h=[...g].sort((e,s)=>e-s),ot=["日","一","二","三","四","五","六"],ct={render:()=>`<section class="blog-page greta-page">
    <header class="greta-profile"><h1 tabindex="-1">格蕾塔·霍夫曼的博客</h1></header>
    <section class="greta-calendar ui-text-box-one" aria-labelledby="calendar-title">
      <h2 class="ui-section-heading greta-section-heading" id="calendar-title">日历</h2>
      <p class="greta-calendar-month">2009 年 11 月</p>
      <div class="calendar-weekdays" aria-hidden="true">${ot.map(e=>`<span>${e}</span>`).join("")}</div>
      <div class="calendar-days" role="group" aria-label="2009 年 11 月日期">${Array.from({length:30},(e,s)=>{const a=s+1;return`<button class="calendar-day${g.has(a)?" has-post":""}${L.has(a)?" has-encrypted-post":""}" data-day="${a}" ${g.has(a)?"":"disabled"} aria-pressed="false" aria-label="11 月 ${a} 日${L.has(a)?"，有加密日志":g.has(a)?"，有博文":""}">${a}</button>`}).join("")}</div>
    </section>
    <section class="greta-album ui-text-box-one" aria-labelledby="album-title"><h2 class="ui-section-heading greta-section-heading" id="album-title">相册</h2><div class="greta-album-viewer"><button class="album-arrow album-previous" data-button-style="none" aria-label="上一张照片"><img class="ui-pixel-arrow-small" src="${T}" width="32" height="32" alt=""></button><button class="album-photo-open" data-button-style="none" aria-label="预览照片全图"><img id="album-photo" src="${r(c[0].url)}" alt="${r(c[0].titleZh)}" width="600" height="600" loading="lazy"></button><button class="album-arrow album-next" data-button-style="none" aria-label="下一张照片"><img class="ui-pixel-arrow-small" src="${U}" width="32" height="32" alt=""></button></div></section>
    <p class="greta-copyright">© 2009 Greta Hofmann's Blog</p>
    <dialog class="greta-photo-preview greta-day-preview" aria-labelledby="post-period"><header><h2 id="post-period"></h2><button class="day-preview-close photo-preview-close" data-button-style="none" aria-label="关闭博文窗口"><img src="${_}" width="40" height="32" alt=""></button></header><div class="greta-day-layout"><button class="day-previous day-arrow" data-button-style="none" aria-label="上一篇日志"><img class="ui-pixel-arrow-small" src="${T}" width="32" height="32" alt=""></button><div class="greta-day-content"><p id="post-count" role="status" aria-live="polite"></p><div id="post-list"></div></div><button class="day-next day-arrow" data-button-style="none" aria-label="下一篇日志"><img class="ui-pixel-arrow-small" src="${U}" width="32" height="32" alt=""></button></div></dialog>
    <dialog class="greta-photo-preview" aria-label="照片预览"><header><button class="photo-preview-close" data-button-style="none" aria-label="关闭照片预览"><img src="${_}" width="40" height="32" alt=""></button></header><img id="photo-preview-image" alt=""></dialog>
    <dialog class="greta-photo-preview greta-unlock-notice" aria-labelledby="greta-unlock-message"><header><button class="photo-preview-close unlock-notice-close" data-button-style="none" aria-label="${r(v.close)}"><img src="${_}" width="32" height="32" alt=""></button></header><p id="greta-unlock-message">${r(v.unlocked)}</p><button class="pixel-button unlock-notice-confirm" data-button-style="button-1">${r(v.confirm)}</button></dialog>
  </section>`,mount(e){const s=e.querySelector(".greta-unlock-notice");s.onclose=j,s.querySelector(".unlock-notice-close").onclick=()=>s.close(),s.querySelector(".unlock-notice-confirm").onclick=()=>{s.close(),location.hash="/greta-hidden"};const a=e.querySelector(".greta-photo-preview:not(.greta-day-preview)"),o=e.querySelector(".greta-day-preview"),d=e.querySelector("#post-list");let u=0;const S=t=>{u=(u+t+c.length)%c.length;const l=e.querySelector("#album-photo");l.src=c[u].url,l.alt=c[u].titleZh};e.querySelector(".album-previous").onclick=()=>S(-1),e.querySelector(".album-next").onclick=()=>S(1),e.querySelector(".album-photo-open").onclick=()=>{const t=c[u],l=e.querySelector("#photo-preview-image");l.src=t.url,l.alt=t.titleZh,a.showModal()},a.querySelector(".photo-preview-close").onclick=()=>a.close(),o.querySelector(".day-preview-close").onclick=()=>o.close(),o.onclick=t=>{if(t.target!==o)return;const l=o.getBoundingClientRect();(t.clientX<l.left||t.clientX>l.right||t.clientY<l.top||t.clientY>l.bottom)&&o.close()},a.onclick=t=>{if(t.target!==a)return;const l=a.getBoundingClientRect();(t.clientX<l.left||t.clientX>l.right||t.clientY<l.top||t.clientY>l.bottom)&&a.close()};let m=0;const C=()=>h.filter(t=>t<m).at(-1)??h.at(-1),q=()=>h.find(t=>t>m)??h[0],x=o.querySelector(".day-previous"),E=o.querySelector(".day-next"),b=t=>{m=t,x.disabled=C()===void 0,E.disabled=q()===void 0,o.querySelector(".greta-day-content").scrollTop=0;const l=`${k}-${String(t).padStart(2,"0")}`,B=$.filter(n=>n.day===l),y=B.length>0,p=H.filter(n=>n.day===l);o.classList.toggle("is-password",y&&!p.length),o.classList.toggle("is-empty",!y&&!p.length),e.querySelector("#post-period").textContent=`2009 年 11 月 ${t} 日`;const A=p.length+B.length;if(e.querySelector("#post-count").textContent=A===1?"一篇文章":A?`${A} 篇文章`:"",e.querySelectorAll("[data-day]").forEach(n=>n.setAttribute("aria-pressed",String(Number(n.dataset.day)===t))),d.innerHTML=p.length?p.map(n=>`<article class="blog-post ui-text-box-one" id="${r(n.id)}">
        <div class="post-meta"><time datetime="${n.date.replace(" ","T")}">${r(n.date)}</time></div>
        <h2>${r(n.titleZh)}</h2>
        <div class="article-body">${n.paragraphs.map(i=>`<p>${r(i)}</p>`).join("")}
          <section class="post-comments" aria-label="已有评论"><h3>评论（${n.comments.length}）</h3>${n.comments.length?n.comments.map(i=>`<article><strong>${r(i.author)}</strong><time datetime="${i.date.replace(" ","T")}">${r(i.date)}</time><p>${r(i.content)}</p></article>`).join(""):"<p>还没有人留下评论。</p>"}</section>
        </div></article>`).join(""):"",y){p.length||(d.innerHTML=""),d.insertAdjacentHTML("beforeend",'<form class="greta-password" novalidate><label for="greta-password">请输入密码：</label><div class="greta-password-row"><input id="greta-password" type="password" inputmode="numeric" autocomplete="off" aria-describedby="greta-password-hint"><button class="pixel-button" data-button-style="button-1" type="submit">确认</button></div><p id="greta-password-hint" role="status"></p></form>');const n=d.querySelector("form"),i=d.querySelector("input"),D=d.querySelector("#greta-password-hint");let M=0;const I=async()=>{const w=++M,f=i.value;if(!/^\d{4}$/.test(f))D.innerHTML='<span>密码错误</span><a class="greta-forgot-password" href="#/game1">忘记密码？</a>',i.setAttribute("aria-invalid","true");else{const Z=await G(f);if(w!==M||!o.open||!e.contains(i)||i.value!==f)return;if(Z){o.close(),s.showModal();return}D.innerHTML='<span>密码错误</span><a class="greta-forgot-password" href="#/game1">忘记密码？</a>',i.setAttribute("aria-invalid","true")}};n.onsubmit=w=>{w.preventDefault(),I()}}};return x.onclick=()=>{const t=C();t!==void 0&&b(t)},E.onclick=()=>{const t=q();t!==void 0&&b(t)},e.querySelectorAll("[data-day]:not(:disabled)").forEach(t=>{t.onclick=()=>{b(Number(t.dataset.day)),o.showModal(),o.querySelector(".greta-day-content").scrollTop=0}}),()=>{s.onclose=null,s.close(),a.close(),o.close()}}};export{ct as default};
