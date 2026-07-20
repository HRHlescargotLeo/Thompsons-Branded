// Thompsons wireframe — shared behaviours
function wfGo(selectId){
  var el = document.getElementById(selectId);
  if(el && el.value){ window.location.href = el.value; }
}
function wfNavToggle(){
  var nav = document.getElementById('main-nav');
  var scrim = document.getElementById('nav-scrim');
  var open = nav.classList.toggle('open');
  scrim.classList.toggle('open', open);
  document.getElementById('nav-toggle-btn').setAttribute('aria-expanded', open ? 'true' : 'false');
}
function wfNavClose(){
  document.getElementById('main-nav').classList.remove('open');
  document.getElementById('nav-scrim').classList.remove('open');
  document.querySelectorAll('.main-nav li.has-dropdown.open').forEach(function(li){ li.classList.remove('open'); });
}
// Mobile submenu expand (desktop relies on CSS :hover instead)
function wfDropdownToggle(btn){
  var li = btn.closest('li');
  var isMobile = window.matchMedia('(max-width: 860px)').matches;
  if(!isMobile) return; // desktop uses hover, let the link navigate normally
  li.classList.toggle('open');
}

// ---- Annotation visibility toggle (persists across pages via localStorage) ----
var WF_ANNOT_KEY = 'wf-show-annotations';
function wfAnnotApply(show){
  document.body.classList.toggle('annot-visible', show);
  var input = document.getElementById('annot-toggle-input');
  if(input) input.checked = show;
}
function wfAnnotSet(show){
  try { localStorage.setItem(WF_ANNOT_KEY, show ? '1' : '0'); } catch(e){}
  wfAnnotApply(show);
}
(function wfAnnotInit(){
  var stored = null;
  try { stored = localStorage.getItem(WF_ANNOT_KEY); } catch(e){}
  var show = stored === '1'; // default off (anything other than '1' is off)
  wfAnnotApply(show);
})();
