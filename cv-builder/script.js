const fieldIds = ['inName', 'inRole', 'inPhone', 'inEmail', 'inLoc', 'inWeb', 'inSummary', 'inExp', 'inProj', 'inSkills', 'inEdu', 'inLang'];

const starterData = {
  inName: 'Tadesse Demilew',
  inRole: 'Computer Science Student & Data Operations Specialist',
  inPhone: '+251 900 000 000',
  inEmail: 'tadesse@example.com',
  inLoc: 'Finote Selam, Ethiopia',
  inWeb: 'github.com',
  inSummary: 'Detail-oriented Computer Science student and Data Encoder combining high-speed administrative accuracy with practical web development (HTML, CSS, JavaScript) and mobile hardware/software diagnostics.',
  inExp: 'Data Encoder | Finote Selam Post Office | Present | Encoded and verified daily operational records with high accuracy; Organized digital archives for rapid document retrieval.\nMobile Repair Technician | Freelance | Ongoing | Performed hardware repairs including charging ports, screens, and batteries; Executed software flashing, FRP unlocks, and system optimization.',
  inProj: 'Equb Group & Payout Manager | HTML5, CSS3, JavaScript | Built a financial rotation web app with browser storage persistence; Engineered an automated winner draw filter for paid members.\nMobile Repair Ticket Tracker | HTML5, CSS3, JavaScript | Designed a service queue dashboard with revenue analytics and print-formatted customer receipts.',
  inSkills: 'Data Encoding & Accuracy:95, HTML5 & CSS3:90, JavaScript (ES6+):85, MS Office Suite:92, Mobile Hardware/Software:88, Git & GitHub:80',
  inEdu: 'BSc in Computer Science | University | In Progress',
  inLang: 'Amharic (Native), English (Fluent)'
};

let mediaStream = null;

window.onload = function () {
  const saved = JSON.parse(localStorage.getItem('cleanCvData')) || starterData;
  fieldIds.forEach(id => {
    document.getElementById(id).value = saved[id] || '';
  });

  const savedTheme = JSON.parse(localStorage.getItem('cleanCvTheme'));
  if (savedTheme) setTheme(savedTheme.p, savedTheme.a, savedTheme.l);

  const savedPhoto = localStorage.getItem('cleanCvPhoto');
  if (savedPhoto) displayPhoto(savedPhoto);

  updatePreview();
};

function setTheme(p, a, l) {
  document.documentElement.style.setProperty('--primary', p);
  document.documentElement.style.setProperty('--accent', a);
  document.documentElement.style.setProperty('--light', l);
  localStorage.setItem('cleanCvTheme', JSON.stringify({ p, a, l }));
}

function handleFileUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    localStorage.setItem('cleanCvPhoto', e.target.result);
    displayPhoto(e.target.result);
  };
  reader.readAsDataURL(file);
}

async function toggleCamera() {
  const box = document.getElementById('camBox');
  const video = document.getElementById('camVideo');
  if (box.style.display === 'none') {
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      video.srcObject = mediaStream;
      box.style.display = 'block';
    } catch (err) {
      alert('Camera not available or permission denied. Use "Upload Photo" instead.');
    }
  } else {
    stopCamera();
  }
}

function takeSnapshot() {
  const video = document.getElementById('camVideo');
  const canvas = document.getElementById('camCanvas');
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext('2d').drawImage(video, 0, 0);
  const imgUrl = canvas.toDataURL('image/png');
  localStorage.setItem('cleanCvPhoto', imgUrl);
  displayPhoto(imgUrl);
  stopCamera();
}

function stopCamera() {
  if (mediaStream) {
    mediaStream.getTracks().forEach(track => track.stop());
    mediaStream = null;
  }
  document.getElementById('camBox').style.display = 'none';
}

function displayPhoto(src) {
  const img = document.getElementById('outImg');
  img.src = src;
  img.style.display = 'block';
  document.getElementById('outInitials').style.display = 'none';
}

