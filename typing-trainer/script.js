const samplePools = {
  mixed: [
    'Abebe Kebede | ID: ET-49201 | Tel: +251-911-482910',
    'Tigist Alemu | ID: ET-88314 | Tel: +251-918-773412',
    'Dawit Tadesse | ID: ET-10592 | Tel: +251-922-610945',
    'Meron Bekele | ID: ET-77410 | Tel: +251-913-904521',
    'Yohannes Girma | ID: ET-33981 | Tel: +251-910-228473'
  ],
  numbers: [
    '251911482910 - 1000492817 - 6050 - 3000.00',
    '251918773412 - 1000883149 - 1000 - 4500.50',
    '251922610945 - 1000105923 - 6050 - 1250.75',
    '251913904521 - 1000774108 - 2040 - 8900.00'
  ],
  names: [
    'Finote Selam, West Gojjam, Amhara Region',
    'Bahir Dar, Addis Ababa, Hawassa, Adama',
    'Tadesse Demilew - Data Operations & Encoding',
    'Postal Dispatch Registry & Verification Log'
  ]
};

let currentTarget = '';
let startTime = null;
let timerInterval = null;
let timeLeft = 60;
let totalKeystrokes = 0;
let correctKeystrokes = 0;
let completedRecords = 0;
let history = JSON.parse(localStorage.getItem('typingHistory')) || [];

window.onload = () => {
  renderHistory();
  resetTest();
};

function getRandomRecord() {
  const mode = document.getElementById('modeSelect').value;
  const list = samplePools[mode];
  return list[Math.floor(Math.random() * list.length)];
}

function resetTest() {
  clearInterval(timerInterval);
  timerInterval = null;
  startTime = null;
  timeLeft = 60;
  totalKeystrokes = 0;
  correctKeystrokes = 0;

  document.getElementById('timerDisplay').textContent = '60s';
  document.getElementById('wpmDisplay').textContent = '0';
  document.getElementById('kphDisplay').textContent = '0';
  document.getElementById('accDisplay').textContent = '100%';

  const input = document.getElementById('typingInput');
  input.disabled = false;
  input.value = '';
  loadNextLine();
  input.focus();
}

function loadNextLine() {
  currentTarget = getRandomRecord();
  document.getElementById('typingInput').value = '';
  renderTargetHighlight('');
}

function renderTargetHighlight(typed) {
  const box = document.getElementById('targetDisplay');
  box.innerHTML = currentTarget.split('').map((char, idx) => {
    if (idx < typed.length) {
      return typed[idx] === char
        ? `<span class="char-correct">${char}</span>`
        : `<span class="char-wrong">${char}</span>`;
    }
    return `<span>${char}</span>`;
  }).join('');
}

function handleTyping() {
  const input = document.getElementById('typingInput');
  const typed = input.value;

  if (!startTime && typed.length > 0) {
    startTime = Date.now();
    timerInterval = setInterval(updateTimer, 1000);
  }

  totalKeystrokes++;
  const lastIdx = typed.length - 1;
  if (lastIdx >= 0 && typed[lastIdx] === currentTarget[lastIdx]) {
    correctKeystrokes++;
  }

  renderTargetHighlight(typed);
  calculateMetrics();

  // Auto-advance when the entire line is typed accurately
  if (typed === currentTarget) {
    completedRecords++;
    document.getElementById('completedCount').textContent = completedRecords;
    loadNextLine();
  }
}

document.getElementById('typingInput').addEventListener('keydown', function (e) {
  if (e.key === 'Enter' && this.value.length > 0) {
    completedRecords++;
    document.getElementById('completedCount').textContent = completedRecords;
    loadNextLine();
  }
});

function updateTimer() {
  timeLeft--;
  document.getElementById('timerDisplay').textContent = timeLeft + 's';
  calculateMetrics();

  if (timeLeft <= 0) {
    clearInterval(timerInterval);
    document.getElementById('typingInput').disabled = true;
    saveSessionResult();
  }
}

function calculateMetrics() {
  if (!startTime) return;
  const elapsedSeconds = Math.max(1, (Date.now() - startTime) / 1000);
  const elapsedMinutes = elapsedSeconds / 60;
  const elapsedHours = elapsedSeconds / 3600;

  const wpm = Math.round((correctKeystrokes / 5) / elapsedMinutes);
  const kph = Math.round(correctKeystrokes / elapsedHours);
  const acc = totalKeystrokes > 0 ? Math.round((correctKeystrokes / totalKeystrokes) * 100) : 100;

  document.getElementById('wpmDisplay').textContent = wpm;
  document.getElementById('kphDisplay').textContent = kph.toLocaleString();
  document.getElementById('accDisplay').textContent = acc + '%';
}

function saveSessionResult() {
  const modeLabel = document.getElementById('modeSelect').options[document.getElementById('modeSelect').selectedIndex].text.split(' ')[0];
  history.unshift({
    mode: modeLabel,
    wpm: document.getElementById('wpmDisplay').textContent,
    kph: document.getElementById('kphDisplay').textContent,
    acc: document.getElementById('accDisplay').textContent
  });
  localStorage.setItem('typingHistory', JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  const tbody = document.getElementById('historyTable');
  tbody.innerHTML = history.map(row => `
    <tr>
      <td>${row.mode}</td>
      <td><strong>${row.wpm} WPM</strong></td>
      <td>${row.kph}</td>
      <td>${row.acc}</td>
    </tr>
  `).join('');
}

function clearHistory() {
  history = [];
  localStorage.removeItem('typingHistory');
  renderHistory();
}
