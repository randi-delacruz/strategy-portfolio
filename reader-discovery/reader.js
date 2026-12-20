'use strict';
const catalog = [
 {id:'women',title:'The Women',author:'Kristin Hannah',tag:'Historical fiction',moods:['moved','think'],pace:'page-turner',world:'real',themes:['resilience','history','relationships'],description:'A young Army nurse serves in Vietnam and returns home to a country that is not ready to recognize what women experienced there.',why:'For readers drawn to women’s stories, resilience, friendship, and histories that deserve to be remembered.'},
 {id:'freedom',title:'Freedom: Memoirs 1954–2021',author:'Angela Merkel',tag:'Memoir',moods:['think'],pace:'slow',world:'real',themes:['resilience','history'],description:'Angela Merkel reflects on her life in East Germany and her years as Germany’s chancellor.',why:'For readers curious about leadership, history, and the personal perspective behind public decisions.'},
 {id:'cerulean',title:'The House in the Cerulean Sea',author:'T.J. Klune',tag:'Fantasy',moods:['hope','escape'],pace:'slow',world:'imaginative',themes:['belonging','relationships','resilience'],description:'A by-the-book caseworker visits an unusual orphanage and discovers the meaning of family, acceptance, and belonging.',why:'For readers looking for warmth, found family, and a little magic.'},
 {id:'nightingale',title:'The Nightingale',author:'Kristin Hannah',tag:'Historical fiction',moods:['moved','think'],pace:'page-turner',world:'real',themes:['resilience','history','relationships'],description:'Two sisters in occupied France take very different paths through the dangers and moral choices of World War II.',why:'A strong match for readers who want an absorbing historical story centered on women’s courage and sacrifice.'},
 {id:'tomorrow',title:'Tomorrow, and Tomorrow, and Tomorrow',author:'Gabrielle Zevin',tag:'Literary fiction',moods:['moved','think'],pace:'slow',world:'real',themes:['belonging','relationships','resilience'],description:'A decades-long creative partnership explores friendship, ambition, collaboration, and the worlds people build together.',why:'For readers who enjoy layered relationships and stories about making something meaningful with other people.'},
 {id:'remarkably',title:'Remarkably Bright Creatures',author:'Shelby Van Pelt',tag:'Contemporary fiction',moods:['hope','moved'],pace:'slow',world:'real',themes:['belonging','relationships'],description:'An unexpected friendship forms around a lonely widow, a young man, and a perceptive giant Pacific octopus.',why:'For readers in the mood for an unusual, tender story about connection and second chances.'},
 {id:'addie',title:'The Invisible Life of Addie LaRue',author:'V.E. Schwab',tag:'Fantasy',moods:['escape','think'],pace:'slow',world:'imaginative',themes:['resilience','belonging'],description:'A young woman makes a bargain that grants her long life but causes everyone she meets to forget her.',why:'For readers drawn to imaginative premises and questions about memory, identity, and being remembered.'},
 {id:'lessons',title:'Lessons in Chemistry',author:'Bonnie Garmus',tag:'Historical fiction',moods:['hope','think'],pace:'page-turner',world:'real',themes:['resilience','relationships'],description:'A chemist in the 1960s finds an unexpected platform to challenge assumptions about women and science.',why:'For readers who enjoy sharp humor, determined characters, and a woman pushing against the limits placed on her.'},
 {id:'midnight',title:'The Midnight Library',author:'Matt Haig',tag:'Speculative fiction',moods:['hope','think'],pace:'page-turner',world:'imaginative',themes:['resilience','belonging'],description:'Between life and death, a woman explores alternate versions of the life she might have lived.',why:'For readers interested in possibility, regret, and the small choices that shape a life.'}
];
const form=document.getElementById('discovery-form');
const output=document.getElementById('recommendations');
const saved=new Set();
function score(book,prefs){
 let points=book.moods.includes(prefs.mood)?4:0;
 if(prefs.pace!=='any'&&book.pace===prefs.pace)points+=2;
 if(prefs.world!=='any'&&book.world===prefs.world)points+=2;
 points+=prefs.themes.filter(theme=>book.themes.includes(theme)).length*2;
 return points;
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function render(){
 const data=new FormData(form);
 const prefs={mood:data.get('mood')||'moved',pace:data.get('pace')||'any',world:data.get('world')||'any',themes:data.getAll('theme')};
 const ranked=catalog.map(book=>({...book,score:score(book,prefs)})).sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title)).slice(0,3);
 const moodCopy={moved:'stories that stay with you',think:'books that open up new perspectives',escape:'a little room to get lost',hope:'stories with warmth and possibility'};
 output.innerHTML='<div class="results-head"><h3>Here are a few places to start.</h3><p>Picked for '+escapeHtml(moodCopy[prefs.mood])+'.</p></div><div class="book-results">'+ranked.map((book,index)=>'<article class="book-card"><span class="book-tag">'+escapeHtml(index===0?'YOUR CLOSEST MATCH':book.tag)+'</span><h4>'+escapeHtml(book.title)+'</h4><p class="author">by '+escapeHtml(book.author)+' · '+escapeHtml(book.tag)+'</p><p class="fit">'+escapeHtml(book.description)+'</p><p class="why"><strong>Why it might fit:</strong> '+escapeHtml(book.why)+'</p><button class="save-button" type="button" data-save="'+escapeHtml(book.id)+'" aria-pressed="'+saved.has(book.id)+'">'+(saved.has(book.id)?'✓ Saved to my list':'＋ Save this book')+'</button></article>').join('')+'</div>';
}
form.addEventListener('submit',event=>{event.preventDefault();render();output.scrollIntoView({behavior:'smooth',block:'nearest'});});
form.addEventListener('reset',()=>{output.innerHTML='<div class="empty-state"><span>✳</span><p>Your next chapter starts with a feeling.</p><small>Choose what you\'re in the mood for, then see where it takes you.</small></div>';});
output.addEventListener('click',event=>{
 const button=event.target.closest('[data-save]');
 if(!button)return;
 const id=button.dataset.save;
 if(saved.has(id))saved.delete(id);else saved.add(id);
 button.setAttribute('aria-pressed',String(saved.has(id)));
 button.textContent=saved.has(id)?'✓ Saved to my list':'＋ Save this book';
});
