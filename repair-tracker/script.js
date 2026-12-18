let tickets = JSON.parse(localStorage.getItem('repairTickets')) || [];

renderTickets();

// 1. Add a New Repair Ticket
function addTicket() {
  const customer = document.getElementById('customerName').value.trim();
  const phone = document.getElementById('customerPhone').value.trim();
  const model = document.getElementById('deviceModel').value.trim();
  const type = document.getElementById('issueType').value;
  const problem = document.getElementById('problemDesc').value.trim();
  const cost = Number(document.getElementById('repairCost').value) || 0;

  if (!customer || !model || !problem) {
    alert('Please enter Customer Name, Phone Model, and Problem Description.');
    return;
  }

  const newTicket = {
    id: 'RPR-' + Math.floor(1000 + Math.random() * 9000),
    customer,
    phone: phone || 'N/A',
    model,
    type,
    problem,
    cost,
    status: 'Pending',
    date: new Date().toLocaleDateString()
  };

  tickets.unshift(newTicket);
  clearForm();
  saveAndRender();
}

// 2. Update Ticket Status
function changeStatus(id, newStatus) {
  tickets = tickets.map(t => t.id === id ? { ...t, status: newStatus } : t);
  saveAndRender();
}

// 3. Delete Ticket
function deleteTicket(id) {
  if (confirm('Delete this repair ticket?')) {
    tickets = tickets.filter(t => t.id !== id);
    saveAndRender();
  }
}

// 4. Print Receipt for a Specific Customer
function printReceipt(id) {
  const ticket = tickets.find(t => t.id === id);
  if (!ticket) return;

  const receiptArea = document.getElementById('printReceipt');
  receiptArea.innerHTML = `
    <h2 style="text-align:center; margin:0;">MOBILE REPAIR RECEIPT</h2>
    <p style="text-align:center; font-size:12px;">Ticket ID: <strong>${ticket.id}</strong> | Date: ${ticket.date}</p>
    <hr>
    <p><strong>Customer:</strong> ${ticket.customer}</p>
    <p><strong>Phone:</strong> ${ticket.phone}</p>
    <p><strong>Device:</strong> ${ticket.model}</p>
    <p><strong>Category:</strong> ${ticket.type}</p>
    <p><strong>Issue:</strong> ${ticket.problem}</p>
    <p><strong>Status:</strong> ${ticket.status}</p>
    <hr>
    <h3 style="text-align:right;">Total: ${ticket.cost.toLocaleString()} ETB</h3>
    <p style="text-align:center; font-size:12px; margin-top:20px;">Thank you for choosing our service!</p>
  `;

  window.print();
}

// 5. Save & Render Table + Stats
function saveAndRender() {
  localStorage.setItem('repairTickets', JSON.stringify(tickets));
  renderTickets();
}

function renderTickets() {
  const filter = document.getElementById('statusFilter').value;
  const tbody = document.getElementById('ticketTable');
  tbody.innerHTML = '';

  const filtered = filter === 'All' ? tickets : tickets.filter(t => t.status === filter);

  filtered.forEach(t => {
    const tagClass = t.type === 'Hardware' ? 'tag-hw' : 'tag-sw';
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><strong>${t.id}</strong><br><small>${t.date}</small></td>
      <td>${t.customer}<br><small>${t.phone}</small></td>
      <td>
        <strong>${t.model}</strong> <span class="tag ${tagClass}">${t.type}</span><br>
        <small>${t.problem}</small>
      </td>
      <td>${t.cost.toLocaleString()} ETB</td>
      <td>
        <select onchange="changeStatus('${t.id}', this.value)">
          <option value="Pending" ${t.status === 'Pending' ? 'selected' : ''}>Pending</option>
          <option value="In Progress" ${t.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
          <option value="Completed" ${t.status === 'Completed' ? 'selected' : ''}>Completed</option>
        </select>
      </td>
      <td>
        <button class="btn-small btn-print" onclick="printReceipt('${t.id}')">Print</button>
        <button class="btn-small btn-del" onclick="deleteTicket('${t.id}')">X</button>
      </td>
    `;
    tbody.appendChild(row);
  });

  updateStats();
}

function updateStats() {
  document.getElementById('totalTickets').textContent = tickets.length;
  const activeCount = tickets.filter(t => t.status !== 'Completed').length;
  document.getElementById('pendingTickets').textContent = activeCount;

  const revenue = tickets
    .filter(t => t.status === 'Completed')
    .reduce((sum, t) => sum + t.cost, 0);
  document.getElementById('totalRevenue').textContent = revenue.toLocaleString() + ' ETB';
}

function clearForm() {
  document.getElementById('customerName').value = '';
  document.getElementById('customerPhone').value = '';
  document.getElementById('deviceModel').value = '';
  document.getElementById('problemDesc').value = '';
  document.getElementById('repairCost').value = '';
}
