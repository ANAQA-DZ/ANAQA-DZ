// ANAQA-DZ Shared Utilities
export const WILAYAS = [
  "01 - أدرار","02 - الشلف","03 - الأغواط","04 - أم البواقي","05 - باتنة",
  "06 - بجاية","07 - بسكرة","08 - بشار","09 - البليدة","10 - البويرة",
  "11 - تمنراست","12 - تبسة","13 - تلمسان","14 - تيارت","15 - تيزي وزو",
  "16 - الجزائر","17 - الجلفة","18 - جيجل","19 - سطيف","20 - سعيدة",
  "21 - سكيكدة","22 - سيدي بلعباس","23 - عنابة","24 - قالمة","25 - قسنطينة",
  "26 - المدية","27 - مستغانم","28 - المسيلة","29 - معسكر","30 - ورقلة",
  "31 - وهران","32 - البيض","33 - إليزي","34 - برج بوعريريج","35 - بومرداس",
  "36 - الطارف","37 - تندوف","38 - تيسمسيلت","39 - الوادي","40 - خنشلة",
  "41 - سوق أهراس","42 - تيبازة","43 - ميلة","44 - عين الدفلى","45 - النعامة",
  "46 - عين تموشنت","47 - غرداية","48 - غليزان","49 - تيميمون","50 - برج باجي مختار",
  "51 - أولاد جلال","52 - بني عباس","53 - عين صالح","54 - عين قزام","55 - تقرت",
  "56 - جانت","57 - المغير","58 - المنيعة",
  "59 - آفلو","60 - بريكة","61 - القنطرة","62 - بئر العاتر","63 - العريشة","64 - قصر الشلالة","65 - عين وسارة","66 - مسعد","67 - قصر البخاري","68 - بوسعادة","69 - الأبيض سيدي الشيخ"
];

export const ORDER_STATUSES = {
  pending:   { ar: "جديدة",      color: "#f59e0b" },
  confirmed: { ar: "مؤكدة",      color: "#3b82f6" },
  preparing: { ar: "قيد التحضير", color: "#8b5cf6" },
  shipped:   { ar: "تم الشحن",   color: "#06b6d4" },
  delivered: { ar: "تم التسليم", color: "#10b981" },
  cancelled: { ar: "ملغاة",      color: "#ef4444" }
};

export function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
}

export function formatPrice(n) {
  return Number(n || 0).toLocaleString("fr-DZ") + " دج";
}

export function formatDate(ts) {
  if (!ts) return "—";
  try {
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleString("ar-DZ", { dateStyle: "medium", timeStyle: "short" });
  } catch {
    return "—";
  }
}

export function generateOrderNumber() {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const r = Math.floor(Math.random() * 9000) + 1000;
  return `AQ${y}${m}${d}-${r}`;
}

export function showToast(msg, type = "info") {
  let box = document.getElementById("anaqa-toast");
  if (!box) {
    box = document.createElement("div");
    box.id = "anaqa-toast";
    box.className = "toast-container";
    document.body.appendChild(box);
  }
  const el = document.createElement("div");
  el.className = `toast toast-${type}`;
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.classList.add("show"), 10);
  setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => el.remove(), 300);
  }, 3500);
}

export function setLoading(btn, loading) {
  if (!btn) return;
  if (loading) {
    btn.dataset.originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner"></span> جاري...`;
  } else {
    btn.disabled = false;
    btn.innerHTML = btn.dataset.originalText || btn.innerHTML;
  }
}
