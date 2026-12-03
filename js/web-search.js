/**
 * 순수 JavaScript 실시간 웹 검색 및 맞춤형 여행지 블로그 생성 엔진
 * - 한국어/영어 Wikipedia API + Wikimedia Commons API를 병렬 호출하여
 *   사용자가 입력한 아일랜드 여행지의 최신 정보와 실제 웹 사진을 실시간으로 수집합니다.
 * - 수집된 정보에 사용자의 4대 여행 취향 DNA를 결합하여 완성된 블로그 포스트를 생성합니다.
 */

window.IrelandWebSearch = (function () {
  // 주요 아일랜드 여행지 한-영 매핑 및 큐레이션 보강 사전
  const PLACE_DICTIONARY = {
    "딩글": { en: "Dingle Peninsula", ko: "딩글 반도", region: "남서부 케리 주", pub: "딕 맥스(Dick Mack's) — 1899년 설립된 구두 수선방 겸 전통 펍", mood: "대서양 끝자락의 게일어 마을과 안개 낀 해안 드라이브" },
    "딩글 반도": { en: "Dingle Peninsula", ko: "딩글 반도", region: "남서부 케리 주", pub: "딕 맥스(Dick Mack's) & 폭시스 펍(Foxy John's)", mood: "대서양 끝자락의 게일어 마을과 안개 낀 해안 드라이브" },
    "아란 제도": { en: "Aran Islands", ko: "아란 제도", region: "서부 골웨이 만", pub: "조 와티스 바(Joe Watty's Bar) — 이니시모어 섬 전통 세션", mood: "선사시대 절벽 요새 던 앵거스와 돌담길의 고요한 섬" },
    "아란제도": { en: "Aran Islands", ko: "아란 제도", region: "서부 골웨이 만", pub: "조 와티스 바(Joe Watty's Bar)", mood: "선사시대 절벽 요새 던 앵거스와 돌담길의 고요한 섬" },
    "코네마라": { en: "Connemara", ko: "코네마라", region: "서부 골웨이 주", pub: "라우리 바(Lowry's Bar, 클리프덴) — 아일랜드 최우수 전통 음악 펍", mood: "카일모어 수도원과 보랏빛 산맥, 이탄 습지가 펼쳐지는 야생의 서정" },
    "카일모어": { en: "Kylemore Abbey", ko: "카일모어 수도원", region: "서부 코네마라", pub: "클리프덴 마을의 라우리 바(Lowry's Bar)", mood: "호수에 비치는 네오고딕 성채와 빅토리아 벽 정원의 낭만" },
    "뉴그레인지": { en: "Newgrange", ko: "뉴그레인지 (보인 밸리)", region: "동부 미스 주", pub: "드로그헤다의 클라크스 바(Clarke's Bar)", mood: "이집트 피라미드보다 오래된 5,200년 전 신석기 동지 태양의 신전" },
    "보인 밸리": { en: "Brú na Bóinne", ko: "보인 밸리", region: "동부 미스 주", pub: "트림의 브로건스 펍(Brogan's)", mood: "고대 아일랜드 신화와 하이 킹의 언덕이 숨 쉬는 선사 유적지" },
    "슬라이고": { en: "County Sligo", ko: "슬라이고", region: "북서부 코노트 지방", pub: "하곤스 펍(Hargadon Bros) — 1868년 설립 문학 펍", mood: "노벨 문학상 시인 W.B. 예이츠가 사랑한 벤불벤 산과 시적 풍경" },
    "도니골": { en: "County Donegal", ko: "도니골", region: "북서부 얼스터 지방", pub: "레오스 태번(Leo's Tavern) — 엔야와 클라나드의 고향 펍", mood: "유럽 최고 높이 슬리브 리그 해안 절벽과 원시적 게일 문화" },
    "위클로": { en: "Wicklow Mountains", ko: "위클로 산맥 & 글렌달록", region: "동부 위클로 주", pub: "더 위클로 헤더(The Wicklow Heather)", mood: "6세기 성 케빈의 글렌달록 수도원 유적과 검은 호수의 정적" },
    "글렌달록": { en: "Glendalough", ko: "글렌달록", region: "동부 위클로 주", pub: "라라 마을의 린햄스(Lynhams of Laragh)", mood: "두 호수 사이 6세기 수도원 원형 탑이 서 있는 영적인 계곡" },
    "리머릭": { en: "Limerick", ko: "리머릭", region: "중서부 섀넌강", pub: "돌란스 웨어하우스(Dolan's Warehouse) — 매일 밤 라이브 세션", mood: "더 크랜베리스의 고향이자 13세기 킹 존스 성이 지키는 강변 도시" },
    "워터퍼드": { en: "Waterford", ko: "워터퍼드", region: "동남부 먼스터", pub: "티앤비(T&H Doolan's) — 300년 역사의 바이킹 삼각지대 펍", mood: "아일랜드에서 가장 오래된 바이킹 도시와 크리스털 공예의 중심" },
    "골웨이": { en: "Galway", ko: "골웨이", region: "서부 해안", pub: "더 크레인 바(The Crane Bar) & 티 너흐탄(Tigh Neachtain)", mood: "아일랜드 전통 음악과 보헤미안 거리 예술의 수도" },
    "킬케니": { en: "Kilkenny", ko: "킬케니", region: "동남부", pub: "카이틀러스 인(Kyteler's Inn, 1324년 설립)", mood: "중세 석조 성과 수도원이 그대로 보존된 마블 시티" },
    "코크": { en: "Cork (city)", ko: "코크", region: "남부 먼스터", pub: "더 신 에(The Sin É) & 코플란스(Coughlans)", mood: "잉글리시 마켓과 독립운동의 기개가 살아 숨 쉬는 남부 도시" },
    "벨파스트": { en: "Belfast", ko: "벨파스트", region: "북아일랜드", pub: "더 크라운 리커 살룬(The Crown Liquor Saloon)", mood: "타이타닉의 역사와 빅토리아 펍, 근현대사 벽화가 공존하는 도시" },
    "킬라니": { en: "Killarney", ko: "킬라니", region: "남서부 케리 주", pub: "더 대니 맨 펍(The Danny Mann Pub)", mood: "머크로스 수도원과 안개 낀 호수가 어우러진 낭만 국립공원" },
    "모허 절벽": { en: "Cliffs of Moher", ko: "모허 절벽", region: "서부 클레어 주", pub: "둘린의 거스 오코너스 펍(Gus O'Connor's Pub)", mood: "대서양을 향해 깎아지른 214m 절벽과 전통 포크 음악 마을" },
    "킨세일": { en: "Kinsale", ko: "킨세일", region: "남부 코크 주", pub: "더 스패니어드 인(The Spaniard Inn, 1650년 설립)", mood: "파스텔빛 골목과 17세기 성채가 어우러진 아일랜드 미식의 수도" },
    "호스": { en: "Howth", ko: "호스 반도", region: "더블린 근교 해안", pub: "더 애비 태번(The Abbey Tavern, 16세기 설립)", mood: "더블린에서 기차로 30분, 해안 절벽 트레일과 신선한 해산물 펍" }
  };

  /**
   * 사용자 입력을 정규화하여 검색 쿼리 정보 반환
   */
  function resolveQuery(rawInput) {
    const cleaned = rawInput.trim();
    const lower = cleaned.toLowerCase();

    for (const [k, v] of Object.entries(PLACE_DICTIONARY)) {
      if (lower === k.toLowerCase() || lower.includes(k.toLowerCase())) {
        return { ...v, originalInput: cleaned };
      }
    }

    return {
      en: cleaned.includes("Ireland") ? cleaned : `${cleaned} Ireland`,
      ko: cleaned,
      region: "아일랜드 (Ireland)",
      pub: `${cleaned} 중심가의 유서 깊은 현지 트래드 세션 펍 (Traditional Irish Pub)`,
      mood: "역사와 자연, 아일랜드 로컬 감성이 살아 숨 쉬는 미지의 여행지",
      originalInput: cleaned
    };
  }

  /**
   * 한국어 Wikipedia 검색 및 요약 조회 (지명 일치성 검증 포함)
   */
  async function fetchKoreanWiki(queryKo) {
    try {
      const searchUrl = `https://ko.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(queryKo)}&srlimit=5&format=json&origin=*`;
      const sRes = await fetch(searchUrl);
      const sData = await sRes.json();
      const hits = sData?.query?.search || [];
      if (!hits.length) return null;

      // 검색어의 핵심 토큰이 제목에 포함된 문서만 채택하여 오매칭(예: '아일랜드어') 방지
      const coreToken = queryKo.split(/\s+/)[0].toLowerCase();
      const matched = hits.find((h) => h.title.toLowerCase().includes(coreToken));
      if (!matched) return null;

      const summaryUrl = `https://ko.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(matched.title)}`;
      const sumRes = await fetch(summaryUrl);
      if (!sumRes.ok) return null;
      const sumData = await sumRes.json();
      if (sumData.type === "disambiguation") return null;

      return {
        title: sumData.title,
        extract: sumData.extract || "",
        pageUrl: sumData.content_urls?.desktop?.page || "",
        thumbnail: sumData.thumbnail?.source || null
      };
    } catch (e) {
      return null;
    }
  }

  /**
   * 영어 Wikipedia 검색, 요약 및 관련 랜드마크/하위 항목 추출
   */
  async function fetchEnglishWiki(queryEn) {
    try {
      const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(queryEn)}&srlimit=5&format=json&origin=*`;
      const sRes = await fetch(searchUrl);
      const sData = await sRes.json();
      const hits = sData?.query?.search || [];
      if (!hits.length) return null;

      const bestTitle = hits[0].title;
      const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(bestTitle)}`;
      const sumRes = await fetch(summaryUrl);
      const sumData = sumRes.ok ? await sumRes.json() : {};

      // 연관 검색 결과를 가볼 만한 곳 후보로 활용
      const relatedSpots = hits.slice(1, 5).map((h) => ({
        name: h.title,
        snippet: h.snippet.replace(/<[^>]+>/g, "")
      }));

      return {
        title: sumData.title || bestTitle,
        extract: sumData.extract || "",
        pageUrl: sumData.content_urls?.desktop?.page || "",
        thumbnail: sumData.thumbnail?.source || null,
        relatedSpots
      };
    } catch (e) {
      return null;
    }
  }

  /**
   * Wikimedia Commons API에서 해당 여행지의 실제 고화질 사진 최대 6장 검색
   */
  async function fetchWikimediaPhotos(queryEn) {
    const cleanTopic = queryEn.replace(/\s+Ireland$/i, "").trim();
    const searchTerms = [`${cleanTopic} Ireland`, cleanTopic];
    const photos = [];
    const seenUrls = new Set();

    for (const term of searchTerms) {
      if (photos.length >= 6) break;
      try {
        const url =
          `https://commons.wikimedia.org/w/api.php?action=query&generator=search` +
          `&gsrsearch=${encodeURIComponent(term)}&gsrnamespace=6&gsrlimit=12` +
          `&prop=imageinfo&iiprop=url|mime|extmetadata&iiurlwidth=960&format=json&origin=*`;
        const res = await fetch(url);
        const data = await res.json();
        const pages = data?.query?.pages ? Object.values(data.query.pages) : [];

        for (const page of pages) {
          const info = page.imageinfo?.[0];
          if (!info) continue;
          const mime = info.mime || "";
          const imgUrl = info.thumburl || info.url;
          const title = (page.title || "").toLowerCase();

          // 지도/SVG/아이콘/로고 제외하고 실제 JPEG/PNG 사진만 선별
          if (!mime.startsWith("image/jpeg") && !mime.startsWith("image/png")) continue;
          if (/(map|flag|coat_of_arms|logo|locator|diagram|chart|signature|stamp)/.test(title)) continue;
          if (!imgUrl || seenUrls.has(imgUrl)) continue;

          seenUrls.add(imgUrl);
          const rawDesc = info.extmetadata?.ImageDescription?.value || page.title.replace(/^File:/i, "").replace(/\.[^.]+$/, "");
          const cleanCaption = rawDesc.replace(/<[^>]+>/g, "").trim().slice(0, 110);

          photos.push({
            url: imgUrl,
            caption: cleanCaption || `${cleanTopic} 현지 풍경`,
            credit: "Wikimedia Commons"
          });
          if (photos.length >= 6) break;
        }
      } catch (e) {
        // 다음 검색어로 진행
      }
    }
    return photos;
  }

  /**
   * 취향 우선순위 옵션에 따라 맞춤형 블로그 포스트 데이터 조립
   */
  async function generatePersonalizedPost(rawInput, focusMode = "balanced") {
    const resolved = resolveQuery(rawInput);

    // 3개 공개 웹 API 병렬 호출
    const [koWiki, enWiki, commonsPhotos] = await Promise.all([
      fetchKoreanWiki(resolved.ko),
      fetchEnglishWiki(resolved.en),
      fetchWikimediaPhotos(resolved.en)
    ]);

    // 사진 목록 결합 (Wikimedia Commons 우선 + Wikipedia 대표 썸네일 보완)
    const photos = [...commonsPhotos];
    if (photos.length === 0 && enWiki?.thumbnail) {
      photos.push({ url: enWiki.thumbnail, caption: `${resolved.ko} 대표 전경`, credit: "Wikipedia" });
    }
    if (photos.length === 0 && koWiki?.thumbnail) {
      photos.push({ url: koWiki.thumbnail, caption: `${resolved.ko} 대표 풍경`, credit: "Wikipedia" });
    }

    // 관심 테마 옵션별 안내 문구
    const focusMap = {
      balanced: {
        badge: "종합 여행 가이드",
        score: 94,
        angle: "역사·문학·전통 펍·산책 코스를 고르게 둘러보는 일정"
      },
      history: {
        badge: "역사·유적 중심",
        score: 97,
        angle: "고대 유적, 중세 석조 건축, 근현대사 명소를 중심으로 탐방하는 일정"
      },
      music: {
        badge: "전통 음악·펍 중심",
        score: 96,
        angle: "현지 연주자들의 라이브 트래드 세션과 오래된 펍을 중심으로 한 일정"
      },
      atmosphere: {
        badge: "자연·산책 중심",
        score: 95,
        angle: "대서양 해안길과 도심·자연 산책로를 여유롭게 걷는 일정"
      }
    };
    const modeInfo = focusMap[focusMode] || focusMap.balanced;

    const overviewKo = koWiki?.extract
      ? koWiki.extract
      : `${resolved.ko}(${resolved.en})은(는) ${resolved.region}에 위치한 아일랜드의 주요 여행지입니다. ${resolved.mood}을(를) 경험할 수 있어 더블린 외 아일랜드 일정을 계획할 때 함께 방문하기 좋습니다.`;

    const overviewEn = enWiki?.extract || "";

    // 가볼 만한 곳 목록 구성 (웹 검색 결과 + 기본 안내)
    const spots = [];
    if (enWiki?.relatedSpots?.length) {
      enWiki.relatedSpots.slice(0, 3).forEach((s) => {
        spots.push({
          title: s.name,
          desc: s.snippet ? `${s.snippet}...` : `${resolved.ko} 지역에서 역사와 풍경을 함께 만날 수 있는 주요 명소입니다.`
        });
      });
    }
    if (spots.length < 3) {
      spots.push(
        { title: `${resolved.ko} 역사 지구 & 고성·유적`, desc: `${resolved.ko} 지역의 대표적인 역사 건축물과 유적을 둘러볼 수 있는 구역입니다.` },
        { title: `${resolved.ko} 로컬 갤러리 & 서점 거리`, desc: "지역 예술 공간과 독립 서점, 공예 상점이 모여 있는 중심 거리입니다." },
        { title: `${resolved.ko} 해질녘 산책로 & 전망 포인트`, desc: "오후 늦은 시간대에 해안이나 강변을 따라 걷기 좋은 대표 산책 코스입니다." }
      );
    }

    return {
      id: `custom-${Date.now()}`,
      createdAt: new Date().toLocaleString("ko-KR"),
      query: resolved.originalInput,
      titleKo: resolved.ko,
      titleEn: enWiki?.title || resolved.en,
      region: resolved.region,
      focusMode,
      modeBadge: modeInfo.badge,
      matchScore: modeInfo.score,
      mood: resolved.mood,
      overviewKo,
      overviewEn,
      wikiUrl: koWiki?.pageUrl || enWiki?.pageUrl || `https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(resolved.en)}`,
      photos,
      tasteMatchPoints: [
        `[역사·유산] ${resolved.ko}의 지역 유적과 건축 문화를 중심으로 둘러보기 좋습니다.`,
        `[코스 구성] ${modeInfo.angle}으로 계획하면 효율적입니다.`,
        `[음악·펍] 저녁 시간에는 '${resolved.pub}' 등 현지 전통 펍 방문을 권합니다.`,
        `[산책 동선] 날씨 변화가 잦은 지역 특성을 고려해 실내 박물관과 야외 산책로를 번갈아 배치하는 것이 좋습니다.`
      ],
      mustVisit: spots,
      recommendedPub: resolved.pub,
      travelTip: `${resolved.ko} 여행 시에는 아일랜드 특유의 변덕스러운 날씨에 대비해 방수 재킷을 챙기고, 오후 늦게부터 저녁 라이브 세션 시간까지 여유 있게 머무르는 1박 이상 일정을 추천합니다.`
    };
  }

  return {
    generatePersonalizedPost,
    PLACE_DICTIONARY
  };
})();
