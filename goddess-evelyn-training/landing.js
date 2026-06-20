/* =========================================================================
   Goddess Evelyn — Landing page + access gate.

   ┌──────────────────────────────────────────────────────────────────────┐
   │  EDIT ME:  Put YOUR DM handle / where subs should message you here.    │
   │  This is the only thing you normally need to change on this page.      │
   └──────────────────────────────────────────────────────────────────────┘ */
const CONTACT_HANDLE = "@urmisseve";               // your Twitter/X handle
const CONTACT_URL    = "https://x.com/urmisseve";  // link subs are sent to

/* The access code is NOT stored here — only its SHA-256 hash is, so nobody can
   read the code from the page source. Share the plaintext code privately by DM.
   To use a NEW code, replace this with the SHA-256 of your new code
   (ask Claude to regenerate it for you). */
const ACCESS_HASH = "e8db5ab65d5ca8ebe4db5a499c233201d27c09f882f8793b26057d50d07f911e";
/* ===================================================================== */

/* --- compact SHA-256 (public domain, geraintluff) so the gate works even
       when opened directly from disk (file://) --- */
function sha256(ascii){function r(v,a){return (v>>>a)|(v<<(32-a));}var mp=Math.pow,mw=mp(2,32),i,j,result="",words=[],abl=ascii.length*8,hash=sha256.h=sha256.h||[],k=sha256.k=sha256.k||[],pc=k.length,ic={};for(var c=2;pc<64;c++){if(!ic[c]){for(i=0;i<313;i+=c){ic[i]=c;}hash[pc]=(mp(c,.5)*mw)|0;k[pc++]=(mp(c,1/3)*mw)|0;}}ascii+="\x80";while(ascii.length%64-56)ascii+="\x00";for(i=0;i<ascii.length;i++){j=ascii.charCodeAt(i);if(j>>8)return;words[i>>2]|=j<<((3-i)%4)*8;}words[words.length]=((abl/mw)|0);words[words.length]=(abl);for(j=0;j<words.length;){var w=words.slice(j,j+=16),oh=hash;hash=hash.slice(0,8);for(i=0;i<64;i++){var w15=w[i-15],w2=w[i-2],a=hash[0],e=hash[4],t1=hash[7]+(r(e,6)^r(e,11)^r(e,25))+((e&hash[5])^((~e)&hash[6]))+k[i]+(w[i]=(i<16)?w[i]:(w[i-16]+(r(w15,7)^r(w15,18)^(w15>>>3))+w[i-7]+(r(w2,17)^r(w2,19)^(w2>>>10)))|0),t2=(r(a,2)^r(a,13)^r(a,22))+((a&hash[1])^(a&hash[2])^(hash[1]&hash[2]));hash=[(t1+t2)|0].concat(hash);hash[4]=(hash[4]+t1)|0;}for(i=0;i<8;i++){hash[i]=(hash[i]+oh[i])|0;}}for(i=0;i<8;i++){for(j=3;j+1;j--){var b=(hash[i]>>(j*8))&255;result+=((b<16)?0:"")+b.toString(16);}}return result;}

const $ = (s) => document.querySelector(s);

/* If a sub already unlocked, let them jump straight back in. */
function alreadyUnlocked() {
  return localStorage.getItem("ge-access") === "granted";
}

function openGate() {
  $("#gate").classList.add("open");
  const inp = $("#code-input");
  inp.value = "";
  $("#gate-error").classList.remove("show");
  setTimeout(() => inp.focus(), 50);
}
function closeGate() { $("#gate").classList.remove("open"); }

function tryCode() {
  const raw = $("#code-input").value.trim().toUpperCase();
  if (!raw) return;
  const ok = sha256(raw) === ACCESS_HASH;
  if (ok) {
    localStorage.setItem("ge-access", "granted");
    const btn = $("#code-submit");
    btn.textContent = "Unlocking…";
    setTimeout(() => { location.href = "training.html"; }, 400);
  } else {
    const box = $(".gate-box");
    box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake");
    $("#gate-error").classList.add("show");
    $("#code-input").select();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // fill in contact handle (and link) everywhere it appears
  document.querySelectorAll(".js-contact").forEach(el => {
    el.textContent = CONTACT_HANDLE;
    if (el.tagName === "A") { el.href = CONTACT_URL; el.target = "_blank"; el.rel = "noopener"; }
  });

  // returning subs get a "Continue" hint
  if (alreadyUnlocked()) {
    const cont = $("#continue-link");
    if (cont) cont.classList.remove("hidden");
  }

  document.querySelectorAll(".js-start").forEach(b => b.addEventListener("click", openGate));
  $("#gate-close").addEventListener("click", closeGate);
  $("#gate").addEventListener("click", (e) => { if (e.target.id === "gate") closeGate(); });
  $("#code-submit").addEventListener("click", tryCode);
  $("#code-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") tryCode();
    if (e.key === "Escape") closeGate();
    $("#gate-error").classList.remove("show");
  });
});
