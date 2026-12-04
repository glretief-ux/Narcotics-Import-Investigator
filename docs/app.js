(function(){
var $=function(i){return document.getElementById(i)},KEY='nii-case-v1';
function blank(){return {fields:{},checks:{},notes:{},ex:[],time:[]}}
var S=blank();try{S=Object.assign(blank(),JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function list(a,tag){return '<'+(tag||'ul')+'>'+a.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</'+(tag||'ul')+'>'}
function download(name,text,type){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:type||'text/plain'}));a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},1000)}
function show(id){document.querySelectorAll('section').forEach(function(s){s.classList.toggle('on',s.id===id)});document.querySelectorAll('#tabs button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.s===id)});scrollTo(0,0)}
document.querySelectorAll('section').forEach(function(s){var b=document.createElement('button');b.textContent=s.dataset.title;b.dataset.s=s.id;b.id='tab-'+s.id.slice(2);b.setAttribute('role','tab');b.onclick=function(){show(s.id)};$('tabs').appendChild(b)});

$('stages').innerHTML=STAGES.map(function(s,n){return '<details id="st-'+s.id+'"><summary>'+(n+1)+'. '+esc(s.t)+'</summary><p><b>Aim:</b> '+esc(s.aim)+'</p><h4>How to do it</h4>'+list(s.how,'ol')+'<h4>Checklist</h4>'+s.check.map(function(c,i){return '<label class="chk"><input type="checkbox" data-c="'+s.id+i+'">'+esc(c)+'</label>'}).join('')+'<h4>Evidence to collect</h4>'+list(s.evidence)+'<h4>Common mistakes</h4>'+list(s.pitfalls)+'<label>Case notes<textarea rows="3" data-n="'+s.id+'"></textarea></label></details>'}).join('');
$('matrix').innerHTML='<div class="scroll"><table><tr><th>Element</th><th>Typical evidence</th><th>Weak point</th><th>Evidence you hold</th></tr>'+MATRIX.map(function(r,i){return '<tr><td><b>'+esc(r[0])+'</b></td><td>'+esc(r[1])+'</td><td>'+esc(r[2])+'</td><td><textarea rows="3" data-n="m'+i+'" aria-label="Evidence held"></textarea></td></tr>'}).join('')+'</table></div>';
$('refs').innerHTML=REFS.map(function(r){return '<div class="card"><b>'+esc(r[0])+'</b><br>'+esc(r[1])+'</div>'}).join('');

$('za').innerHTML=ZALAW.map(function(g){return '<h3>'+esc(g[0])+'</h3>'+g[1].map(function(a){return '<details><summary>'+esc(a[0])+'</summary>'+list(a[1])+(a[2]?'<p><a href="'+esc(a[2])+'" target="_blank" rel="noopener">Open source text</a></p>':'<p><small>Not re-checked online for this version.</small></p>')+'</details>'}).join('')}).join('');

$('zaev').innerHTML=ZAEV.map(function(a){return '<details><summary>'+esc(a[0])+'</summary>'+list(a[1])+(a[2]?'<p><a href="'+esc(a[2])+'" target="_blank" rel="noopener">Open source</a></p>':'<p><small>Not re-checked online for this version.</small></p>')+'</details>'}).join('');
$('zachk').innerHTML=ZACHK.map(function(c,i){return '<label class="chk"><input type="checkbox" data-c="zaev'+i+'">'+esc(c)+'</label>'}).join('');

$('cd').innerHTML=CD.map(function(a){return '<details><summary>'+esc(a[0])+'</summary>'+list(a[1])+(a[2]?'<p><a href="'+esc(a[2])+'" target="_blank" rel="noopener">Open source</a></p>':'')+'</details>'}).join('');
['cdl','cdi'].forEach(function(id){$(id).innerHTML=CDCHK[id].map(function(c,i){return '<label class="chk"><input type="checkbox" data-c="'+id+i+'">'+esc(c)+'</label>'}).join('')});

$('int').innerHTML=INTC.map(function(a){return '<details><summary>'+esc(a[0])+'</summary>'+list(a[1])+(a[2]?'<p><a href="'+esc(a[2])+'" target="_blank" rel="noopener">Open source</a></p>':'')+'</details>'}).join('');
$('intchk').innerHTML=INTCHK.map(function(c,i){return '<label class="chk"><input type="checkbox" data-c="int'+i+'">'+esc(c)+'</label>'}).join('');

$('des').innerHTML=DES.map(function(a){return '<details><summary>'+esc(a[0])+'</summary>'+list(a[1])+(a[2]?'<p><a href="'+esc(a[2])+'" target="_blank" rel="noopener">Open source</a></p>':'')+'</details>'}).join('');
$('deschk').innerHTML=DESCHK.map(function(c,i){return '<label class="chk"><input type="checkbox" data-c="des'+i+'">'+esc(c)+'</label>'}).join('');

function lawLink(){$('lawgo').href='https://www.google.com/search?q='+encodeURIComponent('site:'+$('laws').value+' '+$('lawq').value)}
$('lawq').oninput=lawLink;$('laws').onchange=lawLink;
function lawCases(){var q=$('lawf').value.toLowerCase(),r=CASES.filter(function(c){return c.join(' ').toLowerCase().indexOf(q)>-1});$('lawc').innerHTML=r.map(function(c){return '<details><summary>'+esc(c[0])+'</summary><p><small>'+esc(c[1])+' | '+esc(c[2])+'</small></p><p>'+esc(c[3])+'</p><p><a href="'+esc(c[4])+'" target="_blank" rel="noopener">Open judgment or source</a></p></details>'}).join('')||'<p>No matching case in this short list. Use the search above.</p>'}
$('lawf').oninput=lawCases;lawCases();
$('lawm').innerHTML=LAWM.map(function(a){return '<details><summary>'+esc(a[0])+'</summary>'+list(a[1])+'</details>'}).join('');

function road(){var total=0,done=0;$('road').innerHTML='';STAGES.forEach(function(s,n){var d=s.check.filter(function(c,i){return S.checks[s.id+i]}).length;total+=s.check.length;done+=d;var b=document.createElement('button');b.className='tile';b.innerHTML='<b>'+(n+1)+'. '+esc(s.t)+'</b><small>'+d+' of '+s.check.length+' checks</small><progress max="'+s.check.length+'" value="'+d+'"></progress>';b.onclick=function(){show('s-stages');var e=$('st-'+s.id);e.open=true;e.scrollIntoView()};$('road').appendChild(b)});$('overall').innerHTML='<p>'+done+' of '+total+' checks complete</p><progress max="'+total+'" value="'+done+'"></progress>'}
function fill(){document.querySelectorAll('[data-c]').forEach(function(e){e.checked=!!S.checks[e.dataset.c]});document.querySelectorAll('[data-n]').forEach(function(e){e.value=S.notes[e.dataset.n]||''});document.querySelectorAll('[data-keep]').forEach(function(e){e.value=S.fields[e.id]||''});document.querySelectorAll('[data-st]').forEach(function(e){var v=S.fields['st_'+e.dataset.st];e.value=v!=null?v:e.defaultValue});road();exhibits();timeline()}
document.addEventListener('input',function(e){var t=e.target,d=t.dataset;if(d.c){S.checks[d.c]=t.checked;road()}else if(d.n)S.notes[d.n]=t.value;else if(d.st)S.fields['st_'+d.st]=t.value;else if(d.keep!==undefined)S.fields[t.id]=t.value;else return;save()});

Object.keys(TYPES).forEach(function(k){$('stType').add(new Option(TYPES[k].t,k))});
function points(){$('stPoints').innerHTML=TYPES[$('stType').value].p.map(function(p){return '<li>Cover: '+esc(p)+'</li>'}).join('')}$('stType').onchange=points;points();
function v(k){return document.querySelector('[data-st="'+k+'"]').value.trim()}
function lines(k){return v(k).split('\n').map(function(x){return x.trim()}).filter(Boolean)}
function g(k,label){return v(k)||'['+label+']'}
$('stBuild').onclick=function(){var n=1,out=['WITNESS STATEMENT - '+TYPES[$('stType').value].t.toUpperCase(),'Case reference: '+(S.fields.caseRef||'[reference]'),'Jurisdiction: '+(S.fields.juris||'[country]'),'Language: '+g('lang','language'),''];
 function p(t){out.push((n++)+'. '+t,'')}
 p('I am '+g('name','full name')+', '+g('rank','rank and number')+', attached to '+g('unit','unit')+'. Experience and training: '+g('exp','experience')+'.');
 p('On '+g('date','date')+' at '+g('time','time')+' I was at '+g('place','place')+'.');
 lines('duty').forEach(p);lines('events').forEach(p);
 var x=lines('exhibits');if(x.length)p('Exhibits:\n   - '+x.join('\n   - '));
 p(g('decl','declaration'));
 out.push('Signature: ______________________   Date and time: ______________','Place: __________________________','Before (name, capacity, signature): ______________________');$('stOut').textContent=out.join('\n')};
var RULES=[[/\b(obviously|clearly|evidently|of course)\b/i,'Opinion word: describe what you observed instead.'],[/\b(nervous(ly)?|suspicious(ly)?|guilty|shifty)\b/i,'Conclusion about behaviour: describe the actions you saw.'],[/\b(approximately|about|around|some time|later|soon after)\b/i,'Vague: give the exact time or quantity, or say how you estimated it.'],[/\b(i was told|apparently|it is said|allegedly|i heard that)\b/i,'Possible hearsay: say who told you, and get that person\'s statement.'],[/tested positive/i,'A field test is presumptive only. Say "gave a presumptive positive reaction".'],[/\b(we)\b/i,'"We": say exactly who did what.'],[/\b(was|were) (found|seized|handed|booked|taken|opened|arrested)\b/i,'Passive wording: name the person who did it.']];
$('stCheck').onclick=function(){var out=[];['duty','events','exhibits'].forEach(function(k){lines(k).forEach(function(l,i){RULES.forEach(function(r){if(r[0].test(l))out.push(k+', line '+(i+1)+': '+r[1])});if(k==='events'&&!/\b([01]?\d|2[0-3])[:h]\d\d\b/.test(l))out.push('events, line '+(i+1)+': no time given.');if(k==='exhibits'&&!/seal/i.test(l))out.push('exhibits, line '+(i+1)+': no seal number mentioned.')})});
 $('stIssues').innerHTML=!lines('events').length?'<p class="issue">Enter the events first.</p>':out.length?'<div class="issue">'+list(out)+'</div>':'<p>No wording flags. Still read it through yourself.</p>'};
function print(el){document.querySelectorAll('.printme').forEach(function(e){e.classList.remove('printme')});el.classList.add('printme');window.print()}
$('stPrint').onclick=function(){if(!$('stOut').textContent)$('stBuild').click();print($('stOut').parentNode)};

function when(s){return s?s.replace('T',' '):''}
function exhibits(){var sel=$('mEx').value;$('mEx').innerHTML='';S.ex.forEach(function(x,i){$('mEx').add(new Option(x.no,i))});if(sel)$('mEx').value=sel;
 $('xList').innerHTML=S.ex.map(function(x){var holder=x.moves.length?x.moves[x.moves.length-1].to:x.by;return '<div class="card"><b>'+esc(x.no)+'</b> - '+esc(x.desc)+'<br>Seal: '+esc(x.seal)+' | Weight: '+esc(x.w)+' | Found: '+esc(x.where)+'<br>Seized by '+esc(x.by)+' on '+esc(when(x.at))+' | <b>Now with: '+esc(holder)+'</b>'+(x.moves.length?'<div class="scroll"><table><tr><th>When</th><th>From</th><th>To</th><th>Purpose</th><th>Seal</th></tr>'+x.moves.map(function(m){return '<tr><td>'+esc(when(m.at))+'</td><td>'+esc(m.from)+'</td><td>'+esc(m.to)+'</td><td>'+esc(m.why)+'</td><td>'+esc(m.seal)+'</td></tr>'}).join('')+'</table></div>':'')+'</div>'}).join('')||'<p>No exhibits yet.</p>'}
function val(i){return $(i).value.trim()}function empty(ids){ids.forEach(function(i){$(i).value=''})}
function msg(t){$('xMsg').innerHTML=t?'<p class="issue">'+esc(t)+'</p>':''}
$('xAdd').onclick=function(){if(!val('xNo')||!val('xBy')||!val('xAt'))return msg('Exhibit number, seizing officer and date/time are required.');if(S.ex.some(function(x){return x.no.toLowerCase()===val('xNo').toLowerCase()}))return msg('That exhibit number already exists.');S.ex.push({no:val('xNo'),desc:val('xDesc'),seal:val('xSeal'),w:val('xW'),where:val('xWhere'),by:val('xBy'),at:val('xAt'),moves:[]});save();exhibits();empty(['xNo','xDesc','xSeal','xW','xWhere']);msg('')};
$('mAdd').onclick=function(){var x=S.ex[$('mEx').value];if(!x||!val('mFrom')||!val('mTo')||!val('mAt'))return msg('Choose an exhibit and give from, to and date/time.');var last=x.moves.length?x.moves[x.moves.length-1]:{to:x.by,at:x.at};if(val('mAt')<last.at)return msg('This hand-over is earlier than the previous entry.');var gap=val('mFrom').toLowerCase()!==last.to.toLowerCase();x.moves.push({from:val('mFrom'),to:val('mTo'),at:val('mAt'),why:val('mWhy'),seal:val('mSeal')});save();exhibits();empty(['mFrom','mTo','mWhy','mSeal']);msg(gap?'Warning: custody gap. The last recorded holder was '+last.to+'. Record the missing hand-over in a supplementary statement.':'')};
function csv(r){return r.map(function(c){c=String(c||'');if(/^[=+\-@]/.test(c))c="'"+c;return '"'+c.replace(/"/g,'""')+'"'}).join(',')}
$('xCsv').onclick=function(){var r=[['Exhibit','Description','Seal','Weight','Where found','Entry','From','To','Date/time','Purpose','Seal condition']];S.ex.forEach(function(x){var a=[x.no,x.desc,x.seal,x.w,x.where];r.push(a.concat(['Seizure','',x.by,x.at,'','']));x.moves.forEach(function(m){r.push(a.concat(['Hand-over',m.from,m.to,m.at,m.why,m.seal]))})});download('chain-of-custody.csv','﻿'+r.map(csv).join('\r\n'),'text/csv')};
$('xPrint').onclick=function(){var d=$('printX');if(!d){d=document.createElement('div');d.id='printX';d.className='card';$('s-exhibits').appendChild(d)}d.innerHTML=$('xList').innerHTML.replace(/class="card"/g,'');d.style.display='none';d.classList.add('printme');print(d);d.classList.remove('printme')};

function timeline(){S.time.sort(function(a,b){return a.at<b.at?-1:1});$('tList').innerHTML=S.time.length?'<div class="scroll"><table><tr><th>When</th><th>Event</th><th>Source</th></tr>'+S.time.map(function(t){return '<tr><td>'+esc(when(t.at))+'</td><td>'+esc(t.what)+'</td><td>'+esc(t.src)+'</td></tr>'}).join('')+'</table></div>':'<p>No events yet.</p>'}
$('tAdd').onclick=function(){if(!val('tAt')||!val('tWhat'))return;S.time.push({at:val('tAt'),what:val('tWhat'),src:val('tSrc')});save();timeline();empty(['tWhat','tSrc'])};

Object.keys(TEMPLATES).forEach(function(k){$('tpl').add(new Option(k,k))});function tpl(){$('tplText').value=TEMPLATES[$('tpl').value]}$('tpl').onchange=tpl;tpl();
$('tplCopy').onclick=function(){$('tplText').select();if(navigator.clipboard)navigator.clipboard.writeText($('tplText').value);else document.execCommand('copy')};
$('tplDl').onclick=function(){download($('tpl').value.replace(/ /g,'-')+'.txt',$('tplText').value)};

$('expCase').onclick=function(){download('case-'+(S.fields.caseRef||'file').replace(/[^\w-]/g,'_')+'.json',JSON.stringify(S,null,1),'application/json')};
$('impCase').onchange=function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var d=JSON.parse(r.result);if(!d.fields||!Array.isArray(d.ex)||!Array.isArray(d.time))throw 0;S=Object.assign(blank(),d);save();fill()}catch(x){alert('That is not a case file from this tool.')}};r.readAsText(f);e.target.value=''};
$('clr').onclick=function(){if(confirm('Delete all data for this case from this device?')){S=blank();save();fill();$('stOut').textContent='';$('stIssues').innerHTML=''}};
fill();show('s-road');
})();
