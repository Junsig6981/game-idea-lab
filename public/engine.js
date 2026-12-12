// Combinatorial Game Idea Engine — thousands of non-repeating combinations + deep keyword weaving
(function (global) {
  const DEFAULT_THEMES = [
    '시간 루프', '유령 지하철', '고장 난 AI', '심야 편의점', '하늘섬', '마법 학교',
    '폐기된 놀이공원', '기억 상점', '조선 암행어사', '우주 쓰레기장', '고양이 길드',
    '거인의 몸속', '사이버펑크 뒷골목', '저주받은 미술관', '드래곤 산후조리원',
    '퇴근 없는 야근 타워', '수상한 라디오국', '포션 암시장', '종이접기 왕국',
    '잠수함 연구실', '모래시계 사막', '인형극장', '꿈 해몽 사무소', '반려 슬라임 농장'
  ];

  const GENRE_DATA = {
    roguelike: {
      label: '⚔️ 로그라이크',
      roles: ['견습 기사', '데이터 도둑', '시간 감시자', '유물 수집가', '그림자 술사', '퇴마사', '개조 로봇', '무명 용병'],
      verbs: ['베고 훔쳐서', '패링으로 튕겨내며', '지형을 뒤집으며', '동료를 제물로 바쳐', '적의 패턴을 복제해', '주사위를 굴려', '불빛을 비춰서', '속도를 깎아가며'],
      costs: ['체력 대신 남은 시간', '골드 대신 최대 체력', '스킬 쿨타임 대신 시야 범위', '이동 속도 대신 공격력', '기억 슬롯 하나', '방어구 내구도', '주인공의 감정 수치'],
      goals: ['최상층의 원흉을 깨운다', '무한 루프를 끊고 탈출한다', '흩어진 코어 조각을 맞춘다', '죽기 전까지 최고 기록을 깎는다', '봉인된 보스의 정체를 밝힌다'],
      loops: [
        '15초 방 클리어 → 3지선다 변이 → 다음 방 리스크 선택',
        '전투로 재화 파밍 → 모닥불에서 장비 융합 → 보스 패턴 해금',
        '미니맵 3갈래 중 하나 선택 → 저주 스택 쌓기 → 대박 상자 도박',
        '웨이브 돌파 → 무작위 패시브 드래프트 → 시너지 폭발 구간 진입',
        '탐험 중 단서 수집 → 상점에서 스킬 개조 → 중간 보스 돌파',
        '짧은 60초 스테이지 → 남은 시간만큼 보상 배율 증가 → 상점 쇼핑',
        '적 처치 시 즉석 무기 교체 → 콤보 게이지 유지 → 피버 타임 진입'
      ],
      twists: [
        '공격 버튼이 아예 없고 대시·패링으로 적 탄환을 되받아쳐야만 데미지가 들어간다',
        '죽은 자리에 내 유령이 남아서 다음 판에 내가 오면 옆에서 같이 싸워준다',
        '인벤토리 자체가 물리 퍼즐이라 아이템끼리 부딪히면 효과가 합쳐지거나 깨진다',
        '보스를 잡으면 다음 판부터 그 보스의 스킬을 기본 공격으로 쓸 수 있다',
        '모든 방에 제한 시간이 있고, 적을 때릴 때만 시계가 0.5초씩 늘어난다',
        '내 캐릭터가 강해질수록 던전 안의 함정과 상점 가격도 같이 진화한다',
        '무기가 아니라 몬스터를 포획해서 내 스킬 슬롯에 끼워 사용한다',
        '화면 밝기(랜턴)를 줄일수록 공격력이 3배가 되지만 적이 안 보인다'
      ],
      stories: [
        '모든 주민이 같은 10분을 반복하는 세계에서 주인공만 기억을 갖고 진실을 찾는다',
        '성 꼭대기에서 타임루프를 걸어둔 최종 보스가 사실 실패를 막으려던 미래의 나였다',
        '손에 든 무기가 매 층마다 말을 걸며, 특정 적을 만날 때마다 숨겨진 과거를 털어놓는다',
        '던전은 사실 거대한 실험실이었고, 플레이어의 죽음 데이터 자체가 AI를 학습시키고 있었다',
        '사라진 동료를 찾으러 들어갔는데, 보스방마다 동료의 기억 조각이 괴물로 변해 있다',
        '마을을 구하러 떠났지만, 정작 내가 던전을 깰 때마다 바깥 세상의 계절이 10년씩 흐른다'
      ],
      econs: [
        '영구 스탯 업그레이드 0%, 오직 새 기믹 방과 조합식만 해금되는 순수 실력형 성장',
        '상점에서 물건을 살 때마다 보스의 페이즈가 하나씩 추가되는 저주받은 코인 경제',
        '재화를 쓰지 않고 모아둘수록 공격력이 오르는 "구두쇠 빌드" vs 다 털어 쓰는 빌드',
        '적에게서 뺏은 부품을 분해해 임시 버프 물약을 즉석 제조하는 자원 순환'
      ],
      levels: [
        '3갈래 갈림길 중 안 고른 길의 몬스터들이 합쳐져 다음 층 엘리트 방에 난입한다',
        '10초마다 뒤쪽 바닥이 무너져 내려서 한 곳에 머물 수 없는 강제 전진 맵',
        '낮과 밤이 30초마다 바뀌며, 낮엔 안전한 길이 밤엔 가시밭과 비밀 통로로 바뀐다',
        '한 화면 크기 방들이 레고처럼 붙어 있어 벽을 부수면 지름길이나 상점이 튀어나온다'
      ],
      arts: [
        '거친 흑백 잉크 판화 스타일 위에 적의 공격 예고선과 스킬만 강렬한 형광 네온으로 띄운다',
        '배경 비트에 맞춰 패링·회피하면 타격음이 악기 트랙처럼 겹쳐져 BGM이 완성된다',
        '도트 캐릭터가 움직일 때마다 종이 질감의 잔상이 흩날리는 스톱모션 감성',
        '스킬을 쓸 때마다 카메라가 찰지게 흔들리고 만화 효과음 텍스트가 화면에 박힌다'
      ],
      refs: [
        '하데스(손맛) × 백팩 배틀즈(가방 퍼즐) — 짧은 15분 컷 빌드에 중독되는 스팀/모바일 유저',
        '슬레이 더 스파이어 × 크립트 오브 더 네크로댄서 — 리듬감과 전략 선택이 맞물린 액션 팬',
        '리스크 오브 레인 × 뱀서라이크 — 화면을 뒤덮는 시너지 쾌감을 좋아하는 캐주얼 코어층'
      ]
    },
    tycoon: {
      label: '🏪 타이쿤 · 경영',
      roles: ['초보 점장', '야간 알바생', '암시장 상인', '수리공', '배달국장', '마법 약사', '길드 매니저', '푸드트럭 사장'],
      verbs: ['재료를 조합해 팔고', '손님 표정을 읽어 흥정하고', '동선을 최적화해서', '비밀 레시피를 개발해', '소문을 퍼뜨려 단골을 모으고', '직원 성격을 배치해'],
      costs: ['매일 뛰는 임대료', '까다로운 위생 등급', '변덕스러운 재료 시세', '손님의 인내심 게이지', '라이벌 가게의 방해 공작', '밤마다 줄어드는 전기세'],
      goals: ['30일 안에 건물주를 꺾는다', '도시 전설의 1등 매장을 세운다', '숨겨진 VIP 단골의 의뢰를 푼다', '프랜차이즈의 매수 제안을 버텨낸다'],
      loops: [
        '오전 시세 확인 및 사재기 → 오후 60초 피크타임 미니게임 → 밤 정산 및 인테리어 확장',
        '손님 주문 파악 → 즉석 제작·흥정 → 평판 태그 누적 → 특수 손님 해금',
        '재료 채집/발주 → 직원 구역 배치 → 병목 구간 직접 뛰어들기 → 매출 목표 달성',
        '낮에는 평범한 장사 → 셔터 내린 밤에는 비밀 손님 거래 → 자금 세탁 및 업그레이드'
      ],
      twists: [
        '메뉴판에 정가가 없고, 손님의 말투와 표정을 보고 가격을 부르는 눈치 흥정 시스템',
        '레시피를 망쳐서 나온 괴식이 오히려 특정 마니아층에게 3배 비싸게 팔린다',
        '가게 평점이 오를수록 진상 손님과 스파이 손님도 같이 섞여 들어온다',
        '직원을 많이 뽑을수록 매출은 오르지만 직원들끼리 사내 연애나 다툼 이벤트가 터진다',
        '손님이 돈 대신 "기억", "행운", "내일의 1시간" 같은 추상적인 대가를 지불한다',
        '가게 위치가 고정되어 있지 않고 매일 다른 동네로 트럭/비행선을 몰고 이동한다'
      ],
      stories: [
        '빚더미와 함께 물려받은 구석진 가게를 살려내며 동네 사람들의 사연을 하나씩 해결한다',
        '대기업 프랜차이즈가 골목 상권을 밀어버리기 전, 한 달 안에 매출 1위를 증명해야 한다',
        '사실 이 가게는 멸망 직전 도시에서 유일하게 사람들이 웃을 수 있는 마지막 쉼터였다',
        '단골 중 한 명이 도시의 거물인데, 아무도 모르게 평범한 손님인 척 매일 들른다'
      ],
      econs: [
        '매일 아침 뉴스에 따라 재료 값이 5배까지 널뛰기해 사재기와 대체 레시피가 핵심',
        '단골 호감도를 올리면 돈 대신 희귀 설계도나 공짜 홍보 효과를 얻는다',
        '인테리어 가구 배치에 따라 손님 회전율과 팁 확률이 실시간으로 바뀐다'
      ],
      levels: [
        '좁은 골목 노점에서 시작해 2층 테라스, 지하 비밀 창고까지 수직 확장되는 매장',
        '비가 오거나 축제가 열리는 날에는 평소와 전혀 다른 손님과 특수 주문이 몰려온다',
        '주말마다 열리는 야시장 토너먼트에서 라이벌 가게와 실시간 매출 대결을 펼친다'
      ],
      arts: [
        '미니어처 장난감 상자 같은 쿼터뷰 3D 틸트시프트와 통통 튀는 파스텔 UI',
        '병 부딪히는 소리, 계산기 두드리는 소리, 보글보글 끓는 소리가 섞인 힐링 ASMR',
        '만화 말풍선으로 손님 감정이 1초 만에 읽히는 직관적인 캐릭터 표정 연출'
      ],
      refs: [
        '포셔노믹스 × 데이브 더 다이버 — 장사 손맛과 밤낮 루프의 중독성을 즐기는 유저',
        '굿 피자 그레이트 피자 × 투 포인트 호스피탈 — 유쾌한 손님 응대와 매장 경영 팬'
      ]
    },
    coop: {
      label: '🏃 협동 탈출 · 로블록스',
      roles: ['신입 알바생 4인조', '실험체 팀', '도굴꾼 파티', '야간 경비원들', '수습 마법사들', '배송 기사 팀'],
      verbs: ['서로 밧줄로 묶인 채', '역할을 나눠 무전하며', '무거운 보물을 들고 뛰며', '함정을 몸으로 막아주며', '한 명씩 시야가 다른 상태로'],
      costs: ['팀원의 신뢰도', '제한된 손전등 배터리', '보이스 소음 데시벨', '전리품 무게 페널티', '줄어드는 산소 잔량'],
      goals: ['경보가 울리기 전 엘리베이터에 탄다', '최소 1명 이상 살아서 출구를 연다', '목표 금액을 채워 정산을 마친다'],
      loops: [
        '로비 장비 세팅 → 구역 진입 & 파밍 → 돌발 경보 발생 → 출구까지 전력 질주',
        '2인 동시 스위치 조작 → 1인 망보기 → 트랩 돌파 → 다음 층 체크포인트',
        '단서 조각 각자 확인 → 보이스/핑으로 조합 → 잠금 해제 → 보스 추격전'
      ],
      twists: [
        '보이스챗이나 채팅 소리가 클수록 괴물이 그 소리를 듣고 정확히 달려온다',
        '매 라운드 플레이어 중 1명만 진짜 출구가 보이고, 1명만 함정이 보여서 말로 맞춰야 한다',
        '탈출 직전 혼자 문을 닫고 먼저 나가면 보상을 독식하지만, 다음 판엔 현상수배자가 된다',
        '팀원이 기절하면 업고 뛸 수 있는데, 던져서 스위치를 누르는 용도로도 쓸 수 있다',
        '비싼 전리품을 들수록 이동 속도가 느려져 친구를 버릴지 같이 끌고 갈지 갈등이 생긴다'
      ],
      stories: [
        '"시급 10만 원 야간 창고 정리" 공고를 보고 모인 알바생들이 수상한 시설에 갇힌다',
        '앞서 탈출한 줄 알았던 이전 팀들의 무전기 기록을 줍다 보니 충격적인 비밀이 드러난다',
        '사실 이 건물은 매 시간 구조가 재조립되는 거대한 생존 쇼의 세트장이었다'
      ],
      econs: [
        '탈출 수당으로 로비에서 웃긴 코스튬, 고성능 손전등, 친구 골탕먹이는 장난감 구매',
        '성능 과금 없이 팀플레이가 재밌어지는 이모트·스킨·로비 꾸미기 중심 BM'
      ],
      levels: [
        '주차장·보일러실·실험실 모듈이 매 판 랜덤으로 이어져 공략 암기가 통하지 않는 맵',
        '한 명이 거울 방에서 방향을 지시해 주면 나머지 팀원이 미로를 건너는 비대칭 기믹'
      ],
      arts: [
        '로우폴리 3D + 과장된 물리 랙돌로 넘어질 때마다 팔다리가 우스꽝스럽게 날아간다',
        '긴장감은 높되 효과음은 예능처럼 유쾌해서 공포 대신 비명과 웃음이 터지는 톤'
      ],
      refs: [
        '리썰 컴퍼니 × 체인드 투게더 — 디스코드 켜고 친구들과 떠들며 하는 2~4인 파티 게임',
        '로블록스 Doors × 피코 파크 — 직관적인 규칙과 배신·협동이 섞인 스트리밍 친화 게임'
      ]
    },
    deck: {
      label: '🃏 덱빌더 · 전략',
      roles: ['기억 해커', '타로 점술가', '스티커 장인', '도박사', '연금술사', '시간 경매인'],
      verbs: ['카드에 스티커를 덧발라', '상대 덱과 내 덱을 섞어', '보드 위치 시너지로', '남은 코스트를 이월해', '약한 카드를 태워버리며'],
      costs: ['손패 장수 자체가 체력', '한 턴 3초 제한시간', '사용할수록 닳는 카드 수명', '상대에게 넘어가는 폐기 카드'],
      goals: ['상대의 덱을 0장으로 말려 죽인다', '1턴 무한 콤보 점수를 돌파한다', '3막의 변칙 룰 보스를 꺾는다'],
      loops: [
        '드로우 → 보드 3×3 배치 → 연쇄 발동 → 상점에서 스티커/유물 개조',
        '카드 5장 중 2장 소각 → 덱 압축 → 핵심 콤보 순환 → 보스 패턴 카운터',
        '실시간 3초 턴 배틀 → 남은 코스트 방어 전환 → 다음 턴 폭발'
      ],
      twists: [
        '카드를 새로 줍는 대신, 기존 카드 위에 속성·코스트·연쇄 스티커를 겹쳐 붙여 개조한다',
        '맞으면 HP가 아니라 손패와 덱에서 카드가 날아가고, 덱이 0장이 되면 즉시 패배한다',
        '코스트를 아껴두면 상대 턴에 상대가 카드를 낼 때 함정 카드로 가로챌 수 있다',
        '처음부터 덱에 들어있던 0코스트 쓰레기 카드가 사실 모든 콤보의 시동 키였다'
      ],
      stories: [
        '기억을 카드로 거래하는 도시에서 잃어버린 과거를 되찾기 위해 타인의 덱과 승부한다',
        '어두운 오두막에서 정체불명의 딜러와 목숨을 건 카드 게임을 이어가며 규칙의 허점을 찾는다'
      ],
      econs: [
        '새 카드를 많이 주는 대신 기존 카드를 찢거나 합성하는 데 재화를 집중시키는 압축 경제',
        '유물 슬롯을 딱 3칸으로 제한해 매번 무엇을 버릴지 고민하게 만든다'
      ],
      levels: [
        '1막은 기본 룰, 2막은 코스트 역전, 3막은 손패 공개처럼 보스마다 게임 규칙 자체가 바뀐다',
        '전투 사이에 휴식처 대신 카드 개조소·도박장·암거래상 중 하나를 고른다'
      ],
      arts: [
        '기울일 때마다 반짝이는 홀로그램 호일 카드와 오컬트 타로 감성의 손그림 일러스트',
        '카드를 내려놓을 때마다 묵직한 타격음과 셔플 손맛이 살아있는 사운드 디자인'
      ],
      refs: [
        '발라트로 × 인스크립션 — 숫자 뻥튀기 도파민에 기묘한 서사와 룰 비틀기를 얹은 스타일',
        '슬레이 더 스파이어 × 마블 스냅 — 한 판이 짧고 직관적인 턴제 전략 팬'
      ]
    },
    narrative: {
      label: '📖 내러티브 · 미스터리',
      roles: ['유실물 센터 탐정', '야간 라디오 DJ', '질문 3개 심문관', '기억 복원사', '편의점 야간 알바'],
      verbs: ['대화 속 모순을 연결해', '시간대별로 잠입해', '거짓말을 선택해 판을 키우고', '남겨진 휴대폰 단서를 뒤져'],
      costs: ['용의자의 신뢰도 게이지', '질문 가능 횟수 3회 제한', '놓치면 사라지는 시간대'],
      goals: ['사건의 진짜 배후를 지목한다', '모든 인물을 속이고 혼자 빠져나간다', '과거의 잘못된 선택을 바로잡는다'],
      loops: [
        '현장 탐색 및 증거 수집 → 마인드맵 단서 연결 → 모순 찌르기 심문 → 분기 해금',
        '아침·점심·밤 시간대 이동 → NPC 위치/태도 변화 확인 → 숨겨진 대화 열기'
      ],
      twists: [
        '진실을 밝히는 루트뿐 아니라, 거짓말로 모두를 속여 넘기는 루트도 똑같이 엔딩까지 간다',
        '지금까지 플레이어가 모아 온 사건 수첩 자체가 사실 범인이 조작해 둔 가짜 기억이었다',
        '게임의 설정창, 세이브 파일 이름, 볼륨 바 안에 진짜 사건의 단서가 숨어 있다',
        '용의자마다 딱 3개의 질문만 할 수 있어 무엇을 묻고 무엇을 숨길지가 퍼즐이 된다'
      ],
      stories: [
        '어제까지 없던 낯선 문이 자취방 복도 끝에 생겼고, 문을 열자 10년 전 그날 밤이 펼쳐진다',
        '유실물 센터에 들어온 주인 모를 휴대폰의 사진첩과 메신저를 풀며 실종 사건의 진실을 쫓는다'
      ],
      econs: [
        '체력 대신 NPC 신뢰도가 깎이며, 신뢰도가 바닥나면 해당 루트가 영구히 잠긴다',
        '회차별 분기 트리 지도를 제공해 다른 선택지를 파고들고 싶게 만든다'
      ],
      levels: [
        '같은 사건을 용의자 5명의 시점에서 번갈아 플레이하며 퍼즐의 빈칸을 메운다',
        '클라이맥스에서는 3분 제한시간 안에 모은 증거 카드를 타이밍 맞게 들이미는 대질 신문'
      ],
      arts: [
        '웹툰·코믹스 패널처럼 대사에 맞춰 화면이 분할되고 클로즈업 컷인이 터지는 연출',
        '시계 초침, 키보드 타이핑, 멀리서 들리는 전철 소리 등 환경음 중심의 몰입형 사운드'
      ],
      refs: [
        '역전재판 × 허 스토리 — 증거를 들이미는 쾌감과 파편을 조합하는 추리 재미',
        '디스코 엘리시움 × 커피 톡 — 매력적인 대사와 세계관 몰입을 즐기는 스토리 팬'
      ]
    },
    puzzle: {
      label: '🧩 퍼즐 · 플랫포머',
      roles: ['그림자 도둑', '가위 요정', '시계탑 수리공', '시간 역행자', '색채 복원가'],
      verbs: ['조명 각도로 그림자를 이어', '화면 일부를 오려 붙여', '방 전체를 90도 회전해', '내 잔상을 남겨 스위치를 눌러'],
      costs: ['제한된 가위질 횟수', '빛이 닿으면 사라지는 발판', '되감기 3초 쿨타임'],
      goals: ['방 안의 모든 색을 되돌린다', '튜토리얼 동작 하나로 최종 방을 깬다', '최소 이동 별 3개를 달성한다'],
      loops: [
        '방 관찰 → 가설 세우기 → 10초 실행 → 0.3초 즉시 리트라이',
        '단일 기믹 학습 → 기믹 변주 → 이전 방 기믹과 복합 응용'
      ],
      twists: [
        '게임 UI의 일시정지 버튼이나 볼륨 슬라이더 위를 캐릭터가 직접 밟고 올라간다',
        '시간을 되돌리면 아까 움직였던 내 분신이 반투명 잔상으로 남아 대신 스위치를 밟아준다',
        '원근법으로 멀리 있는 거대한 달을 손으로 집어 화면 앞 열쇠구멍에 끼워 넣는다',
        '점프 버튼이 없고 방 전체의 중력 방향을 90도씩 돌려 굴러다닌다'
      ],
      stories: [
        '색을 잃어버린 거대한 미술관 속 그림들로 들어가 흩어진 조각을 되찾는 여정',
        '마지막 방의 탈출 열쇠가 사실 맨 처음 튜토리얼에서 배웠던 가장 사소한 동작이었다'
      ],
      econs: [
        '정답 스포일러 대신 관련 오브젝트만 살짝 반짝여 주는 단계별 시선 유도 힌트',
        '클리어는 누구나 쉽게, 고인물용으로는 최소 이동/최단 시간 챌린지 제공'
      ],
      levels: [
        '카메라 스크롤 없이 한 화면에 퍼즐 전체가 다 들어와 한눈에 고민할 수 있는 구성',
        '엔딩 후 유저가 직접 기믹 방을 만들어 코드로 공유하는 커스텀 맵 에디터'
      ],
      arts: [
        '배경은 차분하고 상호작용 오브젝트만 또렷하게 빛나는 고시인성 벡터 + 종이 질감',
        '퍼즐 스위치를 하나씩 풀 때마다 화음이 쌓여 클리어 순간 완성 멜로디가 터진다'
      ],
      refs: [
        '셀레스트 × 뷰파인더 — 쫀득한 조작감에 공간/시점을 비트는 아하! 모먼트',
        '바바 이즈 유 × 포탈 — "이게 되네?" 하고 숏폼으로 공유하기 좋은 두뇌 퍼즐 팬'
      ]
    },
    turnrpg: {
      label: '🛡️ 수집형 · 턴제 RPG',
      roles: ['은퇴 악당 길드장', '감정 조율사', '무기 교체 3인조', '길드 회계사', '계약 소환사'],
      verbs: ['적의 다음 턴을 밀어내며', '감정 상성을 뒤집어가며', '무기를 바꿔 직업을 전환해', '골드를 태워 턴을 사서'],
      costs: ['폭주 상태 2턴 시한부', '동료 간의 숨겨진 원한', '턴 순서를 당기는 골드 소모'],
      goals: ['기믹 보스의 약점 합을 깬다', '사라진 영웅들의 진실을 밝힌다', '저스펙 조합으로 주간 탑을 정복한다'],
      loops: [
        '던전 탐험 → 적 행동 예고 확인 → 합 맞대기 & 브레이크 → 모닥불 캠프 정비',
        '잡몹 구간 쾌적 스킵 → 보스전 수동 전략 공략 → 장비 옵션 세공'
      ],
      twists: [
        '불/물 속성 대신 분노·슬픔·평온·광기 감정이 상성으로 맞물려 스킬 효과가 뒤바뀐다',
        'HP가 0이 되어도 바로 죽지 않고 2턴간 "폭주 상태"로 버티며 역전 각을 본다',
        '캐릭터는 3명뿐이지만 손에 쥐여준 무기 조합에 따라 탱커가 힐러나 딜러로 변한다',
        '전투 중 골드를 태우면 적의 턴을 강제로 취소하고 내 턴을 끌어올 수 있다'
      ],
      stories: [
        '용사가 아니라 은퇴 후 자영업 중인 전직 마왕과 간부들을 설득해 다시 파티를 짠다',
        '전투 중 원한이 있는 동료끼리 배치하면 협동기 대신 서로 툴툴대는 특수 대사가 뜬다'
      ],
      econs: [
        '캐릭터 뽑기 스트레스 없이 스토리로 전원 영입, 장비 세공과 조합 연구에 집중',
        '한 번 깬 파밍 던전은 조건 없이 0원 즉시 소탕으로 숙제 피로도 제거'
      ],
      levels: [
        '스펙 찍어누르기가 아니라 공략 기믹을 풀면 저레벨 파티로도 깨지는 퍼즐형 보스전',
        '던전 중간 모닥불에서 버프 요리를 나눠 먹으며 동료의 숨겨진 사이드 스토리를 연다'
      ],
      arts: [
        '2.5D HD-2D 픽셀 아트 위에 동적 라이팅과 화려한 컷인 필살기를 얹은 비주얼',
        '보스 2페이즈 돌입 시 웅장한 보컬 테마곡이 터져 나오는 연출'
      ],
      refs: [
        '림버스 컴퍼니 × 옥토패스 트래블러 — 매력적인 캐릭터 서사와 합 맞대기 손맛',
        '페르소나 × 다키스트 던전 — 스타일리시한 UI와 긴장감 있는 파티 운영 팬'
      ]
    },
    rpg: {
      label: '🐉 RPG',
      roles: ['변경 괴물 사냥꾼', '몰락 영지의 마지막 영주', '배신자 기사', '용의 후계자', '혈족 검사', '떠돌이 연금술사', '성기사 견습', '폐광 마을 촌장'],
      verbs: ['검 한 자루로 파고들며', '전투 중 태세를 세 번 바꿔가며', '영지 주민을 먹여 살리면서', '용의 힘을 빌려', '파티를 둘로 쪼개 협공하고', '기사도 대신 생존을 택해', '날씨와 지형을 읽으며'],
      costs: ['검 내구도만큼 깎이는 방어력', '차오르면 아군까지 베는 용혈 게이지', '명성을 잃으면 닫히는 마을 상점', '동료와 맺은 신뢰 서약', '영지 창고의 식량과 목재', '한 번의 배신으로 사라지는 신용'],
      goals: ['영지를 되살리고 용의 봉인을 지킨다', '왕국을 배신한 진짜 배후를 끌어낸다', '혈족에 걸린 저주를 끊는다', '성전의 위선을 온 대륙에 폭로한다', '몰락한 문파를 다시 세운다'],
      loops: [
        '필드 탐험 → 몬스터 무리와 태세 전환 전투 → 캠프에서 거점 강화 → 지역 보스 격파',
        '마을 의뢰 3갈래 수주 → 어느 세력을 도울지 선택 → 마을 상점·동료 구성이 바뀜',
        '전투로 용혈 축적 → 태세 3단 전환 콤보 → 폭주 직전에 후퇴 → 보스 브레이크',
        '동료 영입 및 파티 시너지 편성 → 도시 의뢰 보드 순회 → 영지 시설 투자로 원정 거점 확장',
        '장비 분해·재련 → 무기 계보 스킬 해금 → 상위 몬스터 재도전 → 영지 방어전',
        '낮에는 필드 사냥, 밤에는 용의 형상으로 성채 잠입 → 아침에 평판 정산'
      ],
      twists: [
        '태세를 바꿀 때마다 적도 그 패턴을 학습해서, 같은 콤보가 두 번째에는 절반만 통한다',
        '체력이 아니라 용혈 게이지가 차오르고, 다 차면 아군까지 공격하는 폭주가 온다 — 강해질수록 위험해진다',
        '던전을 도는 동안 살아있는 영지가 습격받아, 원정에서 돌아오면 집과 주민이 사라져 있다',
        'NPC가 기억하는 내 평판이 실시간 스탯으로 남아, 도둑질 한 번이 몇 시간 뒤 마을 입장 금지로 돌아온다',
        '보스를 죽이지 않고 설득할 수 있고, 설득한 보스는 영지에 남아 농장·대장간을 운영한다',
        '낮엔 인간, 밤엔 용의 형상으로 강제 변신해서 같은 마을이 완전히 다른 던전이 된다',
        '무기를 뽑은 채로 마을에 들어가면 경비가 먼저 공격하고, 칼집에 넣으면 대화로 풀 수 있다'
      ],
      stories: [
        '용을 죽인 영웅의 후손으로 태어났지만, 마을이 기대하는 영웅이 아니라 용이 되고 싶은 사람의 이야기',
        '세금도 못 내는 몰락 영지를 살리려 성전에 빚을 졌고, 그 빚의 담보가 내 이름이 아니라 마을 사람들의 기억이었다',
        '파티원 전원이 각자 다른 왕국에서 온 스파이이고, 최종 보스전에서 누가 배신할지가 그동안의 대화 선택으로 정해져 있다',
        '봉인된 용이 사실 왕국의 식량을 책임지는 존재였고, 용을 죽이려는 성전과 용을 지키려는 마을 사이에서 선택해야 한다',
        '이미 한 번 왕국을 멸망시킨 기사가 시간을 되돌려 다시 시작했고, 이번 회차에서만 모든 NPC가 그를 기억하지 못한다'
      ],
      econs: [
        '골드가 아니라 식량·목재·명성 세 자원으로 영지를 돌리고, 원정 장비는 마을 창고에서 꺼내 쓴다',
        '장비를 팔지 않고 분해해 계보 스킬 포인트로 바꾸는 순환 — 무엇을 부숴 무엇을 배울지가 곧 빌드',
        '명성이 높을수록 상점 할인과 동료 영입이 쉬워지지만, 세금과 몬스터 습격 난이도도 같이 올라간다',
        '보스 설득에 성공하면 전리품 대신 매 시간 자원을 생산하는 시설이 영지에 남는다'
      ],
      levels: [
        '한 장의 큰 오픈 필드에서 마을·수도원·폐광이 이어지고, 길을 여는 순서에 따라 만나는 사람이 달라진다',
        '영지와 원정지가 실시간으로 맞물려, 원정 나간 사이 마을 방어전이 벌어지는 이중 무대',
        '보스마다 전용 아레나 규칙(용암 상승, 폭설, 밤, 좁은 다리)이 걸려 같은 스킬셋으로 다른 풀이를 요구한다',
        '성채 내부가 매 회차 방 배치가 바뀌지만 NPC 위치는 그대로여서, 지도보다 사람을 외워야 하는 맵'
      ],
      arts: [
        '서양 중세에 조선·북유럽을 섞은 저채도 수채화 배경 위에, 검격 궤적만 강한 채도로 튀는 연출',
        '현악과 북 중심의 라이브 오케스트라에 마을 환경음이 겹쳐, 전투가 끝나면 적막이 남는 사운드',
        '태세 전환마다 UI 테두리 색과 타격음이 통째로 바뀌어, 화면을 안 봐도 손맛으로 상태를 읽게 한다'
      ],
      refs: [
        '위쳐 3 × 젤다 브레스 오브 더 와일드 — 오픈 필드 탐험과 선택의 무게를 즐기는 싱글 RPG 팬',
        '다크 소울 × 드래곤 에이지 — 전투 손맛과 동료 서사를 함께 원하는 코어 RPG 층',
        '스카이림 × 문명 — 개인 모험과 영지 경영을 동시에 좋아하는 유저',
        '킹덤 컴 × 엘든 링 — 평판과 생존 압박이 만드는 몰입을 찾는 하드코어 RPG 유저'
      ]
    },
    fps: {
      label: '🎯 FPS',
      roles: ['총기 정비병', '드론 조종수', '용병 저격수', '경찰 협상관', '광산 경비대', '사설 소방대원', '해적 통신병', '민간인 구조대원'],
      verbs: ['한 발씩 장전하며', '벽을 뚫고 조준해', '드론으로 먼저 정찰하고', '소음기를 달아 조용히', '반동을 몸으로 눌러가며', '탄피를 회수하며', '엄폐물을 부수고 들어가'],
      costs: ['탄창 한 개', '요원의 정신력 게이지', '무기 열·내구도', '오발 한 발이 남기는 민간인 사상자', '남은 의료 키트 1개', '총성으로 올라가는 경계 수치'],
      goals: ['인질 5명을 전원 생환시킨다', '경보가 울리기 전 서버룸을 장악한다', '최소 총성으로 건물을 비운다', '한 발도 맞지 않고 웨이브를 넘긴다', '증거를 확보한 채 철수한다'],
      loops: [
        '브리핑 → 3분 잠입 → 짧은 교전 → 증거 확보 및 철수 → 장비 정비와 부품 조합',
        '웨이브 방어 → 탄약·부품 루팅 → 총기 개조 → 다음 웨이브 진입 위치 선택',
        '3라운드 짧은 대치 → 라운드마다 규칙 변칙(무음, 근접, 조명 차단) → 매치 보상',
        '정찰 드론 투입 → 실내 진입 경로 확정 → 목표 확보 → 탈출로 개척',
        '총격 한 번으로 경계 수치 상승 → 잠행으로 수치 하강 → 총성 0으로 클리어하면 예산 보너스'
      ],
      twists: [
        '조준경 배율을 올릴수록 잘 보이지만 주변 시야가 어두워져 옆에서 오는 적을 놓친다 — 배율이 곧 리스크',
        '적 표시나 피격 방향 UI가 전혀 없고 발소리·장전 소리만으로 위치를 읽는다',
        '발이 탄피를 밟으면 소리가 나서 위치가 노출된다 — 쏜 만큼 바닥이 내 위치를 기억한다',
        '적 시체가 엄폐물이 되지만 부수면 증거 인멸로 취급돼 점수가 깎인다',
        '체력 대신 호흡·손떨림 게이지가 핵심이라, 달리면 조준이 흔들린다 — 속도와 정확도의 교환',
        '총성을 낼수록 도시 경계 수치가 올라, 조용히 끝낸 작전은 보상이 두 배가 된다',
        '한 번 쓰러지면 부활이 아니라 동료가 끌고 나가야 하고, 그 동료는 작전 내내 다쳐서 느려진다'
      ],
      stories: [
        '45분 남은 테러 진압 작전을 네 요원의 시점으로 번갈아 겪고, 마지막에 누가 먼저 방아쇠를 당겼는지 밝힌다',
        '용병 계약서 조항 하나 때문에 아군을 사격해야 하는 순간이 오고, 계약 위반은 곧 회사 파산으로 이어진다',
        '표적이 매번 나와 똑같은 얼굴의 복제 인간이라, 지금 쏘는 게 나인지 확신할 수 없는 작전',
        '이미 폐쇄된 부대의 무전 기록이 지금 작전 채널에서 그대로 들려오기 시작한다'
      ],
      econs: [
        '판에 상관없이 총은 전부 열려 있고, 부품·소음기·조준경 조합과 훈련 포인트에만 돈을 쓴다',
        '탄약을 아껴 남긴 만큼 다음 작전 예산이 늘어나는 절약형 경제 — 낭비가 곧 다음 작전 난이도',
        '총기 도색·장비 스킨 등 코스메틱만 파는 경쟁 공정성 중심 BM',
        '회수한 증거와 탄피를 분석실에 넘겨 다음 작전의 적 배치 정보를 사는 정보 경제'
      ],
      levels: [
        '같은 아파트 한 채를 위·아래 층으로 나눠, 아래층 소리가 위층 적 행동을 바꾸는 수직 맵',
        '유리창 파괴와 문 개방 위치에 따라 엄폐물 배치가 전부 달라지는 파괴 가능 맵',
        '3분 컷 짧은 맵 다섯 개를 연속으로 잇는 타임어택 캠페인',
        '정전된 지하 주차장에서 손전등 하나로만 진행하고, 빛을 켜면 적이 먼저 보지만 나도 보이는 맵'
      ],
      arts: [
        '흑백 모니터 톤에 조준선과 피격 피드백만 형광색으로 남기는 하이컨트라스트 전술 뷰',
        '총성 직후 귀가 먹먹해지는 링잉과 심장 박동이 겹치는 사운드, 조용할수록 커지는 환경음',
        '장전·노리쇠 동작을 프레임 단위로 살린 무기 애니메이션과 무게가 느껴지는 카메라 흔들림'
      ],
      refs: [
        '레인보우 식스 시즈 × 그라운드 브랜치 — 한 발의 무게와 전술 합을 즐기는 택티컬 슈터 팬',
        '둠 이터널 × 슈퍼핫 — 멈추지 않고 파고드는 속도감을 원하는 액션 FPS 팬',
        '발로란트 × 카운터스트라이크 — 짧은 라운드와 팀 호흡을 즐기는 경쟁 FPS 유저',
        '에스케이프 프롬 타르코프 × 헌트 쇼다운 — 긴장과 손실의 무게를 즐기는 하드코어 유저'
      ]
    }
  };

  const historySet = new Set();
  function pickFresh(arr, exclude) {
    let candidates = arr.filter(x => x !== exclude && !historySet.has(x));
    if (!candidates.length) {
      candidates = arr.filter(x => x !== exclude);
    }
    if (!candidates.length) candidates = arr;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    historySet.add(chosen);
    if (historySet.size > 80) {
      const first = historySet.values().next().value;
      historySet.delete(first);
    }
    return chosen;
  }

  // ─────────────────────────────────────────────────────────────
  // 키워드 · 문장 설명 해석
  // ─────────────────────────────────────────────────────────────
  function parseKeywords(kwRaw) {
    if (!kwRaw) return [];
    const out = [];
    String(kwRaw).split(/[,\s/·]+/).forEach(part => {
      const k = part.trim();
      if (k && out.indexOf(k) < 0) out.push(k); // 같은 키워드를 두 번 넣어도 한 번만
    });
    return out;
  }

  // 받침 유무로 조사를 고른다 (한글 음절이 아니면 받침 없는 것으로 본다)
  function hasBatchim(word) {
    const s = String(word || '').trim();
    if (!s) return false;
    const code = s.charCodeAt(s.length - 1);
    if (code >= 0xac00 && code <= 0xd7a3) return (code - 0xac00) % 28 !== 0;
    return false;
  }
  function isRieul(word) {
    const s = String(word || '').trim();
    if (!s) return false;
    const code = s.charCodeAt(s.length - 1);
    return code >= 0xac00 && code <= 0xd7a3 && (code - 0xac00) % 28 === 8;
  }
  function eun(word) { return hasBatchim(word) ? '은' : '는'; }
  function iga(word) { return hasBatchim(word) ? '이' : '가'; }
  function gwa(word) { return hasBatchim(word) ? '과' : '와'; }
  function eul(word) { return hasBatchim(word) ? '을' : '를'; }
  function euro(word) { return hasBatchim(word) && !isRieul(word) ? '으로' : '로'; }
  function q(word) { return `'${word}'`; }

  // 문장 설명 정리 — 앞뒤 공백·구두점과 끝의 '게임'을 떼고 제목/전제로 쓴다
  function cleanDescription(raw) {
    return String(raw || '').replace(/\s+/g, ' ').trim().slice(0, 400);
  }
  function descriptionTitle(desc, maxLen) {
    let t = cleanDescription(desc)
      .replace(/[\s.!?~,，、]+$/, '')
      .replace(/(게임|겜)$/, '')
      .trim();
    const max = maxLen || 30;
    if (t.length > max) {
      const cut = t.lastIndexOf(' ', max);
      t = (cut > 10 ? t.slice(0, cut) : t.slice(0, max)) + '…';
    }
    return t;
  }
  function descriptionClause(desc, maxLen) {
    const t = cleanDescription(desc);
    const first = t.split(/[.!?]\s*/)[0] || t;
    const max = maxLen || 58;
    return first.length > max ? first.slice(0, max - 1) + '…' : first;
  }
  function clip(text, maxLen) {
    const t = String(text || '').replace(/\s+/g, ' ').trim();
    const max = maxLen || 28;
    if (t.length <= max) return t;
    const cut = t.lastIndexOf(' ', max);
    return (cut > 8 ? t.slice(0, cut) : t.slice(0, max)) + '…';
  }
  function shortTitle(raw, maxLen) {
    const t = String(raw || '').replace(/\s+/g, ' ').trim();
    const arrow = t.split('→')[0].trim();
    if (arrow && arrow !== t) return clip(arrow, maxLen || 22);
    return t.length <= (maxLen || 22) + 4 ? t : clip(t, maxLen || 22);
  }
  function endDot(text) {
    const t = String(text || '').trim();
    return /[.!?…]$/.test(t) ? t : t + '.';
  }

  // 키워드가 여러 개일 때 각 키워드에 맡길 역할 — 3개 이상도 하나도 버리지 않는다
  const KW_SLOTS = ['무대', '핵심 기믹', '자원·대가', '조연 캐릭터', '환경 규칙', '최종 목표'];
  function kwSlot(i) { return KW_SLOTS[i] || '추가 요소'; }
  function kwSlotLine(kws) {
    return kws.map((k, i) => {
      const slot = kwSlot(i);
      return `${q(k)}${eun(k)} ${slot}${euro(slot)}`;
    }).join(', ') + ' 기능한다';
  }
  function kwChain(kws) { return kws.map(q).join(' × '); }
  function kwAxis(kws) {
    if (!kws.length) return '';
    if (kws.length === 1) return `${q(kws[0])}${eul(kws[0])} 축`;
    return `${kws.map(q).join('·')}${eul(kws[kws.length - 1])} 축`;
  }
  function kwExtras(kws) {
    const extras = kws.slice(3);
    if (!extras.length) return '';
    return ` 여기에 ${extras.map(q).join(', ')}${iga(extras[extras.length - 1])} 조연·환경·아이템으로 매 판 다시 등장해 변주를 만든다.`;
  }

  function generateSeed(genreKey, kwRaw, description) {
    const g = GENRE_DATA[genreKey] || GENRE_DATA.roguelike;
    const kws = parseKeywords(kwRaw).slice(0, 6);
    const desc = cleanDescription(description);
    const descTitle = desc ? descriptionTitle(desc) : '';
    const descPremise = desc ? descriptionClause(desc) : '';
    const genreName = g.label.replace(/^[^\s]+\s+/, '');
    const role = pickFresh(g.roles);
    const verb = pickFresh(g.verbs);
    const cost = pickFresh(g.costs);
    const goal = pickFresh(g.goals);
    const costPart = `대가는 ${q(cost)}`;
    const descLead = descPremise ? `"${descPremise}" 상황에서 출발해 ` : '';

    // ① 키워드도 문장 설명도 없음 — 기본 테마 두 개를 충돌시킨다
    if (!kws.length && !desc) {
      const k1 = pickFresh(DEFAULT_THEMES);
      const k2 = pickFresh(DEFAULT_THEMES, k1);
      return pickFresh([
        {
          title: `${k1}의 ${role}`,
          body: `${q(k1)} 무대에서 ${verb} 성장하지만, 매 순간 ${costPart}${eul(cost)} 감당해야 하고 끝내 ${goal}.`
        },
        {
          title: `${k1} × ${k2}`,
          body: `${q(k1)}${gwa(k1)} ${q(k2)}${iga(k2)} 충돌하는 세계에서 ${role}${iga(role)} 되어 ${verb} ${goal}.`
        }
      ]);
    }

    // ② 문장 설명만 있음 — 그 상황을 1막으로 삼는다
    if (!kws.length && desc) {
      const theme = pickFresh(DEFAULT_THEMES);
      return pickFresh([
        {
          title: descTitle,
          body: `"${descPremise}" — 이 상황을 1막으로 삼아 ${q(theme)}${eul(theme)} 무대로 ${role}${iga(role)} ${verb} ${goal}. ${costPart}.`
        },
        {
          title: descTitle,
          body: `"${descPremise}"에서 시작해 ${q(theme)}까지 판이 넓어진다. ${role}${iga(role)} ${verb} 버티며 ${goal} — ${costPart}${eul(cost)} 매 순간 지불한다.`
        }
      ]);
    }

    // ③ 키워드 1~2개 — 무대 + 요소 조합
    if (kws.length < 3) {
      const k1 = kws[0];
      const k2 = kws[1] || pickFresh(g.roles);
      const picked = pickFresh([
        {
          title: descTitle || `${k1} 속의 ${k2} (${role})`,
          body: `${q(k1)} 배경에서 ${q(k2)} 요소를 활용해 ${verb} 진행하고, ${costPart}${eul(cost)} 걸며 ${goal}.`
        },
        {
          title: descTitle || `${k1} × ${k2} 변칙 ${genreName}`,
          body: `${role}${iga(role)} ${q(k1)}의 규칙과 ${q(k2)} 기믹을 엮어 ${verb} 판을 뒤집고, 결국 ${goal}. ${costPart}.`
        },
        {
          title: descTitle || `${k2}${euro(k2)} 굴러가는 ${k1}`,
          body: `평범한 시스템 대신 ${q(k1)}${gwa(k1)} ${q(k2)}${iga(k2)} 핵심 자원으로 작동하며, ${costPart} 리스크를 안고 ${goal}.`
        }
      ]);
      if (descLead) picked.body = descLead + picked.body;
      return picked;
    }

    // ④ 키워드 3개 이상 — 모든 키워드에 역할을 부여해 하나도 빠뜨리지 않는다
    const stage = kws[0];
    const hook = kws[1];
    const lever = kws[2];
    const extraLine = kwExtras(kws);
    const slotLine = kwSlotLine(kws);
    return pickFresh([
      {
        title: descTitle || kwChain(kws),
        body: `${descLead}${slotLine}. ${q(stage)} 무대에서 ${role}${iga(role)} ${verb} ${goal}. 매 사이클 ${q(cost)}${eul(cost)} 대가로 지불한다.${extraLine}`
      },
      {
        title: descTitle || `${stage} ${genreName}: ${hook} × ${lever}`,
        body: `${descLead}${slotLine}. ${q(hook)} 기믹이 ${q(lever)}${gwa(lever)} 맞물려 ${role}${iga(role)} ${verb} ${goal}.${extraLine || ` 대가는 ${q(cost)}.`}`
      },
      {
        title: descTitle || `${lever}${eul(lever)} 건 ${stage}의 ${role}`,
        body: `${descLead}${slotLine}. ${q(lever)}${eul(lever)} 중심 자원으로 굴리는 ${role}${iga(role)} ${q(stage)}에서 ${verb} ${goal}. 대가는 ${q(cost)}.${extraLine}`
      }
    ]);
  }

  // 노드 본문에서 문장 설명을 각 항목의 언어로 이어 붙인다
  const DESC_LINK = {
    loop: c => `"${c}"의 하루를 한 판 순환으로 압축하면`,
    story: c => `"${c}"에서 시작하는 이야기로 묶으면`,
    twist: c => `"${c}"의 규칙을 한 번 더 비틀면`,
    econ: c => `"${c}"에서 오가는 것을 자원으로 잡으면`,
    level: c => `"${c}"의 장소를 무대로 옮기면`,
    art: c => `"${c}"의 공기를 화면에 옮기면`,
    ref: c => `"${c}" 같은 정서를 기다린 유저에게`
  };

  function generateNode(genreKey, type, kwRaw, excludeTitle, description) {
    const g = GENRE_DATA[genreKey] || GENRE_DATA.roguelike;
    const kws = parseKeywords(kwRaw).slice(0, 6);
    const desc = cleanDescription(description);
    const k1 = kws[0];
    const k2 = kws[1];

    if (type === 'root') return generateSeed(genreKey, kwRaw, description);

    const map = {
      loop: g.loops,
      twist: g.twists,
      story: g.stories,
      econ: g.econs,
      level: g.levels,
      art: g.arts,
      ref: g.refs
    };
    const pool = map[type] || g.loops;
    const raw = pickFresh(pool, excludeTitle);

    // Format into crisp title + body, weaving keywords deeply when present
    const parts = raw.split('—').map(s => s.trim());
    let title = parts[0];
    let body = parts[1] || raw;
    if (parts.length === 1) {
      // 한 문장짜리 항목은 화살표/길이 기준으로 제목과 본문을 나눈다
      title = shortTitle(raw);
      body = raw;
    }

    if (kws.length) {
      // 키워드 1~2개는 축으로, 3개 이상은 각 키워드의 역할까지 밝혀 전부 엮는다
      const head = kws.length >= 3
        ? kwSlotLine(kws)
        : `${kwAxis(kws)}으로 삼는다`;
      const extras = kws.length >= 3 ? kwExtras(kws) : '';
      const descLink = desc && DESC_LINK[type]
        ? `${DESC_LINK[type](descriptionClause(desc))} — `
        : '';
      const kwPhrase = k2 ? `${q(k1)}·${q(k2)}` : q(k1);

      if (type === 'loop') {
        title = `${k1} 중심 루프: ${clip(title, 18)}`;
        body = `${head}. ${descLink}매 사이클 ${kwPhrase}${eul(k2 || k1)} 다시 보상으로 돌려받는 흐름 — ${endDot(raw)}${extras}`;
      } else if (type === 'story') {
        title = `${k1} 서사 훅`;
        body = `${head}. ${descLink}${kwPhrase}${eul(k2 || k1)} 세계관의 축으로 — ${endDot(raw)}${extras}`;
      } else if (type === 'twist') {
        title = `${k1} 기믹 비틀기`;
        body = `${head}. ${descLink}${kwPhrase} 특성을 역이용해 규칙을 깬다 — ${endDot(raw)}${extras}`;
      } else if (type === 'econ') {
        title = `${k1} 기반 재화·성장`;
        body = `${head}. ${descLink}${kwPhrase} 자원을 소모·축적하는 구조 — ${endDot(raw)}${extras}`;
      } else if (type === 'level') {
        title = `${k1} 무대·레벨`;
        body = `${head}. ${descLink}${kwPhrase} 환경 기믹이 작동하는 맵 — ${endDot(raw)}${extras}`;
      } else if (type === 'art') {
        title = `${k1} 톤앤매너`;
        body = `${head}. ${descLink}${kwPhrase} 분위기를 살리는 시청각 연출 — ${endDot(raw)}${extras}`;
      } else if (type === 'ref') {
        title = `${k1} 타겟·레퍼런스`;
        body = `${head}. ${descLink}${kwPhrase}${eul(k2 || k1)} 좋아할 팬층에 맞춘 조합 — ${endDot(raw)}${extras}`;
      }
    } else if (desc && DESC_LINK[type]) {
      // 키워드 없이 문장 설명만 있어도 각 노드가 그 상황에 붙어 있게 한다
      body = `${DESC_LINK[type](descriptionClause(desc))} — ${endDot(body)}`;
    }

    return { title, body };
  }

  // ─────────────────────────────────────────────────────────────
  // 🎯 히트 유형 진단 — 잘 팔리는 인디 게임 6+1 유형 (MGD / Chris Zukowski)
  //  ① 아름다운 그래픽 ② 하이 콘셉트 ③ 엄청난 중독성 ④ 끝없는 깊이
  //  ⑤ 소외된 팬층 챙기기 ⑥ 웃긴 샌드박스 +1 프렌드슬롭
  // ─────────────────────────────────────────────────────────────
  const HIT_ORDER = ['graphics', 'highconcept', 'addictive', 'depth', 'niche', 'sandbox', 'friendslop'];
  const HIT_STRENGTHS = ['강', '중', '약', '없음'];
  const HIT_GENRE_BIAS = {
    roguelike: { addictive: 2 },
    tycoon: { depth: 2, graphics: 1 },
    coop: { friendslop: 3, sandbox: 1 },
    deck: { addictive: 2, depth: 1 },
    narrative: { niche: 2, graphics: 1 },
    puzzle: { graphics: 2, highconcept: 1 },
    turnrpg: { niche: 1, depth: 1, addictive: 1 },
    rpg: { depth: 2, niche: 2 },
    fps: { addictive: 1, graphics: 1 }
  };

  const HIT_TYPES = {
    graphics: {
      label: '① 아름다운 그래픽',
      hookTail: '스크린샷 한 장으로 "와"가 나오는 유형',
      proof: { medium: '개발 중 스크린샷·GIF (출시 6~12개월 전부터 주 1회)', why: '플레이가 아니라 화면이 훅이므로, 완성 전 화면을 계속 보여주는 것 자체가 마케팅이 됩니다.' },
      trap: '그래픽만 좋고 플레이는 비슷하면 첫 리뷰가 "예쁜데 할 게 없다"가 됩니다.',
      action: '아트 노드를 문장이 아니라 실제 화면 콘셉트아트 1장으로 그려 이번 주에 GIF로 올려 보세요.',
      hint: '조명·색·질감처럼 화면을 결정하는 한 가지를 아트 노드에 못 박아야 합니다.',
      rules: [
        { b: 'art', re: /\S/, w: 3, why: '아트·연출 노드가 이미 채워져 있어 화면 한 장으로 말할 재료가 있습니다' },
        { b: 'all', re: /조명|빛|랜턴|그림자|채도|톤|질감|렌더|카메라|연출|배경/, w: 2, why: '시청각 연출 어휘가 컨셉 안에 있습니다' },
        { b: 'all', re: /도트|픽셀|HD-2D|2\.5D|수채화|잉크|스톱모션|로우폴리|쿼터뷰|틸트시프트|저채도/, w: 2, why: '화풍을 이름으로 특정해 비주얼 정체성이 한 줄로 설명됩니다' },
        { b: 'all', re: /미술관|그림|색을|조각|인형극|하늘섬|놀이공원|무지개/, w: 1, why: '소재 자체가 그림이 되는 컨셉입니다' }
      ]
    },
    highconcept: {
      label: '② 하이 콘셉트',
      hookTail: '한두 문장만 듣고 "해보고 싶다"가 나오는 유형',
      proof: { medium: '한 줄 소개 + 5분 무료 체험판', why: '설명이 아니라 체험으로 증명하는 유형 — 무료판을 먼저 풀어 입소문을 만듭니다.' },
      trap: '장르를 두 개 섞는 순간 하이 콘셉트가 아니라 설명이 필요한 게임이 됩니다 — 비틀기는 하나만, 나머지는 극단으로.',
      action: '비틀기를 한 문장 피치로 다시 씁니다: "○○인데 △△만 다르다" — 열 단어 안에 끝나야 합니다.',
      hint: '익숙한 장르에서 딱 하나만 비트는 문장(대신·없다·오직)이 필요합니다.',
      rules: [
        { b: 'twist', re: /\S/, w: 3, why: '비틀기 노드에 한 문장으로 요약되는 대비가 있습니다' },
        { b: 'all', re: /대신|없고|없다|아예|전부|오직|딱 하나|거꾸로|반대로|대가로/, w: 2, why: '극단적 대비 표현이 한 줄 피치의 재료입니다' },
        { b: 'root', re: /×|크로스/, w: 1, why: '제목이 두 요소의 충돌을 한 줄에 담았습니다' },
        { b: 'kw', re: /\S/, w: 1, why: '키워드가 익숙한 장르에 낯선 한 조각을 얹고 있습니다' }
      ]
    },
    addictive: {
      label: '③ 엄청난 중독성',
      hookTail: '스샷은 평범한데 한 판 하면 못 끊는 유형',
      proof: { medium: '데모(플레이 시간 측정) + 스트리머 플레이 영상', why: '재미가 스크린샷에 안 보이니 직접 해보게 하거나, 남이 빠져드는 모습을 보여줘야 합니다.' },
      trap: '중독성은 스크린샷에 안 보입니다 — 이미지 홍보만 돌리면 아무도 재미를 모릅니다.',
      action: '2주 안에 데모를 만들어 1판 평균 플레이 시간을 재세요 (목표: 절반이 25분 이상).',
      hint: '한 판이 몇 초·몇 분인지, 어떤 숫자가 눈덩이처럼 커지는지 정해야 합니다.',
      rules: [
        { b: 'loop', re: /\S/, w: 3, why: '코어 루프가 짧은 반복 단위로 끊겨 있습니다' },
        { b: 'all', re: /\d+\s*초|\d+\s*분|웨이브|콤보|한 판|턴|라운드|빌드|시너지|배율|클리어|파밍|드래프트/, w: 2, why: '반복 단위를 세는 어휘가 보입니다' },
        { b: 'all', re: /폭발|눈덩이|무한|숫자|배로|3배|10배|쾌감|손맛/, w: 2, why: '수치가 커지는 쾌감은 스크린샷에 안 잡히는 중독성 신호입니다' }
      ]
    },
    depth: {
      label: '④ 끝없는 깊이',
      hookTail: '시스템이 이야기를 계속 만들어 내는 유형',
      proof: { medium: '멀리서 잡은 한 컷 + 플레이어가 쓴 이야기', why: '시스템이 만든 판을 한 장에 담아 "이런 게 가능하다"를 보여주는 매체입니다.' },
      trap: '깊이형은 개발 기간이 아주 깁니다 — 첫 작품으로 잡으면 완성 전에 지칩니다.',
      action: '첫 작품이라면 깊이형은 줄이고, 작은 게임으로 먼저 타석을 세우세요.',
      hint: '재화·성장 노드나 레벨 노드에 조합·생산 구조가 있어야 합니다.',
      rules: [
        { b: 'econ', re: /\S/, w: 3, why: '재화·성장 노드가 시스템으로 이야기를 만들 구조를 갖고 있습니다' },
        { b: 'level', re: /\S/, w: 1, why: '레벨·맵 노드에 규칙 변주가 있어 반복해도 판이 달라집니다' },
        { b: 'all', re: /영지|마을|경영|자동화|생산|시설|경제|평판|관리|조합|공장|시뮬|투자|거점/, w: 2, why: '시스템이 이야기를 생성하는 깊이형 어휘가 있습니다' },
        { b: 'all', re: /분해|재련|개조|연구|계보|세공/, w: 1, why: '조합·개조 계통이 있어 파고들 여지가 있습니다' }
      ]
    },
    niche: {
      label: '⑤ 소외된 팬층 챙기기',
      hookTail: '"우리가 기다리던 그 게임"이 되는 유형',
      proof: { medium: '그 팬덤이 모이는 커뮤니티(디스코드·레딧·카페)에 먼저 공개', why: '만들기 전 검증이 가장 쉬운 유형 — 팬이 많은지, 원하는 신작이 없는지 먼저 확인합니다.' },
      trap: '팬덤 검증 없이 시작하면 "그 게임"이 아니라 "비슷한 게임"이 됩니다.',
      action: '타깃 팬덤 커뮤니티 3곳에서 이 컨셉 한 줄 반응을 먼저 확인하세요.',
      hint: '팬이 많고 신작이 끊긴 취향(설정·세계관)을 노려야 합니다.',
      rules: [
        { b: 'ref', re: /\S/, w: 2, why: '레퍼런스 노드가 이미 특정 팬층을 지목하고 있습니다' },
        { b: 'story', re: /\S/, w: 1, why: '스토리 훅이 있어 세계관을 원하는 층을 끌 수 있습니다' },
        { b: 'all', re: /조선|마법 학교|드래곤|기사|왕국|영지|판타지|서사|세계관|로어|후계자|혈족|성전/, w: 1, why: '기존 작품이 비워 둔 설정 취향이 보입니다' },
        { b: 'all', re: /기다리던|그 게임|팬|커뮤니티|마니아|충성/, w: 2, why: '팬덤을 직접 부르는 표현이 있습니다' }
      ]
    },
    sandbox: {
      label: '⑥ 웃긴 샌드박스',
      hookTail: '물리·버그·폭발로 웃긴 장면이 계속 터지는 유형',
      proof: { medium: '플레이어가 만든 클립 모음(숏폼)', why: '개발자가 웃긴 장면을 다 만들 필요 없이 판만 깔아주면 플레이어가 만들어 퍼뜨립니다.' },
      trap: '웃긴 장면을 개발자가 다 만들려 하면 샌드박스가 아니라 스크립트 게임이 됩니다.',
      action: '웃긴 장면은 직접 만들지 말고 물리·규칙만 정해 플레이어에게 맡기세요.',
      hint: '플레이어가 망가뜨릴 수 있는 물리·규칙 하나가 필요합니다.',
      rules: [
        { b: 'all', re: /물리|랙돌|폭발|부숴|부수|넘어|튕|던져|괴식|엉뚱|아무거나|자유도|샌드박스|웃긴|우스꽝|코미디|장난/, w: 2, why: '플레이어가 만드는 웃긴 장면이 계속 나올 재료입니다' },
        { b: 'ref', re: /개리|Goat|TABS|샌드박스|시뮬레이터/, w: 2, why: '레퍼런스가 이미 샌드박스 계열을 가리킵니다' },
        { b: 'all', re: /실패|망가|엉망|사고|구르|날아/, w: 1, why: '실패가 웃음이 되는 동작 어휘가 있습니다' }
      ]
    },
    friendslop: {
      label: '+1 프렌드슬롭',
      hookTail: '친구들과 음성 채팅하며 같이 망가지는 유형',
      proof: { medium: '친구 4인 묶음 구매 + 방송·클립', why: '구매 단위가 1명이 아니라 친구 무리 — 넷이 같이 망가지는 장면이 곧 광고입니다.' },
      trap: '혼자 하면 재미없습니다 — 1인 구매로는 안 팔리고, 친구가 없으면 첫인상이 비어 보입니다.',
      action: '친구 4인 기준으로 가격·로비·역할 분담을 설계하고 2~4개월 범위로 줄이세요.',
      hint: '친구가 같이 망가질 수 있는 역할 분담이나 보이스 요소가 필요합니다.',
      rules: [
        { b: 'all', re: /친구|팀|파티|협동|보이스|음성|함께|같이|4인|2~4인|멀티|분담/, w: 3, why: '구매 단위를 친구 묶음으로 만드는 표현이 이미 있습니다' },
        { b: 'ref', re: /리썰|체인드|피코|디스코드|파티/, w: 2, why: '레퍼런스가 친구 단위 구매를 전제로 합니다' },
        { b: 'loop', re: /로비|출구|탈출|정산|라운드|웨이브/, w: 1, why: '짧은 라운드 루프가 친구들과 여러 판 돌리기 좋습니다' }
      ]
    }
  };

  function hitSnip(s, n) {
    const t = String(s || '').replace(/\s+/g, ' ').trim();
    return t.length > n ? t.slice(0, n - 1) + '…' : t;
  }

  function hitBuckets(idea) {
    idea = idea || {};
    const b = { all: '', root: '', kw: '', desc: '', art: '', twist: '', loop: '', econ: '', level: '', story: '', ref: '' };
    b.root = `${idea.title || ''} ${idea.body || ''}`.trim();
    b.kw = String(idea.keywords || '').trim();
    b.desc = String(idea.description || '').trim();
    b.all = `${b.root} ${b.kw} ${b.desc}`.trim();
    (idea.nodes || []).forEach(n => {
      if (!n) return;
      const t = String(n.title || '').trim();
      const bd = String(n.body || '').trim();
      if (!t && !bd) return;
      // 제목이 본문 앞에 그대로 반복되면 한 번만 남긴다 (인용이 겹쳐 보이지 않게)
      const text = (t && bd && bd.indexOf(t) === 0) ? bd : `${t} ${bd}`.trim();
      b.all += ' ' + text;
      if (['art', 'twist', 'loop', 'econ', 'level', 'story', 'ref'].indexOf(n.type) >= 0) b[n.type] += ' ' + text;
    });
    return b;
  }

  function hitStrength(score) {
    if (score >= 5) return '강';
    if (score >= 3) return '중';
    if (score >= 1) return '약';
    return '없음';
  }

  function hitStrengthRank(s) {
    const i = HIT_STRENGTHS.indexOf(s);
    return i < 0 ? 3 : i;
  }

  function hitQuote(text, index) {
    const norm = String(text || '').replace(/\s+/g, ' ').trim();
    let start = Math.max(0, Math.min(index, norm.length) - 6);
    if (start > 0) {
      const sp = norm.indexOf(' ', start);
      if (sp >= 0 && sp - start <= 8) start = sp + 1;
    }
    let end = Math.min(norm.length, start + 44);
    if (end < norm.length) {
      const sp = norm.lastIndexOf(' ', end);
      if (sp > start + 16) end = sp;
    }
    return norm.slice(start, end) + (end < norm.length ? '…' : '');
  }

  function hitRead(idea, genreKey) {
    const gKey = GENRE_DATA[genreKey] ? genreKey : 'roguelike';
    const g = GENRE_DATA[gKey];
    const b = hitBuckets(idea);
    const bias = HIT_GENRE_BIAS[gKey] || {};
    const types = HIT_ORDER.map(key => {
      const t = HIT_TYPES[key];
      let score = 0;
      const quotes = [];
      t.rules.forEach(r => {
        const text = String(b[r.b] || '').replace(/\s+/g, ' ').trim();
        const m = text.match(r.re);
        if (!m) return;
        score += r.w;
        quotes.push({ why: r.why, quote: hitQuote(text, m.index) });
      });
      if (bias[key]) score += bias[key];
      return { key, label: t.label, score, strength: hitStrength(score), quotes };
    });
    return { g, gKey, b, types };
  }

  function diagnoseIdea(idea, genreKey) {
    idea = idea || {};
    const read = hitRead(idea, genreKey);
    const ranked = read.types.slice().sort((a, c) => c.score - a.score);
    let primary = ranked[0];
    if (primary.strength === '없음') primary = Object.assign({}, primary, { strength: '약' });
    const second = ranked[1];
    const secondary = second && second.score >= 3 ? second : null;
    const pt = HIT_TYPES[primary.key];

    const title = hitSnip(idea.title || read.g.label, 28);
    const oneLiner = hitSnip(idea.body || (idea.nodes && idea.nodes[0] && idea.nodes[0].body) || '', 44);
    const artSnippet = hitSnip(read.b.art || read.b.root, 34);
    const depthNoun = /영지/.test(read.b.all) ? '영지' : (/마을|도시/.test(read.b.all) ? '마을' : (/가게|매장/.test(read.b.all) ? '가게' : '판'));

    const hooks = {
      graphics: `플레이어가 친구에게 "이거 봐, ${artSnippet}"라고 말하거나 ${title}의 화면 한 장을 그대로 보여주고 싶어진다.`,
      highconcept: `플레이어가 친구에게 "${oneLiner || title}"라고 말하거나 5분 체험판 링크를 그대로 보여주고 싶어진다.`,
      addictive: `플레이어가 친구에게 "이거 한 판만 해봐"라고 말하거나 데모에서 한 판 더 누르는 자기 모습을 보여주고 싶어진다.`,
      depth: `플레이어가 친구에게 "내 ${depthNoun} 이렇게 됐어"라고 말하거나 ${title}의 판을 멀리서 잡은 한 컷을 보여주고 싶어진다.`,
      niche: `플레이어가 친구에게 "우리가 기다리던 그 게임 나왔다"고 말하거나 같은 팬덤 친구에게 링크를 보여주고 싶어진다.`,
      sandbox: `플레이어가 친구에게 "이것 봐"라며 방금 만든 웃긴 장면 클립을 보여주고 싶어진다.`,
      friendslop: `플레이어가 친구에게 "너 하나만 더 오면 4인 된다"고 말하거나 넷이 같이 망가지는 방송 장면을 보여주고 싶어진다.`
    };

    const weakHook = primary.score < 3;
    const summary = weakHook
      ? `${title} — 주 유형 후보는 ${primary.label}이지만 아직 공유 훅이 흐립니다. 훅을 한 문장으로 만드는 일이 먼저입니다.`
      : `${title} — 주 유형은 ${primary.label}${secondary ? `, 보조는 ${secondary.label}` : ''}. ${pt.hookTail}입니다.`;

    const types = read.types.map(t => {
      const def = HIT_TYPES[t.key];
      let evidence;
      if (t.quotes.length) {
        evidence = hitSnip(t.quotes.slice(0, 2).map(q => `${q.why} — "${q.quote}"`).join(' '), 140);
      } else if (t.score > 0) {
        evidence = `장르(${read.g.label}) 뼈대만으로 약하게 잡힙니다 — 이 유형의 근거는 아직 보드에 없습니다.`;
      } else {
        evidence = `아직 이 유형의 재료가 보드에 없습니다 — ${def.hint}`;
      }
      return { key: t.key, label: t.label, strength: t.strength, evidence };
    });

    const proof = [{ medium: pt.proof.medium, why: pt.proof.why }];
    if (secondary) {
      const st = HIT_TYPES[secondary.key];
      proof.push({ medium: `${st.proof.medium} (보조)`, why: st.proof.why });
    }

    const noneCount = types.filter(t => t.strength === '없음').length;
    const risks = [pt.trap];
    if (noneCount >= 4) {
      risks.push(`7개 중 ${noneCount}개 유형이 "없음" — 지금 상태로는 어느 매체로 알려도 훅이 흐립니다. 하나를 골라 강하게 키우세요.`);
    } else if (!secondary) {
      risks.push('주 유형 하나에만 기대고 있습니다 — 보조 유형을 하나 세우면 증명 매체를 두 개 쓸 수 있습니다.');
    } else {
      risks.push(HIT_TYPES[secondary.key].trap);
    }

    const actions = [pt.action];
    if (secondary) actions.push(HIT_TYPES[secondary.key].action);
    actions.push('주 유형 매체 1개에 이번 주 안에 실제로 한 번 올리고 반응을 기록하세요.');
    if (weakHook) actions.unshift('공유 훅을 먼저 한 문장으로 만드세요: "친구에게 ___라고 말하고 싶어지는가?"');

    return {
      summary,
      primary: { key: primary.key, label: primary.label, strength: primary.strength },
      secondary: secondary ? { key: secondary.key, label: secondary.label, strength: secondary.strength } : null,
      hook: hooks[primary.key],
      types,
      proof,
      risks,
      nextActions: actions.slice(0, 3),
      closing: '스스로에게: 지금 이 게임에서 남에게 퍼뜨리고 싶어지는 요소는 무엇인가요?',
      _src: 'local'
    };
  }

  function normalizeDiagnosis(raw) {
    const d = (raw && typeof raw === 'object') ? raw : {};
    const labelOf = key => (HIT_TYPES[key] ? HIT_TYPES[key].label : String(key || ''));
    const cleanStrength = s => (HIT_STRENGTHS.indexOf(s) >= 0 ? s : (/^강/.test(String(s)) ? '강' : (/^중/.test(String(s)) ? '중' : (/^약/.test(String(s)) ? '약' : '없음'))));

    const rawTypes = Array.isArray(d.types) ? d.types : [];
    const types = HIT_ORDER.map(key => {
      const found = rawTypes.find(t => t && (t.key === key || String(t.label || '').indexOf(HIT_TYPES[key].label.slice(1, 6)) >= 0));
      const f = found || {};
      return {
        key,
        label: HIT_TYPES[key].label,
        strength: cleanStrength(f.strength),
        evidence: hitSnip(f.evidence || f.reason || '모델 응답에 이 유형의 근거가 없습니다.', 140)
      };
    });

    const mkSide = side => {
      if (!side || typeof side !== 'object') return null;
      const key = HIT_ORDER.indexOf(side.key) >= 0 ? side.key : HIT_ORDER.find(k => String(side.label || '').indexOf(HIT_TYPES[k].label.slice(1, 6)) >= 0);
      if (!key) return null;
      const fallback = types.find(t => t.key === key);
      return { key, label: labelOf(key), strength: cleanStrength(side.strength || (fallback && fallback.strength)) };
    };

    let proof = d.proof;
    if (typeof proof === 'string') proof = [{ medium: proof, why: '' }];
    if (!Array.isArray(proof)) proof = [];
    proof = proof.filter(p => p && (p.medium || typeof p === 'string')).map(p => (typeof p === 'string' ? { medium: p, why: '' } : { medium: String(p.medium || ''), why: String(p.why || '') }));
    if (!proof.length) proof = [{ medium: HIT_TYPES.graphics.proof.medium, why: '주 유형에 맞는 매체를 먼저 하나 고르세요.' }];

    const risks = (Array.isArray(d.risks) ? d.risks : (d.risk ? [d.risk] : [])).map(r => String(r)).filter(Boolean);
    const nextActions = (Array.isArray(d.nextActions) ? d.nextActions : (Array.isArray(d.actions) ? d.actions : [])).map(a => String(a)).filter(Boolean).slice(0, 3);

    let primary = mkSide(d.primary);
    if (!primary) {
      const top = types.slice().sort((a, b) => hitStrengthRank(a.strength) - hitStrengthRank(b.strength))[0];
      primary = top ? { key: top.key, label: top.label, strength: top.strength } : { key: 'highconcept', label: HIT_TYPES.highconcept.label, strength: '약' };
    }
    const secondary = mkSide(d.secondary);

    return {
      summary: hitSnip(d.summary || `${primary.label} 중심의 기획입니다.`, 160),
      primary,
      secondary: secondary && secondary.key !== primary.key ? secondary : null,
      hook: String(d.hook || `플레이어가 친구에게 "${primary.label}"라고 말하고 싶어지는 장면을 아직 못 찾았습니다.`),
      types,
      proof,
      risks: risks.length ? risks : [HIT_TYPES[primary.key] ? HIT_TYPES[primary.key].trap : '공유 훅이 안 보이면 그것이 가장 큰 리스크입니다.'],
      nextActions: nextActions.length ? nextActions : (HIT_TYPES[primary.key] ? [HIT_TYPES[primary.key].action] : []),
      closing: String(d.closing || '스스로에게: 지금 이 게임에서 남에게 퍼뜨리고 싶어지는 요소는 무엇인가요?'),
      _src: d._src || 'ai'
    };
  }

  global.IdeaEngine = {
    GENRES: GENRE_DATA,
    generateSeed,
    generateNode,
    parseKeywords,
    diagnoseIdea,
    normalizeDiagnosis,
    HIT_ORDER,
    HIT_TYPES,
    HIT_STRENGTHS
  };
})(window);
