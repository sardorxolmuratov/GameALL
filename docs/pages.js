const btn=document.querySelector('[data-save]');
const key='javon:saved';
function sync(toggle=false){
 try{
 const slugs=new Set(JSON.parse(localStorage.getItem(key)||'[]'));
 const s=btn.dataset.save;
 if(toggle){if(slugs.has(s))slugs.delete(s);else slugs.add(s);localStorage.setItem(key,JSON.stringify([...slugs]));}
 btn.textContent=slugs.has(s)?'♥ Saqlandi':'♡ Saqlash';
 btn.setAttribute('aria-pressed',slugs.has(s));btn.hidden=false;
 }catch{btn.hidden=true}
}
btn.onclick=()=>sync(true);window.onstorage=()=>sync();window.onpageshow=()=>sync();sync();
