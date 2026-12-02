(function(){
  var nav=document.querySelector('nav'),btn=nav&&nav.querySelector('.menu-btn');
  if(!btn)return;
  function set(open){nav.classList.toggle('open',open);btn.setAttribute('aria-expanded',open?'true':'false');btn.setAttribute('aria-label',open?'Close menu':'Menu');}
  btn.addEventListener('click',function(){set(!nav.classList.contains('open'));});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
  document.addEventListener('click',function(e){if(!nav.contains(e.target))set(false);});
  matchMedia('(min-width:561px)').addEventListener('change',function(m){if(m.matches)set(false);});
})();
/* home backdrop: double each column so it fills tall phone screens; the loop stays seamless */
(function(){document.querySelectorAll('.hero3 .vcol').forEach(function(c){var k=[].slice.call(c.children);k.forEach(function(n){var m=n.cloneNode(true);m.setAttribute('aria-hidden','true');c.appendChild(m)})})})();
