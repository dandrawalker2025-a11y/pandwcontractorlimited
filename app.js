window.ding=function(){try{var AC=window.AudioContext||window.webkitAudioContext,C=new AC();if(C.resume)C.resume();var t=C.currentTime;
[[1046.5,.4],[2093,.15],[3136,.06]].forEach(function(p){var o=C.createOscillator(),g=C.createGain();o.type="sine";o.frequency.value=p[0];o.connect(g);g.connect(C.destination);
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(p[1],t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+1.6);o.start(t);o.stop(t+1.7)})}catch(e){}};
(function(){var h=document.getElementById("hero");if(h)h.addEventListener("pointermove",function(e){var r=h.getBoundingClientRect();h.style.setProperty("--mx",(e.clientX-r.left)+"px");h.style.setProperty("--my",(e.clientY-r.top)+"px")});
window.reveal=function(){var els=document.querySelectorAll(".rv:not(.in)");if("IntersectionObserver" in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.12});Array.prototype.forEach.call(els,function(e){io.observe(e)})}else Array.prototype.forEach.call(els,function(e){e.classList.add("in")})};
window.reveal()})();
