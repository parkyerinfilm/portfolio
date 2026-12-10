/* =====================================================================
   박예린 포트폴리오 내용 파일
   - 글자는 "큰따옴표" 안에서만 고치세요. 따옴표(") 와 쉼표(,) 는 지우지 마세요.
   - 줄바꿈은 \n 으로 적어요.
   - 이미지/영상 파일은 images 폴더에 올리고, "images/파일이름.jpg" 처럼 적어요.
     (파일 이름은 영어와 숫자로, 띄어쓰기 없이 만드는 게 안전해요. 예: banner.jpg)
   - 영상 링크(u)는 YouTube / Vimeo 주소를 https:// 부터 그대로 붙여 넣으세요.
   ===================================================================== */

const SITE = {

  profile: {
    name: "박예린",
    en: "PARK YERIN",
    tag: "좋은 순간을 기획하고, 매력적인 장면으로 만드는 제작자",
    role: "영상 제작·편집 (엔터/방송/언론 희망)",
    tools: "Premiere Pro / Photoshop / Illustrator / After Effects",   // / 로 구분하면 태그로 나뉘어요
    hero: "",   // 첫 화면 배너. 예: "images/banner.jpg" 또는 "images/banner.mp4"
    about: "기획의 의도를 읽고 장면을 연결해 콘텐츠의 흐름을 만드는 제작자, 박예린입니다.",
    statement: "시각과 청각을 활용하는 영상은 사람들에게 다양한 감정과 경험을 전달할 수 있는 매력적인 매체라고 생각합니다. 때로는 현실에서 경험하기 어려운 환상을 선사하고, 때로는 잊고 있던 추억을 떠올리게 하기도 합니다.\n\n저는 이러한 영상의 힘이 좋은 기획에서 시작된다고 생각합니다. 무엇을 보여주고 어떤 경험을 전달할 것인지 고민하고, 이를 촬영으로 구체화하며, 편집을 통해 하나의 완성된 콘텐츠로 만들어갑니다.\n\n단순히 장면을 기록하는 것을 넘어, 그 안에 담긴 사람과 순간의 매력을 발견하고 보는 사람에게도 즐거움과 여운을 전하는 영상을 만들고 싶습니다.",
    email: "yerin_video@naver.com",
    email2: "parkyerin81@gmail.com",   // 필요 없으면 "" 로 비워 두세요
    insta: "https://www.instagram.com/p.yerin.k61",
    yt: "https://www.youtube.com/@Yeol_Ari_61",
    li: "https://www.linkedin.com/in/yerineditor",
    outro: "좋은 순간을 기획하고, 매력적인 장면으로 담아내다."
  },

  // 첫 화면 아래 와이드 이미지 (없으면 img: "" 로 두면 빈 칸으로 숨겨져요)
  hl: { img: "", cap: "작업 스타일 하이라이트" },

  // 경력 · 학력 (블록 하나가 한 줄 항목이에요. 복사해서 추가하세요)
  career: [
    { t: "연합뉴스TV 디지털콘텐츠부 편집팀ㅣ2024.10 ~ 2026. 10 ㅣ 파견",
      d: "방송·유튜브용 <현장의재구성> 전담\n유튜브용 <씬속뉴스> <잠못세> 등 롱폼 제작\n정치/사회/문화/해외 이슈 등 숏폼 제작" },
    { t: "동서대학교 방송영상학과",
      d: "드라마, 다큐멘터리, 웹예능 등 영상 기획 및 제작" }
  ],

  /* ---------------------------------------------------------------
     Projects (카테고리 > 폴더 > 작업)
     폴더 형태(mode)는 두 가지예요.
       "memo"  : 대표작(fe, 최대 3개)은 카드로, 나머지(items)는 제목+링크 목록으로 (10개 이후는 '더 보기')
       "cards" : items 전체가 썸네일 카드로 나와요 (유튜브 링크는 썸네일이 자동으로 들어가요)

     [새 영상 추가하는 법]
       memo 폴더  → items 맨 위(또는 원하는 위치)에 아래 한 줄을 붙여 넣기
           ["영상 제목", "https://youtu.be/xxxx"],
       cards 폴더 → items 안에 아래 블록을 붙여 넣기
           { t: "작업 제목", u: "https://youtu.be/xxxx", d: "짧은 설명", th: "" },
           (th는 직접 올린 썸네일 파일 "images/thumb1.jpg" — 비워 두면 유튜브 썸네일을 써요)
       (항목 사이에는 쉼표가 꼭 있어야 해요)
     --------------------------------------------------------------- */
  cats: [
    { n: "영상 제작", f: [
      { n: "현장의재구성", mode: "memo",
        about: "전쟁·북한·주식·날씨 등 국내외 다양한 정치·사회·문화 이슈를 정리하는 콘텐츠입니다. 연합뉴스TV의 방송·유튜브 겸용 정기 콘텐츠로, 주 1~2회 당일 제작으로 진행합니다.",
        role: "편집 담당 (컷편집·자막·BGM·SFX·VFX 등)\n· 썸네일 제작\n· 자막별 장면 선별 및 서사 중심 컷편집\n· 긴장감과 정보 전달력을 높이는 자막·효과·음향 연출",
        fe: [
          { t: "부산 북항 상어 '부캉이' 무시무시했던 등장부터 '스타의 삶'까지", u: "https://youtu.be/RpZ556Gjsl8", d: "" },
          { t: "\"고리타분? 아닙니다!”…요즘 미쳤다는 ‘국중박", u: "https://youtu.be/6t97S5g0fvI", d: "" },
          { t: "“대한민국에서 병역 건드리면 안됐다”…‘도돌이표’ 병역특례 논란 이번엔 ‘마침표’?", u: "https://youtu.be/IC9eTawseWU", d: "" }
        ],   // 대표작(최대 3개)
        items: [
          ["“아저씨들이 의자 들고” 인천 흉기난동 대형 참사 막은 용감한 시민｜범행 당일 보호관찰관 지도·감독…경찰 왜 못 막았나", "https://youtu.be/HqWbUHKgemE"],
          ["한두 잔 마셨는데 면허 취소?…음주운전 그냥 하지 마세요", "https://youtu.be/hnq2Z7liJgc"],
          ["애국가 대신 북한 국가를?…아시안게임 왜 이러나｜“골판지 침대가 그리울 지경”…연일 터지는 논란에 ‘어질어질’", "https://youtu.be/quJpAHRxZNs"],
          ["“매진 대성공” 트럼프의 정신승리?…전당대회 첫날 ‘텅텅 파티’에 “투표 안하면 지옥 간다”", "https://youtu.be/paG1lsSNpv4"],
          ["네팔 대참사가 던진 ‘인류 종말’ 경고…\"기술 발전으로도 빙하 붕괴 피해 방지 어렵다\"", "https://youtu.be/8tyEXfr85LQ"],
          ["천궁·K2 전차 수출 이어 K9 자주포 미국 진출…존재감 커진 K-방산", "https://youtu.be/8Lfr3bBC6WA"],
          ["이번엔 콜롬비아서 규모 7.4 강진…계속 요동치는 '불의 고리'", "https://youtu.be/ykPikhcrrF4"],
          ["푹푹 찌는 날씨에 '안구 테러'…\"공공예절\" vs \"표현의 자유 침해\"", "https://youtu.be/PGPB6nhdy3c"],
          ["日강진 ‘끊기고, 무너지고, 내려앉아’ 복구에 총력…태풍 ‘돌핀’ 변수", "https://youtu.be/dqDSTqox-d8"],
          ["내 심장을 쿵쿵대게 만드는 ‘사이드카’…이렇게 울려돼도 되니?", "https://youtu.be/kXm7ZhLxWPQ"],
          ["도대체 누가?…국립외교원 ‘해킹 사건’ 10개월 동안 아무도 몰랐다", "https://youtu.be/A2q-21nmdTc"],
          ["또 다시 발생한 쿠팡 물류창고 화재…반복되는 이유는?", "https://youtu.be/LOTNSi5jgeI"],
          ["“더위도 너무 덥다”…한반도엔 이중 열돔・유럽은 오메가 열돔", "https://youtu.be/FXYU4p-WGQw"],
          ["“도시 전체가 흔들렸다”…베네수엘라 덮친 ‘사상 최악’ 강진", "https://youtu.be/-gMzyk7ciYw"],
          ["최악의 폭염 덮친 유럽…”박에 나오지 마” 섬뜩한 경고까지?!", "https://youtu.be/cwrYkaQBkCo"],
          ["진짜 ‘무서운 여름’이 왔다…역대급 극한 폭염에 폭우", "https://youtu.be/OPQ8zoF41hY"],
          ["“번화가 활보하고 도랑서 헤엄치고”…’곰 공포’ 일본 덮쳤다", "https://youtu.be/P2DYsvK8_TI"],
          ["치킨 먹방에 시구까지…젠슨 황, K-문화 제대로 즐겼다!", "https://youtu.be/F0upMgLjHy4"],
          ["‘결전의 날’ 다가왔다…도지사 후보들 말말말 모음zip", "https://youtu.be/mmEQ91pjvHc"],
          ["이제부터 진검승부…사전투표 막 올랐다, 어디에 유리?", "https://youtu.be/j_DjYYHSQd0"],
          ["“대구 경제 살리 보겠심더~!”…김부겸・추경호, 불꽃 경쟁", "https://youtu.be/Vmmv6SSoTxU"],
          ["“24시간이 모자라~”…정청래・장동혁, 민십잡기 불붙었다", "https://youtu.be/jpxtkgScTfg"],
          ["불붙은 ‘평택을’ 5파전…막판 단일화로 판 흔드나", "https://youtu.be/jl5uYnCHK7E"],
          ["정원오 ‘주폭 의혹’, 오세훈 ‘감사의 정원’…거세지는 네거티브 공방", "https://youtu.be/C8a7-ogCzzI"],
          ["하정우 vs 박민식 vs 한동훈…미니 총선 핫플,선거열기 ‘후끈’", "https://youtu.be/tZLXbnOoT88"],
          ["정청래 “내란 청산” vs 장동혁 “정권 심판”…표심잡기 경쟁 ‘활활’", "https://youtu.be/rbB461tZc3Y"],
          ["지방선거 30일 앞으로…표심 쟁탈전 모음zip", "https://youtu.be/DWt6-Bm3qHM"],
          ["‘탕! 탕!’ 총성에 아수라장 된 만찬장…또 암살 표적된 트럼프, 위기를 기회로?", "https://youtu.be/ecRc5YDQIQo"],
          ["‘갈팡질팡’ 트럼프 입…전쟁 끝, 백악관도 모른다?", "https://youtu.be/KKW5axxcr8s"],
          ["‘국민늑대’ 늑구, 탈출 9일 만에 무사히 집으로", "https://youtu.be/BNAknPimEHM"],
          ["“헤즈볼라 계쏙 때린다”는 네타냐후…트럼프 압박 통할까", "https://youtu.be/SAkZQtHYRx4"],
          ["마라톤 협상에도 ‘노딜’…”결렬” 벤스 발표 순간, 트럼프가 한 일", "https://youtu.be/npl4HbNM69c"],
          ["휴전 하루 만에 ‘삐걱’…네타냐후는 도대체 무슨 속셈?", "https://youtu.be/Mwv89Ca1Eu0"],
          ["최후결전이냐 휴전이냐…미군 장교 구출로 자신감 얻은 트럼프 선택은?", "https://youtu.be/_pvnQdrYwc8"],
          ["“더 떄린다” 뒤통수 친 트럼프 때문에…’주유 공포’ 전세계 덮쳤다", "https://youtu.be/hcrj4tGhowQ"],
          ["“노킹스!” 美 민심 폭발…트럼프, 허술한 출구전략에 레임덕?", "https://youtu.be/lh0QD-79YL4"],
          ["트럼프 “이란이 합의 원해” vs 이란 “대화 없다”…누구 말이 찐짜?", "https://youtu.be/H88LL9nHNE0"],
          ["이스라엘 방공망, 이란 미사일에 뚫렸다…트럼프 ‘최후통첩’ 시한 임박", "https://youtu.be/AfztMwkxY34"],
          ["“다 파괴” 가스전까지 때렸다…심상찮은 전쟁 후폭풍, 에너지 패닉오나", "https://youtu.be/0GAoMV1c2Co"],
          ["이스라엘 “최소 3주 더 공습” vs 이란 “장기전 각오”", "https://youtu.be/HoohaifTkVA"],
          ["호르무즈 해협 긴장 최고조…트럼프는 ‘설프 종전’?", "https://youtu.be/YorxGipicyo"],
          ["석유・담유시설까지 서로 폭격..이란 전쟁 장기화로?", "https://youtu.be/FQWZspHzMLI"],
          ["하메네이 가니 ‘뿔난’ 아들 온다…트럼프 “용납 불가” 경고", "https://youtu.be/QqgS6tvCn3M"],
          ["이란의 물귀신 작전?…중동 곳곳서 ‘쾅쾅", "https://youtu.be/R5ru8P2l2Dg"],
          ["'마약왕’ 사살로 갱단 폭주…멕시코 월드컵 치안 어쩌나", "https://youtu.be/M8xll6eXpPk"],
          ["전쟁, 또 터지나…트럼프 결정만 남았다?!", "https://youtu.be/P0Dl9KeQvvE"],
          ["“불효자 운다” vs “노모 끌어들여”…느답없이 소환된 ‘어머니’", "https://youtu.be/-Gz5WcAiX7g"],
          ["“복면 쓴 괴한에”…미 유명앵커 모친 납치 사건 ‘미궁", "https://youtu.be/iKf31C1xxFQ"],
          ["‘아이돌급 인기’ 업고 압승…다카이치, 우클릭 속도 내나", "https://youtu.be/gEUD6pw5aj8"],
          ["“팔든지, 버티고 세금 내든지”…부동산과의 전쟁, 이제 본격 시작?", "https://youtu.be/n6saG3BEiBg"],
          ["ICE 미끼된 5세 아이, 집으로…트럼프, 레임덕 위기에 화들짝?", "https://youtu.be/NWvEnueAGSk"],
          ["결국 한동훈 내친 국민의힘…”반드시 돌아온다”는 그", "https://youtu.be/9IMeM3Lg8og"],
          ["“이 정도면 재앙급?”…초강력 눈폭풍에 미국이 멈췄다?!", "https://youtu.be/kSu89baA4nE"],
          ["마두로 축출 지켜본 김정은…지금 北에선 무슨 일이", "https://youtu.be/374uHeWVsuI"],
          ["“눈·머리 겨냥해 총격”…이란 유혈사태 극에 달했다", "https://youtu.be/NQgZb_4gKCc"],
          ["‘ICE 총격’에 들끓는 분노…트럼프·밴스, 불난 집에 기름 붓는다?", "https://youtu.be/urIiMJrMEcs"],
          ["유럽, 폭설·한파 덮쳤다…호주·칠레는 45도 살인폭염?!", "https://youtu.be/jh_z5Z-28Ns"],
          ["“다 접수해주겠어!”…베네수 장악한 트럼프, 다음 타킷은", "https://youtu.be/jrvOYt5yqrI"],
          ["“계속 쓸 거잖아” 막나가는 쿠팡 vs “모든 수단 다 쓴다” 벼르는 정부", "https://youtu.be/QOGaaa8tbjQ"],
          ["다시 펄럭이는 봉황기…돌고 돌아 다시 ‘청와대 시대’", "https://youtu.be/u-Bhm_qSYAA"],
          ["겨울폭풍 휩쓴 미 캘리포니아…한반도는 한파에 '꽁꽁'", "https://youtu.be/9u0RDTcd_bw"],
          ["멈추지 않는 포성…태국-캄보디아, 질곡의 역사", "https://youtu.be/fZEqUALiRdo"],
          ["'레임덕' 위기 트럼프 \"미국 다시 강해졌다\"…대국민 호소 통할까", "https://youtu.be/Dr4ElmY6yyg"],
          ["정치권 강타한 '통일교 의혹'…오락가락 윤영호 입, 진실은?", "https://youtu.be/w6HtmL2ja0k"],
          ["'단독샷'까지 받는 北김주애, 이젠 굳히기?!", "https://youtu.be/VQX89-XsYbQ"],
          ["\"어이가 없네\"…다 털리고도 기고만장한 쿠팡?!", "https://youtu.be/H1WCm2HEQME"],
          ["화려한 불빛 자랑한 홍콩…'최악의 화재'로 드러난 민낯", "https://youtu.be/0Ll4izzxrnA"],
          ["\"갑자기 쿵\" 대형 여객선 좌초…자꾸 떠오르는 그날의 기억", "https://youtu.be/4A98sq7m0gU"],
          ["느닷없이 전함 모여든 카리브해…도대체 무슨 일?", "https://youtu.be/7qAFb6epYjs"],
          ["'역대 최장' 美 셧다운 끝났지만…트럼프가 웃을 수만 없는 이유는?", "https://youtu.be/WADg-oRuVc8"],
          ["'대장동 항소 포기' 후폭풍…파국이냐 봉합이냐, 파장 어디까지", "https://youtu.be/TX51SkArnpQ"],
          ["자본주의 심장 뉴욕 첫 '무슬림 사회주의자' 시장…미 정치판 '흔들'", "https://youtu.be/hO5aoqJ60bs"],
          ["다시 뜬 한강버스…버스인가, 유람선인가", "https://youtu.be/CqiXaBT-xJk"],
          ["상처 입은 루브르...그런데 웃는 이들이 있다?", "https://youtu.be/sUolPlJW_Fk"],
          ["\"집값 떨어지면 그때 집 사라\"…결국, 사과로 끝났다?", "https://youtu.be/rF7zzscaDjo"],
          ["미 전역서 '노 킹스' 시위…트럼프, 샌프란 軍 투입 경고", "https://youtu.be/yO8_Z-1cOHE"],
          ["\"지옥 같았다\" 끔찍한 증언들…'캄보디아 사태' 동남아 포비아로", "https://youtu.be/hhWdTQHSf64"],
          ["트럼프 \"중동에 평화왔다\"…가자 종전 진짜 임박?!", "https://youtu.be/5_VTtgocQw0"],
          ["시한 임박한 '최후통첩'…가자 전쟁 진짜 끝나나", "https://youtu.be/W8QWuU6joyY"],
          ["디지털시대의 '민낯'…'경고'하면 뭐하나", "https://youtu.be/gdwRoX9mgPY"],
          ["'충성 편지' 들고 평양까지…北 당창건 80주년 앞두고 체제 결속", "https://youtu.be/rOT0yjZx6BI"],
          ["거세지는 '마가'·오락가락 정책…대응 어떻게?", "https://youtu.be/1GcWFOd3ju4"],
          ["'조희대-한덕수 회동설' 논란 확산…'사법개혁' 맞물리며 격해지는 진실공방", "https://youtu.be/GwSNHMHOWWY"],
          ["구명조끼 벗어준 순직 해경, 혼자 바다서 사투…그날 진실은?", "https://youtu.be/XCWIllTlIHc"],
          ["\"집에 데려다줄게\" \"알바할래?\"…잇단 아동 유괴시도에 '발칵'", "https://youtu.be/EILeuvIMato"],
          ["한국기업 덮친 美이민단속 '공포'…동맹·투자, 다 필요없다?!", "https://youtu.be/g81veZ9Culk"],
          ["망루 위에 선 ‘절대권력 트리오’…쎈 세 남자 모음집", "https://youtu.be/9YZUqfGAmaY"],
          ["\"이제 마실 물도 부족\"…'최악 가뭄' 강릉, 과연 하늘 탓?", "https://youtu.be/rpJfDJFHbQc"],
          ["정청래 vs 장동혁 강대강 대치…악수 출구는 이 대통령?", "https://youtu.be/rVTxngjOgJ4"],
          ["드디어 만난 이 대통령·트럼프…한미정상회담 모음 zip", "https://youtu.be/73SHgfejckg"],
          ["여기가 'K컬처 성지'다!…'케데헌' 열풍에 난리난 국중박", "https://youtu.be/Ov6YZOoI5ec"],
          ["푸틴-젤렌스키 만난 트럼프…노벨평화상 가까워졌다?", "https://youtu.be/la5c-G0ew6I"],
          ["\"어~ 이러다 진짜?\"…北 김주애, 4대 세습 굳히나", "https://youtu.be/-CTn1Fzv4Ao"],
          ["구속영장 청구된 첫 전 영부인…\"아무것도 아닌 사람\" 김건희의 운명은", "https://youtu.be/zskMcuZ8y9M"],
          ["대재앙 전조?…규모 8.8 초강진 강타 '불의 고리'", "https://youtu.be/Frvu-NPSGU0"],
          ["식지 않는 '케데헌' 열풍…K-컬처의 위력", "https://youtu.be/HtO0FlXauGo"],
          ["美 상호관세 마지노선 15%?…협상 시한 임박", "https://youtu.be/AA924kwW7ys"],
          ["잠기고 무너지고 피해 속출…공포의 극한 호우", "https://youtu.be/QME7nSCpahI"],
          ["1기 내각 인사청문 '슈퍼위크'…쏟아진 말·말·말", "https://youtu.be/6kW-88IfhD8"],
          ["오송 참사 2주기…재발하지 말아야 할 '인재(人災)'", "https://youtu.be/vBDrpXhaXE8"],
          ["올여름이 가장 덜 덥다?..더하면 더했지 결코 덜하지 않을 기후재난", "https://youtu.be/20XFfcgF_u0"],
          ["\"일본 여행 가도 되나?\"...7월 대지진 공포 확산", "https://youtu.be/cUwHZIUTJxE"],
          ["겨울 축제가 온다 '미국 vs 중국' 스케일 맞대결", "https://youtu.be/eCIY50b8bWQ"],
          ["전기차 시장이 한파? 인기폭발 중인 현실판 트랜스포머", "https://youtu.be/zAO4_OUEylE"],
          ["공포에 '꽁꽁' 숨은 북한군 '나는 살고 싶다'", "https://youtu.be/9i8delv8J-o"],
          ["세계의 '혹평을 찬사로' 바꾸는 데 걸린 시간 '12일'", "https://youtu.be/6Pnf2zinNik"],
          ["버티는 자 vs 내리려는 자…체육계 왕좌의 게임", "https://youtu.be/PfBSHoVuSdk"],
          ["\"기상 관측 사상 처음\" 보는 첫 눈 풍경 총정리", "https://youtu.be/Tw3OHLyjjOQ"],
          ["군사 파병에 불곰·사자 선물 '위험한' 동물 외교", "https://youtu.be/imm0yQI_NZA"],
          ["\"다른 듯 비슷한 듯\" 여·야 대표 '불편한 일주일'", "https://youtu.be/V2dBpijHSJU"],
          ["'출구없는 굴레' 여대로 번지는 동덕 사태 상황 총정리", "https://youtu.be/eobg0PMkW2o"],
          ["트럼프 랠리 숨겨진 종목은 '개'…머스크가 변수?", "https://youtu.be/Fo6sR_jrPgw"],
          ["\"북한군 고기 줄게~\" 우크라 심리전에 러시아 무대응 진짜 이유", "https://youtu.be/Ya8GL_GzKX4"],
          ["'찾아가는 투표소' 몰랐던 美 대선 이야기", "https://youtu.be/YwyXoQcOXqQ"],
          ["\"러, 패배\" 생존 북한군 증언? 실전 전 심리전 고조", "https://youtu.be/OZh2s79r1GI"],
          ["슈퍼스타 총출동 해리스 유세전에 트럼프 일당백 맞불", "https://youtu.be/AiuN53gne1Q"]
        ] },
      { n: "씬속뉴스", mode: "memo",
        about: "연합뉴스TV의 비정기적 유튜브용 콘텐츠로, 대한민국 국민과 관련된 국내외 사회 이슈를 담은 짧은 콘텐츠입니다.",
        role: "영상 자료 조사 및 편집 담당 (컷편집·자막·BGM·SFX·VFX 등)\n· 썸네일 제작\n· 이슈 맥락에 맞는 자료 화면 서치 및 검증\n· 속도감 있는 컷편집과 직관적인 포인트 자막 디자인",
        fe: [
          { t: "\"살려주셔서 감사합니다\"…폭염 속 그늘 알려주는 앱 실존", u: "https://youtu.be/5xniqgi8lD4", d: "" },
          { t: "사막의 자이툰부대·아덴만의 청해부대…그리고 다음은 호르무즈?", u: "https://youtu.be/AA_9UWhLVAo", d: "" },
          { t: "민원에 멈췄던 산타버스 다시 달린다 \"안전 강화해 운행 재개\"", u: "https://youtu.be/C2RFnbUo_OQ", d: "" }
        ],   // 대표작(최대 3개)
        items: [
          ["축구대표팀 병역특례 논란에 시민들 생각은?｜“이해하지만 오만하지 않았으면” 군필자들 ‘부글부글’…손흥민·이강인은 달랐는데", "https://youtu.be/XBj3PuxJHB4"],
          ["\"경찰 믿을 시간에 경찰 대응법이나 알아두자\"…'제주 실종 사건'에 공분, '경찰 못 믿는 시민들", "https://youtu.be/oqgKok79JPo"],
          ["\"홍명보 입장거부에 살해 협박\"까지...도넘은 팬심", "https://youtu.be/jz2Ke2MER6w"],
          ["모기를 없애려고 모기를 푼다?…구글의 ‘사회 대실험’ 우리나라도ㅠㅠ", "https://youtu.be/nuGtX0gPjAk"],
          ["여기서 이러시면 안 됩니다…’번따 성지’된 교보문고·다이소", "https://youtu.be/nc9yrlOQkZs"],
          ["금메달 걸고 세계선수권 접수하러 간다…캐나다에서도 김도영 세리머니?", "https://youtu.be/T0GOW46gSU4"],
          ["3천년에 한 번 핀다는 우담바라…서울 조계사 인근에?!", "https://youtu.be/tN9HeiTIIaA"],
          ["미국 망명한다더니 일본 간 전한길?…\"이재명=000\" 원색 비난", "https://youtu.be/wFnkdWYvy3k"],
          ["이준석 \"내가 '동탄 미시룩'에 관심 보였다고?…허위사실 고소!\"", "https://youtu.be/F9o6STVNHxA"],
          ["국적 불명 '퓨전 한복' 입고 고궁나들이…\"전통 훼손 선 넘어\" vs \"한복의 대중화\"", "https://youtu.be/pXfSfxIN1Xg"],
          ["여기가 식물원이야 집이야…빌라에 '식물 빌런'이 나타났다?!", "https://youtu.be/a09lopb_1XE"],
          ["김건희, 영부인 최초 구속…'역대 영부인 굴곡사' 되짚기", "https://youtu.be/Ta-2FtQuo20"],
          ["해맑게 웃는 얼굴과 놓인 '팁박스'…소비자들은 \"절대 안 돼\"", "https://youtu.be/z5QyXUk5pBY"],
          ["콜드플레이 콘서트서 터진 '불륜 오피셜'…전 세계에 패러디 봇물", "https://youtu.be/yW0Y7Zo91bo"],
          ["미국이 이란에 떨어뜨릴 수도 있다는 '벙커버스터'…알기 쉽게 정리했습니다!", "https://youtu.be/Ri0TxyYFFow"],
          ["정국·지민·뷔·RM 전역 현장 모음.zip...BTS 완전체 첫 무대는?!", "https://youtu.be/5VPPu0apdC8"],
          ["여성 혐오·계엄 희화화…대학 축제 메뉴판 논란에 '시끌'", "https://youtu.be/aSYy1y2iAqI"],
          ["지리산에서 \"헉 곰이다!\" 냅다 도망치지 말고 앞으로는 '이렇게'", "https://youtu.be/JUcO6Llrb9c"],
          ["군 간부·교도관에 이어 '이재명 캠프' 사칭까지…진화하는 '노쇼' 사기", "https://youtu.be/t8Cbg0HlyIE"],
          ["'새 교황' 레오 14세 둘째 형이 들려주는 동생 이야기…60년 전 동네 주민의 소름 돋는 예언", "https://youtu.be/sxxfhOkU0wQ"],
          ["이 책도 읽었다고?! 문형배 전 헌법재판관 독서 목록 화제", "https://youtu.be/BUXpbbdDJps"],
          ["\"어머, 이것들이 다 뭐람\"…'SKT 해킹' 이후 통신비를 아꼈다?!", "https://youtu.be/MR5JUB7dxHA"],
          ["\"현재 일본이 1위\" 콜드플레이 공연 가서 '한일전' 치르고온 한국 관객들?!", "https://youtu.be/qvtcqSSIUUU"],
          ["헌재 대신 홈피 몰려간 尹 지지자들 '게시글 도배'…'빠른 손절' 움직임도?!", "https://youtu.be/Nb_xdx8qRno"],
          ["백종원이 소스 뿌린 농약통, 안쪽 닦아보니 누런 게…산불 현장 달려가 '참회' 중?", "https://youtu.be/HefsKLskyFE"],
          ["산불 원인 두고 호마의식? 중국 간첩 소행?...음모론까지 '활활'", "https://youtu.be/B8tkXbVhwd8"],
          ["백종원, 이번엔 '까만 통닭' 논란?…\"이것은 두루마리 휴지인가, 영수증인가\"", "https://youtu.be/q745j2PdeDc"],
          ["바람 잘 날 없는 백종원, 이번엔 '농약통으로 주스 살포' 논란?!…갑론을박", "https://youtu.be/Qv6ZDIupqA0"],
          ["올해도 어김없이 등장한 '다케시마 카레'…\"이런다고 독도가 일본 땅 되나\"", "https://youtu.be/ptgcem3q1xQ"],
          ["\"CIA 신고해야\" 외치는 유튜버에…이승환 \"미국 입국 문제없었다\" 대응", "https://youtu.be/0BDswLbydLQ"],
          ["아이유·유재석이 '대역죄인'?…온라인에 퍼진 '빨갱이 명단' 논란", "https://youtu.be/hVviVOIWiVg"],
          ["'반칙논란' 린샤오쥔, 박지원과 훈훈한 인터뷰…다른 선수는 '적반하장'", "https://youtu.be/Rwf0O6UxuPM"],
          ["이륙 전 뉴욕행 美비행기 날개서 불꽃 '펑'…또또또 항공기 사고", "https://youtu.be/f5zd-91qs40"],
          ["계엄 뒤 美정찰기 한반도서 '의미심장' 비행…北 감시냐, 한국군 감시냐", "https://youtu.be/dOKqrSMJq1w"]
        ] },
      { n: "잠못세(연유티)", mode: "memo",
        about: "연합뉴스TV의 비정기적 유튜브용 콘텐츠로, 해외의 재미있는 이슈를 담은 짧은 콘텐츠입니다.",
        role: "기획부터 편집까지 전 과정 참여\n· 썸네일 제작\n· 소재 선별 및 팩트 기반 자료 조사\n· 기승전결 구성안 작성 및 몰입형 편집",
        fe: [
          { t: "\"돌멩이들 오랜만이야~\" 4개월 만에 돌아온 푸바오", u: "https://youtu.be/Y9iaUAZCytE", d: "" },
          { t: "대형 야생 흑곰 쫓아낸 용맹하고 귀여운 포메라니안", u: "https://youtu.be/q_ioTC6v7ko", d: "" },
          { t: "벌떼에 둘러싸인 아이 구한 '오토바이 히어로'", u: "https://youtu.be/sq4lwO52Pdk", d: "" }
        ],   // 대표작(최대 3개)
        items: [
          ["갈비뼈 드러난 어미 개…4천m 정상서 극적 구조", "https://youtu.be/CbQhdQ1n4kQ"],
          ["'하체'만 딸려가다 '쿵'…에스컬레이터 아찔 사고", "https://youtu.be/gp3UmFtsIFA"],
          ["음식값 바닥에 '툭'…그대로 되갚아준 종업원", "https://youtu.be/xztdDzQCi3Q"],
          ["마실 나가듯 암벽 오르더니…80m 절벽에 고립", "https://youtu.be/YbeL_Pb00RI"],
          ["60초 동안 줄넘기 496회…'12세' 학생들, 세계 신기록 세웠다!", "https://youtu.be/YwIE-aG4omg"],
          ["기차에 치였는데 '멀쩡'…신의 은총 받는 소?", "https://youtu.be/c5dDtXd3pfk"],
          ["하늘로 곤두선 머리카락…낙뢰 전조증상?!", "https://youtu.be/qbcM9GGLj8s"],
          ["메시 등번호 단 강아지들, 거리 명물 됐다개", "https://youtu.be/zb6OHJJq2LQ"],
          ["30분간 자판기 턴 절도범 “CCTV는 알고 있다”", "https://youtu.be/P1HW147ZixA"],
          ["“중국인 안 씻어서 냄새나” 조롱 말레이시아인 ‘사죄 엔딩’", "https://youtu.be/JZzS6htibC4"],
          ["‘인증샷’ 욕심에 멸종위기 바다거북 붙잡고…", "https://youtu.be/XCnNNq9Uy0U"],
          ["1톤 넘는 '괴물 호박' 탄생…역대 최고 기록 봤더니", "https://youtu.be/Ae5xZJIOgIE"],
          ["자연이 막는 결혼?!…폭포 위 청혼하다 ‘미끌", "https://youtu.be/NqNcScgXZ78"],
          ["\"잠시 검문 있겠습니다\"…원숭이 검사원이 고른 건?", "https://youtu.be/sx6Xeg6lpIo"],
          ["하늘이 부른 소년?…연에 매달린 채 '두둥실'", "https://youtu.be/Q9_gN42z-EQ"],
          ["달리는 택시서 몸 던진 여성…진짜 '이것' 때문이라고?", "https://youtu.be/YhOEEkik02g"],
          ["던지고 구르고 역주행까지…영화같은 추격전의 결말은?", "https://youtu.be/sAK-FTV4z7o"],
          ["자유를 찾아 탈출한 얼룩말..여기저기 출몰하더니 '인기 밈' 등극", "https://youtu.be/AeNoc16xiz0"],
          ["개념도 떨어뜨렸나? 국립공원 바위 떨어뜨린 남성 결국", "https://youtu.be/Gxd_dFtBzL0"],
          ["※킥라니 아님 주의※ 스쿠터 타는 소 봤어?", "https://youtu.be/nYy8ux0ydlU"],
          ["하늘에서 크레인이 '뚝' 바로 아래 사람이?!!!", "https://youtu.be/eADSw_5qbQc"],
          ["당나귀 채찍질하는 조련사에 '주먹 응징'…그 끝은 추방?", "https://youtu.be/8DJ77OXc7HA"],
          ["벽 뚫고 도로 한복판에 '쾅'…지나가던 트럭은 날벼락", "https://youtu.be/0rr4_UTyn2A"],
          ["3층 창문서 아슬아슬하게…불길 커지자 뛰어내린 소년", "https://youtu.be/CvR8PdFD2YM"],
          ["연기나더니 폭탄 터지듯 '펑'…원인은 또 '그것'?", "https://youtu.be/LW8FLajducc"],
          ["3,500만 중국 먹방 女 스트리머, 알고 보니 여장남자?", "https://youtu.be/jluKj-jhgHw"],
          ["홍콩항공, 비행 중 선반에서 불…원인은 또 보조 배터리?", "https://youtu.be/6wn1NCNCSKo"],
          ["막대기로 바위틈 찔렀다가…큰일 날 뻔한 다이버, 왜?", "https://youtu.be/6wZu7Iwe_CU"],
          ["\"제발 일어나 봐 친구야…\" 25년 지기 곁 지킨 코끼리", "https://youtu.be/nTS5qSUdynA"],
          ["'해리포터 불의 잔'이 현실로?…맨홀에서 치솟은 녹색 불꽃", "https://youtu.be/n-_UFam8MkE"],
          ["클릭·좋아요에 눈 멀어 보호종 아기 '웜뱃' 빼앗은 인플루언서", "https://youtu.be/NMiH8qrUNBw"],
          ["갈색 거품 속으로 '풍덩'…알고 보니 박테리아 천국?", "https://youtu.be/fkKmPqLKPyw"],
          ["\"이륙 못해\" \"나 태워 가\"…공항 활주로 난입한 승객", "https://youtu.be/OdsBpeJOIKA"],
          ["지나가자마자 '쿵' 쓰러진 나무…간발의 차로 살아남은 사람들", "https://youtu.be/tk7sZY5mifg"],
          ["고층 빌딩 청소하다 '대롱대롱'…강풍에 발생한 아찔 사고", "https://youtu.be/Ia-LpoBcPhw"],
          ["\"넌 쓰러져 난 훔칠게\"…연기력 폭발 강아지 강도단", "https://youtu.be/VKhiY8cUMII"],
          ["'충돌 직전 순간' 여객기 조종사 '식겁' 급하게 다시 이륙한 이유는?", "https://youtu.be/hJRS0200vnk"],
          ["\"서부 영화 속 한 장면인 줄\"… 말 타고 마약범 잡은 경찰", "https://youtu.be/zfb9FLzYqW0"],
          ["\"어쩌면 사상 최초 관찰\"…대낮에 만난 '검은 악마 물고기'", "https://youtu.be/nkzE73-kqfM"],
          ["\"완전 럭키비키잖아\" 행운의 상징 알비노 사슴 목격", "https://youtu.be/7cklgC0Btr4"],
          ["힘 없이 내려 오다 '쾅'…미국 F-35 전투기 추락 사고", "https://youtu.be/tTQzKZyT8Yc"],
          ["재벌의 '세뱃돈 제공' 소식에 군중 몰려 압사 사고 발생", "https://youtu.be/iaygU1qfMWQ"],
          ["가게에서 나오자 '습격' 빼앗겨버린 복권 당첨금", "https://youtu.be/kDd4ZX10o64"],
          ["꽁꽁 언 호수에 빠진 반려견에 망설임 없이 뛰어든 견주", "https://youtu.be/mvqaV39MFuM"],
          ["바지 사 입었을 뿐인데…'보라돌이' 된 사연은?!", "https://youtu.be/J0vdOJV8Cls"],
          ["현관문에 그대로 꽂힌 차..사고 원인은?", "https://youtu.be/SloKS7sxknw"],
          ["주유기 '쿵' 불나자 튀어버린 양심불량자 찾습니다", "https://youtu.be/toDAgGVNq4M"],
          ["몸에 불 붙었는데..섬뜩한 웃음소리가?", "https://youtu.be/uyV3diiWKKc"],
          ["\"깜빡하고 안 샀어\" 친구에서 원수로", "https://youtu.be/lSahLk6TOi0"]
        ] },
      { n: "학교", mode: "cards",
        about: "방송영상학과 재학 중 기획·연출·촬영·편집을 경험한 드라마, 다큐멘터리, 웹예능, 라이브커머스, 생방송 프로젝트입니다.",
        role: "프로젝트별 연출·촬영·편집 참여",
        fe: [],
        items: [
          {"t": "동서대 방구석 퀴즈쇼", "u": "https://youtu.be/COjON66Hn_Y", "role": "출연·기획, 촬영(개인 컷), 편집", "d": "2020 · 15분 32초 · 코로나로 만나기 어려운 시기, 줌으로 즐기는 토크쇼+오락예능에 코로나 경각심 광고를 더한 1인미디어 제작물", "th": ""},
          {"t": "경청하다", "u": "https://youtu.be/iLdHgiQpuzw", "role": "작가, 조연출(현장 촬영본 정리·현장 관리), 편집(색보정·컷 편집)", "d": "2021 · 10분 9초 · 소통이 단절된 사람들이 차를 마시며 서로의 이야기를 나누고 위안을 얻는 드라마", "th": ""},
          {"t": "별다방", "u": "http://portal.moca.or.kr/2022-스튜디오생방송-별다방/", "role": "로고·인트로/엔딩 제작, 삽입 영상 컷편집·색보정, 자막", "d": "2022 · 20분 · 복고풍 컨셉에 여행을 주제로 음악과 사연을 담은 스튜디오 생방송", "th": ""},
          {"t": "윤미당", "u": "http://portal.moca.or.kr/라이브-커머스-제작-1본부-윤미당/", "role": "홍보용 영상·중간 삽입 영상, 가격표·팸플릿 제작, 라이브 음향 확인", "d": "2022 · 46분 22초 · 부산 떡집 ‘윤미당’의 3종 설기를 소개한 네이버쇼핑라이브 라이브커머스", "th": ""},
          {"t": "덕후멘터리", "u": "https://portal.moca.or.kr/%EB%8D%95%ED%9B%84%EB%A9%98%ED%84%B0%EB%A6%AC/", "role": "촬영, 편집 보조, 출연", "d": "2022 · 11분 53초 · 좋아하는 것이 명확하지 않은 고민을 덕후들과 이야기하며 풀어가는 다큐멘터리", "th": ""},
          {"t": "우리 친해요", "u": "https://youtu.be/eFOrzp-VQjw", "role": "출연·기획, 편집", "d": "2021 · 9분 20초 · 방송국원 3명이 MBTI 검사 후 서로 얼마나 잘 맞는지 알아보는 예능오락 프로그램", "th": ""},
          {"t": "가격대별로 둘러보는 해운대 관광지", "u": "https://youtu.be/QUC_MaD8X8w", "role": "현장 관리, 기획 보조, 편집(색보정·지도 제작·컷편집), 촬영 보조", "d": "2024 · 4분 27초 · 외화 더빙 콘셉트로 해운대 관광지를 비용별로 소개한 지역 콘텐츠", "th": ""},
          {"t": "어쩌면 이 시대의 마지막 주례사", "u": "https://youtu.be/HZj8iQO9iWg", "role": "편집", "d": "2024 · 8분 57초 · 주례사가 결혼식을 준비하고 진행하는 과정을 통해 혼인율이 줄어드는 시대에 주례의 가치를 묻는 다큐멘터리", "th": ""},
          {"t": "보이스피싱 예방 공모전 UCC", "u": "https://www.youtube.com/watch?v=x8c3vK5UKsg", "role": "편집(일러스트 제작)", "d": "2022 · 2분 26초 · 대출 사칭 보이스피싱 수법과 예방법을 알려 경각심을 세우는 영상", "th": ""},
          {"t": "2030 부산세계박람회 유치 UCC", "u": "https://www.youtube.com/watch?v=DrI3gL8zd2A", "role": "음향 보조, 조연출(현장 영상본 정리·현장 관리), 편집(색보정·컷편집 보조)", "d": "2022 · 3분 · 도서관에서 포스트잇으로 시작된 대화로 2030 부산세계박람회를 소개하는 영상 · 제작: 박예린, 송미화, 김민지, 이예빈", "th": ""},
          {"t": "저작권 미로 - 콘텐츠 제작자를 위한 저작권 안내서", "u": "https://youtu.be/NYCNEhkTWp8", "role": "편집, 기획", "d": "2024.01 · 6분 8초 · 저작권이 무엇인지, 침해하면 어떤 처벌을 받는지, 저작권에 위배되지 않는 사이트를 안내한 영상(위즈덤 아고라 인턴 활동)", "th": ""},
          {"t": "조별 과제? 이렇게만 하자!", "u": "https://youtu.be/UuEhC39qq_o", "role": "편집, 기획", "d": "2023.12 · 7분 26초 · 막막한 조별과제를 어떻게 해야 할지 알려주는 팁 영상(위즈덤 아고라 인턴 활동)", "th": ""},
          {"t": "고등학생 인턴들의 솔직, 담백한 위즈덤 아고라 인터뷰", "u": "https://youtu.be/cCbUe4rtFWE", "role": "편집, 기획, 인터뷰", "d": "2023.11 · 7분 7초 · 기자·마케터·일러스트레이터로 활동 중인 학생들의 위즈덤 아고라 활동 이야기", "th": ""},
          {"t": "세계의 입시 현장", "u": "https://youtu.be/qQTVrGMQfY8", "role": "편집, 기획, 인터뷰", "d": "2023.10 · 7분 26초 · 호주·미국·중국·대한민국 등 전 세계의 입시 제도를 알아보는 영상(위즈덤 아고라 인턴 활동)", "th": ""},
          {"t": "假, 순우리말", "u": "https://youtu.be/U7qrKnXQg14", "role": "편집, 기획", "d": "2023.09 · 4분 8초 · 한글날을 맞아 순우리말과 외래어를 구분해 보는 영상(위즈덤 아고라 인턴 활동)", "th": ""}
        ] },
    ] },
    { n: "카드뉴스", f: [
      { n: "카드뉴스", mode: "cards", fe: [], items: [
        {
          "t": "[수상자 인터뷰] 2030부산세계박람회 유치 UCC 공모전",
          "u": "https://blog.naver.com/yedio/223137527369",
          "role": "기획 · 카드뉴스 제작",
          "d": "링커리어 콘텐츠 에디터 활동 카드뉴스",
          "th": "https://postfiles.pstatic.net/MjAyMzA2MjRfMTMw/MDAxNjg3NTc4ODk1NDM0.G1fqHZRKuS1eJbKDE1tq8e6GHkbtUfejMFaRRL-kGrwg.vUPJoVcUQHGbAy_ABa1_y1FzMEz4Iu48GhMaN2ph4Esg.JPEG.yerin_video/%EA%B3%B5%EB%AA%A8%EC%A0%84_%EC%9D%B8%ED%84%B0%EB%B7%B0-01.jpg?type=w773"
        },
        {
          "t": "[자격증] 영상 관련 직업을 꿈꾼다면 어떤 자격증을? 영상 관련 자격증 .ZIP",
          "u": "https://blog.naver.com/yedio/223125250025",
          "role": "기획 · 카드뉴스 제작",
          "d": "링커리어 콘텐츠 에디터 활동 카드뉴스",
          "th": "https://postfiles.pstatic.net/MjAyMzA2MDlfNjkg/MDAxNjg2MzAwNzU2MTcx.pnqJMDWaNau3cUaFkWxu9qh0qsEbOw0pjuYvb2YjD0Ig.weBbvBRR5gwXt0U0Sk_8xOldGrCt0RY-Gtd9JwZXKLsg.JPEG.yerin_video/%EC%98%81%EC%83%81%EC%9E%90%EA%B2%A9%EC%A6%9D-01.jpg?type=w773"
        },
        {
          "t": "[하나은행] 은행 인턴이 궁금하다면 여기로! 금융권 인턴을 꿈꾸는 사람들을 위한 인터뷰",
          "u": "https://blog.naver.com/yedio/223118723807",
          "role": "기획 · 인터뷰 · 카드뉴스 제작",
          "d": "링커리어 콘텐츠 에디터 활동 카드뉴스",
          "th": "https://postfiles.pstatic.net/MjAyMzA2MDJfNjYg/MDAxNjg1Njk4ODQzODgy.kihl1BUaXDqjnRNuz0xZ5GSdWShWOihSn1qpNPL_EfQg.0_fUsHXbpLQpOXGK7m-iALiCZ9lZTUa-VcsNzyLtgQIg.PNG.yerin_video/%ED%95%98%EB%82%98%EC%9D%80%ED%96%89-01.png?type=w773"
        },
        {
          "t": "[비주얼앤위트] 새로운 영상을 창출하는 기업, 비주얼앤위트",
          "u": "https://blog.naver.com/yedio/223106541689",
          "role": "기획 · 카드뉴스 제작",
          "d": "링커리어 콘텐츠 에디터 활동 카드뉴스",
          "th": "https://postfiles.pstatic.net/MjAyMzA1MTlfMjkw/MDAxNjg0NDg0OTIyMTQ5.o-Kg4QCNhNIb0xDLbXvU_EDXIwpx68MWKG_NBNSdfNUg.wwrPs6efmFn6AwMNbghO6YDbX1Gqn4kozu39i5LtuVwg.JPEG.yerin_video/%EB%B9%84%EC%A3%BC%EC%96%BC%EC%95%A4%EC%9C%84%ED%8A%B8-01.jpg?type=w773"
        },
        {
          "t": "[당류저감 공모전] \"닥치는대로 시작하자\" 당류 줄이기 영상 공모전 최우수상 인터뷰",
          "u": "https://blog.naver.com/yedio/223100415192",
          "role": "기획 · 인터뷰 · 카드뉴스 제작",
          "d": "링커리어 콘텐츠 에디터 활동 카드뉴스",
          "th": "https://postfiles.pstatic.net/MjAyMzA1MTJfODIg/MDAxNjgzODgwOTAxMDcx.P0bQTJszhAQzbIYjU0S-8rmkQJ03Gug_2apWSovfp5sg.LwYmBcfyvRx276c17ny8ynzkZh-girLRpojjGV22hIwg.JPEG.yerin_video/%EB%A7%81%EC%BB%A4%EB%A6%AC%EC%96%B4_6%EC%A3%BC%EC%B0%A8-01.jpg?type=w773"
        },
        {
          "t": "[포트폴리오 제작] 매력적인 포트폴리오를 만드는 3가지 기준!",
          "u": "https://blog.naver.com/yedio/223088483236",
          "role": "기획 · 카드뉴스 제작",
          "d": "링커리어 콘텐츠 에디터 활동 카드뉴스",
          "th": "https://postfiles.pstatic.net/MjAyMzA1MTJfNDYg/MDAxNjgzODgxMDQ2NzU1.LfqLp4F7nijBqJdNBSgNc78ycQynsyGeEu2QjRYq4t4g.Ay1zTBR6StBq6t1T5XSqCEGPwQYsHLZJ58HKsrk-M50g.JPEG.yerin_video/001.jpg?type=w773"
        },
        {
          "t": "[지방시대 대학생 서포터즈] 면접 없는 대외활동! 정치 관련 직업을 꿈꾼다면 여기로!",
          "u": "https://blog.naver.com/yedio/223081442023",
          "role": "기획 · 카드뉴스 제작",
          "d": "링커리어 콘텐츠 에디터 활동 카드뉴스",
          "th": "https://postfiles.pstatic.net/MjAyMzA1MTJfMzMg/MDAxNjgzODgxMDc4NDI3.2Se-4e8KalTGAQbzitvbei45M95q1y__Kdfn-lR8IlUg.oZymBpwGzxdHMMxEhNfAz5U4xHvQD9MQmi4-JFOKSeEg.PNG.yerin_video/1.png?type=w773"
        },
        {
          "t": "[대학생 메일 꿀팁] 빌넣메일부터 성적 정정까지, 교수님께 메일 보낼 땐 이렇게!",
          "u": "https://blog.naver.com/yedio/223068089375",
          "role": "기획 · 카드뉴스 제작",
          "d": "링커리어 콘텐츠 에디터 활동 카드뉴스",
          "th": "https://postfiles.pstatic.net/MjAyMzA1MTJfMTgz/MDAxNjgzODgxMTEwODI0.RZQZCowsj9cd6DSXnux0T5_V4hkf-Yi8L1dZUqNdwrQg.d6outQfG9bKu7bmIePNnu4OZmkh6esnynwSZO_I8TEMg.JPEG.yerin_video/%EA%B5%90%EC%88%98%EB%8B%98%EA%BB%98_%EB%A9%94%EC%9D%BC%EB%B3%B4%EB%82%B4%EA%B8%B0-01.jpg?type=w773"
        }
      ] },
    ] },
    ] },
    { n: "자막 디자인", f: [
      { n: "자막 디자인", mode: "cards", fe: [], items: [] },
    ] },
  ]
};
