// 도시와 명소. lat/lon, h = 핀의 해발 높이(m, 대략), range = 카메라 거리(m)
// geoid = 그 도시의 지오이드 높이(타원체 높이 = 해발 + geoid). 구글 3D 타일은 타원체 높이를 쓴다.
window.CITIES = [
  {
    id: "nyc", region: "미주", ko: "뉴욕", en: "New York", geoid: -33, ground: 10,
    view: { lat: 40.7128, lon: -74.006, range: 9000, heading: 30, pitch: -28 },
    spots: [
      { ko: "자유의 여신상", en: "Statue of Liberty", lat: 40.68925, lon: -74.0445, h: 93, range: 700, d: "1886년 프랑스가 선물. 배터리 파크에서 리버티섬 페리를 타요." },
      { ko: "원 월드 트레이드 센터", en: "One World Trade Center", lat: 40.71274, lon: -74.01338, h: 541, range: 1600, d: "미국 최고층 541m. 100~102층 원 월드 전망대." },
      { ko: "9·11 메모리얼", en: "9/11 Memorial", lat: 40.71148, lon: -74.0134, h: 10, range: 600, d: "쌍둥이 빌딩이 서 있던 자리의 두 추모 연못." },
      { ko: "월스트리트 · 황소상", en: "Wall Street · Charging Bull", lat: 40.70555, lon: -74.01344, h: 10, range: 500, d: "볼링그린의 돌진하는 황소상은 인증샷 명소." },
      { ko: "브루클린 브리지", en: "Brooklyn Bridge", lat: 40.70608, lon: -73.99686, h: 84, range: 900, d: "1883년 개통. 맨해튼에서 브루클린까지 걸어서 건너요." },
      { ko: "덤보", en: "DUMBO", lat: 40.7033, lon: -73.98946, h: 20, range: 600, d: "워싱턴 스트리트에서 맨해튼 브리지를 배경으로 찍는 사진 명소." },
      { ko: "첼시 마켓", en: "Chelsea Market", lat: 40.74242, lon: -74.0061, h: 25, range: 600, d: "랍스터와 먹거리가 모인 실내 시장." },
      { ko: "하이라인", en: "The High Line", lat: 40.748, lon: -74.0048, h: 12, range: 700, d: "옛 고가 철길을 살린 2.3km 공중 공원." },
      { ko: "베슬 · 엣지 전망대", en: "Vessel · Edge", lat: 40.75374, lon: -74.0023, h: 46, range: 800, d: "허드슨 야드의 벌집 구조물과 100층 야외 전망대 엣지." },
      { ko: "엠파이어 스테이트 빌딩", en: "Empire State Building", lat: 40.74844, lon: -73.985664, h: 443, range: 1400, d: "1931년 완공. 86층·102층 전망대." },
      { ko: "코리아타운", en: "Koreatown · 32nd St", lat: 40.7476, lon: -73.9868, h: 12, range: 500, d: "32번가 브로드웨이~5번가 사이 한식당 거리." },
      { ko: "타임스스퀘어", en: "Times Square", lat: 40.758, lon: -73.9855, h: 15, range: 600, d: "브로드웨이 뮤지컬 극장가. 새해 볼드롭이 열려요." },
      { ko: "록펠러 센터 · 탑 오브 더 락", en: "Rockefeller Center", lat: 40.75874, lon: -73.9787, h: 260, range: 1000, d: "70층 전망대. 겨울엔 트리와 스케이트장." },
      { ko: "서밋 원 밴더빌트", en: "SUMMIT One Vanderbilt", lat: 40.7531, lon: -73.9787, h: 427, range: 1200, d: "거울로 꾸민 전망대. 그랜드 센트럴 바로 옆." },
      { ko: "센트럴파크", en: "Central Park", lat: 40.7812, lon: -73.9665, h: 30, range: 3000, d: "여의도공원의 약 15배 크기 도심 공원." },
      { ko: "메트로폴리탄 미술관", en: "The Met", lat: 40.7794, lon: -73.9632, h: 35, range: 800, d: "세계적 미술관. 한국실도 있어요." }
    ]
  },
  {
    id: "la", region: "미주", ko: "로스앤젤레스", en: "Los Angeles", geoid: -35, ground: 100,
    view: { lat: 34.06, lon: -118.32, range: 22000, heading: 0, pitch: -25 },
    spots: [
      { ko: "할리우드 사인", en: "Hollywood Sign", lat: 34.13410, lon: -118.32150, h: 490, range: 900, d: "리 산 비탈의 대형 글자. 그리피스 천문대에서 잘 보여요." },
      { ko: "그리피스 천문대", en: "Griffith Observatory", lat: 34.11850, lon: -118.30040, h: 345, range: 800, d: "LA 시내와 할리우드 사인이 한눈에. 입장 무료." },
      { ko: "할리우드 명예의 거리", en: "Hollywood Walk of Fame", lat: 34.10160, lon: -118.32670, h: 120, range: 700, d: "스타들의 별이 박힌 거리와 TCL 차이니즈 극장." },
      { ko: "유니버설 스튜디오 할리우드", en: "Universal Studios Hollywood", lat: 34.13810, lon: -118.35340, h: 200, range: 1400, d: "영화 테마파크와 스튜디오 투어." },
      { ko: "디즈니 콘서트홀", en: "Walt Disney Concert Hall", lat: 34.05530, lon: -118.24990, h: 110, range: 700, d: "프랭크 게리의 곡면 철판 건축. 다운타운의 상징." },
      { ko: "LA 코리아타운", en: "Koreatown LA", lat: 34.06190, lon: -118.30080, h: 90, range: 1500, d: "윌셔 대로 주변 미국 최대 한인타운." },
      { ko: "베벌리힐스 로데오 드라이브", en: "Rodeo Drive", lat: 34.06760, lon: -118.40050, h: 80, range: 800, d: "명품 거리와 베벌리힐스 사인." },
      { ko: "게티 센터", en: "Getty Center", lat: 34.07800, lon: -118.47410, h: 270, range: 1000, d: "언덕 위 미술관과 정원. 입장 무료(주차 유료)." },
      { ko: "산타모니카 피어", en: "Santa Monica Pier", lat: 34.00920, lon: -118.49750, h: 10, range: 800, d: "관람차가 있는 해변 부두. 66번 국도의 끝." }
    ]
  },
  {
    id: "paris", region: "유럽", ko: "파리", en: "Paris", geoid: 45, ground: 35,
    view: { lat: 48.8566, lon: 2.3200, range: 9000, heading: 110, pitch: -28 },
    spots: [
      { ko: "에펠탑", en: "Eiffel Tower", lat: 48.85837, lon: 2.29448, h: 330, range: 1200, d: "1889년 만국박람회 때 세운 330m 철탑." },
      { ko: "개선문", en: "Arc de Triomphe", lat: 48.87380, lon: 2.29500, h: 50, range: 700, d: "샹젤리제 거리 끝. 꼭대기 전망대에서 방사형 도로가 보여요." },
      { ko: "루브르 박물관", en: "Louvre", lat: 48.86110, lon: 2.33640, h: 30, range: 900, d: "모나리자가 있는 세계 최대급 미술관과 유리 피라미드." },
      { ko: "노트르담 대성당", en: "Notre-Dame", lat: 48.85300, lon: 2.34990, h: 69, range: 700, d: "2019년 화재 뒤 복원해 2024년 12월 다시 문을 열었어요." },
      { ko: "오르세 미술관", en: "Musée d'Orsay", lat: 48.86000, lon: 2.32660, h: 30, range: 700, d: "옛 기차역을 바꾼 인상파 미술관." },
      { ko: "몽마르트르 · 사크레쾨르", en: "Sacré-Cœur", lat: 48.88670, lon: 2.34310, h: 83, range: 800, d: "파리에서 가장 높은 언덕 위 하얀 성당." }
    ]
  },
  {
    id: "tokyo", region: "아시아", ko: "도쿄", en: "Tokyo", geoid: 37, ground: 10,
    view: { lat: 35.6800, lon: 139.7600, range: 14000, heading: 0, pitch: -28 },
    spots: [
      { ko: "센소지", en: "Sensō-ji", lat: 35.71479, lon: 139.79672, h: 30, range: 600, d: "도쿄에서 가장 오래된 절. 가미나리몬의 큰 붉은 등." },
      { ko: "도쿄 스카이트리", en: "Tokyo Skytree", lat: 35.71005, lon: 139.81071, h: 634, range: 1800, d: "높이 634m 송신탑. 350m·450m 전망대." },
      { ko: "도쿄 타워", en: "Tokyo Tower", lat: 35.65858, lon: 139.74543, h: 333, range: 1100, d: "1958년 완공, 333m 붉은 탑." },
      { ko: "시부야 스크램블 교차로", en: "Shibuya Crossing", lat: 35.65950, lon: 139.70050, h: 15, range: 500, d: "한 번에 수천 명이 건너는 교차로. 시부야 스카이 전망대." },
      { ko: "도쿄도청 전망대", en: "Tokyo Metropolitan Gov. Bldg", lat: 35.68960, lon: 139.69170, h: 243, range: 1000, d: "신주쿠의 무료 전망대. 맑으면 후지산이 보여요." },
      { ko: "메이지 신궁", en: "Meiji Jingu", lat: 35.67640, lon: 139.69930, h: 40, range: 900, d: "하라주쿠 옆 숲속 신사." },
      { ko: "도쿄역", en: "Tokyo Station", lat: 35.68120, lon: 139.76710, h: 30, range: 700, d: "1914년 붉은 벽돌 역사." }
    ]
  },
  {
    id: "london", region: "유럽", ko: "런던", en: "London", geoid: 46, ground: 10,
    view: { lat: 51.5050, lon: -0.1100, range: 9000, heading: 90, pitch: -28 },
    spots: [
      { ko: "빅벤 · 국회의사당", en: "Big Ben", lat: 51.50070, lon: -0.12460, h: 96, range: 800, d: "템스강변의 시계탑(엘리자베스 타워)." },
      { ko: "런던 아이", en: "London Eye", lat: 51.50330, lon: -0.11960, h: 135, range: 800, d: "높이 135m 대관람차. 한 바퀴 약 30분." },
      { ko: "타워 브리지", en: "Tower Bridge", lat: 51.50550, lon: -0.07540, h: 65, range: 800, d: "1894년 개통한 도개교. 바로 옆 런던탑." },
      { ko: "버킹엄 궁전", en: "Buckingham Palace", lat: 51.50140, lon: -0.14190, h: 25, range: 900, d: "근위병 교대식이 열리는 왕궁." },
      { ko: "대영박물관", en: "British Museum", lat: 51.51940, lon: -0.12700, h: 30, range: 800, d: "로제타석이 있는 무료 박물관. 한국관도 있어요." },
      { ko: "세인트 폴 대성당", en: "St Paul's Cathedral", lat: 51.51380, lon: -0.09840, h: 111, range: 800, d: "큰 돔의 성당. 돔 위 전망대." },
      { ko: "더 샤드", en: "The Shard", lat: 51.50450, lon: -0.08650, h: 310, range: 1300, d: "서유럽 최고층급 310m 유리 빌딩 전망대." }
    ]
  }
];

