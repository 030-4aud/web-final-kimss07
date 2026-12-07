# 주말 영화 & 공영자전거 보드
- 한 줄 소개 : 영화 상영작·박스오피스와 전국 공영자전거 실시간 정보를 함께 확인하려는 대학·기숙사 친구들을 위한 웹 보드
- 만든 사람 : 김성수(kimss07)
- 사이트 주소 : https://kimss07.github.io/web-final/
- 저장소 주소 : https://github.com/kimss07/web-final
- Velog 글 : https://velog.io/@kimss07/ (작성 후 실제 글 주소로 수정)
- 키 관리 : 키는 keys.js에 적어 저장소에 함께 올립니다(공개). 브라우저가 부르는 키는 어떻게 해도 배포 사이트에서 보이므로 무료 교육용 키만 씁니다.

## 페이지
| 페이지 | 파일 | 보여 주는 것 |
|---|---|---|
| 보드 | index.html, board.js, board.css | 실시간 상영 중 영화 목록, 평점 배지, 검색, 정렬, 찜 및 찜 모두 지우기 |
| 박스오피스 | boxoffice.html, boxoffice.js, boxoffice.css | 일별 박스오피스 순위 10편, 관객 수, TMDB 영화 포스터 매칭 |
| 상세 | detail.html, detail.js, detail.css | 포스터, 개봉일, 평점, 줄거리 및 목록에 없던 장르, 상영 시간(런타임) |
| 플러스원 | pages/kimss07/ | 전국 공영자전거 실시간 현황 조회 및 확인 |

## 사용 API
| API | 제공기관 | 대표 요청 주소(키 자리는 KEY) | 키 이름 | 쓰는 페이지 |
|---|---|---|---|---|
| TMDB | TMDB | https://api.themoviedb.org/3/movie/now_playing?api_key=KEY&language=ko-KR&region=KR | TMDB_KEY | 보드, 상세, 박스오피스(포스터) |
| KOBIS | 영화진흥위원회 | https://kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=KEY&targetDt=YYYYMMDD | KOBIS_KEY | 박스오피스 |
| [개발계정]행정안전부 한국지역정보개발원_(전국 통합데이터) 전국 공영자전거 실시간 정보 | 행정안전부 한국지역정보개발원 | https://apis.data.go.kr/B551982/pbdo_v2?serviceKey=KEY | BIKE_KEY | 플러스원 |

## 기능 확인표
| 기능 | 상태(완성, 일부, 없음) | 시연 방법 |
|---|---|---|
| 1 TMDB 실시간 목록 | 일부 | 보드 페이지 접속 후 상영 중 영화 목록과 평점 배지 표시 확인 |
| 2 요청을 바꾸는 검색 | 일부 | 검색창에 검색어 입력 후 Enter로 재요청 및 결과 갱신 확인 |
| 3 정렬 2가지 | 일부 | 정렬 옵션 2가지를 선택해 목록 순서 변경 확인 |
| 4 상세 두 번째 호출(목록에 없던 정보 2개) | 일부 | 영화 카드 클릭 후 상세 페이지에서 장르·상영 시간 등 추가 정보 확인 |
| 5 찜과 찜 모두 지우기 | 일부 | 영화 찜 토글, 찜 목록 확인 및 찜 모두 지우기 동작 확인 |
| 6 KOBIS 박스오피스 + TMDB 영화 포스터 매칭 | 일부 | 박스오피스 페이지에서 순위 목록과 포스터 매칭 결과 확인 |
| 플러스원 페이지(키가 필요한 API) | 일부 | `pages/kimss07/` 접속 후 공영자전거 실시간 데이터 조회 확인 |
| 도전 과제(했다면 이름) | 없음 | 해당 시 기능 이름 및 시연 절차 기재 |

## 주고받은 페이지
보낸 PR(아웃바운드: 내 플러스원을 받아 간 사람)

| 받아 간 사람 아이디 | PR 링크 |
|---|---|
| (동료 GitHub 아이디) | (PR URL) |

받은 PR(인바운드: 내 사이트 메뉴에 단 동료 페이지)

| 보낸 사람 아이디 | 페이지 이름 | PR 링크 |
|---|---|---|
| (동료 GitHub 아이디) | (동료 페이지 이름) | (PR URL) |

## 첫 사용자 의견과 고친 것
- 받은 의견 3줄 :
  1. (첫 사용자 피드백 1)
  2. (첫 사용자 피드백 2)
  3. (첫 사용자 피드백 3)
- 고친 것 1개 : (피드백을 반영해 수정한 내용 1가지)

## 생성형 AI 사용 내역 (없으면 "없음")
- 2026-12, web-final 저장소·GitHub Pages 설정, 기획서(`plan/index.html`) 및 `README.md` 초안 작성, 공공데이터포털 공영자전거 API 연동 방향 정리, 초안 검토 후 프로젝트 내용에 맞게 수정 반영, `README.md` 및 `plan/index.html`