function removePhoto() {
  localStorage.removeItem('cleanCvPhoto');
  document.getElementById('outImg').style.display = 'none';
  document.getElementById('outInitials').style.display = 'block';
  document.getElementById('inFile').value = '';
}

function updatePreview() {
  const data = {};
  fieldIds.forEach(id => {
    data[id] = document.getElementById(id).value;
  });
  localStorage.setItem('cleanCvData', JSON.stringify(data));

  const fullName = data.inName || 'Your Name';
  document.getElementById('outName').textContent = fullName;
  document.getElementById('outRole').textContent = data.inRole || 'Professional Title';

  const initials = fullName.split(' ').filter(Boolean).map(w => w[0]).join('').substring(0, 2).toUpperCase();
  document.getElementById('outInitials').textContent = initials || 'CV';

  const contacts = [
    data.inPhone ? '📞 ' + data.inPhone : '',
    data.inEmail ? '✉️ ' + data.inEmail : '',
    data.inLoc ? '📍 ' + data.inLoc : '',
    data.inWeb ? '🔗 ' + data.inWeb : ''
  ].filter(Boolean);
  document.getElementById('outContacts').innerHTML = contacts.map(c => `<span class="contact-tag">${c}</span>`).join('');

  document.getElementById('outSummary').textContent = data.inSummary;

  renderSection('inExp', 'outExp');
  renderSection('inProj', 'outProj');

  const skillsHtml = data.inSkills.split(',').map(s => s.trim()).filter(Boolean).map(item => {
    const parts = item.split(':');
    const name = parts[0].trim();
    const pct = Math.min(100, Math.max(20, Number(parts[1]) || 85));
    return `
      <div class="skill-row">
        <div class="skill-top"><span>${name}</span><span>${pct}%</span></div>
        <div class="bar-bg"><div class="bar-fill" style="width:${pct}%"></div></div>
      </div>`;
  }).join('');
  document.getElementById('outSkills').innerHTML = skillsHtml;

  const eduHtml = data.inEdu.split('\n').filter(l => l.trim()).map(line => {
    const parts = line.split('|').map(x => x.trim());
    return `
      <div class="edu-box">
        <div class="edu-title">${parts[0] || ''}</div>
        <div class="edu-org">${parts[1] || ''}</div>
        <div class="edu-year">${parts[2] || ''}</div>
      </div>`;
  }).join('');
  document.getElementById('outEdu').innerHTML = eduHtml;

  const langHtml = data.inLang.split(',').map(l => l.trim()).filter(Boolean)
    .map(l => `<span class="lang-tag">${l}</span>`).join('');
  document.getElementById('outLang').innerHTML = langHtml;
}

function renderSection(inputId, outputId) {
  const lines = document.getElementById(inputId).value.split('\n').filter(l => l.trim());
  const html = lines.map(line => {
    const parts = line.split('|').map(p => p.trim());
    if (parts.length >= 4) {
      const bullets = parts[3].split(';').map(b => b.trim()).filter(Boolean);
      return `
        <div class="item-block">
          <div class="item-top"><span class="item-title">${parts[0]}</span><span class="item-date">${parts[2]}</span></div>
          <div class="item-sub">${parts[1]}</div>
          <ul class="item-list">${bullets.map(b => `<li>${b}</li>`).join('')}</ul>
        </div>`;
    } else if (parts.length === 3) {
      const bullets = parts[2].split(';').map(b => b.trim()).filter(Boolean);
      return `
        <div class="item-block">
          <div class="item-top"><span class="item-title">${parts[0]}</span></div>
          <div class="item-sub">${parts[1]}</div>
          <ul class="item-list">${bullets.map(b => `<li>${b}</li>`).join('')}</ul>
        </div>`;
    }
    return `<p>${line}</p>`;
  }).join('');
  document.getElementById(outputId).innerHTML = html;
}

function resetCV() {
  if (confirm('Clear all fields and start fresh?')) {
    fieldIds.forEach(id => document.getElementById(id).value = '');
    removePhoto();
    localStorage.removeItem('cleanCvData');
    updatePreview();
  }
}
