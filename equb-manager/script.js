// Load saved data from browser storage or start fresh
let members = JSON.parse(localStorage.getItem('equbMembers')) || [];
let monthlyAmount = Number(localStorage.getItem('equbAmount')) || 3000;
let durationMonths = Number(localStorage.getItem('equbMonths')) || 5;

// Initialize inputs on page load
document.getElementById('amountInput').value = monthlyAmount;
document.getElementById('monthsInput').value = durationMonths;
renderApp();

// 1. Save Equb Rules
function saveSettings() {
  monthlyAmount = Number(document.getElementById('amountInput').value);
  durationMonths = Number(document.getElementById('monthsInput').value);
  localStorage.setItem('equbAmount', monthlyAmount);
  localStorage.setItem('equbMonths', durationMonths);
  renderApp();
}

// 2. Add a New Member
function addMember() {
  const nameInput = document.getElementById('memberName');
  const name = nameInput.value.trim();

  if (name === '') {
    alert('Please enter a member name.');
    return;
  }

  members.push({
    id: Date.now(),
    name: name,
    paid: false,
    hasWon: false
  });

  nameInput.value = '';
  saveAndRender();
}

// 3. Toggle Payment Status
function togglePaid(id) {
  members = members.map(m => m.id === id ? { ...m, paid: !m.paid } : m);
  saveAndRender();
}

// 4. Delete a Member
function deleteMember(id) {
  members = members.filter(m => m.id !== id);
  saveAndRender();
}

// 5. Pick a Random Winner from Eligible Paid Members
function pickWinner() {
  // Only members who paid and haven't won yet can win
  const eligible = members.filter(m => m.paid && !m.hasWon);

  if (eligible.length === 0) {
    document.getElementById('winnerDisplay').textContent =
      'No eligible members! Make sure members are marked Paid and have not won yet.';
    return;
  }

  const randomIndex = Math.floor(Math.random() * eligible.length);
  const winner = eligible[randomIndex];

  // Mark winner as having won
  members = members.map(m => m.id === winner.id ? { ...m, hasWon: true } : m);

  const totalPayout = members.length * monthlyAmount;
  document.getElementById('winnerDisplay').textContent =
    `🎉 Winner: ${winner.name} — Payout: ${totalPayout.toLocaleString()} ETB!`;

  saveAndRender();
}

// 6. Save to localStorage & Update Screen
function saveAndRender() {
  localStorage.setItem('equbMembers', JSON.stringify(members));
  renderApp();
}

function renderApp() {
  const tableBody = document.getElementById('memberTable');
  tableBody.innerHTML = '';

  members.forEach(member => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${member.name}</td>
      <td>
        <input type="checkbox" ${member.paid ? 'checked' : ''} onclick="togglePaid(${member.id})">
        <span class="${member.paid ? 'badge-yes' : 'badge-no'}">
          ${member.paid ? 'Paid' : 'Unpaid'}
        </span>
      </td>
      <td>${member.hasWon ? '🏆 Won' : 'Waiting'}</td>
      <td><button class="delete-btn" onclick="deleteMember(${member.id})">Remove</button></td>
    `;
    tableBody.appendChild(row);
  });

  const totalPool = members.length * monthlyAmount;
  document.getElementById('poolInfo').textContent =
    `Members: ${members.length} | Monthly Pool: ${totalPool.toLocaleString()} ETB | Cycle: ${durationMonths} Months`;
}
