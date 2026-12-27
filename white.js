const el=id=>document.getElementById(id);
el('name').textContent=profile.name;el('bio').textContent=profile.bio;el('aboutText').textContent=profile.about;el('songTitle').textContent=profile.songTitle;el('audio').src=profile.song;
profile.links.forEach(item=>{const a=document.createElement('a');a.href=item.url;a.textContent=item.icon+'  '+item.label+' ↗';a.target='_blank';a.rel='noopener noreferrer';el('social').append(a)});
el('gate').onclick=()=>{el('gate').hidden=true;el('desktop').hidden=false;el('audio').play().catch(()=>{});};
