(function(){
var d=document,f=d.querySelector('.find');
if(f){var inp=f.querySelector('input'),list=d.getElementById('tk'),all=null;
var load=function(){if(!all)all=fetch('/a/tickers.json').then(function(r){return r.json()}).then(function(a){a.forEach(function(x){var o=d.createElement('option');o.value=x[0];o.label=x[1];list.appendChild(o)});return a});return all};
inp.addEventListener('focus',load);
f.addEventListener('submit',function(e){e.preventDefault();var q=inp.value.trim().toLowerCase();if(!q)return;
load().then(function(a){var hit=a.find(function(x){return x[0].toLowerCase()===q})||a.find(function(x){return x[1].toLowerCase().indexOf(q)===0})||a.find(function(x){return x[1].toLowerCase().indexOf(q)>=0});
if(hit)location.href=hit[2];else{inp.value='';inp.placeholder='No page for that one yet'}})})}
var b=d.querySelector('table[data-board]');
if(b){var body=b.tBodies[0],rows=[].slice.call(body.rows),chips=[].slice.call(d.querySelectorAll('.chips button'));
chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});
var k=c.dataset.f;rows.forEach(function(r){r.hidden=!!k&&(' '+r.dataset.f+' ').indexOf(' '+k+' ')<0});
var n=rows.filter(function(r){return !r.hidden}).length,s=d.getElementById('count');if(s)s.textContent=n+(n===1?' stock':' stocks')})});
[].slice.call(b.querySelectorAll('th button')).forEach(function(h){h.addEventListener('click',function(){var th=h.closest('th'),k=h.dataset.k,up=th.getAttribute('aria-sort')==='descending';
[].slice.call(b.querySelectorAll('th')).forEach(function(x){x.removeAttribute('aria-sort')});th.setAttribute('aria-sort',up?'ascending':'descending');
rows.sort(function(x,y){var p=+x.dataset[k],q=+y.dataset[k];return up?p-q:q-p}).forEach(function(r){body.appendChild(r)})})})}
})();
