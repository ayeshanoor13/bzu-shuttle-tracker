import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBO-qKYLjbSkzUGC1bLFIhqu6nmLr86cAI",
  authDomain: "bzu-shuttle-tracker-d8a45.firebaseapp.com",
  projectId: "bzu-shuttle-tracker-d8a45",
  storageBucket: "bzu-shuttle-tracker-d8a45.firebasestorage.app",
  messagingSenderId: "1078312766147",
  appId: "1:1078312766147:web:db2a4e7674e4dca0deb076",
  measurementId: "G-TJY5G71F6T"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const routesCol = collection(db, "routeStatuses");

const LOCAL_CACHE_KEY = "bzu_transport_live_cache_v1";
let liveRouteState = JSON.parse(localStorage.getItem(LOCAL_CACHE_KEY) || "{}");

export async function syncRouteStatus(routeId, payload) {
  const updatedRecord = {
    routeId,
    status: payload.status,
    currentStop: payload.currentStop,
    currentStopIndex: payload.currentStopIndex ?? 0,
    direction: payload.direction || "outbound",
    selectedCityRoute: payload.selectedCityRoute || "",
    lastUpdatedText: payload.lastUpdatedText || "",
    updatedBy: payload.updatedBy || "Student Check-in",
    updatedAt: Date.now()
  };

  liveRouteState[routeId] = updatedRecord;
  localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(liveRouteState));

  try {
    await setDoc(doc(routesCol, routeId), updatedRecord, { merge: true });
  } catch (err) {
    console.error("Failed to sync route status to Firestore:", err);
  }
}

export function listenToLiveRoutes(onStateChange) {
  return onSnapshot(routesCol, (snapshot) => {
    const nextState = { ...liveRouteState };
    snapshot.docChanges().forEach((change) => {
      if (change.type === "added" || change.type === "modified") {
        nextState[change.doc.id] = change.doc.data();
      }
    });
    liveRouteState = nextState;
    localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(liveRouteState));
    onStateChange(liveRouteState);
  });
}

const STORAGE_KEY = "bzu_shuttle_tracker_v1";
const DRIVER_PIN = "1234";

const CITY_ROUTES = [
  "Peeran Gaib",
  "Masoom Shah Road",
  "Chowk Kumharan",
  "Mumtazabad",
  "Chungi No. 14",
  "Shah Rukn-e-Alam",
  "7UP",
  "City Route",
  "Eid Gah",
  "Rangeel Pur",
  "Wilayat Abad",
  "Chowk Shaheedan",
  "Chowk Naag Shah",
  "Bilal Chowk",
  "19-kassi",
  "Makhdoom Rasheed",
  "By Pass",
  "Adda Laar",
  "Sher Shah",
  "Al-Quresh / Basti Khudadaad",
  "Nadra Abad/Basti Khudadaad",
  "Qasim Bela",
  "Dars Chawan",
  "Aelum Pur",
  "IMS (Garden Town & By Pass)",
  "Textile College",
  "Kabir Wala City",
  "Jahania City"
];

