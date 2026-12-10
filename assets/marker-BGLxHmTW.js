import{Br as e,D as t,Lr as n,O as r,Vr as i,c as a,g as o,m as s}from"./layout-C2ydIxhl.js";function c(e){let n=e.sizeM*1e3;return{size:n,cell:n/8,bits:t(e.markerId)}}function l(t,{title:n=``,dims:r=!0}={}){let i=s[t.boardType],a=i.widthMm,o=i.heightMm,l=`<rect x="0" y="0" width="${a}" height="${o}" fill="#fff" stroke="#bbb" stroke-width="0.4"/>`;for(let e of t.markers){let{size:t,cell:n,bits:r}=c(e),i=a/2+e.offset[0]*1e3-t/2,s=o/2-e.offset[1]*1e3-t/2;l+=`<rect x="${i}" y="${s}" width="${t}" height="${t}" fill="#000"/>`;for(let e=0;e<6;e++)for(let t=0;t<6;t++)r[e*6+t]===`1`&&(l+=`<rect x="${i+(t+1)*n}" y="${s+(e+1)*n}" width="${n+.05}" height="${n+.05}" fill="#fff"/>`);l+=`<text x="${i+t/2}" y="${s+t+4.5}" font-size="3.2" text-anchor="middle" fill="#888">표식 ${e.markerId}</text>`}let u=t.markers,d=(u[1].offset[0]-u[0].offset[0])*1e3,f=(u[0].offset[1]-u[2].offset[1])*1e3;if(i.panel){let e=i.insetMm+i.markerMm+8;l+=`<rect x="${e}" y="${e}" width="${a-2*e}" height="${o-2*e}" fill="none" stroke="#999" stroke-width="0.6" stroke-dasharray="4 3"/>`,l+=`<text x="${a/2}" y="${o/2}" font-size="9" text-anchor="middle" fill="#999">전시 내용(제목·그림) 자리</text>`}else n&&(l+=`<text x="${a/2}" y="${o/2-4}" font-size="${a/22}" text-anchor="middle" font-weight="700" fill="#222">${e(n)}</text>`,l+=`<text x="${a/2}" y="${o/2+a/22}" font-size="${a/34}" text-anchor="middle" fill="#444">휴대전화로 이 판을 비추세요</text>`);return r&&(l+=`<text x="${a/2}" y="${o-4}" font-size="3.4" text-anchor="middle" fill="#555">${e(i.name)} · 판 ${a}×${o}mm · 표식 한 변 ${i.markerMm}mm · 표식 가운데 간격 가로 ${d.toFixed(0)}mm 세로 ${f.toFixed(0)}mm · ${e(t.id)}</text>`),{svg:l,W:a,H:o}}function u(t,n){let{svg:r,W:i,H:a}=l(t,n),o=Math.ceil((i-10)/180),s=Math.ceil((a-10)/267),c=[];for(let n=0;n<s;n++)for(let i=0;i<o;i++){let a=i*180,l=n*267,u=``;for(let[e,t]of[[a+5,l+5],[a+190-5,l+5],[a+5,l+277-5],[a+190-5,l+277-5]])u+=`<path d="M${e-3} ${t} H${e+3} M${e} ${t-3} V${t+3}" stroke="#e00" stroke-width="0.3"/>`;c.push(`<svg xmlns="http://www.w3.org/2000/svg" width="190mm" height="277mm" viewBox="${a} ${l} 190 277">${r}${u}<text x="${a+95}" y="${l+6}" font-size="3.5" text-anchor="middle" fill="#e00">${e(t.id)} 가로 ${i+1}/${o} · 세로 ${n+1}/${s} · 가장자리 10mm는 옆 쪽과 겹침(빨간 십자를 맞춰 붙임)</text></svg>`)}return{pages:c,cols:o,rows:s}}async function d(){await n();let e=document.getElementById(`app`),{layout:t}=a(),c=new URLSearchParams(location.search).get(`sign`);if(c)return f(e,t,c);e.innerHTML=`<div class="screen no-print">
      <h1>표식 인쇄</h1>
      <p class="lead">"표식 2장" 정렬용입니다. 콘텐츠를 띄우는 종이가 아니라, 방 좌표를 맞추는 기준입니다(콘텐츠는 표식과 무관하게 제자리에 있음).</p>
      <div class="card">
        - A4 용지에 <b>실제 크기(배율 100%)</b>로 인쇄합니다. "페이지에 맞춤"을 끕니다.<br>
        - 인쇄 뒤 자로 <b>검은 사각형 한 변이 15.0cm</b>인지 확인합니다. 다르면 배율을 고쳐 다시 인쇄합니다.<br>
        - 방마다 서로 다른 번호 2장을 같은 벽에 1.5m 안팎 간격으로, 눈높이(1.2~1.5m)에 붙입니다. 종이 둘레의 흰 여백을 자르지 않습니다.<br>
        - 붙인 뒤에는 옮기지 않습니다. 옮기면 "정렬 기록"에서 다시 기록합니다.
      </div>
      <h2>안내판(표식판)</h2>
      <p class="lead">관람객이 한 번 비추면 시작되는 판입니다. 판마다 표식 4개, 실제 크기로 인쇄합니다(배율 100%). 인쇄 뒤 표식 한 변을 자로 재어 아래 치수와 같은지 확인합니다.</p>
      <div class="card">
        - 소형 안내판(A4 세로): 표식 70mm, 권장 1~2m.<br>
        - 전시 패널 틀(A3 세로): 모서리 표식 60mm, 가운데는 전시 내용 자리(비워 둠), 권장 1~2.5m. A3로 인쇄하거나 같은 치수로 패널 제작.<br>
        - 대형 안내판(폭 60cm): 표식 200mm, 권장 1~4m. A4 여러 장(가로 4 × 세로 3)에 나눠 인쇄해 빨간 십자를 맞춰 이어 붙이고, X배너 등 단단한 판에 붙입니다.<br>
        - 판을 세울 자리 바닥에 테이프로 표시합니다(옮겼다 다시 세울 때 같은 자리). 판은 똑바로 세우되 약간 기울어도 됩니다(수직은 폰의 중력 기준).
      </div>
      <div class="row">${o(t).map(({room:e,sign:t})=>`<button class="btn" data-print-sign="${t.id}">${t.name}<small>${e.name} · ${s[t.boardType].name} · 표식 ${t.markers.map(e=>e.markerId).join(`,`)}</small></button>`).join(``)}</div>
      <h2>표식 한 장(표식 2장 정렬용)</h2>
      <button class="btn primary" onclick="window.print()">표식 0~3 인쇄</button>
      <a class="btn" href="${i(`index.html`)}">처음 화면으로</a>
    </div>
    ${[0,1,2,3].map(e=>`<section class="marker-page" data-id="${e}">
      <div class="marker-svg">${r(e)}</div>
      <div class="marker-cap">표식 ${e} · ARUCO_MIP_36h12 · 검은 사각형 한 변 15.0cm · MR 사전 시험</div>
    </section>`).join(``)}`;let l=document.createElement(`style`);l.textContent=`
    .marker-page { background:#fff; color:#000; width: 190mm; margin: 10mm auto; padding: 0; text-align:center; page-break-after: always; break-after: page; }
    .marker-svg svg { width: 187.5mm; height: 187.5mm; display:block; margin: 0 auto; }  /* 10칸 = 187.5mm → 검은 8칸 = 150mm */
    .marker-cap { font-size: 12pt; margin-top: 6mm; }
    @media screen { .marker-page { box-shadow: 0 0 0 1px #444; padding: 6mm 0; } }
    @page { size: A4 portrait; margin: 8mm; }`,document.head.appendChild(l),e.querySelectorAll(`[data-print-sign]`).forEach(e=>e.addEventListener(`click`,()=>{let t=new URL(location.href);t.searchParams.set(`sign`,e.dataset.printSign),location.href=t.pathname.split(`/`).pop()+t.search})),window.__b0={page:`marker`}}d();function f(e,t,n){let r=o(t).find(e=>e.sign.id===n);if(!r){e.innerHTML=`<div class="screen"><h1>안내판을 찾지 못했습니다</h1><a class="btn" href="marker.html">돌아가기</a></div>`;return}let{sign:i,room:a}=r,c=s[i.boardType],d=c.panel?``:i.name.replace(/\(.*\)$/,``),f,p;if(c.widthMm>300){let e=u(i,{title:d});f=e.pages.map(e=>`<section class="tile">${e}</section>`).join(``),p=`A4 ${e.pages.length}장(가로 ${e.cols} × 세로 ${e.rows})으로 나눠 인쇄합니다.`}else{let{svg:e,W:t,H:n}=l(i,{title:d});f=`<section class="tile"><svg xmlns="http://www.w3.org/2000/svg" width="${t}mm" height="${n}mm" viewBox="0 0 ${t} ${n}">${e}</svg></section>`,p=`${c.widthMm}×${c.heightMm}mm 한 장(${c.widthMm<=210?`A4`:`A3`})으로 인쇄합니다.`}e.innerHTML=`<div class="screen no-print"><h1>${i.name}</h1>
    <p class="lead">${a.name} · ${c.name} · 표식 ${i.markers.map(e=>e.markerId).join(`, `)} · ${p} 배율 100%("페이지에 맞춤" 끔).</p>
    <button class="btn primary" onclick="window.print()">인쇄</button><a class="btn" href="marker.html">돌아가기</a></div>${f}`;let m=document.createElement(`style`);m.textContent=`.tile{background:#fff;margin:6mm auto;width:fit-content;page-break-after:always;break-after:page}.tile svg{display:block}
    @media screen{.tile{box-shadow:0 0 0 1px #444}} @page{size:${c.widthMm>210&&c.widthMm<=300?`A3`:`A4`} portrait;margin:${c.widthMm>300?`8mm`:`0`}}`,document.head.appendChild(m),window.__b0={page:`marker`,sign:n}}