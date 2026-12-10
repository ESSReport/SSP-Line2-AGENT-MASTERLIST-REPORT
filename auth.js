// auth.js

const ADMIN_PIN = "11302024";
const TL_PINS = {
  "LEE": "220685",
  "DARAZ": "846513",
  "ONEMEN": "472199",
  "XYZ": "133548",
  "JAVED": "592297",
  "AIMAN": "938106",
  "BERLIN": "882271",
  "SHARIF": "475183",
  "KING": "269635",
  "OSMAN": "563902",
  "KANAK": "516698",
  "MIR": "356813",
  "RC": "196835",
  "SABBIR": "423391",
  "JEWEL": "423571",
  "DEAN": "423461",
  "RAY": "859833",
  "NURNOBY": "634125",
  "RUHUL": "863147",
  "ALEX": "742593",
  "PALI": "742653",
  "LIMON": "743457",
  "MUNIM": "524789",
  "MOTIN": "364895",
  "TANVIR": "391438",
  "ALI": "595724",
  "ISMAIL": "649123",
  "CHAK": "674528",
  "EMON": "248791",
  "ALADDIN": "572155",
  "RAJ": "293496",
  "NIJHUM": "522478",
  "MUMTA": "523589",
  "NOYON": "689773",
  "MIHOR": "721657",
  "MIRAAN": "385267",
  "KAISARUL": "394156"
};

// -------------------------
// Admin Access
// -------------------------
window.requireAdmin = async function() {
  if (sessionStorage.getItem("isAdmin") === "true") return true;
  const entered = prompt("🔐 Enter Admin PIN:");
  if (entered === ADMIN_PIN) {
    sessionStorage.setItem("isAdmin", "true");
    return true;
  }
  throw new Error("Invalid Admin PIN");
};

// -------------------------
// Team Leader Access
// -------------------------
window.requireTeamLeader = async function(tlName) {
  const tl = tlName.toUpperCase();
  if (!TL_PINS[tl]) throw new Error("Team Leader not registered");

  // Check session
  if (sessionStorage.getItem("currentTL") === tl) return true;

  const entered = prompt(`🔐 Enter PIN for Team Leader: ${tl}`);
  if (entered === TL_PINS[tl]) {
    sessionStorage.setItem("currentTL", tl);
    return true;
  }
  throw new Error("Invalid TL PIN");
};

// Unified check
window.checkTLAccess = async function(tlName) {
  if (!tlName) throw new Error("Team Leader not specified");
  return await window.requireTeamLeader(tlName);
};
