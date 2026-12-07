"use strict";

(function () {
  const EMPTY_DATA = { tradeIdeas: [], executions: [], accounts: [], payouts: [], notes: [], psychology: [], expenses: [], expenseCategories: [] };
  const NAV_ITEMS = [
    ["Dashboard", "grid"],
    ["Account Manager", "accounts"],
    ["Ewaluacje", "report"],
    ["Trade Journal", "journal"],
    ["Trading Calendar", "calendar"],
    ["Psychology & Discipline", "mind"],
    ["Payout Manager", "payout"],
    ["Trading Expenses", "payout"],
    ["Personal Expenses", "notes"],
    ["Economic Calendar", "event"],
    ["Reports", "report"],
    ["Trading Notes", "notes"],
    ["Search & Filters", "search"],
    ["Settings", "settings"]
  ];
  const STATUS_LABELS = { active: "Aktywne", payout: "Wypłata", paused: "Zawieszone", closed: "Zamknięte" };
  const ACCOUNT_TYPES = { funded: "Funded", evaluation: "Ewaluacja" };
  const STATUS_CLASSES = { active: "active", payout: "payout", paused: "paused", closed: "closed" };
  const EVALUATION_PHASES = { phase1: "Etap 1", phase2: "Etap 2" };
  const EVALUATION_STATUS_LABELS = { in_progress: "W trakcie", passed: "Zaliczone", failed: "Nie zaliczone" };
  const ICONS = {
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>',
    accounts: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="9" cy="8" r="3.5"/><path d="M2.8 20c.4-3.5 2.5-5.3 6.2-5.3s5.8 1.8 6.2 5.3"/><path d="M16 5.3a3.3 3.3 0 0 1 0 6.4M17 15c2.4.4 3.7 2 4.1 4.6"/></svg>',
    journal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 3.5h12a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19V5A1.5 1.5 0 0 1 6 3.5Z"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M7.5 3v4M16.5 3v4M3.5 9.5h17M8 13h.1M12 13h.1M16 13h.1M8 17h.1M12 17h.1"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 19.5V4.5M4 19.5h16"/><path d="m7 15 4-4 3 2 5-6"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 20 6v5.5c0 4.7-3.3 7.8-8 9.5-4.7-1.7-8-4.8-8-9.5V6l8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></svg>',
    mind: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 20v-6"/><path d="M12 14c-4.9 0-7.5-2.6-7.5-6.2A4.3 4.3 0 0 1 9 3.5c1.4 0 2.4.7 3 1.6.6-.9 1.6-1.6 3-1.6a4.3 4.3 0 0 1 4.5 4.3c0 3.6-2.6 6.2-7.5 6.2Z"/><path d="M8 8.5c1 .2 1.8.8 2.2 1.7M16 8.5c-1 .2-1.8.8-2.2 1.7"/></svg>',
    payout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M8 14h3M16.5 14h.1"/></svg>',
    event: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2M8 2.5h8"/></svg>',
    media: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m4 17 5-5 4 4 3-3 4 4"/></svg>',
    report: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 3.5h8l4 4V20a.5.5 0 0 1-.5.5h-11A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1-1.5Z"/><path d="M14 3.5V8h4M8 12h7M8 16h7"/></svg>',
    notes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 4.5h14A1.5 1.5 0 0 1 20.5 6v12a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18V6A1.5 1.5 0 0 1 5 4.5Z"/><path d="M7.5 8.5h9M7.5 12h9M7.5 15.5h5"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.5 2.6-1.8-.6a8 8 0 0 1-1.5.9l-.3 1.9h-3l-.3-1.9a8 8 0 0 1-1.5-.9l-1.8.6-1.5-2.6 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.5-2.6 1.8.6a8 8 0 0 1 1.5-.9l.3-1.9h3l.3 1.9a8 8 0 0 1 1.5.9l1.8-.6 1.5 2.6-1.4 1.1a7 7 0 0 1 0 1.7Z" transform="translate(-1.5 -1.5) scale(1.12)"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    searchSmall: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 8.5h18C21 16 18 16 18 9ZM10 21h4"/></svg>'
  };

  function freshData() { return { tradeIdeas: [], executions: [], accounts: [], payouts: [], notes: [], psychology: [], expenses: [], expenseCategories: [] }; }
  function normalizeWorkspaceData(value) {
    let source = value;
    if (typeof source === "string") {
      try { source = JSON.parse(source); } catch (error) { source = null; }
    }
    source = source && typeof source === "object" ? source : {};
    return {
      tradeIdeas: Array.isArray(source.tradeIdeas) ? source.tradeIdeas : [],
      executions: Array.isArray(source.executions) ? source.executions : [],
      accounts: Array.isArray(source.accounts) ? source.accounts : [],
      payouts: Array.isArray(source.payouts) ? source.payouts : [],
      notes: Array.isArray(source.notes) ? source.notes : [],
      psychology: Array.isArray(source.psychology) ? source.psychology : [],
      expenses: Array.isArray(source.expenses) ? source.expenses : [],
      expenseCategories: Array.isArray(source.expenseCategories) ? source.expenseCategories : []
    };
  }
  const COLLECTION_KEYS = ["tradeIdeas", "executions", "accounts", "payouts", "notes", "psychology", "expenses", "expenseCategories"];
  let cloudWorkspaceExists = false;
  let currentUser = null;
  let data = freshData();
  let currentPage = "Dashboard";
  let activityTab = "trades";
  let currentRecord = null;
  let currentRecordType = null;
  let currentRecordParentId = null;
  let currentRecordScope = null;
  let chartPoints = [];
  let pendingImages = [];
  let pendingExpenseFiles = [];
  let expenseFilesBusy = false;
  const expenseFilterValues = { trading: "all", personal: "all" };
  let expandedTradeId = null;
  let calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  let selectedCalendarDay = dateKey(new Date());
  let ecoWidgetKey = "";
  let economicCurrencies = ["USD", "EUR"];
  let economicImpacts = ["-1", "0", "1"];
  let toastTimer = null;
  let firmFilterValue = "all";

  const contentRoot = document.getElementById("contentRoot");
  const dashboardMarkup = contentRoot.innerHTML;
  const periodSelect = document.getElementById("periodSelect");
  const sidebar = document.getElementById("sidebar");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const recordForm = document.getElementById("recordForm");
  const authGate = document.getElementById("authGate");
  const authForm = document.getElementById("authForm");
  const appShell = document.getElementById("appShell");

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }
  function makeId(prefix) {
    const uuid = window.crypto && typeof window.crypto.randomUUID === "function" ? window.crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
    return prefix + "_" + uuid;
  }
  function countRecords(source) {
    return COLLECTION_KEYS.reduce(function (sum, key) { return sum + source[key].length; }, 0);
  }
  function buildDataChanges(previous, next) {
    const upserts = [];
    const deletes = [];
    COLLECTION_KEYS.forEach(function (collection) {
      const oldRows = Array.isArray(previous[collection]) ? previous[collection] : [];
      const newRows = Array.isArray(next[collection]) ? next[collection] : [];
      const oldById = new Map(oldRows.map(function (record, position) { return [String(record.id), { record: record, position: position }]; }));
      const newIds = new Set();
      newRows.forEach(function (record, position) {
        const id = String(record.id || "");
        if (!id) throw new Error("Nie można zapisać rekordu bez identyfikatora.");
        newIds.add(id);
        const old = oldById.get(id);
        if (!old || old.position !== position || JSON.stringify(old.record) !== JSON.stringify(record)) {
          upserts.push({ collection: collection, record: record, position: position });
        }
      });
      oldRows.forEach(function (record) {
        const id = String(record.id || "");
        if (id && !newIds.has(id)) deletes.push({ collection: collection, id: id });
      });
    });
    return { upserts: upserts, deletes: deletes };
  }
  async function saveData(previous) {
    try {
      if (!currentUser) throw new Error("Nie zalogowano użytkownika.");
      const changes = buildDataChanges(previous, data);
      if (!changes.upserts.length && !changes.deletes.length) return true;
      const response = await fetch("/api/data", {
        method: "PUT",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(changes)
      });
      const result = await response.json().catch(function () { return {}; });
      if (!response.ok) throw new Error(result.error || "Nie udało się zapisać zmian.");
      cloudWorkspaceExists = countRecords(data) > 0;
      return true;
    } catch (error) {
      const detail = error && /za duże|brakuje listy zmian|bez identyfikatora/i.test(error.message || "") ? error.message : "Nie udało się zapisać danych w bazie SQLite. Sprawdź połączenie i spróbuj ponownie.";
      showToast(detail, true);
      return false;
    }
  }
  function setAuthMessage(message, isError) {
    const node = document.getElementById("authMessage");
    node.textContent = message || "";
    node.classList.toggle("error", Boolean(isError));
  }
  function setAuthBusy(busy) {
    authForm.querySelectorAll("button, input").forEach(function (element) { element.disabled = busy; });
  }
  function setAuthUnavailable(message) {
    const notice = document.getElementById("authSetupNotice");
    notice.textContent = message;
    notice.hidden = false;
    setAuthBusy(true);
  }
  async function loadCloudWorkspace() {
    const response = await fetch("/api/data", { credentials: "same-origin", headers: { Accept: "application/json" }, cache: "no-store" });
    const result = await response.json().catch(function () { return {}; });
    if (!response.ok) {
      setAuthMessage(result.error || "Nie udało się wczytać danych z bazy SQLite.", true);
      return false;
    }
    currentUser = result.username || "właściciel";
    data = normalizeWorkspaceData(result.data || EMPTY_DATA);
    cloudWorkspaceExists = countRecords(data) > 0;
    document.getElementById("profileName").textContent = "Moje konto";
    document.getElementById("profileEmail").textContent = currentUser;
    authGate.hidden = true;
    appShell.hidden = false;
    document.getElementById("todayLabel").textContent = todayString();
    renderNavigation();
    renderDashboard();
    return true;
  }
  async function initializeCloudApp() {
    try {
      setAuthMessage("Sprawdzam połączenie z bazą…", false);
      const response = await fetch("/api/auth", { credentials: "same-origin", headers: { Accept: "application/json" }, cache: "no-store" });
      const result = await response.json().catch(function () { return {}; });
      if (response.status === 503) {
        setAuthUnavailable(result.error || "Uzupełnij konfigurację SQLite/Turso i dane logowania w ustawieniach wdrożenia.");
        return;
      }
      if (!response.ok) throw new Error(result.error || "Nie udało się połączyć z aplikacją.");
      if (result.authenticated) await loadCloudWorkspace();
      else setAuthMessage("Wpisz login i hasło.", false);
    } catch (error) {
      setAuthUnavailable("Nie można połączyć się z API. Uruchom aplikację przez Vercel albo `vercel dev` i skonfiguruj bazę SQLite.");
    }
  }
  async function signIn(event) {
    event.preventDefault();
    setAuthBusy(true);
    setAuthMessage("Logowanie…", false);
    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          username: document.getElementById("authUsername").value.trim(),
          password: document.getElementById("authPassword").value
        })
      });
      const result = await response.json().catch(function () { return {}; });
      if (!response.ok) throw new Error(result.error || "Nie udało się zalogować.");
      if (!await loadCloudWorkspace()) return;
      setAuthMessage("", false);
    } catch (error) {
      setAuthMessage(error && error.message ? error.message : "Nie udało się zalogować.", true);
    } finally {
      setAuthBusy(false);
    }
  }
  async function signOut() {
    try {
      await fetch("/api/auth", { method: "DELETE", credentials: "same-origin", headers: { Accept: "application/json" } });
    } finally {
      currentUser = null;
      cloudWorkspaceExists = false;
      data = freshData();
      appShell.hidden = true;
      authGate.hidden = false;
      document.getElementById("authUsername").value = "";
      document.getElementById("authPassword").value = "";
      setAuthMessage("Wylogowano.", false);
    }
  }
  function snapshotData() {
    return JSON.parse(JSON.stringify(data));
  }
  async function persistOrRestore(snapshot) {
    if (await saveData(snapshot)) return true;
    data = snapshot;
    return false;
  }
  function fmtMoney(value, compact) {
    const amount = Number(value) || 0;
    if (compact && Math.abs(amount) >= 1000) {
      const scaled = amount / 1000;
      return (amount < 0 ? "-$" : "$") + Math.abs(scaled).toLocaleString("en-US", { maximumFractionDigits: 1 }) + "k";
    }
    if (Math.abs(amount) < 0.005) return "$0";
    return (amount < 0 ? "-$" : "$") + Math.abs(amount).toLocaleString("en-US", { minimumFractionDigits: Math.abs(amount) % 1 ? 2 : 0, maximumFractionDigits: 2 });
  }
  function fmtMoneyExact(value) {
    const amount = Number(value) || 0;
    if (Math.abs(amount) < 0.005) return "$0.00";
    return (amount < 0 ? "-$" : "$") + Math.abs(amount).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function fmtTradePrice(value) {
    if (value == null || value === "") return "—";
    const amount = Number(value);
    return Number.isFinite(amount) ? amount.toLocaleString("en-US", { maximumFractionDigits: 5 }) : "—";
  }
  function isWeekendDate(date) {
    return date instanceof Date && !Number.isNaN(date.getTime()) && (date.getDay() === 0 || date.getDay() === 6);
  }
  function fmtDate(date, withTime) {
    if (date == null || date === "") return "—";
    const value = new Date(date);
    if (Number.isNaN(value.getTime())) return "—";
    return new Intl.DateTimeFormat("pl-PL", withTime ? { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" } : { day: "2-digit", month: "short", year: "numeric" }).format(value);
  }
  function localDateTimeValue(date) {
    const value = date || new Date();
    const local = new Date(value.getTime() - value.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 16);
  }
  function weekdaySafeDate(value) {
    const date = value ? new Date(value) : new Date();
    if (Number.isNaN(date.getTime())) return weekdaySafeDate(new Date());
    while (isWeekendDate(date)) date.setDate(date.getDate() - 1);
    return date;
  }
  function accountCountForFirm(firmName) {
    const key = String(firmName || "").trim().toLowerCase();
    if (!key) return 0;
    return data.accounts.filter(function (account) {
      return String(account.firmName || "").trim().toLowerCase() === key && account.status !== "closed";
    }).length;
  }
  function portfolioPnl(execution) {
    if (Object.prototype.hasOwnProperty.call(execution, "accountId")) return Number(execution.pnlPerAccount) || 0;
    return (Number(execution.pnlPerAccount) || 0) * (Number(execution.accountCountAtExecution) || 0);
  }
  function executionFirmName(execution) {
    const account = execution.accountId ? data.accounts.find(function (item) { return item.id === execution.accountId; }) : null;
    return execution.firmNameAtExecution || execution.firmName || (account && account.firmName) || "";
  }
  function executionAccountLabel(execution) {
    const account = execution.accountId ? data.accounts.find(function (item) { return item.id === execution.accountId; }) : null;
    return execution.accountLabelAtExecution || (account && account.label) || "";
  }
  function executionsForIdea(ideaId) {
    return data.executions.filter(function (execution) { return execution.ideaId === ideaId; });
  }
  function ideaPortfolioPnl(ideaId) {
    return totalPnl(executionsForIdea(ideaId));
  }
  function accountEvaluationPnl(account) {
    const start = account.evaluationStageStartedAt ? new Date(account.evaluationStageStartedAt).getTime() : 0;
    return data.executions.filter(function (execution) {
      if (execution.accountId !== account.id) return false;
      const date = new Date(execution.date).getTime();
      const currentStageDate = !start || date >= start;
      const isAccountLinked = Object.prototype.hasOwnProperty.call(execution, "accountId");
      return currentStageDate && isAccountLinked;
    }).reduce(function (sum, execution) { return sum + portfolioPnl(execution); }, 0);
  }
  function tradeIdeasInPeriod() {
    return visibleTradeIdeas(filteredExecutions());
  }
  function totalPnl(executions) {
    return executions.reduce(function (sum, item) { return sum + portfolioPnl(item); }, 0);
  }
  function allFirms() {
    const firmSet = new Set();
    data.accounts.concat(data.executions, data.payouts).forEach(function (item) {
      const name = String(item.accountId !== undefined ? executionFirmName(item) : item.firmName || "").trim();
      if (name) firmSet.add(name);
    });
    return Array.from(firmSet).sort(function (a, b) { return a.localeCompare(b); });
  }
  function selectedFirm() {
    return firmFilterValue;
  }
  function firmMatches(item, firm) {
    const firmName = item && Object.prototype.hasOwnProperty.call(item, "pnlPerAccount") ? executionFirmName(item) : String(item.firmName || "");
    return firm === "all" || firmName === firm;
  }
  function uniqueFirmsForIdea(ideaId) {
    const names = new Set(executionsForIdea(ideaId).map(executionFirmName).filter(Boolean));
    return Array.from(names).sort(function (a, b) { return a.localeCompare(b); });
  }
  function ideaDate(idea) {
    const executions = executionsForIdea(idea.id).slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
    return executions.length ? executions[0].date : idea.createdAt;
  }
  function visibleTradeIdeas(executions) {
    const ids = new Set(executions.map(function (execution) { return execution.ideaId; }));
    return data.tradeIdeas.filter(function (idea) { return ids.has(idea.id); }).sort(function (a, b) { return new Date(ideaDate(b)) - new Date(ideaDate(a)); });
  }
  function periodDays() {
    const value = periodSelect.value;
    return value === "all" ? "all" : Number(value) || 30;
  }
  function cutoffForPeriod(days) {
    if (days === "all") return null;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days + 1);
    cutoff.setHours(0, 0, 0, 0);
    return cutoff;
  }
  function inPeriod(item, days) {
    if (days === "all") return true;
    const date = new Date(item.date);
    return !Number.isNaN(date.getTime()) && date >= cutoffForPeriod(days);
  }
  function filteredExecutions() {
    const firm = selectedFirm();
    const days = periodDays();
    return data.executions.filter(function (item) { return firmMatches(item, firm) && inPeriod(item, days); });
  }
  function getExecutionIdea(execution) {
    return data.tradeIdeas.find(function (idea) { return idea.id === execution.ideaId; }) || {};
  }
  function todayString() {
    const text = new Intl.DateTimeFormat("pl-PL", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date());
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
  function showToast(message, isError) {
    const region = document.getElementById("toastRegion");
    region.innerHTML = '<div class="toast' + (isError ? " error" : "") + '">' + escapeHtml(message) + "</div>";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { region.innerHTML = ""; }, 3400);
  }

  function renderNavigation() {
    const nav = document.getElementById("primaryNav");
    nav.innerHTML = NAV_ITEMS.map(function (item) {
      return '<button class="nav-item' + (item[0] === currentPage ? " active" : "") + '" type="button" data-nav="' + escapeHtml(item[0]) + '">' + ICONS[item[1]] + "<span>" + escapeHtml(item[0]) + "</span></button>";
    }).join("");
    document.querySelectorAll(".top-icon").forEach(function (button) {
      button.innerHTML = button.classList.contains("search-button") ? ICONS.searchSmall : ICONS.bell;
    });
    document.getElementById("menuButton").innerHTML = ICONS.menu;
    document.getElementById("sidebarClose").innerHTML = ICONS.close;
    document.getElementById("modalClose").innerHTML = ICONS.close;
    document.getElementById("breadcrumbCurrent").textContent = currentPage;
  }
  function populateFirmSelect() {
    const select = document.getElementById("firmSelect");
    if (!select) return;
    const firms = allFirms();
    select.innerHTML = '<option value="all">Wszystkie prop firmy</option>' + firms.map(function (firm) {
      return '<option value="' + escapeHtml(firm) + '">' + escapeHtml(firm) + "</option>";
    }).join("");
    if (!firms.includes(firmFilterValue)) firmFilterValue = "all";
    select.value = firmFilterValue;
  }
  function renderDashboard() {
    currentPage = "Dashboard";
    document.querySelector(".period-control").classList.remove("is-hidden");
    contentRoot.innerHTML = dashboardMarkup;
    renderNavigation();
    populateFirmSelect();
    document.getElementById("todayLabel").textContent = todayString();
    renderKpis();
    renderEquity();
    renderDaily();
    renderFirmPerformance();
    renderAccounts();
    renderActivity();
    document.querySelectorAll(".chart-range").forEach(function (button) {
      const target = button.dataset.range === "all" ? "all" : Number(button.dataset.range);
      button.classList.toggle("selected", target === periodDays());
    });
  }
  function kpiCard(label, value, hint, icon, tone, valueClass) {
    return '<article class="kpi-card"><div class="kpi-top"><span class="kpi-label">' + label + '</span><span class="kpi-icon ' + tone + '">' + icon + '</span></div><div class="kpi-value-row"><strong class="kpi-value ' + (valueClass || "") + '">' + value + '</strong></div><div class="kpi-hint">' + hint + "</div></article>";
  }
  function renderKpis() {
    const executions = filteredExecutions();
    const ideas = visibleTradeIdeas(executions);
    const firm = selectedFirm();
    const accounts = data.accounts.filter(function (item) { return firmMatches(item, firm); });
    const payouts = data.payouts.filter(function (item) { return firmMatches(item, firm) && inPeriod(item, periodDays()); });
    const pnl = totalPnl(executions);
    const ideaResults = ideas.map(function (idea) { return totalPnl(executions.filter(function (execution) { return execution.ideaId === idea.id; })); });
    const wins = ideaResults.filter(function (item) { return item > 0; }).length;
    const winRate = ideas.length ? (wins / ideas.length * 100).toFixed(0) + "%" : "—";
    const payoutTotal = payouts.reduce(function (sum, item) { return sum + (Number(item.amount) || 0); }, 0);
    let pnlHint = '<span class="neutral-dot"></span> Łączny wynik rzeczywistych egzekucji';
    const pnlClass = pnl > 0 ? "positive" : pnl < 0 ? "negative" : "";
    if (ideas.length) pnlHint = '<span class="hint-arrow">' + (pnl >= 0 ? "↗" : "↘") + '</span> Na podstawie ' + ideas.length + (ideas.length === 1 ? " transakcji" : " transakcji");
    document.getElementById("kpiGrid").innerHTML =
      kpiCard("P&amp;L portfela", fmtMoney(pnl), pnlHint, "↗", "mint", pnlClass) +
      kpiCard("Transakcje", String(ideas.length), '<span class="neutral-dot"></span> Trade ideas w wybranym okresie', "▤", "", "") +
      kpiCard("Win rate", winRate, '<span class="neutral-dot"></span> Udział zyskownych Trade Ideas', "◒", "beige", "") +
      kpiCard("Konta", String(accounts.length), '<span class="neutral-dot"></span> ' + accounts.filter(function (item) { return item.status === "active"; }).length + " aktywnych", "◎", "mint", "") +
      kpiCard("Payouty", String(payouts.length), '<span class="neutral-dot"></span> Wypłacono ' + fmtMoney(payoutTotal), "↗", "beige", "");
  }
  function moneyAxis(value) {
    const abs = Math.abs(value);
    const text = abs >= 1000 ? (abs / 1000).toFixed(abs >= 10000 ? 0 : 1) + "k" : Math.round(abs).toString();
    return (value < 0 ? "-$" : "$") + text;
  }
  function renderEquity() {
    const container = document.getElementById("equityChart");
    const executions = filteredExecutions().slice().sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
    const pnl = totalPnl(executions);
    document.getElementById("equityValue").textContent = fmtMoney(pnl);
    document.getElementById("equityValue").className = pnl > 0 ? "positive" : pnl < 0 ? "negative" : "";
    document.getElementById("equityDelta").textContent = executions.length ? (pnl >= 0 ? "+" : "") + fmtMoney(pnl) : "";
    const days = periodDays();
    const start = cutoffForPeriod(days);
    const earliest = executions.length ? new Date(executions[0].date) : new Date();
    const startDate = days === "all" ? earliest : start;
    document.getElementById("chartDateRange").textContent = executions.length ? fmtDate(startDate, false) + " — " + fmtDate(new Date(), false) : "Brak zakresu danych";
    if (!executions.length) {
      chartPoints = [];
      container.innerHTML = '<div class="empty-chart"><span class="empty-state-icon">◌</span><strong>Wykres pojawi się po dodaniu egzekucji</strong><span>Pokazane będą wyłącznie wyniki z Twoich zapisów.</span></div>';
      return;
    }
    const dayMap = new Map();
    executions.forEach(function (execution) {
      const date = new Date(execution.date);
      const key = date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
      dayMap.set(key, (dayMap.get(key) || 0) + portfolioPnl(execution));
    });
    const dates = Array.from(dayMap.keys()).sort();
    let cumulative = 0;
    const rows = dates.map(function (key) {
      cumulative += dayMap.get(key);
      return { date: new Date(key + "T12:00:00"), value: cumulative };
    });
    const now = new Date();
    const first = days === "all" ? rows[0].date : startDate;
    const end = now;
    const raw = [{ date: first, value: 0 }].concat(rows);
    const width = Math.max(400, Math.round(container.clientWidth || 700));
    const height = 197;
    const pad = { left: 48, right: 12, top: 10, bottom: 25 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;
    let minV = Math.min.apply(null, raw.map(function (item) { return item.value; }));
    let maxV = Math.max.apply(null, raw.map(function (item) { return item.value; }));
    if (minV === maxV) { minV -= 1; maxV += 1; }
    const padding = (maxV - minV) * 0.1;
    minV -= padding;
    maxV += padding;
    const startTime = first.getTime();
    const endTime = Math.max(now.getTime(), startTime + 86400000);
    const points = raw.map(function (item) {
      const x = pad.left + Math.max(0, Math.min(1, (item.date.getTime() - startTime) / (endTime - startTime))) * plotW;
      const y = pad.top + (1 - (item.value - minV) / (maxV - minV)) * plotH;
      return { x: x, y: y, value: item.value, date: item.date };
    });
    chartPoints = points.slice(1);
    const polyline = points.map(function (point) { return point.x.toFixed(1) + "," + point.y.toFixed(1); }).join(" ");
    const areaPath = "M " + points[0].x.toFixed(1) + " " + (pad.top + plotH).toFixed(1) + " L " + polyline.replace(/ /g, " L ") + " L " + points[points.length - 1].x.toFixed(1) + " " + (pad.top + plotH).toFixed(1) + " Z";
    let grid = "";
    for (let i = 0; i < 4; i += 1) {
      const y = pad.top + i * (plotH / 3);
      const val = maxV - i * ((maxV - minV) / 3);
      grid += '<line class="chart-gridline" x1="' + pad.left + '" y1="' + y.toFixed(1) + '" x2="' + (width - pad.right) + '" y2="' + y.toFixed(1) + '"/>';
      grid += '<text class="chart-axis-label" x="0" y="' + (y + 3).toFixed(1) + '">' + escapeHtml(moneyAxis(val)) + "</text>";
    }
    const pointsSvg = points.slice(1).map(function (point, index) {
      return '<circle class="chart-point" data-index="' + index + '" cx="' + point.x.toFixed(1) + '" cy="' + point.y.toFixed(1) + '" r="3.1"/>';
    }).join("");
    const dateLabels = [];
    for (let i = 0; i < 4; i += 1) {
      const d = new Date(startTime + (endTime - startTime) * i / 3);
      const x = pad.left + plotW * i / 3;
      dateLabels.push('<text class="chart-axis-label" text-anchor="' + (i === 0 ? "start" : i === 3 ? "end" : "middle") + '" x="' + x.toFixed(1) + '" y="' + (height - 5) + '">' + escapeHtml(new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "short" }).format(d)) + "</text>");
    }
    container.innerHTML = '<svg class="chart-svg" viewBox="0 0 ' + width + " " + height + '" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="equityFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#6e93d3" stop-opacity=".19"/><stop offset="100%" stop-color="#6e93d3" stop-opacity=".015"/></linearGradient></defs>' + grid + '<path class="chart-area" d="' + areaPath + '"/><polyline class="chart-line" points="' + polyline + '"/>' + pointsSvg + dateLabels.join("") + "</svg><div class=\"chart-tooltip\" hidden></div>";
    const svg = container.querySelector("svg");
    const tooltip = container.querySelector(".chart-tooltip");
    svg.addEventListener("mousemove", function (event) {
      const rect = svg.getBoundingClientRect();
      const mouseX = (event.clientX - rect.left) / rect.width * width;
      let nearest = null;
      let distance = Infinity;
      chartPoints.forEach(function (point) {
        const dist = Math.abs(point.x - mouseX);
        if (dist < distance) { distance = dist; nearest = point; }
      });
      if (!nearest || distance > 36) { tooltip.hidden = true; return; }
      tooltip.innerHTML = "<strong>" + escapeHtml(fmtMoney(nearest.value)) + "</strong>" + escapeHtml(fmtDate(nearest.date, false));
      tooltip.style.left = Math.min(rect.width - 115, Math.max(5, nearest.x / width * rect.width + 9)) + "px";
      tooltip.style.top = Math.max(0, nearest.y / height * rect.height - 18) + "px";
      tooltip.hidden = false;
    });
    svg.addEventListener("mouseleave", function () { tooltip.hidden = true; });
  }
  function renderDaily() {
    const container = document.getElementById("dailyChart");
    const firm = selectedFirm();
    const now = new Date();
    const start = new Date(now);
    start.setDate(start.getDate() - 6);
    start.setHours(0, 0, 0, 0);
    const values = [];
    for (let i = 0; i < 7; i += 1) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      const key = date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
      const amount = data.executions.filter(function (item) {
        const d = new Date(item.date);
        return firmMatches(item, firm) && !Number.isNaN(d.getTime()) && d.getFullYear() === date.getFullYear() && d.getMonth() === date.getMonth() && d.getDate() === date.getDate();
      }).reduce(function (sum, item) { return sum + portfolioPnl(item); }, 0);
      values.push({ date: date, value: amount });
    }
    const activeDays = values.filter(function (item) { return item.value !== 0; }).length;
    const total = values.reduce(function (sum, item) { return sum + item.value; }, 0);
    document.getElementById("dailyTotal").innerHTML = fmtMoney(total) + '<small>ostatnie 7 dni · ' + activeDays + (activeDays === 1 ? " dzień z egzekucją" : " dni z egzekucją") + "</small>";
    if (!data.executions.some(function (item) { return firmMatches(item, firm) && new Date(item.date) >= start; })) {
      container.innerHTML = '<div class="empty-chart"><span class="empty-state-icon">◌</span><strong>Brak dziennych wyników</strong><span>Wykres wypełni się po zapisaniu egzekucji.</span></div>';
      return;
    }
    const width = Math.max(300, Math.round(container.clientWidth || 330));
    const height = 198;
    const pad = { left: 26, right: 7, top: 11, bottom: 23 };
    const zeroY = pad.top + (height - pad.top - pad.bottom) / 2;
    const maxAbs = Math.max(1, Math.max.apply(null, values.map(function (item) { return Math.abs(item.value); })));
    const usable = (height - pad.top - pad.bottom) / 2 - 8;
    const slot = (width - pad.left - pad.right) / 7;
    let bars = '<line x1="' + pad.left + '" y1="' + zeroY + '" x2="' + (width - pad.right) + '" y2="' + zeroY + '" stroke="#e9eded" stroke-width="1"/>';
    values.forEach(function (item, index) {
      const barH = Math.abs(item.value) / maxAbs * usable;
      const x = pad.left + index * slot + slot * .24;
      const barW = slot * .52;
      const y = item.value >= 0 ? zeroY - barH : zeroY;
      const color = item.value > 0 ? "#7eb198" : item.value < 0 ? "#d98782" : "#e4e9e9";
      const label = new Intl.DateTimeFormat("pl-PL", { weekday: "short" }).format(item.date).replace(".", "");
      bars += '<rect class="daily-bar" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + Math.max(1.5, barH).toFixed(1) + '" rx="3" fill="' + color + '"><title>' + escapeHtml(label + " · " + fmtMoney(item.value)) + "</title></rect>";
      bars += '<text class="daily-label" text-anchor="middle" x="' + (x + barW / 2).toFixed(1) + '" y="' + (height - 6) + '">' + escapeHtml(label) + "</text>";
    });
    container.innerHTML = '<svg class="daily-svg" viewBox="0 0 ' + width + " " + height + '" preserveAspectRatio="none" aria-hidden="true">' + bars + "</svg>";
  }
  function renderFirmPerformance() {
    const container = document.getElementById("firmPerformance");
    const firm = selectedFirm();
    const executions = filteredExecutions();
    const names = new Set(data.accounts.filter(function (item) { return firmMatches(item, firm); }).map(function (item) { return item.firmName; }));
    executions.forEach(function (item) { if (executionFirmName(item)) names.add(executionFirmName(item)); });
    const stats = Array.from(names).filter(Boolean).map(function (name) {
      const matches = executions.filter(function (item) { return executionFirmName(item) === name; });
      return {
        name: name,
        pnl: totalPnl(matches),
        count: data.accounts.filter(function (item) { return item.firmName === name && item.status !== "closed"; }).length
      };
    }).sort(function (a, b) { return b.pnl - a.pnl; });
    if (!stats.length) {
      container.innerHTML = '<div class="empty-state"><span class="empty-state-icon">◒</span><strong>Brak prop firm do porównania</strong><span>Dodaj konto lub egzekucję, aby zobaczyć własne wyniki.</span><button class="button button-quiet" data-nav="Account Manager">Dodaj konto</button></div>';
      return;
    }
    const max = Math.max(1, Math.max.apply(null, stats.map(function (item) { return Math.abs(item.pnl); })));
    container.innerHTML = stats.map(function (item, index) {
      const width = Math.max(item.pnl === 0 ? 0 : 3, Math.abs(item.pnl) / max * 100);
      const tone = ["", "mint", "sand"][index % 3];
      const initials = item.name.trim().split(/\s+/).slice(0, 2).map(function (word) { return word.charAt(0); }).join("").toUpperCase();
      return '<div class="firm-row"><div class="firm-name-wrap"><span class="firm-logo" data-tone="' + tone + '">' + escapeHtml(initials) + '</span><span class="firm-name-wrap-copy"><span class="firm-name">' + escapeHtml(item.name) + '</span><span class="firm-account-count">' + item.count + (item.count === 1 ? " konto" : " kont") + "</span></span></div><div class=\"firm-bar-track\"><div class=\"firm-bar" + (item.pnl < 0 ? " negative" : "") + '" style="width:' + width.toFixed(1) + '%"></div></div><span class="firm-amount ' + (item.pnl > 0 ? "positive" : item.pnl < 0 ? "negative" : "") + '">' + escapeHtml(fmtMoney(item.pnl)) + "</span></div>";
    }).join("");
  }
  function renderAccounts() {
    const firm = selectedFirm();
    const accounts = data.accounts.filter(function (item) { return firmMatches(item, firm); });
    const count = accounts.length;
    const active = accounts.filter(function (item) { return item.status === "active"; }).length;
    const payout = accounts.filter(function (item) { return item.status === "payout"; }).length;
    const paused = accounts.filter(function (item) { return item.status === "paused"; }).length;
    const closed = accounts.filter(function (item) { return item.status === "closed"; }).length;
    document.getElementById("accountCount").textContent = String(count);
    document.getElementById("accountSummary").innerHTML = "<strong>" + count + '</strong><span>całkowita liczba kont</span>';
    document.getElementById("accountMeter").innerHTML = count ? '<span class="meter-active" style="width:' + active / count * 100 + '%"></span><span class="meter-payout" style="width:' + payout / count * 100 + '%"></span><span class="meter-paused" style="width:' + paused / count * 100 + '%"></span><span class="meter-closed" style="width:' + closed / count * 100 + '%"></span>' : "";
    if (!count) {
      document.getElementById("accountBreakdown").innerHTML = '<div class="plain-empty-note">Nie dodano jeszcze kont.</div>';
      return;
    }
    document.getElementById("accountBreakdown").innerHTML =
      '<span class="account-status"><i class="status-active"></i><strong>' + active + '</strong> aktywne</span>' +
      '<span class="account-status"><i class="status-payout"></i><strong>' + payout + '</strong> payout</span>' +
      '<span class="account-status"><i class="status-paused"></i><strong>' + paused + '</strong> zawieszone</span>' +
      '<span class="account-status"><i class="status-closed"></i><strong>' + closed + '</strong> zamknięte</span>';
  }
  function renderActivity() {
    document.querySelectorAll(".activity-tab").forEach(function (tab) {
      const isSelected = tab.dataset.activity === activityTab;
      tab.classList.toggle("selected", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });
    const filtered = filteredExecutions();
    const trades = visibleTradeIdeas(filtered).slice(0, 5);
    const payouts = data.payouts.filter(function (item) { return firmMatches(item, selectedFirm()) && inPeriod(item, periodDays()); }).slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); }).slice(0, 5);
    document.getElementById("tradeTabCount").textContent = data.tradeIdeas.length ? String(data.tradeIdeas.length) : "";
    const table = document.getElementById("activityTable");
    if (activityTab === "trades") {
      document.getElementById("activityCaption").textContent = trades.length ? "Ostatnie " + trades.length + " transakcji" : "Lista transakcji";
      if (!trades.length) {
        table.innerHTML = '<div class="empty-state"><span class="empty-state-icon">↗</span><strong>Nie dodano jeszcze żadnych transakcji</strong><span>Dodaj Trade Idea i powiąż ją z kontami z Account Managera.</span><button class="button button-quiet" data-action="add-trade">Dodaj transakcję</button></div>';
        return;
      }
      table.innerHTML = '<table class="activity-table"><thead><tr><th>TRADE IDEA</th><th>DATA</th><th>PROP FIRMA</th><th>KONTA</th><th>WYNIK PORTFELA</th></tr></thead><tbody>' + trades.map(function (item) {
        const linked = filtered.filter(function (execution) { return execution.ideaId === item.id; });
        const firms = Array.from(new Set(linked.map(executionFirmName).filter(Boolean)));
        const pnl = totalPnl(linked);
        const latest = linked.slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); })[0];
        return '<tr><td><span class="symbol-cell"><span class="symbol-pill">' + escapeHtml(item.symbol || "—") + '</span><span class="symbol-copy"><strong>' + escapeHtml(item.name || "—") + '</strong><small>' + escapeHtml(item.symbol || "") + "</small></span></span></td><td>" + escapeHtml(fmtDate(latest ? latest.date : ideaDate(item), false)) + '</td><td>' + escapeHtml(firms.join(", ") || "—") + '</td><td>' + escapeHtml(String(linked.length)) + '</td><td class="' + (pnl > 0 ? "positive" : pnl < 0 ? "negative" : "") + '">' + escapeHtml(fmtMoney(pnl)) + "</td></tr>";
      }).join("") + "</tbody></table>";
      return;
    }
    document.getElementById("activityCaption").textContent = payouts.length ? "Ostatnie " + payouts.length + " payoutów" : "Lista payoutów";
    if (!payouts.length) {
      table.innerHTML = '<div class="empty-state"><span class="empty-state-icon">↙</span><strong>Nie dodano jeszcze żadnych payoutów</strong><span>Połącz wypłatę z prop firmą i kontem, aby śledzić własny limit.</span><button class="button button-quiet" data-action="add-payout">Dodaj payout</button></div>';
      return;
    }
    table.innerHTML = '<table class="activity-table"><thead><tr><th>PROP FIRMA</th><th>DATA</th><th>KONTO</th><th>WYNIK</th><th>STATUS</th></tr></thead><tbody>' + payouts.map(function (item) {
      const account = data.accounts.find(function (candidate) { return candidate.id === item.accountId; });
      return "<tr><td>" + escapeHtml(item.firmName || "—") + "</td><td>" + escapeHtml(fmtDate(item.date, false)) + "</td><td>" + escapeHtml(account ? account.label : "—") + '</td><td class="positive">' + escapeHtml(fmtMoney(item.amount)) + '</td><td><span class="status-pill">Zapisany</span></td></tr>';
    }).join("") + "</tbody></table>";
  }

  function navigate(page) {
    currentPage = NAV_ITEMS.some(function (item) { return item[0] === page; }) ? page : "Dashboard";
    sidebar.classList.remove("open");
    document.getElementById("sidebarScrim").classList.remove("open");
    document.getElementById("breadcrumbCurrent").textContent = currentPage;
    document.querySelector(".period-control").classList.toggle("is-hidden", currentPage !== "Dashboard");
    if (currentPage === "Dashboard") {
      renderDashboard();
      return;
    }
    renderNavigation();
    renderModule(currentPage);
  }
  function moduleMeta(page) {
    const descriptions = {
      "Account Manager": "Zarządzaj kontami, ich cyklem życia i limitami payoutów.",
      "Ewaluacje": "Śledź etapy, cele i wynik kont ewaluacyjnych z Account Managera.",
      "Trade Journal": "Zapisuj Trade Ideas, przypisane konta, zdjęcia oraz powody wyjścia.",
      "Payout Manager": "Zapisuj payouty i śledź limity przypisane do kont.",
      "Trading Expenses": "Zapisuj osobno koszty tradingu, opłaty prop firm i dołączone faktury.",
      "Personal Expenses": "Prowadź prywatne wydatki z własnymi kategoriami i załącznikami.",
      "Trading Calendar": "Przeglądaj swoje transakcje w widoku miesiąca.",
      "Psychology & Discipline": "Prowadź prywatne notatki o procesie i dyscyplinie.",
      "Economic Calendar": "Rzeczywiste wydarzenia EUR i USD z filtrem wpływu.",
      "Reports": "Podsumowania powstają z zapisanych przez Ciebie danych.",
      "Trading Notes": "Prowadź własne notatki tradingowe.",
      "Search & Filters": "Wyszukuj wyłącznie w swoich zapisach.",
      "Settings": "Importuj, eksportuj lub usuń własne dane."
    };
    return descriptions[page] || "";
  }
  function pageActionButtons(page) {
    let buttons = '<button class="button button-quiet" data-action="import">↥ Importuj dane</button>';
    if (page === "Account Manager") buttons += '<button class="button button-primary" data-action="add-account"><span class="plus">+</span> Dodaj konto</button>';
    if (page === "Ewaluacje") buttons += '<button class="button button-primary" data-action="add-evaluation-batch"><span class="plus">+</span> Dodaj konta ewaluacyjne</button>';
    if (page === "Trade Journal") buttons += '<button class="button button-primary" data-action="add-trade"><span class="plus">+</span> Dodaj transakcję</button>';
    if (page === "Payout Manager") buttons += '<button class="button button-primary" data-action="add-payout"><span class="plus">+</span> Dodaj payout</button>';
    if (page === "Trading Expenses" || page === "Personal Expenses") {
      const scope = page === "Trading Expenses" ? "trading" : "personal";
      buttons += '<button class="button button-quiet" data-action="add-expense-category" data-scope="' + scope + '">+ Dodaj kategorię</button>';
      buttons += '<button class="button button-primary" data-action="add-expense" data-scope="' + scope + '"><span class="plus">+</span> Dodaj wydatek</button>';
    }
    if (page === "Psychology & Discipline") buttons += '<button class="button button-primary" data-action="add-psychology"><span class="plus">+</span> Dodaj wpis</button>';
    if (page === "Trading Notes") buttons += '<button class="button button-primary" data-action="add-note"><span class="plus">+</span> Dodaj notatkę</button>';
    if (page === "Settings") buttons += '<button class="button button-primary" data-action="export">Eksportuj dane</button>';
    return buttons;
  }
  function moduleHeading(page) {
    return '<section class="module-heading"><div><div class="eyebrow"><span class="live-dot"></span> PROJECT 30 <span class="eyebrow-divider">·</span> ' + escapeHtml(page.toUpperCase()) + '</div><h1>' + escapeHtml(page) + '</h1><p>' + escapeHtml(moduleMeta(page)) + '</p></div><div class="module-actions">' + pageActionButtons(page) + "</div></section>";
  }
  function moduleStat(label, value) {
    return '<div class="module-stat"><span>' + escapeHtml(label) + '</span><strong>' + escapeHtml(String(value)) + "</strong></div>";
  }
  function emptyModule(message, action, label) {
    return '<div class="empty-state compact-empty"><span class="empty-state-icon">◌</span><strong>' + escapeHtml(message) + '</strong><span>Dane pojawią się tutaj po dodaniu lub zaimportowaniu własnych zapisów.</span>' + (action ? '<button class="button button-quiet" data-action="' + escapeHtml(action) + '">' + escapeHtml(label) + "</button>" : "") + "</div>";
  }
  function modulePanel(title, right, body) {
    return '<section class="panel"><div class="module-panel-title"><h2>' + escapeHtml(title) + '</h2><span>' + escapeHtml(right || "") + "</span></div>" + body + "</section>";
  }
  function renderModule(page) {
    let html = moduleHeading(page);
    if (page === "Account Manager") html += renderAccountsModule();
    else if (page === "Ewaluacje") html += renderEvaluationsModule();
    else if (page === "Trade Journal") html += renderExecutionsModule();
    else if (page === "Payout Manager") html += renderPayoutsModule();
    else if (page === "Trading Expenses") html += renderExpensesModule("trading");
    else if (page === "Personal Expenses") html += renderExpensesModule("personal");
    else if (page === "Search & Filters") html += renderSearchModule();
    else if (page === "Settings") html += renderSettingsModule();
    else if (page === "Reports") html += renderReportsModule(page);
    else if (page === "Trading Calendar") html += renderCalendarModule();
    else if (page === "Economic Calendar") html += renderEconomicCalendarModule();
    else if (page === "Trading Notes") html += renderNotesModule("notes");
    else if (page === "Psychology & Discipline") html += renderNotesModule("psychology");
    else {
      html += modulePanel(page, "Na podstawie Twoich danych", emptyModule("Nie dodano jeszcze żadnych danych", "", ""));
    }
    html += '<footer class="app-footer"><span><span class="footer-mark">◉</span> PROJECT 30 <span class="footer-separator">·</span> Trader OS</span><span>Kwoty w USD <span class="footer-separator">·</span> Dane wyłącznie użytkownika</span></footer>';
    contentRoot.innerHTML = html;
    if (page === "Search & Filters") renderSearchResults("", "all");
    if (page === "Economic Calendar") loadEconomicCalendar();
  }
  function renderAccountsModule() {
    const active = data.accounts.filter(function (item) { return item.status === "active"; }).length;
    const payoutStatus = data.accounts.filter(function (item) { return item.status === "payout"; }).length;
    let body;
    if (!data.accounts.length) body = emptyModule("Nie dodano jeszcze żadnych kont", "add-account", "Dodaj konto");
    else {
      body = '<div class="module-table-wrap"><table class="data-table"><thead><tr><th>PROP FIRMA</th><th>KONTO</th><th>RODZAJ / ETAP</th><th>STATUS</th><th>LIMIT PAYOUTÓW</th><th>WYPŁATY</th><th></th></tr></thead><tbody>' + data.accounts.map(function (item) {
        const payoutCount = data.payouts.filter(function (payout) { return payout.accountId === item.id; }).length;
        const limit = Number(item.payoutLimit) > 0 ? item.payoutLimit : "—";
        const countLabel = Number(item.payoutLimit) > 0 ? payoutCount + " / " + item.payoutLimit : String(payoutCount);
        const accountType = item.accountType === "evaluation" ? "Ewaluacja · " + (EVALUATION_PHASES[item.evaluationPhase] || "Etap 1") : "Funded";
        return "<tr><td>" + escapeHtml(item.firmName) + "</td><td>" + escapeHtml(item.label) + "</td><td>" + escapeHtml(accountType) + '</td><td><span class="status-pill ' + (item.status === "paused" || item.status === "closed" ? "loss" : "") + '">' + escapeHtml(STATUS_LABELS[item.status] || "Aktywne") + "</span></td><td>" + escapeHtml(String(limit)) + "</td><td>" + escapeHtml(countLabel) + '</td><td><span class="row-actions"><button class="small-action" data-action="edit-account" data-id="' + escapeHtml(item.id) + '">Edytuj</button><button class="small-action danger" data-action="delete-account" data-id="' + escapeHtml(item.id) + '">Usuń</button></span></td></tr>';
      }).join("") + "</tbody></table></div>";
    }
    return '<section class="module-stats">' + moduleStat("Wszystkie konta", data.accounts.length) + moduleStat("Aktywne", active) + moduleStat("Oczekujące na payout", payoutStatus) + "</section>" + modulePanel("Twoje konta", data.accounts.length + " zapisów", body);
  }
  function renderExecutionsModule() {
    const pnl = totalPnl(data.executions);
    let body;
    if (!data.tradeIdeas.length && !data.executions.length) body = emptyModule("Nie dodano jeszcze żadnych transakcji", "add-trade", "Dodaj transakcję");
    else {
      body = '<div class="journal-card-list">' + data.tradeIdeas.slice().sort(function (a, b) { return new Date(ideaDate(b)) - new Date(ideaDate(a)); }).map(function (idea) { return renderTradeDetailCard(idea, executionsForIdea(idea.id), "journal"); }).join("") + '</div>';
    }
    return '<section class="module-stats">' + moduleStat("Trade Ideas", data.tradeIdeas.length) + moduleStat("Egzekucje", data.executions.length) + moduleStat("P&amp;L portfela", fmtMoney(pnl)) + "</section>" + modulePanel("Trade Journal", data.tradeIdeas.length + " transakcji", body) + '<div class="import-guide"><strong>P&amp;L portfela:</strong> suma wyników przypisanych kont. Trade Idea przechowuje opis, odczucia, powód wyjścia i zdjęcia. Wynik nie jest mnożony ponownie przez liczbę kont.</div>';
  }
  function renderTradeDetailCard(idea, executions, context) {
    const item = idea || {};
    const sortedExecutions = executions.slice().sort(function (a, b) { return new Date(a.date) - new Date(b.date); });
    const pnl = totalPnl(sortedExecutions);
    const firms = Array.from(new Set(sortedExecutions.map(executionFirmName).filter(Boolean)));
    const times = Array.from(new Set(sortedExecutions.map(function (execution) { return fmtDate(execution.date, true); })));
    const linkedExecutions = sortedExecutions.filter(function (execution) { return Object.prototype.hasOwnProperty.call(execution, "accountId"); });
    const linkedResults = linkedExecutions.map(function (execution) { return Number(execution.pnlPerAccount) || 0; });
    const hasSharedPnl = linkedResults.length && linkedResults.every(function (amount) { return amount === linkedResults[0]; });
    const sharedPnl = hasSharedPnl ? fmtMoney(linkedResults[0]) + " / konto" : linkedResults.length ? "Wynik osobny dla kont" : "—";
    const attachmentRows = Array.isArray(item.attachments) && item.attachments.length
      ? '<div class="trade-image-grid">' + item.attachments.map(function (image) { return '<a href="' + escapeHtml(image.dataUrl) + '" target="_blank" rel="noopener"><img src="' + escapeHtml(image.dataUrl) + '" alt="' + escapeHtml(image.name || "Zdjęcie transakcji") + '"></a>'; }).join("") + '</div>'
      : '<div class="trade-no-images">Nie dodano zdjęcia.</div>';
    const accountRows = sortedExecutions.length
      ? '<div class="trade-account-results">' + sortedExecutions.map(function (execution) {
        const result = portfolioPnl(execution);
        const historical = !Object.prototype.hasOwnProperty.call(execution, "accountId");
        const accountName = executionAccountLabel(execution) || (historical && Number(execution.accountCountAtExecution) > 1 ? "Historyczny zapis · " + execution.accountCountAtExecution + " kont" : "—");
        const actions = historical ? '<span class="detail-label">Historia tylko do odczytu</span>' : '<span class="row-actions"><button class="small-action" data-action="edit-execution" data-id="' + escapeHtml(execution.id) + '">Edytuj</button>' + (context === "journal" ? '<button class="small-action danger" data-action="delete-execution" data-id="' + escapeHtml(execution.id) + '">Usuń</button>' : "") + '</span>';
        return '<div class="trade-account-result"><span><strong>' + escapeHtml(executionFirmName(execution) || "—") + '</strong><small>' + escapeHtml(accountName) + " · " + escapeHtml(fmtDate(execution.date, true)) + '</small></span><b class="' + (result > 0 ? "positive" : result < 0 ? "negative" : "") + '">' + escapeHtml(fmtMoney(result)) + '</b>' + actions + '</div>';
      }).join("") + '</div>'
      : '<div class="trade-no-images">Brak przypisanych egzekucji.</div>';
    const calendarWeekend = context === "calendar" && selectedCalendarDay && isWeekendDate(new Date(selectedCalendarDay + "T12:00:00"));
    const addExecutionButton = item.id && !calendarWeekend ? '<button class="small-action" data-action="add-execution" data-id="' + escapeHtml(item.id) + '">Dodaj egzekucję</button>' : "";
    const journalActions = context === "journal" && item.id ? '<div class="trade-card-actions">' + addExecutionButton + '<button class="small-action" data-action="edit-trade" data-id="' + escapeHtml(item.id) + '">Edytuj Trade Idea</button><button class="small-action danger" data-action="delete-trade" data-id="' + escapeHtml(item.id) + '">Usuń</button></div>' : context === "calendar" && item.id ? '<div class="trade-card-actions">' + addExecutionButton + '<button class="small-action" data-action="edit-trade" data-id="' + escapeHtml(item.id) + '">Edytuj Trade Idea</button></div>' : "";
    const meta = [
      ["Instrument", item.symbol || "—"],
      ["Data i czas", times.join(" · ") || fmtDate(item.createdAt, true)],
      ["Risk to reward", item.riskReward ? "1:" + item.riskReward : "—"],
      ["Wspólny P&L", sharedPnl],
      ["Cena wejścia", fmtTradePrice(item.entryPrice)],
      ["Take profit · TP", fmtTradePrice(item.takeProfit)],
      ["Stop loss · SL", fmtTradePrice(item.stopLoss)],
      ["Prop firmy", firms.join(", ") || "—"]
    ].map(function (entry) {
      return '<div class="trade-meta-item"><span class="detail-label">' + escapeHtml(entry[0]) + '</span><strong>' + escapeHtml(String(entry[1])) + '</strong></div>';
    }).join("");
    const content = [
      ["Opis i przebieg transakcji", item.description],
      ["Co czułem", item.feelings],
      ["Dlaczego wyszedłem", item.exitReason]
    ].map(function (entry) {
      return '<div class="trade-story-item"><span class="detail-label">' + escapeHtml(entry[0]) + '</span><p>' + escapeHtml(entry[1] || "Nie dodano.") + '</p></div>';
    }).join("");
    return '<article class="trade-journal-card' + (context === "calendar" ? " calendar-trade-card" : "") + '"><header class="trade-card-header"><div class="trade-card-title"><span class="detail-label">Trade ID / Trade Idea</span><h3>' + escapeHtml(item.name || "Transakcja") + '</h3><span class="trade-card-firms">' + escapeHtml(firms.join(", ") || "Konta przypisane w Trade Journal") + '</span></div><div class="trade-card-total"><span class="detail-label">P&amp;L portfela</span><strong class="' + (pnl > 0 ? "positive" : pnl < 0 ? "negative" : "") + '">' + escapeHtml(fmtMoney(pnl)) + '</strong></div>' + journalActions + '</header><div class="trade-card-meta">' + meta + '</div><section class="trade-card-section"><div class="trade-card-section-heading"><strong>Konta i wynik na konto</strong><span>' + sortedExecutions.length + (sortedExecutions.length === 1 ? " egzekucja" : " egzekucji") + '</span></div>' + accountRows + '</section><div class="trade-card-stories">' + content + '</div><section class="trade-card-section trade-card-photos"><div class="trade-card-section-heading"><strong>Zdjęcia</strong><span>' + (Array.isArray(item.attachments) ? item.attachments.length : 0) + ' / 6</span></div>' + attachmentRows + '</section></article>';
  }
  function renderPayoutsModule() {
    const payoutTotal = data.payouts.reduce(function (sum, item) { return sum + (Number(item.amount) || 0); }, 0);
    let body;
    if (!data.payouts.length) body = emptyModule("Nie dodano jeszcze żadnych payoutów", "add-payout", "Dodaj payout");
    else {
      body = '<div class="module-table-wrap"><table class="data-table"><thead><tr><th>DATA</th><th>PROP FIRMA</th><th>KONTO</th><th>KWOTA</th><th>POSTĘP LIMITU</th><th></th></tr></thead><tbody>' + data.payouts.slice().sort(function (a, b) { return new Date(b.date) - new Date(a.date); }).map(function (item) {
        const account = data.accounts.find(function (candidate) { return candidate.id === item.accountId; });
        const count = account ? data.payouts.filter(function (payout) { return payout.accountId === account.id; }).length : null;
        const limit = account && Number(account.payoutLimit) > 0 ? count + " / " + account.payoutLimit : "—";
        return "<tr><td>" + escapeHtml(fmtDate(item.date, false)) + "</td><td>" + escapeHtml(item.firmName) + "</td><td>" + escapeHtml(account ? account.label : "—") + '</td><td class="positive">' + escapeHtml(fmtMoney(item.amount)) + "</td><td>" + escapeHtml(limit) + '</td><td><span class="row-actions"><button class="small-action" data-action="edit-payout" data-id="' + escapeHtml(item.id) + '">Edytuj</button><button class="small-action danger" data-action="delete-payout" data-id="' + escapeHtml(item.id) + '">Usuń</button></span></td></tr>';
      }).join("") + "</tbody></table></div>";
    }
    return '<section class="module-stats">' + moduleStat("Zapisane payouty", data.payouts.length) + moduleStat("Łączna kwota", fmtMoney(payoutTotal)) + moduleStat("Konta z limitem", data.accounts.filter(function (item) { return Number(item.payoutLimit) > 0; }).length) + "</section>" + modulePanel("Historia payoutów", data.payouts.length + " zapisów", body) + '<div class="import-guide"><strong>Limity payoutów</strong> są ustawiane ręcznie na koncie w Account Managerze. Postęp jest liczony wyłącznie z payoutów powiązanych z tym kontem.</div>';
  }
  function expenseScopePage(scope) { return scope === "trading" ? "Trading Expenses" : "Personal Expenses"; }
  function expenseCategoryName(expense) {
    const category = data.expenseCategories.find(function (item) { return item.id === expense.categoryId; });
    return category ? category.name : (expense.categoryNameAtExpense || "—");
  }
  function expenseAttachmentUrl(file) {
    const value = file && typeof file.dataUrl === "string" ? file.dataUrl : "";
    return /^data:(?:image\/(?:jpeg|png|webp|gif)|application\/(?:pdf|msword|vnd\.ms-excel|vnd\.openxmlformats-officedocument\.(?:wordprocessingml\.document|spreadsheetml\.sheet))|text\/(?:plain|csv));base64,[A-Za-z0-9+/=]+$/.test(value) ? value : "";
  }
  function renderExpenseFiles(files) {
    const rows = (Array.isArray(files) ? files : []).map(function (file) {
      const url = expenseAttachmentUrl(file);
      if (!url) return "";
      return '<a class="expense-file-link" href="' + escapeHtml(url) + '" download="' + escapeHtml(file.name || "zalacznik") + '" target="_blank" rel="noopener" title="Otwórz lub pobierz załącznik"><span class="expense-file-icon">' + escapeHtml(String(file.name || "FILE").split(".").pop().slice(0, 4).toUpperCase()) + '</span><span>' + escapeHtml(file.name || "Załącznik") + '</span></a>';
    }).filter(Boolean);
    return rows.length ? '<div class="expense-file-list">' + rows.join("") + '</div>' : '<span class="muted-cell">—</span>';
  }
  function renderExpensesModule(scope) {
    const page = expenseScopePage(scope);
    const allExpenses = data.expenses.filter(function (item) { return item.scope === scope; });
    const categories = data.expenseCategories.filter(function (item) { return item.scope === scope; }).slice().sort(function (a, b) { return a.name.localeCompare(b.name, "pl"); });
    const filterValue = expenseFilterValues[scope] || "all";
    const expenses = allExpenses.filter(function (item) { return filterValue === "all" || item.categoryId === filterValue; }).sort(function (a, b) { return new Date(b.date || 0) - new Date(a.date || 0); });
    const total = allExpenses.reduce(function (sum, item) { return sum + (Number(item.amount) || 0); }, 0);
    const categoryCards = categories.length ? '<div class="expense-category-list">' + categories.map(function (category) {
      const count = allExpenses.filter(function (item) { return item.categoryId === category.id; }).length;
      return '<div class="expense-category-card"><span class="expense-category-dot" aria-hidden="true"></span><strong>' + escapeHtml(category.name) + '</strong><small>' + count + (count === 1 ? ' wydatek' : ' wydatków') + '</small><button class="small-action danger" data-action="delete-expense-category" data-id="' + escapeHtml(category.id) + '"' + (count ? ' disabled title="Najpierw przenieś lub usuń powiązane wydatki."' : '') + '>Usuń</button></div>';
    }).join("") + '</div>' : emptyModule("Nie dodano jeszcze kategorii", "add-expense-category", "Dodaj kategorię");
    let tableBody;
    if (!allExpenses.length) tableBody = emptyModule(scope === "trading" ? "Nie dodano jeszcze kosztów tradingowych" : "Nie dodano jeszcze wydatków osobistych", "add-expense", "Dodaj wydatek");
    else if (!expenses.length) tableBody = emptyModule("Brak wydatków w tej kategorii", "", "");
    else tableBody = '<div class="module-table-wrap"><table class="data-table expense-table"><thead><tr><th>DATA</th><th>WYDATEK</th><th>KATEGORIA</th>' + (scope === "trading" ? '<th>PROP FIRMA / DOSTAWCA</th>' : '<th>DOSTAWCA</th>') + '<th>KWOTA · USD</th><th>PLIKI</th><th></th></tr></thead><tbody>' + expenses.map(function (item) {
      return '<tr><td>' + escapeHtml(fmtDate(item.date, false)) + '</td><td><strong>' + escapeHtml(item.title) + '</strong>' + (item.note ? '<small class="expense-row-note">' + escapeHtml(item.note) + '</small>' : '') + '</td><td><span class="expense-category-tag">' + escapeHtml(expenseCategoryName(item)) + '</span></td><td>' + escapeHtml(item.vendor || item.propFirm || "—") + '</td><td>' + escapeHtml(fmtMoney(item.amount)) + '</td><td>' + renderExpenseFiles(item.attachments) + '</td><td><span class="row-actions"><button class="small-action" data-action="edit-expense" data-id="' + escapeHtml(item.id) + '">Edytuj</button><button class="small-action danger" data-action="delete-expense" data-id="' + escapeHtml(item.id) + '">Usuń</button></span></td></tr>';
    }).join("") + '</tbody></table></div>';
    const categoryOptions = categories.map(function (item) { return '<option value="' + escapeHtml(item.id) + '"' + (item.id === filterValue ? ' selected' : '') + '>' + escapeHtml(item.name) + '</option>'; }).join("");
    const filter = '<label class="expense-filter-label">Kategoria<select id="expenseCategoryFilter" aria-label="Filtruj wydatki według kategorii"><option value="all"' + (filterValue === "all" ? ' selected' : '') + '>Wszystkie</option>' + categoryOptions + '</select></label>';
    const categoryHint = scope === "trading" ? '<div class="expense-note"><span>Każdy koszt prop firmy pozostaje osobnym wpisem. Nie łączymy ani nie grupujemy wydatków według firmy.</span></div>' : '';
    return '<section class="module-stats">' + moduleStat("Zapisane wydatki", allExpenses.length) + moduleStat("Łączna kwota", fmtMoney(total)) + moduleStat("Kategorie", categories.length) + '</section>' + categoryHint + modulePanel("Kategorie", categories.length + " kategorii", categoryCards) + modulePanel("Wszystkie wydatki", expenses.length + " osobnych zapisów", '<div class="expense-table-toolbar">' + filter + '</div>' + tableBody);
  }
  function renderSearchModule() {
    const items = data.tradeIdeas.length + data.accounts.length + data.payouts.length + data.notes.length + data.psychology.length + data.expenses.length;
    return '<section class="panel"><div class="module-panel-title"><h2>Wyszukiwanie w Twoich danych</h2><span>' + items + " zapisów</span></div><div style=\"display:flex;gap:8px;padding:13px 0\"><label class=\"sr-only\" for=\"moduleSearch\">Szukaj w swoich danych</label><input id=\"moduleSearch\" type=\"search\" aria-label=\"Szukaj w swoich danych\" style=\"min-width:0;flex:1;height:34px;padding:0 10px;border:1px solid #e1e6e6;border-radius:6px;background:#fbfcfc;color:#334148;font:inherit;font-size:10px\"><select id=\"recordTypeFilter\" aria-label=\"Typ zapisu\" style=\"height:34px;padding:0 9px;border:1px solid #e1e6e6;border-radius:6px;background:#fff;color:#5c686e;font:inherit;font-size:9px\"><option value=\"all\">Wszystkie typy</option><option value=\"trade\">Trade Ideas</option><option value=\"account\">Konta</option><option value=\"payout\">Payouty</option><option value=\"expense\">Wydatki</option><option value=\"note\">Notatki</option><option value=\"psychology\">Psychology</option></select></div><div id=\"searchResults\"></div></section>";
  }
  function renderSearchResults(query, type) {
    const results = [];
    if (type === "all" || type === "trade" || type === "execution") data.tradeIdeas.forEach(function (idea) {
      const executions = executionsForIdea(idea.id);
      const firms = Array.from(new Set(executions.map(executionFirmName).filter(Boolean)));
      const pnl = totalPnl(executions);
      const notes = [idea.description, idea.feelings, idea.exitReason, (idea.attachments || []).map(function (image) { return image.name; }).join(" ")].join(" ");
      results.push({ type: "Trade Idea", kind: "trade", id: idea.id, date: ideaDate(idea), firm: firms.join(", "), desc: (idea.name || "") + " · " + (idea.symbol || "") + " · " + fmtMoney(pnl), hay: (idea.name || "") + " " + (idea.symbol || "") + " " + firms.join(" ") + " " + fmtMoney(pnl) + " " + notes });
    });
    if (type === "all" || type === "account") data.accounts.forEach(function (item) {
      results.push({ type: "Konto", kind: "account", id: item.id, date: item.openedAt, firm: item.firmName, desc: item.label + " · " + (STATUS_LABELS[item.status] || ""), hay: item.label + " " + item.firmName + " " + (STATUS_LABELS[item.status] || "") });
    });
    if (type === "all" || type === "payout") data.payouts.forEach(function (item) {
      results.push({ type: "Payout", kind: "payout", id: item.id, date: item.date, firm: item.firmName, desc: fmtMoney(item.amount), hay: item.firmName + " " + fmtMoney(item.amount) });
    });
    if (type === "all" || type === "expense") data.expenses.forEach(function (item) {
      const scopeName = item.scope === "trading" ? "Koszt tradingowy" : "Wydatek osobisty";
      const categoryName = expenseCategoryName(item);
      const vendor = item.vendor || item.propFirm || "";
      const attachmentNames = (item.attachments || []).map(function (file) { return file.name || ""; }).join(" ");
      results.push({ type: scopeName, kind: "expense", id: item.id, date: item.date, firm: vendor, desc: item.title + " · " + categoryName + " · " + fmtMoney(item.amount), hay: item.title + " " + categoryName + " " + vendor + " " + fmtMoney(item.amount) + " " + (item.note || "") + " " + attachmentNames });
    });
    if (type === "all" || type === "note") data.notes.forEach(function (item) { results.push({ type: "Notatka", kind: "note", id: item.id, date: item.date, firm: "", desc: item.title || item.body, hay: (item.title || "") + " " + (item.body || "") }); });
    if (type === "all" || type === "psychology") data.psychology.forEach(function (item) { results.push({ type: "Psychology", kind: "psychology", id: item.id, date: item.date, firm: "", desc: item.title || item.body, hay: (item.title || "") + " " + (item.body || "") + " " + (item.mood || "") }); });
    const needle = String(query || "").trim().toLowerCase();
    const matches = results.filter(function (item) { return !needle || item.hay.toLowerCase().includes(needle); }).sort(function (a, b) { return new Date(b.date || 0) - new Date(a.date || 0); });
    const container = document.getElementById("searchResults");
    if (!container) return;
    if (!matches.length) {
      container.innerHTML = emptyModule(itemsEmptyText(type), "", "");
      return;
    }
    container.innerHTML = '<div class="module-table-wrap"><table class="data-table"><thead><tr><th>TYP</th><th>DATA</th><th>PROP FIRMA</th><th>ZAPIS</th><th></th></tr></thead><tbody>' + matches.map(function (item) {
      return "<tr><td>" + escapeHtml(item.type) + "</td><td>" + escapeHtml(fmtDate(item.date, false)) + "</td><td>" + escapeHtml(item.firm || "—") + "</td><td>" + escapeHtml(item.desc) + '</td><td><span class="row-actions"><button class="small-action" data-action="edit-' + item.kind + '" data-id="' + escapeHtml(item.id) + '">Edytuj</button><button class="small-action danger" data-action="delete-' + item.kind + '" data-id="' + escapeHtml(item.id) + '">Usuń</button></span></td></tr>';
    }).join("") + "</tbody></table></div>";
  }
  function itemsEmptyText(type) {
    if (type === "account") return "Nie dodano jeszcze żadnych kont";
    if (type === "execution" || type === "trade") return "Nie dodano jeszcze żadnych transakcji";
    if (type === "payout") return "Nie dodano jeszcze żadnych payoutów";
    if (type === "expense") return "Nie dodano jeszcze żadnych wydatków";
    return "Nie znaleziono zapisów";
  }
  function renderSettingsModule() {
    const total = data.accounts.length + data.tradeIdeas.length + data.executions.length + data.payouts.length + data.notes.length + data.psychology.length + data.expenses.length + data.expenseCategories.length;
    const databaseStatus = cloudWorkspaceExists ? "SQLite · zapisane rekordy są w Twojej bazie." : "SQLite · baza jest pusta i zapisze pierwszy rekord po dodaniu danych.";
    const body = `<div class="settings-grid"><div class="form-help"><strong>Baza danych SQLite</strong><br>${escapeHtml(databaseStatus)} Trader OS zapisuje dane wyłącznie we własnej bazie. Zdjęcia z dziennika i pliki do wydatków są zapisane razem z rekordami.</div><div class="form-help"><strong>Twoje dane</strong><br>${escapeHtml(String(data.tradeIdeas.length))} Trade Ideas · ${escapeHtml(String(data.executions.length))} egzekucji · ${escapeHtml(String(data.accounts.length))} kont · ${escapeHtml(String(data.payouts.length))} payoutów · ${escapeHtml(String(data.expenses.length))} wydatków · ${escapeHtml(String(data.notes.length + data.psychology.length))} notatek.</div><div class="settings-actions"><button class="button button-quiet" data-action="import">Importuj JSON lub CSV</button><button class="button button-primary" data-action="export">Eksportuj kopię JSON</button><button class="button button-quiet" data-action="clear-data">Usuń wszystkie swoje dane</button><button class="button button-quiet" data-action="logout">Wyloguj się</button></div></div>`;
    return modulePanel("Dane i prywatność", total + " zapisów", body) + '<div class="import-guide"><strong>Import CSV:</strong> konta — <code>firmName,label,status,payoutLimit,openedAt</code>; legacy egzekucje — <code>ideaName,symbol,firmName,date,pnlPerAccount,accountCountAtExecution</code>; payouty — <code>firmName,amount,date,accountId</code>. Import JSON przyjmuje kopię utworzoną przez Eksportuj. Legacy import zachowuje snapshot mnożnika historycznych kont.</div>';
  }
  function renderReportsModule(page) {
    const pnl = totalPnl(data.executions);
    const results = data.tradeIdeas.map(function (idea) { return ideaPortfolioPnl(idea.id); });
    const wins = results.filter(function (item) { return item > 0; }).length;
    const winRate = results.length ? (wins / results.length * 100).toFixed(1) + "%" : "—";
    const body = data.executions.length
      ? '<div class="report-strip"><div class="report-number"><span>Łączny P&amp;L</span><strong class="' + (pnl > 0 ? "positive" : pnl < 0 ? "negative" : "") + '">' + escapeHtml(fmtMoney(pnl)) + '</strong></div><div class="report-number"><span>Transakcje</span><strong>' + data.tradeIdeas.length + '</strong></div><div class="report-number"><span>Win rate</span><strong>' + winRate + '</strong></div></div><div class="import-guide">Wyniki są sumowane z rzeczywistych egzekucji na wybranych kontach. Każda transakcja jest liczona raz w win rate.</div>'
      : emptyModule("Brak wyników do analizy", "add-trade", "Dodaj transakcję");
    return '<section class="module-stats">' + moduleStat("Trade Ideas", data.tradeIdeas.length) + moduleStat("Egzekucje", data.executions.length) + moduleStat("P&amp;L portfela", fmtMoney(pnl)) + "</section>" + modulePanel(page, "Na podstawie Twoich danych", body);
  }
  function renderCalendarModule() {
    const monthStart = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1);
    const monthEnd = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0);
    const monthLabel = new Intl.DateTimeFormat("pl-PL", { month: "long", year: "numeric" }).format(monthStart);
    if (!selectedCalendarDay || selectedCalendarDay.slice(0, 7) !== monthKey(monthStart)) selectedCalendarDay = dateKey(monthStart);
    const daily = new Map();
    data.executions.forEach(function (execution) {
      const key = dateKey(new Date(execution.date));
      if (!daily.has(key)) daily.set(key, []);
      daily.get(key).push(execution);
    });
    const weekdays = ["Pon", "Wt", "Śr", "Czw", "Pt", "Sob", "Ndz"];
    const dayHeadings = weekdays.map(function (day) { return '<div class="calendar-weekday">' + day + '</div>'; }).join("");
    const leadingDays = (monthStart.getDay() + 6) % 7;
    const weekCount = Math.ceil((leadingDays + monthEnd.getDate()) / 7);
    let cells = "";
    let weeklySummary = "";
    function ideaCount(records) {
      const ideas = new Set(records.map(function (execution) { return execution.ideaId; }).filter(Boolean));
      return ideas.size + records.filter(function (execution) { return !execution.ideaId; }).length;
    }
    function tradeLabel(count) {
      if (count === 1) return "1 transakcja";
      if (count >= 2 && count <= 4) return count + " transakcje";
      return count + " transakcji";
    }
    function shortDate(date) { return new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "short" }).format(date); }
    for (let week = 0; week < weekCount; week += 1) {
      const weekRecords = [];
      const weekDates = [];
      for (let weekday = 0; weekday < 7; weekday += 1) {
        const day = week * 7 + weekday - leadingDays + 1;
        if (day < 1 || day > monthEnd.getDate()) {
          cells += '<div class="calendar-cell calendar-cell-empty" aria-hidden="true"></div>';
          continue;
        }
        const date = new Date(monthStart.getFullYear(), monthStart.getMonth(), day);
        const key = dateKey(date);
        const records = daily.get(key) || [];
        const pnl = totalPnl(records);
        const weekend = isWeekendDate(date);
        weekDates.push(date);
        weekRecords.push.apply(weekRecords, records);
        const tone = records.length && pnl > 0 ? " calendar-day-profit" : records.length && pnl < 0 ? " calendar-day-loss" : " calendar-day-neutral";
        const amount = records.length ? '<strong class="calendar-day-pnl ' + (pnl > 0 ? "positive" : pnl < 0 ? "negative" : "") + '" data-short="' + escapeHtml(fmtMoney(pnl, true)) + '" title="' + escapeHtml(fmtMoney(pnl)) + '">' + escapeHtml(fmtMoney(pnl)) + '</strong>' : "";
        const trades = ideaCount(records);
        const count = records.length ? '<span class="calendar-trade-count" data-count="' + trades + '" title="' + escapeHtml(tradeLabel(trades)) + '">' + escapeHtml(tradeLabel(trades)) + '</span>' : "";
        const weekendText = weekend ? ", weekend, nowe transakcje wyłączone" : "";
        cells += '<button type="button" class="calendar-cell calendar-day' + tone + (weekend ? " calendar-weekend-day" : "") + (selectedCalendarDay === key ? " selected" : "") + (records.length ? " has-trades" : "") + '" data-day="' + key + '" title="' + escapeHtml(weekend ? "Weekend jest nieaktywny dla nowych transakcji." : shortDate(date)) + '" aria-label="' + escapeHtml(shortDate(date) + (records.length ? ", " + tradeLabel(trades) + ", " + fmtMoney(pnl) : ", brak transakcji") + weekendText) + '"><span class="calendar-day-top"><span class="calendar-day-number">' + day + '</span>' + amount + '</span>' + count + '</button>';
      }
      const weeklyPnl = totalPnl(weekRecords);
      const count = ideaCount(weekRecords);
      const startLabel = weekDates.length ? shortDate(weekDates[0]) : "";
      const endLabel = weekDates.length ? shortDate(weekDates[weekDates.length - 1]) : "";
      const dateRange = startLabel === endLabel ? startLabel : startLabel + " – " + endLabel;
      const firstInMonth = weekDates[0];
      const isSelectedWeek = weekDates.some(function (date) { return dateKey(date) === selectedCalendarDay; });
      weeklySummary += '<button type="button" class="calendar-week-summary-card' + (isSelectedWeek ? " selected" : "") + '" data-day="' + (firstInMonth ? dateKey(firstInMonth) : selectedCalendarDay) + '"><span class="calendar-week-title"><strong>Tydzień ' + (week + 1) + '</strong><small>' + escapeHtml(dateRange) + '</small></span><strong class="calendar-week-pnl ' + (weeklyPnl > 0 ? "positive" : weeklyPnl < 0 ? "negative" : "") + '">' + escapeHtml(fmtMoney(weeklyPnl)) + '</strong><span class="calendar-week-count">' + escapeHtml(tradeLabel(count)) + '</span></button>';
    }
    const selected = daily.get(selectedCalendarDay) || [];
    const selectedDate = new Date(selectedCalendarDay + "T12:00:00");
    const selectedGroups = new Map();
    selected.forEach(function (execution, index) {
      const key = execution.ideaId || "execution_" + (execution.id || index);
      if (!selectedGroups.has(key)) selectedGroups.set(key, []);
      selectedGroups.get(key).push(execution);
    });
    const selectedRows = Array.from(selectedGroups.entries()).map(function (entry) {
      const ideaId = entry[0];
      const executions = entry[1];
      const idea = data.tradeIdeas.find(function (item) { return item.id === ideaId; }) || {
        id: null,
        name: executions[0] && (executions[0].ideaName || executions[0].name) || "Transakcja",
        symbol: executions[0] && executions[0].symbol || "",
        createdAt: executions[0] && executions[0].date || null
      };
      return renderTradeDetailCard(idea, executions, "calendar");
    }).join("");
    const weekendSelected = isWeekendDate(selectedDate);
    const selectedBody = selected.length
      ? '<div class="calendar-selected-list">' + selectedRows + '</div>'
      : emptyModule(weekendSelected ? "Weekend jest nieaktywny" : "Brak transakcji tego dnia", weekendSelected ? "" : "add-trade", weekendSelected ? "" : "Dodaj transakcję");
    const selectedCount = selectedGroups.size;
    const selectedSummary = tradeLabel(selectedCount) + " · " + selected.length + (selected.length === 1 ? " egzekucja" : " egzekucji") + " · " + fmtMoney(totalPnl(selected));
    return modulePanel("Kalendarz transakcji", data.executions.length + " egzekucji · " + monthLabel, '<div class="calendar-toolbar"><button type="button" class="small-action" data-action="calendar-prev">← Poprzedni</button><strong>' + escapeHtml(monthLabel) + '</strong><button type="button" class="small-action" data-action="calendar-next">Następny →</button><button type="button" class="small-action" data-action="calendar-today">Dzisiaj</button></div><div class="calendar-layout"><aside class="calendar-week-summary"><div class="calendar-week-summary-heading"><strong>Podsumowanie</strong><span>tygodniowe</span></div><div class="calendar-week-list">' + weeklySummary + '</div></aside><div class="calendar-main"><div class="calendar-month-grid">' + dayHeadings + cells + '</div></div></div><div class="calendar-legend"><span><i class="calendar-legend-dot profit"></i>Zysk</span><span><i class="calendar-legend-dot loss"></i>Strata</span><span><i class="calendar-legend-dot neutral"></i>Brak transakcji</span><span><i class="calendar-legend-dot weekend"></i>Weekend · nowe transakcje wyłączone</span><small>P&amp;L w USD · liczba unikalnych Trade Ideas</small></div><div class="calendar-selected-heading"><h3>' + escapeHtml(fmtDate(selectedDate, false)) + '</h3><span>' + escapeHtml(selectedSummary) + '</span></div>' + selectedBody);
  }
  function dateKey(date) {
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
  }
  function monthKey(date) { return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0"); }

  function renderEvaluationsModule() {
    const evaluations = data.accounts.filter(function (account) { return account.accountType === "evaluation"; });
    const passed = evaluations.filter(function (account) { return account.evaluationStatus === "passed"; }).length;
    const failed = evaluations.filter(function (account) { return account.evaluationStatus === "failed"; }).length;
    const inProgress = evaluations.length - passed - failed;
    const groups = new Map();
    evaluations.forEach(function (account) {
      const key = account.evaluationBatchId || account.id;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(account);
    });
    let panels;
    if (!evaluations.length) panels = emptyModule("Nie dodano jeszcze kont ewaluacyjnych", "add-evaluation-batch", "Dodaj konta ewaluacyjne");
    else panels = Array.from(groups.entries()).map(function (entry) {
      const members = entry[1];
      const first = members[0];
      const heading = (first.firmName || "Prop firma") + (first.evaluationBatchName ? " · " + first.evaluationBatchName : "");
      const table = '<div class="module-table-wrap"><table class="data-table evaluation-table"><thead><tr><th>KONTO</th><th>ETAP</th><th>STATUS</th><th>CEL</th><th>WYNIK ETAPU</th><th>POSTĘP</th><th></th></tr></thead><tbody>' + members.map(function (account) {
        const pnl = accountEvaluationPnl(account);
        const target = Number(account.evaluationTarget) || 0;
        const progress = target > 0 ? Math.max(0, Math.min(100, pnl / target * 100)) : 0;
        const status = EVALUATION_STATUS_LABELS[account.evaluationStatus] || EVALUATION_STATUS_LABELS.in_progress;
        const finalStage = Number(account.evaluationStageCount || 2) === 1 || account.evaluationPhase === "phase2";
        const action = finalStage ? '<button class="small-action" data-action="pass-evaluation" data-id="' + escapeHtml(account.id) + '">Zaliczone</button>' : '<button class="small-action" data-action="advance-evaluation" data-id="' + escapeHtml(account.id) + '">Następny etap</button>';
        return '<tr><td>' + escapeHtml(account.label) + '</td><td>' + escapeHtml(EVALUATION_PHASES[account.evaluationPhase] || "Etap 1") + '</td><td><span class="status-pill">' + escapeHtml(status) + '</span></td><td>' + escapeHtml(fmtMoney(target)) + '</td><td class="' + (pnl > 0 ? "positive" : pnl < 0 ? "negative" : "") + '">' + escapeHtml(fmtMoney(pnl)) + '</td><td><div class="evaluation-progress"><span style="width:' + progress.toFixed(1) + '%"></span></div><small>' + (target ? progress.toFixed(0) + "%" : "Ustaw cel") + '</small></td><td><span class="row-actions">' + (account.evaluationStatus === "in_progress" ? action + '<button class="small-action danger" data-action="fail-evaluation" data-id="' + escapeHtml(account.id) + '">Nie zaliczone</button>' : "") + '<button class="small-action" data-action="edit-account" data-id="' + escapeHtml(account.id) + '">Edytuj</button></span></td></tr>';
      }).join("") + '</tbody></table></div>';
      const history = members.filter(function (account) { return Array.isArray(account.evaluationHistory) && account.evaluationHistory.length; }).map(function (account) {
        return '<div class="evaluation-history-row"><strong>' + escapeHtml(account.label) + '</strong><span>' + account.evaluationHistory.map(function (stage) { return escapeHtml(EVALUATION_PHASES[stage.phase] || "Etap") + " · " + escapeHtml(EVALUATION_STATUS_LABELS[stage.status] || stage.status) + " · " + escapeHtml(fmtMoney(stage.pnl)) + " · " + escapeHtml(fmtDate(stage.completedAt, false)); }).join(" / ") + '</span></div>';
      }).join("");
      return modulePanel(heading, members.length + (members.length === 1 ? " konto" : " kont") + " · " + (EVALUATION_PHASES[first.evaluationPhase] || "Etap 1"), table + (history ? '<div class="evaluation-history"><div class="detail-label">Historia etapów</div>' + history + '</div>' : ""));
    }).join("");
    const guide = '<div class="import-guide"><strong>Postęp opiera się na wpisanych wynikach.</strong> Etap zmienia się ręcznie, bo warunki firm obejmują też inne zasady niż sam cel P&amp;L. Dodanie grupy wymaga nazw kont z Twojej listy; aplikacja nie tworzy fikcyjnych identyfikatorów.</div>';
    return '<section class="module-stats">' + moduleStat("Konta ewaluacyjne", evaluations.length) + moduleStat("W trakcie", inProgress) + moduleStat("Zaliczone", passed) + moduleStat("Nie zaliczone", failed) + '</section>' + panels + guide;
  }

  function renderEconomicCalendarModule() {
    const currencyControls = ["USD", "EUR"].map(function (currency) {
      return '<label class="eco-filter"><input type="checkbox" data-eco-currency="' + currency + '"' + (economicCurrencies.includes(currency) ? " checked" : "") + '> ' + currency + '</label>';
    }).join("");
    const impacts = [{ value: "1", label: "Wysoki", tone: "high" }, { value: "0", label: "Średni", tone: "medium" }, { value: "-1", label: "Niski", tone: "low" }].map(function (impact) {
      return '<label class="eco-filter"><input type="checkbox" data-eco-impact="' + impact.value + '"' + (economicImpacts.includes(impact.value) ? " checked" : "") + '> <i class="impact-dot ' + impact.tone + '"></i>' + impact.label + '</label>';
    }).join("");
    return '<section class="panel economic-panel"><div class="module-panel-title"><h2>Wydarzenia EUR i USD</h2><span>Dane zewnętrzne · aktualizowane przez TradingView</span></div><div class="eco-controls"><fieldset><legend>Waluty</legend>' + currencyControls + '</fieldset><fieldset><legend>Wpływ</legend>' + impacts + '</fieldset></div><div class="economic-widget-frame" id="economicWidgetFrame"><div class="tradingview-widget-container" id="tvEventsWidget"><div class="tradingview-widget-container__widget"></div><div class="tradingview-widget-copyright"><a href="https://www.tradingview.com/economic-calendar/" target="_blank" rel="noopener">Economic Calendar</a> by TradingView</div></div></div><div class="eco-source-note">Kalendarz pobiera bieżące wydarzenia z widżetu TradingView. Godziny wyświetla dostawca. Jeśli widget jest zablokowany przez przeglądarkę lub sieć, otwórz kalendarz bezpośrednio u dostawcy.</div><a class="subtle-link" href="https://www.tradingview.com/economic-calendar/" target="_blank" rel="noopener">Otwórz kalendarz TradingView ↗</a></section>';
  }
  function loadEconomicCalendar() {
    const widget = document.getElementById("tvEventsWidget");
    if (!widget) return;
    const key = economicCurrencies.slice().sort().join(",") + "|" + economicImpacts.slice().sort().join(",");
    ecoWidgetKey = key;
    const frame = widget.querySelector(".tradingview-widget-container__widget");
    widget.querySelectorAll("iframe,script").forEach(function (element) { element.remove(); });
    frame.innerHTML = "";
    if (!economicCurrencies.length || !economicImpacts.length) {
      frame.innerHTML = '<div class="plain-empty-note">Wybierz co najmniej jedną walutę i kategorię wpływu.</div>';
      return;
    }
    const config = { colorTheme: "light", isTransparent: false, width: "100%", height: 650, locale: "en", importanceFilter: economicImpacts.slice().sort().join(","), currencyFilter: economicCurrencies.slice().sort().join(",") };
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-events.js";
    script.text = JSON.stringify(config);
    script.onerror = function () { if (ecoWidgetKey === key) frame.innerHTML = '<div class="eco-fallback">Nie udało się pobrać kalendarza. Sprawdź połączenie lub otwórz go bezpośrednio na TradingView.</div>'; };
    widget.appendChild(script);
    window.setTimeout(function () {
      if (ecoWidgetKey === key && !widget.querySelector("iframe")) frame.innerHTML = '<div class="eco-fallback">Kalendarz nie odpowiedział w tej przeglądarce. Otwórz kalendarz TradingView bezpośrednio.</div>';
    }, 9000);
  }

  function renderNotesModule(type) {
    const records = data[type] || [];
    const isPsychology = type === "psychology";
    const emptyTitle = isPsychology ? "Nie dodano jeszcze wpisów psychologicznych" : "Nie dodano jeszcze notatek";
    const action = isPsychology ? "add-psychology" : "add-note";
    const rows = records.slice().sort(function (a, b) { return new Date(b.date || 0) - new Date(a.date || 0); }).map(function (record) {
      return '<article class="note-card"><div><span class="detail-label">' + escapeHtml(fmtDate(record.date, true)) + '</span><h3>' + escapeHtml(record.title || (isPsychology ? "Wpis procesu" : "Notatka")) + '</h3><p>' + escapeHtml(record.body || "") + '</p>' + (isPsychology && record.mood ? '<span class="note-mood">Samopoczucie: ' + escapeHtml(record.mood) + '</span>' : "") + '</div><div class="note-card-actions"><button class="small-action" data-action="edit-' + (isPsychology ? "psychology" : "note") + '" data-id="' + escapeHtml(record.id) + '">Edytuj</button><button class="small-action danger" data-action="delete-' + (isPsychology ? "psychology" : "note") + '" data-id="' + escapeHtml(record.id) + '">Usuń</button></div></article>';
    }).join("");
    return '<section class="module-stats">' + moduleStat(isPsychology ? "Wpisy procesu" : "Notatki", records.length) + '</section>' + modulePanel(isPsychology ? "Psychology & Discipline" : "Twoje notatki", records.length + " zapisów", records.length ? '<div class="note-list">' + rows + '</div>' : emptyModule(emptyTitle, action, isPsychology ? "Dodaj wpis" : "Dodaj notatkę"));
  }

  function openRecordModal(type, id, parentId) {
    currentRecordType = type;
    currentRecord = id ? findRecord(type, id) : null;
    if (id && !currentRecord) return;
    currentRecordParentId = type === "execution" ? (currentRecord ? currentRecord.ideaId : parentId) : null;
    currentRecordScope = type === "expense" ? (currentRecord ? currentRecord.scope : parentId) : type === "expenseCategory" ? (currentRecord ? currentRecord.scope : parentId) : null;
    const edit = Boolean(currentRecord);
    pendingImages = type === "trade" && currentRecord && Array.isArray(currentRecord.attachments) ? currentRecord.attachments.slice() : [];
    pendingExpenseFiles = type === "expense" && currentRecord && Array.isArray(currentRecord.attachments) ? currentRecord.attachments.slice() : [];
    const titles = { trade: edit ? "Edytuj Trade Idea" : "Dodaj transakcję", execution: edit ? "Edytuj egzekucję" : "Dodaj egzekucję", account: edit ? "Edytuj konto" : "Dodaj konto", payout: edit ? "Edytuj payout" : "Dodaj payout", evaluationBatch: "Dodaj konta ewaluacyjne", note: edit ? "Edytuj notatkę" : "Dodaj notatkę", psychology: edit ? "Edytuj wpis" : "Dodaj wpis psychologiczny", expense: edit ? "Edytuj wydatek" : "Dodaj wydatek", expenseCategory: "Dodaj kategorię wydatków" };
    const descriptions = {
      trade: edit ? "Zmień dane Trade Idea bez naruszania zapisanych egzekucji." : "Dodaj Trade Idea i powiąż ją z kontami z Account Managera.",
      execution: "Zapisz wynik tej pozycji na jednym koncie z Account Managera.",
      account: "Dodaj własne konto i ustaw jego bieżący status oraz opcjonalny limit wypłat.",
      payout: "Zapisz otrzymaną wypłatę. Możesz powiązać ją z kontem, aby śledzić jego limit.",
      evaluationBatch: "Wklej nazwy kont, które już masz. Każda linia utworzy osobne konto ewaluacyjne w Account Managerze.",
      note: "Zapisz własną notatkę tradingową.",
      psychology: "Zapisz własny wpis o procesie, emocjach lub dyscyplinie.",
      expense: currentRecordScope === "trading" ? "Zapisz pojedynczy koszt tradingowy wraz z kategorią i dokumentami." : "Zapisz wydatek osobisty, przypisz kategorię i dołącz dokumenty.",
      expenseCategory: currentRecordScope === "trading" ? "Dodaj własną kategorię kosztów tradingowych." : "Dodaj własną kategorię wydatków osobistych."
    };
    document.getElementById("modalTitle").textContent = titles[type];
    document.getElementById("modalDescription").textContent = descriptions[type];
    document.querySelector(".modal-kicker").innerHTML = '<span class="live-dot"></span> PROJECT 30 · ' + escapeHtml(currentPage.toUpperCase());
    recordForm.innerHTML = recordFormHtml(type, currentRecord);
    if (type === "trade") renderPendingImages();
    if (type === "expense") renderPendingExpenseFiles();
    if (type === "account") toggleEvaluationFields();
    if (type === "evaluationBatch") updateEvaluationCount();
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const first = recordForm.querySelector("input,select");
    if (first) first.focus();
  }
  function findRecord(type, id) {
    const key = type === "trade" ? "tradeIdeas" : type === "execution" ? "executions" : type === "account" ? "accounts" : type === "payout" ? "payouts" : type === "psychology" ? "psychology" : type === "expense" ? "expenses" : type === "expenseCategory" ? "expenseCategories" : "notes";
    return data[key].find(function (item) { return item.id === id; }) || null;
  }
  function inputField(label, name, value, attrs) {
    return '<label>' + label + '<input name="' + name + '" value="' + escapeHtml(value == null ? "" : value) + '" ' + (attrs || "") + "></label>";
  }
  function recordFormHtml(type, record) {
    const item = record || {};
    if (type === "expenseCategory") {
      return inputField("Nazwa kategorii", "name", item.name || "", 'required maxlength="80" placeholder="Wpisz własną nazwę"') + '<div class="form-help">Kategoria będzie dostępna tylko w sekcji ' + escapeHtml(expenseScopePage(currentRecordScope)) + '.</div>' + formActions(editButtonText(record));
    }
    if (type === "expense") {
      const categories = data.expenseCategories.filter(function (category) { return category.scope === currentRecordScope; }).slice().sort(function (a, b) { return a.name.localeCompare(b.name, "pl"); });
      const options = categories.map(function (category) { return '<option value="' + escapeHtml(category.id) + '"' + (item.categoryId === category.id ? ' selected' : '') + '>' + escapeHtml(category.name) + '</option>'; }).join("");
      const vendorLabel = currentRecordScope === "trading" ? "Prop firma / dostawca (opcjonalnie)" : "Dostawca (opcjonalnie)";
      return inputField("Nazwa wydatku", "title", item.title || "", 'required maxlength="140" placeholder="Np. opłata za aktywację konta"') +
        '<div class="form-row">' + inputField("Kwota · USD", "amount", item.amount == null ? "" : item.amount, 'type="number" min="0.01" step="0.01" required') + inputField("Data", "date", item.date ? localDateTimeValue(new Date(item.date)) : localDateTimeValue(new Date()), 'type="datetime-local" required') + '</div>' +
        '<div class="form-row"><label>Kategoria<select name="categoryId" required><option value="">Wybierz kategorię</option>' + options + '</select></label>' + inputField(vendorLabel, "vendor", item.vendor || item.propFirm || "", 'maxlength="120"') + '</div>' +
        (!categories.length ? '<div class="form-help">Najpierw dodaj kategorię w tej sekcji, aby przypisać ją do wydatku.</div>' : '') +
        '<label>Opis (opcjonalnie)<textarea name="note" rows="2" maxlength="600">' + escapeHtml(item.note || "") + '</textarea></label>' +
        '<label>Faktury i inne pliki<input type="file" id="expenseFiles" accept=".pdf,.jpg,.jpeg,.png,.webp,.gif,.doc,.docx,.xls,.xlsx,.csv,.txt,application/pdf,image/*" multiple><small>Maksymalnie 5 plików i 2,5 MB łącznie na wydatek. Pliki są zapisywane z rekordem w bazie Trader OS.</small></label><div id="expenseFilePreview" class="expense-file-preview"></div>' +
        formActions(editButtonText(record));
    }
    if (type === "trade") {
      const existing = record ? executionsForIdea(item.id) : [];
      let executionFields = "";
      if (record) {
        const history = existing.length ? existing.map(function (execution) {
          const linked = Object.prototype.hasOwnProperty.call(execution, "accountId");
          const label = linked ? (executionFirmName(execution) + " · " + (executionAccountLabel(execution) || "Konto")) : (executionFirmName(execution) + " · zapis historyczny");
          const access = linked ? '<span class="detail-label">Edytuj egzekucję z karty transakcji</span>' : '<span class="detail-label">Historia tylko do odczytu</span>';
          return '<div class="execution-history-row"><span><strong>' + escapeHtml(label) + '</strong><small>' + escapeHtml(fmtDate(execution.date, true)) + ' · ' + escapeHtml(fmtMoney(portfolioPnl(execution))) + '</small></span>' + access + '</div>';
        }).join("") : '<div class="plain-empty-note">Ta Trade Idea nie ma jeszcze egzekucji.</div>';
        executionFields = '<div class="form-help">Edycja tych pól zmienia opis Trade Idea. Historia egzekucji, daty, konta i wyniki pozostają bez zmian.</div><section class="execution-history"><div class="field-label">Zapisane egzekucje</div>' + history + '</section>';
      } else {
        const grouped = new Map();
        data.accounts.forEach(function (account) {
          const key = account.firmName || "Bez nazwy firmy";
          if (!grouped.has(key)) grouped.set(key, []);
          grouped.get(key).push(account);
        });
        const accountPicker = data.accounts.length ? Array.from(grouped.entries()).map(function (entry) {
          const rows = entry[1].map(function (account) {
            const status = STATUS_LABELS[account.status] || "Aktywne";
            return '<div class="account-option-row"><label class="account-option"><input type="checkbox" name="accountIds" value="' + escapeHtml(account.id) + '"><span><strong>' + escapeHtml(account.label) + '</strong><small>' + escapeHtml(ACCOUNT_TYPES[account.accountType] || "Funded") + " · " + escapeHtml(status) + '</small></span></label><label class="account-pnl-override"><span>USD na to konto</span><input type="number" step="0.01" name="accountPnl_' + escapeHtml(account.id) + '" placeholder="wspólny wynik"></label></div>';
          }).join("");
          return '<section class="account-option-group"><h4>' + escapeHtml(entry[0]) + '</h4>' + rows + '</section>';
        }).join("") : '<div class="account-picker-empty">Dodaj rzeczywiste konta w <button type="button" class="text-button" data-nav="Account Manager">Account Managerze</button>, aby przypisać je do transakcji.</div>';
        const selectedDate = currentPage === "Trading Calendar" && selectedCalendarDay ? new Date(selectedCalendarDay + "T12:00:00") : new Date();
        const date = weekdaySafeDate(selectedDate);
        executionFields = inputField("Data i czas", "date", localDateTimeValue(date), 'type="datetime-local" required') +
          '<div class="field-label">Wybierz konta z Account Managera</div><div class="account-picker">' + accountPicker + '</div>' +
          inputField("Wspólny P&amp;L na konto (USD)", "pnlPerAccount", "", 'type="number" step="0.01" required') +
          '<div class="form-help">Kwota wspólna dotyczy zaznaczonych kont. Wpisz indywidualny wynik w wierszu konta, jeśli różni się od wspólnego. Nowe egzekucje można zapisywać od poniedziałku do piątku.</div>';
      }
      return inputField("Nazwa / ID Trade Idea", "idea", item.name || "", 'required maxlength="120"') +
        '<div class="form-row">' + inputField("Instrument", "symbol", item.symbol || "", 'required maxlength="32"') + inputField("Risk to reward · druga wartość stosunku 1:R", "riskReward", item.riskReward || "", 'type="number" min="0.01" step="0.01"') + '</div>' +
        '<div class="form-row">' + inputField("Cena wejścia (opcjonalnie)", "entryPrice", item.entryPrice == null ? "" : item.entryPrice, 'type="number" min="0.00001" step="0.00001"') + inputField("Take profit · TP (opcjonalnie)", "takeProfit", item.takeProfit == null ? "" : item.takeProfit, 'type="number" min="0.00001" step="0.00001"') + inputField("Stop loss · SL (opcjonalnie)", "stopLoss", item.stopLoss == null ? "" : item.stopLoss, 'type="number" min="0.00001" step="0.00001"') + '</div>' +
        executionFields +
        '<label>Krótki opis / co wydarzyło się podczas transakcji<textarea name="description" rows="3" maxlength="1200">' + escapeHtml(item.description || "") + '</textarea></label>' +
        '<label>Co czułem podczas transakcji?<textarea name="feelings" rows="2" maxlength="700">' + escapeHtml(item.feelings || "") + '</textarea></label>' +
        '<label>Dlaczego wyszedłem?<textarea name="exitReason" rows="2" maxlength="700">' + escapeHtml(item.exitReason || "") + '</textarea></label>' +
        '<label>Zdjęcia wykresu lub transakcji<input type="file" id="tradeImages" accept="image/*" multiple><small>Zdjęcia są przechowywane lokalnie razem z wpisem. Maksymalnie 6 na Trade Idea.</small></label><div id="imagePreview" class="image-preview-grid"></div>' +
        formActions(editButtonText(record));
    }
    if (type === "execution") {
      const idea = data.tradeIdeas.find(function (candidate) { return candidate.id === currentRecordParentId; });
      if (!idea) return '<div class="form-help">Nie znaleziono Trade Idea dla tej egzekucji.</div>' + formActions("Zapisz");
      const options = data.accounts.map(function (account) {
        return '<option value="' + escapeHtml(account.id) + '"' + (item.accountId === account.id ? " selected" : "") + '>' + escapeHtml(account.firmName + " · " + account.label + " · " + (STATUS_LABELS[account.status] || "Aktywne")) + "</option>";
      }).join("");
      const selectedDate = currentPage === "Trading Calendar" && selectedCalendarDay ? new Date(selectedCalendarDay + "T12:00:00") : new Date();
      const initialDate = weekdaySafeDate(item.date ? new Date(item.date) : selectedDate);
      return '<div class="form-help"><strong>' + escapeHtml(idea.name) + " · " + escapeHtml(idea.symbol) + '</strong><br>Ta egzekucja pozostaje osobnym zapisem na wybranym koncie.</div>' +
        '<label>Konto z Account Managera<select name="accountId" required><option value="">Wybierz konto</option>' + options + '</select></label>' +
        inputField("Data i czas", "date", localDateTimeValue(initialDate), 'type="datetime-local" required') +
        inputField("Wynik na tym koncie · USD", "pnlPerAccount", item.pnlPerAccount == null ? "" : item.pnlPerAccount, 'type="number" step="0.01" required') +
        formActions(editButtonText(record));
    }
    if (type === "account") {
      const statuses = Object.keys(STATUS_LABELS).map(function (key) {
        return '<option value="' + key + '"' + ((item.status || "active") === key ? " selected" : "") + ">" + STATUS_LABELS[key] + "</option>";
      }).join("");
      const accountTypeOptions = Object.keys(ACCOUNT_TYPES).map(function (key) { return '<option value="' + key + '"' + ((item.accountType || "funded") === key ? " selected" : "") + ">" + ACCOUNT_TYPES[key] + "</option>"; }).join("");
      const phaseOptions = Object.keys(EVALUATION_PHASES).map(function (key) { return '<option value="' + key + '"' + ((item.evaluationPhase || "phase1") === key ? " selected" : "") + ">" + EVALUATION_PHASES[key] + "</option>"; }).join("");
      const evalStatusOptions = Object.keys(EVALUATION_STATUS_LABELS).map(function (key) { return '<option value="' + key + '"' + ((item.evaluationStatus || "in_progress") === key ? " selected" : "") + ">" + EVALUATION_STATUS_LABELS[key] + "</option>"; }).join("");
      const stageCountOptions = [1, 2].map(function (count) { return '<option value="' + count + '"' + (Number(item.evaluationStageCount || 2) === count ? " selected" : "") + ">" + count + (count === 1 ? " etap" : " etapy") + "</option>"; }).join("");
      return '<div class="form-row">' + inputField("Prop firma", "firmName", item.firmName || "", 'required maxlength="120"') + inputField("Nazwa lub numer konta", "label", item.label || "", 'required maxlength="120"') + "</div>" +
        '<div class="form-row"><label>Status<select name="status">' + statuses + "</select></label>" + inputField("Maksymalna liczba payoutów (opcjonalnie)", "payoutLimit", item.payoutLimit == null ? "" : item.payoutLimit, 'type="number" min="1" step="1"') + "</div>" +
        '<label>Rodzaj konta<select name="accountType">' + accountTypeOptions + '</select></label>' +
        '<div id="evaluationFields" class="evaluation-fields"><div class="form-row"><label>Liczba etapów<select name="evaluationStageCount">' + stageCountOptions + '</select></label><label>Etap bieżący<select name="evaluationPhase">' + phaseOptions + '</select></label></div><div class="form-row"><label>Status ewaluacji<select name="evaluationStatus">' + evalStatusOptions + '</select></label></div>' +
        '<div class="form-row">' + inputField("Cel P&amp;L etapu (USD)", "evaluationTarget", item.evaluationTarget == null ? "" : item.evaluationTarget, 'type="number" step="0.01" min="0"') + inputField("Nazwa grupy (opcjonalnie)", "evaluationBatchName", item.evaluationBatchName || "", 'maxlength="120"') + '</div></div>' +
        inputField("Data dodania (opcjonalnie)", "openedAt", item.openedAt ? localDateTimeValue(new Date(item.openedAt)) : "", 'type="datetime-local"') +
        '<div class="form-help">Każde konto jest osobnym zapisem. Liczbę kont można dowolnie zwiększać.</div>' +
        formActions(editButtonText(record));
    }
    if (type === "evaluationBatch") {
      const phaseOptions = Object.keys(EVALUATION_PHASES).map(function (key) { return '<option value="' + key + '">' + EVALUATION_PHASES[key] + "</option>"; }).join("");
      const stageCountOptions = '<option value="1">1 etap</option><option value="2" selected>2 etapy</option>';
      return '<div class="form-row">' + inputField("Prop firma", "firmName", "", 'required maxlength="120"') + inputField("Nazwa grupy", "batchName", "", 'required maxlength="120"') + '</div>' +
        '<div class="form-row"><label>Liczba etapów<select name="evaluationStageCount">' + stageCountOptions + '</select></label><label>Etap początkowy<select name="evaluationPhase">' + phaseOptions + '</select></label></div>' +
        inputField("Cel P&amp;L na konto (USD)", "evaluationTarget", "", 'type="number" step="0.01" min="0.01" required') +
        '<label>Identyfikatory kont — po jednym w wierszu<textarea name="accountLabels" rows="7" required placeholder="Wklej nazwy kont, które już masz"></textarea></label><div class="form-help">Zostanie utworzonych <strong id="evaluationAccountCount">0</strong> kont. Wprowadzone nazwy zostaną zachowane bez automatycznego generowania przykładów.</div>' + formActions("Dodaj konta");
    }
    if (type === "note" || type === "psychology") {
      const isPsychology = type === "psychology";
      const mood = ["", "Skupiony", "Spokojny", "Niepewny", "Zniecierpliwiony", "Zmęczony", "Inny"].map(function (label) { return '<option value="' + escapeHtml(label) + '"' + (item.mood === label ? " selected" : "") + ">" + escapeHtml(label || "Wybierz") + "</option>"; }).join("");
      return inputField("Tytuł", "title", item.title || "", 'maxlength="120"') + inputField("Data i czas", "date", item.date ? localDateTimeValue(new Date(item.date)) : localDateTimeValue(new Date()), 'type="datetime-local" required') + (isPsychology ? '<label>Samopoczucie<select name="mood">' + mood + '</select></label>' : "") + '<label>' + (isPsychology ? "Notatka o procesie" : "Treść notatki") + '<textarea name="body" rows="6" required maxlength="4000">' + escapeHtml(item.body || "") + '</textarea></label>' + formActions(editButtonText(record));
    }
    const accountOptions = data.accounts.map(function (account) {
      return '<option value="' + escapeHtml(account.id) + '"' + (item.accountId === account.id ? " selected" : "") + ">" + escapeHtml(account.firmName + " · " + account.label) + "</option>";
    }).join("");
    return '<div class="form-row">' + inputField("Prop firma", "firmName", item.firmName || "", 'required maxlength="120"') + inputField("Kwota payoutu (USD)", "amount", item.amount == null ? "" : item.amount, 'type="number" min="0" step="0.01" required') + "</div>" +
      '<label>Powiązane konto (opcjonalnie)<select name="accountId"><option value="">Bez przypisanego konta</option>' + accountOptions + "</select></label>" +
      inputField("Data payoutu", "date", item.date ? localDateTimeValue(new Date(item.date)) : localDateTimeValue(new Date()), 'type="datetime-local" required') +
      '<div class="form-help">Po wybraniu konta prop firma zostanie ustawiona na podstawie jego danych.</div>' +
      formActions(editButtonText(record));
  }
  function editButtonText(record) { return record ? "Zapisz zmiany" : "Zapisz"; }
  function formActions(buttonText) {
    return '<div class="form-actions"><button type="button" class="button button-quiet" data-action="close-modal">Anuluj</button><button type="submit" class="button button-primary">' + escapeHtml(buttonText) + " <span>→</span></button></div>";
  }
  function toggleEvaluationFields() {
    const accountType = recordForm.querySelector('[name="accountType"]');
    const fields = document.getElementById("evaluationFields");
    if (fields && accountType) fields.hidden = accountType.value !== "evaluation";
  }
  function updateEvaluationCount() {
    const source = recordForm.querySelector('[name="accountLabels"]');
    const counter = document.getElementById("evaluationAccountCount");
    if (source && counter) counter.textContent = String(source.value.split(/\r?\n/).map(function (item) { return item.trim(); }).filter(Boolean).length);
  }
  function renderPendingImages() {
    const preview = document.getElementById("imagePreview");
    if (!preview) return;
    preview.innerHTML = pendingImages.map(function (item, index) {
      return '<div class="image-preview"><img src="' + escapeHtml(item.dataUrl) + '" alt="' + escapeHtml(item.name || "Podgląd zdjęcia") + '"><button type="button" aria-label="Usuń zdjęcie" data-action="remove-image" data-index="' + index + '">×</button></div>';
    }).join("");
  }
  function expenseAttachmentBytes(file) {
    if (Number.isFinite(Number(file && file.size)) && Number(file.size) > 0) return Number(file.size);
    const dataUrl = String(file && file.dataUrl || "");
    const payload = dataUrl.slice(dataUrl.indexOf(",") + 1);
    return payload ? Math.ceil(payload.length * 0.75) : 0;
  }
  function renderPendingExpenseFiles() {
    const preview = document.getElementById("expenseFilePreview");
    if (!preview) return;
    preview.innerHTML = pendingExpenseFiles.map(function (file, index) {
      const extension = String(file.name || "FILE").split(".").pop().slice(0, 4).toUpperCase();
      const size = expenseAttachmentBytes(file);
      const sizeLabel = size < 1024 ? "<1 KB" : size < 1024 * 1024 ? Math.round(size / 1024) + " KB" : (size / (1024 * 1024)).toFixed(1) + " MB";
      return '<div class="expense-pending-file"><span class="expense-file-icon">' + escapeHtml(extension) + '</span><span class="expense-pending-file-name">' + escapeHtml(file.name || "Załącznik") + '<small>' + sizeLabel + '</small></span><button type="button" class="small-action danger" data-action="remove-expense-file" data-index="' + index + '" aria-label="Usuń załącznik">Usuń</button></div>';
    }).join("") || '<div class="plain-empty-note">Nie dodano jeszcze żadnych plików.</div>';
  }
  function readFileAsDataUrl(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onerror = function () { reject(new Error("Nie udało się odczytać wybranego pliku.")); };
      reader.onload = function () { resolve(String(reader.result || "")); };
      reader.readAsDataURL(file);
    });
  }
  async function addExpenseFiles(files, input) {
    const picked = Array.from(files || []);
    if (!picked.length) return;
    const maxFiles = 5;
    const maxBytes = Math.floor(2.5 * 1024 * 1024);
    if (pendingExpenseFiles.length + picked.length > maxFiles) {
      showToast("Do jednego wydatku można dodać maksymalnie 5 plików.", true);
      if (input) input.value = "";
      return;
    }
    const mimeByExtension = { pdf: "application/pdf", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", doc: "application/msword", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", xls: "application/vnd.ms-excel", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", csv: "text/csv", txt: "text/plain" };
    const allowedMime = new Set(Object.values(mimeByExtension));
    let totalBytes = pendingExpenseFiles.reduce(function (sum, file) { return sum + expenseAttachmentBytes(file); }, 0);
    const added = [];
    expenseFilesBusy = true;
    const submitButton = recordForm.querySelector('button[type="submit"]');
    if (submitButton) submitButton.disabled = true;
    try {
      for (const file of picked) {
        const extension = String(file.name || "").split(".").pop().toLowerCase();
        const mimeType = file.type || mimeByExtension[extension] || "";
        if (!allowedMime.has(mimeType)) throw new Error("Dozwolone są pliki PDF, zdjęcia JPG/PNG/WEBP/GIF oraz dokumenty DOC/DOCX/XLS/XLSX/CSV/TXT.");
        if (!file.size || totalBytes + file.size > maxBytes) throw new Error("Łączny rozmiar załączników nie może przekraczać 2,5 MB.");
        const dataUrl = await readFileAsDataUrl(file);
        added.push({ name: file.name, mimeType: mimeType, size: file.size, dataUrl: dataUrl });
        totalBytes += file.size;
      }
      pendingExpenseFiles = pendingExpenseFiles.concat(added);
      renderPendingExpenseFiles();
      showToast("Dodano " + added.length + (added.length === 1 ? " plik." : " pliki."));
    } catch (error) {
      showToast(error.message || "Nie udało się dodać pliku.", true);
    } finally {
      expenseFilesBusy = false;
      if (submitButton) submitButton.disabled = false;
      if (input) input.value = "";
    }
  }
  function imageAsCompressedData(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onerror = function () { reject(new Error("Nie udało się odczytać obrazu.")); };
      reader.onload = function () {
        const image = new Image();
        image.onerror = function () { reject(new Error("Nie udało się przetworzyć tego obrazu.")); };
        image.onload = function () {
          const ratio = Math.min(1, 1200 / Math.max(image.naturalWidth, image.naturalHeight));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio));
          canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio));
          const context = canvas.getContext("2d");
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          resolve({ name: file.name, dataUrl: canvas.toDataURL("image/jpeg", 0.74) });
        };
        image.src = String(reader.result || "");
      };
      reader.readAsDataURL(file);
    });
  }
  async function addTradeImages(files) {
    const remaining = Math.max(0, 6 - pendingImages.length);
    if (!remaining) { showToast("Ta Trade Idea ma już limit 6 zdjęć.", true); return; }
    const imageFiles = Array.from(files || []).filter(function (file) { return /^image\//.test(file.type); }).slice(0, remaining);
    if (!imageFiles.length) { showToast("Wybierz plik graficzny.", true); return; }
    try {
      const processed = await Promise.all(imageFiles.map(imageAsCompressedData));
      pendingImages = pendingImages.concat(processed);
      renderPendingImages();
      showToast("Dodano " + processed.length + (processed.length === 1 ? " zdjęcie." : " zdjęcia."));
    } catch (error) {
      showToast(error.message || "Nie udało się dodać zdjęcia.", true);
    }
  }
  function closeModal() {
    if (expenseFilesBusy) {
      showToast("Poczekaj, aż pliki zostaną dodane.", true);
      return;
    }
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    currentRecord = null;
    currentRecordType = null;
    currentRecordParentId = null;
    currentRecordScope = null;
    pendingImages = [];
    pendingExpenseFiles = [];
  }
  async function submitRecord(event) {
    event.preventDefault();
    if (!currentRecordType) return;
    if (currentRecordType === "expense" && expenseFilesBusy) {
      showToast("Poczekaj, aż pliki zostaną dodane.", true);
      return;
    }
    const wasEditing = Boolean(currentRecord);
    const snapshot = snapshotData();
    const formData = new FormData(recordForm);
    const value = function (name) { return String(formData.get(name) || "").trim(); };
    if (currentRecordType === "execution") {
      const date = new Date(value("date"));
      const accountId = value("accountId");
      const account = data.accounts.find(function (item) { return item.id === accountId; });
      const pnl = Number(value("pnlPerAccount"));
      const originalDate = currentRecord ? dateKey(new Date(currentRecord.date)) : "";
      if (Number.isNaN(date.getTime()) || !account || !Number.isFinite(pnl)) {
        showToast("Wybierz konto, datę i poprawny wynik tej egzekucji.", true);
        return;
      }
      if (isWeekendDate(date) && (!currentRecord || dateKey(date) !== originalDate)) {
        showToast("Nowe transakcje można zapisywać od poniedziałku do piątku. Weekend w kalendarzu jest nieaktywny.", true);
        return;
      }
      const execution = Object.assign({}, currentRecord || {}, {
        id: currentRecord ? currentRecord.id : makeId("execution"),
        ideaId: currentRecord ? currentRecord.ideaId : currentRecordParentId,
        date: date.toISOString(),
        accountId: account.id,
        accountLabelAtExecution: account.label,
        firmNameAtExecution: account.firmName,
        pnlPerAccount: pnl
      });
      if (!execution.ideaId || !data.tradeIdeas.some(function (idea) { return idea.id === execution.ideaId; })) {
        showToast("Nie znaleziono Trade Idea dla tej egzekucji.", true);
        return;
      }
      if (currentRecord) data.executions = data.executions.map(function (item) { return item.id === currentRecord.id ? execution : item; });
      else data.executions.push(execution);
    } else if (currentRecordType === "trade") {
      const name = value("idea");
      const symbol = value("symbol");
      const date = currentRecord ? null : new Date(value("date"));
      const commonRaw = value("pnlPerAccount");
      const commonPnl = commonRaw === "" ? null : Number(commonRaw);
      const riskRewardRaw = value("riskReward");
      const riskReward = riskRewardRaw === "" ? null : Number(riskRewardRaw);
      const entryPriceRaw = value("entryPrice");
      const takeProfitRaw = value("takeProfit");
      const stopLossRaw = value("stopLoss");
      const entryPrice = entryPriceRaw === "" ? null : Number(entryPriceRaw);
      const takeProfit = takeProfitRaw === "" ? null : Number(takeProfitRaw);
      const stopLoss = stopLossRaw === "" ? null : Number(stopLossRaw);
      const selectedIds = currentRecord ? [] : Array.from(new Set(formData.getAll("accountIds").map(String)));
      const selectedAccounts = selectedIds.map(function (id) { return data.accounts.find(function (account) { return account.id === id; }); });
      if (!currentRecord && isWeekendDate(date)) {
        showToast("Nowe transakcje można zapisywać od poniedziałku do piątku. Weekend w kalendarzu jest nieaktywny.", true);
        return;
      }
      const invalidPrices = [entryPrice, takeProfit, stopLoss].some(function (price) { return price != null && (!Number.isFinite(price) || price <= 0); });
      if (!name || !symbol || (!currentRecord && Number.isNaN(date.getTime())) || invalidPrices || (riskReward != null && (!Number.isFinite(riskReward) || riskReward <= 0)) || selectedAccounts.some(function (account) { return !account; }) || (!currentRecord && !selectedIds.length)) {
        showToast(currentRecord ? "Uzupełnij nazwę i instrument oraz sprawdź wartości cen i R:R." : "Uzupełnij nazwę, instrument, datę i przypisz co najmniej jedno konto z Account Managera.", true);
        return;
      }
      const perAccountRows = selectedIds.map(function (id) {
        const account = data.accounts.find(function (candidate) { return candidate.id === id; });
        const individualRaw = value("accountPnl_" + id);
        const individual = individualRaw === "" ? null : Number(individualRaw);
        const pnl = individual == null ? commonPnl : individual;
        return { account: account, pnl: pnl };
      });
      if (perAccountRows.some(function (row) { return row.pnl == null || !Number.isFinite(row.pnl); })) {
        showToast("Podaj wspólny P&L albo osobny wynik dla każdego zaznaczonego konta.", true);
        return;
      }
      const idea = Object.assign({}, currentRecord || { id: makeId("idea"), createdAt: new Date().toISOString() }, {
        name: name,
        symbol: symbol,
        riskReward: riskReward,
        entryPrice: entryPrice,
        takeProfit: takeProfit,
        stopLoss: stopLoss,
        description: value("description"),
        feelings: value("feelings"),
        exitReason: value("exitReason"),
        attachments: pendingImages.slice()
      });
      if (currentRecord) data.tradeIdeas = data.tradeIdeas.map(function (item) { return item.id === currentRecord.id ? idea : item; });
      else {
        data.tradeIdeas.push(idea);
        perAccountRows.forEach(function (row) {
          data.executions.push({
            id: makeId("execution"), ideaId: idea.id, date: date.toISOString(), accountId: row.account.id,
            accountLabelAtExecution: row.account.label, firmNameAtExecution: row.account.firmName, pnlPerAccount: row.pnl
          });
        });
      }
    } else if (currentRecordType === "account") {
      const firmName = value("firmName");
      const label = value("label");
      const status = value("status");
      const limitText = value("payoutLimit");
      const payoutLimit = limitText ? Number(limitText) : null;
      const openedAtValue = value("openedAt");
      const accountType = value("accountType") || "funded";
      const evaluationPhase = value("evaluationPhase") || "phase1";
      const evaluationStatus = value("evaluationStatus") || "in_progress";
      const evaluationStageCount = Number(value("evaluationStageCount") || 2);
      const evaluationTargetRaw = value("evaluationTarget");
      const evaluationTarget = evaluationTargetRaw === "" ? null : Number(evaluationTargetRaw);
      if (!firmName || !label || !Object.prototype.hasOwnProperty.call(STATUS_LABELS, status) || !Object.prototype.hasOwnProperty.call(ACCOUNT_TYPES, accountType) || (payoutLimit != null && (!Number.isInteger(payoutLimit) || payoutLimit < 1)) || (accountType === "evaluation" && (!Object.prototype.hasOwnProperty.call(EVALUATION_PHASES, evaluationPhase) || !Object.prototype.hasOwnProperty.call(EVALUATION_STATUS_LABELS, evaluationStatus) || ![1, 2].includes(evaluationStageCount) || (evaluationStageCount === 1 && evaluationPhase === "phase2") || (evaluationTarget != null && (!Number.isFinite(evaluationTarget) || evaluationTarget < 0))))) {
        showToast("Uzupełnij nazwę firmy i konta; sprawdź limit payoutów.", true);
        return;
      }
      const account = {
        id: currentRecord ? currentRecord.id : makeId("account"),
        firmName: firmName,
        label: label,
        status: status,
        payoutLimit: payoutLimit,
        openedAt: openedAtValue ? new Date(openedAtValue).toISOString() : (currentRecord ? currentRecord.openedAt || null : null),
        accountType: accountType
      };
      if (accountType === "evaluation") {
        account.evaluationPhase = evaluationPhase;
        account.evaluationStageCount = evaluationStageCount;
        account.evaluationStatus = evaluationStatus;
        account.evaluationTarget = evaluationTarget;
        account.evaluationBatchName = value("evaluationBatchName") || (currentRecord && currentRecord.evaluationBatchName) || "";
        account.evaluationBatchId = (currentRecord && currentRecord.evaluationBatchId) || makeId("evaluation");
        account.evaluationStageStartedAt = (currentRecord && currentRecord.evaluationStageStartedAt) || new Date().toISOString();
        account.evaluationHistory = (currentRecord && currentRecord.evaluationHistory) || [];
      }
      if (currentRecord) data.accounts = data.accounts.map(function (item) { return item.id === currentRecord.id ? account : item; });
      else data.accounts.push(account);
    } else if (currentRecordType === "evaluationBatch") {
      const firmName = value("firmName");
      const batchName = value("batchName");
      const phase = value("evaluationPhase");
      const stageCount = Number(value("evaluationStageCount"));
      const target = Number(value("evaluationTarget"));
      const labels = value("accountLabels").split(/\r?\n/).map(function (label) { return label.trim(); }).filter(Boolean);
      const duplicateLabels = new Set(labels.map(function (label) { return label.toLowerCase(); })).size !== labels.length;
      if (!firmName || !batchName || !Object.prototype.hasOwnProperty.call(EVALUATION_PHASES, phase) || ![1, 2].includes(stageCount) || (stageCount === 1 && phase === "phase2") || !Number.isFinite(target) || target <= 0 || !labels.length || duplicateLabels) {
        showToast("Uzupełnij firmę, grupę, cel i unikalne nazwy kont.", true);
        return;
      }
      const batchId = makeId("evaluation");
      const openedAt = new Date().toISOString();
      labels.forEach(function (label) {
        data.accounts.push({ id: makeId("account"), firmName: firmName, label: label, status: "active", payoutLimit: null, openedAt: openedAt, accountType: "evaluation", evaluationBatchId: batchId, evaluationBatchName: batchName, evaluationPhase: phase, evaluationStageCount: stageCount, evaluationStatus: "in_progress", evaluationTarget: target, evaluationStageStartedAt: openedAt, evaluationHistory: [] });
      });
    } else if (currentRecordType === "expenseCategory") {
      const name = value("name");
      const scope = currentRecordScope;
      const duplicate = data.expenseCategories.some(function (category) { return category.scope === scope && category.name.trim().toLowerCase() === name.toLowerCase() && (!currentRecord || category.id !== currentRecord.id); });
      if (!name || !["trading", "personal"].includes(scope) || duplicate) {
        showToast(duplicate ? "Taka kategoria już istnieje w tej sekcji." : "Wpisz nazwę kategorii.", true);
        return;
      }
      data.expenseCategories.push({ id: makeId("expense-category"), scope: scope, name: name, createdAt: new Date().toISOString() });
    } else if (currentRecordType === "expense") {
      const title = value("title");
      const amount = Number(value("amount"));
      const date = new Date(value("date"));
      const categoryId = value("categoryId");
      const category = data.expenseCategories.find(function (item) { return item.id === categoryId && item.scope === currentRecordScope; });
      const attachments = pendingExpenseFiles.slice();
      const attachmentBytes = attachments.reduce(function (sum, file) { return sum + expenseAttachmentBytes(file); }, 0);
      if (!title || !["trading", "personal"].includes(currentRecordScope) || !Number.isFinite(amount) || amount <= 0 || Number.isNaN(date.getTime()) || !category || attachments.length > 5 || attachmentBytes > Math.floor(2.5 * 1024 * 1024) || attachments.some(function (file) { return !expenseAttachmentUrl(file); })) {
        showToast("Uzupełnij nazwę, kategorię, kwotę i datę. Sprawdź też załączniki.", true);
        return;
      }
      const expense = {
        id: currentRecord ? currentRecord.id : makeId("expense"),
        scope: currentRecordScope,
        title: title,
        categoryId: category.id,
        categoryNameAtExpense: category.name,
        amount: amount,
        date: date.toISOString(),
        vendor: value("vendor"),
        note: value("note"),
        attachments: attachments,
        createdAt: currentRecord ? currentRecord.createdAt || date.toISOString() : new Date().toISOString()
      };
      if (currentRecord) data.expenses = data.expenses.map(function (item) { return item.id === currentRecord.id ? expense : item; });
      else data.expenses.push(expense);
    } else if (currentRecordType === "note" || currentRecordType === "psychology") {
      const recordsKey = currentRecordType === "psychology" ? "psychology" : "notes";
      const date = new Date(value("date"));
      const entry = { id: currentRecord ? currentRecord.id : makeId(recordsKey), title: value("title"), body: value("body"), date: Number.isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString() };
      if (currentRecordType === "psychology") entry.mood = value("mood");
      if (!entry.body) { showToast("Wpisz treść przed zapisaniem.", true); return; }
      if (currentRecord) data[recordsKey] = data[recordsKey].map(function (item) { return item.id === currentRecord.id ? entry : item; });
      else data[recordsKey].push(entry);
    } else {
      let firmName = value("firmName");
      const amount = Number(value("amount"));
      const date = new Date(value("date"));
      const accountId = value("accountId") || null;
      const selectedAccount = accountId ? data.accounts.find(function (item) { return item.id === accountId; }) : null;
      if (selectedAccount) firmName = selectedAccount.firmName;
      if (!firmName || !Number.isFinite(amount) || amount < 0 || Number.isNaN(date.getTime()) || (accountId && !selectedAccount)) {
        showToast("Uzupełnij prop firmę, kwotę i datę payoutu.", true);
        return;
      }
      const payout = { id: currentRecord ? currentRecord.id : makeId("payout"), firmName: firmName, amount: amount, date: date.toISOString(), accountId: accountId };
      if (currentRecord) data.payouts = data.payouts.map(function (item) { return item.id === currentRecord.id ? payout : item; });
      else data.payouts.push(payout);
    }
    const savedType = currentRecordType;
    const savedId = currentRecord && currentRecord.id;
    if (!await persistOrRestore(snapshot)) {
      currentRecord = savedId ? findRecord(savedType, savedId) : null;
      refreshCurrentPage();
      return;
    }
    closeModal();
    refreshCurrentPage();
    showToast(wasEditing ? "Zapisano zmiany." : "Zapisano nowy wpis.");
  }
  function refreshCurrentPage() {
    if (currentPage === "Dashboard") renderDashboard();
    else {
      renderNavigation();
      renderModule(currentPage);
      if (currentPage === "Search & Filters") renderSearchResults("", "all");
    }
  }
  async function deleteRecord(type, id) {
    const record = findRecord(type, id);
    if (!record) return;
    if (type === "expenseCategory" && data.expenses.some(function (expense) { return expense.categoryId === id; })) {
      showToast("Ta kategoria jest używana. Najpierw zmień kategorię albo usuń powiązane wydatki.", true);
      return;
    }
    const label = type === "account" ? "to konto" : type === "trade" ? "tę transakcję i przypisane egzekucje" : type === "execution" ? "tę egzekucję" : type === "psychology" ? "ten wpis" : type === "note" ? "tę notatkę" : type === "expense" ? "ten wydatek i jego załączniki" : type === "expenseCategory" ? "tę kategorię" : "ten payout";
    if (!window.confirm("Usunąć " + label + "? Tej zmiany nie można cofnąć.")) return;
    const snapshot = snapshotData();
    if (type === "account") {
      data.accounts = data.accounts.filter(function (item) { return item.id !== id; });
      data.payouts = data.payouts.map(function (item) { return item.accountId === id ? Object.assign({}, item, { accountId: null }) : item; });
      data.executions = data.executions.map(function (item) { return item.accountId === id ? Object.assign({}, item, { accountId: null }) : item; });
    } else if (type === "execution") {
      data.executions = data.executions.filter(function (item) { return item.id !== id; });
    } else if (type === "trade") {
      data.executions = data.executions.filter(function (item) { return item.ideaId !== id; });
      data.tradeIdeas = data.tradeIdeas.filter(function (item) { return item.id !== id; });
      if (expandedTradeId === id) expandedTradeId = null;
    } else if (type === "note" || type === "psychology") {
      data[type] = data[type].filter(function (item) { return item.id !== id; });
    } else if (type === "expense") {
      data.expenses = data.expenses.filter(function (item) { return item.id !== id; });
    } else if (type === "expenseCategory") {
      data.expenseCategories = data.expenseCategories.filter(function (item) { return item.id !== id; });
    } else {
      data.payouts = data.payouts.filter(function (item) { return item.id !== id; });
    }
    if (!await persistOrRestore(snapshot)) { refreshCurrentPage(); return; }
    refreshCurrentPage();
    showToast("Usunięto zapis.");
  }

  function triggerImport() {
    const input = document.getElementById("importFile");
    if (input) input.click();
  }
  function splitCsv(text) {
    const rows = [];
    let row = [];
    let field = "";
    let quoted = false;
    const source = text.replace(/^\uFEFF/, "");
    for (let i = 0; i < source.length; i += 1) {
      const char = source[i];
      if (quoted) {
        if (char === '"' && source[i + 1] === '"') { field += '"'; i += 1; }
        else if (char === '"') quoted = false;
        else field += char;
      } else if (char === '"') quoted = true;
      else if (char === ",") { row.push(field); field = ""; }
      else if (char === "\n") { row.push(field.replace(/\r$/, "")); rows.push(row); row = []; field = ""; }
      else field += char;
    }
    row.push(field.replace(/\r$/, ""));
    if (row.some(function (value) { return value.trim() !== ""; })) rows.push(row);
    if (rows.length < 2) throw new Error("Plik CSV nie zawiera wierszy danych.");
    const headers = rows[0].map(function (header) { return header.trim(); });
    return rows.slice(1).filter(function (values) { return values.some(function (value) { return value.trim() !== ""; }); }).map(function (values) {
      const item = {};
      headers.forEach(function (header, index) { item[header] = String(values[index] == null ? "" : values[index]).trim(); });
      return item;
    });
  }
  function parseDateValue(value, required) {
    if (!value) {
      if (required) throw new Error("Brakuje wymaganej daty.");
      return null;
    }
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) throw new Error("Nieprawidłowa data: " + value);
    return date.toISOString();
  }
  function parseWeekdayExecutionDate(value) {
    const parsed = parseDateValue(value, true);
    if (isWeekendDate(new Date(parsed))) throw new Error("Import zawiera transakcję weekendową. Dozwolone dni to poniedziałek–piątek.");
    return parsed;
  }
  function importFile(file) {
    const reader = new FileReader();
    reader.onload = async function () {
      try {
        const text = String(reader.result || "");
        if (file.name.toLowerCase().endsWith(".json") || file.type === "application/json") {
          await importJson(JSON.parse(text));
        } else {
          await importCsv(splitCsv(text));
        }
      } catch (error) {
        showToast(error && error.message ? "Import przerwany: " + error.message : "Nie udało się odczytać tego pliku.", true);
      }
    };
    reader.onerror = function () { showToast("Nie udało się odczytać tego pliku.", true); };
    reader.readAsText(file);
  }
  async function importCsv(rows) {
    if (!rows.length) throw new Error("Plik nie zawiera żadnych zapisów.");
    const snapshot = snapshotData();
    const columns = Object.keys(rows[0]);
    if (columns.includes("pnlPerAccount") && columns.includes("ideaName") && columns.includes("symbol") && (columns.includes("accountId") || columns.includes("accountLabel"))) {
      const ideas = new Map();
      const imported = rows.map(function (row, index) {
        const account = row.accountId ? data.accounts.find(function (item) { return item.id === row.accountId; }) : data.accounts.find(function (item) { return item.label === row.accountLabel && (!row.firmName || item.firmName === row.firmName); });
        const pnl = Number(row.pnlPerAccount);
        const prices = ["entryPrice", "takeProfit", "stopLoss"].map(function (field) { return row[field] === "" || row[field] == null ? null : Number(row[field]); });
        const key = row.ideaId || row.tradeId || [row.ideaName, row.symbol, row.date].join("|");
        if (!account || !row.ideaName || !row.symbol || !Number.isFinite(pnl) || prices.some(function (price) { return price != null && (!Number.isFinite(price) || price <= 0); })) throw new Error("Wiersz " + (index + 2) + " musi wskazywać konto z Account Managera i poprawne wyniki/ceny.");
        let idea = ideas.get(key);
        if (!idea) {
          idea = { id: makeId("idea"), name: row.ideaName, symbol: row.symbol, createdAt: new Date().toISOString(), riskReward: row.riskReward ? Number(row.riskReward) : null, entryPrice: prices[0], takeProfit: prices[1], stopLoss: prices[2], description: row.description || "", feelings: row.feelings || "", exitReason: row.exitReason || "", attachments: [] };
          ideas.set(key, idea);
        }
        return { idea: idea, execution: { id: makeId("execution"), ideaId: idea.id, date: parseWeekdayExecutionDate(row.date), accountId: account.id, accountLabelAtExecution: account.label, firmNameAtExecution: account.firmName, pnlPerAccount: pnl } };
      });
      Array.from(ideas.values()).forEach(function (idea) { data.tradeIdeas.push(idea); });
      imported.forEach(function (entry) { data.executions.push(entry.execution); });
      await finishImport(ideas.size, ideas.size === 1 ? "transakcję" : "transakcje", snapshot);
      return;
    }
    if (columns.includes("accountCountAtExecution") && columns.includes("pnlPerAccount") && columns.includes("firmName")) {
      const imported = rows.map(function (row, index) {
        const accountCount = Number(row.accountCountAtExecution);
        const pnl = Number(row.pnlPerAccount);
        if (!row.ideaName || !row.symbol || !row.firmName || !Number.isInteger(accountCount) || accountCount < 1 || !Number.isFinite(pnl)) throw new Error("Wiersz " + (index + 2) + " transakcji zawiera brakujące lub błędne pola.");
        const idea = { id: makeId("idea"), name: row.ideaName, symbol: row.symbol, createdAt: new Date().toISOString() };
        return { idea: idea, execution: { id: makeId("execution"), ideaId: idea.id, date: parseWeekdayExecutionDate(row.date), firmName: row.firmName, pnlPerAccount: pnl, accountCountAtExecution: accountCount } };
      });
      imported.forEach(function (entry) { data.tradeIdeas.push(entry.idea); data.executions.push(entry.execution); });
      await finishImport(imported.length, "egzekucji", snapshot);
      return;
    }
    if (["scope", "title", "category", "amount", "date"].every(function (column) { return columns.includes(column); })) {
      const newCategories = [];
      const categoryMap = new Map();
      function getCategory(scope, name) {
        const key = scope + "|" + name.toLowerCase();
        if (categoryMap.has(key)) return categoryMap.get(key);
        const existing = data.expenseCategories.find(function (item) { return item.scope === scope && item.name.toLowerCase() === name.toLowerCase(); });
        const category = existing || { id: makeId("expense-category"), scope: scope, name: name, createdAt: new Date().toISOString() };
        if (!existing) newCategories.push(category);
        categoryMap.set(key, category);
        return category;
      }
      const imported = rows.map(function (row, index) {
        const scope = String(row.scope || "").toLowerCase();
        const title = String(row.title || "").trim();
        const categoryName = String(row.category || "").trim();
        const amount = Number(row.amount);
        const date = parseDateValue(row.date, true);
        if (!["trading", "personal"].includes(scope) || !title || !categoryName || !Number.isFinite(amount) || amount <= 0) throw new Error("Wiersz " + (index + 2) + " wydatku musi mieć scope, title, category, dodatnią kwotę i datę.");
        const category = getCategory(scope, categoryName);
        return { id: makeId("expense"), scope: scope, title: title, categoryId: category.id, categoryNameAtExpense: category.name, amount: amount, date: date, vendor: String(row.vendor || row.propFirm || ""), note: String(row.note || ""), attachments: [], createdAt: date };
      });
      data.expenseCategories.push.apply(data.expenseCategories, newCategories);
      data.expenses.push.apply(data.expenses, imported);
      await finishImport(imported.length + newCategories.length, "wydatków i kategorii", snapshot);
      return;
    }
    if (columns.includes("amount") && columns.includes("firmName")) {
      const imported = rows.map(function (row, index) {
        const amount = Number(row.amount);
        const account = row.accountId ? data.accounts.find(function (item) { return item.id === row.accountId; }) : row.accountLabel ? data.accounts.find(function (item) { return item.label === row.accountLabel && (!row.firmName || item.firmName === row.firmName); }) : null;
        if (!row.firmName || !Number.isFinite(amount) || amount < 0 || ((row.accountId || row.accountLabel) && !account) || (account && account.firmName !== row.firmName)) throw new Error("Wiersz " + (index + 2) + " payoutu zawiera brakujące dane lub konto niezgodne z prop firmą.");
        return { id: makeId("payout"), firmName: account ? account.firmName : row.firmName, amount: amount, date: parseDateValue(row.date, true), accountId: account ? account.id : null };
      });
      data.payouts.push.apply(data.payouts, imported);
      await finishImport(imported.length, "payoutów", snapshot);
      return;
    }
    if (columns.includes("label") && columns.includes("firmName")) {
      const imported = rows.map(function (row, index) {
        if (!row.firmName || !row.label) throw new Error("Wiersz " + (index + 2) + " konta zawiera brakującą firmę lub nazwę konta.");
        const status = row.status || "active";
        if (!Object.prototype.hasOwnProperty.call(STATUS_LABELS, status)) throw new Error("Nieznany status konta w wierszu " + (index + 2) + ".");
        const payoutLimit = row.payoutLimit ? Number(row.payoutLimit) : null;
        if (payoutLimit != null && (!Number.isInteger(payoutLimit) || payoutLimit < 1)) throw new Error("Nieprawidłowy limit payoutów w wierszu " + (index + 2) + ".");
        return { id: makeId("account"), firmName: row.firmName, label: row.label, status: status, payoutLimit: payoutLimit, openedAt: parseDateValue(row.openedAt, false) };
      });
      data.accounts.push.apply(data.accounts, imported);
      await finishImport(imported.length, "kont", snapshot);
      return;
    }
    throw new Error("Nie rozpoznano kolumn. Otwórz Account Manager, Trade Journal lub Payout Manager, aby zobaczyć wymagane pola.");
  }
  async function importJson(parsed) {
    const snapshot = snapshotData();
    let source = parsed;
    if (Array.isArray(parsed)) {
      const first = parsed[0] || {};
      const keys = Object.keys(first);
      if (keys.includes("pnlPerAccount")) source = { executions: parsed };
      else if (keys.includes("label") && keys.includes("firmName")) source = { accounts: parsed };
      else if (keys.includes("amount") && keys.includes("firmName")) source = { payouts: parsed };
      else if (keys.includes("scope") && keys.includes("categoryId")) source = { expenses: parsed };
      else if (keys.includes("scope") && keys.includes("name")) source = { expenseCategories: parsed };
      else throw new Error("Nie rozpoznano struktury pliku JSON.");
    }
    if (!source || typeof source !== "object") throw new Error("Plik JSON musi zawierać obiekt danych.");
    const accountsIn = Array.isArray(source.accounts) ? source.accounts : [];
    const ideasIn = Array.isArray(source.tradeIdeas) ? source.tradeIdeas : [];
    const executionsIn = Array.isArray(source.executions) ? source.executions : [];
    const payoutsIn = Array.isArray(source.payouts) ? source.payouts : [];
    const notesIn = Array.isArray(source.notes) ? source.notes : [];
    const psychologyIn = Array.isArray(source.psychology) ? source.psychology : [];
    const expensesIn = Array.isArray(source.expenses) ? source.expenses : [];
    const expenseCategoriesIn = Array.isArray(source.expenseCategories) ? source.expenseCategories : [];
    if (!accountsIn.length && !ideasIn.length && !executionsIn.length && !payoutsIn.length && !notesIn.length && !psychologyIn.length && !expensesIn.length && !expenseCategoriesIn.length) throw new Error("Plik nie zawiera żadnych zapisów.");
    const accountIdMap = new Map();
    const evaluationBatchIdMap = new Map();
    const accountRows = accountsIn.map(function (item, index) {
      if (!item.firmName || !item.label) throw new Error("Konto " + (index + 1) + " musi zawierać firmName i label.");
      const id = makeId("account");
      if (item.id) accountIdMap.set(item.id, id);
      const status = item.status || "active";
      if (!Object.prototype.hasOwnProperty.call(STATUS_LABELS, status)) throw new Error("Konto zawiera nieznany status.");
      const payoutLimit = item.payoutLimit == null || item.payoutLimit === "" ? null : Number(item.payoutLimit);
      if (payoutLimit != null && (!Number.isInteger(payoutLimit) || payoutLimit < 1)) throw new Error("Konto zawiera nieprawidłowy payoutLimit.");
      const accountType = item.accountType === "evaluation" ? "evaluation" : "funded";
      const account = { id: id, firmName: String(item.firmName), label: String(item.label), status: status, payoutLimit: payoutLimit, openedAt: parseDateValue(item.openedAt, false), accountType: accountType };
      if (accountType === "evaluation") {
        if (item.evaluationBatchId && !evaluationBatchIdMap.has(item.evaluationBatchId)) evaluationBatchIdMap.set(item.evaluationBatchId, makeId("evaluation"));
        account.evaluationBatchId = item.evaluationBatchId ? evaluationBatchIdMap.get(item.evaluationBatchId) : makeId("evaluation");
        account.evaluationBatchName = String(item.evaluationBatchName || "");
        account.evaluationPhase = Object.prototype.hasOwnProperty.call(EVALUATION_PHASES, item.evaluationPhase) ? item.evaluationPhase : "phase1";
        account.evaluationStageCount = Number(item.evaluationStageCount) === 1 ? 1 : 2;
        account.evaluationStatus = Object.prototype.hasOwnProperty.call(EVALUATION_STATUS_LABELS, item.evaluationStatus) ? item.evaluationStatus : "in_progress";
        const target = item.evaluationTarget == null || item.evaluationTarget === "" ? null : Number(item.evaluationTarget);
        account.evaluationTarget = Number.isFinite(target) && target >= 0 ? target : null;
        account.evaluationStageStartedAt = parseDateValue(item.evaluationStageStartedAt, false) || account.openedAt || new Date().toISOString();
        account.evaluationHistory = Array.isArray(item.evaluationHistory) ? item.evaluationHistory : [];
      }
      return account;
    });
    const ideaIdMap = new Map();
    const ideaRows = ideasIn.map(function (item, index) {
      if (!item.name || !item.symbol) throw new Error("Trade Idea " + (index + 1) + " musi zawierać name i symbol.");
      const id = makeId("idea");
      if (item.id) ideaIdMap.set(item.id, id);
      const attachments = Array.isArray(item.attachments) ? item.attachments.filter(function (image) { return image && typeof image.dataUrl === "string" && /^data:image\/(jpeg|png|webp|gif);base64,/.test(image.dataUrl); }).slice(0, 6).map(function (image) { return { name: String(image.name || "Zdjęcie"), dataUrl: image.dataUrl }; }) : [];
      const riskReward = Number(item.riskReward);
      const entryPrice = item.entryPrice == null || item.entryPrice === "" ? null : Number(item.entryPrice);
      const takeProfit = item.takeProfit == null || item.takeProfit === "" ? null : Number(item.takeProfit);
      const stopLoss = item.stopLoss == null || item.stopLoss === "" ? null : Number(item.stopLoss);
      return { id: id, name: String(item.name), symbol: String(item.symbol), createdAt: parseDateValue(item.createdAt, false) || new Date().toISOString(), riskReward: Number.isFinite(riskReward) && riskReward > 0 ? riskReward : null, entryPrice: Number.isFinite(entryPrice) && entryPrice > 0 ? entryPrice : null, takeProfit: Number.isFinite(takeProfit) && takeProfit > 0 ? takeProfit : null, stopLoss: Number.isFinite(stopLoss) && stopLoss > 0 ? stopLoss : null, description: String(item.description || ""), feelings: String(item.feelings || ""), exitReason: String(item.exitReason || ""), attachments: attachments };
    });
    const newIdeas = [];
    const executionRows = executionsIn.map(function (item, index) {
      const pnl = Number(item.pnlPerAccount);
      if (!Number.isFinite(pnl)) throw new Error("Egzekucja " + (index + 1) + " zawiera nieprawidłowe pnlPerAccount.");
      let ideaId = item.ideaId && ideaIdMap.get(item.ideaId);
      if (!ideaId) {
        const originalIdea = ideasIn.find(function (idea) { return idea.id === item.ideaId; });
        const ideaName = item.ideaName || (originalIdea && originalIdea.name);
        const symbol = item.symbol || (originalIdea && originalIdea.symbol);
        if (!ideaName || !symbol) throw new Error("Egzekucja " + (index + 1) + " musi być połączona z Trade Idea.");
        const idea = { id: makeId("idea"), name: String(ideaName), symbol: String(symbol), createdAt: new Date().toISOString(), riskReward: null, entryPrice: null, takeProfit: null, stopLoss: null, description: "", feelings: "", exitReason: "", attachments: [] };
        newIdeas.push(idea);
        ideaId = idea.id;
      }
      const date = parseWeekdayExecutionDate(item.date);
      if (Object.prototype.hasOwnProperty.call(item, "accountId")) {
        const mappedAccountId = item.accountId ? accountIdMap.get(item.accountId) || (data.accounts.some(function (account) { return account.id === item.accountId; }) ? item.accountId : null) : null;
        if (item.accountId && !mappedAccountId) throw new Error("Egzekucja " + (index + 1) + " wskazuje konto, którego nie ma w pliku ani w Account Managerze.");
        return { id: makeId("execution"), ideaId: ideaId, date: date, accountId: mappedAccountId, accountLabelAtExecution: String(item.accountLabelAtExecution || ""), firmNameAtExecution: String(item.firmNameAtExecution || item.firmName || ""), pnlPerAccount: pnl };
      }
      const count = Number(item.accountCountAtExecution);
      if (!item.firmName || !Number.isInteger(count) || count < 1) throw new Error("Legacy egzekucja " + (index + 1) + " musi zawierać firmName i accountCountAtExecution.");
      return { id: makeId("execution"), ideaId: ideaId, date: date, firmName: String(item.firmName), pnlPerAccount: pnl, accountCountAtExecution: count };
    });
    const payoutRows = payoutsIn.map(function (item, index) {
      const amount = Number(item.amount);
      if (!item.firmName || !Number.isFinite(amount) || amount < 0) throw new Error("Payout " + (index + 1) + " musi zawierać firmName i poprawną kwotę.");
      const mappedAccountId = item.accountId ? accountIdMap.get(item.accountId) || (data.accounts.some(function (account) { return account.id === item.accountId; }) ? item.accountId : null) : null;
      if (item.accountId && !mappedAccountId) throw new Error("Payout " + (index + 1) + " wskazuje konto, którego nie ma w pliku ani w Account Managerze.");
      const payoutAccount = mappedAccountId ? accountRows.find(function (account) { return account.id === mappedAccountId; }) || data.accounts.find(function (account) { return account.id === mappedAccountId; }) : null;
      if (payoutAccount && payoutAccount.firmName !== item.firmName) throw new Error("Payout " + (index + 1) + " nie pasuje do prop firmy wskazanego konta.");
      return { id: makeId("payout"), firmName: String(item.firmName), amount: amount, date: parseDateValue(item.date, true), accountId: mappedAccountId };
    });
    const noteRows = notesIn.map(function (item) { return { id: makeId("note"), title: String(item.title || ""), body: String(item.body || ""), date: parseDateValue(item.date, false) || new Date().toISOString() }; });
    const psychologyRows = psychologyIn.map(function (item) { return { id: makeId("psychology"), title: String(item.title || ""), body: String(item.body || ""), mood: String(item.mood || ""), date: parseDateValue(item.date, false) || new Date().toISOString() }; });
    const expenseCategoryIdMap = new Map();
    const expenseCategoryRows = [];
    function ensureExpenseCategory(scope, name, oldId) {
      const cleanName = String(name || "").trim();
      if (!cleanName || !["trading", "personal"].includes(scope)) throw new Error("Każda kategoria wydatków musi mieć nazwę i poprawną sekcję.");
      let category = data.expenseCategories.find(function (item) { return item.scope === scope && item.name.trim().toLowerCase() === cleanName.toLowerCase(); }) || expenseCategoryRows.find(function (item) { return item.scope === scope && item.name.trim().toLowerCase() === cleanName.toLowerCase(); });
      if (!category) {
        category = { id: makeId("expense-category"), scope: scope, name: cleanName, createdAt: new Date().toISOString() };
        expenseCategoryRows.push(category);
      }
      if (oldId) expenseCategoryIdMap.set(String(oldId), category.id);
      return category;
    }
    expenseCategoriesIn.forEach(function (item, index) {
      if (!item || typeof item !== "object") throw new Error("Kategoria wydatków " + (index + 1) + " ma nieprawidłowy format.");
      ensureExpenseCategory(item.scope, item.name, item.id);
    });
    const expenseRows = expensesIn.map(function (item, index) {
      const scope = item && item.scope;
      const title = String(item && item.title || "").trim();
      const amount = Number(item && item.amount);
      const date = parseDateValue(item && item.date, false);
      if (!item || !["trading", "personal"].includes(scope) || !title || !Number.isFinite(amount) || amount <= 0 || !date) throw new Error("Wydatek " + (index + 1) + " musi mieć sekcję, nazwę, dodatnią kwotę i poprawną datę.");
      let categoryId = item.categoryId ? expenseCategoryIdMap.get(String(item.categoryId)) : null;
      let category = categoryId ? expenseCategoryRows.find(function (row) { return row.id === categoryId; }) || data.expenseCategories.find(function (row) { return row.id === categoryId; }) : null;
      if (!category && item.categoryId) category = data.expenseCategories.find(function (row) { return row.id === item.categoryId && row.scope === scope; }) || null;
      if (!category) category = ensureExpenseCategory(scope, item.categoryNameAtExpense || item.categoryName, null);
      if (category.scope !== scope) throw new Error("Wydatek " + (index + 1) + " ma kategorię z innej sekcji.");
      const inputFiles = Array.isArray(item.attachments) ? item.attachments : [];
      if (inputFiles.length > 5) throw new Error("Wydatek " + (index + 1) + " zawiera więcej niż 5 załączników.");
      const attachments = inputFiles.map(function (file) {
        const dataUrl = String(file && file.dataUrl || "");
        if (!expenseAttachmentUrl({ dataUrl: dataUrl })) throw new Error("Wydatek " + (index + 1) + " zawiera niedozwolony lub uszkodzony plik.");
        const encoded = dataUrl.slice(dataUrl.indexOf(",") + 1);
        const size = Math.ceil(encoded.length * 0.75);
        return { name: String(file.name || "Załącznik"), mimeType: dataUrl.slice(5, dataUrl.indexOf(";")), size: size, dataUrl: dataUrl };
      });
      const attachmentBytes = attachments.reduce(function (sum, file) { return sum + file.size; }, 0);
      if (attachmentBytes > Math.floor(2.5 * 1024 * 1024)) throw new Error("Łączny rozmiar załączników do jednego wydatku przekracza 2,5 MB.");
      return { id: makeId("expense"), scope: scope, title: title, categoryId: category.id, categoryNameAtExpense: category.name, amount: amount, date: date, vendor: String(item.vendor || item.propFirm || ""), note: String(item.note || ""), attachments: attachments, createdAt: parseDateValue(item.createdAt, false) || date };
    });
    const expenseImportPayload = JSON.stringify({ upserts: expenseCategoryRows.map(function (record, position) { return { collection: "expenseCategories", record: record, position: position }; }).concat(expenseRows.map(function (record, position) { return { collection: "expenses", record: record, position: position }; })), deletes: [] });
    if (new Blob([expenseImportPayload]).size > 4 * 1024 * 1024 - 8192) throw new Error("Załączniki w tym pliku są zbyt duże, aby zaimportować je w jednym zapisie. Podziel plik lub usuń część załączników.");
    data.accounts.push.apply(data.accounts, accountRows);
    data.tradeIdeas.push.apply(data.tradeIdeas, ideaRows.concat(newIdeas));
    data.executions.push.apply(data.executions, executionRows);
    data.payouts.push.apply(data.payouts, payoutRows);
    data.notes.push.apply(data.notes, noteRows);
    data.psychology.push.apply(data.psychology, psychologyRows);
    data.expenseCategories.push.apply(data.expenseCategories, expenseCategoryRows);
    data.expenses.push.apply(data.expenses, expenseRows);
    await finishImport(accountRows.length + ideaRows.length + newIdeas.length + executionRows.length + payoutRows.length + noteRows.length + psychologyRows.length + expenseRows.length + expenseCategoryRows.length, "zapisów", snapshot);
  }
  async function finishImport(count, label, snapshot) {
    if (!await persistOrRestore(snapshot)) { refreshCurrentPage(); return; }
    refreshCurrentPage();
    showToast("Zaimportowano " + count + " " + label + ". Dane zostały dodane do istniejących zapisów.");
  }
  function exportData() {
    const payload = JSON.stringify(data, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "project30-trader-os-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    showToast("Utworzono kopię JSON z zapisanych danych.");
  }

  function handleAction(action, id, scope) {
    if (action === "add-execution") openRecordModal("execution", null, id);
    else if (action === "add-trade") openRecordModal("trade");
    else if (action === "add-account") openRecordModal("account");
    else if (action === "add-payout") openRecordModal("payout");
    else if (action === "add-expense") {
      const currentScope = scope || (currentPage === "Trading Expenses" ? "trading" : "personal");
      if (!data.expenseCategories.some(function (item) { return item.scope === currentScope; })) {
        showToast("Najpierw dodaj kategorię wydatków w tej sekcji.", true);
        return;
      }
      openRecordModal("expense", null, currentScope);
    }
    else if (action === "edit-expense") openRecordModal("expense", id);
    else if (action === "delete-expense") deleteRecord("expense", id);
    else if (action === "add-expense-category") openRecordModal("expenseCategory", null, scope || (currentPage === "Trading Expenses" ? "trading" : "personal"));
    else if (action === "delete-expense-category") deleteRecord("expenseCategory", id);
    else if (action === "edit-trade") openRecordModal("trade", id);
    else if (action === "edit-execution") openRecordModal("execution", id);
    else if (action === "edit-account") openRecordModal("account", id);
    else if (action === "edit-payout") openRecordModal("payout", id);
    else if (action === "delete-trade") deleteRecord("trade", id);
    else if (action === "delete-execution") deleteRecord("execution", id);
    else if (action === "delete-account") deleteRecord("account", id);
    else if (action === "delete-payout") deleteRecord("payout", id);
    else if (action === "add-evaluation-batch") openRecordModal("evaluationBatch");
    else if (action === "advance-evaluation") updateEvaluation(id, "advance");
    else if (action === "pass-evaluation") updateEvaluation(id, "passed");
    else if (action === "fail-evaluation") updateEvaluation(id, "failed");
    else if (action === "expand-trade") { expandedTradeId = expandedTradeId === id ? null : id; renderModule(currentPage); }
    else if (action === "open-trade") { expandedTradeId = id; navigate("Trade Journal"); }
    else if (action === "remove-image") { pendingImages.splice(Number(id), 1); renderPendingImages(); }
    else if (action === "remove-expense-file") { pendingExpenseFiles.splice(Number(id), 1); renderPendingExpenseFiles(); }
    else if (action === "edit-note") openRecordModal("note", id);
    else if (action === "delete-note") deleteRecord("note", id);
    else if (action === "add-psychology") openRecordModal("psychology");
    else if (action === "edit-psychology") openRecordModal("psychology", id);
    else if (action === "delete-psychology") deleteRecord("psychology", id);
    else if (action === "calendar-prev") { calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1); selectedCalendarDay = null; renderModule(currentPage); }
    else if (action === "calendar-next") { calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1); selectedCalendarDay = null; renderModule(currentPage); }
    else if (action === "calendar-today") { calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1); selectedCalendarDay = dateKey(new Date()); renderModule(currentPage); }
    else if (action === "close-modal") closeModal();
    else if (action === "import") triggerImport();
    else if (action === "export") exportData();
    else if (action === "clear-data") clearAllData();
    else if (action === "logout") signOut();
    else if (action === "add-note") openRecordModal("note");
    else if (action === "view-all") navigate(activityTab === "payouts" ? "Payout Manager" : "Trade Journal");
  }
  async function updateEvaluation(id, nextStatus) {
    const account = data.accounts.find(function (item) { return item.id === id && item.accountType === "evaluation"; });
    if (!account) return;
    const snapshot = snapshotData();
    const now = new Date().toISOString();
    const history = Array.isArray(account.evaluationHistory) ? account.evaluationHistory.slice() : [];
    let successMessage = "";
    if (nextStatus === "advance" && account.evaluationPhase === "phase1" && Number(account.evaluationStageCount || 2) === 2) {
      history.push({ phase: "phase1", target: account.evaluationTarget || null, pnl: accountEvaluationPnl(account), status: "passed", completedAt: now });
      account.evaluationHistory = history;
      account.evaluationPhase = "phase2";
      account.evaluationStageStartedAt = now;
      account.evaluationStatus = "in_progress";
      successMessage = "Konto przeszło do etapu 2.";
    } else if (nextStatus === "passed" || nextStatus === "failed") {
      history.push({ phase: account.evaluationPhase || "phase1", target: account.evaluationTarget || null, pnl: accountEvaluationPnl(account), status: nextStatus, completedAt: now });
      account.evaluationHistory = history;
      account.evaluationStatus = nextStatus;
      successMessage = nextStatus === "passed" ? "Oznaczono ewaluację jako zaliczoną." : "Oznaczono ewaluację jako niezaliczoną.";
    }
    if (!successMessage) return;
    if (!await persistOrRestore(snapshot)) { refreshCurrentPage(); return; }
    refreshCurrentPage();
    showToast(successMessage);
  }
  async function clearAllData() {
    if (!window.confirm("Usunąć wszystkie zapisane konta, transakcje, zdjęcia, wydatki, kategorie, faktury, notatki i payouty? Tej zmiany nie można cofnąć. Zapisz eksport, jeśli chcesz zachować kopię.")) return;
    const snapshot = snapshotData();
    data = freshData();
    if (!await persistOrRestore(snapshot)) { refreshCurrentPage(); return; }
    refreshCurrentPage();
    showToast("Wszystkie Twoje dane zostały usunięte.");
  }

  authForm.addEventListener("submit", signIn);
  document.getElementById("periodSelect").addEventListener("change", function () {
    if (currentPage === "Dashboard") renderDashboard();
  });
  document.getElementById("menuButton").addEventListener("click", function () {
    sidebar.classList.add("open");
    document.getElementById("sidebarScrim").classList.add("open");
  });
  document.getElementById("sidebarClose").addEventListener("click", function () {
    sidebar.classList.remove("open");
    document.getElementById("sidebarScrim").classList.remove("open");
  });
  document.getElementById("sidebarScrim").addEventListener("click", function () {
    sidebar.classList.remove("open");
    this.classList.remove("open");
  });
  document.getElementById("primaryNav").addEventListener("click", function (event) {
    const button = event.target.closest("[data-nav]");
    if (button) navigate(button.dataset.nav);
  });
  document.getElementById("profileButton").addEventListener("click", function () { navigate("Settings"); });
  document.getElementById("searchButton").addEventListener("click", function () { navigate("Search & Filters"); });
  document.getElementById("notificationButton").addEventListener("click", function () { showToast("Brak nowych powiadomień."); });
  document.getElementById("importFile").addEventListener("change", function () {
    if (this.files && this.files.length) importFile(this.files[0]);
    this.value = "";
  });
  contentRoot.addEventListener("click", function (event) {
    const nav = event.target.closest("[data-nav]");
    if (nav) { navigate(nav.dataset.nav); return; }
    const day = event.target.closest("[data-day]");
    if (day) { selectedCalendarDay = day.dataset.day; renderModule(currentPage); return; }
    const button = event.target.closest("[data-action]");
    if (button) { handleAction(button.dataset.action, button.dataset.id || button.dataset.index, button.dataset.scope); return; }
    const range = event.target.closest(".chart-range");
    if (range) {
      const value = range.dataset.range;
      periodSelect.value = value;
      renderDashboard();
      return;
    }
    const tab = event.target.closest(".activity-tab");
    if (tab) { activityTab = tab.dataset.activity; renderActivity(); }
  });
  contentRoot.addEventListener("input", function (event) {
    if (event.target.id === "moduleSearch") {
      const type = document.getElementById("recordTypeFilter");
      renderSearchResults(event.target.value, type ? type.value : "all");
      const search = document.getElementById("moduleSearch");
      if (search) { search.focus(); search.setSelectionRange(search.value.length, search.value.length); }
    }
  });
  contentRoot.addEventListener("change", function (event) {
    if (event.target.id === "firmSelect") {
      firmFilterValue = event.target.value || "all";
      renderDashboard();
    } else if (event.target.id === "recordTypeFilter") {
      const search = document.getElementById("moduleSearch");
      renderSearchResults(search ? search.value : "", event.target.value);
    } else if (event.target.id === "expenseCategoryFilter") {
      const scope = currentPage === "Trading Expenses" ? "trading" : "personal";
      expenseFilterValues[scope] = event.target.value || "all";
      renderModule(currentPage);
    } else if (event.target.matches("[data-eco-currency]")) {
      const currency = event.target.dataset.ecoCurrency;
      economicCurrencies = event.target.checked ? Array.from(new Set(economicCurrencies.concat(currency))) : economicCurrencies.filter(function (item) { return item !== currency; });
      loadEconomicCalendar();
    } else if (event.target.matches("[data-eco-impact]")) {
      const impact = event.target.dataset.ecoImpact;
      economicImpacts = event.target.checked ? Array.from(new Set(economicImpacts.concat(impact))) : economicImpacts.filter(function (item) { return item !== impact; });
      loadEconomicCalendar();
    }
  });
  recordForm.addEventListener("submit", submitRecord);
  recordForm.addEventListener("click", function (event) {
    const nav = event.target.closest("[data-nav]");
    if (nav) { closeModal(); navigate(nav.dataset.nav); return; }
    const button = event.target.closest("[data-action]");
    if (button) handleAction(button.dataset.action, button.dataset.id || button.dataset.index, button.dataset.scope);
  });
  recordForm.addEventListener("input", function (event) { if (event.target.name === "accountLabels") updateEvaluationCount(); });
  recordForm.addEventListener("change", function (event) {
    if (currentRecordType === "payout" && event.target.name === "accountId" && event.target.value) {
      const account = data.accounts.find(function (item) { return item.id === event.target.value; });
      const firm = recordForm.querySelector('[name="firmName"]');
      if (account && firm) firm.value = account.firmName;
    }
    if (currentRecordType === "account" && event.target.name === "accountType") toggleEvaluationFields();
    if (currentRecordType === "trade" && event.target.id === "tradeImages") addTradeImages(event.target.files);
    if (currentRecordType === "expense" && event.target.id === "expenseFiles") addExpenseFiles(event.target.files, event.target);
  });
  document.getElementById("modalClose").addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", function (event) { if (event.target === modalBackdrop) closeModal(); });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modalBackdrop.classList.contains("open")) closeModal();
  });
  initializeCloudApp();
})();
