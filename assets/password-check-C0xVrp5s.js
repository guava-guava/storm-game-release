async function r(t,e){const n=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return[...new Uint8Array(n)].map(a=>a.toString(16).padStart(2,"0")).join("")===e}export{r as m};
