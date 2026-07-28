/* empty css                      */import{S as m,A as w}from"./assets/vendor-Dh8rjQuo.js";(function(){const l=document.createElement("link").relList;if(l&&l.supports&&l.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))d(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const c of t.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&d(c)}).observe(document,{childList:!0,subtree:!0});function u(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function d(e){if(e.ep)return;e.ep=!0;const t=u(e);fetch(e.href,t)}})();let f=null,p=null;const y=1440;function v(){const r=document.querySelector(".gameplay-swiper");!r||f||(f=new m(r,{modules:[w],slidesPerView:1.3,spaceBetween:16,loop:!0,speed:800,autoplay:{delay:3e3,disableOnInteraction:!1,pauseOnMouseEnter:!0},observer:!0,observeParents:!0}))}function E(){const r=document.querySelector(".key-swiper");!r||p||(p=new m(r,{modules:[w],slidesPerView:1,spaceBetween:16,loop:!0,speed:800,autoplay:{delay:3e3,disableOnInteraction:!1,pauseOnMouseEnter:!0},observer:!0,observeParents:!0}))}function L(){f&&(f.destroy(!0,!0),f=null)}function S(){p&&(p.destroy(!0,!0),p=null)}function g(){window.innerWidth<y?(v(),E()):(L(),S())}g();window.addEventListener("resize",g);document.addEventListener("DOMContentLoaded",()=>{const r=document.querySelector(".menu-button"),l=r.querySelector(".icon"),u=document.querySelector(".modal"),d=document.querySelectorAll(".menu-list-item"),e=document.querySelector(".header");let t=!1;const c=`
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g clip-path="url(#clip0_7_659)">
    <path d="M4 6H20" stroke="#C05F4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M4 12H20" stroke="#C05F4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M4 18H20" stroke="#C05F4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  </g>
  <defs>
    <clipPath id="clip0_7_659">
      <rect width="24" height="24" fill="white" />
    </clipPath>
  </defs>
</svg>
    `,o=`
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g clip-path="url(#clip0_7_643)">
    <path d="M18 6L6 18" stroke="#C05F4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M6 6L18 18" stroke="#C05F4E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  </g>
  <defs>
    <clipPath id="clip0_7_643">
      <rect width="24" height="24" fill="white" />
    </clipPath>
  </defs>
</svg>
    `;r.addEventListener("click",()=>{t=!t,l.innerHTML=t?o:c,t?n():i()}),d.forEach(a=>a.addEventListener("click",()=>{i(),l.innerHTML=c,t=!1})),window.addEventListener("scroll",s);function n(){u.style.display="block"}function i(){u.style.display="none"}function s(){e&&(window.scrollY>60?e.classList.add("header-scroll"):e.classList.remove("header-scroll"))}});document.addEventListener("DOMContentLoaded",()=>{function r(){const o=document.getElementById("site-header");return o?o.offsetHeight:0}function l(o){const n=document.getElementById(o);if(!n)return;const i=r(),s=n.getBoundingClientRect().top+window.pageYOffset-i;window.scrollTo({top:s,behavior:"smooth"})}document.querySelectorAll(".navigation-item a").forEach(o=>{o.addEventListener("click",function(n){const i=this.getAttribute("href");if(!i)return;const[s,a]=i.split("#");if(!a)return;const h=window.location.pathname.split("/").pop();!(s===""||s==="./"||s===h||s==="./"+h)||!document.getElementById(a)||(n.preventDefault(),l(a),t(a))})});const d=document.querySelectorAll("section[id]"),e=document.querySelectorAll(".navigation-item");function t(o){e.forEach(i=>i.classList.remove("active"));const n=document.querySelector(`.navigation-item a[href*="#${o}"]`);n&&n.closest(".navigation-item").classList.add("active")}function c(){const o=window.pageYOffset+r()+100;d.forEach(n=>{const i=n.offsetTop,s=i+n.offsetHeight;o>=i&&o<s&&t(n.id)})}if(window.addEventListener("scroll",c),window.location.hash){const o=window.location.hash.substring(1);setTimeout(()=>{l(o),t(o)},300)}});
//# sourceMappingURL=index.js.map