const DEFAULT_SERVICES = [
  {
    id: "chungi-09",
    pill: "New Campus ↔ Chungi No. 09",
    title: "Bus Schedule — New Campus ↔ Chungi No. 09",
    meta: "Monday to Friday • Effective 24-08-2026",
    nextDeparture: "09:30 AM",
    nextOrigin: "New Campus",
    nextDestination: "Chungi No. 09",
    status: "IDLE",
    currentStopIndex: 0,
    direction: "outbound",
    selectedCityRoute: "",
    lastUpdatedText: "Official timetable loaded",
    stops: [
      "New Campus Stand",
      "BZU Gate / Bosan Corridor",
      "Chungi No. 09 Terminal"
    ],
    slots: [
      {
        heading: "From New Campus",
        morning: "06:30, 07:00, 07:30, 08:00, 08:30, 09:30, 09:55",
        afternoon: "01:45, 04:00, 04:30, 05:30"
      },
      {
        heading: "From Chungi No. 09",
        morning: "07:00, 07:30, 08:00, 08:30, 09:00, 10:00, 10:30",
        afternoon: "02:15, 04:30, 05:00, 06:00"
      }
    ],
    showCityRoutes: false
  },
  {
    id: "kumharan-shuttle",
    pill: "Shuttle: Chowk Kumharan Wala",
    title: "Shuttle Service — Chowk Kumharan Wala",
    meta: "Monday to Friday • Note: BZU to Sahu Chowk runs 02:35 PM to 03:00 PM",
    nextDeparture: "08:00 AM",
    nextOrigin: "New Campus",
    nextDestination: "Chowk Kumharan Wala",
    status: "IDLE",
    currentStopIndex: 0,
    direction: "outbound",
    selectedCityRoute: "",
    lastUpdatedText: "Official timetable loaded",
    stops: [
      "New Campus Stand",
      "Mid-Route Checkpoint",
      "Chowk Kumharan Wala"
    ],
    slots: [
      {
        heading: "From New Campus (Morning)",
        morning: "08:00, 08:30, 09:55",
        afternoon: "See Sahu Chowk note (02:35 PM – 03:00 PM)"
      },
      {
        heading: "From Chowk Kumharan Wala (Morning)",
        morning: "07:30, 08:00, 08:30, 09:00, 10:30",
        afternoon: "Check Coaster afternoon timings"
      }
    ],
    showCityRoutes: false
  },
  {
    id: "kumharan-coaster",
    pill: "Coaster: Chowk Kumharan Wala",
    title: "Coaster Schedule — Chowk Kumharan Wala",
    meta: "Monday to Friday • Note: BZU to Sahu Chowk runs 02:35 PM to 03:00 PM",
    nextDeparture: "06:50 AM (Two Coaster)",
    nextOrigin: "New Campus",
    nextDestination: "Chowk Kumharan Wala",
    status: "IDLE",
    currentStopIndex: 0,
    direction: "outbound",
    selectedCityRoute: "",
    lastUpdatedText: "Official timetable loaded",
    stops: [
      "New Campus Coaster Bay",
      "Route Checkpoint",
      "Chowk Kumharan Wala"
    ],
    slots: [
      {
        heading: "From New Campus",
        morning: "06:50 (Two Coaster)",
        afternoon: "04:30, 05:30"
      },
      {
        heading: "From Chowk Kumharan Wala",
        morning: "07:30, 09:30",
        afternoon: "05:00, 06:00"
      }
    ],
    showCityRoutes: false
  },
  {
    id: "city-routes",
    pill: "City Routes (1–28)",
    title: "City Routes (Sr. 1–28) — From New Campus",
    meta: "Timings: 06:15 AM, 01:45 PM to 04:15 PM (Dars Chawan & Band Bosan: 02:30 PM; Fri: 12:00 Noon & 04:15 PM)",
    nextDeparture: "01:45 PM",
    nextOrigin: "New Campus",
    nextDestination: "Selected City Route (1–28)",
    status: "IDLE",
    currentStopIndex: 0,
    direction: "outbound",
    selectedCityRoute: "",
    lastUpdatedText: "Official timetable loaded",
    stops: [
      "New Campus Departure Bays",
      "City Corridor / Chowk",
      "Designated City Stop"
    ],
    slots: [
      {
        heading: "Standard City Route Window",
        morning: "06:15 AM",
        afternoon: "01:45 PM to 04:15 PM"
      },
      {
        heading: "Special / Friday & Sahu Chowk Notes",
        morning: "Fri: Dars Chawan & Band Bosan at 12:00 Noon & 04:15 PM",
        afternoon: "Dars Chawan & Band Bosan: 02:30 PM | Sahu Chowk: 02:35 PM–03:00 PM"
      }
    ],
    showCityRoutes: true
  }
];

let state = loadState();
let selectedId = state.services[0].id;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.services)) {
        parsed.services = parsed.services.map((svc) => ({
          ...svc,
          direction: svc.direction || "outbound",
          selectedCityRoute: svc.selectedCityRoute || ""
        }));
        return parsed;
      }
    }
  } catch (err) {
    console.error("Failed to load saved state:", err);
  }
  return { services: structuredClone(DEFAULT_SERVICES) };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getActiveService() {
  return state.services.find((s) => s.id === selectedId) || state.services[0];
}

