---
name: ireland-blog-curator
description: >-
  아일랜드의 미방문 여행지를 웹 검색으로 조사하고, 사용자의 여행 취향 DNA를 반영해 일반 대중이 읽기 좋은 맞춤형 여행 블로그 콘텐츠와 실제 웹 사진을 큐레이션하는 스킬입니다.
---

# Ireland Blog Curator Skill

## 목적
사용자가 아직 방문하지 않은 아일랜드 여행지를 추천하거나 새 지명이 입력되었을 때, 최신 여행 정보와 검증된 웹 사진을 확보해 맞춤형 블로그 포스트로 구성합니다.

## 실행 절차
1. **취향 프로필 확인**
   - `docs/TRAVEL_TASTE_PROFILE.md`를 읽어 사용자의 핵심 취향(역사·서사, 문학·예술, 전통 음악·펍, 서정적 산책)을 확인합니다.
2. **웹 검색 및 이미지 수집**
   - 대상 아일랜드 지명의 최신 명소, 대표 전통 펍, 이동 팁을 웹 검색으로 조사합니다.
   - Wikimedia Commons / Wikipedia API를 통해 해당 장소에 맞는 고화질 실제 웹 사진 URL을 확보합니다.
3. **맞춤형 콘텐츠 작성**
   - `docs/CONTENT_GUIDE.md`의 6단계 표준 구성에 따라 일반 대중이 보기 쉽고 사용자의 취향이 녹아든 추천 글을 작성합니다.
4. **데이터 및 UI 반영**
   - 정적 추천지로 영구 추가할 경우 `js/data.js`의 `RECOMMENDED_DESTINATIONS`에 등록하고, 한-영 검색 매핑을 `js/web-search.js`의 `PLACE_DICTIONARY`에 추가합니다.
