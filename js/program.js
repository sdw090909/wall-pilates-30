/**
 * 30일 벽 필라테스 챌린지 프로그램 (하루 약 10분 구성)
 * 1주차: 몸 풀기 & 적응 (Day 1~7)
 * 2주차: 코어 & 뱃살 탄력 (Day 8~14)
 * 3주차: 하체 순환 & 팔·등 라인 (Day 15~21)
 * 4주차: 전신 활력 & 30일 완성 (Day 22~30)
 */

(function () {
  const s = (id, duration, side = '') => ({ id, duration, side });

  const WEEK_META = {
    1: { label: '1주차 · 몸 풀기 & 벽과 친해지기', short: '1주차' },
    2: { label: '2주차 · 코어 & 뱃살 집중 탄력', short: '2주차' },
    3: { label: '3주차 · 하체 순환 & 팔뚝·등 라인', short: '3주차' },
    4: { label: '4주차 · 전신 활력 & 30일 완성', short: '4주차' }
  };

  // 기본 루틴 템플릿을 주차별 난이도(유지 시간)와 테마에 맞춰 30일로 정교하게 구성
  const routines = {
    // 1주차: 35~40초 중심 (부드러운 적응)
    w1_intro: [
      s('wall_breath', 40),
      s('wall_rolldown', 40),
      s('wall_pushup', 35),
      s('wall_calf_raise', 40),
      s('wall_sit', 30),
      s('wall_march', 40),
      s('wall_side_stretch', 35, '오른쪽 옆구리'),
      s('wall_side_stretch', 35, '왼쪽 옆구리'),
      s('wall_chest_open', 35, '오른쪽·왼쪽 번갈아')
    ],
    w1_lower: [
      s('wall_breath', 35),
      s('wall_calf_raise', 40),
      s('wall_wide_squat', 35),
      s('wall_side_leg', 35, '오른쪽 다리'),
      s('wall_side_leg', 35, '왼쪽 다리'),
      s('wall_sit', 30),
      s('wall_calf_stretch', 35, '오른쪽 다리 뒤'),
      s('wall_calf_stretch', 35, '왼쪽 다리 뒤'),
      s('wall_rolldown', 40)
    ],
    w1_upper: [
      s('wall_breath', 35),
      s('wall_angels', 40),
      s('wall_pushup', 35),
      s('wall_birddog', 40),
      s('wall_march', 40),
      s('wall_pushup', 35),
      s('wall_chest_open', 35, '오른쪽 가슴'),
      s('wall_chest_open', 35, '왼쪽 가슴'),
      s('wall_rolldown', 40)
    ],
    w1_hip: [
      s('wall_breath', 35),
      s('wall_march', 40),
      s('wall_kickback', 35, '오른쪽 다리'),
      s('wall_kickback', 35, '왼쪽 다리'),
      s('wall_calf_raise', 40),
      s('wall_wide_squat', 35),
      s('wall_side_stretch', 35, '오른쪽 옆구리'),
      s('wall_side_stretch', 35, '왼쪽 옆구리'),
      s('wall_calf_stretch', 40, '양쪽 번갈아')
    ],
    recovery_soft: [
      s('wall_breath', 45),
      s('wall_rolldown', 45),
      s('wall_angels', 45),
      s('wall_side_stretch', 40, '오른쪽 옆구리'),
      s('wall_side_stretch', 40, '왼쪽 옆구리'),
      s('wall_calf_stretch', 40, '오른쪽 종아리'),
      s('wall_calf_stretch', 40, '왼쪽 종아리'),
      s('wall_chest_open', 40, '오른쪽 가슴'),
      s('wall_chest_open', 40, '왼쪽 가슴')
    ],

    // 2주차: 40~45초 (코어 & 뱃살 중심)
    w2_core: [
      s('wall_breath', 35),
      s('wall_march', 45),
      s('wall_birddog', 45),
      s('wall_pushup', 40),
      s('wall_sit', 35),
      s('wall_march', 45),
      s('wall_side_stretch', 40, '오른쪽 옆구리'),
      s('wall_side_stretch', 40, '왼쪽 옆구리'),
      s('wall_rolldown', 40)
    ],
    w2_hip_core: [
      s('wall_breath', 35),
      s('wall_wide_squat', 40),
      s('wall_kickback', 40, '오른쪽 다리'),
      s('wall_kickback', 40, '왼쪽 다리'),
      s('wall_side_leg', 40, '오른쪽 다리'),
      s('wall_side_leg', 40, '왼쪽 다리'),
      s('wall_birddog', 45),
      s('wall_calf_stretch', 40, '오른쪽·왼쪽 번갈아'),
      s('wall_chest_open', 40, '양쪽 번갈아')
    ],
    w2_posture: [
      s('wall_breath', 35),
      s('wall_rolldown', 45),
      s('wall_angels', 45),
      s('wall_pushup', 40),
      s('wall_birddog', 45),
      s('wall_calf_raise', 45),
      s('wall_sit', 35),
      s('wall_chest_open', 40, '오른쪽 가슴'),
      s('wall_chest_open', 40, '왼쪽 가슴')
    ],

    // 3주차: 45초 중심 (하체 순환 & 팔뚝·등 라인)
    w3_legs: [
      s('wall_breath', 35),
      s('wall_calf_raise', 45),
      s('wall_wide_squat', 45),
      s('wall_sit', 40),
      s('wall_side_leg', 45, '오른쪽 다리'),
      s('wall_side_leg', 45, '왼쪽 다리'),
      s('wall_kickback', 45, '오른쪽 다리'),
      s('wall_kickback', 45, '왼쪽 다리'),
      s('wall_calf_stretch', 45, '양쪽 번갈아')
    ],
    w3_arms_back: [
      s('wall_breath', 35),
      s('wall_angels', 45),
      s('wall_pushup', 45),
      s('wall_birddog', 45),
      s('wall_march', 45),
      s('wall_pushup', 45),
      s('wall_angels', 45),
      s('wall_side_stretch', 40, '양쪽 번갈아'),
      s('wall_chest_open', 45, '양쪽 번갈아')
    ],
    w3_circ: [
      s('wall_breath', 35),
      s('wall_march', 45),
      s('wall_calf_raise', 45),
      s('wall_wide_squat', 45),
      s('wall_pushup', 45),
      s('wall_sit', 40),
      s('wall_birddog', 45),
      s('wall_calf_stretch', 45, '양쪽 번갈아'),
      s('wall_rolldown', 45)
    ],

    // 4주차: 45~50초 중심 (전신 활력 & 완성)
    w4_full_a: [
      s('wall_breath', 35),
      s('wall_rolldown', 45),
      s('wall_pushup', 45),
      s('wall_wide_squat', 50),
      s('wall_march', 50),
      s('wall_kickback', 45, '오른쪽 다리'),
      s('wall_kickback', 45, '왼쪽 다리'),
      s('wall_sit', 45),
      s('wall_chest_open', 45, '양쪽 번갈아')
    ],
    w4_full_b: [
      s('wall_breath', 35),
      s('wall_angels', 50),
      s('wall_calf_raise', 50),
      s('wall_side_leg', 45, '오른쪽 다리'),
      s('wall_side_leg', 45, '왼쪽 다리'),
      s('wall_birddog', 50),
      s('wall_pushup', 45),
      s('wall_side_stretch', 45, '양쪽 번갈아'),
      s('wall_calf_stretch', 45, '양쪽 번갈아')
    ],
    w4_finale: [
      s('wall_breath', 40),
      s('wall_rolldown', 45),
      s('wall_angels', 45),
      s('wall_pushup', 50),
      s('wall_wide_squat', 50),
      s('wall_march', 50),
      s('wall_sit', 45),
      s('wall_birddog', 50),
      s('wall_side_stretch', 40, '양쪽 번갈아'),
      s('wall_chest_open', 45, '양쪽 번갈아')
    ]
  };

  const DAY_DEFINITIONS = [
    // 1주차
    { day: 1, week: 1, title: '벽과 친해지는 첫날', desc: '벽에 기대어 호흡을 맞추고 굳은 어깨와 하체를 부드럽게 깨워요.', routine: 'w1_intro' },
    { day: 2, week: 1, title: '가벼운 하체 순환', desc: '종아리와 허벅지를 부드럽게 자극해 다리 붓기를 빼줘요.', routine: 'w1_lower' },
    { day: 3, week: 1, title: '굽은 어깨 & 팔뚝 풀기', desc: '벽 팔굽혀펴기와 월 엔젤로 말린 어깨를 활짝 펴줍니다.', routine: 'w1_upper' },
    { day: 4, week: 1, title: '골반 안정 & 힙 깨우기', desc: '벽을 잡고 중심을 세우며 엉덩이와 아랫배에 힘을 길러요.', routine: 'w1_hip' },
    { day: 5, week: 1, title: '전신 기초 다지기', desc: '익숙해진 기본 동작을 이어가며 몸의 균형을 잡아요.', routine: 'w1_intro' },
    { day: 6, week: 1, title: '탄탄한 하체와 등 라인', desc: '허벅지와 엉덩이를 골고루 써서 활력을 채우는 날이에요.', routine: 'w1_lower' },
    { day: 7, week: 1, title: '1주차 회복 스트레칭', desc: '일주일 동안 수고한 관절과 근육을 시원하게 풀어줘요.', routine: 'recovery_soft', isRecovery: true },

    // 2주차
    { day: 8, week: 2, title: '아랫배 코어 깨우기', desc: '벽을 짚고 서서 무리 없이 아랫배 깊숙한 근육을 자극해요.', routine: 'w2_core' },
    { day: 9, week: 2, title: '엉덩이 & 옆구리 탄력', desc: '옆다리 들기와 뒤로 차기로 매끈한 하체 라인을 만들어요.', routine: 'w2_hip_core' },
    { day: 10, week: 2, title: '바른 자세 & 거북목 탈출', desc: '등과 날개뼈를 세워 키가 커진 듯한 시원한 자세를 만들어요.', routine: 'w2_posture' },
    { day: 11, week: 2, title: '뱃살 쏙 코어 집중', desc: '호흡과 함께 아랫배에 집중하는 10분 탄력 루틴이에요.', routine: 'w2_core' },
    { day: 12, week: 2, title: '골반 균형 & 힙업 루틴', desc: '좌우 균형을 맞추고 엉덩이 근육에 탄력을 더해줘요.', routine: 'w2_hip_core' },
    { day: 13, week: 2, title: '상체 라인 & 코어 연결', desc: '팔·어깨·복부를 고르게 연결해 전신 피로를 덜어내요.', routine: 'w2_posture' },
    { day: 14, week: 2, title: '2주차 회복 스트레칭', desc: '반환점을 앞두고 호흡과 스트레칭으로 편안히 쉬어가요.', routine: 'recovery_soft', isRecovery: true },

    // 3주차
    { day: 15, week: 3, title: '반환점 돌파! 하체 활력', desc: '벌써 절반이에요! 하체 근력과 혈액순환을 한 단계 높여요.', routine: 'w3_legs' },
    { day: 16, week: 3, title: '매끈한 팔뚝 & 등 라인', desc: '벽 푸시업과 월 엔젤로 탄탄하고 곧은 상체를 만들어요.', routine: 'w3_arms_back' },
    { day: 17, week: 3, title: '전신 순환 10분 루틴', desc: '상체와 하체를 번갈아 움직여 몸이 따뜻해지는 걸 느껴보세요.', routine: 'w3_circ' },
    { day: 18, week: 3, title: '무릎 지키는 허벅지 강화', desc: '벽 스쿼트와 와이드 스쿼트로 무릎 주변 근육을 탄탄하게!', routine: 'w3_legs' },
    { day: 19, week: 3, title: '어깨 결림 해소 & 코어', desc: '굳은 어깨는 풀고 코어는 단단하게 잡아주는 루틴이에요.', routine: 'w3_arms_back' },
    { day: 20, week: 3, title: '20일 달성! 전신 밸런스', desc: '어느새 20일차! 동작이 한결 부드러워진 걸 느끼실 거예요.', routine: 'w3_circ' },
    { day: 21, week: 3, title: '3주차 회복 스트레칭', desc: '마지막 주를 준비하며 온몸을 길게 늘려 휴식해요.', routine: 'recovery_soft', isRecovery: true },

    // 4주차
    { day: 22, week: 4, title: '전신 탄력 완성 A', desc: '지금까지 익힌 핵심 동작을 모아 전신에 기분 좋은 자극을 줘요.', routine: 'w4_full_a' },
    { day: 23, week: 4, title: '전신 라인 & 균형 B', desc: '날개뼈부터 발끝까지 바른 정렬과 균형을 완성해요.', routine: 'w4_full_b' },
    { day: 24, week: 4, title: '코어 & 하체 집중 활력', desc: '하루 10분으로 몸이 가벼워지는 전신 연소 루틴이에요.', routine: 'w4_full_a' },
    { day: 25, week: 4, title: '25일 돌파! 우아한 자세', desc: '어깨와 등이 펴지고 발걸음이 가벼워지는 루틴이에요.', routine: 'w4_full_b' },
    { day: 26, week: 4, title: '탄탄한 전신 근력 데이', desc: '호흡에 맞춰 천천히, 끝까지 흔들림 없이 해내요.', routine: 'w4_full_a' },
    { day: 27, week: 4, title: '군살 정리 & 순환 부스트', desc: '팔·배·엉덩이·종아리를 골고루 깨워주는 활력 루틴이에요.', routine: 'w4_full_b' },
    { day: 28, week: 4, title: '4주차 회복 스트레칭', desc: '마지막 이틀을 앞두고 기분 좋게 온몸을 이완해요.', routine: 'recovery_soft', isRecovery: true },
    { day: 29, week: 4, title: '완주 전날, 나를 위한 10분', desc: '내일이면 30일 완주! 가볍고 힘차게 전신을 깨워요.', routine: 'w4_full_a' },
    { day: 30, week: 4, title: '축하해요! 30일 대장정 완성 🏆', desc: '30일 동안 매일 벽 앞에 선 나 자신을 위한 최고의 피날레 루틴이에요.', routine: 'w4_finale' }
  ];

  const REST_SECONDS = 15;

  window.WEEK_META = WEEK_META;
  window.REST_SECONDS = REST_SECONDS;

  window.PROGRAM_DAYS = DAY_DEFINITIONS.map((def) => {
    const steps = routines[def.routine];
    const workSec = steps.reduce((sum, item) => sum + item.duration, 0);
    const restSec = Math.max(0, steps.length - 1) * REST_SECONDS;
    const totalMinutes = Math.max(6, Math.round((workSec + restSec) / 60));

    return {
      ...def,
      weekLabel: WEEK_META[def.week].label,
      weekShort: WEEK_META[def.week].short,
      steps,
      totalMinutes,
      exerciseCount: steps.length
    };
  });
})();
