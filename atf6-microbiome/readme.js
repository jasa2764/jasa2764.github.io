const doc=document
doc.documentElement.classList.add('js')
const fig=doc.querySelector('figure'),zoom=doc.getElementById('zoom'),menu=doc.querySelector('.toc')
zoom.onclick=()=>{
 const expanded=fig.classList.toggle('zoom')
 zoom.setAttribute('aria-expanded',String(expanded))
 zoom.querySelector('span').textContent=expanded?'Fit to page':'Enlarge'
 const viewport=doc.getElementById('canvas')
 viewport.scrollLeft=expanded?(viewport.scrollWidth-viewport.clientWidth)/2:0
}
doc.addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('nav a'))menu.open=false})
doc.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}})
