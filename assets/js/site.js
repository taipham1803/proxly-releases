// Reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// App Store link (set when the app is live)
const STORE='';
document.querySelectorAll('.js-store').forEach(a=>{if(STORE){a.href=STORE}else{a.href='#notify';a.querySelector('.js-store-label')&&(a.querySelector('.js-store-label').textContent='Coming soon to the App Store')}});
// Live rule tester (mirrors Proxly's first-match rule engine for a few common rule types)
const RULES=[['DOMAIN-SUFFIX','doubleclick.net','REJECT'],['DOMAIN-KEYWORD','analytics','REJECT'],['DOMAIN-SUFFIX','netflix.com','Streaming'],['DOMAIN-SUFFIX','youtube.com','PROXY'],['DOMAIN-SUFFIX','apple.com','DIRECT'],['IP-CIDR','192.168.0.0/16','DIRECT'],['FINAL','','PROXY']];
const box=document.querySelector('#rules');
if(box){
  box.innerHTML=RULES.map(r=>`<div class="rule"><span>${r[0]}${r[1]?'  '+r[1]:''}</span><span class="p-${r[2]}">${r[2]}</span></div>`).join('');
  const rows=[...box.children],out=document.querySelector('#verdict');
  const ip4=s=>/^\d+\.\d+\.\d+\.\d+$/.test(s);
  const inCidr=(ip,c)=>{const[b,m]=c.split('/');const n=x=>x.split('.').reduce((a,o)=>(a<<8)+ +o,0)>>>0;const mask=m==0?0:(~0<<(32-m))>>>0;return(n(ip)&mask)===(n(b)&mask)};
  const test=v=>{v=v.trim().toLowerCase().replace(/^https?:\/\//,'').split(/[\/:]/)[0];rows.forEach(r=>r.classList.remove('hit'));if(!v){out.textContent='Type a domain above';return}
    const i=RULES.findIndex(([t,val])=>t==='FINAL'||(t==='DOMAIN-SUFFIX'&&(v===val||v.endsWith('.'+val)))||(t==='DOMAIN-KEYWORD'&&v.includes(val))||(t==='IP-CIDR'&&ip4(v)&&inCidr(v,val)));
    rows[i].classList.add('hit');out.innerHTML=`→ <b>${RULES[i][2]}</b> · rule #${i+1}`};
  const inp=document.querySelector('#q');inp.addEventListener('input',e=>test(e.target.value));test(inp.value);
}
