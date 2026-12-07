/* 페이지: 플러스원(pages/kimss07/index.html)   만든 사람: 김성수(kimss07)
   맡은 기능: 플러스원 페이지(쓰는 API: [개발계정]행정안전부 한국지역정보개발원_(전국 통합데이터) 전국 공영자전거 실시간 정보, BIKE_KEY)
   수업 밖 문법: 없음(있으면 그 줄 위에 // 출처: 주석)
   생성형 AI 사용 기록: 있음 / 내 사이트 README.md의 생성형 AI 사용 내역에 기록 */

let allStations = [];

function extractRows(res) {
  const list =
    res?.response?.body?.items?.item ??
    res?.body?.items?.item ??
    res?.items ??
    res?.data ??
    [];

  if (Array.isArray(list)) {
    return list;
  }
  return list ? [list] : [];
}

function renderStations(rows) {
  const result = document.getElementById("result");
  const filterInput = document.getElementById("bike-filter");
  const keyword = filterInput ? filterInput.value.trim().toLowerCase() : "";

  const targets = keyword
    ? rows.filter((item) => JSON.stringify(item).toLowerCase().includes(keyword))
    : rows;

  if (targets.length === 0) {
    setState(result, "empty", "찾은 결과가 없습니다.");
    return;
  }

  setState(result, "done", "");

  const cards = targets.slice(0, 30).map((row) => {
    const stationName = row.stationName || row.rentNm || row.name || "대여소 정보 없음";
    const stationAddr = row.stationAddr1 || row.addr || row.roadAddr || "주소 정보 없음";
    const bikeCount = row.parkingBikeTotCnt ?? row.rackTotCnt ?? row.bikeCnt ?? "-";

    return (
      '<article class="bike-card">' +
      "<h2>" + escapeHTML(String(stationName)) + "</h2>" +
      "<p>위치: " + escapeHTML(String(stationAddr)) + "</p>" +
      "<p>현황: " + escapeHTML(String(bikeCount)) + "</p>" +
      "</article>"
    );
  });

  result.innerHTML = '<div class="bike-grid">' + cards.join("") + "</div>";
}

// app.js : 키가 필요한 API를 불러와 결과 칸에 넣기(4단계). 주석을 따라 여러분이 채웁니다
async function loadPlusOne() {
  const result = document.getElementById("result");
  const key = getKey("BIKE_KEY");   // 내 폴더 keys.js의 키(내 API의 키 이름으로 바꿈. 대문자와 밑줄, _KEY로 끝냄)
  if (key === "") {
    setState(result, "error", "이 폴더의 keys.js에 BIKE_KEY가 없습니다");
    return;
  }
  setState(result, "loading", "불러오는 중입니다.");
  try {
    // 1. 주소 조립: 키는 위의 key를 넣고(공공데이터포털은 Encoding 키 그대로), 입력값은 encodeURIComponent로 감쌉니다.
    // 예(공공데이터포털 TourAPI 대전 관광지, 요청 값은 활용가이드 최신판에서 확인):
    // const url = "https://apis.data.go.kr/B551011/KorService2/areaBasedList2?serviceKey=" + key +
    // "&MobileOS=ETC&MobileApp=Web&_type=json&numOfRows=10&pageNo=1&areaCode=3";
    const url = "https://apis.data.go.kr/B551982/pbdo_v2?serviceKey=" + key;

    // 2. 불러오기: const data = await fetchJSON(url);  (XML만 주는 API는 fetchXML(url, "item"))
    const data = await fetchJSON(url);

    // 3. 응답 경로 찾기: console.log(data)로 펼쳐 보며 화면에 쓸 값의 경로를 찾습니다(예: data.response.body.items.item).
    console.log(data);
    allStations = extractRows(data);

    // 4. 화면에 넣기: setState(result, "done", "") 뒤 값을 result에 넣습니다(HTML로 넣을 때는 escapeHTML).
    //    0건이면 setState(result, "empty", "찾은 결과가 없습니다.")
    renderStations(allStations);
  } catch (err) {
    setState(result, "error", "불러오지 못했습니다(" + err.message + ")");
  }
}

const bikeFilterInput = document.getElementById("bike-filter");
if (bikeFilterInput) {
  bikeFilterInput.addEventListener("input", () => {
    renderStations(allStations);
  });
}

loadPlusOne();