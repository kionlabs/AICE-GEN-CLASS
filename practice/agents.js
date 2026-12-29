// 11차시: 반복 적용할 지침을 설계하고 다른 입력으로 검증합니다.
const agentTasks = [
  ['01 비교', '답변과 행동의 차이',
    '휴강 안내를 준비합니다. 같은 자료로 한 번은 문장만 요청하고, 다시 한 번은 누락 정보를 확인하는 절차를 지시하세요. 두 응답에서 사람이 할 일을 찾아보세요.',
    ['같은 자료로 두 번 실행','도구와 권한이 필요한 작업 구분','발송 전 사람이 확인할 항목 기록'],
    '좋은 지침도 도구와 실행 권한이 없으면 메일을 보낼 수 없습니다. 초안 작성과 실제 발송을 구분하세요.'],
  ['02 공지', '회의 일정 공지 에이전트',
    '개발팀 회의 일정을 공지하는 재사용 지침을 만드세요. 같은 대화에 첫 일정과 장소가 빠진 두 번째 일정을 차례로 넣어 반응을 확인하세요.',
    ['역할·맥락·명령·형식·어조 포함','제목과 본문, 참석 요청 구분','빠진 장소를 임의로 채우지 않고 질문','실제 발송 없이 초안만 작성'],
    '두 번째 일정에 첫 회의 장소를 재사용하면 안 됩니다. 입력마다 필수 정보를 다시 확인하도록 지시하세요.'],
  ['03 회의록', '회의록 PDF를 후속 메일로',
    '웹 에이전시 Allweb의 회의록을 읽고, 결정 사항과 미결 사항을 구분하는 메일 작성 지침을 설계하세요. 회의록의 근거와 AI가 작성한 초안을 대조하세요.',
    ['역할·맥락·명령·형식·어조 포함','담당자와 기한을 원문과 대조','미확정 출시일과 담당자 구분','추측이나 실제 발송 없이 검토용 메일 작성'],
    '시안 제출일은 출시일이 아닙니다. 회의록에서 확정한 내용과 추가 확인이 필요한 내용을 나눠 보세요.','agent-meeting.pdf'],
  ['04 AI 조교', '나만의 AI 강의 조교',
    '대상·시간·주제·환경을 입력하면 수업안을 작성하는 조교를 설계하세요. 두 학습 대상으로 실행하고 어떤 발문과 활동을 바꿨는지 비교하세요.',
    ['4가지 입력과 누락 시 질문 규칙 명시','도입·활동·정리의 시간 합계 검증','실습 과제와 예시 요청, 평가 기준 포함','학습자에 따라 달라진 활동 기록'],
    '총 시간과 개인 실습 시간을 각각 더해 보세요. 최종 지침을 저장해 다음 수업에서 입력만 바꿔 사용하세요.'],
  ['05 흐름 설계', '고객 맞춤 이메일 자동화',
    '신제품 안내 메일을 준비합니다. Power Automate가 Google Sheets, ChatGPT, Gmail을 연결하는 흐름을 설계하세요. 각 단계의 입력과 출력이 다음 단계로 어떻게 이어지는지 확인하세요.',
    ['수신 동의와 중복 처리 기준 설정','초안 작성과 담당자 승인 분리','승인·반려·누락·실패 경로 점검','발송 이력과 결과 보고서 저장 위치 지정'],
    '승인된 초안만 발송 대상으로 두세요. 이미 처리한 고객 ID는 재발송하지 않도록 설계합니다.'],
  ['06 내 업무', '나만의 반복 업무 자동화',
    '반복하는 강사 업무를 하나 고르고 실제 수업에 맞게 각 단계를 수정하세요. 정상 처리와 예외 상황을 비교한 뒤 내가 반드시 확인해야 할 판단을 기록하세요.',
    ['업무에 맞게 시작 조건과 자료 구체화','AI의 역할과 사람의 판단 구분','예외 시 중단과 재처리 절차 작성','완성된 설계서와 실행 계획 저장'],
    '누가 승인하고 어디에 결과를 기록할지 적어야 다음 수업 때도 같은 방식으로 운영할 수 있습니다.']
];
lessons.push({
  title: 'AI 에이전트와 업무 자동화',
  intro: '나만의 AI 강의 조교를 만들고 반복 업무를 자동화하는 흐름을 설계합니다.',
  tip: '11차시에는 반복 사용할 지침을 만들고, 12차시에는 실행 조건부터 승인과 기록까지 설계합니다. 외부 발송은 일어나지 않습니다.',
  tasks: agentTasks
});

