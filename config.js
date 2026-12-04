// PROTOTYPE - NOT FOR PRODUCTION
// Question: 버스에서 10문제 한 장씩, 지루하지 않게 계속 넘기게 되는가? 그렇게 풀면 키워드가 남는가?
// Date: 2026-12-03
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // checks only (?fresh=1): players get their own random seed, drawn once per browser and saved; ?seed= fixes it
  volume: { value: 0.8, min: 0, max: 1, step: 0.05 },  // 전체 소리 크기 (폰 스피커에서 들리게 0.5 → 0.8)

  // ---- 시험지 한 장 ----
  perSheet: { value: 10, min: 4, max: 20, step: 1 },      // 문항 수 (한 문항 = 100 / perSheet 점)
  options: { value: 4, min: 3, max: 5, step: 1 },         // 보기 수
  weakPerSheet: { value: 2, min: 0, max: 10, step: 1 },   // 한 장에 섞는 오답노트 단어 최대 수 (나머지는 새 단어·아는 단어)
  weakRest: { value: 2, min: 0, max: 6, step: 1 },        // 틀린 단어는 이 장 수만큼 쉬고 나온다 (방금 본 답을 기억해 맞히지 않게)
  weakFix: { value: 2, min: 1, max: 4, step: 1 },         // 오답노트에서 빠지려면 서로 다른 장에서 이만큼 맞혀야 한다
  knownEvery: { value: 4, min: 2, max: 8, step: 1 },      // 새 단어 사이에 아는 단어를 몇 번째마다 하나씩 (다시 볼 때가 된 것만)
  knownGap: { value: 2, min: 1, max: 6, step: 1 },        // 아는 단어를 다시 내기까지 장 수: 맞힌 횟수마다 두 배 (2장 → 4장 → 8장)
  nearPool: { value: 6, min: 3, max: 12, step: 1 },       // 오답 보기 후보: 같은 영역에서 정의가 가장 비슷한 이만큼 중에서 고른다
  masterBox: { value: 3, min: 2, max: 6, step: 1 },       // 이 상자에 닿으면 "외운 단어" (첫 정답 = 2, 그 뒤 정답마다 +1, 오답 = 1)

  // ---- 먼저 떠올리기 ----
  recallFirst: { value: 1, min: 0, max: 1, step: 1 },        // 1: 보기를 가림판으로 가리고, 답을 떠올린 뒤 탭해서 연다 · 0: 보기를 바로 보여 준다
  revealTime: { value: 0.2, min: 0, max: 0.6, step: 0.02 },  // 가림판이 걷히는 초
  revealGuard: { value: 0.3, min: 0, max: 1, step: 0.05 },   // 가림판을 걷은 직후 이 초 동안은 탭이 답이 되지 않는다 (같은 손가락 두 번 탭 방지)

  // ---- 빨간 펜 ----
  penTime: { value: 0.38, min: 0.1, max: 1.2, step: 0.02 },   // 동그라미/빗금 한 획에 걸리는 초
  noteDelay: { value: 0.22, min: 0, max: 1, step: 0.02 },     // 획이 끝나고 해설이 적히기까지 초
  flipTime: { value: 0.22, min: 0, max: 0.8, step: 0.02 },    // 다음 문항이 올라오는 초
  scoreTime: { value: 0.7, min: 0.1, max: 2, step: 0.05 },    // 점수 숫자와 밑줄 두 줄이 그려지는 초

  // ---- 화면 ----
  fontMax: { value: 18, min: 14, max: 24, step: 1 },   // 문항 글씨 최대 (논리 px); 긴 문항은 맞을 때까지 줄인다
  fontMin: { value: 14, min: 11, max: 18, step: 1 },   // 문항 글씨 최소
  minH: { value: 760, min: 600, max: 900, step: 10 },  // 시험지 높이 범위 (너비 430 기준); 폰 화면 비율에 맞춰 늘어난다
  maxH: { value: 960, min: 800, max: 1200, step: 10 },
};
