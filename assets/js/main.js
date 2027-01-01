// Menu HP
document.querySelectorAll('.menu-toggle').forEach(function(b){b.addEventListener('click',function(){
  var o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);b.classList.toggle('toggled',o);
  document.body.classList.toggle('menu-buka',o);});});
// Accordion
document.querySelectorAll('.elementor-accordion').forEach(function(a){
  function set(t,on){var c=t.parentNode.querySelector('.elementor-tab-content');t.classList.toggle('elementor-active',on);
    t.setAttribute('aria-expanded',on);c.classList.toggle('elementor-active',on);c.style.display=on?'block':'none';}
  var ts=a.querySelectorAll('.elementor-tab-title');
  ts.forEach(function(t){t.addEventListener('click',function(e){e.preventDefault();
    var buka=!t.classList.contains('elementor-active');ts.forEach(function(x){set(x,false)});set(t,buka);});});});
