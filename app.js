const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const services=[
['cloud','Conseil & infrastructure','Architecture cloud, cybersécurité et protection des données pour accompagner votre croissance.','Vous préparez une migration ou une hausse du trafic ? Nous examinons votre infrastructure et repérons les risques de panne ou de fuite de données.','Nous priorisons avec vous les changements à apporter à l’hébergement, aux droits d’accès et aux sauvegardes, en tenant compte de vos obligations RGPD.'],
['code','Développement & régie','Des applications web et mobiles sur mesure ou des développeurs pour renforcer votre équipe.','Au forfait, nous convenons des fonctionnalités, du calendrier et des livrables avant de commencer. Nous réalisons les interfaces, les API et les tests jusqu’à la mise en production.','En régie, nos développeurs rejoignent votre équipe et travaillent avec vos outils, sous votre direction.'],
['produit','Innovation & SaaS','Des logiciels métier pour simplifier la facturation, la vente en ligne et la formation.','Nous partons des tâches répétitives de votre entreprise pour concevoir un premier prototype avec les futurs utilisateurs.','Nos projets en cours couvrent notamment la création de factures, la gestion de boutiques en ligne et le suivi des apprenants. Nous développons aussi des tableaux de bord sur mesure.']]
const dialog=$('dialog'),form=$('form'),info=$('#info')
function show(i){
 const item=services[i]
 form.hidden=!!item
 info.innerHTML=item?'<h2>'+item[1]+'</h2><p>'+item[3]+'</p><p>'+item[4]+'</p><button class="btn contact">Discuter de ce service</button>':''
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
 if(!item)form.elements.nom.focus()
}
services.forEach(([pic,title,desc],i)=>{
 $('.cards').insertAdjacentHTML('beforeend','<article><div><img loading="lazy" alt="" src="'+pic+'.webp"></div><h3>'+title+'</h3><p>'+desc+'</p><button aria-label="En savoir plus sur '+title+'" data-service="'+i+'">En savoir plus</button></article>')
})
;[['Santé & pharmacie','Centralisez les dossiers patients et limitez l’accès aux informations sensibles selon le rôle de chaque professionnel.'],['Finance & fintech','Reliez vos applications aux API bancaires et suivez les transactions depuis un espace unique.'],['Transport & logistique','Suivez les véhicules en temps réel et permettez aux clients de consulter l’état de leurs livraisons.'],['Énergie','Regroupez les relevés de vos capteurs sur un tableau de bord pour surveiller les installations à distance.'],['Agroalimentaire','Suivez chaque lot du fournisseur à la livraison et visualisez les stocks par entrepôt.'],['Éducation & EdTech','Organisez vos cours en ligne, proposez des évaluations et suivez les progrès de chaque apprenant.']].forEach(([title,p],i)=>$('#list').insertAdjacentHTML('beforeend','<details name="secteur" '+(i?'':'open')+'><summary>'+title+'</summary><p>'+p+'</p></details>'))
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(b?.matches('.contact'))show()
 if(b?.hasAttribute('data-service'))show(b.dataset.service)
 if(b?.matches('.close'))dialog.close()
 if(e.target===dialog&&!e.target.closest('form')){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
 const open=b?.id==='menu'&&!$('nav').classList.contains('open')
 $('nav').classList.toggle('open',open)
 $('#menu').setAttribute('aria-expanded',open)
})
form.onsubmit=e=>{
 e.preventDefault()
 const f=Object.fromEntries(new FormData(form))
 location.href='mailto:contact@ayas.digital?subject='+encodeURIComponent('Projet — '+(f.entreprise||f.nom))+'&body='+encodeURIComponent(['Bonjour AYAS Digital,','',f.projet,'',f.nom,f.entreprise,f.email].join('\n'))
}
const slides=[['hero',$('.copy .tag').textContent,$('h1').innerHTML,$('.copy p').textContent],['code','Développement & régie','Renforcez votre<br><em>équipe tech.</em>','Confiez-nous votre application web ou mobile, ou intégrez nos développeurs à votre équipe pour accélérer vos prochaines livraisons.'],['produit','Innovation & SaaS','Simplifiez votre<br><em>quotidien.</em>','De la facturation au suivi des ventes, nous concevons avec vous des logiciels adaptés aux pratiques de votre entreprise.']]
let current=0
function change(i){
 current=(i+slides.length)%slides.length
 const [pic,label,title,p]=slides[current]
 $('.scene').src=pic+'.webp'
 $('.copy .tag').textContent=label
 $('h1').innerHTML=title
 $('.copy p').textContent=p
 all('#dots button').forEach((b,k)=>b.setAttribute('aria-pressed',k===current))
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('.copy').animate([{opacity:.45,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:360})
}
$('.prev').onclick=()=>change(current-1)
$('.next').onclick=()=>change(current+1)
all('#dots button').forEach((b,i)=>b.onclick=()=>change(i))
const links=all('nav a')
function highlight(){const active=links.filter(a=>$(a.hash).getBoundingClientRect().top<=140).pop()||links[0];links.forEach(a=>a.classList.toggle('active',a===active))}
addEventListener('scroll',highlight,{passive:true})
highlight()
