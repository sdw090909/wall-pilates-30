/**
 * 14가지 50대 맞춤 벽 필라테스 동작 사전 & 맞춤형 애니메이션 SVG
 * 모든 동작은 벽을 짚거나 기대어 관절 부담을 최소화하도록 구성되었습니다.
 */

window.WALL_EXERCISES = {
  wall_breath: {
    id: 'wall_breath',
    name: '벽 기대어 깊게 호흡 & 기지개',
    category: 'stretch',
    categoryLabel: '워밍업 · 호흡',
    target: '어깨·가슴 이완, 호흡 정렬',
    voiceStart: '벽에 등과 엉덩이를 가볍게 대고 서세요. 숨을 마시며 양팔을 천천히 위로 들어 올렸다가, 내쉬며 내려줍니다.',
    how: '발을 벽에서 한 뼘 떨어뜨려 서고, 등과 뒤통수를 벽에 가볍게 기댑니다. 코로 숨을 들이마시며 양팔을 천천히 만세 하듯 올리고, 입으로 길게 내쉬며 내려옵니다.',
    breath: '팔을 올릴 때 코로 4초간 깊게 마시고, 내릴 때 입으로 6초간 후~ 내쉽니다.',
    tip: '어깨가 뻐근하면 팔을 귀까지 억지로 올리지 말고 가슴 높이까지만 편안하게 들어주세요.',
    svg: () => `
      <svg class="ex-svg anim-breath" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="172" width="240" height="4" rx="2" fill="#E3DBD0"/>
        <rect x="168" y="18" width="18" height="156" rx="6" fill="#D5DFDB"/>
        <text x="177" y="102" font-size="10" fill="#5E8B7E" text-anchor="middle" font-weight="700">벽</text>
        <!-- Breath aura -->
        <circle class="breath-aura" cx="144" cy="78" r="24" fill="#5E8B7E" opacity="0.12"/>
        <!-- Body against wall -->
        <circle cx="152" cy="48" r="13" fill="#5E8B7E"/>
        <line x1="152" y1="62" x2="152" y2="116" stroke="#5E8B7E" stroke-width="11" stroke-linecap="round"/>
        <line x1="152" y1="116" x2="140" y2="168" stroke="#5E8B7E" stroke-width="9" stroke-linecap="round"/>
        <line x1="152" y1="116" x2="156" y2="168" stroke="#476D62" stroke-width="9" stroke-linecap="round"/>
        <!-- Raising arm -->
        <g class="arm-pivot" style="transform-origin: 152px 72px;">
          <line x1="152" y1="72" x2="116" y2="96" stroke="#D97762" stroke-width="8" stroke-linecap="round"/>
        </g>
      </svg>
    `
  },

  wall_rolldown: {
    id: 'wall_rolldown',
    name: '벽 스탠딩 롤다운',
    category: 'stretch',
    categoryLabel: '척추 · 자세 교정',
    target: '척추 유연성, 거북목·등 풀기',
    voiceStart: '벽에 등을 기대고 서서, 턱을 당기며 고개부터 천천히 앞으로 말아 숙였다가 하나씩 펴며 올라옵니다.',
    how: '발을 벽에서 한 발자국 앞으로 두고 등을 벽에 댑니다. 고개를 숙이고 어깨, 등 순서대로 벽에서 천천히 떼며 내려갔다가, 아랫배에 힘을 주며 다시 벽에 등을 붙여 올라옵니다.',
    breath: '내려갈 때 입으로 천천히 내쉬고, 아래에서 마신 뒤 올라올 때 내쉽니다.',
    tip: '허리가 불편하시면 무릎을 살짝 굽히고 허벅지 중간까지만 부드럽게 숙여주세요.',
    svg: () => `
      <svg class="ex-svg anim-rolldown" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="172" width="240" height="4" rx="2" fill="#E3DBD0"/>
        <rect x="168" y="18" width="18" height="156" rx="6" fill="#D5DFDB"/>
        <text x="177" y="102" font-size="10" fill="#5E8B7E" text-anchor="middle" font-weight="700">벽</text>
        <!-- Legs fixed -->
        <line x1="152" y1="114" x2="138" y2="168" stroke="#5E8B7E" stroke-width="10" stroke-linecap="round"/>
        <line x1="152" y1="114" x2="150" y2="168" stroke="#476D62" stroke-width="9" stroke-linecap="round"/>
        <!-- Upper body rolling forward -->
        <g class="torso-roll" style="transform-origin: 152px 114px;">
          <line x1="152" y1="114" x2="152" y2="62" stroke="#5E8B7E" stroke-width="11" stroke-linecap="round"/>
          <circle cx="152" cy="46" r="13" fill="#5E8B7E"/>
          <line x1="150" y1="72" x2="138" y2="112" stroke="#D97762" stroke-width="8" stroke-linecap="round"/>
        </g>
      </svg>
    `
  },

  wall_pushup: {
    id: 'wall_pushup',
    name: '벽 잡고 팔굽혀펴기',
    category: 'upper',
    categoryLabel: '팔뚝 · 가슴 · 어깨',
    target: '팔뚝 탄력, 가슴·어깨 근력',
    voiceStart: '벽을 마주 보고 서서 양손을 어깨 너비로 벽에 짚으세요. 팔꿈치를 천천히 굽혀 가슴을 벽에 가까이 댔다가 밀어냅니다.',
    how: '벽에서 한 걸음 떨어져 서서 양손을 가슴 높이로 벽에 짚습니다. 몸을 일직선으로 유지한 채 팔꿈치를 굽혀 벽 쪽으로 천천히 다가갔다가, 손바닥으로 벽을 밀며 돌아옵니다.',
    breath: '벽에 다가갈 때 코로 마시고, 벽을 밀어내며 입으로 후~ 내쉽니다.',
    tip: '손목이 불편하면 벽에 더 가까이 서서 각도를 완만하게 조절해 주세요.',
    svg: () => `
      <svg class="ex-svg anim-pushup" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="172" width="240" height="4" rx="2" fill="#E3DBD0"/>
        <rect x="172" y="18" width="18" height="156" rx="6" fill="#D5DFDB"/>
        <text x="181" y="102" font-size="10" fill="#5E8B7E" text-anchor="middle" font-weight="700">벽</text>
        <!-- Leaning body pivoted at ankles -->
        <g class="pushup-body" style="transform-origin: 96px 168px;">
          <line x1="96" y1="168" x2="122" y2="112" stroke="#5E8B7E" stroke-width="10" stroke-linecap="round"/>
          <line x1="122" y1="112" x2="136" y2="66" stroke="#5E8B7E" stroke-width="11" stroke-linecap="round"/>
          <circle cx="142" cy="48" r="13" fill="#5E8B7E"/>
          <!-- Forearm pushing wall -->
          <line x1="134" y1="74" x2="170" y2="74" stroke="#D97762" stroke-width="8" stroke-linecap="round"/>
        </g>
        <!-- Hand marker on wall -->
        <circle cx="171" cy="74" r="5" fill="#D97762"/>
      </svg>
    `
  },

  wall_calf_raise: {
    id: 'wall_calf_raise',
    name: '벽 잡고 종아리 올리기',
    category: 'lower',
    categoryLabel: '하체 순환 · 발목',
    target: '종아리 펌핑, 혈액순환, 균형감각',
    voiceStart: '벽에 두 손을 가볍게 대고 서서, 뒤꿈치를 천천히 끝까지 들어 올렸다가 부드럽게 내려놓습니다.',
    how: '벽을 보고 서서 양손을 가볍게 벽에 짚어 중심을 잡습니다. 발뒤꿈치를 최대한 높이 들어 올리며 종아리에 힘을 주고 1초 멈춘 뒤, 천천히 바닥으로 내립니다.',
    breath: '뒤꿈치를 올릴 때 내쉬고, 내릴 때 코로 편안하게 마십니다.',
    tip: '제2의 심장인 종아리를 자극해 다리 붓기 완화에 아주 좋아요. 쿵 떨어뜨리지 말고 천천히 내려주세요.',
    svg: () => `
      <svg class="ex-svg anim-calf" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="172" width="240" height="4" rx="2" fill="#E3DBD0"/>
        <rect x="172" y="18" width="18" height="156" rx="6" fill="#D5DFDB"/>
        <text x="181" y="102" font-size="10" fill="#5E8B7E" text-anchor="middle" font-weight="700">벽</text>
        <g class="calf-body">
          <circle cx="122" cy="48" r="13" fill="#5E8B7E"/>
          <line x1="122" y1="62" x2="122" y2="114" stroke="#5E8B7E" stroke-width="11" stroke-linecap="round"/>
          <line x1="122" y1="114" x2="122" y2="166" stroke="#5E8B7E" stroke-width="10" stroke-linecap="round"/>
          <line x1="122" y1="74" x2="170" y2="74" stroke="#D97762" stroke-width="8" stroke-linecap="round"/>
        </g>
        <!-- Up arrow hint -->
        <path d="M84 150 L84 128 M78 134 L84 128 L90 134" stroke="#D97762" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.7"/>
      </svg>
    `
  },

  wall_sit: {
    id: 'wall_sit',
    name: '벽 기대어 가볍게 앉기',
    category: 'lower',
    categoryLabel: '허벅지 · 무릎 보호',
    target: '허벅지 앞쪽(대퇴사두근), 하체 근력',
    voiceStart: '벽에 등을 편하게 기대고 발을 한 걸음 앞으로 둔 뒤, 무릎이 아프지 않은 만큼만 살짝 앉아서 버팁니다.',
    how: '벽에 등과 엉덩이를 밀착하고 발을 어깨 너비로 벌려 앞으로 한 걸음 둡니다. 등을 벽에 붙인 채 천천히 내려와 투명 의자에 앉듯 자세를 유지합니다.',
    breath: '버티는 동안 숨을 참지 말고 코로 마시고 입으로 천천히 내쉬세요.',
    tip: '무릎을 90도까지 깊게 내리지 않아도 효과는 충분해요! 무릎이 발끝보다 앞으로 나오지 않게만 주의하세요.',
    svg: () => `
      <svg class="ex-svg anim-wallsit" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="172" width="240" height="4" rx="2" fill="#E3DBD0"/>
        <rect x="168" y="18" width="18" height="156" rx="6" fill="#D5DFDB"/>
        <text x="177" y="102" font-size="10" fill="#5E8B7E" text-anchor="middle" font-weight="700">벽</text>
        <g class="wallsit-group">
          <circle cx="152" cy="64" r="13" fill="#5E8B7E"/>
          <line x1="152" y1="78" x2="152" y2="124" stroke="#5E8B7E" stroke-width="11" stroke-linecap="round"/>
          <!-- Thighs & shins -->
          <polyline points="152,124 114,132 114,168" stroke="#5E8B7E" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <!-- Arms forward or resting -->
          <line x1="150" y1="88" x2="118" y2="108" stroke="#D97762" stroke-width="8" stroke-linecap="round"/>
        </g>
      </svg>
    `
  },

  wall_march: {
    id: 'wall_march',
    name: '벽 잡고 무릎 높이 들기',
    category: 'core',
    categoryLabel: '아랫배 · 코어',
    target: '아랫배 탄력, 고관절 유연성, 균형',
    voiceStart: '벽에 양손을 짚거나 한 손을 가볍게 대고 서서, 아랫배 힘으로 양쪽 무릎을 번갈아 천천히 들어 올립니다.',
    how: '벽을 마주 보고 양손을 가슴 높이로 짚어 상체를 세웁니다. 숨을 내쉬며 오른쪽 무릎을 골반 높이까지 천천히 들어 올렸다가 내리고, 왼쪽도 번갈아 반복합니다.',
    breath: '무릎을 들어 올릴 때 아랫배를 쏙 당기며 입으로 후~ 내쉽니다.',
    tip: '빨리 뛰지 않고 천천히, 아랫배 힘으로 다리를 들어 올린다는 느낌에 집중하면 층간소음 없이 뱃살에 효과적이에요.',
    svg: () => `
      <svg class="ex-svg anim-march" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="172" width="240" height="4" rx="2" fill="#E3DBD0"/>
        <rect x="172" y="18" width="18" height="156" rx="6" fill="#D5DFDB"/>
        <text x="181" y="102" font-size="10" fill="#5E8B7E" text-anchor="middle" font-weight="700">벽</text>
        <circle cx="118" cy="48" r="13" fill="#5E8B7E"/>
        <line x1="118" y1="62" x2="118" y2="114" stroke="#5E8B7E" stroke-width="11" stroke-linecap="round"/>
        <line x1="118" y1="74" x2="170" y2="74" stroke="#D97762" stroke-width="8" stroke-linecap="round"/>
        <!-- Standing leg -->
        <line x1="118" y1="114" x2="114" y2="168" stroke="#476D62" stroke-width="9" stroke-linecap="round"/>
        <!-- Marching leg -->
        <g class="march-leg" style="transform-origin: 118px 114px;">
          <polyline points="118,114 146,118 144,154" stroke="#D97762" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        </g>
      </svg>
    `
  },

  wall_side_leg: {
    id: 'wall_side_leg',
    name: '벽 잡고 옆다리 들기',
    category: 'lower',
    categoryLabel: '골반 · 옆구리 · 힙',
    target: '골반 안정화, 허벅지 바깥·옆구리 라인',
    voiceStart: '벽 옆에 서서 한 손으로 벽을 짚고, 바깥쪽 다리를 옆으로 천천히 들어 올렸다가 내립니다.',
    how: '벽을 옆에 두고 서서 가까운 손으로 벽을 짚어 균형을 잡습니다. 상체가 기울어지지 않게 코어에 힘을 주고 바깥쪽 다리를 옆으로 30~45도 천천히 올렸다가 내립니다.',
    breath: '다리를 옆으로 올릴 때 내쉬고, 내릴 때 마십니다.',
    tip: '다리를 높이 드는 것보다 상체가 흔들리지 않게 곧게 세우는 것이 핵심이에요! 낙상 예방에도 최고입니다.',
    svg: () => `
      <svg class="ex-svg anim-sideleg" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="172" width="240" height="4" rx="2" fill="#E3DBD0"/>
        <rect x="172" y="18" width="18" height="156" rx="6" fill="#D5DFDB"/>
        <text x="181" y="102" font-size="10" fill="#5E8B7E" text-anchor="middle" font-weight="700">벽</text>
        <!-- Front-facing figure holding wall -->
        <circle cx="122" cy="48" r="13" fill="#5E8B7E"/>
        <line x1="122" y1="62" x2="122" y2="114" stroke="#5E8B7E" stroke-width="11" stroke-linecap="round"/>
        <!-- Hand on wall -->
        <line x1="122" y1="74" x2="170" y2="74" stroke="#5E8B7E" stroke-width="7" stroke-linecap="round"/>
        <!-- Other hand on hip -->
        <polyline points="122,74 104,92 116,108" stroke="#5E8B7E" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <!-- Standing leg -->
        <line x1="126" y1="114" x2="126" y2="168" stroke="#476D62" stroke-width="9" stroke-linecap="round"/>
        <!-- Lifting outer leg -->
        <g class="side-leg-pivot" style="transform-origin: 118px 114px;">
          <line x1="118" y1="114" x2="108" y2="168" stroke="#D97762" stroke-width="9" stroke-linecap="round"/>
        </g>
      </svg>
    `
  },

  wall_kickback: {
    id: 'wall_kickback',
    name: '벽 잡고 뒤로 다리 차기',
    category: 'lower',
    categoryLabel: '엉덩이 · 힙업',
    target: '처진 엉덩이 탄력, 허리 지지력',
    voiceStart: '벽을 마주 보고 양손을 짚은 상태에서, 한쪽 다리를 뒤로 천천히 뻗어 올리며 엉덩이에 힘을 줍니다.',
    how: '벽을 보고 서서 양손을 어깨 높이로 벽에 짚습니다. 허리가 과하게 꺾이지 않도록 배에 힘을 주고, 한쪽 다리를 뒤로 길게 뻗어 엉덩이 근육을 조여줍니다.',
    breath: '다리를 뒤로 뻗을 때 후~ 내쉬고, 제자리로 돌아올 때 마십니다.',
    tip: '다리를 높이 차려고 허리를 꺾지 마세요. 엉덩이에 기분 좋은 뻐근함이 느껴질 정도만 뒤로 뻗어도 충분해요.',
    svg: () => `
      <svg class="ex-svg anim-kickback" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="172" width="240" height="4" rx="2" fill="#E3DBD0"/>
        <rect x="172" y="18" width="18" height="156" rx="6" fill="#D5DFDB"/>
        <text x="181" y="102" font-size="10" fill="#5E8B7E" text-anchor="middle" font-weight="700">벽</text>
        <circle cx="132" cy="52" r="13" fill="#5E8B7E"/>
        <line x1="130" y1="66" x2="124" y2="114" stroke="#5E8B7E" stroke-width="11" stroke-linecap="round"/>
        <line x1="130" y1="74" x2="170" y2="74" stroke="#5E8B7E" stroke-width="8" stroke-linecap="round"/>
        <!-- Standing leg -->
        <line x1="124" y1="114" x2="128" y2="168" stroke="#476D62" stroke-width="9" stroke-linecap="round"/>
        <!-- Kickback leg -->
        <g class="kick-leg" style="transform-origin: 124px 114px;">
          <line x1="124" y1="114" x2="110" y2="168" stroke="#D97762" stroke-width="9" stroke-linecap="round"/>
        </g>
      </svg>
    `
  },

  wall_angels: {
    id: 'wall_angels',
    name: '벽 대고 날개뼈 모으기 (월 엔젤)',
    category: 'upper',
    categoryLabel: '굽은 등 · 어깨 풀기',
    target: '라운드 숄더 교정, 등 상부, 어깨 결림 완화',
    voiceStart: '벽에 등, 엉덩이, 팔꿈치를 붙이고 양팔을 W자에서 Y자로 벽을 쓸며 천천히 올렸다 내립니다.',
    how: '벽에 등 전체와 팔꿈치, 손등을 가볍게 붙이고 양팔을 알파벳 W 모양으로 만듭니다. 벽에서 팔이 떨어지지 않도록 천천히 위로 밀어 Y자를 만들었다가 다시 W자로 내려옵니다.',
    breath: '팔을 위로 밀어 올릴 때 마시고, 아래로 당기며 날개뼈를 모을 때 내쉽니다.',
    tip: '어깨가 뻣뻣해서 손등이 벽에 안 닿아도 괜찮아요. 닿으려고 노력하는 것만으로도 굽은 등이 쫙 펴집니다!',
    svg: () => `
      <svg class="ex-svg anim-angels" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="172" width="240" height="4" rx="2" fill="#E3DBD0"/>
        <rect x="44" y="18" width="152" height="154" rx="10" fill="#EBF1EF"/>
        <text x="180" y="38" font-size="10" fill="#5E8B7E" text-anchor="middle" font-weight="700">벽</text>
        <!-- Front view against wall -->
        <circle cx="120" cy="52" r="13" fill="#5E8B7E"/>
        <line x1="120" y1="66" x2="120" y2="116" stroke="#5E8B7E" stroke-width="12" stroke-linecap="round"/>
        <line x1="112" y1="116" x2="108" y2="168" stroke="#5E8B7E" stroke-width="9" stroke-linecap="round"/>
        <line x1="128" y1="116" x2="132" y2="168" stroke="#5E8B7E" stroke-width="9" stroke-linecap="round"/>
        <!-- Left & Right Angel Arms -->
        <g class="angel-arm-l" style="transform-origin: 114px 74px;">
          <polyline points="114,74 88,82 84,52" stroke="#D97762" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        </g>
        <g class="angel-arm-r" style="transform-origin: 126px 74px;">
          <polyline points="126,74 152,82 156,52" stroke="#D97762" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        </g>
      </svg>
    `
  },

  wall_wide_squat: {
    id: 'wall_wide_squat',
    name: '벽 잡고 와이드 스쿼트',
    category: 'lower',
    categoryLabel: '허벅지 안쪽 · 골반',
    target: '허벅지 안쪽 탄력, 골반 유연성, 엉덩이',
    voiceStart: '벽에 두 손을 가볍게 짚고 다리를 어깨보다 넓게 벌린 뒤, 발끝을 바깥으로 두고 천천히 앉았다 일어납니다.',
    how: '벽을 마주 보고 양손을 벽에 짚은 채 다리를 넓게 벌리고 발끝을 45도 바깥으로 돌립니다. 허리를 곧게 세운 채 무릎을 바깥쪽으로 벌리며 천천히 내려갔다가 올라옵니다.',
    breath: '앉을 때 코로 마시고, 허벅지 안쪽과 엉덩이를 조이며 일어날 때 내쉽니다.',
    tip: '벽을 잡고 있어서 중심을 잃을 걱정이 없어요. 무릎이 안쪽으로 모이지 않게 발끝 방향을 따라 열어주세요.',
    svg: () => `
      <svg class="ex-svg anim-squat" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="172" width="240" height="4" rx="2" fill="#E3DBD0"/>
        <rect x="44" y="18" width="152" height="154" rx="10" fill="#EBF1EF"/>
        <text x="180" y="38" font-size="10" fill="#5E8B7E" text-anchor="middle" font-weight="700">벽</text>
        <g class="squat-body">
          <circle cx="120" cy="54" r="13" fill="#5E8B7E"/>
          <line x1="120" y1="68" x2="120" y2="114" stroke="#5E8B7E" stroke-width="12" stroke-linecap="round"/>
          <!-- Hands on wall -->
          <line x1="112" y1="78" x2="96" y2="74" stroke="#D97762" stroke-width="7" stroke-linecap="round"/>
          <line x1="128" y1="78" x2="144" y2="74" stroke="#D97762" stroke-width="7" stroke-linecap="round"/>
          <!-- Wide legs -->
          <polyline points="116,114 92,136 96,168" stroke="#5E8B7E" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <polyline points="124,114 148,136 144,168" stroke="#5E8B7E" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        </g>
      </svg>
    `
  },

  wall_birddog: {
    id: 'wall_birddog',
    name: '벽 짚고 코어 버드독',
    category: 'core',
    categoryLabel: '코어 · 허리 강화',
    target: '전신 균형, 코어 근육, 척추 안정',
    voiceStart: '벽에 두 손을 짚고 선 상태에서, 오른팔을 위로 뻗으면서 동시에 왼다리를 뒤로 길게 뻗어줍니다.',
    how: '벽을 마주 보고 양손을 어깨 높이로 짚습니다. 배에 힘을 준 상태에서 오른팔을 귀 옆으로 들어 올리며 동시에 왼쪽 다리를 뒤로 뻗습니다. 2초 유지 후 반대쪽도 번갈아 진행합니다.',
    breath: '팔과 다리를 길게 뻗을 때 입으로 후~ 내쉬며 배를 납작하게 조여줍니다.',
    tip: '바닥에 엎드려 하는 버드독과 같은 효과지만 무릎과 손목 통증이 전혀 없어요. 천천히 흔들리지 않게 집중해요.',
    svg: () => `
      <svg class="ex-svg anim-birddog" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="172" width="240" height="4" rx="2" fill="#E3DBD0"/>
        <rect x="172" y="18" width="18" height="156" rx="6" fill="#D5DFDB"/>
        <text x="181" y="102" font-size="10" fill="#5E8B7E" text-anchor="middle" font-weight="700">벽</text>
        <circle cx="132" cy="52" r="13" fill="#5E8B7E"/>
        <line x1="130" y1="66" x2="124" y2="114" stroke="#5E8B7E" stroke-width="11" stroke-linecap="round"/>
        <!-- Support arm -->
        <line x1="130" y1="74" x2="170" y2="78" stroke="#476D62" stroke-width="7" stroke-linecap="round"/>
        <!-- Extending arm -->
        <g class="bd-arm" style="transform-origin: 130px 72px;">
          <line x1="130" y1="72" x2="168" y2="66" stroke="#D97762" stroke-width="8" stroke-linecap="round"/>
        </g>
        <!-- Standing leg -->
        <line x1="124" y1="114" x2="126" y2="168" stroke="#476D62" stroke-width="9" stroke-linecap="round"/>
        <!-- Extending opposite leg -->
        <g class="bd-leg" style="transform-origin: 124px 114px;">
          <line x1="124" y1="114" x2="110" y2="168" stroke="#D97762" stroke-width="9" stroke-linecap="round"/>
        </g>
      </svg>
    `
  },

  wall_side_stretch: {
    id: 'wall_side_stretch',
    name: '벽 잡고 옆구리 늘리기',
    category: 'stretch',
    categoryLabel: '옆구리 · 허리 이완',
    target: '옆구리 군살, 굳은 허리·갈비뼈 이완',
    voiceStart: '벽 옆에 서서 가까운 손을 벽에 대고, 반대쪽 팔을 머리 위로 넘겨 옆구리를 시원하게 늘려줍니다.',
    how: '벽에서 한 팔 간격으로 옆으로 서서 가까운 손을 벽에 짚습니다. 바깥쪽 팔을 귀 옆으로 길게 뻗어 벽 쪽으로 몸을 부드럽게 숙이며 옆구리가 시원하게 늘어나는 것을 느낍니다.',
    breath: '옆구리를 늘린 상태에서 코로 깊게 마시고, 내쉴 때마다 조금 더 부드럽게 이완합니다.',
    tip: '골반이 앞뒤로 틀어지지 않고 옆으로만 시원하게 늘어나도록 편안하게 호흡하세요.',
    svg: () => `
      <svg class="ex-svg anim-sidestretch" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="172" width="240" height="4" rx="2" fill="#E3DBD0"/>
        <rect x="172" y="18" width="18" height="156" rx="6" fill="#D5DFDB"/>
        <text x="181" y="102" font-size="10" fill="#5E8B7E" text-anchor="middle" font-weight="700">벽</text>
        <!-- Legs -->
        <line x1="116" y1="116" x2="108" y2="168" stroke="#5E8B7E" stroke-width="9" stroke-linecap="round"/>
        <line x1="126" y1="116" x2="132" y2="168" stroke="#476D62" stroke-width="9" stroke-linecap="round"/>
        <!-- Bending torso -->
        <g class="side-bend" style="transform-origin: 120px 114px;">
          <line x1="120" y1="114" x2="122" y2="64" stroke="#5E8B7E" stroke-width="11" stroke-linecap="round"/>
          <circle cx="122" cy="48" r="13" fill="#5E8B7E"/>
          <line x1="124" y1="74" x2="168" y2="82" stroke="#5E8B7E" stroke-width="7" stroke-linecap="round"/>
          <path d="M118 72 Q112 36 156 34" stroke="#D97762" stroke-width="8" stroke-linecap="round" fill="none"/>
        </g>
      </svg>
    `
  },

  wall_calf_stretch: {
    id: 'wall_calf_stretch',
    name: '벽 밀며 종아리·다리 뒤 늘리기',
    category: 'stretch',
    categoryLabel: '다리 붓기 · 스트레칭',
    target: '종아리·아킬레스건 이완, 다리 피로 회복',
    voiceStart: '벽에 두 손을 대고 한 발을 뒤로 크게 뻗어, 뒤꿈치를 바닥에 꼭 누르며 종아리를 시원하게 늘려주세요.',
    how: '벽을 마주 보고 양손을 벽에 짚습니다. 앞 무릎은 살짝 굽히고 뒤쪽 다리는 길게 뒤로 뻗어 발뒤꿈치가 바닥에서 떨어지지 않게 지그시 눌러줍니다.',
    breath: '종아리가 시원하게 당기는 느낌을 받으며 길고 편안하게 호흡합니다.',
    tip: '오래 서서 집안일을 하신 날 저녁에 이 동작만 해도 다리가 훨씬 가벼워져요.',
    svg: () => `
      <svg class="ex-svg anim-calfstretch" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="172" width="240" height="4" rx="2" fill="#E3DBD0"/>
        <rect x="172" y="18" width="18" height="156" rx="6" fill="#D5DFDB"/>
        <text x="181" y="102" font-size="10" fill="#5E8B7E" text-anchor="middle" font-weight="700">벽</text>
        <g class="stretch-lean" style="transform-origin: 86px 168px;">
          <!-- Back stretched leg -->
          <line x1="126" y1="112" x2="86" y2="168" stroke="#D97762" stroke-width="10" stroke-linecap="round"/>
          <!-- Front bent leg -->
          <polyline points="126,112 146,136 140,168" stroke="#476D62" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <!-- Torso -->
          <line x1="126" y1="112" x2="144" y2="66" stroke="#5E8B7E" stroke-width="11" stroke-linecap="round"/>
          <circle cx="150" cy="48" r="13" fill="#5E8B7E"/>
          <!-- Arms pushing wall -->
          <line x1="142" y1="74" x2="171" y2="74" stroke="#5E8B7E" stroke-width="8" stroke-linecap="round"/>
        </g>
      </svg>
    `
  },

  wall_chest_open: {
    id: 'wall_chest_open',
    name: '벽 짚고 가슴·어깨 활짝 열기',
    category: 'stretch',
    categoryLabel: '마무리 · 가슴 열기',
    target: '말린 어깨 교정, 흉근 이완, 깊은 휴식',
    voiceStart: '벽 옆에 서서 한쪽 손바닥을 벽에 대고, 가슴을 반대쪽으로 천천히 열어 어깨와 가슴을 시원하게 풀어줍니다.',
    how: '벽을 옆에 두고 서서 안쪽 팔을 어깨 높이로 뻗어 손바닥을 벽에 댑니다. 그 상태에서 가슴과 시선을 벽 반대쪽으로 천천히 돌리며 앞쪽 어깨와 가슴이 열리는 것을 느낍니다.',
    breath: '가슴이 활짝 열리는 느낌으로 깊게 들이마시고, 어깨의 긴장을 툭 내려놓으며 내쉽니다.',
    tip: '하루 종일 스마트폰이나 집안일로 앞으로 말린 어깨를 펴주는 최고의 마무리 동작이에요.',
    svg: () => `
      <svg class="ex-svg anim-chestopen" viewBox="0 0 240 200" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="172" width="240" height="4" rx="2" fill="#E3DBD0"/>
        <rect x="172" y="18" width="18" height="156" rx="6" fill="#D5DFDB"/>
        <text x="181" y="102" font-size="10" fill="#5E8B7E" text-anchor="middle" font-weight="700">벽</text>
        <circle cx="116" cy="50" r="13" fill="#5E8B7E"/>
        <line x1="116" y1="64" x2="116" y2="116" stroke="#5E8B7E" stroke-width="11" stroke-linecap="round"/>
        <line x1="112" y1="116" x2="108" y2="168" stroke="#5E8B7E" stroke-width="9" stroke-linecap="round"/>
        <line x1="120" y1="116" x2="124" y2="168" stroke="#476D62" stroke-width="9" stroke-linecap="round"/>
        <!-- Hand on wall -->
        <line x1="118" y1="74" x2="171" y2="74" stroke="#5E8B7E" stroke-width="8" stroke-linecap="round"/>
        <!-- Opening arm -->
        <g class="chest-arm" style="transform-origin: 114px 74px;">
          <line x1="114" y1="74" x2="72" y2="80" stroke="#D97762" stroke-width="8" stroke-linecap="round"/>
        </g>
      </svg>
    `
  }
};
