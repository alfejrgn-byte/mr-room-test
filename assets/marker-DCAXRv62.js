import{r as e,s as t}from"./boot-4rnuNqNV.js";import{r as n}from"./marker-pose-BbsilMFN.js";async function r(){await e();let r=document.getElementById(`app`);r.innerHTML=`<div class="screen no-print">
      <h1>표식 인쇄</h1>
      <p class="lead">"표식 2장" 정렬용입니다. 콘텐츠를 띄우는 종이가 아니라, 방 좌표를 맞추는 기준입니다(콘텐츠는 표식과 무관하게 제자리에 있음).</p>
      <div class="card">
        - A4 용지에 <b>실제 크기(배율 100%)</b>로 인쇄합니다. "페이지에 맞춤"을 끕니다.<br>
        - 인쇄 뒤 자로 <b>검은 사각형 한 변이 15.0cm</b>인지 확인합니다. 다르면 배율을 고쳐 다시 인쇄합니다.<br>
        - 방마다 서로 다른 번호 2장을 같은 벽에 1.5m 안팎 간격으로, 눈높이(1.2~1.5m)에 붙입니다. 종이 둘레의 흰 여백을 자르지 않습니다.<br>
        - 붙인 뒤에는 옮기지 않습니다. 옮기면 "정렬 기록"에서 다시 기록합니다.
      </div>
      <button class="btn primary" onclick="window.print()">인쇄</button>
      <a class="btn" href="${t(`index.html`)}">처음 화면으로</a>
    </div>
    ${[0,1,2,3].map(e=>`<section class="marker-page" data-id="${e}">
      <div class="marker-svg">${n(e)}</div>
      <div class="marker-cap">표식 ${e} · ARUCO_MIP_36h12 · 검은 사각형 한 변 15.0cm · MR 사전 시험</div>
    </section>`).join(``)}`;let i=document.createElement(`style`);i.textContent=`
    .marker-page { background:#fff; color:#000; width: 190mm; margin: 10mm auto; padding: 0; text-align:center; page-break-after: always; break-after: page; }
    .marker-svg svg { width: 187.5mm; height: 187.5mm; display:block; margin: 0 auto; }  /* 10칸 = 187.5mm → 검은 8칸 = 150mm */
    .marker-cap { font-size: 12pt; margin-top: 6mm; }
    @media screen { .marker-page { box-shadow: 0 0 0 1px #444; padding: 6mm 0; } }
    @page { size: A4 portrait; margin: 8mm; }`,document.head.appendChild(i),window.__b0={page:`marker`}}r();