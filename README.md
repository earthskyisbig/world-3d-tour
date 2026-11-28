# 세계 도시 3D 투어

도시(뉴욕·LA·파리·도쿄·런던)를 고르고 명소를 누르면 그곳으로 날아가는 3D 지도. CesiumJS + 구글 실사 3D 타일.

- 키가 없으면 위성사진(Esri) 모드로 열린다. ⚙에서 Cesium ion 토큰이나 구글 Map Tiles API 키를 넣으면 실사 3D.
- 공개 기본 키는 `config.js`(Cesium ion 토큰은 Allowed URLs를 이 사이트로 제한).
- 명소는 `cities.js`, 맛집·쇼핑·요즘 뜨는 곳·숙소는 `research/<도시>.json`을 고친 뒤 `py build_extras.py`로 `extras.js`를 만든다(조사일 2026-11-28, 출처 링크 포함).
