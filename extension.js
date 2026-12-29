const vscode = require('vscode');

const tips = {
  const: ['JavaScript · const', '바뀌지 않는 값을 선언해요.'], let: ['JavaScript · let', '나중에 값을 바꿀 수 있는 변수를 선언해요.'], var: ['JavaScript · var', '오래된 방식으로 변수를 선언해요.'], function: ['JavaScript · function', '필요할 때 꺼내 쓰는 코드 묶음을 만들어요.'], return: ['JavaScript · return', '함수의 결과를 바깥으로 돌려줘요.'], if: ['JavaScript · if', '조건이 맞을 때만 코드를 실행해요.'], else: ['JavaScript · else', '앞의 조건이 아닐 때 실행할 코드를 정해요.'], for: ['JavaScript · for', '같은 작업을 여러 번 반복해요.'], while: ['JavaScript · while', '조건이 맞는 동안 작업을 반복해요.'], class: ['JavaScript · class', '비슷한 데이터와 기능을 묶는 설계도를 만들어요.'], new: ['JavaScript · new', '설계도에서 새로운 객체를 만들어요.'], async: ['JavaScript · async', '비동기 작업을 다루는 함수라고 표시해요.'], await: ['JavaScript · await', '비동기 작업이 끝날 때까지 기다려요.'], try: ['JavaScript · try', '오류가 날 수 있는 코드를 먼저 실행해봐요.'], catch: ['JavaScript · catch', 'try에서 생긴 오류를 받아 처리해요.'], typeof: ['JavaScript · typeof', '값의 자료형이 무엇인지 확인해요.'], console: ['JavaScript · console', '개발 중 값을 확인할 수 있는 도구예요.'], log: ['JavaScript · console.log()', '값을 개발자 콘솔에 출력해요.'], map: ['JavaScript · map()', '배열의 모든 항목을 새 모습으로 바꿔요.'], filter: ['JavaScript · filter()', '조건에 맞는 항목만 골라 새 배열을 만들어요.'], reduce: ['JavaScript · reduce()', '여러 배열 값을 하나의 결과로 모아요.'], forEach: ['JavaScript · forEach()', '배열의 각 항목에 같은 작업을 실행해요.'], find: ['JavaScript · find()', '조건에 맞는 첫 번째 항목을 찾아요.'], push: ['JavaScript · push()', '배열의 맨 뒤에 값을 추가해요.'], pop: ['JavaScript · pop()', '배열의 맨 뒤 값을 꺼내요.'], split: ['JavaScript · split()', '문자열을 배열로 나눠요.'], join: ['JavaScript · join()', '배열의 항목을 하나의 문자열로 이어요.'], fetch: ['JavaScript · fetch()', '인터넷 주소에서 데이터를 요청해요.'], setTimeout: ['JavaScript · setTimeout()', '정해진 시간이 지난 뒤 함수를 실행해요.'], div: ['HTML · div', '화면의 영역을 묶어주는 블록 태그예요.'], span: ['HTML · span', '문장 안의 작은 부분을 묶는 태그예요.'], body: ['HTML · body', '브라우저 화면에 보일 내용을 담아요.'], head: ['HTML · head', '화면에 보이지 않는 문서 정보를 담아요.'], script: ['HTML · script', 'JavaScript 코드를 연결하거나 작성해요.'], a: ['HTML · a', '다른 페이지로 이동하는 링크를 만들어요.'], img: ['HTML · img', '이미지를 화면에 보여줘요.'], input: ['HTML · input', '사용자가 값을 입력할 수 있는 칸을 만들어요.'], button: ['HTML · button', '클릭할 수 있는 버튼을 만들어요.'], form: ['HTML · form', '사용자 입력을 보낼 영역을 만들어요.'], class: ['HTML · class', '요소를 CSS나 JavaScript에서 찾기 쉽게 해요.'], id: ['HTML · id', '문서 안에서 요소 하나를 구분하는 이름이에요.'], href: ['HTML · href', '링크가 이동할 주소를 정해요.'], src: ['HTML · src', '이미지나 스크립트 파일의 위치를 정해요.'], alt: ['HTML · alt', '이미지를 설명하는 대체 텍스트를 적어요.']
};

function activate(context) {
  const languages = ['javascript', 'javascriptreact', 'html'];
  const provider = { provideHover(document, position) {
    const range = document.getWordRangeAtPosition(position, /[A-Za-z_$][\w$-]*/);
    if (!range) return;
    const word = document.getText(range);
    const tip = tips[word];
    if (!tip) return;
    const markdown = new vscode.MarkdownString(`**CodeTip · ${tip[0]}**\n\n${tip[1]}`);
    markdown.isTrusted = false;
    return new vscode.Hover(markdown, range);
  }};
  for (const language of languages) context.subscriptions.push(vscode.languages.registerHoverProvider({ language, scheme: 'file' }, provider));
}

module.exports = { activate, deactivate() {} };
