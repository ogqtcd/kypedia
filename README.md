# 쿨융백과

## 파일 구성
- index.html — 시작 파일 (건드릴 일 거의 없음)
- js/data.js — ✏️ 사이트 문구와 떡밥 문서 전부 (여기만 고치면 됨)
- js/i18n.js — 버튼, 메뉴 같은 화면 글자 번역 (한/중/일/영)
- js/app.js — 동작 코드
- css/style.css — 디자인 (맨 위 색 변수만 바꿔도 전체 색이 바뀜)

## 떡밥 문서 추가하기
data.js 맨 아래 window.DOCS 배열에 { id, type, date, summary, sections ... } 하나를 복사해서 붙여넣고 내용만 바꾸면 됨.
날짜만 넣으면 타임라인, 오늘의 역사, 새로 들어온 소식에 자동으로 나옴.

## 깃허브 페이지 배포
폴더 통째로 저장소에 올리고 Settings → Pages → Branch: main / root 로 설정하면 끝.