function nowLabel() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function updateDirectionForStop(svc, nextIndex) {
  const lastIdx = svc.stops.length - 1;
  if (nextIndex <= 0) {
    svc.direction = "outbound";
  } else if (nextIndex >= lastIdx) {
    svc.direction = "inbound";
  } else if (nextIndex < svc.currentStopIndex) {
    svc.direction = "inbound";
  } else if (nextIndex > svc.currentStopIndex) {
    svc.direction = "outbound";
  } else if (!svc.direction) {
    svc.direction = "outbound";
  }
}

function getNextDestination(svc) {
  const lastIdx = svc.stops.length - 1;
  const idx = svc.currentStopIndex ?? 0;
  const dir = svc.direction || "outbound";

  if (svc.id === "chungi-09") {
    if (svc.status === "IDLE") return svc.nextDestination;
    if (idx <= 0) return "Chungi No. 09";
    if (idx >= lastIdx) return "New Campus";
    return dir === "inbound" ? "New Campus" : "Chungi No. 09";
  }

  if (svc.id === "kumharan-shuttle" || svc.id === "kumharan-coaster") {
    if (svc.status === "IDLE") return svc.nextDestination;
    if (idx <= 0) return "Chowk Kumharan Wala";
    if (idx >= lastIdx) return "New Campus";
    return dir === "inbound" ? "New Campus" : "Chowk Kumharan Wala";
  }

  if (svc.id === "city-routes") {
    return svc.selectedCityRoute || svc.nextDestination;
  }

  if (svc.status === "IDLE") return svc.nextDestination;
  return svc.stops[idx + 1] || svc.nextDestination;
}

function pushServiceUpdate(svc, updatedBy) {
  saveState();
  renderAll();
  const stopName = svc.stops[svc.currentStopIndex] || svc.nextOrigin;
  syncRouteStatus(svc.id, {
    status: svc.status,
    currentStop: stopName,
    currentStopIndex: svc.currentStopIndex,
    direction: svc.direction || "outbound",
    selectedCityRoute: svc.selectedCityRoute || "",
    lastUpdatedText: svc.lastUpdatedText,
    updatedBy
  });
}

function applyRemoteRoutes(remoteState) {
  let changed = false;
  state.services.forEach((svc) => {
    const remote = remoteState[svc.id];
    if (!remote) return;
    if (remote.status && remote.status !== svc.status) {
      svc.status = remote.status;
      changed = true;
    }
    if (typeof remote.currentStopIndex === "number" && svc.stops[remote.currentStopIndex]) {
      if (remote.currentStopIndex !== svc.currentStopIndex) {
        svc.currentStopIndex = remote.currentStopIndex;
        changed = true;
      }
    }
    if (remote.direction && remote.direction !== svc.direction) {
      svc.direction = remote.direction;
      changed = true;
    }
    if (typeof remote.selectedCityRoute === "string" && remote.selectedCityRoute !== svc.selectedCityRoute) {
      svc.selectedCityRoute = remote.selectedCityRoute;
      changed = true;
    }
    if (remote.lastUpdatedText && remote.lastUpdatedText !== svc.lastUpdatedText) {
      svc.lastUpdatedText = remote.lastUpdatedText;
      changed = true;
    }
  });
  if (changed) {
    saveState();
    renderAll();
  }
}

function renderPills() {
  const wrap = document.getElementById("service-pills");
  wrap.innerHTML = "";
  state.services.forEach((svc) => {
    const btn = document.createElement("button");
    btn.className = `route-pill ${svc.id === selectedId ? "active" : ""}`;
    btn.textContent = svc.pill;
    btn.addEventListener("click", () => {
      selectedId = svc.id;
      document.getElementById("crowd-feedback").textContent = "";
      renderAll();
    });
    wrap.appendChild(btn);
  });
}

