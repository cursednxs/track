// ── LifeSync AI - App Logic ──

const App = {
  currentScreen: 'welcome',
  user: { name: 'Alex', email: '' },
  expenses: [
    { id: 1, name: 'Groceries', category: 'food', amount: -84.50, icon: '🛒', date: 'Today' },
    { id: 2, name: 'Omakase Dinner', category: 'food', amount: -126.00, icon: '🍣', date: 'Yesterday' },
    { id: 3, name: 'Uber Ride', category: 'transport', amount: -22.40, icon: '🚗', date: 'Yesterday' },
    { id: 4, name: 'Freelance Payment', category: 'income', amount: 1200.00, icon: '💰', date: 'Mar 20' },
    { id: 5, name: 'Gym Membership', category: 'health', amount: -49.99, icon: '💪', date: 'Mar 19' },
    { id: 6, name: 'Netflix', category: 'entertainment', amount: -15.99, icon: '🎬', date: 'Mar 18' },
  ],
  tasks: [
    { id: 1, name: 'Review Q3 Budget Plan', time: '9:00 AM', priority: 'high', done: false },
    { id: 2, name: 'Afternoon HIIT Session', time: '2:00 PM', priority: 'medium', done: false },
    { id: 3, name: 'Call with Design Team', time: '3:30 PM', priority: 'high', done: false },
    { id: 4, name: 'Grocery Shopping', time: '5:00 PM', priority: 'low', done: true },
    { id: 5, name: 'Read 30 mins', time: '8:00 PM', priority: 'low', done: false },
  ],
  routines: [
    { time: '6:00', period: 'AM', name: 'Morning Meditation', cat: 'Wellness' },
    { time: '7:00', period: 'AM', name: 'Cardio & Stretch', cat: 'Fitness' },
    { time: '8:30', period: 'AM', name: 'Deep Work Block', cat: 'Productivity' },
    { time: '12:00', period: 'PM', name: 'Healthy Lunch Break', cat: 'Nutrition' },
    { time: '2:00', period: 'PM', name: 'HIIT Training', cat: 'Fitness' },
    { time: '4:00', period: 'PM', name: 'Creative Projects', cat: 'Productivity' },
    { time: '6:30', period: 'PM', name: 'Evening Walk', cat: 'Wellness' },
    { time: '9:00', period: 'PM', name: 'Journal & Reflect', cat: 'Wellness' },
  ],
  chatMessages: [
    { role: 'ai', text: '✨ Syncing with your Wealth and Routine data...' },
    { role: 'ai', text: 'Good afternoon, Alex! I\'ve analyzed your schedule. I noticed a gap between 2:00 PM – 4:00 PM today. Would you like me to suggest a focus session or perhaps schedule your HIIT workout there?' },
  ],
  totalWealth: 14280.50,

  init() {
    this.renderAll();
    this.bindEvents();
    // Check localStorage for returning user
    if (localStorage.getItem('lifesync_user')) {
      this.navigateTo('dashboard');
    }
  },

  navigateTo(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(screenId);
    if (target) {
      target.classList.add('active');
      this.currentScreen = screenId;
    }
    // Update nav
    document.querySelectorAll('.nav-item').forEach(n => {
      n.classList.toggle('active', n.dataset.screen === screenId);
    });
  },

  handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-pass').value;
    if (email && pass) {
      localStorage.setItem('lifesync_user', email);
      this.user.email = email;
      this.navigateTo('dashboard');
    }
  },

  toggleTask(id) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.done = !task.done;
      this.renderDashboard();
      this.renderRoutine();
    }
  },

  addExpense(e) {
    e.preventDefault();
    const name = document.getElementById('exp-name').value;
    const amount = parseFloat(document.getElementById('exp-amount').value);
    const category = document.getElementById('exp-category').value;
    if (name && amount) {
      const icons = { food: '🍽️', transport: '🚗', shopping: '🛍️', health: '💊', entertainment: '🎮', other: '📦' };
      this.expenses.unshift({
        id: Date.now(), name, category, amount: -Math.abs(amount),
        icon: icons[category] || '📦', date: 'Just now'
      });
      this.totalWealth -= Math.abs(amount);
      this.renderExpense();
      e.target.reset();
    }
  },

  sendChat() {
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if (!msg) return;
    this.chatMessages.push({ role: 'user', text: msg });
    this.renderChat();
    input.value = '';
    // Simulate AI response
    setTimeout(() => {
      const responses = [
        `Great question! Based on your spending patterns, you've been averaging $42/day on food this month. Consider meal-prepping to save ~$180/month. 📊`,
        `I see you have "${this.tasks.find(t => !t.done)?.name || 'tasks'}" pending. Want me to break it into smaller steps?`,
        `Your Sync Score is 85% today — strong work! Completing your evening journal will push it to 92%. 🎯`,
        `Looking at your wealth trends, your savings rate improved by 8% compared to last month. Keep it up! 💰`,
        `I recommend scheduling a 25-min focus block now. Your productivity data shows peak performance in the next hour. ⚡`,
      ];
      this.chatMessages.push({ role: 'ai', text: responses[Math.floor(Math.random() * responses.length)] });
      this.renderChat();
    }, 1200);
  },

  getTimeStr() {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  },

  renderStatusBar() {
    return `<div class="status-bar"><span>${this.getTimeStr()}</span><div class="status-icons"><span>📶</span><span>🔋</span></div></div>`;
  },

  renderAll() {
    this.renderWelcome();
    this.renderDashboard();
    this.renderRoutine();
    this.renderExpense();
    this.renderAI();
    this.renderBottomNav();
  },

  renderWelcome() {
    const el = document.getElementById('welcome');
    el.innerHTML = `
      <div class="ambient-orb orb-1"></div>
      <div class="ambient-orb orb-2"></div>
      ${this.renderStatusBar()}
      <div class="welcome-content">
        <div class="welcome-hero fade-in">
          <div class="app-logo">⚡</div>
          <div class="version-badge">INTRODUCING V2.0</div>
          <h1 class="heading-serif">LifeSync <span class="text-gradient">AI</span></h1>
          <p class="tagline">Harmonize your digital life.</p>
          <p style="font-size:12px;color:var(--text-secondary);line-height:1.6;max-width:300px;margin:0 auto;">
            An AI-driven curator that intelligently balances your routine, wealth, and social connections.
          </p>
        </div>
        <form class="welcome-form fade-in fade-in-d2" onsubmit="App.handleLogin(event)">
          <div class="input-group">
            <label>Email Address</label>
            <input type="email" id="login-email" class="input-field" placeholder="alex@example.com" required>
          </div>
          <div class="input-group">
            <label>Password</label>
            <input type="password" id="login-pass" class="input-field" placeholder="••••••••" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;">Sign In to LifeSync</button>
          <div class="divider">or continue with</div>
          <div class="social-login">
            <button type="button" class="btn btn-social" onclick="App.navigateTo('dashboard')">G</button>
            <button type="button" class="btn btn-social" onclick="App.navigateTo('dashboard')">🍎</button>
            <button type="button" class="btn btn-social" onclick="App.navigateTo('dashboard')">𝕏</button>
          </div>
          <div class="welcome-footer">Don't have an account? <a href="#" onclick="App.navigateTo('dashboard')">Create one</a></div>
        </form>
      </div>`;
  },

  renderDashboard() {
    const el = document.getElementById('dashboard');
    const tasksLeft = this.tasks.filter(t => !t.done).length;
    const totalSpending = this.expenses.filter(e => e.amount < 0).reduce((a, b) => a + b.amount, 0);
    el.innerHTML = `
      <div class="ambient-orb orb-1"></div>
      ${this.renderStatusBar()}
      <div class="header-bar">
        <span class="app-name">LifeSync.AI</span>
        <button class="btn-icon" onclick="App.navigateTo('welcome');localStorage.removeItem('lifesync_user')">👤</button>
      </div>
      <div class="screen-content">
        <div class="dash-greeting fade-in">
          <p class="label">WELCOME BACK, ${this.user.name.toUpperCase()}</p>
          <h1 class="heading-serif">Your life, <em>synchronized.</em></h1>
        </div>
        <div class="stat-cards fade-in fade-in-d1">
          <div class="stat-card wealth glass">
            <span class="stat-icon">💰</span>
            <p class="stat-label">Total Spending</p>
            <p class="stat-value">$${Math.abs(totalSpending).toFixed(2)}</p>
            <p class="stat-sub">this month</p>
          </div>
          <div class="stat-card routine glass">
            <span class="stat-icon">⚡</span>
            <p class="stat-label">Tasks Left</p>
            <p class="stat-value">${tasksLeft} / ${this.tasks.length}</p>
            <p class="stat-sub">for today</p>
          </div>
        </div>
        <div class="ai-consult-card fade-in fade-in-d2">
          <span class="sparkle">✨</span>
          <h3>AI Consultation</h3>
          <p>Need to optimize your schedule or wealth goals? Let AI analyze your patterns.</p>
          <button class="btn" onclick="App.navigateTo('ai-assistant')">Start Consultation →</button>
        </div>
        <div class="section-header fade-in fade-in-d3">
          <h3>Priority Routine</h3>
          <a href="#" onclick="App.navigateTo('routine')">View all</a>
        </div>
        <div class="task-list fade-in fade-in-d3">
          ${this.tasks.map(t => `
            <div class="task-item glass">
              <div class="task-check ${t.done ? 'done' : ''}" onclick="App.toggleTask(${t.id})">${t.done ? '✓' : ''}</div>
              <div class="task-info">
                <p class="task-name" style="${t.done ? 'text-decoration:line-through;opacity:.5' : ''}">${t.name}</p>
                <p class="task-time">${t.time}</p>
              </div>
              <span class="task-priority ${t.priority}">${t.priority}</span>
            </div>`).join('')}
        </div>
      </div>`;
  },

  renderRoutine() {
    const el = document.getElementById('routine');
    const done = this.tasks.filter(t => t.done).length;
    const pct = Math.round((done / this.tasks.length) * 100) || 85;
    el.innerHTML = `
      <div class="ambient-orb orb-2"></div>
      ${this.renderStatusBar()}
      <div class="header-bar">
        <span class="app-name">LifeSync.AI</span>
        <h2 class="heading-serif">Daily Routine</h2>
        <button class="btn-icon">⚙️</button>
      </div>
      <div class="screen-content">
        <div class="sync-score-card fade-in">
          <div class="score-ring">
            <div class="inner">
              <span class="pct">${pct}%</span>
              <span class="pct-label">OPTIMIZED</span>
            </div>
          </div>
          <h3>Sync Score</h3>
          <p>Your routine is well-optimized today ⚡</p>
        </div>
        <div class="section-header fade-in fade-in-d1">
          <h3>Current Flow</h3>
          <a href="#">Edit</a>
        </div>
        <div class="flow-list fade-in fade-in-d2">
          ${this.routines.map(r => `
            <div class="flow-item glass">
              <div class="flow-time-block">
                <p class="ft">${r.time}</p>
                <p class="fp">${r.period}</p>
              </div>
              <div class="flow-divider"></div>
              <div class="flow-info">
                <p class="flow-name">${r.name}</p>
                <p class="flow-cat">${r.cat}</p>
              </div>
            </div>`).join('')}
        </div>
        <button class="btn btn-primary log-routine-btn fade-in fade-in-d3" style="width:calc(100% - 40px)">
          + Log Routine
        </button>
      </div>`;
  },

  renderExpense() {
    const el = document.getElementById('expense');
    el.innerHTML = `
      <div class="ambient-orb orb-1"></div>
      ${this.renderStatusBar()}
      <div class="header-bar">
        <span class="app-name">LifeSync.AI</span>
        <h2 class="heading-serif">Expense Tracker</h2>
        <button class="btn-icon">📊</button>
      </div>
      <div class="screen-content">
        <div class="wealth-hero fade-in">
          <span class="wh-bg">💎</span>
          <p class="wh-label">Total Wealth Balance</p>
          <p class="wh-amount">$${this.totalWealth.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
          <div class="wh-trend">↗ +12.4% since last month</div>
        </div>
        <div class="quick-entry glass-strong fade-in fade-in-d1">
          <h3>Quick Entry</h3>
          <form class="quick-entry-form" onsubmit="App.addExpense(event)">
            <div class="input-group">
              <label>Expense Name</label>
              <input id="exp-name" class="input-field" placeholder="Lunch, Coffee, etc." required>
            </div>
            <div class="quick-entry-row">
              <div class="input-group">
                <label>Amount ($)</label>
                <input id="exp-amount" type="number" step="0.01" class="input-field" placeholder="0.00" required>
              </div>
              <div class="input-group">
                <label>Category</label>
                <select id="exp-category" class="select-field">
                  <option value="food">🍽️ Food</option>
                  <option value="transport">🚗 Transport</option>
                  <option value="shopping">🛍️ Shopping</option>
                  <option value="health">💊 Health</option>
                  <option value="entertainment">🎮 Entertainment</option>
                  <option value="other">📦 Other</option>
                </select>
              </div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">+ Add Expense</button>
          </form>
        </div>
        <div class="section-header fade-in fade-in-d2">
          <h3>Activity Ledger</h3>
          <a href="#">Filter</a>
        </div>
        <div class="ledger-list fade-in fade-in-d3">
          ${this.expenses.map(exp => {
            const catClass = exp.category === 'income' ? 'shopping' : exp.category;
            return `
            <div class="ledger-item glass">
              <div class="ledger-icon ${catClass}">${exp.icon}</div>
              <div class="ledger-info">
                <p class="ledger-name">${exp.name}</p>
                <p class="ledger-cat">${exp.date}</p>
              </div>
              <span class="ledger-amount ${exp.amount < 0 ? 'expense' : 'income'}">
                ${exp.amount < 0 ? '-' : '+'}$${Math.abs(exp.amount).toFixed(2)}
              </span>
            </div>`;
          }).join('')}
        </div>
      </div>`;
  },

  renderAI() {
    const el = document.getElementById('ai-assistant');
    el.innerHTML = `
      <div class="ambient-orb orb-2"></div>
      ${this.renderStatusBar()}
      <div class="header-bar">
        <span class="app-name">LifeSync.AI</span>
        <button class="btn-icon">⚙️</button>
      </div>
      <div class="ai-header fade-in">
        <h1 class="heading-serif">AI Personal <span class="text-gradient">Assistant</span></h1>
        <p>Powered by Gemini · Synced with your data</p>
      </div>
      <div class="chat-area" id="chat-area">
        ${this.chatMessages.map(m => `
          <div class="chat-bubble ${m.role}">
            ${m.role === 'ai' ? '<p class="ai-label">LIFESYNC AI</p>' : ''}
            <p>${m.text}</p>
          </div>`).join('')}
      </div>
      <div class="chat-input-bar">
        <input id="chat-input" class="input-field" placeholder="Ask about your routine, wealth..." 
          onkeydown="if(event.key==='Enter')App.sendChat()" style="border-radius:24px;padding:12px 18px;">
        <button class="chat-send-btn" onclick="App.sendChat()">➤</button>
      </div>`;
    // Scroll to bottom
    setTimeout(() => {
      const chatArea = document.getElementById('chat-area');
      if (chatArea) chatArea.scrollTop = chatArea.scrollHeight;
    }, 100);
  },

  renderBottomNav() {
    const nav = document.getElementById('bottom-nav');
    nav.innerHTML = `
      <button class="nav-item" data-screen="dashboard" onclick="App.navigateTo('dashboard')">
        <span class="nav-icon">🏠</span><span>Home</span>
      </button>
      <button class="nav-item" data-screen="routine" onclick="App.navigateTo('routine')">
        <span class="nav-icon">📋</span><span>Routine</span>
      </button>
      <button class="nav-item" data-screen="expense" onclick="App.navigateTo('expense')">
        <span class="nav-icon">💰</span><span>Wealth</span>
      </button>
      <button class="nav-item" data-screen="ai-assistant" onclick="App.navigateTo('ai-assistant')">
        <span class="nav-icon">🤖</span><span>AI Chat</span>
      </button>`;
  },

  renderChat() {
    const chatArea = document.getElementById('chat-area');
    if (!chatArea) return;
    chatArea.innerHTML = this.chatMessages.map(m => `
      <div class="chat-bubble ${m.role}">
        ${m.role === 'ai' ? '<p class="ai-label">LIFESYNC AI</p>' : ''}
        <p>${m.text}</p>
      </div>`).join('');
    chatArea.scrollTop = chatArea.scrollHeight;
  },

  bindEvents() {
    // Update time every minute
    setInterval(() => {
      document.querySelectorAll('.status-bar span:first-child').forEach(el => {
        el.textContent = this.getTimeStr();
      });
    }, 60000);
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
