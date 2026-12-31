# 말씀으로 여는 새해

[2027 송구영신예배 새해 말씀 페이지 열기](https://atocotton301.github.io/new-year-verse/)

![겨울밤 예배당과 펼친 성경](./assets/preview.jpg)

## 예배 중 사용

1. 화면 오른쪽 위의 **QR 코드**를 눌러 참석자에게 보여 주세요. [QR 이미지](./assets/join.png)를 별도로 사용할 수도 있습니다.
2. 각자 휴대폰에서 기도문을 읽고 **새해 말씀 받기**를 누르면 52구절 중 한 구절이 무작위로 표시됩니다.
3. 장절을 누르면 대한성서공회 사이트에서 해당 장을 읽을 수 있습니다. **이미지 저장**으로 말씀을 보관하거나 **말씀 공유**로 본문을 나눌 수 있습니다.

같은 기기의 같은 브라우저에서는 처음 받은 말씀을 다시 보여 줍니다. 기기를 함께 사용하면 같은 말씀이 표시됩니다. 브라우저 데이터가 삭제되거나 비공개 창을 닫으면 기록이 사라질 수 있습니다. 다른 사람과 같은 구절을 받을 수도 있습니다.

## 구성

별도 빌드 없이 정적 파일을 배포합니다. GitHub Pages의 배포 대상은 main 브랜치의 루트입니다. 로컬에서는 저장소 디렉터리에서 `python -m http.server 8080`을 실행하고 [미리 보기](http://localhost:8080/)를 엽니다.

- `verses.js`에 본문과 장절을 보관하며 줄바꿈은 가독성을 위해 추가했습니다.
- `app.js`는 브라우저의 localStorage에 연도별 성경 장절 식별자만 저장합니다. 별도 로그인, 서버 데이터베이스, 방문자 분석 기능이 없습니다.
- `image.js`는 브라우저에서 1080 × 1920 PNG 이미지를 만듭니다.
- 주소나 연도를 변경할 때는 메타 태그와 본문, 저장 키, 공유 이미지, QR 코드를 함께 갱신하세요. 웹폰트는 필요한 글자만 포함합니다.

## 출처

- [성경전서 개역한글판](https://www.bskorea.or.kr/bible/korbibReadpage.php?version=HAN&book=psa&chap=119&sec=105#focus) © 대한성서공회 1961. [대한성서공회 안내](https://www.bskorea.or.kr/bbs/board.php?bo_table=copyright_faq&wr_id=5)
- [고운바탕](./assets/GowunBatang-LICENSE.txt)과 [Noto Sans KR](./assets/NotoSansKR-LICENSE.txt)은 SIL Open Font License 1.1을 따릅니다.
- 겨울 풍경 및 성경 삽화는 이 페이지를 위해 AI로 생성했습니다.
