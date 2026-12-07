/* 페이지: 플러스원(pages/kimss07/index.html)   만든 사람: 김성수(kimss07)
   맡은 기능: 플러스원 페이지(쓰는 API: [개발계정]행정안전부 한국지역정보개발원_(전국 통합데이터) 전국 공영자전거 실시간 정보, BIKE_KEY)
   수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
   생성형 AI 사용 기록: 있음 / 내 사이트 README.md의 생성형 AI 사용 내역에 기록 */

let bikeItems = [];

function renderBikeList(list) {
  const result = document.getElementById("result");
  const filterInput = document.getElementById("bike-filter");
  const keyword = filterInput ? filterInput.value.trim().toLowerCase() : "";

  const filtered = keyword
    ? list.filter((item) => JSON.stringify(item).toLowerCase().includes(keyword))
    : list;

  if (!Array.isArray(filtered) || filtered.length === 0) {
    setState(result, "empty", "찾은 결과가 없습니다.");
    return;
  }

  setState(result, "done", "");
  const cards = filtered.slice(0, 30).map((item) => {
    const title = item.stationName || item.rentNm || item.name || item.title || "공영자전거 대여소";
    const addr = item.stationAddr1 || item.addr || item.roadAddr || item.region || "위치 정보 확인 필요";
    const count = item.parkingBikeTotCnt ?? item.rackTotCnt ?? item.bikeCnt ?? item.cnt ?? "-";
    return (
      '<article class="bike-card">' +
      "<h2>" + escapeHTML(String(title)) + "</h2>" +
      "<p>위치: " + escapeHTML(String(addr)) + "</p>" +
      "<p>현황: " + escapeHTML(String(count)) + "</p>" +
      "</article>"
    );
  });

  result.innerHTML = '<div class="bike-grid">' + cards.join("") + "</div>";
}

// app.js : 키가 필요한 API를 불러와 결과 칸에 넣기(4단계). 주석을 따라 여러분이 채웁니다
async function loadPlusOne() {
  const result = document.getElementById("result");
  const key = getKey("BIKE_KEY");   // 내 폴더 keys.js의 키(대문자와 밑줄, _KEY로 끝냄)
  if (key === "") {
    setState(result, "error", "이 폴더의 keys.js에 BIKE_KEY가 없습니다");
    return;
  }
  setState(result, "loading", "불러오는 중입니다.");
  try {
    // 1. 주소 조립: 키는 위의 key를 넣고(공공데이터포털은 Encoding 키 그대로), 입력값은 encodeURIComponent로 감쌉니다.
    const url = "https://apis.data.go.kr/B551982/pbdo_v2?serviceKey=" + encodeURIComponent(key);

    // 2. 불러오기: const data = await fetchJSON(url);  (XML만 주는 API는 fetchXML(url, "item"))
    const data = await fetchJSON(url);

    // 3. 응답 경로 찾기: console.log(data)로 펼쳐 보며 화면에 쓸 값의 경로를 찾습니다(예: data.response.body.items.item).
    console.log("pbdo_v2 응답:", data);
    const rows =
      data?.response?.body?.items?.item ??
      data?.body?.items?.item ??
      data?.data ??
      data?.items ??
      [];
    bikeItems = Array.isArray(rows) ? rows : [rows].filter(Boolean);

    // 4. 화면에 넣기: setState(result, "done", "") 뒤 값을 result에 넣습니다(HTML로 넣을 때는 escapeHTML).
    //    0건이면 setState(result, "empty", "찾은 결과가 없습니다.")
    renderBikeList(bikeItems);
  } catch (err) {
    setState(result, "error", "불러오지 못했습니다(" + err.message + ")");
  }
}

document.getElementById("bike-filter").addEventListener("input", () => {
  renderBikeList(bikeItems);
});

loadPlusOne();