function renderHeroAndTimeline() {
  const svc = getActiveService();
  const badge = document.getElementById("status-badge");
  badge.className = "badge";

  if (svc.status === "LIVE") {
    badge.classList.add("badge-live");
    badge.textContent = "En Route • Live";
  } else if (svc.status === "DELAYED") {
    badge.classList.add("badge-delayed");
    badge.textContent = "Delayed (+10m)";
  } else {
    badge.classList.add("badge-idle");
    badge.textContent = "Schedule / Not Started";
  }

  document.getElementById("service-title").textContent = svc.title;
  document.getElementById("service-meta").textContent = svc.meta;
  document.getElementById("next-departure").textContent = svc.nextDeparture;
  document.getElementById("next-origin").textContent = `from ${svc.nextOrigin}`;
  document.getElementById("last-updated-text").textContent = svc.lastUpdatedText;

  const currentStop = svc.stops[svc.currentStopIndex];
  if (svc.status === "IDLE") {
    document.getElementById("current-location-text").textContent = `Scheduled at ${svc.nextOrigin}`;
  } else {
    document.getElementById("current-location-text").textContent = currentStop;
  }
  document.getElementById("next-stop-text").textContent = getNextDestination(svc);

  const timeline = document.getElementById("stops-timeline");
  const select = document.getElementById("crowd-stop-select");
  const driverGrid = document.getElementById("driver-stops-buttons");
  timeline.innerHTML = "";
  select.innerHTML = "";
  driverGrid.innerHTML = "";

  svc.stops.forEach((stop, idx) => {
    const li = document.createElement("li");
    li.className = `timeline-item ${svc.status !== "IDLE" && idx === svc.currentStopIndex ? "current" : ""}`;
    li.innerHTML = `<span>${stop}</span>`;
    if (svc.status !== "IDLE" && idx === svc.currentStopIndex) {
      const tag = document.createElement("span");
      tag.className = "tag-here";
      tag.textContent = "Current";
      li.appendChild(tag);
    }
    timeline.appendChild(li);

    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = stop;
    if (idx === svc.currentStopIndex) opt.selected = true;
    select.appendChild(opt);

    const dBtn = document.createElement("button");
    dBtn.type = "button";
    dBtn.className = `stop-check-btn ${svc.status !== "IDLE" && idx === svc.currentStopIndex ? "active-stop" : ""}`;
    dBtn.textContent = `${idx + 1}. ${stop}`;
    dBtn.addEventListener("click", () => {
      if (svc.status === "IDLE") svc.status = "LIVE";
      updateDirectionForStop(svc, idx);
      svc.currentStopIndex = idx;
      svc.lastUpdatedText = `${nowLabel()} (Driver Check-in)`;
      pushServiceUpdate(svc, "Driver / Monitor");
    });
    driverGrid.appendChild(dBtn);
  });

  const scheduleBox = document.getElementById("schedule-content");
  scheduleBox.innerHTML = "";
  svc.slots.forEach((slot) => {
    const div = document.createElement("div");
    div.className = "slot-box";
    div.innerHTML = `
      <h4>${slot.heading}</h4>
      <p class="slot-row"><strong>Morning:</strong> ${slot.morning}</p>
      <p class="slot-row"><strong>Afternoon / Notes:</strong> ${slot.afternoon}</p>
    `;
    scheduleBox.appendChild(div);
  });

  document.getElementById("city-routes-card").classList.toggle("hidden", !svc.showCityRoutes);
  renderCityRoutes();
}

function renderCityRoutes() {
  const svc = getActiveService();
  const query = document.getElementById("city-route-search").value.trim().toLowerCase();
  const list = document.getElementById("city-routes-list");
  const select = document.getElementById("city-route-select");
  list.innerHTML = "";

  if (select && select.options.length === 0) {
    const defaultOpt = document.createElement("option");
    defaultOpt.value = "";
    defaultOpt.textContent = "Choose City Route (1–28)";
    select.appendChild(defaultOpt);

    CITY_ROUTES.forEach((name, idx) => {
      const label = `${idx + 1}. ${name}`;
      const opt = document.createElement("option");
      opt.value = label;
      opt.textContent = label;
      select.appendChild(opt);
    });
  }

  if (select) {
    select.value = svc.selectedCityRoute || "";
  }

  CITY_ROUTES.forEach((name, idx) => {
    const num = idx + 1;
    const label = `${num}. ${name}`;
    const match = !query || name.toLowerCase().includes(query) || String(num) === query;
    if (!match) return;
    const item = document.createElement("div");
    item.className = `city-item ${svc.selectedCityRoute === label ? "selected-city-route" : ""}`;
    item.textContent = label;
    item.style.cursor = "pointer";
    item.addEventListener("click", () => {
      svc.selectedCityRoute = label;
      svc.lastUpdatedText = `${nowLabel()} (Route ${num} Selected)`;
      pushServiceUpdate(svc, "Student Check-in");
    });
    list.appendChild(item);
  });
}

