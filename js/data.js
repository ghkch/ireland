/**
 * 아일랜드 인문·음악·야경 여행 블로그 데이터 모듈
 * - 실제 여행 사진 49장 + 영상 1편 메타데이터
 * - 사진 기반 도출 여행 취향 DNA 프로필
 * - 미방문 아일랜드 추천 여행지 6곳 (웹 검색 기반 검증 이미지 포함)
 */

window.IRELAND_DATA = {
  tasteProfile: {
    personaTitle: "역사·문학·음악·산책으로 읽는 아일랜드",
    personaSummary:
      "아일랜드는 중세 성당과 근현대사 유적, 오래된 대학 도서관과 미술관, 현지 전통 음악이 연주되는 펍, 그리고 비와 안개가 어울리는 도심·해안 산책로가 공존하는 여행지입니다.",
    traits: [
      {
        id: "history",
        label: "역사와 유산 (History & Heritage)",
        percent: 35,
        color: "#1B6B50",
        evidence: "크라이스트 처치, 더블리니아 바이킹 전시, 킬메인엄 감옥, 1916 독립선언문, 대기근 추모 동상",
        sampleImg: "assets/media/ireland_37.jpg"
      },
      {
        id: "literature",
        label: "문학·예술 (Literature & Fine Art)",
        percent: 25,
        color: "#2C5E8A",
        evidence: "트리니티 칼리지 롱룸 & 켈스의 서, 조너선 스위프트 묘비, 국립 미술관 카라바조·페르메이르",
        sampleImg: "assets/media/ireland_28.jpg"
      },
      {
        id: "music",
        label: "전통 음악 & 펍 (Trad Music & Pubs)",
        percent: 25,
        color: "#C88A2E",
        evidence: "오도노휴스 펍 라이브 세션, 1198년 설립 브레이즌 헤드, 시네이드 오코너·크랜베리스 전시",
        sampleImg: "assets/media/ireland_45.jpg"
      },
      {
        id: "atmosphere",
        label: "도심·야경 산책 (Urban & Night Walks)",
        percent: 15,
        color: "#6B4E71",
        evidence: "리피강 야경과 범선, 그래프턴 스트리트, 겨울 마켓, 세인트 스티븐스 그린 공원",
        sampleImg: "assets/media/ireland_48.jpg"
      }
    ]
  },

  heroSlides: [
    {
      src: "assets/media/ireland_28.jpg",
      title: "트리니티 칼리지 롱룸 (Long Room)",
      caption: "20만 권의 고서와 가이아 지구본이 만들어낸 압도적인 지성의 공간"
    },
    {
      src: "assets/media/ireland_48.jpg",
      title: "리피강 야경과 새뮤얼 베케트 다리",
      caption: "하프 모양의 다리와 지니 존스턴 범선이 물결에 비치던 더블린의 밤"
    },
    {
      src: "assets/media/ireland_04.jpg",
      title: "크리스마스 불빛의 템플 바",
      caption: "겨울 더블린의 차가운 공기를 데워주던 붉은 외관과 캐럴 불빛"
    },
    {
      src: "assets/media/ireland_05.jpg",
      title: "크라이스트 처치 대성당",
      caption: "천 년의 석조 아치 아래 더블린의 중세가 그대로 숨 쉬는 풍경"
    },
    {
      src: "assets/media/ireland_45.jpg",
      title: "아일랜드 최고령 펍, 더 브레이즌 헤드",
      caption: "1198년부터 이어져 온 펍의 온기와 흑맥주 한 잔의 여유"
    }
  ],

  dublinChapters: [
    {
      number: "01",
      tag: "역사·성당",
      title: "천 년의 돌담과 바이킹의 기억",
      subtitle: "크라이스트 처치 대성당 · 더블리니아 · 성 패트릭 대성당",
      cover: "assets/media/ireland_05.jpg",
      body: "더블린의 첫인상은 묵직한 회색 석조 건축이 품은 시간의 깊이였습니다. 크라이스트 처치 대성당의 중세 아치 다리를 건너 더블리니아에서 바이킹 정착민의 흔적을 마주하고, 지하 납골당의 기묘한 '고양이와 쥐' 미라를 지나 성 패트릭 대성당에 다다랐을 때, 화려한 스테인드글라스 아래 잠든 『걸리버 여행기』의 작가 조너선 스위프트의 묘비 앞에서 한참을 머물렀습니다."
    },
    {
      number: "02",
      tag: "문학·예술",
      title: "고서의 향기와 거장의 빛",
      subtitle: "트리니티 칼리지 롱룸 · 켈스의 서 · 아일랜드 국립 미술관",
      cover: "assets/media/ireland_28.jpg",
      body: "아일랜드가 왜 문학과 예술의 나라인지 단번에 이해하게 된 하루였습니다. 켈스의 서의 정교한 세밀화와 롱룸의 끝없는 오크 서가, 아일랜드의 상징 브라이언 보루의 하프를 보고 난 뒤, 국립 미술관에서 마주한 카라바조의 『그리스도의 체포』와 페르메이르의 고요한 빛은 여행 전체를 관통하는 가장 우아한 기억으로 남았습니다."
    },
    {
      number: "03",
      tag: "독립의 서사",
      title: "자유를 향한 침묵의 울림",
      subtitle: "킬메인엄 감옥 · 1916 선언문 · 대기근 추모 동상",
      cover: "assets/media/ireland_37.jpg",
      body: "아름다운 엽서 같은 풍경 너머 아일랜드가 견뎌온 아픔을 마주한 시간. 킬메인엄 감옥 빅토리아 동관의 차가운 철제 계단과 1916년 부활절 봉기 지도자들이 마지막을 맞은 스톤브레이커스 야드, 그리고 밤의 리피강변에 서 있는 대기근 추모 동상은 이 도시가 지닌 단단한 자긍심의 뿌리를 들려주었습니다."
    },
    {
      number: "04",
      tag: "음악·야경",
      title: "피들 선율과 비 젖은 리피강의 밤",
      subtitle: "오도노휴스 라이브 세션 · 브레이즌 헤드 · 그래프턴 스트리트",
      cover: "assets/media/ireland_48.jpg",
      body: "해가 지면 더블린은 전혀 다른 온도로 살아납니다. 1198년 문을 연 브레이즌 헤드의 따뜻한 나무 복도와, 오도노휴스 펍 구석에서 기타·밴조·아코디언·피들이 즉흥으로 어우러지던 라이브 트래드 세션은 어떤 콘서트홀보다 진한 감동을 주었습니다. 비 내린 뒤 리피강 위로 번지던 초록빛 야경까지, 모든 순간이 영화의 한 장면 같았습니다."
    }
  ],

  memories: [
    { id: 1, src: "assets/media/ireland_01.jpg", category: "music", location: "더블린 음악 박물관", title: "시네이드 오코너 전시", caption: "아일랜드 현대 음악의 강렬한 목소리, 시네이드 오코너를 기리는 전시 공간." },
    { id: 2, src: "assets/media/ireland_02.jpg", category: "music", location: "더블린 음악 박물관", title: "더 크랜베리스 전시", caption: "리머릭 출신 전설적 밴드 더 크랜베리스의 발자취를 담은 아카이브." },
    { id: 3, src: "assets/media/ireland_03.jpg", category: "urban", location: "서퍽 스트리트", title: "몰리 말론 동상", caption: "더블린의 비공식 국가 'Molly Malone'의 주인공을 만나며 시작한 도심 산책." },
    { id: 4, src: "assets/media/ireland_04.jpg", category: "music", location: "템플 바", title: "크리스마스의 더 템플 바", caption: "겨울 장식과 붉은 외관이 어우러져 여행자의 마음을 단번에 사로잡는 템플 바." },
    { id: 5, src: "assets/media/ireland_05.jpg", category: "history", location: "크라이스트 처치 대성당", title: "천 년 역사의 중세 석조 외관", caption: "1030년경 세워진 더블린에서 가장 오래된 대성당의 웅장한 자태." },
    { id: 6, src: "assets/media/ireland_06.jpg", category: "history", location: "크라이스트 처치 대성당", title: "성 라우렌스 오툴의 심장 유물함", caption: "더블린 수호성인의 유물이 보존된 중세 석조 벽감." },
    { id: 7, src: "assets/media/ireland_07.jpg", category: "history", location: "크라이스트 처치 지하 납골당", title: "지하 납골당의 고대 조각상", caption: "12세기 석조 아치 아래 시간이 멈춘 듯한 크립트 전시." },
    { id: 8, src: "assets/media/ireland_08.jpg", category: "history", location: "크라이스트 처치 지하 납골당", title: "고양이와 쥐 미라 (The Cat and the Rat)", caption: "파이프 오르간 속에서 발견된 더블린의 유명한 기묘한 유물." },
    { id: 9, src: "assets/media/ireland_09.jpg", category: "history", location: "크라이스트 처치 대성당", title: "성당 내부 역사 비문", caption: "수백 년의 세월이 새겨진 석판과 기념 명판." },
    { id: 10, src: "assets/media/ireland_10.jpg", category: "history", location: "크라이스트 처치 & 더블리니아", title: "중세 석조 아치 다리", caption: "대성당과 더블리니아 박물관을 잇는 고풍스러운 하늘 다리." },
    { id: 11, src: "assets/media/ireland_11.jpg", category: "history", location: "더블리니아", title: "바이킹 롱쉽 재현 전시", caption: "더블린의 기원이 된 바이킹 정착민들의 항해와 생활상." },
    { id: 12, src: "assets/media/ireland_12.jpg", category: "history", location: "더블리니아", title: "바이킹 시대의 일상", caption: "전사뿐만 아니라 교역과 장인 정신으로 도시를 일군 바이킹들의 이야기." },
    { id: 13, src: "assets/media/ireland_13.jpg", category: "history", location: "더블리니아", title: "중세 더블린 항구 디오라마", caption: "교역선과 부두 노동자들의 모습을 생생하게 복원한 중세 전시." },
    { id: 14, src: "assets/media/ireland_14.jpg", category: "history", location: "성 패트릭 대성당", title: "성 패트릭 대성당 본당", caption: "하늘로 치솟은 고딕 아치와 장엄한 파이프 오르간이 어우러진 공간." },
    { id: 15, src: "assets/media/ireland_15.jpg", category: "literature", location: "성 패트릭 대성당", title: "푸른빛과 붉은빛 스테인드글라스", caption: "흐린 아일랜드 하늘빛마저 보석처럼 투과시키는 스테인드글라스." },
    { id: 16, src: "assets/media/ireland_16.jpg", category: "history", location: "성 패트릭 대성당", title: "보일 가문 기념 제단", caption: "17세기 화려한 채색 조각이 돋보이는 대성당의 대표 기념비." },
    { id: 17, src: "assets/media/ireland_17.jpg", category: "literature", location: "성 패트릭 대성당", title: "조너선 스위프트 흉상과 유품", caption: "『걸리버 여행기』의 저자이자 이 성당의 주임 사제였던 스위프트의 흔적." },
    { id: 18, src: "assets/media/ireland_18.jpg", category: "literature", location: "성 패트릭 대성당", title: "스위프트와 스텔라의 묘비 명판", caption: "화려한 빅토리아 타일 바닥 위에 나란히 새겨진 스위프트와 에스더 존슨의 이름." },
    { id: 19, src: "assets/media/ireland_19.jpg", category: "history", location: "성 패트릭 대성당", title: "성 패트릭 대성당 외관", caption: "아일랜드 최대 규모 성당의 웅장한 서쪽 파사드." },
    { id: 20, src: "assets/media/ireland_20.jpg", category: "urban", location: "더블린 크리스마스 마켓", title: "겨울 마켓의 동화 같은 불빛", caption: "회전컵과 조명이 어우러져 겨울 더블린에 활기를 더하던 광장." },
    { id: 21, src: "assets/media/ireland_21.jpg", category: "urban", location: "더블린 크리스마스 마켓", title: "그릴 위 따뜻한 겨울 소시지", caption: "차가운 바람 속에서 여행자의 허기를 달래주던 노천 마켓의 온기." },
    { id: 22, src: "assets/media/ireland_22.jpg", category: "urban", location: "세인트 스티븐스 그린", title: "퓨실리어 아치와 비 갠 공원길", caption: "촉촉한 아스팔트와 초록 잔디가 어우러진 도심 속 쉼터." },
    { id: 23, src: "assets/media/ireland_23.jpg", category: "urban", location: "세인트 스티븐스 그린", title: "호숫가의 고요한 휴식", caption: "갈매기와 나뭇잎이 물 위에 내려앉은 고즈넉한 오후." },
    { id: 24, src: "assets/media/ireland_24.jpg", category: "urban", location: "그래프턴 스트리트", title: "비 오는 날의 그래프턴 스트리트", caption: "우산 행렬과 겨울 샹들리에 조명이 만들어낸 낭만적인 거리 풍경." },
    { id: 25, src: "assets/media/ireland_25.jpg", category: "music", location: "템플 바", title: "올리버 세인트 존 고가티 펍 야경", caption: "만국기와 조명 아래 밤늦도록 라이브 음악이 끊이지 않는 명소." },
    { id: 26, src: "assets/media/ireland_26.jpg", category: "literature", location: "트리니티 칼리지", title: "구체 속의 구체 (Sphere Within Sphere)", caption: "아르날도 포모도로의 청동 조각이 맑은 햇살에 빛나는 캠퍼스 광장." },
    { id: 27, src: "assets/media/ireland_27.jpg", category: "literature", location: "트리니티 칼리지", title: "켈스의 서 (Book of Kells) 전시", caption: "9세기 켈트 수도사들의 경이로운 채색 필사본 예술." },
    { id: 28, src: "assets/media/ireland_28.jpg", category: "literature", location: "트리니티 칼리지 롱룸", title: "롱룸 도서관과 가이아 지구본", caption: "아치형 목조 천장 아래 푸르게 떠 있는 지구 조형물과 고서의 장관." },
    { id: 29, src: "assets/media/ireland_29.jpg", category: "literature", location: "트리니티 칼리지 롱룸", title: "오크 서가와 사다리, 대리석 흉상", caption: "수백 년 지성이 쌓인 나무 서가와 고전 철학자들의 흉상." },
    { id: 30, src: "assets/media/ireland_30.jpg", category: "history", location: "트리니티 칼리지 롱룸", title: "1916년 아일랜드 공화국 선언문", caption: "부활절 봉기 당시 낭독된 아일랜드 독립의 역사적 원본 문서." },
    { id: 31, src: "assets/media/ireland_31.jpg", category: "literature", location: "트리니티 칼리지 롱룸", title: "희귀 고서적 아카이브", caption: "아일랜드 문학과 지성의 역사를 증명하는 고판본 전시." },
    { id: 32, src: "assets/media/ireland_32.jpg", category: "literature", location: "트리니티 칼리지 롱룸", title: "브라이언 보루의 하프", caption: "아일랜드 국장과 기네스 로고의 모델이 된 15세기 중세 하프." },
    { id: 33, src: "assets/media/ireland_33.jpg", category: "literature", location: "아일랜드 국립 미술관", title: "카라바조 『그리스도의 체포』", caption: "극적인 명암 대비(키아로스쿠로)로 숨을 멎게 만드는 바로크의 걸작." },
    { id: 34, src: "assets/media/ireland_34.jpg", category: "literature", location: "아일랜드 국립 미술관", title: "페르메이르 『편지를 쓰는 여인과 하녀』", caption: "창가로 스며드는 부드러운 북유럽의 빛을 완벽히 담아낸 명화." },
    { id: 35, src: "assets/media/ireland_35.jpg", category: "literature", location: "아일랜드 국립 미술관", title: "국립 미술관 그랜드 갤러리", caption: "에메랄드빛 벽면과 자연 채광이 회화를 더욱 돋보이게 하는 전시실." },
    { id: 36, src: "assets/media/ireland_36.jpg", category: "literature", location: "아일랜드 국립 미술관", title: "국립 미술관 클래식 외관", caption: "메리언 스퀘어 곁에서 누구나 무료로 거장을 만날 수 있는 예술의 전당." },
    { id: 37, src: "assets/media/ireland_37.jpg", category: "history", location: "킬메인엄 감옥", title: "빅토리아 동관 원형 채광천장", caption: "아일랜드 독립운동가들이 수감되었던 역사적 감옥의 웅장하면서도 서늘한 내부." },
    { id: 38, src: "assets/media/ireland_38.jpg", category: "history", location: "킬메인엄 감옥", title: "동관 철제 나선 계단", caption: "고요한 복도마다 아일랜드 근현대사의 숨결이 배어 있는 공간." },
    { id: 39, src: "assets/media/ireland_39.jpg", category: "history", location: "킬메인엄 감옥", title: "스톤브레이커스 야드 (처형장)", caption: "1916년 부활절 봉기 지도자들이 산화한 돌담 안뜰." },
    { id: 40, src: "assets/media/ireland_40.jpg", category: "history", location: "킬메인엄 감옥", title: "독립운동가 추모 명판", caption: "거친 석벽 위에 새겨진 자유를 향한 기억." },
    { id: 41, src: "assets/media/ireland_41.jpg", category: "music", location: "더 브레이즌 헤드", title: "아일랜드 최고령 펍의 실내", caption: "기네스 한 잔과 함께 현지인들의 웃음소리가 번지던 따뜻한 저녁." },
    { id: 42, src: "assets/media/ireland_42.jpg", category: "music", location: "더 브레이즌 헤드", title: "크리스마스 장식과 펍 다이닝", caption: "벽면 가득한 오래된 사진들과 반짝이는 전구 아래 나눈 식사." },
    { id: 43, src: "assets/media/ireland_43.jpg", category: "music", location: "더 브레이즌 헤드", title: "시간을 품은 나무 복도", caption: "수백 년의 발걸음이 닿은 좁고 정겨운 펍의 회랑." },
    { id: 44, src: "assets/media/ireland_44.jpg", category: "music", location: "더 브레이즌 헤드", title: "불빛 가득한 야외 코트야드", caption: "만국기와 붉은 천막 아래 낮부터 밤까지 활기가 흐르는 안뜰." },
    { id: 45, src: "assets/media/ireland_45.jpg", category: "music", location: "더 브레이즌 헤드", title: "1198년 설립 간판", caption: "Ireland's Oldest Pub — 800년 넘게 더블린을 지켜온 전설의 문패." },
    { id: 46, src: "assets/media/ireland_46.jpg", category: "urban", location: "리피강변 (Custom House Quay)", title: "대기근 추모 동상과 초록빛 야경", caption: "밤의 강물 위로 비치는 초록빛과 묵직한 역사의 조각상." },
    { id: 47, src: "assets/media/ireland_47.jpg", category: "urban", location: "리피강 산책로", title: "비 젖은 강변의 가로등", caption: "촉촉한 돌길 위로 길게 드리운 더블린 겨울밤의 여운." },
    { id: 48, src: "assets/media/ireland_48.jpg", category: "urban", location: "리피강 도클랜드", title: "지니 존스턴 범선과 새뮤얼 베케트 다리", caption: "아일랜드 이민사의 상징 범선과 현대적 하프 다리가 공존하는 최고의 야경." },
    { id: 49, src: "assets/media/ireland_49.jpg", category: "literature", location: "트리니티 칼리지", title: "맑은 하늘 아래 종탑(Campanile)", caption: "더블린에서 가장 눈부셨던 파란 하늘과 고풍스러운 대학 캠퍼스." }
  ],

  recommendedDestinations: [
    {
      id: "galway",
      nameKo: "골웨이",
      nameEn: "Galway",
      region: "서부 해안 (Wild Atlantic Way)",
      matchScore: 98,
      tags: ["전통 음악 수도", "보헤미안 예술", "서정적 항구"],
      image: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Galway_cathedral.jpg",
      tagline: "거리 예술과 전통 음악 세션이 활발한 서부 해안의 문화 도시",
      tasteReason: "라틴 쿼터의 보행자 거리를 중심으로 버스킹과 예술 축제가 연중 열리며, 밤에는 전통 아이리시 음악(Trad Session)을 즐길 수 있는 유서 깊은 펍이 밀집해 있습니다.",
      mustVisit: [
        "라틴 쿼터(Latin Quarter) & 퀘이 스트리트(Quay Street) 예술 골목 산책",
        "16세기 중세 성벽 유적 스패니시 아치(Spanish Arch)와 골웨이 시립 박물관",
        "코립강(River Corrib) 위의 웅장한 골웨이 대성당",
        "당일치기 연계: 코네마라 국립공원 & 카일모어 수도원"
      ],
      pubsAndFood: "전통 음악의 성지 '더 크레인 바(The Crane Bar)' 2층 세션과 미로 같은 아늑한 공간의 '티 너흐탄(Tigh Neachtain)'에서 신선한 골웨이 굴과 기네스를 꼭 즐겨보세요.",
      tips: "더블린 휴스턴역에서 기차로 약 2시간 20분. 주말 저녁에는 유명 펍 자리가 금방 차므로 오후 8시 이전에 입장하는 것을 추천합니다."
    },
    {
      id: "kilkenny",
      nameKo: "킬케니",
      nameEn: "Kilkenny",
      region: "동남부 (Ireland's Ancient East)",
      matchScore: 96,
      tags: ["중세 소도시", "13세기 펍", "석조 성채"],
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Kilkenny-castle.jpg/960px-Kilkenny-castle.jpg",
      tagline: "중세 석조 성과 수도원이 잘 보존된 동남부 역사 소도시",
      tasteReason: "노어강변의 12세기 성과 '메디벌 마일(Medieval Mile)' 구간을 따라 중세 건축물과 공예 문화를 도보로 둘러보기 좋습니다.",
      mustVisit: [
        "노어강(River Nore)을 내려다보는 12세기 킬케니 성(Kilkenny Castle)",
        "9세기 원형 탑에 올라 도시를 조망하는 성 카니스 대성당(St. Canice's Cathedral)",
        "중세 유물과 석조 유적이 이어지는 메디벌 마일 박물관",
        "아일랜드 수공예 디자인 센터(Kilkenny Design Centre)"
      ],
      pubsAndFood: "1324년 설립된 전설의 펍 '카이틀러스 인(Kyteler's Inn)'은 마녀 재판의 전설과 함께 매일 밤 라이브 음악과 정통 아이리시 스튜를 선보입니다.",
      tips: "더블린에서 기차로 1시간 30분 거리라 당일치기나 1박 2일 소도시 여행으로 가장 부담 없이 다녀올 수 있습니다."
    },
    {
      id: "cliffs-of-moher",
      nameKo: "모허 절벽 & 둘린",
      nameEn: "Cliffs of Moher",
      region: "서부 클레어 주",
      matchScore: 94,
      tags: ["대서양 대자연", "전통 포크 마을", "신화적 풍경"],
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Cliffs-Of-Moher-OBriens-From-South.JPG/960px-Cliffs-Of-Moher-OBriens-From-South.JPG",
      tagline: "214m 수직 대서양 절벽과 인근 전통 포크 음악 마을 둘린",
      tasteReason: "대서양을 따라 8km 이어지는 해안 절벽 트레일을 걸은 뒤, 차로 10분 거리의 둘린(Doolin) 마을에서 전통 음악 펍을 함께 방문하는 코스가 대표적입니다.",
      mustVisit: [
        "오브라이언 타워(O'Brien's Tower)에서 바라보는 8km 대서양 절벽 파노라마",
        "둘린(Doolin) 해안 트레일 워킹 코스",
        "달 표면 같은 석회암 지대 버런(The Burren)과 폴나브론 고인돌",
        "날씨 맑은 날 바다 건너 보이는 아란 제도(Aran Islands) 페리 연계"
      ],
      pubsAndFood: "둘린 마을의 '거스 오코너스 펍(Gus O'Connor's Pub)'과 '맥더모츠(McDermott's)'는 세계 각국 포크 연주자들이 찾아오는 아일랜드 전통 음악의 성지입니다.",
      tips: "오후 4시 이후 골든아워에 방문하면 대형 투어 버스가 빠져나가 훨씬 서정적인 석양과 바다 안개를 감상할 수 있습니다. 방풍 재킷은 필수입니다."
    },
    {
      id: "cork",
      nameKo: "코크 & 블라니 성",
      nameEn: "Cork & Blarney",
      region: "남부 먼스터 지방",
      matchScore: 93,
      tags: ["독립운동사", "미식 마켓", "중세 성채"],
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Blarney_Castle_Ireland.jpg/960px-Blarney_Castle_Ireland.jpg",
      tagline: "근현대사 유적과 18세기 실내 미식 시장이 공존하는 남부 중심 도시",
      tasteReason: "리강(River Lee) 위의 섬에 자리한 아일랜드 제2의 도시로, 잉글리시 마켓과 코크 시티 감옥, 근교의 블라니 성을 함께 둘러보기 좋습니다.",
      mustVisit: [
        "1788년 문을 연 아일랜드 최고의 실내 전통 시장 잉글리시 마켓(English Market)",
        "19세기 건축미와 독립운동 역사를 담은 코크 시티 감옥(Cork City Gaol)",
        "네오고딕 양식의 성 핀바르 대성당(St. Fin Barre's Cathedral)",
        "전설의 돌과 비밀 정원이 있는 중세 블라니 성(Blarney Castle)"
      ],
      pubsAndFood: "소박하지만 진정성 넘치는 전통 세션 펍 '더 신 에(The Sin É)'와 감각적인 라이브 베뉴 '코플란스(Coughlans)'를 추천합니다.",
      tips: "코크 시내에서 남쪽으로 30분만 내려가면 알록달록한 미식 항구 마을 킨세일(Kinsale)도 함께 둘러볼 수 있습니다."
    },
    {
      id: "killarney",
      nameKo: "킬라니 & 링 오브 케리",
      nameEn: "Killarney National Park",
      region: "남서부 케리 주",
      matchScore: 92,
      tags: ["안개 낀 호수", "중세 수도원", "낭만 로드트립"],
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Ladies_view.jpg/960px-Ladies_view.jpg",
      tagline: "호수와 중세 수도원 유적, 해안 드라이브 코스로 유명한 남서부 국립공원",
      tasteReason: "머크로스 수도원 유적과 러프 린 호수, 레이디스 뷰 전망대 등 아일랜드 남서부의 대표적인 자연 경관과 링 오브 케리 드라이브의 기점이 됩니다.",
      mustVisit: [
        "빅토리아 시대 저택 머크로스 하우스(Muckross House)와 15세기 머크로스 수도원 유적",
        "러프 린 호숫가의 15세기 요새 로스 성(Ross Castle)",
        "빅토리아 여왕이 반한 전망대 레이디스 뷰(Ladies View)와 토크 폭포",
        "179km 해안 절경 드라이브 코스 링 오브 케리(Ring of Kerry)"
      ],
      pubsAndFood: "피트(이탄) 벽난로가 타오르는 '더 대니 맨 펍(The Danny Mann Pub)'에서 따뜻한 아이리시 커피와 라이브 발라드 세션을 즐겨보세요.",
      tips: "링 오브 케리는 대형 투어 버스가 반시계 방향으로 돌기 때문에, 렌터카로 시계 방향으로 주행하면 한적하게 절경을 즐길 수 있습니다."
    },
    {
      id: "belfast",
      nameKo: "벨파스트 & 자이언츠 코즈웨이",
      nameEn: "Belfast & Giant's Causeway",
      region: "북아일랜드 앤트림 주",
      matchScore: 95,
      tags: ["근현대사 서사", "빅토리아 펍", "주상절리"],
      image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Causeway-code_poet-4.jpg/960px-Causeway-code_poet-4.jpg",
      tagline: "타이타닉 박물관과 근현대사 유적, 앤트림 해안의 주상절리",
      tasteReason: "타이타닉 벨파스트와 빅토리아 시대 건축물을 둘러본 뒤, 북부 해안 도로를 따라 유네스코 세계유산 자이언츠 코즈웨이와 던루스 성으로 이어지는 일정이 인기입니다.",
      mustVisit: [
        "타이타닉호가 건조된 조선소 자리에 세워진 타이타닉 벨파스트(Titanic Belfast)",
        "북아일랜드 근현대사를 생생히 듣는 블랙 캡(Black Cab) 정치 벽화 투어",
        "유네스코 세계유산 자이언츠 코즈웨이(Giant's Causeway) 4만 개 육각 주상절리",
        "절벽 끝 중세 유적 던루스 성(Dunluce Castle)과 다크 헤지스"
      ],
      pubsAndFood: "내셔널 트러스트가 보존하는 빅토리아 시대 걸작 펍 '더 크라운 리커 살룬(The Crown Liquor Saloon)'의 프라이빗 목조 스너그(Snug)에서 한 잔을 권합니다.",
      tips: "더블린 코놀리역에서 엔터프라이즈 열차로 약 2시간 10분이면 도착합니다. 북아일랜드는 영국 파운드(GBP)를 사용하므로 카드 결제가 편리합니다."
    }
  ]
};
