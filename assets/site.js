(function(){
  var d=document,LINES={dc:['+12026099803','(202) 609-9803'],md:['+13018800832','(301) 880-0832'],va:['+17038660650','(703) 866-0650']};
  // DC, MD and VA choose which local line the call buttons dial.
  function set(r,keep){
    if(!LINES[r])return;
    d.querySelectorAll('[data-call]').forEach(function(a){a.href='tel:'+LINES[r][0];var b=a.querySelector('b');if(b)b.textContent=LINES[r][1];var l=a.getAttribute('aria-label');if(l)a.setAttribute('aria-label',l.replace(/\(\d{3}\) \d{3}-\d{4}/,LINES[r][1]));});
    d.querySelectorAll('.pick button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.r===r));});
    if(keep)try{sessionStorage.setItem('maxcel-line',r);}catch(e){}
  }
  d.querySelectorAll('.pick').forEach(function(p){p.hidden=false;});
  var page=d.body.dataset.region,saved=null;try{saved=sessionStorage.getItem('maxcel-line');}catch(e){}
  set(page||saved||'va');
  d.addEventListener('click',function(e){
    var b=e.target.closest('.pick button');if(b)set(b.dataset.r,true);
    d.querySelectorAll('.nav details[open]').forEach(function(x){if(!x.contains(e.target))x.open=false;});
    var m=d.querySelector('.mnav[open]');if(m&&e.target.closest('.sheet a'))m.open=false;
  });
  d.addEventListener('keydown',function(e){if(e.key==='Escape')d.querySelectorAll('.nav details[open],.mnav[open]').forEach(function(x){x.open=false;x.querySelector('summary').focus();});});

  // The opened-up house: pick a problem, its room stays lit and the left side explains it
  var H=d.querySelector('.hero');
  if(H){
    var data=JSON.parse(d.getElementById('sym-data').textContent),P=d.getElementById('sym-panel'),chips=[].slice.call(H.querySelectorAll('.syms a')),spots=[].slice.call(H.querySelectorAll('.spot'));
    var names={condenser:'Outside',furnace:'Basement',bath:'Bathroom',kitchen:'Kitchen',panel:'Electrical panel',living:'Living room',bedroom:'Bedroom',attic:'Attic'};
    var show=function(i){
      var s=data[i],room=s&&s[5];
      H.classList.toggle('picked',!!s);
      H.querySelectorAll('.off path').forEach(function(p){p.classList.toggle('dim',!!room&&p.dataset.room!==room);});
      H.querySelectorAll('.edge').forEach(function(p){p.classList.toggle('on',!!room&&p.dataset.edge===room);});
      chips.forEach(function(c,n){if(n===i)c.setAttribute('aria-current','true');else c.removeAttribute('aria-current');});
      spots.forEach(function(b){b.setAttribute('aria-pressed',String(!!s&&+b.dataset.i===i));});
      if(!s)return;
      P.querySelector('.room').textContent=room?names[room]:'Whole house';P.querySelector('h2').textContent=s[0];P.querySelector('.cat').textContent=s[1];
      P.querySelector('ul').replaceChildren.apply(P.querySelector('ul'),s[2].map(function(t){var li=d.createElement('li');li.textContent=t;return li;}));
      var q=P.querySelector('.svc0');q.href=s[3];q.textContent=s[4];
      if(innerWidth<900){var r=P.getBoundingClientRect();var room4=innerHeight*.68;if(r.top>room4)scrollBy({top:r.top-room4,behavior:'smooth'});}
    };
    chips.forEach(function(c,i){c.setAttribute('aria-controls','sym-panel');c.addEventListener('click',function(e){e.preventDefault();show(i);});});
    spots.forEach(function(b){b.addEventListener('click',function(){show(+b.dataset.i);});});
    H.querySelector('.back').addEventListener('click',function(){show(-1);chips[0].focus({preventScroll:true});});
  }

  // Home systems guide
  var T=d.querySelector('[data-tool]');
  if(T){
    T.hidden=false;var R=d.querySelector('[data-result]'),td=JSON.parse(d.getElementById('tool-data').textContent);
    T.addEventListener('change',function(){
      var s=T.querySelector('[name=size]:checked'),n=T.querySelector('[name=need]:checked');if(!s||!n)return;
      var r=td.need[n.value];R.querySelector('h3').textContent=r[0];R.querySelectorAll('p')[0].textContent=r[1];R.querySelectorAll('p')[1].textContent=td.size[s.value];
      var a=R.querySelector('a.quiet');a.href=r[2];a.textContent=r[3];a.hidden=false;R.querySelector('.call').hidden=false;
    });
  }

  // Forms
  var qs=new URLSearchParams(location.search),offers={'hvac-maintenance-checkup':'$79 HVAC maintenance checkup','hvac-repair-30-off':'$30 off any HVAC repair','hvac-system-install-350-off':'$350 off a complete A/C heating system installed','hvac-15-off-special':'15% off repairs: government, military, senior, student'};
  d.querySelectorAll('form').forEach(function(f){
    var o=offers[qs.get('offer')],t=f.querySelector('textarea');if(o&&t&&!t.value)t.value='Offer: '+o+'. ';
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var btn=f.querySelector('.send'),st=f.querySelector('.status'),fd=new FormData(f),first=(fd.get('name')||'').trim(),last=(fd.get('Last name')||'').trim();
      fd.set('First name',first);fd.set('name',(first+' '+last).trim());fd.set('_page',location.href);
      btn.disabled=true;st.hidden=false;st.textContent='Sending…';
      function say(m){st.textContent=m;btn.disabled=false;}
      var unsure='We could not confirm that your message was sent. It may have been saved. To be sure, call (703) 866-0650 or email info@maxcelservices.com.';
      fetch(f.action,{method:'POST',body:fd,headers:{Accept:'application/json'}}).then(function(r){
        return r.json().then(function(j){
          if(r.ok&&j&&j.ok===true)say('Thanks, your message was sent. If it cannot wait, call (703) 866-0650. A live person answers 24/7.');
          else say('Your message did not send. What you typed is still here. Try again, or call (703) 866-0650.');
        },function(){say(unsure);});
      },function(){say(unsure);});
    });
  });
  var c=d.querySelector('[data-cookies]'),dl=d.getElementById('cookies');
  if(c&&dl&&dl.showModal){c.addEventListener('click',function(e){e.preventDefault();dl.showModal();});}
})();