// 2026-11-28 추가 도시: 명소·맛집 등은 research/<id>.json → extras.js
window.CITIES.push(
  { id: "seoul", region: "아시아", ko: "서울", en: "Seoul", geoid: 25, ground: 30, flat: true, view: { lat: 37.5550, lon: 126.9900, range: 13000, heading: 0, pitch: -30 }, spots: [] },
  { id: "beijing", region: "아시아", ko: "베이징", en: "Beijing", geoid: -9, ground: 45, view: { lat: 39.9000, lon: 116.3970, range: 13000, heading: 0, pitch: -30 }, spots: [] },
  { id: "shanghai", region: "아시아", ko: "상하이", en: "Shanghai", geoid: 10, ground: 5, view: { lat: 31.2300, lon: 121.4800, range: 8000, heading: 90, pitch: -25 }, spots: [] },
  { id: "singapore", region: "아시아", ko: "싱가포르", en: "Singapore", geoid: 8, ground: 10, view: { lat: 1.2750, lon: 103.8560, range: 7000, heading: 330, pitch: -25 }, spots: [] },
  { id: "dubai", region: "중동", ko: "두바이", en: "Dubai", geoid: -33, ground: 5, view: { lat: 25.1850, lon: 55.2650, range: 9000, heading: 45, pitch: -22 }, spots: [] },
  { id: "berlin", region: "유럽", ko: "베를린", en: "Berlin", geoid: 40, ground: 35, view: { lat: 52.5160, lon: 13.3900, range: 8000, heading: 90, pitch: -28 }, spots: [] },
  { id: "prague", region: "유럽", ko: "프라하", en: "Prague", geoid: 45, ground: 200, view: { lat: 50.0870, lon: 14.4130, range: 4500, heading: 270, pitch: -25 }, spots: [] },
  { id: "rome", region: "유럽", ko: "로마", en: "Rome", geoid: 48, ground: 30, view: { lat: 41.8960, lon: 12.4800, range: 7000, heading: 300, pitch: -28 }, spots: [] },
  { id: "florence", region: "유럽", ko: "피렌체", en: "Florence", geoid: 47, ground: 50, view: { lat: 43.7700, lon: 11.2550, range: 4000, heading: 0, pitch: -28 }, spots: [] },
  { id: "sf", region: "미주", ko: "샌프란시스코", en: "San Francisco", geoid: -32, ground: 20, view: { lat: 37.7950, lon: -122.4300, range: 11000, heading: 330, pitch: -25 }, spots: [] }
);
