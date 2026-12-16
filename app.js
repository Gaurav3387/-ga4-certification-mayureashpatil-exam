(() => {
  'use strict';

  const TOTAL_QUESTIONS = 75;
  const EXAM_SECONDS = 75 * 60;
  const PASS_PERCENT = 80;
  const PASS_SCORE = Math.ceil(TOTAL_QUESTIONS * PASS_PERCENT / 100);

  const $ = (id) => document.getElementById(id);
  const welcomeScreen = $('welcomeScreen');
  const examScreen = $('examScreen');
  const resultScreen = $('resultScreen');
  const candidateInput = $('candidateName');
  const video = $('cameraVideo');
  const previewWrap = $('cameraPreviewWrap');
  const cameraPlaceholder = $('cameraPlaceholder');
  const cameraStatus = $('cameraStatus');
  const cameraMessage = $('cameraMessage');
  const startButton = $('startExamBtn');

  let cameraStream = null;
  let examQuestions = [];
  let currentIndex = 0;
  let answers = Object.create(null);
  let markedForReview = new Set();
  let remainingSeconds = EXAM_SECONDS;
  let timerId = null;
  let examActive = false;
  let candidateName = 'Mayuresh Laxman Patil';
  let reviewVisible = false;

  function showScreen(screen) {
    [welcomeScreen, examScreen, resultScreen].forEach((item) => item.classList.add('d-none'));
    screen.classList.remove('d-none');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function updateStartButton() {
    const hasName = candidateInput.value.trim().length > 0;
    startButton.disabled = !(hasName && cameraStream && cameraStream.active);
  }

  async function enableCamera() {
    cameraMessage.textContent = '';
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      cameraStatus.textContent = 'UNAVAILABLE';
      cameraStatus.className = 'status-pill status-error';
      cameraMessage.textContent = 'Camera access requires a supported browser and a secure context (HTTPS or localhost).';
      return;
    }

    $('enableCameraBtn').disabled = true;
    $('enableCameraBtn').textContent = 'Requesting permission…';
    try {
      if (cameraStream) cameraStream.getTracks().forEach((track) => track.stop());
      cameraStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false
      });
      video.srcObject = cameraStream;
      await video.play();
      previewWrap.classList.add('has-video');
      cameraPlaceholder.hidden = true;
      cameraStatus.textContent = 'CAMERA READY';
      cameraStatus.className = 'status-pill status-live';
      cameraMessage.textContent = 'Camera connected. Live preview stays on this device only.';
      $('enableCameraBtn').textContent = 'Camera connected ✓';
      updateStartButton();
    } catch (error) {
      cameraStream = null;
      cameraStatus.textContent = 'PERMISSION NEEDED';
      cameraStatus.className = 'status-pill status-error';
      $('enableCameraBtn').disabled = false;
      $('enableCameraBtn').textContent = 'Retry camera access';
      if (error && (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError')) {
        cameraMessage.textContent = 'Camera permission was denied. Allow camera access in your browser settings, then retry.';
      } else if (error && error.name === 'NotFoundError') {
        cameraMessage.textContent = 'No camera was detected. Connect a camera and retry.';
      } else {
        cameraMessage.textContent = 'Unable to start the camera. Check browser permissions and retry.';
      }
      updateStartButton();
    }
  }

  function stopCamera() {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
      cameraStream = null;
    }
    video.srcObject = null;
    $('examCameraVideo').srcObject = null;
    previewWrap.classList.remove('has-video');
  }

  function startExam() {
    candidateName = candidateInput.value.trim();
    if (!candidateName || !cameraStream || !cameraStream.active) {
      updateStartButton();
      return;
    }

    examQuestions = shuffle(window.GA4_QUESTION_BANK);
    currentIndex = 0;
    answers = Object.create(null);
    markedForReview = new Set();
    remainingSeconds = EXAM_SECONDS;
    examActive = true;
    $('examCandidateName').textContent = candidateName;
    const examVideo = $('examCameraVideo');
    examVideo.srcObject = cameraStream;
    examVideo.play().catch(() => {});
    showScreen(examScreen);
    renderExam();
    updateTimer();
    timerId = window.setInterval(() => {
      remainingSeconds -= 1;
      updateTimer();
      if (remainingSeconds <= 0) finishExam(true);
    }, 1000);
  }

  function updateTimer() {
    const mins = Math.floor(Math.max(remainingSeconds, 0) / 60);
    const secs = Math.max(remainingSeconds, 0) % 60;
    $('timerDisplay').textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const timerCard = document.querySelector('.timer-card');
    if (timerCard) timerCard.classList.toggle('warning', remainingSeconds <= 5 * 60);
  }

  function getAnsweredCount() {
    return Object.keys(answers).length;
  }

  function renderExam() {
    const q = examQuestions[currentIndex];
    const count = getAnsweredCount();
    const progress = (count / TOTAL_QUESTIONS) * 100;

    $('questionDomain').textContent = q.section.toUpperCase();
    $('questionPosition').textContent = `QUESTION ${String(currentIndex + 1).padStart(2, '0')} / ${TOTAL_QUESTIONS}`;
    $('questionNumber').textContent = String(currentIndex + 1).padStart(2, '0');
    $('questionText').textContent = q.question;
    $('optionsContainer').innerHTML = q.options.map((option) => {
      const checked = answers[q.id] === option.letter ? 'checked' : '';
      return `
        <div class="option-item">
          <input type="radio" name="examAnswer" id="option-${option.letter}" value="${option.letter}" ${checked}>
          <label class="option-label" for="option-${option.letter}">
            <span class="option-letter">${option.letter}</span>
            <span>${escapeHtml(option.text)}</span>
          </label>
        </div>`;
    }).join('');

    $('optionsContainer').querySelectorAll('input[name="examAnswer"]').forEach((input) => {
      input.addEventListener('change', (event) => {
        answers[q.id] = event.target.value;
        renderProgressAndPalette();
      });
    });

    const isMarked = markedForReview.has(q.id);
    $('markReviewBtn').classList.toggle('active', isMarked);
    $('markReviewBtn').innerHTML = isMarked ? '★ <span>Marked for review</span>' : '☆ <span>Mark for review</span>';
    $('previousBtn').disabled = currentIndex === 0;
    $('previousBtn').classList.toggle('opacity-50', currentIndex === 0);
    $('nextBtn').classList.toggle('d-none', currentIndex === TOTAL_QUESTIONS - 1);
    renderProgressAndPalette();
  }

  function renderProgressAndPalette() {
    const count = getAnsweredCount();
    const progress = (count / TOTAL_QUESTIONS) * 100;
    $('progressText').textContent = `${count} of ${TOTAL_QUESTIONS} answered`;
    $('progressBar').style.width = `${progress}%`;
    document.querySelector('.progress[role="progressbar"]').setAttribute('aria-valuenow', String(count));
    $('answeredCounter').textContent = `${count}/${TOTAL_QUESTIONS}`;
    $('sideAnswered').textContent = String(count);
    $('sideUnanswered').textContent = String(TOTAL_QUESTIONS - count);
    $('sideMarked').textContent = String(markedForReview.size);

    $('questionPalette').innerHTML = examQuestions.map((q, index) => {
      const classes = ['palette-item'];
      if (answers[q.id]) classes.push('answered');
      if (markedForReview.has(q.id)) classes.push('marked');
      if (index === currentIndex) classes.push('current');
      const title = `Question ${index + 1}${answers[q.id] ? ', answered' : ', unanswered'}${markedForReview.has(q.id) ? ', marked for review' : ''}`;
      return `<button type="button" class="${classes.join(' ')}" data-index="${index}" aria-label="${title}" title="${title}">${index + 1}</button>`;
    }).join('');

    $('questionPalette').querySelectorAll('button[data-index]').forEach((button) => {
      button.addEventListener('click', () => {
        currentIndex = Number(button.dataset.index);
        renderExam();
      });
    });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
    })[char]);
  }

  function moveQuestion(delta) {
    const nextIndex = currentIndex + delta;
    if (nextIndex >= 0 && nextIndex < TOTAL_QUESTIONS) {
      currentIndex = nextIndex;
      renderExam();
    }
  }

  function toggleReviewMark() {
    const id = examQuestions[currentIndex].id;
    if (markedForReview.has(id)) markedForReview.delete(id);
    else markedForReview.add(id);
    renderExam();
  }

  function clearCurrentAnswer() {
    const id = examQuestions[currentIndex].id;
    delete answers[id];
    renderExam();
  }

  function submitExam() {
    const unanswered = TOTAL_QUESTIONS - getAnsweredCount();
    const prompt = unanswered > 0
      ? `You have ${unanswered} unanswered question(s). Submit your exam anyway?`
      : 'Submit your examination now? You will not be able to change your answers afterwards.';
    if (window.confirm(prompt)) finishExam(false);
  }

  function finishExam(timeExpired) {
    if (!examActive) return;
    examActive = false;
    if (timerId) window.clearInterval(timerId);
    timerId = null;
    stopCamera();

    const correct = examQuestions.filter((q) => answers[q.id] === q.correct).length;
    const answered = getAnsweredCount();
    const unanswered = TOTAL_QUESTIONS - answered;
    const percent = Math.round((correct / TOTAL_QUESTIONS) * 100);
    const passed = correct >= PASS_SCORE;

    $('resultCandidate').textContent = `Candidate: ${candidateName} · Kolhapur, Maharashtra, India`;
    renderResults({ correct, answered, unanswered, percent, passed, timeExpired });
    showScreen(resultScreen);
  }

  function renderResults(result) {
    const scoreClass = result.passed ? 'pass' : 'fail';
    $('resultSummary').innerHTML = `
      <div class="col-6 col-xl-3"><div class="summary-card score-card ${scoreClass}"><span class="summary-label">FINAL SCORE</span><strong>${result.percent}%</strong><small>${result.correct} correct out of ${TOTAL_QUESTIONS}</small></div></div>
      <div class="col-6 col-xl-3"><div class="summary-card"><span class="summary-label">RESULT</span><strong>${result.passed ? 'PASS' : 'NOT YET'}</strong><small>${result.passed ? 'Benchmark achieved' : `Target: ${PASS_SCORE} correct answers`}</small></div></div>
      <div class="col-6 col-xl-3"><div class="summary-card"><span class="summary-label">ANSWERED</span><strong>${result.answered}</strong><small>${result.unanswered} unanswered</small></div></div>
      <div class="col-6 col-xl-3"><div class="summary-card"><span class="summary-label">TIME STATUS</span><strong>${result.timeExpired ? 'EXPIRED' : 'SUBMITTED'}</strong><small>${result.timeExpired ? 'Time limit reached' : 'Submitted by candidate'}</small></div></div>`;

    const domainMap = new Map();
    examQuestions.forEach((q) => {
      if (!domainMap.has(q.section)) domainMap.set(q.section, { total: 0, correct: 0 });
      const entry = domainMap.get(q.section);
      entry.total += 1;
      if (answers[q.id] === q.correct) entry.correct += 1;
    });
    $('domainResults').innerHTML = [...domainMap.entries()].map(([name, data]) => {
      const pct = Math.round((data.correct / data.total) * 100);
      return `<div><div class="domain-result-head"><span>${escapeHtml(name)}</span><span>${data.correct}/${data.total} · ${pct}%</span></div><div class="domain-track"><div class="domain-fill" style="width:${pct}%"></div></div></div>`;
    }).join('');

    $('attemptOverview').innerHTML = `
      <div><span>Total questions</span><strong>${TOTAL_QUESTIONS}</strong></div>
      <div><span>Correct responses</span><strong>${result.correct}</strong></div>
      <div><span>Incorrect responses</span><strong>${result.answered - result.correct}</strong></div>
      <div><span>Unanswered</span><strong>${result.unanswered}</strong></div>
      <div><span>Marked for review</span><strong>${markedForReview.size}</strong></div>`;

    $('answerReview').innerHTML = examQuestions.map((q, index) => {
      const chosen = answers[q.id];
      const correctOption = q.options.find((o) => o.letter === q.correct);
      const selectedOption = q.options.find((o) => o.letter === chosen);
      const isCorrect = chosen === q.correct;
      return `<details class="review-item">
        <summary><span class="review-status ${isCorrect ? 'correct' : 'incorrect'}">${isCorrect ? '✓' : '!'}</span><span>Q${index + 1}. ${escapeHtml(q.question)}</span></summary>
        <div class="review-content"><div><strong>Your response:</strong> ${chosen && selectedOption ? `${chosen}) ${escapeHtml(selectedOption.text)}` : 'Not answered'}</div><div><strong>Correct answer:</strong> ${q.correct}) ${escapeHtml(correctOption.text)}</div></div>
      </details>`;
    }).join('');
    reviewVisible = false;
    $('answerReview').classList.add('d-none');
    $('toggleReviewBtn').textContent = 'Show all answers';
    $('toggleReviewBtn').disabled = false;
  }

  function toggleAnswerReview() {
    reviewVisible = !reviewVisible;
    $('answerReview').classList.toggle('d-none', !reviewVisible);
    $('toggleReviewBtn').textContent = reviewVisible ? 'Hide answer review' : 'Show all answers';
    if (reviewVisible) {
      $('answerReview').querySelectorAll('details').forEach((detail) => { detail.open = false; });
    }
  }

  function resetForNewAttempt() {
    if (cameraStream && cameraStream.active) {
      candidateInput.value = candidateName;
      $('cameraStatus').textContent = 'CAMERA READY';
      $('cameraStatus').className = 'status-pill status-live';
      $('cameraMessage').textContent = 'Camera is ready for the next attempt.';
      $('enableCameraBtn').textContent = 'Camera connected ✓';
      updateStartButton();
    } else {
      cameraStatus.textContent = 'NOT ENABLED';
      cameraStatus.className = 'status-pill status-idle';
      cameraMessage.textContent = 'Enable camera access to begin a new attempt.';
      $('enableCameraBtn').disabled = false;
      $('enableCameraBtn').textContent = 'Enable camera access';
      cameraPlaceholder.hidden = false;
      updateStartButton();
    }
    showScreen(welcomeScreen);
  }

  $('enableCameraBtn').addEventListener('click', enableCamera);
  candidateInput.addEventListener('input', updateStartButton);
  startButton.addEventListener('click', startExam);
  $('previousBtn').addEventListener('click', () => moveQuestion(-1));
  $('nextBtn').addEventListener('click', () => moveQuestion(1));
  $('markReviewBtn').addEventListener('click', toggleReviewMark);
  $('clearAnswerBtn').addEventListener('click', clearCurrentAnswer);
  $('submitExamBtn').addEventListener('click', submitExam);
  $('printResultBtn').addEventListener('click', () => window.print());
  $('toggleReviewBtn').addEventListener('click', toggleAnswerReview);
  $('newAttemptBtn').addEventListener('click', resetForNewAttempt);

  window.addEventListener('beforeunload', (event) => {
    if (examActive) {
      event.preventDefault();
      event.returnValue = '';
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (examActive && document.hidden) {
      // No browsing or camera footage is collected. This only reminds the candidate locally.
      cameraMessage.textContent = 'Keep the examination tab active until you submit.';
    }
  });

  window.addEventListener('pagehide', stopCamera);
  updateStartButton();
})();
