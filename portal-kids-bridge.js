/* ==========================================================================
   portal-kids-bridge.js — બાળ આનંદ શાળા પોર્ટલ (ધોરણ ૫ થી ૮)
   geometry.html, shapes.html, master-notes.html, maths-reading-notes.html
   ને ઓટોમેટિક લૉગિન, ઓફલાઇન-ઓનલાઇન અને બાળકો માટે હળવું બનાવતું સ્માર્ટ બ્રિજ
   ========================================================================== */
(function () {
    // ૧. વિદ્યાર્થી લૉગિન તપાસો
    var saved = localStorage.getItem("kids_portal_student");
    if (!saved) {
        window.location.href = "index.html";
        return;
    }
    var stu = {};
    try { stu = JSON.parse(saved); }
    catch (e) { window.location.href = "index.html"; return; }

    // ૨. પોર્ટલની રંગબેરંગી થીમ અને ઓફલાઇન ફોન્ટ CSS ઉમેરો
    var style = document.createElement("style");
    style.textContent =
        "body { font-family: 'Noto Sans Gujarati', 'Shruti', 'Nirmala UI', sans-serif !important; " +
        "background: linear-gradient(135deg, #38bdf8 0%, #818cf8 45%, #f472b6 100%) !important; background-attachment: fixed !important; }" +
        "body.dark-mode { background: #060913 !important; }" +
        ".wrapper, .portal-wrapper, .container { border: 4px solid #fde047 !important; border-radius: 26px !important; }" +
        ".kp-pill { display:inline-flex; align-items:center; gap:5px; padding:5px 11px; border-radius:999px; font-size:12px; font-weight:900; }" +
        ".kp-stu { background:#eff6ff; color:#1d4ed8; border:1.5px solid #bfdbfe; }" +
        ".kp-on { background:#dcfce7; color:#15803d; border:1.5px solid #86efac; }" +
        ".kp-off { background:#fee2e2; color:#b91c1c; border:1.5px solid #fca5a5; }";
    document.head.appendChild(style);

    // ૩. TET / GPSC / ધોરણ 10 ના અઘરા શબ્દોને બાળકો માટે સરળ બનાવતું ફંક્શન
    var replacements = [
        [/\(ધોરણ 10 સુધી\)/gi, "(ધોરણ ૫ થી ૮)"],
        [/ધોરણ 10 નો સૌથી IMP પ્રમેય!?/gi, "ખાસ જાણવા જેવો પ્રમેય"],
        [/\(ધોરણ 10 — PA = PB & 90°\)/gi, "(વર્તુળના સ્પર્શકનો નિયમ)"],
        [/\(ધોરણ 10\)/gi, "(વિશેષ જ્ઞાન)"],
        [/ધોરણ 10 & TET ખાસ:/gi, "ખાસ જાણવા જેવું:"],
        [/TET-2 ના ૩ ગોલ્ડન/gi, "ગણિતના ૩ ખાસ"],
        [/\(TET-2 ખાસ\)/gi, "(ખાસ જાણો)"],
        [/\(TET ખાસ!?\)/gi, "(ખાસ જાણો)"],
        [/\(TET ટ્રેપ\)/gi, "(ખાસ ધ્યાન રાખો)"],
        [/TET ખાસ ટ્રેપ!?/gi, "ખાસ ધ્યાન રાખો!"],
        [/TET ખાસ:/gi, "ખાસ જાણવા જેવું:"],
        [/TET પરીક્ષાના ખાસ/gi, "ખાસ યાદ રાખવાના"],
        [/TET નો સૌથી ફેવરિટ પ્રશ્ન:/gi, "ખાસ સૂત્ર:"],
        [/TET પ્રશ્ન:/gi, "ખાસ યાદ રાખો:"],
        [/TET થી GPSC સુધીની સંપૂર્ણ નોંધ/gi, "ધોરણ ૫ થી ૮ માટે ગણિતની સરળ નોંધ"],
        [/TET સ્પેશિયલ/gi, "ધોરણ ૫ થી ૮"]
    ];

    function cleanTextNode(node) {
        if (!node || !node.nodeValue) return;
        var val = node.nodeValue;
        var changed = false;
        for (var i = 0; i < replacements.length; i++) {
            if (replacements[i][0].test(val)) {
                val = val.replace(replacements[i][0], replacements[i][1]);
                changed = true;
            }
        }
        if (changed) node.nodeValue = val;
    }

    function cleanSubtree(root) {
        if (!root) return;
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
        var n;
        while ((n = walker.nextNode())) cleanTextNode(n);
    }

    function updateNetBadge() {
        var b = document.getElementById("kpNetBadge");
        if (!b) return;
        var online = navigator.onLine;
        b.className = "kp-pill " + (online ? "kp-on" : "kp-off");
        b.innerText = online ? "🟢 ઓનલાઈન" : "🔴 ઓફલાઈન";
    }

    window.addEventListener("online", updateNetBadge);
    window.addEventListener("offline", updateNetBadge);

    window.addEventListener("DOMContentLoaded", function () {
        // ટાઇટલ અને ફૂટર અપડેટ
        document.title = document.title.replace(/TET સ્પેશિયલ|ધોરણ 10 સુધી/gi, "ધોરણ ૫ થી ૮");
        var footer = document.querySelector(".footer-note, .portal-footer");
        if (footer) {
            footer.innerHTML = "બાળ આનંદ શાળા પોર્ટલ | ગણિતની જાદુઈ દુનિયા (ધોરણ ૫ થી ૮)";
        }

        // ટોપ બારમાં 'જાદુઈ ગણિત' અને 'ડેશબોર્ડ' બટન ગોઠવો
        var backLink = document.querySelector('.top-bar a[href="index.html"]');
        if (backLink) {
            backLink.href = "maths.html";
            backLink.innerHTML = "⬅️ જાદુઈ ગણિત";

            var dashBtn = document.createElement("a");
            dashBtn.href = "index.html";
            dashBtn.className = backLink.className;
            dashBtn.innerHTML = "🏠 ડેશબોર્ડ";
            backLink.parentNode.insertBefore(dashBtn, backLink.nextSibling);
        }

        // વિદ્યાર્થીનું નામ અને ઓનલાઇન/ઓફલાઇન બેજ ઉમેરો
        var topActions = document.getElementById("topActions") || document.querySelector(".top-actions") || document.querySelector(".top-bar");
        if (topActions) {
            var stuPill = document.createElement("span");
            stuPill.className = "kp-pill kp-stu";
            stuPill.innerText = (stu.avatar || "🦁") + " " + (stu.firstName || stu.fullName || "વિદ્યાર્થી");

            var netPill = document.createElement("span");
            netPill.id = "kpNetBadge";
            netPill.className = "kp-pill kp-on";

            topActions.insertBefore(netPill, topActions.firstChild);
            topActions.insertBefore(stuPill, topActions.firstChild);
            updateNetBadge();
        }

        // પેજની બધી ટેક્સ્ટ સાફ કરો + ડાયનેમિક ફેરફારો પર નજર રાખો
        cleanSubtree(document.body);
        var observer = new MutationObserver(function (mutations) {
            mutations.forEach(function (m) {
                m.addedNodes.forEach(function (node) {
                    if (node.nodeType === 3) cleanTextNode(node);
                    else if (node.nodeType === 1) cleanSubtree(node);
                });
            });
        });
        observer.observe(document.body, { childList: true, subtree: true });
    });
})();