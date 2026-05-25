// ORAMON shared.js
(function(){
  const ov=document.getElementById('setOv');if(!ov)return;
  const open=()=>ov.classList.add('open');
  const close=()=>ov.classList.remove('open');
  document.querySelectorAll('.set-btn').forEach(b=>b.addEventListener('click',open));
  document.getElementById('setX')?.addEventListener('click',close);
  document.getElementById('setCancelBtn')?.addEventListener('click',close);
  document.getElementById('setSaveBtn')?.addEventListener('click',close);
  ov.addEventListener('click',e=>{if(e.target===ov)close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){
    document.querySelectorAll('.overlay.open').forEach(o=>o.classList.remove('open'));
  }});
  const OPTS=['CPU 사용률','메모리 사용률','디스크 I/O','네트워크 In','네트워크 Out','응답 시간(ms)','에러율(%)','패킷 손실','프로세스 수','연결 수'];
  const g=document.getElementById('cfgGrid');if(!g)return;
  for(let i=0;i<9;i++){
    const c=document.createElement('div');c.className='cfg-cell';
    c.innerHTML=`<div class="cfg-num">메트릭 ${i+1}</div><div class="cfg-label">Metric ${i+1}번 명</div>
      <select class="cfg-sel">${OPTS.map((o,j)=>`<option${j===i%OPTS.length?' selected':''}>${o}</option>`).join('')}</select>`;
    g.appendChild(c);
  }
})();
document.querySelectorAll('.rf-grp').forEach(grp=>{
  grp.querySelectorAll('.rf-btn').forEach(b=>{
    b.addEventListener('click',()=>{
      grp.querySelectorAll('.rf-btn').forEach(x=>x.classList.remove('on'));
      b.classList.add('on');
    });
  });
});
// generic modal close helpers
function openOverlay(id){document.getElementById(id)?.classList.add('open')}
function closeOverlay(id){document.getElementById(id)?.classList.remove('open')}