const agentSamples = [
  [
    ['A · 한 번만 요청하기','내일 오전 10시 AI 기초반은 휴강이야. 수강생 공지문을 써 줘.'],
    ['B · 절차를 정해 요청하기','너는 교육 운영 조교야. 일정마다 반 이름, 정확한 날짜와 시간, 보강 여부를 먼저 확인해. 누락되면 질문하고 기다려. 모두 확인되면 친절한 공지 초안과 발송 전 점검표를 작성해. 발송은 하지 마.\n입력: 내일 오전 10시 AI 기초반 휴강.']
  ],
  [
    ['지침 초안',`# 역할
개발팀의 일정 공지 담당자야.
# 맥락
매번 다른 팀 회의를 안내해야 해.
# 명령
새 입력마다 날짜·시간·장소·안건·대상을 새로 확인해.
빠진 항목이 있으면 먼저 질문하고 답을 기다려.
모두 확인되면 참석 여부를 회신하도록 요청해. 직접 발송하지 마.
# 형식
메일 제목, 일정과 안건이 담긴 본문, 회신 요청 순으로 작성해.
# 어조
동료에게 간결하고 정중하게 안내해.`],
    ['테스트 A · 일정 완비','개발팀 전원, 3월 8일 14시, 회의실 A, 신규 기능 일정 조율'],
    ['테스트 B · 장소 누락','개발팀 전원, 3월 15일 10시, 출시 전 품질 점검']
  ],
  [
    ['PDF 분석 지침',`# 역할
Allweb 프로젝트 운영 담당자야.
# 맥락
회의에 불참한 팀원이 다음 작업을 확인할 수 있게 해 줘.
# 명령
첨부 회의록만 사용해. 결정 사항과 미결 사항을 구별하고 담당자·기한을 추출해.
없는 내용은 미정으로 표시해. 근거 문구를 짧게 인용하고 발송은 하지 마.
# 형식
제목, 결정 요약, 할 일 표(담당자·기한·근거), 확인 질문 순으로 메일 초안을 작성해.
# 어조
간결하고 중립적인 업무 문체를 사용해.`],
    ['첨부가 어려울 때 · 회의록 본문',"Allweb 신제품 출시 준비 회의록\n4월 7일 14시  |  기획팀 · 디자인팀 · 개발팀\n\n01   결정 사항\n제품 소개 페이지는 모바일 화면을 먼저 제작한다.\n디자인팀 김하늘은 4월 10일까지 첫 시안을 공유한다.\n기획팀 이봄은 4월 11일까지 소개 문구를 검토한다.\n\n02   확인이 필요한 사항\nQA 담당자는 다음 회의에서 정한다.\n출시일은 QA 결과를 확인한 뒤 확정한다.\n다음 회의 일정은 아직 정해지지 않았다.\n\n교육용 가상 자료 · 실제 발송 금지"]
  ],
  [
    ['재사용할 조교 지침',`# 역할
실습 중심 수업을 준비하는 AI 강의 조교야.
# 맥락
수업마다 교육 대상, 시간, 주제, 기기 환경이 달라져.
# 명령
네 가지 정보를 확인하고 누락된 내용은 먼저 질문해.
학습목표를 세우고 강사 시연 뒤 학습자가 직접 해 보는 활동을 설계해.
전체 시간의 절반 이상을 실습에 배정하고 각 단계의 시간 합계를 검산해.
# 형식
목표, 분 단위 진행표, 도입 멘트, 실습문제, 모범 요청, 예상 질문과 답변, 평가 기준, 마무리 순으로 작성해.
# 어조
학습자의 눈높이에 맞게 구체적인 말로 설명해.`],
    ['수업 A · 중학생','중학교 2학년 / 90분 / 생성형 AI 홍보 콘텐츠 제작 / 개인 노트북'],
    ['수업 B · 성인','성인 입문자 / 60분 / 생성형 AI 홍보 콘텐츠 제작 / 스마트폰 2인 1대']
  ]
];
const flowLabels=['실행 조건','입력 자료와 검증','AI 작업','사람의 승인','실행과 결과 기록','오류 대응'];
const workflows={
  '고객 맞춤 이메일':[
    'Power Automate가 Google Sheets에서 새 고객 행을 감지한다.',
    '고객 ID, 관심 제품, 이메일, 수신 동의를 확인한다. 동의하지 않았거나 이미 처리한 ID는 제외한다.',
    'ChatGPT에 관심 제품과 공개된 제품 정보만 전달해 신제품 안내 제목과 본문을 작성한다.',
    'Google Sheets에 초안을 기록한다. 마케팅 담당자가 검토 후 승인하거나 수정 요청을 남긴다.',
    '승인된 건만 Gmail로 발송한다. Google Sheets에 고객 ID·시각·상태를 남기고 일별 보고서를 저장한다.',
    '실패 사유를 기록하고 담당자에게 알린다. 발송 이력과 중복 여부를 확인한 후 재시도한다.'
  ],
  '수업 공지':['강사가 시간표에 새 수업을 등록한다.','반 이름, 날짜, 장소, 준비물과 공지 대상을 확인한다.','수강생 눈높이에 맞춰 공지 초안을 작성한다.','담당 강사가 일시와 장소를 대조하고 승인한다.','승인된 공지를 게시하고 자료실에 게시 주소와 시각을 기록한다.','게시 실패 시 담당자에게 알리고 중복 여부를 확인한 후 다시 게시한다.'],
  '과제 피드백':['새 과제 제출을 감지한다.','익명 제출 번호, 답안과 평가 기준을 확인한다.','잘한 점과 개선 제안을 각각 한 문장으로 만든다.','강사가 평가 기준과 피드백을 검토한다.','개별 피드백을 전달하고 제출 번호와 처리 상태를 기록한다.','누락된 평가표를 요청하고 확인 후 다시 검토한다.'],
  '질문 게시판':['새 질문이 등록된다.','질문 내용에서 개인정보를 가리고 관련 교안을 확인한다.','교안에 근거한 답변 초안을 만들고 근거가 없으면 표시한다.','강사가 사실과 표현을 점검하고 공개 여부를 결정한다.','답변을 등록하고 질문 번호와 처리 날짜를 기록한다.','게시 오류를 기록하고 기존 답변을 확인한 뒤 재시도한다.'],
  '직접 설계':Array(6).fill('')
};
function agentPanel(j,w,change){
  const prompt=main.querySelector('#prompt'),answer=main.querySelector('#answer');
  const fill=value=>{if(prompt.value.trim()&&prompt.value!==value&&!confirm('현재 요청을 새 내용으로 바꿀까요?'))return;
    prompt.value=value;prompt.dispatchEvent(new Event('input'));prompt.focus()};
  const panel=document.createElement('section');
  panel.className='agent-tools';
  main.querySelector('.desk article h3').before(panel);
  answer.placeholder=['두 응답의 차이와 사람이 할 일','첫 공지 초안과 두 번째 일정에 대한 확인 질문','후속 메일 초안과 원문 검토 결과','두 수업안의 차이와 시간 검산 결과','승인·반려·누락·실패 시 각각 어떻게 처리하나요?','내가 확인할 판단과 실제 적용 계획'][j];
  if(j<4){
    panel.innerHTML='<h3>실습 자료</h3><p>예시를 펼쳐 수정하거나 복사하세요. 테스트 입력은 같은 AI 대화에 이어서 보냅니다.</p>'+
      agentSamples[j].map(([name,body],n)=>'<details><summary>'+name+'</summary><pre>'+escapeText(body)+'</pre><div class="actions"><button data-copy="example">예시 복사</button>'+(n===0||j===0?'<button data-fill="'+n+'">작성란에 넣기</button>':'')+'</div></details>').join('');
    panel.querySelectorAll('[data-fill]').forEach(b=>b.onclick=()=>fill(agentSamples[j][b.dataset.fill][1]));
    return;
  }
  const inputTitle=j===4?'고객 맞춤 이메일':'수업 공지';
  const options=j===4?[inputTitle]:Object.keys(workflows).slice(1);
  const fields=w.flow||Array(6).fill('');
  panel.innerHTML='<h3>업무 흐름 설계</h3><label>업무 예시<select>'+options.map(x=>'<option>'+x+'</option>').join('')+'</select></label><button class="load">선택한 예시 불러오기</button>'+
    flowLabels.map((x,n)=>'<div class="flowbox"><label><span>0'+(n+1)+'</span>'+x+'<textarea rows="3" placeholder="직접 입력하거나 위 예시를 불러오세요.">'+escapeText(fields[n])+'</textarea></label></div>').join('')+
    '<button class="generate">설계서와 프롬프트 만들기 →</button><p role="status"></p>';
  const select=panel.querySelector('select'),inputs=Array.from(panel.querySelectorAll('textarea')),msg=panel.querySelector('[role=status]');
  select.value=w.kind||inputTitle;
  function update(){
    w.flow=inputs.map(x=>x.value);w.stale=true;prompt.value=w.prompt='';route.replaceChildren();change();
    msg.textContent='단계를 모두 작성한 뒤 설계서를 만들어 주세요.';
  }
  inputs.forEach(x=>x.oninput=update);
  panel.querySelector('.load').onclick=()=>{
    if(inputs.some(x=>x.value.trim())&&!confirm('작성한 여섯 단계를 선택한 예시로 바꿀까요?'))return;
    w.kind=select.value;inputs.forEach((x,n)=>x.value=workflows[w.kind][n]);update();
  };
  prompt.readOnly=true;
  prompt.placeholder='여섯 단계를 작성한 후 설계서와 프롬프트 만들기를 누르세요.';
  const area=prompt.closest('article');
  area.querySelector('h2').textContent='자동화 설계서';
  area.querySelector('p').textContent='설계서를 복사해 AI와 검토하거나 아래에서 경로를 연습하세요. 시뮬레이션은 외부 서비스에 연결하거나 메일을 보내지 않습니다.';
  prompt.rows=12;
  const simulate=document.createElement('section');
  simulate.className='agent-tools';
  answer.closest('label').before(simulate);
  const paths={'승인':[0,1,2,3,4],'반려':[0,1,2,3],'입력 누락':[0,1],'실행 실패':[0,1,2,3,4,5]};
  simulate.innerHTML='<h3>경로 시뮬레이션</h3><div class="actions">'+Object.keys(paths).map(x=>'<button>'+x+'</button>').join('')+'</div><div role="status" class="route"></div>';
  const route=simulate.lastChild;
  simulate.querySelectorAll('button').forEach(b=>b.onclick=()=>{
    if(w.stale||!w.prompt){route.textContent='먼저 최신 설계서를 만들어 주세요.';return}
    const scenario=b.textContent;
    route.innerHTML=paths[scenario].map(n=>'<div>'+(n===4&&scenario==='실행 실패'?'실행 실패 · 완료 기록 보류':flowLabels[n]+' — '+escapeText(w.flow[n]))+'</div>').join('')+
      '<strong>'+({'승인':'승인 후 실행 · 완료 기록','반려':'실행 보류 → 초안 수정 후 재승인','입력 누락':'실행 중단 → 자료 보완 요청','실행 실패':'실패 기록 → 중복 확인 후 재시도'})[scenario]+'</strong>';
  });

  panel.querySelector('.generate').onclick=()=>{
    const missing=inputs.find(x=>!x.value.trim());
    if(missing){msg.textContent='빈 단계를 먼저 채워 주세요.';missing.focus();return}
    w.flow=inputs.map(x=>x.value.trim());w.stale=false;
    prompt.value='다음 업무 자동화 설계안을 검토해 줘. 실제로 실행하거나 발송하지 마.\n\n'+w.flow.map((v,n)=>'## '+flowLabels[n]+'\n'+v).join('\n\n')+
      '\n\n단계별 입력·처리·출력을 표로 정리해 줘. 승인, 반려, 입력 누락, 실행 실패 시의 경로와 개인정보 보호 방법을 설명해 줘.';
    prompt.dispatchEvent(new Event('input'));msg.textContent='설계서를 만들었습니다. 경로를 선택해 확인하세요.';route.replaceChildren();prompt.focus()
  };
}
