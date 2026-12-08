/* =========================================================
   ✏️ 쿨융백과 내용 파일 — 하음이 고칠 곳은 거의 다 여기!
   ---------------------------------------------------------
   • 글자는 '그냥 문자열' 로 써도 되고,
     { ko:'한국어', zh:'中文', ja:'日本語', en:'English' } 처럼 언어별로 써도 돼요.
     (번역이 없으면 한국어가 대신 나와요)
   • 문서 안에서 쓰는 꾸밈 문법 (위키백과랑 비슷해요)
       [[문서 이름]]            → 파란 링크 (없는 문서면 빨간 링크)
       [[문서 이름|보이는 글자]]  → 글자만 바꾼 링크
       [[분류:투샷]]            → 분류 페이지 링크
       [https://주소 보이는 글자] → 바깥 사이트 링크
       '''굵게'''  ''기울임''
       * 로 시작하는 줄 → 글머리 목록
       === 소제목 ===            → 작은 제목
   • 링크로 쓸 수 있는 특별 주소
       #/all  #/recent  #/random  #/timeline  #/categories  #/contributors  #/category/투샷
   • to: '' (빈칸) 으로 두면 누를 때 "준비 중" 안내가 떠요.
   ========================================================= */

window.SITE = {
  name:    { ko: '쿨융백과', zh: '酷融百科', ja: 'クルユン百科', en: 'CoolYung Wiki' },
  tagline: { ko: '우리 모두의 떡밥사전', zh: '我们大家的糖百科', ja: 'みんなで作る供給百科', en: 'the fandom encyclopedia' },
  logo: '',            // 로고 이미지 주소를 넣으면 기본 로고 대신 나와요 (예: 'img/logo.png')
  watermark: '쿨 融 C ♥ Y 융',  // 대문 맨 위 상자 뒤에 흐리게 깔리는 글자

  // 맨 위 공지 배너 (필요 없으면 banner: null)
  banner: { ko: '🎉 [[쿨융백과:소개|쿨융백과]]가 문을 열었어요! 떡밥 제보는 언제나 환영 💌',
            zh: '🎉 [[쿨융백과:소개|酷融百科]]正式开张！欢迎投稿 💌',
            ja: '🎉 [[쿨융백과:소개|クルユン百科]]オープン！供給の情報提供いつでも歓迎 💌',
            en: '🎉 [[쿨융백과:소개|CoolYung Wiki]] is open! Tips are always welcome 💌' },

  aboutDoc: '쿨융백과:소개',  // 대문 제목 "쿨융백과"를 누르면 가는 문서
  contributors: ['하음'],     // 문서에 안 적혀 있어도 기여자로 세고 싶은 사람

  // 맨 위 링크들 (to 를 비워두면 "준비 중")
  userLinks: { donate: '', create_account: '', login: '' },

  // ① 대문 왼쪽 맨 위 4칸 — 떡밥 찾기용
  portals: [
    { icon: 'people', to: '#/category/투샷',
      title: { ko: '투샷 모음', zh: '同框合集', ja: 'ツーショット集', en: 'Two-shots' },
      desc:  { ko: '둘이 함께 찍힌 사진만 모았어요!', zh: '只收录两人同框的照片！', ja: '二人が一緒の写真だけ集めました！', en: 'Every photo of the two together!' } },
    { icon: 'chat', to: '#/category/릴스',
      title: { ko: '릴스·영상 모음', zh: '短视频合集', ja: 'リール・動画集', en: 'Reels & videos' },
      desc:  { ko: '보고 또 봐도 모자란 영상들!', zh: '看多少遍都不够！', ja: '何回見ても足りない動画たち！', en: 'Never enough rewatches!' } },
    { icon: 'group', to: '#/category/인터뷰',
      title: { ko: '인터뷰 모음', zh: '采访合集', ja: 'インタビュー集', en: 'Interviews' },
      desc:  { ko: '말 한마디도 놓치지 마세요!', zh: '一句话都别错过！', ja: '一言も聞き逃さないで！', en: "Don't miss a single word!" } },
    { icon: 'books', to: '#/timeline',
      title: { ko: '떡밥 타임라인', zh: '糖时间线', ja: '供給タイムライン', en: 'Timeline' },
      desc:  { ko: '처음부터 지금까지 한눈에!', zh: '从头到现在一目了然！', ja: '最初から今まで一目で！', en: 'From day one to now!' } }
  ],

  // ② "쿨융백과 참여하기" 6칸
  join: [
    { icon: 'heart', to: '#/wiki/쿨융백과:소개',
      title: { ko: '환영합니다!', zh: '欢迎！', ja: 'ようこそ！', en: 'Welcome!' },
      desc:  { ko: '쿨융백과는 쿨융러를 환영합니다.\n이것부터 시작해 볼까요?', en: 'CoolYung Wiki welcomes you.\nStart here?' } },
    { icon: 'guide', to: '#/wiki/쿨융',
      title: { ko: '쿨융 길라잡이', zh: '酷融入门', ja: 'クルユン入門', en: 'Starter guide' },
      desc:  { ko: '처음 온 분을 위한 입덕 가이드북!', en: 'A guidebook for new fans!' } },
    { icon: 'newdoc', to: '',
      title: { ko: '새 떡밥 제보하기', zh: '投稿新糖', ja: '供給を提供する', en: 'Submit a moment' },
      desc:  { ko: '놓친 떡밥이 있다면 알려주세요.', en: 'Tell us what we missed.' } },
    { icon: 'editdoc', to: '#/wiki/쿨융 용어 사전',
      title: { ko: '용어 사전', zh: '用语词典', ja: '用語辞典', en: 'Glossary' },
      desc:  { ko: '쿨융러끼리만 통하는 말들', en: 'Words only fans understand' } },
    { icon: 'camera', to: '#/random',
      title: { ko: '랜덤 떡밥 뽑기', zh: '随机抽糖', ja: 'ランダム供給', en: 'Random moment' },
      desc:  { ko: '아무 떡밥이나 랜덤으로!', en: 'Any moment, at random!' } },
    { icon: 'grid', to: '#/categories',
      title: { ko: '분류 목록', zh: '分类列表', ja: 'カテゴリ一覧', en: 'Categories' },
      desc:  { ko: '떡밥을 종류별로 찾아보세요', en: 'Browse moments by type' } }
  ],

  // ③ 쿨융백과 소개 상자
  about: { ko: "'''쿨융백과'''는 쿨융러들이 함께 만들어가는 [[쿨융]] 전문 떡밥 백과사전입니다. 투샷, 릴스, 인터뷰 등 그동안 올라온 모든 떡밥을 하나하나 문서로 정리하는 것을 목표로 하는 프로젝트로, 누구나 덕질하여 문서를 늘려갈 수 있습니다.\n\n쿨융백과는 ''과몰입 3원칙''에 따라 운영됩니다. 모든 문서는 사랑과 정성으로 작성되며, 복사는 자유롭지만 출처는 꼭 남겨 주세요.",
           en: "'''CoolYung Wiki''' is a fan-made encyclopedia about [[쿨융|CoolYung]], collecting every two-shot, reel and interview as its own article." },

  // ④ 오늘의 투샷 — 이 분류(또는 종류)의 문서 중에서 날마다 하나씩 골라요
  pictureCategory: '투샷',

  // ⑤ 오른쪽 위 추천 글 (문서 이름)
  featured: '쿨융',
  good: '예시: 첫 투샷',
  featuredList: '쿨융 용어 사전',

  // ⑥ 새로 들어온 소식 — 날짜가 최근인 문서가 자동으로 나와요. 아래는 그 밑에 붙는 줄
  newsCount: 5,
  newsLines: [
    { label: { ko: '진행 중', en: 'Ongoing', zh: '进行中', ja: '進行中' },
      items: ['[[분류:투샷|투샷 모으기]]', '[[분류:릴스|릴스 모으기]]', '[[쿨융 용어 사전]]'] },
    { label: { ko: '최근 떡밥', en: 'Recent', zh: '最近', ja: '最近' },
      items: ['[[예시: 라이브 방송]]', '[[예시: 릴스 챌린지]]'] }
  ],

  // ⑦ 오늘의 역사 — 문서 날짜(월-일)가 같은 떡밥이 자동으로 나와요. 특별한 날 이름은 여기에
  specialDays: {
    '12-05': { ko: '쿨융백과 개장일', en: 'CoolYung Wiki opening day' }
  },

  // ⑧ 알고 계십니까
  didYouKnow: [
    { ko: "…쿨융백과의 첫 문서는 [[쿨융]]이라는 사실을?", en: '…that the very first article was [[쿨융|CoolYung]]?' },
    { ko: "…없는 문서로 가는 링크는 [[아직 없는 문서|빨간색]]으로 보인다는 것을?", en: '…that links to missing pages show up [[아직 없는 문서|in red]]?' },
    { ko: "…[[#/random|랜덤 떡밥 뽑기]]를 누르면 아무 문서로나 순간이동한다는 것을?" },
    { ko: "…쿨융러끼리만 통하는 말은 [[쿨융 용어 사전]]에 정리되어 있다는 것을?" }
  ],

  // ⑨ 자매 프로젝트 — 화면만 보이고 아직 눌러도 안 열려요
  sisterIntro: { ko: '쿨융백과는 비영리 덕질 단체인 [[쿨융백과:소개|쿨융 재단]]이 운영하고 있습니다. 쿨융 재단은 그 밖의 다른 프로젝트도 (언젠가) 운영할 예정입니다.',
                 en: 'CoolYung Wiki is run by the (very unofficial) CoolYung Foundation, which will run other projects someday.' },
  sisters: [
    { emoji: '📷', color: '#dbe8ff', name: { ko: '쿨융공용', en: 'CY Commons' },  desc: { ko: '열린 사진 저장소', en: 'Free photo archive' } },
    { emoji: '🎬', color: '#ffe0e0', name: { ko: '쿨융영상', en: 'CY Video' },    desc: { ko: '영상 클립 모음', en: 'Video clips' } },
    { emoji: '🗂️', color: '#e3f6e5', name: { ko: '쿨융메타', en: 'Meta-CY' },     desc: { ko: '자매 프로젝트 관리', en: 'Project coordination' } },
    { emoji: '📖', color: '#fff3d6', name: { ko: '쿨융책', en: 'CY Books' },      desc: { ko: '입덕 교과서', en: 'Fan textbooks' } },
    { emoji: '📊', color: '#efe3ff', name: { ko: '쿨융데이터', en: 'CY Data' },   desc: { ko: '떡밥 통계 베이스', en: 'Moment stats' } },
    { emoji: '🧩', color: '#e0f4f7', name: { ko: '쿨융퀴즈', en: 'CY Quiz' },     desc: { ko: '찐팬 인증 퀴즈', en: 'True-fan quizzes' } },
    { emoji: '💬', color: '#ffe8f3', name: { ko: '쿨융어록', en: 'CY Quotes' },   desc: { ko: '명대사 모음집', en: 'Famous quotes' } },
    { emoji: '📜', color: '#f1f1f1', name: { ko: '쿨융문헌', en: 'CY Source' },   desc: { ko: '팬픽·팬아트 도서관', en: 'Fan works library' } },
    { emoji: '🐾', color: '#e7f0dc', name: { ko: '쿨융생물종', en: 'CY Species' }, desc: { ko: '닮은 동물 도감', en: 'Look-alike animals' } },
    { emoji: '🎓', color: '#dde6f8', name: { ko: '쿨융배움터', en: 'CY University' }, desc: { ko: '열린 덕질 학교', en: 'Open fandom school' } },
    { emoji: '✈️', color: '#e4f5ec', name: { ko: '쿨융여행', en: 'CY Voyage' },   desc: { ko: '성지순례 가이드', en: 'Pilgrimage guide' } },
    { emoji: '🔤', color: '#fbe9dc', name: { ko: '쿨융낱말사전', en: 'CY Wiktionary' }, desc: { ko: '팬덤 낱말 사전', en: 'Fandom dictionary' } }
  ],

  // 토론 탭 눌렀을 때 문구
  talkEmpty: null,

  // ⑩ 맨 아래 바닥글 — 하음이 웃기게 써서 바꿔줘!
  footer: {
    lines: [
      { ko: '이 문서는 덕심으로 렌더링되었습니다.', en: 'This page was rendered with pure fandom energy.' },
      { ko: "모든 문서는 ''쿨융러 저작자표시-과몰입허락 4.0''에 따라 사용할 수 있으며, 추가적인 과몰입이 적용될 수 있습니다. 자세한 내용은 [[쿨융백과:소개|이용 약관]]을 참고하십시오.",
        en: "All content is available under the ''Fan Attribution–Overattachment 4.0'' license." },
      { ko: '쿨융백과®는 아무 데도 등록되어 있지 않은, 쿨융러 모두의 마음속 상표입니다.', en: 'CoolYung Wiki® is registered nowhere except in our hearts.' }
    ],
    links: [
      { label: { ko: '개인정보처리방침', en: 'Privacy policy' }, to: '' },
      { label: { ko: '쿨융백과 소개', en: 'About' }, to: '#/wiki/쿨융백과:소개' },
      { label: { ko: '면책 조항', en: 'Disclaimers' }, to: '' },
      { label: { ko: '행동 강령', en: 'Code of Conduct' }, to: '' },
      { label: { ko: '개발자', en: 'Developers' }, to: '' },
      { label: { ko: '통계', en: 'Statistics' }, to: '#/contributors' },
      { label: { ko: '모바일 보기', en: 'Mobile view' }, to: '' }
    ],
    badges: [
      { emoji: '💙', top: 'a 쿨융', bottom: 'project' },
      { emoji: '⚡', top: 'Powered by', bottom: { ko: '덕심', en: 'Fandom' } }
    ]
  }
};


