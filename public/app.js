import {initial,api,image,valid} from './model.js'
const main=document.querySelector('main')
function el(parent,tag,text='',cls=''){
 const e=document.createElement(tag);e.textContent=text;e.className=cls;parent.append(e);return e
}
function pic(parent,src){const img=el(parent,'img');img.alt='';img.src=src}
function icon(parent,v){
 if(image(v))pic(parent,v)
 else if(v)parent.textContent=v
 else parent.innerHTML='<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.7"/><circle cx="18" cy="6" r=".5"/></svg>'
}
function share(parent,href,label){
 const b=el(parent,'button','⋮');b.setAttribute('aria-label','Bagikan '+label)
 b.onclick=async()=>{
 try{if(navigator.share)return await navigator.share({title:label,url:href})}catch(e){if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(href);const o=document.querySelector('output');o.textContent='Tautan disalin';setTimeout(()=>o.textContent='',2200)}
 catch{prompt('Salin tautan',href)}
 };return b
}
export function render(x){
 main.replaceChildren()
 document.title=x.name
 document.querySelector('link[rel=icon]').href=x.logo
 document.querySelector('meta[name=description]').content=x.bio
 document.body.style.setProperty('--bg','url("'+(x.bg.startsWith('https:')?new URL(x.bg).href:x.bg).replace(/["\\\n\r]/g,encodeURIComponent)+'")')
 const h=el(main,'header')
 if(x.url&&x.follow)el(h,'a',x.follow).href=x.url
 const b=share(h,location.origin+'/',x.name);b.style.marginLeft='auto'
 b.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 15V2m-5 5 5-5 5 5M6 10H3v11h18V10h-3"/></svg>'
 pic(main,x.logo);el(main,'h1',x.name);el(main,'p',x.bio)
 const nav=el(main,'nav')
 for(const l of x.links){
 const small=l.type==='Ikon',card=l.type==='Kartu'
 const box=small?nav:el(main,'section','',card?'':'map')
 const a=el(box,'a','',''+(small?'social':card?'card':''))
 a.href=l.href;a.setAttribute('aria-label',l.label)
 if(small){icon(a,l.icon);continue}
 if(card){if(!l.icon||image(l.icon))pic(a,l.icon||x.logo);else el(a,'b',l.icon)}
 else if(l.icon)icon(el(a,'i'),l.icon)
 a.append(l.label);share(box,l.href,l.label)
 }
}
if(location.search==='?preview'&&parent!==window){
 document.addEventListener('click',e=>{e.preventDefault();e.stopPropagation()},true)
 window.renderPreview=render;render(initial)
}else fetch(api).then(r=>r.json()).then(x=>render(valid(x)?x:initial)).catch(()=>render(initial))
