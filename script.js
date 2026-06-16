
const nav=document.getElementById('nav');
window.addEventListener('scroll',()=>nav.classList.toggle('on',scrollY>60));


const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const delay=+e.target.dataset.delay||0;
      setTimeout(()=>e.target.classList.add('vis'),delay);
      io.unobserve(e.target);
    }
  });
},{threshold:.12});
document.querySelectorAll('.fu').forEach((el,i)=>{
  const siblings=[...el.parentElement.children].filter(c=>c.classList.contains('fu'));
  el.dataset.delay=siblings.indexOf(el)*90;
  io.observe(el);
});


const barsIo=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      document.querySelectorAll('.bar-fill').forEach(b=>b.style.width=b.dataset.w+'%');
      barsIo.disconnect();
    }
  });
},{threshold:.3});
const panel=document.querySelector('.rev-panel');
if(panel)barsIo.observe(panel);