/* =========================================================
   📚 문서 목록 — 떡밥 하나 = 문서 하나
   ---------------------------------------------------------
   id         문서 이름 (주소에 쓰여요, 겹치면 안 돼요)
   title      화면에 보이는 제목 (언어별 가능, 없으면 id)
   type       종류 (투샷 / 릴스 / 인터뷰 / 라이브 ...) → 자동으로 분류도 돼요
   date       떡밥 날짜 'YYYY-MM-DD' → 타임라인, 오늘의 역사, 새 소식에 쓰여요
   platform   어디에 올라왔는지
   link       원본 주소 (인스타 게시물 등)
   image      사진 주소 (없으면 예쁜 자리 표시 그림이 나와요)
   caption    사진 설명
   summary    맨 앞 요약 문단
   sections   [{ h:'제목', t:'내용', image:'사진(선택)', caption:'설명(선택)' }, ...]
   categories 분류 이름들
   tags       태그 (누르면 검색돼요)
   info       정보 상자에 더 넣을 줄 [{ label:'등장', value:'○○, △△' }]
   news       '새로 들어온 소식'에 보일 한 줄 (선택)
   editors    기여자 이름들
   updated    마지막 편집 날짜
   ns:'project'  → 이렇게 표시하면 안내 문서로 취급 (문서 개수·랜덤에서 빠짐)
   ========================================================= */
