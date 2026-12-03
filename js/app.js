/**
 * Éire Archive 메인 UI 컨트롤러
 * - 취향 DNA, 더블린 4챕터, 49장 갤러리 필터 & 라이트박스
 * - 미방문 추천지 6선 상세 모달 및 실시간 웹 검색 블로그 연동
 * - 동적 생성 블로그 포스트 렌더링 및 LocalStorage 저장
 */

(function () {
  const { tasteProfile, heroSlides, dublinChapters, memories, recommendedDestinations } = window.IRELAND_DATA;
  const STORAGE_KEY = "drift_light_saved_posts_v2";

  let currentFilter = "all";
  let showAllPhotos = false;
  let filteredMemories = [...memories];
  let currentLightboxIndex = 0;
  let heroSlideIdx = 0;

  /* ==================== 1. 초기화 ==================== */
  document.addEventListener("DOMContentLoaded", () => {
    renderTasteProfile();
    renderDublinChapters();
    renderGallery();
    renderRecommendations();
    renderSavedPosts();
    bindEvents();
    startHeroRotation();
  });

  /* ==================== 2. 히어로 배경 순환 ==================== */
  function startHeroRotation() {
    const heroBgImg = document.getElementById("heroBgImg");
    if (!heroBgImg || !heroSlides.length) return;
    setInterval(() => {
      heroSlideIdx = (heroSlideIdx + 1) % heroSlides.length;
      heroBgImg.style.opacity = "0.18";
      setTimeout(() => {
        heroBgImg.src = heroSlides[heroSlideIdx].src;
        heroBgImg.alt = heroSlides[heroSlideIdx].title;
        heroBgImg.style.opacity = "0.42";
      }, 350);
    }, 6500);
  }

  /* ==================== 3. 취향 DNA 렌더링 ==================== */
  function renderTasteProfile() {
    document.getElementById("personaTitle").textContent = tasteProfile.personaTitle;
    document.getElementById("personaSummary").textContent = tasteProfile.personaSummary;

    const listEl = document.getElementById("traitList");
    listEl.innerHTML = tasteProfile.traits
      .map(
        (t) => `
      <div class="trait-item">
        <img class="trait-thumb" src="${t.sampleImg}" alt="${t.label}" loading="lazy" />
        <div>
          <div class="trait-top">
            <span>${t.label}</span>
          </div>
          <p class="trait-evidence">주요 장소: ${t.evidence}</p>
        </div>
      </div>`
      )
      .join("");
  }

  /* ==================== 4. 더블린 4챕터 렌더링 ==================== */
  function renderDublinChapters() {
    const grid = document.getElementById("chaptersGrid");
    grid.innerHTML = dublinChapters
      .map(
        (ch) => `
      <article class="chapter-card">
        <div class="chapter-cover">
          <img src="${ch.cover}" alt="${ch.title}" loading="lazy" />
          <span class="chapter-num">CHAPTER ${ch.number} · ${ch.tag}</span>
        </div>
        <div class="chapter-body">
          <div class="chapter-subtitle">${ch.subtitle}</div>
          <h3>${ch.title}</h3>
          <p>${ch.body}</p>
        </div>
      </article>`
      )
      .join("");
  }

  /* ==================== 5. 추억 갤러리 렌더링 ==================== */
  function renderGallery() {
    filteredMemories =
      currentFilter === "all"
        ? [...memories]
        : memories.filter((m) => m.category === currentFilter);

    const visibleItems = showAllPhotos ? filteredMemories : filteredMemories.slice(0, 12);
    const grid = document.getElementById("galleryGrid");

    grid.innerHTML = visibleItems
      .map(
        (m, idx) => `
      <article class="gallery-card" data-lb-idx="${idx}">
        <div class="gallery-thumb">
          <img src="${m.src}" alt="${m.title}" loading="lazy" />
        </div>
        <div class="gallery-meta">
          <div class="gallery-loc">${m.location}</div>
          <div class="gallery-title">${m.title}</div>
        </div>
      </article>`
      )
      .join("");

    const toggleBtn = document.getElementById("toggleAllPhotosBtn");
    if (filteredMemories.length <= 12) {
      toggleBtn.style.display = "none";
    } else {
      toggleBtn.style.display = "inline-flex";
      toggleBtn.textContent = showAllPhotos
        ? "사진 접기"
        : "사진 더 보기";
    }
  }

  /* ==================== 6. 라이트박스 ==================== */
  function openLightbox(idx) {
    currentLightboxIndex = idx;
    updateLightboxContent();
    document.getElementById("lightboxModal").classList.add("open");
  }

  function openLightboxById(memoryId) {
    currentFilter = "all";
    filteredMemories = [...memories];
    const idx = filteredMemories.findIndex((m) => m.id === Number(memoryId));
    if (idx >= 0) openLightbox(idx);
  }

  function updateLightboxContent() {
    const item = filteredMemories[currentLightboxIndex];
    if (!item) return;
    document.getElementById("lbImage").src = item.src;
    document.getElementById("lbImage").alt = item.title;
    document.getElementById("lbLocation").textContent = `${item.location} (${currentLightboxIndex + 1} / ${filteredMemories.length})`;
    document.getElementById("lbTitle").textContent = item.title;
    document.getElementById("lbCaption").textContent = item.caption;
  }

  function closeLightbox() {
    document.getElementById("lightboxModal").classList.remove("open");
  }

  /* ==================== 7. 미방문 추천지 6선 ==================== */
  function renderRecommendations() {
    const grid = document.getElementById("recGrid");
    grid.innerHTML = recommendedDestinations
      .map(
        (d) => `
      <article class="rec-card">
        <div class="rec-img-wrap">
          <img src="${d.image}" alt="${d.nameKo}" loading="lazy" />
          <span class="match-badge">${d.region}</span>
        </div>
        <div class="rec-body">
          <div class="rec-region">${d.region}</div>
          <h3>${d.nameKo} <small style="font-weight:400;color:#68737d;font-size:0.82rem;">${d.nameEn}</small></h3>
          <p class="rec-tagline">${d.tagline}</p>
          <div class="rec-tags">
            ${d.tags.map((t) => `<span>#${t}</span>`).join("")}
          </div>
          <div class="rec-actions">
            <button type="button" class="btn btn-emerald" data-open-rec="${d.id}">상세 정보 보기</button>
            <button type="button" class="btn btn-primary" data-live-rec="${d.nameKo}">웹 사진 더보기</button>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  function openRecModal(destId) {
    const d = recommendedDestinations.find((x) => x.id === destId);
    if (!d) return;

    const modalContent = document.getElementById("recModalContent");
    modalContent.innerHTML = `
      <div class="post-hero">
        <img class="post-hero-bg" src="${d.image}" alt="${d.nameKo}" />
        <div class="post-hero-content">
          <span class="hero-badge">${d.region}</span>
          <h3>${d.nameKo} (${d.nameEn})</h3>
          <p>${d.tagline}</p>
        </div>
      </div>
      <div class="post-content">
        <div class="post-block">
          <h4>지역 개요</h4>
          <p>${d.tasteReason}</p>
        </div>
        <div class="post-block">
          <h4>주요 명소 (Must-Visit)</h4>
          <ul class="post-list">
            ${d.mustVisit.map((m) => `<li>${m}</li>`).join("")}
          </ul>
        </div>
        <div class="post-side-card">
          <h5>추천 전통 펍 &amp; 로컬 미식</h5>
          <p>${d.pubsAndFood}</p>
        </div>
        <div class="post-side-card">
          <h5>여행자 실전 팁</h5>
          <p>${d.tips}</p>
        </div>
      </div>
    `;
    document.getElementById("recModal").classList.add("open");
  }

  /* ==================== 8. 실시간 웹 검색 블로그 생성 ==================== */
  async function runWebSearchBlog(placeName, focusMode = "balanced") {
    const statusEl = document.getElementById("genStatus");
    const submitBtn = document.getElementById("genSubmitBtn");
    const container = document.getElementById("generatedPostContainer");

    if (!placeName.trim()) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "웹 검색 중...";
    statusEl.textContent = `🔍 '${placeName}'의 최신 정보와 실제 현지 사진을 Wikipedia · Wikimedia Commons에서 검색하고 있습니다...`;

    try {
      const post = await window.IrelandWebSearch.generatePersonalizedPost(placeName, focusMode);
      renderGeneratedPost(post);
      savePost(post);
      statusEl.textContent = `✅ '${post.titleKo}' 여행지 정보와 현지 사진을 불러왔습니다.`;
      container.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      statusEl.textContent = `⚠️ 검색 중 오류가 발생했습니다. 네트워크 연결을 확인하거나 다른 아일랜드 지명으로 다시 시도해 주세요.`;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "웹 검색 & 블로그 생성";
    }
  }

  function renderGeneratedPost(post) {
    const container = document.getElementById("generatedPostContainer");
    const heroPhoto = post.photos[0]?.url || "assets/media/ireland_49.jpg";

    container.innerHTML = `
      <article class="generated-post">
        <div class="post-hero">
          <img class="post-hero-bg" src="${heroPhoto}" alt="${post.titleKo}" />
          <div class="post-hero-content">
            <span class="hero-badge">${post.modeBadge} · ${post.region}</span>
            <h3>${post.titleKo} <small style="font-size:0.62em;opacity:0.85;">(${post.titleEn})</small></h3>
            <p>${post.mood}</p>
          </div>
        </div>

        <div class="post-content">
          <div class="post-grid">
            <div>
              <div class="post-block">
                <h4>여행지 소개 (실시간 웹 검색 기반)</h4>
                <p>${post.overviewKo}</p>
                ${
                  post.overviewEn
                    ? `<p style="margin-top:10px;font-size:0.86rem;color:#68737d;"><strong>English Reference:</strong> ${post.overviewEn.slice(0, 320)}${post.overviewEn.length > 320 ? "..." : ""}</p>`
                    : ""
                }
              </div>

              <div class="post-block">
                <h4>여행 포인트</h4>
                <ul class="post-list">
                  ${post.tasteMatchPoints.map((pt) => `<li>${pt}</li>`).join("")}
                </ul>
              </div>

              <div class="post-block">
                <h4>가볼 만한 추천 스팟</h4>
                <ul class="post-list">
                  ${post.mustVisit.map((s) => `<li><strong>${s.title}</strong><br /><span>${s.desc}</span></li>`).join("")}
                </ul>
              </div>
            </div>

            <aside>
              <div class="post-side-card">
                <h5>추천 로컬 펍 &amp; 트래드 세션</h5>
                <p>${post.recommendedPub}</p>
              </div>
              <div class="post-side-card">
                <h5>여행자 실전 팁</h5>
                <p>${post.travelTip}</p>
              </div>
              <div class="post-side-card">
                <h5>참고 웹 출처</h5>
                <p style="font-size:0.85rem;margin-bottom:10px;">실시간 Wikipedia &amp; Wikimedia Commons 공개 데이터를 바탕으로 생성되었습니다.</p>
                <a href="${post.wikiUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-emerald" style="width:100%;">원문 백과사전 보기</a>
              </div>
            </aside>
          </div>

          <div class="post-block">
            <h4>웹 검색으로 가져온 '${post.titleKo}' 실제 현지 사진 (${post.photos.length}장)</h4>
            ${
              post.photos.length
                ? `<div class="post-photos-grid">
                    ${post.photos
                      .map(
                        (p) => `
                      <figure class="post-photo-item">
                        <img src="${p.url}" alt="${p.caption}" loading="lazy" />
                        <figcaption>${p.caption} · <em>${p.credit}</em></figcaption>
                      </figure>`
                      )
                      .join("")}
                  </div>`
                : `<p style="color:#68737d;">해당 검색어의 공개 웹 사진을 찾지 못했습니다. 영문 지명(예: Dingle, Galway, Sligo)으로 다시 검색해 보세요.</p>`
            }
          </div>
        </div>
      </article>
    `;
  }

  /* ==================== 9. LocalStorage 저장 관리 ==================== */
  function getSavedPosts() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function savePost(post) {
    const list = getSavedPosts().filter((p) => p.titleKo !== post.titleKo);
    list.unshift(post);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 8)));
    renderSavedPosts();
  }

  function deleteSavedPost(postId) {
    const list = getSavedPosts().filter((p) => p.id !== postId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    renderSavedPosts();
  }

  function renderSavedPosts() {
    const list = getSavedPosts();
    const section = document.getElementById("savedPostsSection");
    const listEl = document.getElementById("savedPostsList");

    if (!list.length) {
      section.style.display = "none";
      return;
    }

    section.style.display = "block";
    listEl.innerHTML = list
      .map(
        (p) => `
      <div class="saved-card">
        <strong>${p.titleKo} (${p.titleEn})</strong>
        <span style="font-size:0.8rem;opacity:0.8;">${p.modeBadge} · 사진 ${p.photos.length}장</span>
        <span style="font-size:0.76rem;opacity:0.65;">생성일: ${p.createdAt}</span>
        <div class="saved-card-actions">
          <button type="button" class="btn btn-primary" data-load-saved="${p.id}">다시 보기</button>
          <button type="button" class="btn btn-outline" data-del-saved="${p.id}">삭제</button>
        </div>
      </div>`
      )
      .join("");
  }

  /* ==================== 10. 이벤트 바인딩 ==================== */
  function bindEvents() {
    // 히어로 콜라주 클릭 -> 라이트박스
    document.querySelectorAll(".collage-card").forEach((card) => {
      card.addEventListener("click", () => openLightboxById(card.dataset.memoryId));
    });

    // 히어로 빠른 검색 폼 -> 생성기 섹션으로 이동 후 실행
    document.getElementById("heroSearchForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.getElementById("heroSearchInput").value.trim();
      if (!val) return;
      document.getElementById("placeInput").value = val;
      document.getElementById("generator").scrollIntoView({ behavior: "smooth" });
      runWebSearchBlog(val, document.getElementById("focusSelect").value);
    });

    // 생성기 폼 제출
    document.getElementById("generatorForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.getElementById("placeInput").value.trim();
      const focus = document.getElementById("focusSelect").value;
      runWebSearchBlog(val, focus);
    });

    // 추천 칩 버튼 클릭
    document.querySelectorAll("[data-quick-place]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const place = btn.dataset.quickPlace;
        document.getElementById("placeInput").value = place;
        document.getElementById("heroSearchInput").value = place;
        document.getElementById("generator").scrollIntoView({ behavior: "smooth" });
        runWebSearchBlog(place, document.getElementById("focusSelect").value);
      });
    });

    // 갤러리 카테고리 필터
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        showAllPhotos = false;
        renderGallery();
      });
    });

    // 갤러리 전체 펼치기
    document.getElementById("toggleAllPhotosBtn").addEventListener("click", () => {
      showAllPhotos = !showAllPhotos;
      renderGallery();
    });

    // 갤러리 카드 클릭 -> 라이트박스
    document.getElementById("galleryGrid").addEventListener("click", (e) => {
      const card = e.target.closest(".gallery-card");
      if (card) openLightbox(Number(card.dataset.lbIdx));
    });

    // 라이트박스 컨트롤
    document.getElementById("closeLightboxBtn").addEventListener("click", closeLightbox);
    document.getElementById("lbPrevBtn").addEventListener("click", () => {
      currentLightboxIndex = (currentLightboxIndex - 1 + filteredMemories.length) % filteredMemories.length;
      updateLightboxContent();
    });
    document.getElementById("lbNextBtn").addEventListener("click", () => {
      currentLightboxIndex = (currentLightboxIndex + 1) % filteredMemories.length;
      updateLightboxContent();
    });
    document.getElementById("lightboxModal").addEventListener("click", (e) => {
      if (e.target.id === "lightboxModal") closeLightbox();
    });

    // 키보드 네비게이션
    document.addEventListener("keydown", (e) => {
      if (document.getElementById("lightboxModal").classList.contains("open")) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") document.getElementById("lbPrevBtn").click();
        if (e.key === "ArrowRight") document.getElementById("lbNextBtn").click();
      }
      if (document.getElementById("recModal").classList.contains("open") && e.key === "Escape") {
        document.getElementById("recModal").classList.remove("open");
      }
    });

    // 미방문 추천지 카드 버튼
    document.getElementById("recGrid").addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-rec]");
      if (openBtn) {
        openRecModal(openBtn.dataset.openRec);
        return;
      }
      const liveBtn = e.target.closest("[data-live-rec]");
      if (liveBtn) {
        const place = liveBtn.dataset.liveRec;
        document.getElementById("placeInput").value = place;
        document.getElementById("generator").scrollIntoView({ behavior: "smooth" });
        runWebSearchBlog(place, document.getElementById("focusSelect").value);
      }
    });

    // 추천지 모달 닫기
    document.getElementById("closeRecModalBtn").addEventListener("click", () => {
      document.getElementById("recModal").classList.remove("open");
    });
    document.getElementById("recModal").addEventListener("click", (e) => {
      if (e.target.id === "recModal") e.target.classList.remove("open");
    });

    // 저장된 위시리스트 목록 이벤트
    document.getElementById("savedPostsList").addEventListener("click", (e) => {
      const loadBtn = e.target.closest("[data-load-saved]");
      if (loadBtn) {
        const post = getSavedPosts().find((p) => p.id === loadBtn.dataset.loadSaved);
        if (post) {
          renderGeneratedPost(post);
          document.getElementById("generatedPostContainer").scrollIntoView({ behavior: "smooth" });
        }
        return;
      }
      const delBtn = e.target.closest("[data-del-saved]");
      if (delBtn) deleteSavedPost(delBtn.dataset.delSaved);
    });
  }
})();
