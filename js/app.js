/**
 * 하루 10분 벽 필라테스 30일 챌린지 — 메인 앱 로직
 */

(function () {
  const STORAGE_KEY = 'wall_pilates_30_state_v1';

  const DEFAULT_STATE = {
    completedDays: {}, // { "1": { date: "2026-12-29", mood: "개운해요 😊", minutes: 9 } }
    voiceEnabled: true,
    largeFont: false
  };

  let state = loadState();
  let activeModalDay = 1;
  let currentFilter = 'all';

  // Workout Player Runtime State
  const player = {
    dayObj: null,
    stepIdx: 0,
    phase: 'ready', // 'ready' | 'work' | 'rest'
    remaining: 5,
    totalPhaseSec: 5,
    workElapsed: 0,
    paused: false,
    timerId: null,
    halfwaySpoken: false,
    selectedMood: '딱 적당해요 🙂'
  };

  // Screen Wake Lock (운동 중 핸드폰 화면 꺼짐 방지)
  let wakeLockSentinel = null;

  // DOM References
  const el = {
    btnFontToggle: document.getElementById('btn-font-toggle'),
    btnSoundToggle: document.getElementById('btn-sound-toggle'),
    soundIcon: document.getElementById('sound-icon'),
    settingVoice: document.getElementById('setting-voice'),
    settingLargeFont: document.getElementById('setting-large-font'),
    btnResetProgress: document.getElementById('btn-reset-progress'),

    // Home
    homeGreeting: document.getElementById('home-greeting'),
    completedCount: document.getElementById('completed-count'),
    homeRingFill: document.getElementById('home-ring-fill'),
    homeRingPct: document.getElementById('home-ring-pct'),
    statStreak: document.getElementById('stat-streak'),
    statMinutes: document.getElementById('stat-minutes'),
    statWeek: document.getElementById('stat-week'),

    todayDayPill: document.getElementById('today-day-pill'),
    todayWeekPill: document.getElementById('today-week-pill'),
    todayTitle: document.getElementById('today-title'),
    todayDesc: document.getElementById('today-desc'),
    todayDuration: document.getElementById('today-duration'),
    todayExerciseCount: document.getElementById('today-exercise-count'),
    btnStartToday: document.getElementById('btn-start-today'),
    btnPreviewToday: document.getElementById('btn-preview-today'),
    calendarWeeks: document.getElementById('calendar-weeks'),

    // Library
    libraryFilters: document.getElementById('library-filters'),
    libraryList: document.getElementById('library-list'),

    // Guide / History
    historyList: document.getElementById('history-list'),

    // Nav
    navBtns: document.querySelectorAll('.nav-btn'),
    views: {
      home: document.getElementById('view-home'),
      library: document.getElementById('view-library'),
      guide: document.getElementById('view-guide')
    },

    // Day Modal
    dayModal: document.getElementById('day-modal'),
    modalDayPill: document.getElementById('modal-day-pill'),
    modalDayTitle: document.getElementById('modal-day-title'),
    modalDayDesc: document.getElementById('modal-day-desc'),
    modalDayMeta: document.getElementById('modal-day-meta'),
    modalExerciseList: document.getElementById('modal-exercise-list'),
    btnCloseModal: document.getElementById('btn-close-modal'),
    btnModalStart: document.getElementById('btn-modal-start'),

    // Exercise Modal
    exModal: document.getElementById('exercise-modal'),
    exModalCat: document.getElementById('ex-modal-cat'),
    exModalName: document.getElementById('ex-modal-name'),
    exModalAnim: document.getElementById('ex-modal-anim'),
    exModalHow: document.getElementById('ex-modal-how'),
    exModalBreath: document.getElementById('ex-modal-breath'),
    exModalTip: document.getElementById('ex-modal-tip'),
    btnCloseExModal: document.getElementById('btn-close-ex-modal'),

    // Player
    playerOverlay: document.getElementById('workout-player'),
    btnPlayerExit: document.getElementById('btn-player-exit'),
    btnPlayerVoice: document.getElementById('btn-player-voice'),
    playerDayLabel: document.getElementById('player-day-label'),
    playerStepCount: document.getElementById('player-step-count'),
    playerProgressBar: document.getElementById('player-progress-bar'),
    playerPhaseBadge: document.getElementById('player-phase-badge'),
    wakelockBadge: document.getElementById('wakelock-badge'),
    playerExName: document.getElementById('player-ex-name'),
    playerExSide: document.getElementById('player-ex-side'),
    playerAnimStage: document.getElementById('player-anim-stage'),
    playerTimer: document.getElementById('player-timer'),
    playerTimerSub: document.getElementById('player-timer-sub'),
    breathGuideBox: document.getElementById('breath-guide-box'),
    breathOrb: document.getElementById('breath-orb'),
    breathLiveCue: document.getElementById('breath-live-cue'),
    breathCount: document.getElementById('breath-count'),
    breathRuleText: document.getElementById('breath-rule-text'),
    playerCoachText: document.getElementById('player-coach-text'),
    restControls: document.getElementById('rest-controls'),
    btnRestAdd: document.getElementById('btn-rest-add'),
    btnRestSkip: document.getElementById('btn-rest-skip'),
    btnPlayerPrev: document.getElementById('btn-player-prev'),
    btnPlayerPause: document.getElementById('btn-player-pause'),
    btnPlayerNext: document.getElementById('btn-player-next'),

    // Complete Overlay
    completeOverlay: document.getElementById('complete-overlay'),
    confettiCanvas: document.getElementById('confetti-canvas'),
    completeDayPill: document.getElementById('complete-day-pill'),
    completeMessage: document.getElementById('complete-message'),
    completeMins: document.getElementById('complete-mins'),
    completeExCnt: document.getElementById('complete-ex-cnt'),
    moodButtons: document.querySelectorAll('.mood-btn'),
    btnCompleteDone: document.getElementById('btn-complete-done')
  };

  /* -------------------- Storage & Preferences -------------------- */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const parsed = JSON.parse(raw);
      return {
        completedDays: parsed.completedDays || {},
        voiceEnabled: parsed.voiceEnabled !== undefined ? parsed.voiceEnabled : true,
        largeFont: !!parsed.largeFont
      };
    } catch (_) {
      return { ...DEFAULT_STATE };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function applyPreferences() {
    document.body.classList.toggle('large-font', state.largeFont);
    el.btnFontToggle.classList.toggle('active', state.largeFont);
    el.settingLargeFont.checked = state.largeFont;

    window.CoachAudio.setEnabled(state.voiceEnabled);
    el.btnSoundToggle.classList.toggle('active', state.voiceEnabled);
    el.soundIcon.textContent = state.voiceEnabled ? '🔊' : '🔇';
    el.btnPlayerVoice.textContent = state.voiceEnabled ? '🔊' : '🔇';
    el.settingVoice.checked = state.voiceEnabled;
  }

  /* -------------------- Progress Helpers -------------------- */
  function getNextDayNumber() {
    for (let d = 1; d <= 30; d++) {
      if (!state.completedDays[String(d)]) return d;
    }
    return 30;
  }

  function getCompletedStats() {
    const keys = Object.keys(state.completedDays);
    const count = keys.length;
    const totalMinutes = keys.reduce((sum, k) => sum + (state.completedDays[k].minutes || 10), 0);

    // Consecutive completed days from highest or starting streak
    let streak = 0;
    let maxStreak = 0;
    for (let d = 1; d <= 30; d++) {
      if (state.completedDays[String(d)]) {
        streak++;
        if (streak > maxStreak) maxStreak = streak;
      } else {
        streak = 0;
      }
    }

    const nextDay = getNextDayNumber();
    const currentDayObj = window.PROGRAM_DAYS[nextDay - 1];

    return { count, totalMinutes, streak: maxStreak, nextDay, currentDayObj };
  }

  /* -------------------- Render Home -------------------- */
  function renderHome() {
    const stats = getCompletedStats();
    const pct = Math.round((stats.count / 30) * 100);
    const circumference = 169.65;
    const offset = circumference - (circumference * pct) / 100;

    el.completedCount.textContent = stats.count;
    el.homeRingPct.textContent = `${pct}%`;
    el.homeRingFill.style.strokeDashoffset = offset.toFixed(2);
    el.statStreak.textContent = `${stats.streak}일`;
    el.statMinutes.textContent = `${stats.totalMinutes}분`;
    el.statWeek.textContent = stats.currentDayObj.weekShort;

    if (stats.count === 0) {
      el.homeGreeting.textContent = '오늘도 가볍게 시작해볼까요?';
    } else if (stats.count < 10) {
      el.homeGreeting.textContent = '아주 좋은 출발이에요! 꾸준히 이어가요 🌿';
    } else if (stats.count < 20) {
      el.homeGreeting.textContent = '어느새 습관이 되고 있어요! 멋져요 👏';
    } else if (stats.count < 30) {
      el.homeGreeting.textContent = '30일 완주가 눈앞이에요! 조금만 더 힘내요 ✨';
    } else {
      el.homeGreeting.textContent = '30일 챌린지 완주! 정말 대단하세요 🏆';
    }

    // Today's Card
    const dayObj = stats.currentDayObj;
    el.todayDayPill.textContent = `DAY ${dayObj.day}`;
    el.todayWeekPill.textContent = dayObj.weekLabel;
    el.todayTitle.textContent = dayObj.title;
    el.todayDesc.textContent = dayObj.desc;
    el.todayDuration.textContent = `약 ${dayObj.totalMinutes}분`;
    el.todayExerciseCount.textContent = `${dayObj.exerciseCount}가지 동작`;

    el.btnStartToday.onclick = () => startWorkout(dayObj.day);
    el.btnPreviewToday.onclick = () => openDayModal(dayObj.day);

    // 30-Day Calendar grouped by Week
    renderCalendar(stats.nextDay);
  }

  function renderCalendar(nextDay) {
    el.calendarWeeks.innerHTML = '';

    for (let w = 1; w <= 4; w++) {
      const daysInWeek = window.PROGRAM_DAYS.filter((d) => d.week === w);
      const doneInWeek = daysInWeek.filter((d) => !!state.completedDays[String(d.day)]).length;

      const block = document.createElement('div');
      block.className = 'week-block';

      const header = document.createElement('div');
      header.className = 'week-header';
      header.innerHTML = `
        <span class="week-name">${window.WEEK_META[w].label}</span>
        <span class="week-progress-label">${doneInWeek} / ${daysInWeek.length}일</span>
      `;
      block.appendChild(header);

      const grid = document.createElement('div');
      grid.className = 'day-grid';

      daysInWeek.forEach((d) => {
        const isDone = !!state.completedDays[String(d.day)];
        const isCurrent = d.day === nextDay && !isDone;

        const btn = document.createElement('button');
        btn.className = 'day-cell';
        if (d.isRecovery) btn.classList.add('recovery');
        if (isCurrent) btn.classList.add('current');
        if (isDone) btn.classList.add('done');

        const tagText = isDone ? '✓ 완료' : d.isRecovery ? '휴식·이완' : `${d.totalMinutes}분`;
        btn.innerHTML = `
          <span class="d-num">${d.day}일</span>
          <span class="d-tag">${tagText}</span>
        `;
        btn.addEventListener('click', () => openDayModal(d.day));
        grid.appendChild(btn);
      });

      block.appendChild(grid);
      el.calendarWeeks.appendChild(block);
    }
  }

  /* -------------------- Render Library -------------------- */
  function renderLibrary() {
    el.libraryList.innerHTML = '';
    const all = Object.values(window.WALL_EXERCISES);
    const filtered =
      currentFilter === 'all' ? all : all.filter((ex) => ex.category === currentFilter);

    filtered.forEach((ex) => {
      const card = document.createElement('button');
      card.className = 'library-card';
      card.innerHTML = `
        <div class="lib-thumb">${ex.svg()}</div>
        <div class="lib-info">
          <span class="lib-cat">${ex.categoryLabel}</span>
          <h3 class="lib-name">${ex.name}</h3>
          <p class="lib-target">${ex.target}</p>
        </div>
      `;
      card.addEventListener('click', () => openExerciseModal(ex.id));
      el.libraryList.appendChild(card);
    });
  }

  /* -------------------- Render History -------------------- */
  function renderHistory() {
    const entries = Object.entries(state.completedDays)
      .map(([day, info]) => ({ day: Number(day), ...info }))
      .sort((a, b) => b.day - a.day);

    if (entries.length === 0) {
      el.historyList.innerHTML =
        '<p class="empty-msg">아직 완료한 운동이 없어요. 1일차부터 가볍게 시작해보세요!</p>';
      return;
    }

    el.historyList.innerHTML = entries
      .map(
        (item) => `
        <div class="history-row">
          <div>
            <strong>DAY ${item.day}</strong>
            <span style="color: var(--text-muted); margin-left: 6px;">${item.date || ''}</span>
          </div>
          <span>${item.mood || '완료 ✓'}</span>
        </div>
      `
      )
      .join('');
  }

  /* -------------------- Modals -------------------- */
  function openDayModal(dayNum) {
    activeModalDay = dayNum;
    const dayObj = window.PROGRAM_DAYS[dayNum - 1];
    const isDone = !!state.completedDays[String(dayNum)];

    el.modalDayPill.textContent = isDone ? `DAY ${dayObj.day} · 완료 ✓` : `DAY ${dayObj.day}`;
    el.modalDayTitle.textContent = dayObj.title;
    el.modalDayDesc.textContent = dayObj.desc;
    el.modalDayMeta.textContent = `⏱️ 약 ${dayObj.totalMinutes}분 · 🧘 ${dayObj.exerciseCount}가지 동작 (동작 사이 15초 휴식)`;

    el.modalExerciseList.innerHTML = dayObj.steps
      .map((step, idx) => {
        const ex = window.WALL_EXERCISES[step.id];
        return `
          <div class="modal-ex-row">
            <div class="modal-ex-idx">${idx + 1}</div>
            <div class="modal-ex-info">
              <strong>${ex.name}</strong>
              <span>${step.side ? step.side + ' · ' : ''}${ex.categoryLabel}</span>
            </div>
            <div class="modal-ex-sec">${step.duration}초</div>
          </div>
        `;
      })
      .join('');

    el.btnModalStart.textContent = isDone ? '이 날 운동 다시 하기 ▶' : '이 날 운동 시작하기 ▶';
    el.dayModal.classList.remove('hidden');
  }

  function closeDayModal() {
    el.dayModal.classList.add('hidden');
  }

  function openExerciseModal(exId) {
    const ex = window.WALL_EXERCISES[exId];
    if (!ex) return;
    el.exModalCat.textContent = ex.categoryLabel;
    el.exModalName.textContent = ex.name;
    el.exModalAnim.innerHTML = ex.svg();
    el.exModalHow.textContent = ex.how;
    el.exModalBreath.textContent = ex.breath;
    el.exModalTip.textContent = ex.tip;
    el.exModal.classList.remove('hidden');
  }

  function closeExerciseModal() {
    el.exModal.classList.add('hidden');
  }

  /* -------------------- Screen Wake Lock -------------------- */
  async function requestWakeLock() {
    if (!('wakeLock' in navigator)) {
      if (el.wakelockBadge) el.wakelockBadge.classList.add('hidden');
      return;
    }
    try {
      if (wakeLockSentinel) return;
      wakeLockSentinel = await navigator.wakeLock.request('screen');
      if (el.wakelockBadge) el.wakelockBadge.classList.remove('hidden');
      wakeLockSentinel.addEventListener('release', () => {
        wakeLockSentinel = null;
        if (el.wakelockBadge) el.wakelockBadge.classList.add('hidden');
      });
    } catch (_) {
      if (el.wakelockBadge) el.wakelockBadge.classList.add('hidden');
    }
  }

  async function releaseWakeLock() {
    if (wakeLockSentinel) {
      try {
        await wakeLockSentinel.release();
      } catch (_) {}
      wakeLockSentinel = null;
    }
    if (el.wakelockBadge) el.wakelockBadge.classList.add('hidden');
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && !el.playerOverlay.classList.contains('hidden')) {
      requestWakeLock();
    }
  });

  /* -------------------- Live Breathing Pacer -------------------- */
  function updateBreathingUI(elapsedSec, speakCue) {
    const cyclePos = elapsedSec % 8; // 0..3: 들숨(4초), 4..7: 날숨(4초)
    const isInhale = cyclePos < 4;
    const secLeft = isInhale ? 4 - cyclePos : 8 - cyclePos;

    el.breathGuideBox.classList.toggle('exhale-state', !isInhale);
    el.breathOrb.classList.toggle('inhale', isInhale);
    el.breathOrb.classList.toggle('exhale', !isInhale);
    el.breathLiveCue.textContent = isInhale
      ? '🌬️ 코로 깊게 들이마세요'
      : '💨 입으로 천천히 후~ 내쉬세요';
    el.breathCount.textContent = `${secLeft}초`;

    if (speakCue && elapsedSec >= 8 && player.remaining > 5) {
      if (cyclePos === 0) {
        window.CoachAudio.speak('코로 깊게 마시고');
      } else if (cyclePos === 4) {
        window.CoachAudio.speak('입으로 천천히 후, 내쉬세요');
      }
    }
  }

  /* -------------------- Workout Player -------------------- */
  function formatTime(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function startWorkout(dayNum) {
    window.CoachAudio.unlock();
    requestWakeLock();
    closeDayModal();

    player.dayObj = window.PROGRAM_DAYS[dayNum - 1];
    player.stepIdx = 0;
    player.paused = false;
    el.playerOverlay.classList.remove('hidden');
    el.btnPlayerPause.textContent = '⏸ 잠시 멈춤';
    el.btnPlayerPause.classList.remove('paused-state');
    el.playerAnimStage.classList.remove('paused');

    enterPhase('ready');
    startTimerLoop();
  }

  function enterPhase(phase) {
    player.phase = phase;
    player.halfwaySpoken = false;
    player.workElapsed = 0;

    const step = player.dayObj.steps[player.stepIdx];
    const ex = window.WALL_EXERCISES[step.id];
    const totalSteps = player.dayObj.steps.length;

    el.playerDayLabel.textContent = `DAY ${player.dayObj.day}`;
    el.playerStepCount.textContent = `${player.stepIdx + 1} / ${totalSteps}`;

    const pct = Math.round(((player.stepIdx + (phase === 'work' ? 0.5 : 0)) / totalSteps) * 100);
    el.playerProgressBar.style.width = `${pct}%`;

    el.playerExName.textContent = ex.name;
    el.playerExSide.textContent = step.side ? `👉 ${step.side}` : '';
    el.playerAnimStage.innerHTML = ex.svg();

    if (phase === 'ready') {
      player.remaining = 6;
      player.totalPhaseSec = 6;
      el.playerPhaseBadge.className = 'phase-badge ready';
      el.playerPhaseBadge.textContent = '곧 시작해요 · 준비';
      el.playerTimerSub.textContent = '벽 앞에 편안하게 서서 자세를 잡아주세요';
      el.breathGuideBox.classList.add('hidden');
      el.playerCoachText.textContent = ex.how;
      el.restControls.classList.add('hidden');
      window.CoachAudio.speak(
        `${player.dayObj.day}일차 운동을 시작합니다. 첫 번째 동작은 ${ex.name}입니다. ${ex.voiceStart}`
      );
    } else if (phase === 'work') {
      player.remaining = step.duration;
      player.totalPhaseSec = step.duration;
      el.playerPhaseBadge.className = 'phase-badge work';
      el.playerPhaseBadge.textContent = '운동 중 · 호흡에 맞춰요';
      el.playerTimerSub.textContent = '숨을 참지 말고 리듬에 맞춰 호흡하세요';
      el.breathGuideBox.classList.remove('hidden');
      el.breathRuleText.textContent = ex.breath;
      updateBreathingUI(0, false);
      el.playerCoachText.textContent = `💛 ${ex.tip}`;
      el.restControls.classList.add('hidden');
      window.CoachAudio.chimeStart();
      if (player.stepIdx > 0) {
        const sideMsg = step.side ? `${step.side}, ` : '';
        window.CoachAudio.speak(`${sideMsg}${ex.name} 시작합니다. ${ex.breath}`);
      } else {
        window.CoachAudio.speak(`시작합니다! ${ex.breath}`);
      }
    } else if (phase === 'rest') {
      const nextStep = player.dayObj.steps[player.stepIdx + 1];
      const nextEx = window.WALL_EXERCISES[nextStep.id];
      player.remaining = window.REST_SECONDS;
      player.totalPhaseSec = window.REST_SECONDS;
      el.playerPhaseBadge.className = 'phase-badge rest';
      el.playerPhaseBadge.textContent = '잠시 휴식 · 다음 동작 준비';
      el.playerExName.textContent = `다음: ${nextEx.name}`;
      el.playerExSide.textContent = nextStep.side ? `👉 ${nextStep.side}` : '';
      el.playerAnimStage.innerHTML = nextEx.svg();
      el.playerTimerSub.textContent = '물 한 모금 마시며 숨을 고르세요';
      el.breathGuideBox.classList.add('hidden');
      el.playerCoachText.textContent = nextEx.how;
      el.restControls.classList.remove('hidden');
      window.CoachAudio.chimeRest();
      window.CoachAudio.speak(
        `잘하셨어요! 15초 쉬어갈게요. 다음 동작은 ${nextEx.name}입니다. ${nextEx.voiceStart}`
      );
    }

    updateTimerDisplay();
  }

  function updateTimerDisplay() {
    el.playerTimer.textContent = formatTime(player.remaining);
    el.playerTimer.classList.toggle('countdown-urgent', player.remaining <= 3 && player.remaining > 0);
  }

  function startTimerLoop() {
    stopTimerLoop();
    player.timerId = setInterval(() => {
      if (player.paused) return;

      player.remaining -= 1;

      if (player.remaining > 0 && player.remaining <= 3) {
        window.CoachAudio.beepTick();
      }

      if (player.phase === 'work' && player.remaining > 0) {
        player.workElapsed += 1;
        const isHalfway =
          !player.halfwaySpoken &&
          player.totalPhaseSec >= 30 &&
          player.remaining === Math.floor(player.totalPhaseSec / 2);

        if (isHalfway) {
          player.halfwaySpoken = true;
          updateBreathingUI(player.workElapsed, false);
          window.CoachAudio.speak('절반 왔어요. 숨 참지 말고 편안하게 내쉬세요.');
        } else {
          updateBreathingUI(player.workElapsed, true);
        }
      }

      if (player.remaining <= 0) {
        advancePhase();
      } else {
        updateTimerDisplay();
      }
    }, 1000);
  }

  function stopTimerLoop() {
    if (player.timerId) {
      clearInterval(player.timerId);
      player.timerId = null;
    }
  }

  function advancePhase() {
    if (player.phase === 'ready') {
      enterPhase('work');
    } else if (player.phase === 'work') {
      if (player.stepIdx < player.dayObj.steps.length - 1) {
        enterPhase('rest');
      } else {
        finishWorkout();
      }
    } else if (player.phase === 'rest') {
      player.stepIdx += 1;
      enterPhase('work');
    }
  }

  function togglePause() {
    player.paused = !player.paused;
    el.btnPlayerPause.textContent = player.paused ? '▶ 계속하기' : '⏸ 잠시 멈춤';
    el.btnPlayerPause.classList.toggle('paused-state', player.paused);
    el.playerAnimStage.classList.toggle('paused', player.paused);
    if (player.paused) {
      window.CoachAudio.stopSpeaking();
    }
  }

  function goPrevStep() {
    if (player.stepIdx > 0) {
      player.stepIdx -= 1;
    }
    enterPhase('work');
  }

  function goNextStep() {
    if (player.phase === 'ready') {
      enterPhase('work');
    } else if (player.phase === 'rest') {
      player.stepIdx += 1;
      enterPhase('work');
    } else if (player.stepIdx < player.dayObj.steps.length - 1) {
      player.stepIdx += 1;
      enterPhase('work');
    } else {
      finishWorkout();
    }
  }

  function exitPlayer() {
    stopTimerLoop();
    releaseWakeLock();
    window.CoachAudio.stopSpeaking();
    el.playerOverlay.classList.add('hidden');
  }

  /* -------------------- Completion & Confetti -------------------- */
  function finishWorkout() {
    stopTimerLoop();
    releaseWakeLock();
    el.playerOverlay.classList.add('hidden');

    const d = player.dayObj;
    el.completeDayPill.textContent = `DAY ${d.day} 완료!`;
    el.completeMins.textContent = `약 ${d.totalMinutes}분`;
    el.completeExCnt.textContent = `${d.exerciseCount}개`;
    el.completeMessage.textContent =
      d.day === 30
        ? '30일 벽 필라테스 챌린지를 완주하셨어요! 정말 자랑스럽습니다!'
        : `오늘도 나를 위한 건강한 ${d.totalMinutes}분을 선물하셨네요.`;

    player.selectedMood = '딱 적당해요 🙂';
    el.moodButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mood === player.selectedMood);
    });

    el.completeOverlay.classList.remove('hidden');
    window.CoachAudio.chimeComplete();
    window.CoachAudio.speak(`축하합니다! ${d.day}일차 벽 필라테스 운동을 모두 마치셨어요. 정말 잘하셨습니다!`);
    launchConfetti();
  }

  function saveCompletionAndClose() {
    const todayStr = new Date().toISOString().slice(0, 10);
    const d = player.dayObj;
    state.completedDays[String(d.day)] = {
      date: todayStr,
      mood: player.selectedMood,
      minutes: d.totalMinutes
    };
    saveState();
    el.completeOverlay.classList.add('hidden');
    renderHome();
    renderHistory();
  }

  function launchConfetti() {
    const canvas = el.confettiCanvas;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth || 400;
    canvas.height = canvas.offsetHeight || 700;

    const colors = ['#5E8B7E', '#D97762', '#F2C57C', '#8AB6A9', '#E9A89B'];
    const particles = Array.from({ length: 65 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 180,
      w: 7 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 2.5,
      vy: 2.2 + Math.random() * 3.2,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.14
    }));

    let frame = 0;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frame++;
      if (frame < 150) {
        requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(draw);
  }

  /* -------------------- Event Listeners -------------------- */
  function bindEvents() {
    // Bottom Navigation
    el.navBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.view;
        el.navBtns.forEach((b) => b.classList.toggle('active', b === btn));
        Object.entries(el.views).forEach(([k, v]) => {
          v.classList.toggle('active', k === target);
        });
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
    });

    // Font Size Toggle
    el.btnFontToggle.addEventListener('click', () => {
      state.largeFont = !state.largeFont;
      saveState();
      applyPreferences();
    });
    el.settingLargeFont.addEventListener('change', (e) => {
      state.largeFont = e.target.checked;
      saveState();
      applyPreferences();
    });

    // Voice Toggle
    const toggleVoice = () => {
      state.voiceEnabled = !state.voiceEnabled;
      saveState();
      applyPreferences();
      if (state.voiceEnabled) {
        window.CoachAudio.unlock();
        window.CoachAudio.beepTick();
      }
    };
    el.btnSoundToggle.addEventListener('click', toggleVoice);
    el.btnPlayerVoice.addEventListener('click', toggleVoice);
    el.settingVoice.addEventListener('change', (e) => {
      state.voiceEnabled = e.target.checked;
      saveState();
      applyPreferences();
    });

    // Reset Progress
    el.btnResetProgress.addEventListener('click', () => {
      if (confirm('지금까지의 30일 챌린지 도장 기록을 모두 지우고 1일차부터 다시 시작할까요?')) {
        state.completedDays = {};
        saveState();
        renderHome();
        renderHistory();
      }
    });

    // Library Filters
    el.libraryFilters.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        currentFilter = chip.dataset.filter;
        el.libraryFilters.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === chip));
        renderLibrary();
      });
    });

    // Modals
    el.btnCloseModal.addEventListener('click', closeDayModal);
    el.dayModal.querySelector('.modal-backdrop').addEventListener('click', closeDayModal);
    el.btnModalStart.addEventListener('click', () => startWorkout(activeModalDay));

    el.btnCloseExModal.addEventListener('click', closeExerciseModal);
    el.exModal.querySelector('.modal-backdrop').addEventListener('click', closeExerciseModal);

    // Player Controls
    el.btnPlayerExit.addEventListener('click', () => {
      if (confirm('오늘 운동을 여기서 멈추고 홈으로 나갈까요?')) {
        exitPlayer();
      }
    });
    el.btnPlayerPause.addEventListener('click', togglePause);
    el.btnPlayerPrev.addEventListener('click', goPrevStep);
    el.btnPlayerNext.addEventListener('click', goNextStep);

    el.btnRestAdd.addEventListener('click', () => {
      player.remaining += 10;
      updateTimerDisplay();
    });
    el.btnRestSkip.addEventListener('click', () => {
      player.stepIdx += 1;
      enterPhase('work');
    });

    // Mood Selection & Complete
    el.moodButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        player.selectedMood = btn.dataset.mood;
        el.moodButtons.forEach((b) => b.classList.toggle('active', b === btn));
      });
    });
    el.btnCompleteDone.addEventListener('click', saveCompletionAndClose);
  }

  /* -------------------- Init -------------------- */
  function init() {
    applyPreferences();
    bindEvents();
    renderHome();
    renderLibrary();
    renderHistory();

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  init();
})();
