const width=1080;
const height=1350;
const left=118;
const right=width-left;
const ink='#ececec';
const muted='#a1a1a1';
const accent='#4ade80';

function wrapText(ctx,text,maxWidth){
  const lines=[];
  let line='';
  for(const word of text.split(' ')){
    const next=line?`${line} ${word}`:word;
    if(line&&ctx.measureText(next).width>maxWidth){lines.push(line);line=word}
    else line=next;
  }
  if(line)lines.push(line);
  return lines;
}

function drawPostcard(ctx,post){
  const text=(value,x,y,font,color,align='left')=>{
    ctx.font=font;
    ctx.fillStyle=color;
    ctx.textAlign=align;
    ctx.fillText(value,x,y);
  };
  const rule=(x,y,length)=>ctx.fillRect(x,y,length,2);
  ctx.fillStyle='#0d0e0d';
  ctx.fillRect(0,0,width,height);
  ctx.strokeStyle='#383d38';
  ctx.lineWidth=2;
  ctx.strokeRect(62,62,width-124,height-124);
  ctx.fillStyle='#383d38';
  rule(left,161,right-left);
  rule(left,1120,right-left);
  rule(62,1190,width-124);

  const mono='22px monospace';
  text('// gokul shenoy',left,139,mono,muted);
  text('[ writing ]',right,139,mono,accent,'right');
  for(let index=0;index<65;index++){
    const char=post.slug.charCodeAt(index%post.slug.length);
    const barHeight=9+(char*17+index*13)%64;
    ctx.fillStyle=index%13===0?'#447450':'#29332b';
    ctx.fillRect(left+index*13,520-barHeight,2,barHeight);
  }

  const headline='bold 89px system-ui, sans-serif';
  ctx.font=headline;
  const title=wrapText(ctx,post.title,right-left);
  title.forEach((line,index)=>text(line,left,637+index*103,headline,ink));
  const description='29px monospace';
  ctx.font=description;
  wrapText(ctx,post.desc,right-left).forEach((line,index)=>{
    text(line,left,690+(title.length-1)*103+index*43,description,muted);
  });
  text(post.date.replace(/-/g,'.'),left,1161,mono,muted);
  text(`${post.min} min read`,right,1161,mono,muted,'right');
  text('gokulshenoy.netlify.app ↗',width/2,1247,'bold 24px monospace',ink,'center');
}

export function addPostcard(article,post){
  const section=document.createElement('section');
  section.className='postcard';
  section.setAttribute('aria-labelledby','postcard-heading');
  section.innerHTML=`<h2 id="postcard-heading">[ postcard ]</h2>
    <div class="postcard-layout">
      <canvas width="${width}" height="${height}" role="img"></canvas>
      <div class="postcard-copy">
        <p>a card for this piece — save it and share it wherever.</p>
        <button type="button" disabled>preparing postcard…</button>
        <span class="postcard-format">1080 × 1350 · png</span>
        <p class="postcard-status" role="status"></p>
      </div>
    </div>`;
  const canvas=section.querySelector('canvas');
  const ctx=canvas.getContext('2d');
  if(!ctx)return;
  canvas.setAttribute('aria-label',`Postcard for ${post.title}: ${post.desc}`);
  drawPostcard(ctx,post);
  article.append(section);

  const button=section.querySelector('button');
  const status=section.querySelector('[role="status"]');
  canvas.toBlob(blob=>{
    if(!blob){button.hidden=true;status.textContent='the postcard image could not be prepared.';return}
    const file=new File([blob],`${post.slug}-postcard.png`,{type:'image/png'});
    const shareData={files:[file],title:post.title};
    const canShare=Boolean(navigator.share&&navigator.canShare?.(shareData));
    button.textContent=canShare?'share postcard ↗':'save postcard ↓';
    button.disabled=false;
    button.addEventListener('click',async()=>{
      if(canShare){
        try{await navigator.share(shareData);return}
        catch(error){if(error.name==='AbortError')return}
      }
      const download=document.createElement('a');
      const url=URL.createObjectURL(blob);
      download.href=url;
      download.download=file.name;
      download.click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
    });
  },'image/png');
}