function renderAll() {
  renderPills();
  renderHeroAndTimeline();
}

// Mode Tabs
const btnStudent = document.getElementById("btn-student-mode");
const btnDriver = document.getElementById("btn-driver-mode");
const studentPanel = document.getElementById("student-panel");
const driverPanel = document.getElementById("driver-panel");

btnStudent.addEventListener("click", () => {
  btnStudent.classList.add("active");
  btnDriver.classList.remove("active");
  studentPanel.classList.remove("hidden");
  driverPanel.classList.add("hidden");
});

btnDriver.addEventListener("click", () => {
  btnDriver.classList.add("active");
  btnStudent.classList.remove("active");
  driverPanel.classList.remove("hidden");
  studentPanel.classList.add("hidden");
});

// Crowd Check-In
document.getElementById("crowd-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const svc = getActiveService();
  const idx = Number(document.getElementById("crowd-stop-select").value);
  if (svc.status === "IDLE") svc.status = "LIVE";
  updateDirectionForStop(svc, idx);
  svc.currentStopIndex = idx;
  svc.lastUpdatedText = `${nowLabel()} (Student Check-in)`;
  pushServiceUpdate(svc, "Student Check-in");
  document.getElementById("crowd-feedback").textContent = `Updated location to "${svc.stops[idx]}".`;
});

// City Route Filter & Selection
document.getElementById("city-route-search").addEventListener("input", renderCityRoutes);

const cityRouteSelect = document.getElementById("city-route-select");
if (cityRouteSelect) {
  cityRouteSelect.addEventListener("change", (e) => {
    const svc = getActiveService();
    svc.selectedCityRoute = e.target.value;
    svc.lastUpdatedText = `${nowLabel()} (Route Selected)`;
    pushServiceUpdate(svc, "Student Check-in");
  });
}

// Driver PIN & Controls
document.getElementById("driver-login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const pin = document.getElementById("driver-pin-input").value.trim();
  if (pin === DRIVER_PIN) {
    document.getElementById("driver-login-card").classList.add("hidden");
    document.getElementById("driver-controls-card").classList.remove("hidden");
    document.getElementById("login-error").textContent = "";
    document.getElementById("driver-pin-input").value = "";
  } else {
    document.getElementById("login-error").textContent = "Invalid PIN. Use 1234 for demo access.";
  }
});

document.getElementById("btn-driver-logout").addEventListener("click", () => {
  document.getElementById("driver-controls-card").classList.add("hidden");
  document.getElementById("driver-login-card").classList.remove("hidden");
});

document.getElementById("btn-start-trip").addEventListener("click", () => {
  const svc = getActiveService();
  svc.status = "LIVE";
  svc.currentStopIndex = 0;
  svc.direction = "outbound";
  svc.lastUpdatedText = `${nowLabel()} (Trip Started)`;
  pushServiceUpdate(svc, "Driver / Monitor");
});

document.getElementById("btn-toggle-delay").addEventListener("click", () => {
  const svc = getActiveService();
  svc.status = svc.status === "DELAYED" ? "LIVE" : "DELAYED";
  svc.lastUpdatedText = `${nowLabel()} (${svc.status === "DELAYED" ? "Delay Reported" : "On Time"})`;
  pushServiceUpdate(svc, "Driver / Monitor");
});

document.getElementById("btn-end-trip").addEventListener("click", () => {
  const svc = getActiveService();
  svc.status = "IDLE";
  svc.currentStopIndex = 0;
  svc.direction = "outbound";
  svc.selectedCityRoute = "";
  svc.lastUpdatedText = `${nowLabel()} (Reset to Schedule)`;
  pushServiceUpdate(svc, "Driver / Monitor");
});

applyRemoteRoutes(liveRouteState);
renderAll();
listenToLiveRoutes(applyRemoteRoutes);