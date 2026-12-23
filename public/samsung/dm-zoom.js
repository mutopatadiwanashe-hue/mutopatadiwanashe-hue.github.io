(function(){
  var sec=document.querySelector('.dm-zoom'); if(!sec) return;
  var m=sec.querySelector('.dm-zoom-media'); if(!m) return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ticking=false;
  function update(){
    ticking=false;
    var r=sec.getBoundingClientRect(), vh=window.innerHeight;
    var p=Math.min(Math.max((vh-r.top)/(vh+r.height),0),1);
    var s=1+p*0.4, tilt=(1-p)*5;
    m.style.transform='perspective(1200px) rotateX('+tilt.toFixed(2)+'deg) scale('+s.toFixed(3)+')';
  }
  function on(){ if(!ticking){ticking=true;requestAnimationFrame(update);} }
  window.addEventListener('scroll',on,{passive:true});
  window.addEventListener('resize',on);
  update();
})();