window.DOCS = [
  {
    id: '쿨융백과:소개', ns: 'project', infobox: false,
    title: { ko: '쿨융백과:소개', en: 'CoolYung Wiki:About' },
    summary: "'''쿨융백과'''는 [[쿨융]]의 모든 떡밥을 위키백과처럼 정리하는 팬 백과사전입니다. ''(이 소개는 하음이 직접 고쳐서 써줘!)''",
    sections: [
      { h: '이용 안내', t: "* 파란 글씨를 누르면 그 문서로 이동해요.\n* 빨간 글씨는 아직 없는 문서예요.\n* 위쪽 검색창에서 떡밥을 찾을 수 있어요." },
      { h: '과몰입 3원칙', t: "* 제1원칙: 떡밥은 소중하다.\n* 제2원칙: 출처는 꼭 남긴다.\n* 제3원칙: 서로의 해석을 존중한다." }
    ],
    editors: ['하음'], updated: '2026-12-05'
  },
  {
    id: '쿨융', title: { ko: '쿨융', en: 'CoolYung', zh: '酷融', ja: 'クルユン' },
    type: '커플링', caption: '쿨융 (사진은 직접 넣어줘!)',
    summary: "'''쿨융'''은 ○○와 △△의 커플링이다. ''(여기에 쿨융 소개를 써줘!)'' 지금까지 올라온 모든 떡밥은 [[#/timeline|떡밥 타임라인]]에서 날짜순으로 볼 수 있다.",
    sections: [
      { h: '개요', t: "여기에 두 사람이 어떻게 엮이게 되었는지, 쿨융이라는 이름이 어디서 왔는지 써주세요." },
      { h: '이름의 유래', t: "=== 쿨 ===\n'쿨'에 대한 설명.\n=== 융 ===\n'융'에 대한 설명." },
      { h: '주요 떡밥', t: "* [[예시: 첫 투샷]]\n* [[예시: 릴스 챌린지]]\n* [[예시: 잡지 인터뷰]]\n* [[예시: 라이브 방송]]" },
      { h: '같이 보기', t: "* [[쿨융 용어 사전]]\n* [[아직 없는 문서]] ← 없는 문서는 이렇게 빨갛게 보여요" }
    ],
    categories: ['쿨융'], tags: ['쿨융'],
    editors: ['하음'], updated: '2026-12-05'
  },
  {
    id: '예시: 첫 투샷', type: '투샷', date: '2025-12-05', platform: '인스타그램',
    link: '', caption: '예시 사진 설명',
    summary: "'''예시: 첫 투샷'''은 [[쿨융]]의 첫 투샷이다. ''(예시 문서예요. 실제 떡밥 내용으로 바꿔줘!)''",
    sections: [
      { h: '상황', t: '언제, 어디서, 어떤 상황에서 올라온 사진인지 써주세요.' },
      { h: '관전 포인트', t: "* 포인트 1\n* 포인트 2\n* 포인트 3" },
      { h: '팬 반응', t: "당시 팬들의 반응을 정리해 주세요." }
    ],
    categories: ['투샷'], tags: ['첫 만남'],
    editors: ['하음'], updated: '2026-12-05'
  },
  {
    id: '예시: 릴스 챌린지', type: '릴스', date: '2026-11-28', platform: '인스타그램 릴스',
    summary: "'''예시: 릴스 챌린지'''는 두 사람이 함께 찍은 챌린지 릴스이다. ''(예시 문서)''",
    sections: [
      { h: '영상 내용', t: '영상에서 무슨 일이 일어나는지 써주세요.' },
      { h: '명장면', t: "* 0:03 — 장면 설명\n* 0:12 — 장면 설명" }
    ],
    categories: ['릴스'], tags: ['챌린지'],
    editors: ['하음'], updated: '2026-12-05'
  },
  {
    id: '예시: 잡지 인터뷰', type: '인터뷰', date: '2026-06-12', platform: '잡지',
    summary: "'''예시: 잡지 인터뷰'''는 두 사람이 함께한 인터뷰이다. ''(예시 문서)''",
    sections: [
      { h: '주요 발언', t: "* 질문: ...\n* 답변: ..." },
      { h: '해석', t: '이 발언이 왜 떡밥인지 써주세요.' }
    ],
    categories: ['인터뷰'], info: [{ label: '등장', value: '○○, △△' }],
    editors: ['하음'], updated: '2026-12-05'
  },
  {
    id: '예시: 라이브 방송', type: '라이브', date: '2026-12-04', platform: '라이브 방송',
    summary: "'''예시: 라이브 방송'''은 두 사람이 함께 진행한 라이브 방송이다. ''(예시 문서)''",
    news: "[[예시: 라이브 방송]]에서 새로운 떡밥이 대량 투하되었다.",
    sections: [
      { h: '타임라인', t: "* 00:05 — ...\n* 00:20 — ..." }
    ],
    categories: ['라이브'], tags: ['라이브'],
    editors: ['하음'], updated: '2026-12-05'
  },
  {
    id: '쿨융 용어 사전', type: '목록',
    summary: "'''쿨융 용어 사전'''은 쿨융러끼리만 통하는 말을 모아 놓은 목록이다.",
    sections: [
      { h: 'ㄱ ~ ㅁ', t: "* '''떡밥''' — 팬들이 물고 뜯고 맛보는 모든 공식 자료.\n* '''쿨융''' — 이 백과사전의 주인공. [[쿨융]] 참고." },
      { h: 'ㅂ ~ ㅎ', t: "* '''투샷''' — 두 사람이 한 화면에 함께 담긴 사진. [[분류:투샷]] 참고.\n* '''과몰입''' — 쿨융러의 기본 상태." }
    ],
    categories: ['목록'],
    editors: ['하음'], updated: '2026-12-05'
  }
];
