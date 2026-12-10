// Independent of Firebase: navigation remains usable when services are unavailable.
const sidebar=document.querySelector(".admin-sidebar"),main=document.querySelector(".admin-main");
if(sidebar&&main){
 const narrow=matchMedia("(max-width:800px)"),bar=document.querySelector(".admin-topbar");
 const toggle=document.createElement("button");toggle.type="button";toggle.className="admin-menu-toggle";toggle.textContent="☰ Menu";toggle.setAttribute("aria-controls","admin-navigation");toggle.setAttribute("aria-expanded","false");sidebar.id="admin-navigation";
 const close=document.createElement("button");close.type="button";close.className="admin-menu-close";close.textContent="Close ×";sidebar.insertBefore(close,sidebar.children[1]||null);
 const shade=document.createElement("div");shade.className="admin-menu-shade";shade.hidden=true;sidebar.after(shade);bar.prepend(toggle);
 let opened=false;
 function sync(open,restore=false){opened=narrow.matches&&open;sidebar.hidden=narrow.matches&&!opened;shade.hidden=!opened;toggle.setAttribute("aria-expanded",String(opened));document.body.classList.toggle("admin-drawer-open",opened);main.inert=opened;if(opened){sidebar.setAttribute("role","dialog");sidebar.setAttribute("aria-modal","true");sidebar.setAttribute("aria-label","Administration navigation");close.focus()}else{sidebar.removeAttribute("role");sidebar.removeAttribute("aria-modal");sidebar.removeAttribute("aria-label");if(restore&&narrow.matches)toggle.focus()}}
 toggle.onclick=()=>sync(!opened);close.onclick=()=>sync(false,true);shade.onclick=()=>sync(false,true);narrow.addEventListener("change",()=>sync(false));
 document.addEventListener("keydown",e=>{if(!opened)return;if(e.key==="Escape"){e.preventDefault();sync(false,true)}else if(e.key==="Tab"){const items=[...sidebar.querySelectorAll("a[href],button:not(:disabled)")].filter(x=>x.getClientRects().length);if(!items.length)return;const first=items[0],last=items.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
 window.addEventListener("pageshow",()=>sync(false));sync(false);document.body.classList.add("admin-mobile-ready");
}
