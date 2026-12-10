import{a as e,i as t,n,r}from"./boot-3qzzOqJc.js";import{c as i,i as a,l as o,n as s,o as c,r as l,s as u,t as d,u as f}from"./metrics-wk-USJdP.js";import{a as p,n as m,o as h,r as g,t as _}from"./store-CWirlUkc.js";async function v(){await n();let v=document.getElementById(`app`),y=new d(`data`),{layout:b,errors:x}=u(),S=x?`<div class="card bad">저장된 배치를 읽지 못해 기본 배치를 보여 줍니다: ${x.join(` / `)}</div>`:``,C=function(){let n=s(),r=g();v.innerHTML=`<div class="screen">
      <h1>자료 관리</h1>
      ${S}
      <h2>방과 기준점</h2>
      ${b.rooms.map(e=>`<div class="card" data-room="${e.id}">
        <b>${e.name}</b> <span class="note">(${e.id})</span><br>
        <span class="note">물체 ${e.contents.length}개 · 구역 ${e.zones.length}개 · 확인 지점 ${e.checkpoints.length}개 · 거치대 기록 ${e.alignment.stand?`있음`:`없음`} · 표식 기록 ${e.alignment.markers.map(e=>e.markerId).join(`, `)||`없음`}${r[e.id]?` · 이 기기 Quest 앵커 있음`:``}</span>
        <div class="note" style="margin-top:8px">바닥 A·B 사이 줄자 거리(정렬 확인용)</div>
        <div class="stepper"><button class="btn" data-tape="-0.1">−10cm</button><button class="btn" data-tape="-0.01">−1cm</button>
        <span class="val">${e.tapeDistanceM?e.tapeDistanceM.toFixed(2)+` m`:`미입력`}</span>
        <button class="btn" data-tape="0.01">+1cm</button><button class="btn" data-tape="0.1">+10cm</button></div>
        <div class="row"><button class="btn" data-clear-cp ${e.checkpoints.length?``:`disabled`}>확인 지점 지우기</button><button class="btn" data-clear-align ${e.alignment.stand||e.alignment.markers.length?``:`disabled`}>거치대·표식 기록 지우기</button></div>
      </div>`).join(``)}
      <button class="btn" data-add-room>방 추가</button>
      <h2>배치 파일</h2>
      <p class="note">배치 데이터 한 벌(방·물체·기준점 기록)을 파일로 저장해 다른 기기에서 불러옵니다. 주소(접속 경로)가 바뀌면 저장 공간도 따로라서 파일로 옮겨야 합니다.</p>
      <button class="btn primary" data-export>배치 파일 내보내기</button>
      <label class="btn" for="imp">배치 파일 불러오기</label><input id="imp" type="file" accept=".json,application/json" hidden>
      <div data-k="published"></div>
      <button class="btn danger" data-reset>기본 배치로 되돌리기</button>
      <h2>측정 기록</h2>
      <p class="note">이 기기에 쌓인 기록 ${n.length}건(측정 ${n.filter(e=>e.type===`measure`).length} · 정렬 ${n.filter(e=>e.type===`align`).length} · 1분 요약 ${n.filter(e=>e.type===`minute`).length}). 카메라 영상은 들어 있지 않습니다.</p>
      <button class="btn primary" data-log>기록 파일 저장</button>
      <button class="btn danger" data-clear-log>기록 지우기</button>
      <h2>이 기기</h2>
      <p class="note">기록 이름: <b>${m()||`없음`}</b> · 오프라인 저장: ${e.status}</p>
      <div class="row">${_.slice(0,4).map(e=>`<button class="btn" data-dev="${e}">${e}</button>`).join(``)}</div>
      <div class="row">${_.slice(4).map(e=>`<button class="btn" data-dev="${e}">${e}</button>`).join(``)}</div>
      ${Object.keys(r).length?`<button class="btn" data-clear-qa>이 기기의 Quest 앵커 번호 기록 지우기(앵커 자체는 Quest에 남음)</button>`:``}
      <a class="btn" href="${t(`index.html`)}">처음 화면으로</a>
    </div>`,T()};function w(e){b=o(b),S=e?`<div class="card good">${e}</div>`:``,C()}function T(){v.querySelectorAll(`[data-room]`).forEach(e=>{let t=b.rooms.find(t=>t.id===e.dataset.room);e.querySelectorAll(`[data-tape]`).forEach(e=>e.addEventListener(`click`,()=>{let n=(t.tapeDistanceM||2)+Number(e.dataset.tape);t.tapeDistanceM=Math.max(.3,+n.toFixed(2)),w(`${t.name} 줄자 거리 ${t.tapeDistanceM.toFixed(2)}m 저장`)})),e.querySelector(`[data-clear-cp]`).addEventListener(`click`,()=>{confirm(`${t.name}의 확인 지점 ${t.checkpoints.length}개를 지울까요?`)&&(t.checkpoints=[],w(`확인 지점을 지웠습니다.`))}),e.querySelector(`[data-clear-align]`).addEventListener(`click`,()=>{confirm(`${t.name}의 거치대·표식 기록을 지울까요?`)&&(t.alignment={stand:null,markers:[]},w(`거치대·표식 기록을 지웠습니다.`))})}),v.querySelector(`[data-add-room]`).addEventListener(`click`,()=>{w(`${l(b).name}을 추가했습니다. 물체 1개가 들어 있습니다(배치 바꾸기로 옮기세요).`)}),v.querySelector(`[data-export]`).addEventListener(`click`,()=>{r(c(`배치`),f(b)),y.event(`layout-export`,{rooms:b.rooms.length})}),v.querySelector(`#imp`).addEventListener(`change`,async e=>{let t=e.target.files[0];if(!t)return;let n=i(await t.text());if(!n.ok)return S=`<div class="card bad">불러오지 못했습니다(${t.name}):<br>${n.errors.join(`<br>`)}</div>`,y.event(`layout-import-failed`,{file:t.name,errors:n.errors.slice(0,5)}),C();b=n.layout,y.event(`layout-import`,{file:t.name,rooms:b.rooms.length}),w(`불러왔습니다: ${t.name} (방 ${b.rooms.length}개)`)}),v.querySelector(`[data-reset]`).addEventListener(`click`,()=>{confirm(`지금 배치를 지우고 기본 배치로 되돌릴까요? 먼저 내보내기를 권합니다.`)&&(b=a(),w(`기본 배치로 되돌렸습니다.`))}),v.querySelector(`[data-log]`).addEventListener(`click`,()=>r(`기록_${m()||`기기`}_${Date.now()}.json`,y.exportJson())),v.querySelector(`[data-clear-log]`).addEventListener(`click`,()=>{confirm(`이 기기의 측정 기록을 모두 지울까요? 먼저 저장을 권합니다.`)&&(y.clear(),S=`<div class="card good">기록을 지웠습니다.</div>`,C())}),v.querySelectorAll(`[data-dev]`).forEach(e=>e.addEventListener(`click`,()=>{p(e.dataset.dev),S=`<div class="card good">기록 이름을 "${e.dataset.dev}"로 바꿨습니다.</div>`,C()}));let e=v.querySelector(`[data-clear-qa]`);e&&e.addEventListener(`click`,()=>{for(let e of Object.keys(g()))h(e,null);S=`<div class="card good">Quest 앵커 번호 기록을 지웠습니다.</div>`,C()})}let E=null;async function D(){try{let e=await fetch(`./layout.json`,{cache:`no-store`});if(!e.ok)return;let t=i(await e.text());E=t.ok?{layout:t.layout}:{errors:t.errors}}catch{E=null}O()}function O(){let e=v.querySelector(`[data-k="published"]`);e&&E&&(E.errors?e.innerHTML=`<div class="card bad">게시된 배치 파일(layout.json)이 형식에 맞지 않습니다: ${E.errors.slice(0,3).join(` / `)}</div>`:(e.innerHTML=`<button class="btn" data-pub>게시된 배치 불러오기(이 주소의 layout.json, 방 ${E.layout.rooms.length}개)</button>`,e.querySelector(`[data-pub]`).addEventListener(`click`,()=>{confirm(`이 기기의 배치를 게시된 배치로 바꿀까요? 먼저 내보내기를 권합니다.`)&&(b=E.layout,y.event(`layout-import`,{file:`layout.json(게시)`,rooms:b.rooms.length}),w(`게시된 배치를 불러왔습니다(방 ${b.rooms.length}개).`))})))}let k=C;C=()=>{k(),O()},C(),D(),window.__b0={page:`data`,layout:()=>b}}v();