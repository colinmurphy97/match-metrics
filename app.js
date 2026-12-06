"use strict";
const { useState, useEffect, useRef } = React;
const mkIcon = (children) => ({ size = 16 }) => (React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, children));
const CheckCircle2 = mkIcon(React.createElement(React.Fragment, null,
    React.createElement("circle", { cx: "12", cy: "12", r: "10" }),
    React.createElement("path", { d: "m9 12 2 2 4-4" })));
const XCircle = mkIcon(React.createElement(React.Fragment, null,
    React.createElement("circle", { cx: "12", cy: "12", r: "10" }),
    React.createElement("path", { d: "m15 9-6 6" }),
    React.createElement("path", { d: "m9 9 6 6" })));
const Shield = mkIcon(React.createElement("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }));
const Target = mkIcon(React.createElement(React.Fragment, null,
    React.createElement("circle", { cx: "12", cy: "12", r: "10" }),
    React.createElement("circle", { cx: "12", cy: "12", r: "6" }),
    React.createElement("circle", { cx: "12", cy: "12", r: "2" })));
const Ban = mkIcon(React.createElement(React.Fragment, null,
    React.createElement("circle", { cx: "12", cy: "12", r: "10" }),
    React.createElement("path", { d: "m4.9 4.9 14.2 14.2" })));
const Play = mkIcon(React.createElement("polygon", { points: "6 3 20 12 6 21 6 3" }));
const Pause = mkIcon(React.createElement(React.Fragment, null,
    React.createElement("rect", { x: "14", y: "4", width: "4", height: "16", rx: "1" }),
    React.createElement("rect", { x: "6", y: "4", width: "4", height: "16", rx: "1" })));
const RotateCcw = mkIcon(React.createElement(React.Fragment, null,
    React.createElement("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
    React.createElement("path", { d: "M3 3v5h5" })));
const BarChart3 = mkIcon(React.createElement(React.Fragment, null,
    React.createElement("path", { d: "M3 3v18h18" }),
    React.createElement("path", { d: "M18 17V9" }),
    React.createElement("path", { d: "M13 17V5" }),
    React.createElement("path", { d: "M8 17v-3" })));
const ArrowLeft = mkIcon(React.createElement(React.Fragment, null,
    React.createElement("path", { d: "m12 19-7-7 7-7" }),
    React.createElement("path", { d: "M19 12H5" })));
const Undo2 = mkIcon(React.createElement(React.Fragment, null,
    React.createElement("path", { d: "M9 14 4 9l5-5" }),
    React.createElement("path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" })));
const Calendar = mkIcon(React.createElement(React.Fragment, null,
    React.createElement("rect", { x: "3", y: "4", width: "18", height: "18", rx: "2" }),
    React.createElement("path", { d: "M16 2v4" }),
    React.createElement("path", { d: "M8 2v4" }),
    React.createElement("path", { d: "M3 10h18" })));
const MapPin = mkIcon(React.createElement(React.Fragment, null,
    React.createElement("path", { d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" }),
    React.createElement("circle", { cx: "12", cy: "10", r: "3" })));
const Trophy = mkIcon(React.createElement(React.Fragment, null,
    React.createElement("path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6" }),
    React.createElement("path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18" }),
    React.createElement("path", { d: "M4 22h16" }),
    React.createElement("path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" }),
    React.createElement("path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" }),
    React.createElement("path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z" })));
const Download = mkIcon(React.createElement(React.Fragment, null,
    React.createElement("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
    React.createElement("polyline", { points: "7 10 12 15 17 10" }),
    React.createElement("line", { x1: "12", x2: "12", y1: "15", y2: "3" })));
function Cell() { return null; }
function Tooltip() { return null; }
function Legend() { return null; }
function Pie() { return null; }
function ResponsiveContainer({ width = "100%", height = 200, children }) {
    const ref = useRef(null);
    const [w, setW] = useState(300);
    useEffect(() => {
        const update = () => { if (ref.current && ref.current.clientWidth)
            setW(ref.current.clientWidth); };
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, []);
    return React.createElement("div", { ref: ref, style: { width, height } }, React.cloneElement(children, { width: w, height }));
}
function PieChart({ width, height, children }) {
    const pie = React.Children.toArray(children).find((k) => k.type === Pie);
    if (!pie)
        return null;
    const { data = [], dataKey = "value", cx = "50%", cy = "50%", innerRadius = 0, outerRadius = 70, paddingAngle = 0, stroke, strokeWidth = 1, label } = pie.props;
    const cells = React.Children.toArray(pie.props.children).filter((k) => k.type === Cell);
    const px = (v, size) => (typeof v === "string" ? (parseFloat(v) / 100) * size : v);
    const cxp = px(cx, width), cyp = px(cy, height);
    const total = data.reduce((a, d) => a + d[dataKey], 0);
    const pt = (r, a) => [cxp + r * Math.cos(a), cyp + r * Math.sin(a)];
    let angle = -Math.PI / 2;
    const slices = [];
    data.forEach((d, i) => {
        const v = d[dataKey];
        if (!v)
            return;
        const sweep = (v / total) * Math.PI * 2;
        const pad = data.filter((x) => x[dataKey]).length > 1 ? (paddingAngle * Math.PI) / 180 : 0;
        const a0 = angle + pad / 2;
        const a1 = Math.min(angle + sweep - pad / 2, a0 + Math.PI * 2 - 0.0001);
        angle += sweep;
        const large = a1 - a0 > Math.PI ? 1 : 0;
        const [x0, y0] = pt(outerRadius, a0), [x1, y1] = pt(outerRadius, a1);
        let path;
        if (innerRadius > 0) {
            const [x2, y2] = pt(innerRadius, a1), [x3, y3] = pt(innerRadius, a0);
            path = `M${x0} ${y0}A${outerRadius} ${outerRadius} 0 ${large} 1 ${x1} ${y1}L${x2} ${y2}A${innerRadius} ${innerRadius} 0 ${large} 0 ${x3} ${y3}Z`;
        }
        else {
            path = `M${cxp} ${cyp}L${x0} ${y0}A${outerRadius} ${outerRadius} 0 ${large} 1 ${x1} ${y1}Z`;
        }
        const mid = (a0 + a1) / 2;
        const [lx, ly] = pt(innerRadius > 0 ? (innerRadius + outerRadius) / 2 : outerRadius * 0.65, mid);
        slices.push({ path, fill: (cells[i] && cells[i].props.fill) || d.color, lx, ly, text: typeof label === "function" ? label({ percent: v / total }) : null });
    });
    return (React.createElement("svg", { width: width, height: height }, slices.map((s, i) => (React.createElement("g", { key: i },
        React.createElement("path", { d: s.path, fill: s.fill, stroke: stroke, strokeWidth: strokeWidth }),
        s.text && React.createElement("text", { x: s.lx, y: s.ly, fill: "#12231C", fontSize: "12", fontWeight: "700", textAnchor: "middle", dominantBaseline: "central" }, s.text))))));
}
"use strict";
const INK = "#0B2E23";
const PITCH = "#0F3D2E";
const PITCH_LIGHT = "#155843";
const LINE = "#2A6E56";
const CREAM = "#F3EFE2";
const MUTED = "#9FC7B7";
const GOLD = "#E8B84B";
const WON = "#5FB878";
const LOST = "#D9584C";
const BLUE = "#6FB4D9";
const DEFAULT_TEAM_A = "#3FA9A0";
const DEFAULT_TEAM_B = "#E0793F";
let TEAM_A = DEFAULT_TEAM_A;
let TEAM_B = DEFAULT_TEAM_B;
const TEAM_COLOURS = [
    { key: "red", label: "Red", hex: "#E5484D" },
    { key: "blue", label: "Blue", hex: "#3B82F6" },
    { key: "green", label: "Green", hex: "#2FB36B" },
    { key: "yellow", label: "Yellow", hex: "#F2C94C" },
    { key: "black", label: "Black", hex: "#555555" },
    { key: "orange", label: "Orange", hex: "#F08A3C" },
    { key: "white", label: "White", hex: "#F5F5F5" },
];
function CrestUpload({ value, onChange, teamName }) {
    function handleFile(e) {
        const file = e.target.files && e.target.files[0];
        if (!file)
            return;
        const reader = new FileReader();
        reader.onload = () => {
            const img = new Image();
            img.onload = () => {
                const max = 256;
                const ratio = Math.min(1, max / Math.max(img.width, img.height));
                const canvas = document.createElement("canvas");
                canvas.width = Math.round(img.width * ratio);
                canvas.height = Math.round(img.height * ratio);
                canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
                onChange(canvas.toDataURL("image/png"));
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
        e.target.value = "";
    }
    return (React.createElement("div", { className: "flex items-center gap-3 mb-4" },
        React.createElement("label", { className: "flex items-center justify-center overflow-hidden cursor-pointer", style: { width: 52, height: 52, borderRadius: 12, border: `1px dashed ${LINE}`, background: PITCH_LIGHT } },
            value ? (React.createElement("img", { src: value, alt: `${teamName || "Team"} crest`, style: { width: "100%", height: "100%", objectFit: "contain" } })) : (React.createElement("span", { style: { color: MUTED, fontSize: 22 } }, "+")),
            React.createElement("input", { type: "file", accept: "image/*", onChange: handleFile, style: { display: "none" } })),
        React.createElement("div", { className: "flex-1", style: { color: MUTED, fontSize: 12 } }, value ? "Crest added" : "Add crest (optional)"),
        value && (React.createElement("button", { type: "button", onClick: () => onChange(null), className: "rounded-lg px-2 py-1 text-xs font-bold", style: { border: `1px solid ${LOST}`, color: LOST } }, "Remove"))));
}
function ColourPicker({ value, onChange, takenKey }) {
    return (React.createElement("div", { className: "flex flex-wrap gap-2 mb-4" }, TEAM_COLOURS.map((col) => {
        const selected = value === col.key;
        const taken = takenKey === col.key;
        return (React.createElement("button", { key: col.key, type: "button", title: col.label, disabled: taken, onClick: () => onChange(selected ? null : col.key), className: "flex flex-col items-center gap-1 disabled:opacity-25", style: { width: 40 } },
            React.createElement("span", { style: {
                    width: 28,
                    height: 28,
                    borderRadius: 14,
                    background: col.hex,
                    display: "block",
                    border: selected ? `3px solid ${GOLD}` : `2px solid ${LINE}`,
                    boxShadow: selected ? `0 0 0 2px ${INK}` : "none",
                } }),
            React.createElement("span", { style: { fontSize: 10, color: selected ? GOLD : MUTED } }, col.label)));
    })));
}
const fontImport = "@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700;800&display=swap');";
const SHOT_OUTCOMES = {
    hurling: [
        { key: "point", label: "Point", score: 1, color: GOLD },
        { key: "goal", label: "Goal", score: 3, color: "#F2CE5C" },
        { key: "wide", label: "Wide", score: 0, color: "#C9C2AD" },
        { key: "saved", label: "Saved", score: 0, color: BLUE },
        { key: "short", label: "Short", score: 0, color: BLUE },
        { key: "blocked", label: "Blocked", score: 0, color: "#B7A9D9" },
    ],
    football: [
        { key: "point", label: "Point", score: 1, color: GOLD },
        { key: "twoPoint", label: "2-Pointer", score: 2, color: "#F2CE5C" },
        { key: "goal", label: "Goal", score: 3, color: "#F2CE5C" },
        { key: "wide", label: "Wide", score: 0, color: "#C9C2AD" },
        { key: "saved", label: "Saved", score: 0, color: BLUE },
        { key: "short", label: "Short", score: 0, color: BLUE },
        { key: "blocked", label: "Blocked", score: 0, color: "#B7A9D9" },
    ],
};
const SCORING_OUTCOMES = ["point", "goal", "twoPoint"];
function fmtScore(goals, twoPt, points, sport) {
    const pad2 = (n) => String(n).padStart(2, "0");
    const total = goals * 3 + twoPt * 2 + points;
    if (sport === "football") {
        return `${goals}-${pad2(twoPt)}-${pad2(points)} (${total})`;
    }
    return `${goals}-${pad2(points)}`;
}
function originLine(goals, twoPt, points, sport) {
    const pad2 = (n) => String(n).padStart(2, "0");
    const total = goals * 3 + twoPt * 2 + points;
    if (sport === "football")
        return `${goals}-${pad2(twoPt)}-${pad2(points)} (${total})`;
    return `${goals}-${pad2(points)} (${total})`;
}
function fmtClock(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
}
function emptySide() {
    return {
        restart: { shortWon: 0, shortLost: 0, mediumWon: 0, mediumLost: 0, longWon: 0, longLost: 0 },
        turnoverWon: 0,
        turnoverZones: { defensive: 0, middle: 0, attacking: 0 },
        delivery: { total: 0, retained: 0 },
        progression: { possessions: 0, attacks: 0 },
        shots: {},
        origin: {
            ownRestart: { goal: 0, twoPoint: 0, point: 0 },
            oppRestart: { goal: 0, twoPoint: 0, point: 0 },
            turnover: { goal: 0, twoPoint: 0, point: 0 },
            throwIn: { goal: 0, twoPoint: 0, point: 0 },
        },
        foul: 0,
        scoreableFoul: 0,
    };
}
function summarize(events, halfFilter) {
    const out = { A: emptySide(), B: emptySide() };
    events.forEach((e) => {
        if (halfFilter !== "all" && e.half !== halfFilter)
            return;
        const t = out[e.team];
        if (e.type === "restart") {
            const key = e.length + (e.outcome === "won" ? "Won" : "Lost");
            t.restart[key] += 1;
        }
        else if (e.type === "turnover") {
            t.turnoverWon += 1;
            if (e.zone && t.turnoverZones[e.zone] !== undefined)
                t.turnoverZones[e.zone] += 1;
        }
        else if (e.type === "progression") {
            if (e.kind === "attack")
                t.progression.attacks += 1;
            else
                t.progression.possessions += 1;
        }
        else if (e.type === "delivery") {
            if (e.kind === "retained")
                t.delivery.retained += 1;
            else
                t.delivery.total += 1;
        }
        else if (e.type === "shot") {
            if (!t.shots[e.outcome])
                t.shots[e.outcome] = { play: 0, placed: 0, total: 0 };
            t.shots[e.outcome].total += 1;
            if (e.shotType === "play")
                t.shots[e.outcome].play += 1;
            else if (e.shotType === "placed")
                t.shots[e.outcome].placed += 1;
            if (e.origin && SCORING_OUTCOMES.includes(e.outcome) && t.origin[e.origin]) {
                t.origin[e.origin][e.outcome] += 1;
            }
        }
        else if (e.type === "foul") {
            t.foul += 1;
            if (e.scoreable)
                t.scoreableFoul += 1;
        }
    });
    return out;
}
function scoreFor(side, sport) {
    const outcomes = SHOT_OUTCOMES[sport];
    let goals = 0, twoPt = 0, points = 0;
    outcomes.forEach((o) => {
        const total = side.shots[o.key] ? side.shots[o.key].total : 0;
        if (o.key === "goal")
            goals += total;
        else if (o.key === "twoPoint")
            twoPt += total;
        else if (o.key === "point")
            points += total;
    });
    return { goals, twoPt, points, total: goals * 3 + twoPt * 2 + points };
}
function restartSum(r) {
    return {
        won: r.shortWon + r.mediumWon + r.longWon,
        lost: r.shortLost + r.mediumLost + r.longLost,
    };
}
function pctNum(num, den) {
    return den > 0 ? Math.round((num / den) * 100) : 0;
}
function restartShare(sum) {
    const a = restartSum(sum.A.restart), b = restartSum(sum.B.restart);
    const aWon = a.won + b.lost;
    const bWon = b.won + a.lost;
    return { aWon, bWon, total: aWon + bWon };
}
function turnoverShare(sum) {
    const a = sum.A.turnoverWon, b = sum.B.turnoverWon;
    return { a, b, total: a + b };
}
function longestScoreless(events, timers) {
    const maxClock = (half) => Math.max(0, ...events.filter((e) => e.half === half).map((e) => e.clock || 0));
    const h1 = Math.max((timers && timers[1]) || 0, maxClock(1));
    const h2 = Math.max((timers && timers[2]) || 0, maxClock(2));
    const end = h1 + h2;
    const tOf = (e) => (e.half === 2 ? h1 + (e.clock || 0) : e.clock || 0);
    const calc = (team) => {
        const times = events
            .filter((e) => e.type === "shot" && e.team === team && SCORING_OUTCOMES.includes(e.outcome))
            .map(tOf)
            .sort((x, y) => x - y);
        let prev = 0, best = 0;
        times.forEach((t) => {
            best = Math.max(best, t - prev);
            prev = t;
        });
        return Math.max(best, end - prev);
    };
    return { end, a: calc("A"), b: calc("B") };
}
function ppr(side, sport) {
    const poss = side.progression.possessions;
    if (!poss)
        return "—";
    return ((scoreFor(side, sport).total / poss) * 10).toFixed(1);
}
function pct(num, den) {
    return den > 0 ? `${Math.round((num / den) * 100)}%` : "—";
}
function shotCount(side, key, type) {
    const rec = side.shots[key];
    if (!rec)
        return 0;
    if (!type)
        return rec.total;
    return rec[type];
}
function shotTotals(side, outcomes, type) {
    let attempts = 0, scores = 0;
    outcomes.forEach((o) => {
        const c = shotCount(side, o.key, type);
        attempts += c;
        if (o.score > 0)
            scores += c;
    });
    return { attempts, scores };
}
function escapeHtml(str) {
    return String(str || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function rowHtml(label, a, b, highlight) {
    return `<div class="row${highlight ? " hl" : ""}"><div class="val left">${a}</div><div class="lbl">${escapeHtml(label)}</div><div class="val right">${b}</div></div>`;
}
function sectionHtml(label) {
    return `<div class="section">${escapeHtml(label)}</div>`;
}
function wonOverTotal(won, lost) {
    return `${won}/${won + lost}`;
}
function restartSectionHtml(sum, restartLabel, sport) {
    const A = sum.A.restart, B = sum.B.restart;
    const lengths = sport === "hurling" ? ["short", "medium", "long"] : ["short", "long"];
    const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
    const out = [sectionHtml(`${restartLabel}s`)];
    lengths.forEach((l) => {
        out.push(rowHtml(`${cap(l)} ${restartLabel}s`, wonOverTotal(A[l + "Won"], A[l + "Lost"]), wonOverTotal(B[l + "Won"], B[l + "Lost"])));
    });
    const oa = restartSum(A), ob = restartSum(B);
    out.push(rowHtml("Total Won", wonOverTotal(oa.won, oa.lost), wonOverTotal(ob.won, ob.lost), true));
    return out.join("");
}
function originTotal(rec) {
    return rec.goal * 3 + rec.twoPoint * 2 + rec.point;
}
function originRowsHtml(sum, sport, restartLabel) {
    const keys = [
        ["ownRestart", `Own ${restartLabel}`],
        ["oppRestart", `Opp. ${restartLabel}`],
        ["turnover", "Turnover"],
        ["throwIn", "Throw-in"],
    ];
    let html = keys
        .map(([key, label]) => {
        const A = sum.A.origin[key], B = sum.B.origin[key];
        return rowHtml(label, originLine(A.goal, A.twoPoint, A.point, sport), originLine(B.goal, B.twoPoint, B.point, sport));
    })
        .join("");
    const totalA = keys.reduce((acc, [key]) => acc + originTotal(sum.A.origin[key]), 0);
    const totalB = keys.reduce((acc, [key]) => acc + originTotal(sum.B.origin[key]), 0);
    html += rowHtml("Total Tally", totalA, totalB, true);
    return html;
}
function shootingSectionHtml(sum, sport) {
    const outcomes = SHOT_OUTCOMES[sport];
    let html = outcomes.map((o) => rowHtml(o.label, shotCount(sum.A, o.key), shotCount(sum.B, o.key))).join("");
    const playA = shotTotals(sum.A, outcomes, "play"), placedA = shotTotals(sum.A, outcomes, "placed"), overallA = shotTotals(sum.A, outcomes, null);
    const playB = shotTotals(sum.B, outcomes, "play"), placedB = shotTotals(sum.B, outcomes, "placed"), overallB = shotTotals(sum.B, outcomes, null);
    html += rowHtml("Total Shots", overallA.attempts, overallB.attempts, true);
    html += rowHtml("Total Scores/Shots — From Play", `${playA.scores}/${playA.attempts}`, `${playB.scores}/${playB.attempts}`);
    html += rowHtml("Efficiency — Play", pct(playA.scores, playA.attempts), pct(playB.scores, playB.attempts), true);
    html += rowHtml("Total Scores/Shots — Placed", `${placedA.scores}/${placedA.attempts}`, `${placedB.scores}/${placedB.attempts}`);
    html += rowHtml("Efficiency — Placed", pct(placedA.scores, placedA.attempts), pct(placedB.scores, placedB.attempts), true);
    html += rowHtml("Efficiency — Overall", pct(overallA.scores, overallA.attempts), pct(overallB.scores, overallB.attempts), true);
    return html;
}
function deliveryRowsHtml(sum) {
    const A = sum.A.delivery, B = sum.B.delivery;
    return [
        rowHtml("Deliveries", A.total, B.total),
        rowHtml("Retained", A.retained, B.retained),
        rowHtml("Delivery Retention", `${A.retained}/${A.total}`, `${B.retained}/${B.total}`),
        rowHtml("Delivery Retention %", pct(A.retained, A.total), pct(B.retained, B.total), true),
    ].join("");
}
function progressionRowsHtml(sum, sport) {
    const A = sum.A.progression, B = sum.B.progression;
    const outcomes = SHOT_OUTCOMES[sport];
    const shA = shotTotals(sum.A, outcomes, null).attempts, shB = shotTotals(sum.B, outcomes, null).attempts;
    return [
        rowHtml("Possessions", A.possessions, B.possessions),
        rowHtml("Attacks", A.attacks, B.attacks),
        rowHtml("Attacks % of Possessions", pct(A.attacks, A.possessions), pct(B.attacks, B.possessions), true),
        rowHtml("Shots % of Attacks", pct(shA, A.attacks), pct(shB, B.attacks), true),
        rowHtml("Points per 10 Possessions", ppr(sum.A, sport), ppr(sum.B, sport), true),
    ].join("");
}
function halfSectionHtml(key, label, sum, sport, restartLabel, teamA, teamB) {
    const scA = scoreFor(sum.A, sport);
    const scB = scoreFor(sum.B, sport);
    return `
  <div class="panel" id="panel-${key}">
    <div class="panel-score">${escapeHtml(teamA)} ${fmtScore(scA.goals, scA.twoPt, scA.points, sport)} &mdash; ${fmtScore(scB.goals, scB.twoPt, scB.points, sport)} ${escapeHtml(teamB)}</div>
    <div class="panel-sub">${escapeHtml(label)}</div>
    <div class="table">
      <div class="row header"><div class="val left">${escapeHtml(teamA)}</div><div class="lbl">&mdash;</div><div class="val right">${escapeHtml(teamB)}</div></div>
      ${restartSectionHtml(sum, restartLabel, sport)}
      ${sectionHtml("Turnovers")}
      ${rowHtml("Turnovers Won", sum.A.turnoverWon, sum.B.turnoverWon)}
      ${rowHtml("Won — Defensive 3rd", sum.A.turnoverZones.defensive, sum.B.turnoverZones.defensive)}
      ${rowHtml("Won — Middle 3rd", sum.A.turnoverZones.middle, sum.B.turnoverZones.middle)}
      ${rowHtml("Won — Attacking 3rd", sum.A.turnoverZones.attacking, sum.B.turnoverZones.attacking)}
      ${sport === "hurling" ? sectionHtml("Possession") + rowHtml("Possessions", sum.A.progression.possessions, sum.B.progression.possessions) + rowHtml("Points per 10 Possessions", ppr(sum.A, sport), ppr(sum.B, sport), true) + sectionHtml("Delivery Retention") + deliveryRowsHtml(sum) : ""}
      ${sectionHtml("Shooting")}
      ${shootingSectionHtml(sum, sport)}
      ${sectionHtml("Score Origin")}
      ${originRowsHtml(sum, sport, restartLabel)}
      ${sport === "football" ? sectionHtml("Attack Progression") + progressionRowsHtml(sum, sport) : ""}
      ${sectionHtml("Discipline")}
      ${rowHtml("Fouls Conceded", sum.A.foul, sum.B.foul)}
      ${rowHtml("Scoreable Frees Conceded", sum.A.scoreableFoul, sum.B.scoreableFoul)}
    </div>
  </div>`;
}
function generateReportHtml({ teamA, teamB, sport, competition, venue, matchDate, restartLabel, events }) {
    const halves = [
        { key: "full", label: "Full Time", filter: "all" },
        { key: "first", label: "First Half", filter: 1 },
        { key: "second", label: "Second Half", filter: 2 },
    ];
    const built = halves.map((h) => ({ ...h, sum: summarize(events, h.filter) }));
    const fullSum = built.find((h) => h.key === "full").sum;
    const scA = scoreFor(fullSum.A, sport);
    const scB = scoreFor(fullSum.B, sport);
    const meta = [competition, venue, matchDate].filter(Boolean).join(" · ");
    const tabsHtml = halves
        .map((h, i) => `<button class="tab-btn${i === 0 ? " active" : ""}" id="btn-${h.key}" onclick="showTab('${h.key}')">${escapeHtml(h.label)}</button>`)
        .join("");
    const panelsHtml = built
        .map((h, i) => halfSectionHtml(h.key, h.label, h.sum, sport, restartLabel, teamA, teamB).replace('class="panel"', `class="panel"${i === 0 ? "" : ' style="display:none"'}`))
        .join("");
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(teamA)} vs ${escapeHtml(teamB)} — Match Report</title>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body { margin:0; font-family:'Inter',sans-serif; background: radial-gradient(1200px 600px at 50% -10%, #155843, #0F3D2E 60%, #0B2E23); color:#F3EFE2; padding: 24px 16px 60px; }
  .wrap { max-width: 760px; margin: 0 auto; }
  .title { text-align:center; font-family:'Bebas Neue',sans-serif; letter-spacing:0.03em; font-size: 42px; margin-bottom: 2px; }
  .score { text-align:center; font-family:'Bebas Neue',sans-serif; font-size: 30px; color:#E8B84B; margin-bottom: 4px; }
  .meta { text-align:center; color:#9FC7B7; font-size: 12px; margin-bottom: 20px; }
  .tabs { display:flex; gap:8px; margin-bottom: 16px; }
  .tab-btn { flex:1; padding: 10px; border-radius: 10px; font-weight:700; font-size:14px; background:transparent; color:#F3EFE2; border:1px solid #2A6E56; cursor:pointer; }
  .tab-btn.active { background:#E8B84B; color:#12231C; border-color:#E8B84B; }
  .panel-score { text-align:center; font-family:'Bebas Neue',sans-serif; font-size:26px; margin-top:4px; }
  .panel-sub { text-align:center; color:#9FC7B7; font-size:11px; text-transform:uppercase; letter-spacing:0.12em; margin-bottom:10px; }
  .table { border:1px solid #2A6E56; border-radius:16px; overflow:hidden; background:rgba(11,46,35,0.55); margin-bottom:28px; }
  .row { display:grid; grid-template-columns: 1fr auto 1fr; align-items:center; padding: 8px 12px; border-bottom:1px solid #2A6E56; }
  .row.header { background:#155843; font-weight:700; }
  .row.hl { background: rgba(232,184,75,0.07); }
  .val { font-weight:600; font-size:15px; }
  .val.left { text-align:right; padding-right:12px; }
  .val.right { text-align:left; padding-left:12px; }
  .lbl { text-align:center; color:#9FC7B7; font-size:11px; text-transform:uppercase; letter-spacing:0.05em; min-width:9.5rem; }
  .section { text-align:center; text-transform:uppercase; font-weight:700; font-size:11px; letter-spacing:0.12em; background:#155843; color:#E8B84B; padding:6px 0; }
  .footer { text-align:center; color:#6E9584; font-size:11px; margin-top:20px; }
  .actions { display:flex; gap:8px; justify-content:center; margin-bottom:16px; }
  .action-btn { padding:10px 18px; border-radius:10px; font-weight:700; font-size:13px; border:1px solid #2A6E56; background:#155843; color:#F3EFE2; cursor:pointer; }
  .action-btn.primary { background:#E8B84B; color:#12231C; border-color:#E8B84B; }
  @media print {
    body { background:#0F3D2E; }
    .tabs { display:none; }
    .actions { display:none; }
    .panel { display:block !important; page-break-after: always; }
  }
</style>
</head>
<body>
<div class="wrap">
  <div class="title">${escapeHtml(teamA)} vs ${escapeHtml(teamB)}</div>
  <div class="score">${fmtScore(scA.goals, scA.twoPt, scA.points, sport)} &mdash; ${fmtScore(scB.goals, scB.twoPt, scB.points, sport)}</div>
  ${meta ? `<div class="meta">${escapeHtml(meta)}</div>` : ""}
  <div class="actions">
    <button class="action-btn primary" onclick="downloadReport()">Download HTML</button>
    <button class="action-btn" onclick="window.print()">Print / Save as PDF</button>
  </div>
  <div class="tabs">${tabsHtml}</div>
  ${panelsHtml}
  <div class="footer">Match report generated with the GAA Live Match Tagger</div>
</div>
<script>
  function showTab(key) {
    document.querySelectorAll('.panel').forEach(function(el){ el.style.display = 'none'; });
    document.querySelectorAll('.tab-btn').forEach(function(el){ el.classList.remove('active'); });
    document.getElementById('panel-' + key).style.display = 'block';
    document.getElementById('btn-' + key).classList.add('active');
  }
  function downloadReport() {
    var htmlContent = '<!DOCTYPE html>\\n' + document.documentElement.outerHTML;
    var blob = new Blob([htmlContent], { type: 'text/html' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = ${JSON.stringify(`${teamA}-vs-${teamB}-match-report.html`.replace(/\s+/g, "-"))};
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(url); }, 30000);
  }
</script>
</body>
</html>`;
}
function ShareChart({ title, teamA, teamB, valueA, valueB, colorA, colorB, donut }) {
    const total = valueA + valueB;
    const data = [
        { name: teamA, value: valueA, color: colorA },
        { name: teamB, value: valueB, color: colorB },
    ];
    return (React.createElement("div", { className: "rounded-2xl p-3 mb-3", style: { background: "rgba(11,46,35,0.55)", border: `1px solid ${LINE}` } },
        React.createElement("div", { className: "text-center uppercase tracking-wider mb-2", style: { color: GOLD, fontSize: "11px", letterSpacing: "0.12em" } }, title),
        total === 0 ? (React.createElement("div", { className: "text-center py-6", style: { color: "#6E9584", fontSize: "13px" } }, "No data tagged yet for this period.")) : (React.createElement(React.Fragment, null,
            React.createElement(ResponsiveContainer, { width: "100%", height: 190 },
                React.createElement(PieChart, null,
                    React.createElement(Pie, { data: data, dataKey: "value", nameKey: "name", cx: "50%", cy: "50%", innerRadius: donut ? 46 : 0, outerRadius: 78, paddingAngle: 2, stroke: INK, strokeWidth: 2, label: ({ percent }) => `${Math.round(percent * 100)}%`, labelLine: false }, data.map((entry, i) => (React.createElement(Cell, { key: i, fill: entry.color })))),
                    React.createElement(Tooltip, { formatter: (value, name) => [`${value} (${Math.round((value / total) * 100)}%)`, name], contentStyle: { background: INK, border: `1px solid ${LINE}`, borderRadius: 8, color: CREAM, fontSize: 12 }, itemStyle: { color: CREAM } }))),
            React.createElement("div", { className: "flex justify-center gap-4 mt-1" }, data.map((d, i) => (React.createElement("div", { key: i, className: "flex items-center gap-1.5 text-sm" },
                React.createElement("span", { style: { width: 10, height: 10, borderRadius: 3, background: d.color, display: "inline-block" } }),
                React.createElement("span", { style: { color: CREAM } }, d.name),
                React.createElement("span", { style: { color: MUTED } },
                    d.value,
                    " (",
                    Math.round((d.value / total) * 100),
                    "%)")))))))));
}
function EfficiencyDonut({ team, color, scored, attempts, light }) {
    const missed = Math.max(attempts - scored, 0);
    const donutPct = attempts > 0 ? Math.round((scored / attempts) * 100) : 0;
    const data = [
        { name: "Scored", value: scored, color },
        { name: "Missed", value: missed, color: light ? "#D5DDD9" : "#3A5F52" },
    ];
    return (React.createElement("div", { className: "flex-1 min-w-0" },
        React.createElement("div", { className: "text-center font-bold text-sm mb-1 truncate", style: { color: light ? "#000000" : CREAM } }, team),
        attempts === 0 ? (React.createElement("div", { className: "text-center py-10", style: { color: light ? "#000000" : "#6E9584", fontSize: "12px" } }, "No shots yet")) : (React.createElement("div", { style: { position: "relative" } },
            React.createElement(ResponsiveContainer, { width: "100%", height: 160 },
                React.createElement(PieChart, null,
                    React.createElement(Pie, { data: data, dataKey: "value", nameKey: "name", cx: "50%", cy: "50%", innerRadius: 42, outerRadius: 64, paddingAngle: 2, stroke: light ? "#FFFFFF" : INK, strokeWidth: 2 }, data.map((entry, i) => (React.createElement(Cell, { key: i, fill: entry.color })))),
                    React.createElement(Tooltip, { formatter: (value, name) => [`${value}`, name], contentStyle: { background: INK, border: `1px solid ${LINE}`, borderRadius: 8, color: CREAM, fontSize: 12 }, itemStyle: { color: CREAM } }))),
            React.createElement("div", { style: { position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center" } },
                React.createElement("div", { style: { fontFamily: "Bebas Neue", fontSize: "22px", color: light ? "#000000" : GOLD, lineHeight: 1 } },
                    donutPct,
                    "%"),
                React.createElement("div", { style: { fontSize: "10px", color: light ? "#000000" : MUTED } },
                    scored,
                    "/",
                    attempts))))));
}
function TwoTeamDonutCard({ title, teamA, teamB, colorA, colorB, scoredA, attemptsA, scoredB, attemptsB }) {
    return (React.createElement("div", { className: "rounded-2xl p-3 mb-3", style: { background: "rgba(11,46,35,0.55)", border: `1px solid ${LINE}` } },
        React.createElement("div", { className: "text-center uppercase tracking-wider mb-2", style: { color: GOLD, fontSize: "11px", letterSpacing: "0.12em" } }, title),
        React.createElement("div", { className: "flex gap-2" },
            React.createElement(EfficiencyDonut, { team: teamA, color: colorA, scored: scoredA, attempts: attemptsA }),
            React.createElement(EfficiencyDonut, { team: teamB, color: colorB, scored: scoredB, attempts: attemptsB }))));
}
function Block({ title, children }) {
    return (React.createElement("div", { className: "mb-5" },
        React.createElement("div", { className: "mb-2 pb-1", style: { fontFamily: "Bebas Neue", fontSize: "24px", letterSpacing: "0.06em", color: CREAM, borderBottom: `2px solid ${GOLD}` } }, title),
        children));
}
function RowsCard({ teamA, teamB, children }) {
    return (React.createElement("div", { className: "rounded-2xl overflow-hidden mb-3", style: { background: "rgba(11,46,35,0.55)", border: `1px solid ${LINE}` } },
        React.createElement("div", { className: "grid px-3 py-2 text-sm font-bold", style: { background: PITCH_LIGHT, gridTemplateColumns: "1fr auto 1fr" } },
            React.createElement("div", { className: "text-right pr-3 truncate", style: { color: TEAM_A } }, teamA),
            React.createElement("div", { className: "text-center px-2", style: { color: MUTED, minWidth: "9.5rem" } }, "\u2014"),
            React.createElement("div", { className: "text-left pl-3 truncate", style: { color: TEAM_B } }, teamB)),
        children));
}
function H2HRow({ label, a, b, aText, bText }) {
    const total = a + b;
    const aw = total > 0 ? (a / total) * 100 : 50;
    return (React.createElement("div", { className: "px-3 py-2", style: { borderBottom: `1px solid ${LINE}` } },
        React.createElement("div", { className: "flex items-center justify-between mb-1 gap-2" },
            React.createElement("span", { className: "font-bold text-base", style: { color: TEAM_A } }, aText !== undefined ? aText : a),
            React.createElement("span", { className: "uppercase text-center", style: { color: MUTED, fontSize: "11px", letterSpacing: "0.05em" } }, label),
            React.createElement("span", { className: "font-bold text-base", style: { color: TEAM_B } }, bText !== undefined ? bText : b)),
        React.createElement("div", { className: "flex rounded-full overflow-hidden", style: { height: 6, background: INK, opacity: total > 0 ? 1 : 0.4 } },
            React.createElement("div", { style: { width: `${aw}%`, background: TEAM_A } }),
            React.createElement("div", { style: { width: `${100 - aw}%`, background: TEAM_B } }))));
}
function H2HCard({ teamA, teamB, children }) {
    return (React.createElement("div", { className: "rounded-2xl overflow-hidden mb-3", style: { background: "rgba(11,46,35,0.55)", border: `1px solid ${LINE}` } },
        React.createElement("div", { className: "flex justify-between px-3 py-2 text-sm font-bold", style: { background: PITCH_LIGHT } },
            React.createElement("span", { className: "truncate", style: { color: TEAM_A } }, teamA),
            React.createElement("span", { className: "truncate text-right", style: { color: TEAM_B } }, teamB)),
        children));
}
function LastFiveColumn({ team, color, recent, restart, lengths }) {
    const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
    const tot = restartSum(restart);
    return (React.createElement("div", { className: "flex-1 min-w-0 rounded-xl p-2", style: { background: "rgba(11,46,35,0.55)", border: `1px solid ${color}55` } },
        React.createElement("div", { className: "text-center font-bold text-sm mb-2 truncate", style: { color } }, team),
        React.createElement("div", { className: "flex gap-1 justify-center mb-3" }, Array.from({ length: 5 }).map((_, i) => {
            const e = recent[i];
            return (React.createElement("div", { key: i, className: "flex items-center justify-center font-bold", style: {
                    width: 28,
                    height: 28,
                    borderRadius: 14,
                    fontSize: 11,
                    background: e ? (e.outcome === "won" ? WON : LOST) : "transparent",
                    border: e ? "none" : `1px dashed ${LINE}`,
                    color: "#12231C",
                } }, e ? e.length.charAt(0).toUpperCase() : ""));
        })),
        React.createElement("div", { className: "space-y-0.5", style: { fontSize: "12px", color: CREAM } },
            lengths.map((l) => (React.createElement("div", { key: l, className: "flex justify-between" },
                React.createElement("span", { style: { color: MUTED } }, cap(l)),
                React.createElement("span", { className: "font-semibold" },
                    restart[l + "Won"],
                    "/",
                    restart[l + "Won"] + restart[l + "Lost"])))),
            React.createElement("div", { className: "flex justify-between pt-1 mt-1", style: { borderTop: `1px solid ${LINE}` } },
                React.createElement("span", { style: { color: GOLD } }, "Total"),
                React.createElement("span", { className: "font-bold", style: { color: GOLD } },
                    tot.won,
                    "/",
                    tot.won + tot.lost,
                    " (",
                    pct(tot.won, tot.won + tot.lost),
                    ")")))));
}
function ZoneCompare({ teamA, teamB, zonesA, zonesB }) {
    const zones = [
        ["defensive", "Defensive 3rd"],
        ["middle", "Middle 3rd"],
        ["attacking", "Attacking 3rd"],
    ];
    const max = Math.max(1, ...zones.map(([k]) => zonesA[k]), ...zones.map(([k]) => zonesB[k]));
    const bar = (val, color) => (React.createElement("div", { className: "flex items-center gap-2 mb-1" },
        React.createElement("div", { style: { flex: 1, background: INK, borderRadius: 6, height: 14, overflow: "hidden" } },
            React.createElement("div", { style: { width: `${(val / max) * 100}%`, background: color, height: "100%", borderRadius: 6 } })),
        React.createElement("span", { className: "font-bold text-sm", style: { width: 22, textAlign: "right", color: CREAM } }, val)));
    return (React.createElement("div", { className: "rounded-2xl p-3 mb-3", style: { background: "rgba(11,46,35,0.55)", border: `1px solid ${LINE}` } },
        React.createElement("div", { className: "text-center uppercase mb-2", style: { color: GOLD, fontSize: "11px", letterSpacing: "0.12em" } }, "Turnovers Won by Third"),
        React.createElement("div", { className: "flex justify-center gap-4 mb-3", style: { fontSize: "12px" } },
            React.createElement("span", { style: { color: TEAM_A } },
                "\u25A0 ",
                teamA),
            React.createElement("span", { style: { color: TEAM_B } },
                "\u25A0 ",
                teamB)),
        zones.map(([k, label]) => (React.createElement("div", { key: k, className: "mb-3" },
            React.createElement("div", { className: "uppercase mb-1", style: { color: MUTED, fontSize: "10px", letterSpacing: "0.1em" } }, label),
            bar(zonesA[k], TEAM_A),
            bar(zonesB[k], TEAM_B))))));
}
const LEGACY_GAMES_KEY = "gaa-tagger-games-v1";
const LAST_USER_KEY = "gaa-tagger-lastuser-v1";
const PHASE_LABELS = { pre: "Not started", h1: "1st half", h1end: "Half time", h2: "2nd half", h2end: "Full time", done: "Completed" };
function derivePhase(st) {
    if (st && st.phase)
        return st.phase;
    if (st && st.events && st.events.length)
        return st.half === 2 ? "h2" : "h1";
    return "pre";
}
let gamesKey = LEGACY_GAMES_KEY;
function readGames() {
    try {
        const raw = window.localStorage.getItem(gamesKey);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr : [];
    }
    catch (err) {
        return [];
    }
}
function writeGames(arr) {
    try {
        window.localStorage.setItem(gamesKey, JSON.stringify(arr));
        return true;
    }
    catch (err) {
        return false;
    }
}
// ---------------- ACCOUNT + CLOUD SAVING (Supabase) ----------------
const CLOUD_CFG = (typeof window !== "undefined" && window.GAA_CONFIG) || {};
const CLOUD_CONFIGURED = !!(CLOUD_CFG.SUPABASE_URL && CLOUD_CFG.SUPABASE_ANON_KEY);
const CLOUD_ON = CLOUD_CONFIGURED && typeof window !== "undefined" && !!window.supabase;
let recoveryPending = typeof window !== "undefined" && /type=recovery/.test(window.location.hash || "");
const URL_AUTH_ERROR = (() => {
    try {
        const m = /error_description=([^&]+)/.exec((typeof window !== "undefined" && window.location.hash) || "");
        return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : "";
    }
    catch (err) {
        return "";
    }
})();
const sb = CLOUD_ON
    ? window.supabase.createClient(CLOUD_CFG.SUPABASE_URL, CLOUD_CFG.SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
    })
    : null;
function lsGet(key) {
    try {
        return window.localStorage.getItem(key);
    }
    catch (err) {
        return null;
    }
}
function lsSet(key, val) {
    try {
        if (val === null)
            window.localStorage.removeItem(key);
        else
            window.localStorage.setItem(key, val);
    }
    catch (err) {
        /* ignore */
    }
}
function readSynced() {
    try {
        const arr = JSON.parse(lsGet(gamesKey + ":synced") || "[]");
        return Array.isArray(arr) ? arr : [];
    }
    catch (err) {
        return [];
    }
}
function writeSynced(arr) {
    lsSet(gamesKey + ":synced", JSON.stringify(arr.slice(-500)));
}
// Games deleted from the account on another device are hidden here, never wiped from this device's storage.
function readHidden() {
    try {
        const arr = JSON.parse(lsGet(gamesKey + ":hidden") || "[]");
        return Array.isArray(arr) ? arr : [];
    }
    catch (err) {
        return [];
    }
}
function visibleGames() {
    const hidden = new Set(readHidden());
    return readGames().filter((g) => !hidden.has(g.id));
}
// Each account gets its own storage on the device. Games tagged before accounts existed move into the first account that logs in.
function activateUser(userId) {
    gamesKey = LEGACY_GAMES_KEY + ":" + userId;
    const legacy = lsGet(LEGACY_GAMES_KEY);
    if (legacy) {
        try {
            const old = JSON.parse(legacy);
            const mine = readGames();
            const have = new Set(mine.map((g) => g.id));
            const merged = mine.concat((Array.isArray(old) ? old : []).filter((g) => !have.has(g.id)));
            merged.sort((a, b) => b.savedAt - a.savedAt);
            if (writeGames(merged.slice(0, 25)))
                lsSet(LEGACY_GAMES_KEY, null);
        }
        catch (err) {
            /* leave legacy data alone */
        }
    }
}
async function cloudList() {
    try {
        const { data, error } = await sb.from("tagger_games").select("local_id,data,updated_at").order("updated_at", { ascending: false }).limit(200);
        if (error)
            return null;
        return (data || []).map((r) => ({ id: r.local_id, savedAt: Date.parse(r.updated_at), state: r.data }));
    }
    catch (err) {
        return null;
    }
}
async function cloudSave(userId, state, savedAt) {
    try {
        const { error } = await sb.from("tagger_games").upsert({
            user_id: userId,
            local_id: state.gameId,
            title: `${state.teamA || "Team A"} vs ${state.teamB || "Team B"}`,
            data: state,
            updated_at: new Date(savedAt).toISOString(),
        }, { onConflict: "user_id,local_id" });
        if (error)
            return false;
        const synced = readSynced();
        if (synced.indexOf(state.gameId) === -1) {
            synced.push(state.gameId);
            writeSynced(synced);
        }
        return true;
    }
    catch (err) {
        return false;
    }
}
async function cloudDelete(localId) {
    try {
        const { error } = await sb.from("tagger_games").delete().eq("local_id", localId);
        if (error)
            return false;
        writeSynced(readSynced().filter((x) => x !== localId));
        return true;
    }
    catch (err) {
        return false;
    }
}
// Merge this device's games with the account's games. Returns the combined list, or null if the account couldn't be reached.
async function syncGames(userId) {
    const remote = await cloudList();
    if (!remote)
        return null;
    const local = readGames();
    const synced = new Set(readSynced());
    const hidden = new Set();
    const keep = [];
    const remoteMap = new Map(remote.map((g) => [g.id, g]));
    const out = new Map(remote.map((g) => [g.id, g]));
    for (const lg of local) {
        const rg = remoteMap.get(lg.id);
        if (!rg) {
            if (synced.has(lg.id)) {
                // deleted on another device: hide it, but keep the data on this device
                hidden.add(lg.id);
                keep.push(lg);
                continue;
            }
            if (await cloudSave(userId, lg.state, lg.savedAt)) {
                out.set(lg.id, lg);
                synced.add(lg.id);
            }
        }
        else if (lg.savedAt > rg.savedAt + 1000) {
            if (await cloudSave(userId, lg.state, lg.savedAt))
                out.set(lg.id, lg);
        }
    }
    remote.forEach((g) => synced.add(g.id));
    writeSynced(Array.from(synced));
    lsSet(gamesKey + ":hidden", JSON.stringify(Array.from(hidden)));
    const merged = Array.from(out.values()).sort((a, b) => b.savedAt - a.savedAt);
    writeGames(merged.concat(keep).sort((a, b) => b.savedAt - a.savedAt).slice(0, 25));
    return merged;
}
function gameSummary(g) {
    const st = g.state;
    const sm = summarize(st.events || [], "all");
    const a = scoreFor(sm.A, st.sport), b = scoreFor(sm.B, st.sport);
    return `${fmtScore(a.goals, a.twoPt, a.points, st.sport)} — ${fmtScore(b.goals, b.twoPt, b.points, st.sport)}`;
}
function SectionHeader({ children }) {
    return (React.createElement("div", { className: "text-center font-bold uppercase py-1.5", style: { background: PITCH_LIGHT, color: GOLD, fontSize: "11px", letterSpacing: "0.12em" } }, children));
}
function StatRow({ label, a, b, highlight }) {
    return (React.createElement("div", { className: "grid items-center py-2 px-3", style: {
            gridTemplateColumns: "1fr auto 1fr",
            borderBottom: `1px solid ${LINE}`,
            background: highlight ? "rgba(232,184,75,0.07)" : "transparent",
        } },
        React.createElement("div", { className: "text-right pr-3 font-semibold text-base", style: { color: CREAM } }, a),
        React.createElement("div", { className: "text-center uppercase tracking-wide px-2", style: { color: MUTED, minWidth: "9.5rem", fontSize: "11px", fontFamily: "Inter" } }, label),
        React.createElement("div", { className: "text-left pl-3 font-semibold text-base", style: { color: CREAM } }, b)));
}
function ToggleRow({ options, value, onChange, small }) {
    return (React.createElement("div", { className: "grid gap-1.5 mb-1.5", style: { gridTemplateColumns: `repeat(${options.length}, 1fr)` } }, options.map((opt) => (React.createElement("button", { key: opt.value, onClick: () => onChange(opt.value), className: `rounded-lg font-bold ${small ? "py-1.5 text-xs" : "py-2 text-sm"}`, style: {
            background: value === opt.value ? GOLD : "transparent",
            color: value === opt.value ? "#12231C" : CREAM,
            border: `1px solid ${value === opt.value ? GOLD : LINE}`,
        } }, opt.label)))));
}
function TeamPanel({ name, color, sport, restartLabel, restartLength, setRestartLength, shotType, setShotType, onRestart, onTurnover, onDelivery, onProgression, onShot, onFoul, disabled, }) {
    const outcomes = SHOT_OUTCOMES[sport];
    const smallBtn = (bg, icon, text, onClick) => (React.createElement("button", { onClick: onClick, disabled: disabled, className: "flex items-center justify-center gap-1.5 rounded-lg py-2 px-1 font-bold active:scale-95 transition-transform disabled:opacity-40", style: { background: bg, color: "#12231C", fontFamily: "Inter", fontSize: "12px" } },
        icon,
        React.createElement("span", null, text)));
    return (React.createElement("div", { className: "rounded-2xl p-3 mb-3", style: { background: PITCH_LIGHT, border: `1px solid ${color}55` } },
        React.createElement("div", { className: "text-center font-bold text-xl mb-3 truncate px-2 py-1.5 rounded-lg", style: { color: CREAM, background: `${color}33`, fontFamily: "Bebas Neue", letterSpacing: "0.05em" } }, name || "Team"),
        React.createElement("div", { className: "uppercase tracking-wider mb-1 pl-1", style: { color: MUTED, fontSize: "10px" } }, restartLabel),
        React.createElement(ToggleRow, { options: [
                { value: "short", label: "Short" },
                ...(sport === "hurling" ? [{ value: "medium", label: "Medium" }] : []),
                { value: "long", label: "Long" },
            ], value: restartLength, onChange: setRestartLength, small: true }),
        React.createElement("div", { className: "grid grid-cols-2 gap-1.5 mb-3" },
            smallBtn(WON, React.createElement(CheckCircle2, { size: 14 }), "Won", () => onRestart(restartLength, "won")),
            smallBtn(LOST, React.createElement(XCircle, { size: 14 }), "Lost", () => onRestart(restartLength, "lost"))),
        React.createElement("div", { className: "uppercase tracking-wider mb-1 pl-1", style: { color: MUTED, fontSize: "10px" } }, "Turnover"),
        React.createElement("div", { className: "mb-3" }, smallBtn(BLUE, React.createElement(Shield, { size: 14 }), "Turnover Won", onTurnover)),
        sport === "hurling" && (React.createElement(React.Fragment, null,
            React.createElement("div", { className: "uppercase tracking-wider mb-1 pl-1", style: { color: MUTED, fontSize: "10px" } }, "Possession"),
            React.createElement("div", { className: "mb-3" }, smallBtn("#8FD1C6", React.createElement(Shield, { size: 14 }), "Possession", () => onProgression("possession"))),
            React.createElement("div", { className: "uppercase tracking-wider mb-1 pl-1", style: { color: MUTED, fontSize: "10px" } }, "Delivery Retention"),
            React.createElement("div", { className: "grid grid-cols-2 gap-1.5 mb-3" },
                smallBtn("#8FD1C6", React.createElement(Target, { size: 14 }), "Delivery", () => onDelivery("delivery")),
                smallBtn(WON, React.createElement(CheckCircle2, { size: 14 }), "Retained", () => onDelivery("retained"))))),
        sport === "football" && (React.createElement(React.Fragment, null,
            React.createElement("div", { className: "uppercase tracking-wider mb-1 pl-1", style: { color: MUTED, fontSize: "10px" } }, "Attack Progression"),
            React.createElement("div", { className: "grid grid-cols-2 gap-1.5 mb-3" },
                smallBtn("#8FD1C6", React.createElement(Shield, { size: 14 }), "Possession", () => onProgression("possession")),
                smallBtn(GOLD, React.createElement(Target, { size: 14 }), "Attack", () => onProgression("attack"))))),
        React.createElement("div", { className: "uppercase tracking-wider mb-1 pl-1", style: { color: MUTED, fontSize: "10px" } }, "Shooting"),
        React.createElement(ToggleRow, { options: [
                { value: "play", label: "From Play" },
                { value: "placed", label: "Placed" },
            ], value: shotType, onChange: setShotType, small: true }),
        React.createElement("div", { className: "grid grid-cols-3 gap-1.5 mb-3" }, outcomes.map((o) => smallBtn(o.color, React.createElement(Target, { size: 13 }), o.label, () => onShot(o.key, shotType)))),
        React.createElement("div", { className: "uppercase tracking-wider mb-1 pl-1", style: { color: MUTED, fontSize: "10px" } }, "Discipline"),
        React.createElement("div", null, smallBtn(LOST, React.createElement(Ban, { size: 14 }), "Foul Conceded", onFoul))));
}
const DCOLS = "1fr 1.3fr 1fr";
function DRow({ label, a, b, hl }) {
    return (React.createElement("div", { style: {
            display: "grid",
            gridTemplateColumns: DCOLS,
            alignItems: "center",
            flex: "1 1 auto",
            padding: "7px 10px",
            borderBottom: `1px solid ${LINE}`,
            background: hl ? "rgba(232,184,75,0.09)" : "transparent",
        } },
        React.createElement("div", { style: { textAlign: "right", paddingRight: 8, fontWeight: 700, fontSize: 18, color: CREAM } }, a),
        React.createElement("div", { style: { textAlign: "center", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em", color: MUTED, lineHeight: 1.2 } }, label),
        React.createElement("div", { style: { textAlign: "left", paddingLeft: 8, fontWeight: 700, fontSize: 18, color: CREAM } }, b)));
}
function DSub({ children }) {
    return (React.createElement("div", { style: {
            textAlign: "center",
            background: PITCH_LIGHT,
            color: GOLD,
            fontSize: 11,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            fontWeight: 700,
            padding: "5px 0",
        } }, children));
}
function DCol({ title, teamA, teamB, children }) {
    return (React.createElement("div", { style: { background: "rgba(11,46,35,0.6)", border: `1px solid ${LINE}`, borderRadius: 16, overflow: "hidden", display: "flex", flexDirection: "column", height: "100%", boxSizing: "border-box" } },
        React.createElement("div", { style: {
                fontFamily: "Bebas Neue",
                fontSize: 28,
                letterSpacing: "0.06em",
                color: CREAM,
                textAlign: "center",
                padding: "10px 14px 6px",
                borderBottom: `2px solid ${GOLD}`,
            } }, title),
        React.createElement("div", { style: { display: "grid", gridTemplateColumns: DCOLS, padding: "7px 10px", background: INK, fontWeight: 700, fontSize: 14 } },
            React.createElement("div", { style: { textAlign: "right", paddingRight: 8, color: TEAM_A, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, teamA),
            React.createElement("div", null),
            React.createElement("div", { style: { textAlign: "left", paddingLeft: 8, color: TEAM_B, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, teamB)),
        React.createElement("div", { style: { flex: "1 1 auto", display: "flex", flexDirection: "column" } }, children)));
}
function DH2H({ label, a, b, aText, bText }) {
    const total = a + b;
    const aw = total > 0 ? (a / total) * 100 : 50;
    return (React.createElement("div", { style: { background: "rgba(11,46,35,0.6)", border: `1px solid ${LINE}`, borderRadius: 14, padding: "10px 12px" } },
        React.createElement("div", { style: { textAlign: "center", color: MUTED, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.08em", minHeight: 28, lineHeight: 1.2 } }, label),
        React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", margin: "4px 0 8px", gap: 6 } },
            React.createElement("span", { style: { fontFamily: "Bebas Neue", fontSize: 30, color: TEAM_A } }, aText !== undefined ? aText : a),
            React.createElement("span", { style: { fontFamily: "Bebas Neue", fontSize: 30, color: TEAM_B } }, bText !== undefined ? bText : b)),
        React.createElement("div", { style: { display: "flex", height: 8, borderRadius: 4, overflow: "hidden", background: INK, opacity: total > 0 ? 1 : 0.4 } },
            React.createElement("div", { style: { width: `${aw}%`, background: TEAM_A } }),
            React.createElement("div", { style: { width: `${100 - aw}%`, background: TEAM_B } }))));
}
function DZone({ zonesA, zonesB }) {
    const zones = [
        ["defensive", "Defensive 3rd"],
        ["middle", "Middle 3rd"],
        ["attacking", "Attacking 3rd"],
    ];
    const max = Math.max(1, ...zones.map(([k]) => zonesA[k]), ...zones.map(([k]) => zonesB[k]));
    const bar = (val, color) => (React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 3 } },
        React.createElement("div", { style: { flex: 1, background: INK, borderRadius: 6, height: 14, overflow: "hidden" } },
            React.createElement("div", { style: { width: `${(val / max) * 100}%`, background: color, height: "100%", borderRadius: 6 } })),
        React.createElement("span", { style: { width: 24, textAlign: "right", fontWeight: 700, fontSize: 15, color: CREAM } }, val)));
    return (React.createElement("div", { style: { padding: "10px 14px", borderBottom: `1px solid ${LINE}` } },
        React.createElement("div", { style: { textAlign: "center", color: MUTED, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 } }, "Turnovers Won by Third"),
        zones.map(([k, label]) => (React.createElement("div", { key: k, style: { marginBottom: 8 } },
            React.createElement("div", { style: { color: CREAM, fontSize: 12, marginBottom: 3 } }, label),
            bar(zonesA[k], TEAM_A),
            bar(zonesB[k], TEAM_B))))));
}
function DDots({ team, color, recent }) {
    return (React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 10px" } },
        React.createElement("span", { style: { color, fontWeight: 700, fontSize: 14, maxWidth: 110, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, team),
        React.createElement("div", { style: { display: "flex", gap: 6 } }, Array.from({ length: 5 }).map((_, i) => {
            const e = recent[i];
            return (React.createElement("div", { key: i, style: {
                    width: 30,
                    height: 30,
                    borderRadius: 15,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: 12,
                    color: "#12231C",
                    background: e ? (e.outcome === "won" ? WON : LOST) : "transparent",
                    border: e ? "none" : `1px dashed ${LINE}`,
                } }, e ? e.length.charAt(0).toUpperCase() : ""));
        }))));
}
function DashboardView({ events, sport, teamA, teamB, competition, venue, matchDate, restartLabel, crestA, crestB, timers }) {
    const wrapRef = useRef(null);
    const innerRef = useRef(null);
    const [scale, setScale] = useState(0.4);
    const [innerH, setInnerH] = useState(1000);
    const [status, setStatus] = useState(null);
    const [saved, setSaved] = useState(null);
    useEffect(() => {
        const update = () => {
            if (wrapRef.current)
                setScale(wrapRef.current.clientWidth / 1600);
            if (innerRef.current)
                setInnerH(innerRef.current.offsetHeight);
        };
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, [events.length]);
    const s = summarize(events, "all");
    const s1 = summarize(events, 1);
    const s2 = summarize(events, 2);
    const outcomes = SHOT_OUTCOMES[sport];
    const tA = shotTotals(s.A, outcomes, null), tB = shotTotals(s.B, outcomes, null);
    const pA = shotTotals(s.A, outcomes, "play"), pB = shotTotals(s.B, outcomes, "play");
    const plA = shotTotals(s.A, outcomes, "placed"), plB = shotTotals(s.B, outcomes, "placed");
    const rsA = restartSum(s.A.restart), rsB = restartSum(s.B.restart);
    const lens = sport === "hurling" ? ["short", "medium", "long"] : ["short", "long"];
    const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
    const turnTotal = s.A.turnoverWon + s.B.turnoverWon;
    const ratioA = pctNum(s.A.turnoverWon, turnTotal), ratioB = pctNum(s.B.turnoverWon, turnTotal);
    const recent = (team) => events.filter((e) => e.type === "restart" && e.team === team).slice(-5);
    const scoreStr = (side, type) => fmtScore(shotCount(side, "goal", type), shotCount(side, "twoPoint", type), shotCount(side, "point", type), sport);
    const sc = scoreFor(s.A, sport), scB = scoreFor(s.B, sport);
    const half = (sum) => {
        const a = scoreFor(sum.A, sport), b = scoreFor(sum.B, sport);
        return [originLine(a.goals, a.twoPt, a.points, sport), originLine(b.goals, b.twoPt, b.points, sport)];
    };
    const h1 = half(s1), h2 = half(s2), hf = half(s);
    const originKeys = [
        ["ownRestart", `Own ${restartLabel}`],
        ["oppRestart", `Opp. ${restartLabel}`],
        ["turnover", "Turnover"],
        ["throwIn", "Throw-in"],
    ];
    async function saveDashboard() {
        if (!innerRef.current)
            return;
        try {
            setStatus("Rendering dashboard…");
            const res = await nodesToPdf([innerRef.current], "dashboard");
            const fileName = `${teamA}-vs-${teamB}-dashboard.pdf`.replace(/\s+/g, "-");
            setSaved({ ...res, fileName });
            setStatus(null);
            if (canAutoDownload()) {
                try {
                    triggerDownload(res.pdfUrl, fileName);
                }
                catch (err) {
                    // the PDF ready window still offers the download
                }
            }
        }
        catch (err) {
            setStatus("Couldn’t build the PDF in this browser (" + (err && err.message ? err.message : "error") + ")");
            setTimeout(() => setStatus(null), 9000);
        }
    }
    const meta = [venue, matchDate].filter(Boolean).join("  ·  ");
    const drought = longestScoreless(events, timers);
    return (React.createElement(React.Fragment, null,
        React.createElement("button", { onClick: saveDashboard, className: "w-full rounded-xl py-2.5 mb-3 font-bold text-sm flex items-center justify-center gap-2", style: { background: GOLD, color: "#12231C" } },
            React.createElement(Download, { size: 15 }),
            " ",
            status || "Download Dashboard as PDF"),
        React.createElement("div", { ref: wrapRef, style: { width: "100%", height: innerH * scale, overflow: "hidden", marginBottom: 12 } },
            React.createElement("div", { ref: innerRef, style: {
                    width: 1600,
                    transform: `scale(${scale})`,
                    transformOrigin: "top left",
                    padding: 24,
                    boxSizing: "border-box",
                    borderRadius: 24,
                    background: `radial-gradient(1400px 600px at 50% -10%, ${PITCH_LIGHT}, ${PITCH} 60%, ${INK})`,
                    border: `1px solid ${LINE}`,
                } },
                React.createElement("div", { style: { textAlign: "center", paddingBottom: 14 } },
                    competition && (React.createElement("div", { style: { fontSize: 13, letterSpacing: "0.3em", textTransform: "uppercase", color: MUTED, fontWeight: 700 } }, "Stats Dashboard")),
                    React.createElement("div", { style: { fontFamily: "Bebas Neue", fontSize: 38, letterSpacing: "0.08em", color: GOLD } }, competition || "Stats Dashboard"),
                    meta && React.createElement("div", { style: { color: MUTED, fontSize: 16, marginBottom: 4 } }, meta),
                    React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "nowrap", whiteSpace: "nowrap", gap: 22, fontFamily: "Bebas Neue", fontSize: 54, letterSpacing: "0.04em", lineHeight: 1.1 } },
                        crestA && React.createElement("img", { src: crestA, alt: "", style: { height: 96, width: 96, objectFit: "contain", flexShrink: 0 } }),
                        React.createElement("span", { style: { color: TEAM_A, flexShrink: 0, whiteSpace: "nowrap" } }, teamA),
                        React.createElement("span", { style: { margin: "0 6px", color: CREAM, flexShrink: 0, whiteSpace: "nowrap" } },
                            fmtScore(sc.goals, sc.twoPt, sc.points, sport),
                            " \u2014 ",
                            fmtScore(scB.goals, scB.twoPt, scB.points, sport)),
                        React.createElement("span", { style: { color: TEAM_B, flexShrink: 0, whiteSpace: "nowrap" } }, teamB),
                        crestB && React.createElement("img", { src: crestB, alt: "", style: { height: 96, width: 96, objectFit: "contain", flexShrink: 0 } }))),
                React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 10, marginBottom: 18 } },
                    React.createElement(DH2H, { label: "Shots", a: tA.attempts, b: tB.attempts }),
                    React.createElement(DH2H, { label: "Scores", a: tA.scores, b: tB.scores }),
                    React.createElement(DH2H, { label: "Efficiency", a: pctNum(tA.scores, tA.attempts), b: pctNum(tB.scores, tB.attempts), aText: pct(tA.scores, tA.attempts), bText: pct(tB.scores, tB.attempts) }),
                    React.createElement(DH2H, { label: "Wides", a: shotCount(s.A, "wide"), b: shotCount(s.B, "wide") }),
                    React.createElement(DH2H, { label: "Turnovers Won", a: s.A.turnoverWon, b: s.B.turnoverWon }),
                    React.createElement(DH2H, { label: "Turnover Win Ratio", a: ratioA, b: ratioB, aText: turnTotal ? `${ratioA}%` : "—", bText: turnTotal ? `${ratioB}%` : "—" }),
                    React.createElement(DH2H, { label: "Scoreable Frees Conceded", a: s.A.scoreableFoul, b: s.B.scoreableFoul }),
                    React.createElement(DH2H, { label: `Own ${restartLabel}s Won`, a: pctNum(rsA.won, rsA.won + rsA.lost), b: pctNum(rsB.won, rsB.won + rsB.lost), aText: `${rsA.won}/${rsA.won + rsA.lost}`, bText: `${rsB.won}/${rsB.won + rsB.lost}` })),
                React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1.15fr 1fr 1.15fr", gap: 14, alignItems: "stretch" } },
                    React.createElement(DCol, { title: `${restartLabel} Data`, teamA: teamA, teamB: teamB },
                        lens.map((l) => (React.createElement(DRow, { key: l, label: `${cap(l)} ${restartLabel}s`, a: wonOverTotal(s.A.restart[l + "Won"], s.A.restart[l + "Lost"]), b: wonOverTotal(s.B.restart[l + "Won"], s.B.restart[l + "Lost"]) }))),
                        React.createElement(DRow, { label: "Total Won", a: wonOverTotal(rsA.won, rsA.lost), b: wonOverTotal(rsB.won, rsB.lost), hl: true }),
                        React.createElement(DRow, { label: `${restartLabel} Retention`, a: pct(rsA.won, rsA.won + rsA.lost), b: pct(rsB.won, rsB.won + rsB.lost), hl: true }),
                        React.createElement(DSub, null,
                            "Last 5 ",
                            restartLabel,
                            "s"),
                        React.createElement(DDots, { team: teamA, color: TEAM_A, recent: recent("A") }),
                        React.createElement(DDots, { team: teamB, color: TEAM_B, recent: recent("B") }),
                        React.createElement("div", { style: { textAlign: "center", color: MUTED, fontSize: 11, padding: "4px 0 10px" } },
                            React.createElement("span", { style: { color: WON } }, "\u25CF"),
                            " Won \u00A0 ",
                            React.createElement("span", { style: { color: LOST } }, "\u25CF"),
                            " Lost \u00A0\u00B7\u00A0 S / M / L = length"),
                        React.createElement(DSub, null, "Longest Without Scoring"),
                        React.createElement(DRow, { label: "Longest Scoreless Spell", a: drought.end > 0 ? fmtClock(drought.a) : "—", b: drought.end > 0 ? fmtClock(drought.b) : "—", hl: true }),
                        React.createElement("div", { style: { textAlign: "center", color: MUTED, fontSize: 11, padding: "4px 10px 10px" } }, drought.end > 0 ? "mm:ss, based on the match clock" : "Run the match clock to see this"),
                        React.createElement(DSub, null, "Frees Conceded"),
                        React.createElement(DRow, { label: "Frees Conceded", a: s.A.foul, b: s.B.foul }),
                        React.createElement(DRow, { label: "Scoreable", a: s.A.scoreableFoul, b: s.B.scoreableFoul, hl: true })),
                    React.createElement(DCol, { title: "Possession", teamA: teamA, teamB: teamB },
                        React.createElement(DSub, null, "Turnovers"),
                        React.createElement(DRow, { label: "Turnovers Won", a: s.A.turnoverWon, b: s.B.turnoverWon }),
                        React.createElement(DRow, { label: "Turnover Win Ratio", a: turnTotal ? `${ratioA}%` : "—", b: turnTotal ? `${ratioB}%` : "—", hl: true }),
                        React.createElement(TurnoverPitch, { zonesA: s.A.turnoverZones, zonesB: s.B.turnoverZones, teamA: teamA, teamB: teamB, colA: TEAM_A, colB: TEAM_B })),
                    React.createElement(DCol, { title: "Score Origin", teamA: teamA, teamB: teamB },
                        originKeys.map(([key, label]) => {
                            const A = s.A.origin[key], B = s.B.origin[key];
                            return (React.createElement(DRow, { key: key, label: label, a: originLine(A.goal, A.twoPoint, A.point, sport), b: originLine(B.goal, B.twoPoint, B.point, sport) }));
                        }),
                        React.createElement(DRow, { label: "Total Tally", a: originKeys.reduce((acc, [k]) => acc + originTotal(s.A.origin[k]), 0), b: originKeys.reduce((acc, [k]) => acc + originTotal(s.B.origin[k]), 0), hl: true }),
                        sport === "hurling" && (React.createElement(React.Fragment, null,
                            React.createElement(DSub, null, "Possession & Productivity"),
                            React.createElement(DRow, { label: "Possessions", a: s.A.progression.possessions, b: s.B.progression.possessions }),
                            React.createElement(DRow, { label: "Total Points", a: scoreFor(s.A, sport).total, b: scoreFor(s.B, sport).total }),
                            React.createElement(DRow, { label: "Points per 10 Possessions", a: ppr(s.A, sport), b: ppr(s.B, sport), hl: true }),
                            React.createElement(DSub, null, "Delivery Retention"),
                            React.createElement(DRow, { label: "Retained / Deliveries", a: `${s.A.delivery.retained}/${s.A.delivery.total}`, b: `${s.B.delivery.retained}/${s.B.delivery.total}` }),
                            React.createElement(DRow, { label: "Retention %", a: pct(s.A.delivery.retained, s.A.delivery.total), b: pct(s.B.delivery.retained, s.B.delivery.total), hl: true }),
                            React.createElement("div", { style: { display: "flex", gap: 8, padding: "10px 10px 12px" } },
                                React.createElement(EfficiencyDonut, { team: teamA, color: TEAM_A, scored: s.A.delivery.retained, attempts: s.A.delivery.total }),
                                React.createElement(EfficiencyDonut, { team: teamB, color: TEAM_B, scored: s.B.delivery.retained, attempts: s.B.delivery.total })))),
                        sport === "football" && (React.createElement(React.Fragment, null,
                            React.createElement(DSub, null, "Attack Progression"),
                            React.createElement(DRow, { label: "Possessions", a: s.A.progression.possessions, b: s.B.progression.possessions }),
                            React.createElement(DRow, { label: "Attacks", a: pct(s.A.progression.attacks, s.A.progression.possessions), b: pct(s.B.progression.attacks, s.B.progression.possessions), hl: true }),
                            React.createElement(DRow, { label: "Shots", a: pct(tA.attempts, s.A.progression.attacks), b: pct(tB.attempts, s.B.progression.attacks), hl: true }),
                            React.createElement(DRow, { label: "Points per 10 Possessions", a: ppr(s.A, sport), b: ppr(s.B, sport), hl: true })))),
                    React.createElement(DCol, { title: "Shooting", teamA: teamA, teamB: teamB },
                        React.createElement(DRow, { label: "Shots", a: tA.attempts, b: tB.attempts }),
                        React.createElement(DRow, { label: "Efficiency", a: pct(tA.scores, tA.attempts), b: pct(tB.scores, tB.attempts), hl: true }),
                        React.createElement(DRow, { label: "Shots from Play", a: pA.attempts, b: pB.attempts }),
                        React.createElement(DRow, { label: "Scores from Play", a: scoreStr(s.A, "play"), b: scoreStr(s.B, "play"), hl: true }),
                        React.createElement(DRow, { label: "Shots from Placed", a: plA.attempts, b: plB.attempts }),
                        React.createElement(DRow, { label: "Scores from Placed", a: scoreStr(s.A, "placed"), b: scoreStr(s.B, "placed"), hl: true }),
                        React.createElement(DRow, { label: "Wides", a: shotCount(s.A, "wide"), b: shotCount(s.B, "wide") }),
                        React.createElement(DRow, { label: "Short / Saved", a: shotCount(s.A, "short") + shotCount(s.A, "saved"), b: shotCount(s.B, "short") + shotCount(s.B, "saved") }),
                        outcomes.some((o) => o.key === "blocked") && (React.createElement(DRow, { label: "Blocked", a: shotCount(s.A, "blocked"), b: shotCount(s.B, "blocked") })),
                        React.createElement(DSub, null, "Score by Half"),
                        React.createElement(DRow, { label: "First Half", a: h1[0], b: h1[1] }),
                        React.createElement(DRow, { label: "Second Half", a: h2[0], b: h2[1] }),
                        React.createElement(DRow, { label: "Full Time", a: hf[0], b: hf[1], hl: true }),
                        React.createElement(DSub, null, "Shots by Half"),
                        React.createElement(DRow, { label: "First Half", a: shotTotals(s1.A, outcomes, null).attempts, b: shotTotals(s1.B, outcomes, null).attempts }),
                        React.createElement(DRow, { label: "Second Half", a: shotTotals(s2.A, outcomes, null).attempts, b: shotTotals(s2.B, outcomes, null).attempts }),
                        React.createElement(DRow, { label: "Full Time", a: tA.attempts, b: tB.attempts, hl: true }))))),
        saved && React.createElement(SavedOverlay, { saved: saved, onClose: () => setSaved(null) })));
}
function TurnoverPitch({ zonesA, zonesB, teamA, teamB, colA, colB }) {
    const ink = "#000000";
    const badge = (cx, cy, n, col) => {
        const v = parseInt(col.slice(1), 16);
        const lum = (0.299 * ((v >> 16) & 255) + 0.587 * ((v >> 8) & 255) + 0.114 * (v & 255)) / 255;
        return (React.createElement("g", null,
            React.createElement("circle", { cx: cx, cy: cy, r: 76, fill: col, stroke: "#FFFFFF", strokeWidth: 7 }),
            React.createElement("text", { x: cx, y: cy, fill: lum > 0.7 ? "#12231C" : "#FFFFFF", fontSize: "92", fontWeight: "800", textAnchor: "middle", dominantBaseline: "central", fontFamily: "Inter, Arial, sans-serif" }, n)));
    };
    const label = (cx, cy, txt) => (React.createElement("text", { x: cx, y: cy, fill: "#000000", fontSize: "42", fontWeight: "600", textAnchor: "middle", fontFamily: "Inter, Arial, sans-serif" }, txt));
    const line = { stroke: ink, strokeWidth: 4, fill: "none" };
    const bands = [
        { cy: 270, a: zonesA.attacking, aL: "Attacking 3rd", b: zonesB.defensive, bL: "Defensive 3rd" },
        { cy: 781, a: zonesA.middle, aL: "Middle 3rd", b: zonesB.middle, bL: "Middle 3rd" },
        { cy: 1295, a: zonesA.defensive, aL: "Defensive 3rd", b: zonesB.attacking, bL: "Attacking 3rd" },
    ];
    return (React.createElement("div", { style: { padding: "12px 14px 14px", borderBottom: `1px solid ${LINE}`, flex: "1 1 auto", display: "flex", flexDirection: "column", justifyContent: "center" } },
        React.createElement("div", { style: { textAlign: "center", color: MUTED, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 } }, "Turnovers Won Pitch Map"),
        React.createElement("div", { style: { display: "flex", justifyContent: "center", gap: 18, fontSize: 12, marginBottom: 8, color: CREAM } },
            React.createElement("span", null,
                React.createElement("span", { style: { display: "inline-block", width: 10, height: 10, borderRadius: 5, background: colA, marginRight: 5 } }),
                teamA,
                " attack \u25B2"),
            React.createElement("span", null,
                React.createElement("span", { style: { display: "inline-block", width: 10, height: 10, borderRadius: 5, background: colB, marginRight: 5 } }),
                teamB,
                " attack \u25BC")),
        React.createElement("svg", { viewBox: "0 0 1006 1567", style: { display: "block", width: "70%", maxWidth: 300, margin: "0 auto", height: "auto", background: "#3A9A5E", borderRadius: 12 } },
            React.createElement("rect", { x: "18", y: "10", width: "968", height: "513", fill: "#45A869" }),
            React.createElement("rect", { x: "18", y: "1039", width: "968", height: "514", fill: "#45A869" }),
            React.createElement("rect", { x: "18", y: "10", width: "968", height: "1543", ...line }),
            [145, 220, 488, 705, 855, 1073, 1341, 1413].map((y) => (React.createElement("line", { key: y, x1: "18", x2: "986", y1: y, y2: y, ...line }))),
            React.createElement("line", { x1: "20", x2: "984", y1: "783", y2: "783", ...line, strokeDasharray: "30 22" }),
            React.createElement("path", { d: "M130 220 A427 427 0 0 0 875 220", ...line }),
            React.createElement("path", { d: "M363 220 A140 140 0 0 0 643 220", ...line }),
            React.createElement("path", { d: "M130 1341 A427 427 0 0 1 875 1341", ...line }),
            React.createElement("path", { d: "M360 1341 A142 142 0 0 1 645 1341", ...line }),
            React.createElement("path", { d: "M400 10 V145 M606 10 V145 M427 10 V58 H578 V10", ...line }),
            React.createElement("path", { d: "M400 1553 V1413 M606 1553 V1413 M427 1553 V1505 H578 V1553", ...line }),
            React.createElement("circle", { cx: "503", cy: "125", r: "6", fill: ink }),
            React.createElement("circle", { cx: "503", cy: "1435", r: "6", fill: ink }),
            React.createElement("line", { x1: "18", x2: "986", y1: "523", y2: "523", stroke: "#E8B84B", strokeWidth: "6", strokeDasharray: "22 14" }),
            React.createElement("line", { x1: "18", x2: "986", y1: "1039", y2: "1039", stroke: "#E8B84B", strokeWidth: "6", strokeDasharray: "22 14" }),
            bands.map((b, i) => (React.createElement("g", { key: i },
                badge(290, b.cy - 20, b.a, colA),
                label(290, b.cy + 112, b.aL),
                badge(716, b.cy - 20, b.b, colB),
                label(716, b.cy + 112, b.bL)))))));
}
function ScoringMomentum({ events, teamA, teamB, uid, light }) {
    const pts = { goal: 3, twoPoint: 2, point: 1 };
    const cA = light ? lightSafe(TEAM_A) : TEAM_A;
    const cB = light ? lightSafe(TEAM_B) : TEAM_B;
    const cMuted = light ? "#5C6B64" : MUTED;
    const cLine = light ? "#C9D1CD" : LINE;
    const cStroke = light ? "#1B2A24" : CREAM;
    const cDot = light ? "#FFFFFF" : INK;
    const cGold = light ? "#B8860B" : GOLD;
    const scores = events.filter((e) => e.type === "shot" && pts[e.outcome]);
    const n = scores.length;
    if (n === 0) {
        return (React.createElement("div", { className: "text-center py-8", style: { color: cMuted, fontSize: 13 } }, "No scores tagged yet for this period."));
    }
    const W = 720, H = 230, L = 44, R = 14, T = 14, B = 28;
    let a = 0, b = 0;
    const series = [{ m: 0, team: null, half: null }];
    scores.forEach((e) => {
        if (e.team === "A")
            a += pts[e.outcome];
        else
            b += pts[e.outcome];
        series.push({ m: a - b, team: e.team, half: e.half });
    });
    const maxAbs = Math.max(3, ...series.map((s) => Math.abs(s.m)));
    const lim = Math.ceil(maxAbs / 3) * 3;
    const x = (i) => L + (i / n) * (W - L - R);
    const y = (m) => T + ((lim - m) / (2 * lim)) * (H - T - B);
    const y0 = y(0);
    const line = series.map((s, i) => `${i === 0 ? "M" : "L"}${x(i)} ${y(s.m)}`).join(" ");
    const area = `${line} L${x(n)} ${y0} L${x(0)} ${y0} Z`;
    const h1 = series.slice(1).filter((s) => s.half === 1).length;
    const hasH2 = scores.some((e) => e.half === 2);
    const final = series[n].m;
    const summary = final === 0 ? "Level" : final > 0 ? `${teamA} +${final}` : `${teamB} +${Math.abs(final)}`;
    return (React.createElement("div", null,
        React.createElement("div", { className: "flex justify-center gap-5 mb-1", style: { fontSize: 12 } },
            React.createElement("span", { style: { color: cA } },
                "\u25B2 ",
                teamA,
                " ahead"),
            React.createElement("span", { style: { color: cB } },
                "\u25BC ",
                teamB,
                " ahead")),
        React.createElement("svg", { viewBox: `0 0 ${W} ${H}`, style: { width: "100%", height: "auto", display: "block" } },
            React.createElement("defs", null,
                React.createElement("clipPath", { id: `${uid}-up` },
                    React.createElement("rect", { x: "0", y: "0", width: W, height: y0 })),
                React.createElement("clipPath", { id: `${uid}-dn` },
                    React.createElement("rect", { x: "0", y: y0, width: W, height: H - y0 }))),
            [lim, 0, -lim].map((v) => (React.createElement("g", { key: v },
                React.createElement("line", { x1: L, x2: W - R, y1: y(v), y2: y(v), stroke: v === 0 ? cMuted : cLine, strokeWidth: v === 0 ? 1.5 : 1, strokeDasharray: v === 0 ? "0" : "4 4" }),
                React.createElement("text", { x: L - 6, y: y(v), fill: cMuted, fontSize: "11", textAnchor: "end", dominantBaseline: "central" }, v > 0 ? `+${v}` : v)))),
            React.createElement("path", { d: area, fill: cA, opacity: "0.35", clipPath: `url(#${uid}-up)` }),
            React.createElement("path", { d: area, fill: cB, opacity: "0.35", clipPath: `url(#${uid}-dn)` }),
            h1 > 0 && hasH2 && (React.createElement("g", null,
                React.createElement("line", { x1: x(h1), x2: x(h1), y1: T, y2: H - B, stroke: cGold, strokeWidth: "1.5", strokeDasharray: "5 4" }),
                React.createElement("text", { x: x(h1), y: H - 10, fill: cGold, fontSize: "11", textAnchor: "middle" }, "Half time"))),
            React.createElement("path", { d: line, fill: "none", stroke: cStroke, strokeWidth: "2", strokeLinejoin: "round" }),
            series.slice(1).map((s, i) => (React.createElement("circle", { key: i, cx: x(i + 1), cy: y(s.m), r: n > 40 ? 2.5 : 4, fill: s.team === "A" ? cA : cB, stroke: cDot, strokeWidth: "1" }))),
            React.createElement("text", { x: L, y: H - 10, fill: cMuted, fontSize: "11" }, "Start"),
            React.createElement("text", { x: W - R, y: H - 10, fill: cMuted, fontSize: "11", textAnchor: "end" },
                n,
                " ",
                n === 1 ? "score" : "scores")),
        React.createElement("div", { className: "text-center", style: { color: cMuted, fontSize: 11, marginTop: 4 } },
            "Score margin after each score \u00B7 dots coloured by scoring team \u00B7 now: ",
            React.createElement("span", { style: { color: cGold } }, summary))));
}
const SKIP_PROPS = {
    width: 1,
    height: 1,
    "inline-size": 1,
    "block-size": 1,
    "perspective-origin": 1,
    "transform-origin": 1,
    "grid-template-columns": 1,
    "grid-template-rows": 1,
};
function inlineStyles(src, dst, isRoot) {
    if (!src || src.nodeType !== 1)
        return;
    const cs = window.getComputedStyle(src);
    let text = "";
    for (let i = 0; i < cs.length; i++) {
        const prop = cs[i];
        if (!isRoot && SKIP_PROPS[prop])
            continue;
        let val = cs.getPropertyValue(prop);
        if (prop === "font-family") {
            if (val.indexOf("Bebas") !== -1)
                val += ", Impact, 'Arial Narrow', sans-serif";
            else if (val.indexOf("Inter") !== -1)
                val += ", Arial, Helvetica, sans-serif";
        }
        text += prop + ":" + val + ";";
    }
    const orig = src.getAttribute("style");
    dst.setAttribute("style", text + (orig ? ";" + orig : ""));
    for (let i = 0; i < src.children.length; i++)
        inlineStyles(src.children[i], dst.children[i], false);
}
const FONT_CSS_URL = "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700;800&display=swap";
let fontCssCache = null;
async function getFontCss() {
    if (fontCssCache !== null)
        return fontCssCache;
    try {
        const cssText = await (await fetch(FONT_CSS_URL)).text();
        const blocks = [];
        const re = /\/\* latin \*\/\s*(@font-face\s*\{[^}]*\})/g;
        let m;
        while ((m = re.exec(cssText)))
            blocks.push(m[1]);
        let css = blocks.length ? blocks.join("\n") : cssText;
        const urls = Array.from(new Set((css.match(/url\(([^)]+)\)/g) || []).map((u) => u.slice(4, -1).replace(/["']/g, ""))));
        for (const u of urls) {
            const blob = await (await fetch(u)).blob();
            const data = await new Promise((res) => {
                const r = new FileReader();
                r.onload = () => res(r.result);
                r.readAsDataURL(blob);
            });
            css = css.split(u).join(data);
        }
        fontCssCache = css;
    }
    catch (err) {
        fontCssCache = "";
    }
    return fontCssCache;
}
async function nodeToCanvas(node, bg) {
    const w = node.offsetWidth;
    const h = node.offsetHeight;
    const clone = node.cloneNode(true);
    inlineStyles(node, clone, true);
    clone.style.transform = "none";
    clone.style.margin = "0";
    clone.style.boxShadow = "none";
    clone.style.width = w + "px";
    clone.style.height = h + "px";
    const fontCss = await getFontCss();
    const xhtml = new XMLSerializer().serializeToString(clone);
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '">' +
        (fontCss ? "<defs><style type=\"text/css\"><![CDATA[" + fontCss + "]]></style></defs>" : "") +
        '<foreignObject x="0" y="0" width="100%" height="100%">' +
        '<div xmlns="http://www.w3.org/1999/xhtml" style="background:' + bg + ";width:" + w + "px;height:" + h + 'px;">' + xhtml + "</div>" +
        "</foreignObject></svg>";
    const img = new Image();
    await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(new Error("render"));
        img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    });
    const scale = 2;
    const canvas = document.createElement("canvas");
    canvas.width = w * scale;
    canvas.height = h * scale;
    const ctx = canvas.getContext("2d");
    const paint = () => {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.scale(scale, scale);
        ctx.drawImage(img, 0, 0, w, h);
    };
    paint();
    await new Promise((r) => setTimeout(r, 250));
    paint();
    return canvas;
}
function jpegsToPdf(jpegs) {
    const enc = new TextEncoder();
    const chunks = [];
    let offset = 0;
    const offsets = [];
    const push = (data) => {
        const u = typeof data === "string" ? enc.encode(data) : data;
        chunks.push(u);
        offset += u.length;
    };
    const obj = (n, parts) => {
        offsets[n] = offset;
        push(n + " 0 obj\n");
        parts.forEach(push);
        push("\nendobj\n");
    };
    push("%PDF-1.4\n");
    const kids = jpegs.map((_, i) => 5 + 3 * i + " 0 R").join(" ");
    obj(1, ["<< /Type /Catalog /Pages 2 0 R >>"]);
    obj(2, ["<< /Type /Pages /Kids [" + kids + "] /Count " + jpegs.length + " >>"]);
    jpegs.forEach((j, i) => {
        const im = 3 + 3 * i, ct = 4 + 3 * i, pg = 5 + 3 * i;
        obj(im, [
            "<< /Type /XObject /Subtype /Image /Width " + j.w + " /Height " + j.h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + j.bytes.length + " >>\nstream\n",
            j.bytes,
            "\nendstream",
        ]);
        const pw = j.pw || 595.28, ph = j.ph || 841.89;
        const content = "q " + pw.toFixed(2) + " 0 0 " + ph.toFixed(2) + " 0 0 cm /Im0 Do Q";
        obj(ct, ["<< /Length " + content.length + " >>\nstream\n" + content + "\nendstream"]);
        obj(pg, ["<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + pw.toFixed(2) + " " + ph.toFixed(2) + "] /Resources << /XObject << /Im0 " + im + " 0 R >> >> /Contents " + ct + " 0 R >>"]);
    });
    const xrefPos = offset;
    const n = 3 + 3 * jpegs.length;
    push("xref\n0 " + n + "\n0000000000 65535 f \n");
    for (let i = 1; i < n; i++)
        push(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
    push("trailer\n<< /Size " + n + " /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF");
    const out = new Uint8Array(offset);
    let pos = 0;
    chunks.forEach((ch) => {
        out.set(ch, pos);
        pos += ch.length;
    });
    return out;
}
function canAutoDownload() {
    try {
        return !/claude/i.test(window.location.hostname);
    }
    catch (err) {
        return false;
    }
}
function triggerDownload(url, name) {
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}
async function nodesToPdf(nodes, mode, onProgress) {
    const jpegs = [];
    const urls = [];
    for (let i = 0; i < nodes.length; i++) {
        if (onProgress)
            onProgress(i, nodes.length);
        await new Promise((r) => setTimeout(r, 30));
        const canvas = await nodeToCanvas(nodes[i], mode === "dashboard" ? PITCH : "#FFFFFF");
        const url = canvas.toDataURL("image/jpeg", 0.92);
        urls.push(url);
        const bin = atob(url.split(",")[1]);
        const bytes = new Uint8Array(bin.length);
        for (let k = 0; k < bin.length; k++)
            bytes[k] = bin.charCodeAt(k);
        const entry = { bytes, w: canvas.width, h: canvas.height };
        if (mode === "dashboard") {
            entry.pw = 842;
            entry.ph = (842 * canvas.height) / canvas.width;
        }
        jpegs.push(entry);
    }
    const pdf = jpegsToPdf(jpegs);
    const pdfBlob = new Blob([pdf], { type: "application/pdf" });
    return { urls, pdfBlob, pdfUrl: URL.createObjectURL(pdfBlob) };
}
function SavedOverlay({ saved, onClose }) {
    const [msg, setMsg] = useState(null);
    async function sharePdf() {
        try {
            const file = new File([saved.pdfBlob], saved.fileName, { type: "application/pdf" });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({ files: [file], title: saved.fileName });
            }
            else {
                setMsg("Sharing files isn’t available in this browser.");
            }
        }
        catch (err) {
            if (!err || err.name !== "AbortError")
                setMsg("Sharing is blocked here (" + (err && err.name ? err.name : "error") + ").");
        }
    }
    return (React.createElement("div", { className: "fixed inset-0 flex items-center justify-center p-3 z-50", style: { background: "rgba(0,0,0,0.85)" } },
        React.createElement("div", { className: "w-full h-full max-w-3xl rounded-2xl overflow-hidden flex flex-col", style: { background: PITCH_LIGHT, border: `1px solid ${GOLD}` } },
            React.createElement("div", { className: "flex items-center justify-between px-4 py-2", style: { background: INK } },
                React.createElement("span", { className: "font-bold text-sm", style: { color: GOLD } }, "PDF ready"),
                React.createElement("div", { className: "flex gap-2" },
                    React.createElement("button", { onClick: sharePdf, className: "rounded-lg px-3 py-1.5 text-sm font-bold", style: { background: WON, color: "#0B2E23" } }, "Share / Save to Files"),
                    React.createElement("a", { href: saved.pdfUrl, download: saved.fileName, className: "rounded-lg px-3 py-1.5 text-sm font-bold", style: { background: GOLD, color: "#12231C" } }, "Download PDF"),
                    React.createElement("button", { onClick: onClose, className: "rounded-lg px-3 py-1.5 text-sm font-bold", style: { background: LOST, color: CREAM } }, "Close"))),
            React.createElement("div", { className: "text-center py-1.5", style: { color: MUTED, fontSize: 11, background: INK } }, msg || "Tap Share / Save to Files, or Download PDF. If both are blocked, press and hold an image below and choose Save Image."),
            React.createElement("div", { style: { flex: 1, overflow: "auto", padding: 8 } }, saved.urls.map((u, i) => (React.createElement("img", { key: i, src: u, alt: "Page " + (i + 1), style: { width: "100%", height: "auto", display: "block", marginBottom: 10, background: "#fff" } })))))));
}
function lightSafe(hex) {
    const n = parseInt(hex.slice(1), 16);
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.88 ? "#9AA5A0" : hex;
}
const R_INK = "#1B2A24";
const R_MUTED = "#5C6B64";
const R_LINE = "#D6DDD9";
const R_GREEN = "#0F3D2E";
function ReportPage({ n, total, title, subtitle, footer, children, bare }) {
    return (React.createElement("div", { className: "report-page", style: {
            width: 794,
            height: 1120,
            background: "#FFFFFF",
            color: R_INK,
            fontFamily: "Inter, Arial, sans-serif",
            position: "relative",
            overflow: "hidden",
            boxSizing: "border-box",
            padding: "46px 48px 56px",
            marginBottom: 20,
            boxShadow: "0 2px 12px rgba(0,0,0,0.4)",
        } },
        React.createElement("div", { style: { position: "absolute", top: 0, left: 0, right: 0, height: 10, background: R_GREEN } }),
        !bare && (React.createElement("div", { style: { marginBottom: 20, borderBottom: "2px solid #E8B84B", paddingBottom: 8 } },
            React.createElement("div", { style: { fontFamily: "Bebas Neue, Impact, sans-serif", fontSize: 38, letterSpacing: "0.04em", color: R_GREEN, lineHeight: 1.1 } }, title),
            subtitle && React.createElement("div", { style: { fontSize: 12, color: R_MUTED } }, subtitle))),
        children,
        React.createElement("div", { style: {
                position: "absolute",
                left: 48,
                right: 48,
                bottom: 22,
                display: "flex",
                justifyContent: "space-between",
                fontSize: 10,
                color: "#7A8780",
                borderTop: "1px solid #E3E9E6",
                paddingTop: 6,
            } },
            React.createElement("span", null, footer),
            React.createElement("span", null,
                "Page ",
                n,
                " of ",
                total))));
}
function ReportTable({ rows, teamA, teamB, colA, colB }) {
    const th = { padding: "6px 6px", fontSize: 9, fontWeight: 700, color: R_MUTED, textAlign: "center", borderBottom: `1px solid ${R_LINE}`, background: "#F3F7F5" };
    return (React.createElement("table", { style: { width: "100%", borderCollapse: "collapse", color: R_INK, tableLayout: "fixed" } },
        React.createElement("colgroup", null,
            React.createElement("col", { style: { width: "28%" } }),
            [0, 1, 2, 3, 4, 5].map((i) => (React.createElement("col", { key: i, style: { width: "12%" } })))),
        React.createElement("thead", null,
            React.createElement("tr", null,
                React.createElement("th", { rowSpan: 2, style: { ...th, textAlign: "left", paddingLeft: 8, fontSize: 10 } }, "Metric"),
                React.createElement("th", { colSpan: 3, style: { ...th, borderTop: `3px solid ${colA}`, color: R_INK, fontSize: 12 } }, teamA),
                React.createElement("th", { colSpan: 3, style: { ...th, borderTop: `3px solid ${colB}`, color: R_INK, fontSize: 12, borderLeft: `1px solid ${R_LINE}` } }, teamB)),
            React.createElement("tr", null, ["1st Half", "2nd Half", "Full Time", "1st Half", "2nd Half", "Full Time"].map((h, i) => (React.createElement("th", { key: i, style: { ...th, borderLeft: i === 3 ? `1px solid ${R_LINE}` : "none" } }, h))))),
        React.createElement("tbody", null, rows.map((r, ri) => (React.createElement("tr", { key: ri, style: { background: r.hl ? "#F3F7F5" : "transparent" } },
            React.createElement("td", { style: { padding: "6px 6px 6px 8px", fontSize: 11, borderBottom: "1px solid #E6ECE9", fontWeight: r.hl ? 700 : 500 } }, r.label),
            [...r.a, ...r.b].map((v, i) => (React.createElement("td", { key: i, style: {
                    padding: "6px 4px",
                    textAlign: "center",
                    fontSize: 11,
                    borderBottom: "1px solid #E6ECE9",
                    borderLeft: i === 3 ? `1px solid ${R_LINE}` : "none",
                    fontWeight: i === 2 || i === 5 ? 800 : 400,
                } }, v)))))))));
}
function MiniTable({ rows, teamA, teamB, colA, colB }) {
    const th = { padding: "6px 8px", fontSize: 11, fontWeight: 700, background: "#F3F7F5", borderBottom: `1px solid ${R_LINE}`, textAlign: "center" };
    return (React.createElement("table", { style: { width: "100%", borderCollapse: "collapse", color: R_INK } },
        React.createElement("thead", null,
            React.createElement("tr", null,
                React.createElement("th", { style: { ...th, textAlign: "left" } }, "Metric"),
                React.createElement("th", { style: { ...th, borderTop: `3px solid ${colA}` } }, teamA),
                React.createElement("th", { style: { ...th, borderTop: `3px solid ${colB}` } }, teamB))),
        React.createElement("tbody", null, rows.map((r, i) => (React.createElement("tr", { key: i, style: { background: r.hl ? "#F3F7F5" : "transparent" } },
            React.createElement("td", { style: { padding: "6px 8px", fontSize: 12, borderBottom: "1px solid #E6ECE9" } }, r.label),
            React.createElement("td", { style: { padding: "6px 8px", fontSize: 12, textAlign: "center", fontWeight: 700, borderBottom: "1px solid #E6ECE9" } }, r.a),
            React.createElement("td", { style: { padding: "6px 8px", fontSize: 12, textAlign: "center", fontWeight: 700, borderBottom: "1px solid #E6ECE9" } }, r.b)))))));
}
function ReportBars({ items, max, teamA, teamB, colA, colB }) {
    return (React.createElement("div", null, items.map((it, ii) => (React.createElement("div", { key: ii, style: { marginBottom: 12 } },
        React.createElement("div", { style: { fontSize: 11, color: R_MUTED, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.06em" } }, it.label),
        [
            [teamA, it.a, it.aText, colA],
            [teamB, it.b, it.bText, colB],
        ].map(([name, val, text, col], bi) => (React.createElement("div", { key: bi, style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 3 } },
            React.createElement("div", { style: { width: 120, fontSize: 11, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, name),
            React.createElement("div", { style: { flex: 1, height: 14, background: "#EEF2F0", borderRadius: 7, overflow: "hidden" } },
                React.createElement("div", { style: { width: `${max > 0 ? Math.min(100, (val / max) * 100) : 0}%`, height: "100%", background: col, borderRadius: 7 } })),
            React.createElement("div", { style: { width: 70, fontSize: 12, fontWeight: 700, textAlign: "right" } }, text)))))))));
}
function RDots({ team, color, recent }) {
    return (React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 6 } },
        React.createElement("span", { style: { width: 8, height: 8, background: color, display: "inline-block", borderRadius: 2 } }),
        React.createElement("span", { style: { width: 130, fontSize: 12, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, team),
        Array.from({ length: 5 }).map((_, i) => {
            const e = recent[i];
            return (React.createElement("span", { key: i, style: {
                    width: 26,
                    height: 26,
                    borderRadius: 13,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    background: e ? (e.outcome === "won" ? "#2FA05A" : "#D9584C") : "transparent",
                    border: e ? "none" : "1px dashed #B9C4BF",
                } }, e ? e.length.charAt(0).toUpperCase() : ""));
        })));
}
function ReportPages({ events, sport, teamA, teamB, competition, venue, matchDate, restartLabel, crestA, crestB, timers }) {
    const R = restartLabel;
    const TOTAL = 8;
    const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
    const lens = sport === "hurling" ? ["short", "medium", "long"] : ["short", "long"];
    const outcomes = SHOT_OUTCOMES[sport];
    const colA = lightSafe(TEAM_A), colB = lightSafe(TEAM_B);
    const sums = [summarize(events, 1), summarize(events, 2), summarize(events, "all")];
    const full = sums[2];
    const mk = (label, fn, hl) => ({ label, hl, a: sums.map((m) => fn(m, "A")), b: sums.map((m) => fn(m, "B")) });
    const tot = (m, k, type) => shotTotals(m[k], outcomes, type);
    const scoreStr = (side, type) => fmtScore(shotCount(side, "goal", type), shotCount(side, "twoPoint", type), shotCount(side, "point", type), sport);
    const footer = `${teamA} v ${teamB}${competition ? " · " + competition : ""}`;
    const subtitle = [competition, venue, matchDate].filter(Boolean).join("  ·  ");
    const tp = { colA, colB, teamA, teamB };
    const note = (txt) => React.createElement("div", { style: { fontSize: 11, color: R_MUTED, margin: "0 0 10px" } }, txt);
    const heading = (txt) => (React.createElement("div", { style: { fontFamily: "Bebas Neue, Impact, sans-serif", fontSize: 20, letterSpacing: "0.05em", color: R_GREEN, margin: "22px 0 8px" } }, txt));
    // page 2: restarts
    const puckoutRows = [
        ...lens.flatMap((l) => [
            mk(`${cap(l)} ${R}s`, (m, k) => wonOverTotal(m[k].restart[l + "Won"], m[k].restart[l + "Lost"])),
            mk(`${cap(l)} Win %`, (m, k) => pct(m[k].restart[l + "Won"], m[k].restart[l + "Won"] + m[k].restart[l + "Lost"])),
        ]),
        mk("Total Won", (m, k) => {
            const r = restartSum(m[k].restart);
            return wonOverTotal(r.won, r.lost);
        }, true),
        mk(`${R} Retention`, (m, k) => {
            const r = restartSum(m[k].restart);
            return pct(r.won, r.won + r.lost);
        }, true),
    ];
    const rsA = restartSum(full.A.restart), rsB = restartSum(full.B.restart);
    const recent = (team) => events.filter((e) => e.type === "restart" && e.team === team).slice(-5);
    // page 3: possession
    const possRows = [
        mk("Possessions", (m, k) => m[k].progression.possessions),
        mk("Total Points", (m, k) => scoreFor(m[k], sport).total),
        mk("Points per 10 Possessions", (m, k) => ppr(m[k], sport), true),
        ...(sport === "hurling"
            ? [
                mk("Deliveries", (m, k) => m[k].delivery.total),
                mk("Deliveries Retained", (m, k) => m[k].delivery.retained),
                mk("Delivery Retention", (m, k) => `${m[k].delivery.retained}/${m[k].delivery.total}`),
                mk("Delivery Retention %", (m, k) => pct(m[k].delivery.retained, m[k].delivery.total), true),
            ]
            : [
                mk("Attacks", (m, k) => m[k].progression.attacks),
                mk("Attacks % of Possessions", (m, k) => pct(m[k].progression.attacks, m[k].progression.possessions), true),
                mk("Shots", (m, k) => tot(m, k, null).attempts),
                mk("Shots % of Attacks", (m, k) => pct(tot(m, k, null).attempts, m[k].progression.attacks), true),
            ]),
    ];
    // page 4: score source
    const originKeys = [
        ["ownRestart", `Own ${R}`],
        ["oppRestart", `Opposition ${R}`],
        ["turnover", "Turnover"],
        ["throwIn", "Throw-in"],
    ];
    const sumOrigin = (m, k) => originKeys.reduce((acc, [key]) => acc + originTotal(m[k].origin[key]), 0);
    const originRows = [
        ...originKeys.map(([key, label]) => mk(label, (m, k) => {
            const o = m[k].origin[key];
            return originLine(o.goal, o.twoPoint, o.point, sport);
        })),
        mk("Total Tally", (m, k) => sumOrigin(m, k), true),
        mk("Scores without an origin", (m, k) => scoreFor(m[k], sport).total - sumOrigin(m, k)),
    ];
    // page 5: shooting
    const shootRows = [
        mk("Shots", (m, k) => tot(m, k, null).attempts),
        mk("Scores", (m, k) => tot(m, k, null).scores),
        mk("Efficiency", (m, k) => pct(tot(m, k, null).scores, tot(m, k, null).attempts), true),
        mk("Shots from Play", (m, k) => tot(m, k, "play").attempts),
        mk("Scores from Play", (m, k) => scoreStr(m[k], "play")),
        mk("Efficiency from Play", (m, k) => pct(tot(m, k, "play").scores, tot(m, k, "play").attempts), true),
        mk("Shots from Placed", (m, k) => tot(m, k, "placed").attempts),
        mk("Scores from Placed", (m, k) => scoreStr(m[k], "placed")),
        mk("Efficiency from Placed", (m, k) => pct(tot(m, k, "placed").scores, tot(m, k, "placed").attempts), true),
        ...outcomes.map((o) => mk(o.label, (m, k) => shotCount(m[k], o.key))),
    ];
    const ft = (type) => ({ A: tot(full, "A", type), B: tot(full, "B", type) });
    const effItems = [
        ["Overall efficiency", null],
        ["Efficiency from play", "play"],
        ["Efficiency from placed", "placed"],
    ].map(([label, type]) => {
        const t = ft(type);
        return { label, a: pctNum(t.A.scores, t.A.attempts), b: pctNum(t.B.scores, t.B.attempts), aText: pct(t.A.scores, t.A.attempts), bText: pct(t.B.scores, t.B.attempts) };
    });
    // page 6: turnovers
    const zones = [
        ["defensive", "Defensive 3rd"],
        ["middle", "Middle 3rd"],
        ["attacking", "Attacking 3rd"],
    ];
    const turnRows = [
        mk("Turnovers Won", (m, k) => m[k].turnoverWon),
        mk("Turnover Win Ratio", (m, k) => pct(m[k].turnoverWon, m.A.turnoverWon + m.B.turnoverWon), true),
        ...zones.map(([z, label]) => mk(`Won in ${label}`, (m, k) => m[k].turnoverZones[z])),
    ];
    const zoneMax = Math.max(1, ...zones.map(([z]) => full.A.turnoverZones[z]), ...zones.map(([z]) => full.B.turnoverZones[z]));
    const zoneItems = zones.map(([z, label]) => ({ label, a: full.A.turnoverZones[z], b: full.B.turnoverZones[z], aText: full.A.turnoverZones[z], bText: full.B.turnoverZones[z] }));
    // page 7: fouls
    const foulRows = [
        mk("Frees Conceded", (m, k) => m[k].foul),
        mk("Scoreable Frees Conceded", (m, k) => m[k].scoreableFoul, true),
        mk("Not Scoreable", (m, k) => m[k].foul - m[k].scoreableFoul),
        mk("Scoreable % of Frees", (m, k) => pct(m[k].scoreableFoul, m[k].foul)),
    ];
    const foulMax = Math.max(1, full.A.foul, full.B.foul);
    const foulItems = [
        { label: "Frees conceded", a: full.A.foul, b: full.B.foul, aText: full.A.foul, bText: full.B.foul },
        { label: "Scoreable frees conceded", a: full.A.scoreableFoul, b: full.B.scoreableFoul, aText: full.A.scoreableFoul, bText: full.B.scoreableFoul },
    ];
    // page 8: momentum
    const drought = longestScoreless(events, timers);
    const halfStr = (sum) => {
        const a = scoreFor(sum.A, sport), b = scoreFor(sum.B, sport);
        return [originLine(a.goals, a.twoPt, a.points, sport), originLine(b.goals, b.twoPt, b.points, sport)];
    };
    const h1 = halfStr(sums[0]), h2 = halfStr(sums[1]), hf = halfStr(sums[2]);
    const pts = { goal: 3, twoPoint: 2, point: 1 };
    const scoreEvents = events.filter((e) => e.type === "shot" && pts[e.outcome]);
    let ra = 0, rb = 0;
    const log = scoreEvents.map((e, i) => {
        if (e.team === "A")
            ra += pts[e.outcome];
        else
            rb += pts[e.outcome];
        const o = outcomes.find((x) => x.key === e.outcome);
        const om = { ownRestart: `Own ${R}`, oppRestart: `Opp. ${R}`, turnover: "Turnover", throwIn: "Throw-in" };
        return { i: i + 1, half: e.half, clock: e.clock, team: e.team === "A" ? teamA : teamB, col: e.team === "A" ? colA : colB, type: o ? o.label : e.outcome, origin: e.origin ? om[e.origin] : "—", run: `${ra} – ${rb}` };
    });
    const LOGMAX = 24;
    const dateNice = (() => {
        if (!matchDate)
            return "—";
        const d = new Date(matchDate + "T00:00:00");
        return isNaN(d.getTime()) ? matchDate : d.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    })();
    const scA = scoreFor(full.A, sport), scB = scoreFor(full.B, sport);
    const crest = (src, name, col) => src ? (React.createElement("img", { src: src, alt: "", style: { width: 150, height: 150, objectFit: "contain" } })) : (React.createElement("div", { style: { width: 120, height: 120, borderRadius: 60, background: col, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Bebas Neue, Impact, sans-serif", fontSize: 52 } }, (name || "?").trim().charAt(0).toUpperCase()));
    const teamBlock = (src, name, col) => (React.createElement("div", { style: { width: 215, textAlign: "center" } },
        React.createElement("div", { style: { height: 150, display: "flex", alignItems: "center", justifyContent: "center" } }, crest(src, name, col)),
        React.createElement("div", { style: { fontFamily: "Bebas Neue, Impact, sans-serif", fontSize: 38, color: R_INK, marginTop: 14, lineHeight: 1.05 } }, name),
        React.createElement("div", { style: { height: 4, width: 70, background: col, margin: "8px auto 0" } })));
    return (React.createElement(React.Fragment, null,
        React.createElement(ReportPage, { n: 1, total: TOTAL, bare: true, footer: footer },
            React.createElement("div", { style: { textAlign: "center", paddingTop: 20 } },
                React.createElement("div", { style: { fontSize: 11, color: R_MUTED, letterSpacing: "0.08em" } }, "Designed and published by Colin Murphy"),
                React.createElement("div", { style: { fontFamily: "Bebas Neue, Impact, sans-serif", fontSize: 78, color: R_GREEN, margin: "56px 0 4px", lineHeight: 1.05, letterSpacing: "0.03em" } }, "Match Metrics"),
                competition && React.createElement("div", { style: { fontSize: 20, color: R_INK, fontWeight: 600, letterSpacing: "0.04em" } }, competition),
                React.createElement("div", { style: { height: 3, width: 90, background: "#E8B84B", margin: "16px auto 56px" } }),
                React.createElement("div", { style: { display: "flex", justifyContent: "center", alignItems: "flex-start", gap: 14 } },
                    teamBlock(crestA, teamA, colA),
                    React.createElement("div", { style: { paddingTop: 40, minWidth: 150, whiteSpace: "nowrap" } },
                        React.createElement("div", { style: { fontFamily: "Bebas Neue, Impact, sans-serif", fontSize: 34, color: R_INK, lineHeight: 1, whiteSpace: "nowrap" } }, fmtScore(scA.goals, scA.twoPt, scA.points, sport)),
                        React.createElement("div", { style: { fontSize: 12, color: R_MUTED, margin: "8px 0" } }, "FULL TIME"),
                        React.createElement("div", { style: { fontFamily: "Bebas Neue, Impact, sans-serif", fontSize: 34, color: R_INK, lineHeight: 1, whiteSpace: "nowrap" } }, fmtScore(scB.goals, scB.twoPt, scB.points, sport))),
                    teamBlock(crestB, teamB, colB)),
                React.createElement("div", { style: { margin: "64px auto 0", width: 460, textAlign: "left", borderTop: `1px solid ${R_LINE}` } }, [
                    ["Date", dateNice],
                    ["Location", venue || "—"],
                    ["Competition", competition || "—"],
                    ["Code", sport === "hurling" ? "Hurling" : "Gaelic Football"],
                ].map(([k, v]) => (React.createElement("div", { key: k, style: { display: "flex", padding: "10px 4px", borderBottom: `1px solid ${R_LINE}`, fontSize: 14 } },
                    React.createElement("span", { style: { width: 130, color: R_MUTED, textTransform: "uppercase", fontSize: 11, letterSpacing: "0.1em", paddingTop: 2 } }, k),
                    React.createElement("span", { style: { fontWeight: 600 } }, v))))))),
        React.createElement(ReportPage, { n: 2, total: TOTAL, title: `${R} Data`, subtitle: subtitle, footer: footer },
            note(`Won over total ${R.toLowerCase()}s taken by each team, split by length and by half.`),
            React.createElement(ReportTable, { rows: puckoutRows, ...tp }),
            heading(`${R} Retention (Full Time)`),
            React.createElement(ReportBars, { max: 100, items: [{ label: `${R}s won`, a: pctNum(rsA.won, rsA.won + rsA.lost), b: pctNum(rsB.won, rsB.won + rsB.lost), aText: pct(rsA.won, rsA.won + rsA.lost), bText: pct(rsB.won, rsB.won + rsB.lost) }], ...tp }),
            heading(`Last 5 ${R}s`),
            React.createElement(RDots, { team: teamA, color: colA, recent: recent("A") }),
            React.createElement(RDots, { team: teamB, color: colB, recent: recent("B") }),
            note(`Green = won, red = lost. ${lens.map((l) => cap(l).charAt(0) + " = " + cap(l)).join(", ")}.`)),
        React.createElement(ReportPage, { n: 3, total: TOTAL, title: "Possession & Productivity", subtitle: subtitle, footer: footer },
            note("Points per 10 possessions = total points ÷ possessions × 10."),
            React.createElement(ReportTable, { rows: possRows, ...tp })),
        React.createElement(ReportPage, { n: 4, total: TOTAL, title: "Score Source", subtitle: subtitle, footer: footer },
            note(sport === "football" ? "Scores shown as goals – 2-pointers – points (total points)." : "Scores shown as goals – points (total points)."),
            React.createElement(ReportTable, { rows: originRows, ...tp })),
        React.createElement(ReportPage, { n: 5, total: TOTAL, title: "Shooting Efficiency", subtitle: subtitle, footer: footer },
            React.createElement(ReportTable, { rows: shootRows, ...tp }),
            heading("Efficiency (Full Time)"),
            React.createElement(ReportBars, { items: effItems, max: 100, ...tp })),
        React.createElement(ReportPage, { n: 6, total: TOTAL, title: "Turnovers", subtitle: subtitle, footer: footer },
            React.createElement(ReportTable, { rows: turnRows, ...tp }),
            heading("Turnovers Won by Third (Full Time)"),
            React.createElement(ReportBars, { items: zoneItems, max: zoneMax, ...tp })),
        React.createElement(ReportPage, { n: 7, total: TOTAL, title: "Fouls", subtitle: subtitle, footer: footer },
            React.createElement(ReportTable, { rows: foulRows, ...tp }),
            heading("Frees Conceded (Full Time)"),
            React.createElement(ReportBars, { items: foulItems, max: foulMax, ...tp })),
        React.createElement(ReportPage, { n: 8, total: TOTAL, title: "Scoring Momentum", subtitle: subtitle, footer: footer },
            React.createElement(ScoringMomentum, { events: events, teamA: teamA, teamB: teamB, uid: "report", light: true }),
            heading("Scoring Summary"),
            React.createElement(MiniTable, { ...tp, rows: [
                    { label: "Longest period without scoring (mm:ss)", a: drought.end > 0 ? fmtClock(drought.a) : "—", b: drought.end > 0 ? fmtClock(drought.b) : "—", hl: true },
                    { label: "First Half", a: h1[0], b: h1[1] },
                    { label: "Second Half", a: h2[0], b: h2[1] },
                    { label: "Full Time", a: hf[0], b: hf[1], hl: true },
                ] }),
            heading("Scoring Log"),
            log.length === 0 ? (note("No scores tagged yet.")) : (React.createElement("table", { style: { width: "100%", borderCollapse: "collapse", fontSize: 10 } },
                React.createElement("thead", null,
                    React.createElement("tr", null, ["#", "Half", "Clock", "Team", "Score", "Origin", "Running (pts)"].map((h) => (React.createElement("th", { key: h, style: { textAlign: "left", padding: "4px 5px", background: "#F3F7F5", borderBottom: `1px solid ${R_LINE}`, color: R_MUTED } }, h))))),
                React.createElement("tbody", null, log.slice(0, LOGMAX).map((r) => (React.createElement("tr", { key: r.i },
                    React.createElement("td", { style: { padding: "3px 5px", borderBottom: "1px solid #EEF2F0" } }, r.i),
                    React.createElement("td", { style: { padding: "3px 5px", borderBottom: "1px solid #EEF2F0" } }, r.half),
                    React.createElement("td", { style: { padding: "3px 5px", borderBottom: "1px solid #EEF2F0" } }, fmtClock(r.clock || 0)),
                    React.createElement("td", { style: { padding: "3px 5px", borderBottom: "1px solid #EEF2F0" } },
                        React.createElement("span", { style: { display: "inline-block", width: 7, height: 7, background: r.col, borderRadius: 2, marginRight: 5 } }),
                        r.team),
                    React.createElement("td", { style: { padding: "3px 5px", borderBottom: "1px solid #EEF2F0" } }, r.type),
                    React.createElement("td", { style: { padding: "3px 5px", borderBottom: "1px solid #EEF2F0" } }, r.origin),
                    React.createElement("td", { style: { padding: "3px 5px", borderBottom: "1px solid #EEF2F0" } }, r.run))))))),
            log.length > LOGMAX && note(`+ ${log.length - LOGMAX} more scores not shown.`))));
}
function ReportView(props) {
    const wrapRef = useRef(null);
    const innerRef = useRef(null);
    const [scale, setScale] = useState(0.45);
    const [innerH, setInnerH] = useState(1200);
    const [printing, setPrinting] = useState(false);
    const [host, setHost] = useState(null);
    const [status, setStatus] = useState(null);
    const [saved, setSaved] = useState(null);
    useEffect(() => {
        const update = () => {
            if (wrapRef.current)
                setScale(wrapRef.current.clientWidth / 794);
            if (innerRef.current)
                setInnerH(innerRef.current.offsetHeight);
        };
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, [props.events.length]);
    useEffect(() => {
        const el = document.createElement("div");
        el.id = "print-host";
        document.body.appendChild(el);
        setHost(el);
        return () => {
            document.body.removeChild(el);
        };
    }, []);
    function downloadPdf() {
        setPrinting(true);
        setTimeout(() => {
            try {
                window.print();
            }
            catch (err) {
                // printing may be blocked in some embedded views
            }
        }, 400);
    }
    async function savePages() {
        const nodes = wrapRef.current ? Array.from(wrapRef.current.querySelectorAll(".report-page")) : [];
        if (!nodes.length)
            return;
        try {
            const res = await nodesToPdf(nodes, "report", (i, n) => setStatus("Rendering page " + (i + 1) + " of " + n + "…"));
            const fileName = `${props.teamA}-vs-${props.teamB}-match-report.pdf`.replace(/\s+/g, "-");
            setSaved({ ...res, fileName });
            setStatus(null);
            if (canAutoDownload()) {
                try {
                    triggerDownload(res.pdfUrl, fileName);
                }
                catch (err) {
                    // the PDF ready window still offers the download
                }
            }
        }
        catch (err) {
            setStatus("Couldn’t build the PDF in this browser (" + (err && err.message ? err.message : "error") + "). Try Print instead.");
            setTimeout(() => setStatus(null), 9000);
        }
    }
    const printCss = `
    #print-host { display: none; }
    @media print {
      @page { size: A4; margin: 0; }
      html, body { background: #fff !important; margin: 0 !important; padding: 0 !important; }
      :root { padding: 0 !important; }
      body > *:not(#print-host) { display: none !important; }
      #print-host { display: block !important; }
      #print-host .report-page { margin: 0 !important; box-shadow: none !important; break-after: page; page-break-after: always; }
      #print-host .report-page:last-child { break-after: auto; page-break-after: auto; }
      * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
  `;
    return (React.createElement("div", null,
        React.createElement("style", null, printCss),
        React.createElement("div", { className: "flex gap-2 mb-1" },
            React.createElement("button", { onClick: savePages, className: "flex-1 rounded-xl py-2.5 font-bold text-sm flex items-center justify-center gap-2", style: { background: GOLD, color: "#12231C" } },
                React.createElement(Download, { size: 15 }),
                " ",
                status || "Download Report as PDF"),
            React.createElement("button", { onClick: downloadPdf, className: "rounded-xl py-2.5 px-4 font-bold text-sm", style: { border: `1px solid ${LINE}`, color: CREAM } }, "Print")),
        React.createElement("div", { className: "text-center mb-3", style: { color: MUTED, fontSize: 11 } }, "Builds an 8-page PDF of the report. Print opens the print window instead."),
        React.createElement("div", { ref: wrapRef, style: { width: "100%", height: innerH * scale, overflow: "hidden", marginBottom: 12 } },
            React.createElement("div", { ref: innerRef, style: { width: 794, transform: `scale(${scale})`, transformOrigin: "top left" } },
                React.createElement(ReportPages, { ...props }))),
        printing && host && window.ReactDOM && window.ReactDOM.createPortal(React.createElement(ReportPages, { ...props }), host),
        saved && React.createElement(SavedOverlay, { saved: saved, onClose: () => setSaved(null) })));
}
function labelForEvent(e, restartLabel) {
    if (e.type === "restart")
        return `${e.length.charAt(0).toUpperCase() + e.length.slice(1)} ${restartLabel} ${e.outcome === "won" ? "Won" : "Lost"}`;
    if (e.type === "turnover") {
        const zoneMap = { defensive: "Defensive 3rd", middle: "Middle 3rd", attacking: "Attacking 3rd" };
        return e.zone ? `Turnover Won · ${zoneMap[e.zone]}` : "Turnover Won";
    }
    if (e.type === "progression")
        return e.kind === "attack" ? "Attack" : "Possession";
    if (e.type === "delivery")
        return e.kind === "retained" ? "Delivery Retained" : "Delivery";
    if (e.type === "shot") {
        const outcomes = SHOT_OUTCOMES[e.sport];
        const found = outcomes.find((o) => o.key === e.outcome);
        let label = found ? found.label : e.outcome;
        if (e.shotType)
            label += ` (${e.shotType === "play" ? "Play" : "Placed"})`;
        if (e.origin) {
            const map = { ownRestart: `Own ${restartLabel}`, oppRestart: `Opp. ${restartLabel}`, turnover: "Turnover", throwIn: "Throw-in" };
            label += ` · ${map[e.origin]}`;
        }
        return label;
    }
    if (e.type === "foul")
        return e.scoreable ? "Foul Conceded · Scoreable" : "Foul Conceded";
    return "";
}
function TagLog({ events, teamA, teamB, restartLabel }) {
    const [filter, setFilter] = useState("all");
    const list = events.filter((e) => filter === "all" || e.half === filter);
    const groups = [1, 2].map((h) => ({ h, items: list.filter((e) => e.half === h) })).filter((gr) => gr.items.length > 0);
    return (React.createElement("div", null,
        React.createElement("div", { className: "flex gap-2 mb-3" }, [
            ["all", `All (${events.length})`],
            [1, `1st half (${events.filter((e) => e.half === 1).length})`],
            [2, `2nd half (${events.filter((e) => e.half === 2).length})`],
        ].map(([k, label]) => (React.createElement("button", { key: String(k), onClick: () => setFilter(k), className: "flex-1 rounded-lg py-1.5 text-xs font-bold", style: {
                background: filter === k ? PITCH_LIGHT : "transparent",
                color: filter === k ? GOLD : MUTED,
                border: `1px solid ${filter === k ? GOLD : LINE}`,
            } }, label)))),
        list.length === 0 && (React.createElement("div", { className: "text-center py-8", style: { color: "#6E9584", fontSize: 13 } }, "No tags to show.")),
        groups.map((gr) => (React.createElement("div", { key: gr.h, className: "rounded-2xl overflow-hidden mb-3", style: { background: "rgba(11,46,35,0.55)", border: `1px solid ${LINE}` } },
            React.createElement("div", { className: "text-center font-bold uppercase py-1.5", style: { background: PITCH_LIGHT, color: GOLD, fontSize: 11, letterSpacing: "0.12em" } }, gr.h === 1 ? "First Half" : "Second Half"),
            gr.items.map((e) => (React.createElement("div", { key: e.id, className: "flex items-center gap-2 px-3 py-2 text-sm", style: { borderBottom: `1px solid ${LINE}` } },
                React.createElement("span", { className: "tabular-nums shrink-0", style: { color: "#6E9584", width: 46 } }, fmtClock(e.clock || 0)),
                React.createElement("span", { className: "shrink-0 truncate font-bold", style: { color: e.team === "A" ? TEAM_A : TEAM_B, maxWidth: "6rem" } }, e.team === "A" ? teamA : teamB),
                React.createElement("span", { className: "flex-1 text-right", style: { color: CREAM } }, labelForEvent(e, restartLabel))))))))));
}
function GAATaggerApp({ user, onLogout }) {
    var _a;
    const [screen, setScreen] = useState("home");
    const [sport, setSport] = useState("football");
    const [teamA, setTeamA] = useState("");
    const [teamB, setTeamB] = useState("");
    const [competition, setCompetition] = useState("");
    const [matchDate, setMatchDate] = useState("");
    const [venue, setVenue] = useState("");
    const [half, setHalf] = useState(1);
    const [events, setEvents] = useState([]);
    const [timers, setTimers] = useState({ 1: 0, 2: 0 });
    const [running, setRunning] = useState(false);
    const [phase, setPhase] = useState("pre");
    const [completedAt, setCompletedAt] = useState(null);
    const [homeTab, setHomeTab] = useState("new");
    const [histFilter, setHistFilter] = useState("all");
    const [statsFrom, setStatsFrom] = useState("tag");
    const [statsTab, setStatsTab] = useState("full");
    const [confirmReset, setConfirmReset] = useState(false);
    const intervalRef = useRef(null);
    const [lengthA, setLengthA] = useState("long");
    const [lengthB, setLengthB] = useState("long");
    const [shotTypeA, setShotTypeA] = useState("play");
    const [shotTypeB, setShotTypeB] = useState("play");
    const [pendingScore, setPendingScore] = useState(null);
    const [pendingTurnover, setPendingTurnover] = useState(null);
    const [pendingFoul, setPendingFoul] = useState(null);
    const [reportHtml, setReportHtml] = useState(null);
    const [copyStatus, setCopyStatus] = useState(null);
    const [reportView, setReportView] = useState("preview");
    const [colourA, setColourA] = useState(null);
    const [colourB, setColourB] = useState(null);
    const [crestA, setCrestA] = useState(null);
    const [crestB, setCrestB] = useState(null);
    const [gameId, setGameId] = useState(null);
    const [savedGames, setSavedGames] = useState([]);
    const [savedAt, setSavedAt] = useState(null);
    const [saveFailed, setSaveFailed] = useState(false);
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    const [cloudState, setCloudState] = useState("idle");
    const [syncState, setSyncState] = useState("idle");
    const [syncMsg, setSyncMsg] = useState("");
    const cloudSigRef = useRef("");
    const cloudBusyRef = useRef(false);
    const snapRef = useRef(null);
    const loadedPhaseRef = useRef(null);
    TEAM_A = (TEAM_COLOURS.find((x) => x.key === colourA) || { hex: DEFAULT_TEAM_A }).hex;
    TEAM_B = (TEAM_COLOURS.find((x) => x.key === colourB) || { hex: DEFAULT_TEAM_B }).hex;
    useEffect(() => {
        if (running) {
            intervalRef.current = setInterval(() => {
                setTimers((t) => ({ ...t, [half]: t[half] + 1 }));
            }, 1000);
        }
        return () => clearInterval(intervalRef.current);
    }, [running, half]);
    snapRef.current = { gameId, sport, teamA, teamB, competition, matchDate, venue, half, events, timers, colourA, colourB, crestA, crestB, lengthA, lengthB, phase, completedAt };
    function saveNow() {
        const snap = snapRef.current;
        if (!snap || !snap.gameId || (snap.events.length === 0 && snap.phase !== "done"))
            return;
        const games = readGames().filter((g) => g.id !== snap.gameId);
        games.unshift({ id: snap.gameId, savedAt: Date.now(), state: snap });
        if (user)
            lsSet(gamesKey + ":hidden", JSON.stringify(readHidden().filter((x) => x !== snap.gameId)));
        const ok = writeGames(games.slice(0, 25));
        setSaveFailed(!ok);
        if (ok)
            setSavedAt(Date.now());
    }
    async function pushCloud(force) {
        if (!user || !sb || cloudBusyRef.current)
            return;
        const snap = snapRef.current;
        if (!snap || !snap.gameId || (snap.events.length === 0 && snap.phase !== "done"))
            return;
        const sig = JSON.stringify(snap);
        if (!force && sig === cloudSigRef.current)
            return;
        cloudBusyRef.current = true;
        setCloudState("saving");
        const ok = await cloudSave(user.id, snap, Date.now());
        cloudBusyRef.current = false;
        if (ok)
            cloudSigRef.current = sig;
        setCloudState(ok ? "saved" : navigator.onLine === false ? "offline" : "error");
    }
    useEffect(() => {
        setSavedGames(user ? visibleGames() : readGames());
        if (screen !== "home" || !user || !sb)
            return undefined;
        let cancelled = false;
        setSyncState("syncing");
        syncGames(user.id).then((merged) => {
            if (cancelled)
                return;
            if (merged) {
                setSavedGames(merged);
                setSyncState("ok");
            }
            else {
                setSyncState("offline");
            }
        });
        return () => {
            cancelled = true;
        };
    }, [screen, user && user.id]);
    useEffect(() => {
        if (screen === "home")
            return undefined;
        const id = setInterval(saveNow, 5000);
        return () => clearInterval(id);
    }, [screen]);
    useEffect(() => {
        if (!user || !sb)
            return undefined;
        const id = setInterval(() => pushCloud(false), 15000);
        const onOnline = () => pushCloud(false);
        window.addEventListener("online", onOnline);
        return () => {
            clearInterval(id);
            window.removeEventListener("online", onOnline);
        };
    }, [user && user.id]);
    useEffect(() => {
        if (user && screen !== "home")
            pushCloud(false);
    }, [screen]);
    useEffect(() => {
        if (events.length > 0)
            saveNow();
        if (!user || events.length === 0)
            return undefined;
        const t = setTimeout(() => pushCloud(false), 4000);
        return () => clearTimeout(t);
    }, [events]);
    useEffect(() => {
        const onHide = () => {
            if (document.visibilityState === "hidden") {
                saveNow();
                pushCloud(false);
            }
        };
        window.addEventListener("pagehide", saveNow);
        document.addEventListener("visibilitychange", onHide);
        return () => {
            window.removeEventListener("pagehide", saveNow);
            document.removeEventListener("visibilitychange", onHide);
        };
    }, []);
    function loadGame(g, target, tab, from) {
        const st = g.state;
        setGameId(g.id);
        setSport(st.sport || "football");
        setTeamA(st.teamA || "");
        setTeamB(st.teamB || "");
        setCompetition(st.competition || "");
        setMatchDate(st.matchDate || "");
        setVenue(st.venue || "");
        setHalf(st.half || 1);
        setEvents(st.events || []);
        setTimers(st.timers || { 1: 0, 2: 0 });
        setColourA(st.colourA || null);
        setColourB(st.colourB || null);
        setCrestA(st.crestA || null);
        setCrestB(st.crestB || null);
        setLengthA(st.lengthA || "long");
        setLengthB(st.lengthB || "long");
        setRunning(false);
        loadedPhaseRef.current = derivePhase(st);
        setPhase(derivePhase(st));
        setCompletedAt(st.completedAt || null);
        setPendingScore(null);
        setPendingTurnover(null);
        setPendingFoul(null);
        setStatsTab(tab || "full");
        setStatsFrom(from || "tag");
        setSavedAt(g.savedAt);
        setScreen(target);
    }
    async function deleteGame(id) {
        writeGames(readGames().filter((g) => g.id !== id));
        setSavedGames((prev) => prev.filter((g) => g.id !== id));
        setConfirmDeleteId(null);
        if (user && sb) {
            const ok = await cloudDelete(id);
            if (!ok) {
                setSyncMsg("Couldn’t delete that game from your account. Check your connection and try again.");
                setTimeout(() => setSyncMsg(""), 6000);
                syncGames(user.id).then((m) => m && setSavedGames(m));
            }
        }
    }
    async function handleLogout() {
        await pushCloud(true);
        onLogout();
    }
    const restartLabel = sport === "hurling" ? "Puckout" : "Kickout";
    function pushEvent(evt) {
        setEvents((ev) => [...ev, { id: Date.now() + Math.random(), half, clock: timers[half], sport, ...evt }]);
    }
    function resetShotType(team) {
        if (team === "A")
            setShotTypeA("play");
        else
            setShotTypeB("play");
    }
    function makeHandlers(team) {
        return {
            onRestart: (length, outcome) => pushEvent({ type: "restart", team, length, outcome }),
            onTurnover: () => setPendingTurnover({ team }),
            onDelivery: (kind) => pushEvent({ type: "delivery", team, kind }),
            onProgression: (kind) => pushEvent({ type: "progression", team, kind }),
            onShot: (outcome, shotType) => {
                if (SCORING_OUTCOMES.includes(outcome)) {
                    setPendingScore({ team, outcome, shotType });
                }
                else {
                    pushEvent({ type: "shot", team, outcome, shotType });
                    resetShotType(team);
                }
            },
            onFoul: () => setPendingFoul({ team }),
        };
    }
    function resolveOrigin(origin) {
        if (!pendingScore)
            return;
        pushEvent({ type: "shot", team: pendingScore.team, outcome: pendingScore.outcome, shotType: pendingScore.shotType, origin });
        resetShotType(pendingScore.team);
        setPendingScore(null);
    }
    function resolveTurnover(zone) {
        if (!pendingTurnover)
            return;
        pushEvent({ type: "turnover", team: pendingTurnover.team, zone });
        setPendingTurnover(null);
    }
    function resolveFoul(scoreable) {
        if (!pendingFoul)
            return;
        pushEvent({ type: "foul", team: pendingFoul.team, scoreable });
        setPendingFoul(null);
    }
    function skipOrigin() {
        if (!pendingScore)
            return;
        pushEvent({ type: "shot", team: pendingScore.team, outcome: pendingScore.outcome, shotType: pendingScore.shotType });
        resetShotType(pendingScore.team);
        setPendingScore(null);
    }
    function undoLast() {
        setEvents((ev) => ev.slice(0, -1));
    }
    function startHalf(h) {
        setHalf(h);
        setPhase(h === 1 ? "h1" : "h2");
        setRunning(true);
    }
    function endHalf(h) {
        setRunning(false);
        setPhase(h === 1 ? "h1end" : "h2end");
    }
    function completeGame() {
        setRunning(false);
        setCompletedAt(Date.now());
        setPhase("done");
    }
    function reopenGame() {
        setCompletedAt(null);
        setPhase("h2end");
    }
    // Keep the game saved whenever the match moves on (start, half time, full time, complete).
    useEffect(() => {
        const fromLoad = loadedPhaseRef.current === phase;
        loadedPhaseRef.current = null;
        if (!gameId || fromLoad)
            return; // opening a saved game must not re-stamp it as just saved
        saveNow();
        pushCloud(phase === "done");
    }, [phase]);
    function leaveToHistory() {
        saveNow();
        pushCloud(false);
        newMatch("history");
    }
    function startTagging() {
        if (!teamA.trim() || !teamB.trim())
            return;
        if (!gameId)
            setGameId(Date.now().toString(36));
        setScreen("tag");
    }
    function newMatch(tab) {
        setEvents([]);
        setTimers({ 1: 0, 2: 0 });
        setRunning(false);
        setHalf(1);
        setTeamA("");
        setTeamB("");
        setCompetition("");
        setMatchDate("");
        setVenue("");
        setConfirmReset(false);
        setPendingScore(null);
        setPendingTurnover(null);
        setPendingFoul(null);
        setColourA(null);
        setColourB(null);
        setCrestA(null);
        setCrestB(null);
        setGameId(null);
        setSavedAt(null);
        setReportHtml(null);
        setPhase("pre");
        setCompletedAt(null);
        setStatsFrom("tag");
        setHomeTab(tab === "history" ? "history" : "new");
        setScreen("home");
    }
    const fullSummary = summarize(events, "all");
    const scoreA = scoreFor(fullSummary.A, sport);
    const scoreB = scoreFor(fullSummary.B, sport);
    const shell = {
        minHeight: "100vh",
        background: `radial-gradient(1200px 600px at 50% -10%, ${PITCH_LIGHT}, ${PITCH} 60%, ${INK})`,
        fontFamily: "Inter, sans-serif",
        color: CREAM,
    };
    const matchMeta = [competition, venue, matchDate].filter(Boolean).join(" · ");
    // ---------------- HOME ----------------
    if (screen === "home") {
        return (React.createElement("div", { style: shell, className: "flex items-center justify-center p-6" },
            React.createElement("style", null, fontImport),
            React.createElement("div", { className: "w-full max-w-md rounded-3xl p-8", style: { background: "rgba(11,46,35,0.55)", border: `1px solid ${LINE}` } },
                user ? (React.createElement("div", { className: "flex items-center justify-between gap-3 mb-5 rounded-xl px-3 py-2", style: { background: PITCH_LIGHT, border: `1px solid ${LINE}` } },
                    React.createElement("div", { className: "min-w-0" },
                        React.createElement("div", { style: { color: MUTED, fontSize: 10, letterSpacing: "0.1em" }, className: "uppercase" }, "Signed in"),
                        React.createElement("div", { className: "truncate", style: { fontSize: 12, fontWeight: 600 } }, user.email)),
                    React.createElement("button", { onClick: handleLogout, className: "rounded-lg px-3 py-1.5 text-xs font-bold shrink-0", style: { border: `1px solid ${GOLD}`, color: GOLD } }, "Log out"))) : (React.createElement("div", { className: "text-center mb-4", style: { color: "#6E9584", fontSize: 10 } }, "Account login isn\u2019t switched on yet, games save on this device only.")),
                React.createElement("div", { className: "flex gap-2 mb-6" }, [
                    ["new", "New Game"],
                    ["history", `History${savedGames.length ? ` (${savedGames.length})` : ""}`],
                ].map(([k, label]) => (React.createElement("button", { key: k, onClick: () => setHomeTab(k), className: "flex-1 rounded-xl py-2.5 text-sm font-bold", style: {
                        background: homeTab === k ? GOLD : "transparent",
                        color: homeTab === k ? "#12231C" : CREAM,
                        border: `1px solid ${homeTab === k ? GOLD : LINE}`,
                    } }, label)))),
                homeTab === "new" && (React.createElement(React.Fragment, null,
                    React.createElement("div", { className: "text-center mb-1 text-sm uppercase", style: { color: GOLD, letterSpacing: "0.3em" } }, "Live Match Tagger"),
                    React.createElement("h1", { className: "text-center mb-7 text-5xl", style: { fontFamily: "Bebas Neue", letterSpacing: "0.03em", color: CREAM } }, "Throw-In"),
                    React.createElement("label", { className: "block text-xs uppercase tracking-wide mb-1.5", style: { color: MUTED } }, "Home Team"),
                    React.createElement("input", { value: teamA, onChange: (e) => setTeamA(e.target.value), placeholder: "e.g. Urhan", className: "w-full mb-4 rounded-xl px-4 py-3 text-lg font-semibold outline-none", style: { background: PITCH_LIGHT, color: CREAM, border: `1px solid ${TEAM_A}77` } }),
                    React.createElement(ColourPicker, { value: colourA, onChange: setColourA, takenKey: colourB }),
                    React.createElement(CrestUpload, { value: crestA, onChange: setCrestA, teamName: teamA }),
                    React.createElement("label", { className: "block text-xs uppercase tracking-wide mb-1.5", style: { color: MUTED } }, "Away Team"),
                    React.createElement("input", { value: teamB, onChange: (e) => setTeamB(e.target.value), placeholder: "e.g. St Mary's", className: "w-full mb-2 rounded-xl px-4 py-3 text-lg font-semibold outline-none", style: { background: PITCH_LIGHT, color: CREAM, border: `1px solid ${TEAM_B}77` } }),
                    React.createElement(ColourPicker, { value: colourB, onChange: setColourB, takenKey: colourA }),
                    React.createElement(CrestUpload, { value: crestB, onChange: setCrestB, teamName: teamB }),
                    React.createElement("label", { className: "block text-xs uppercase tracking-wide mb-1.5", style: { color: MUTED } }, "Competition"),
                    React.createElement("input", { value: competition, onChange: (e) => setCompetition(e.target.value), placeholder: "e.g. County Championship R1", className: "w-full mb-4 rounded-xl px-4 py-3 text-base font-medium outline-none", style: { background: PITCH_LIGHT, color: CREAM, border: `1px solid ${LINE}` } }),
                    React.createElement("div", { className: "grid grid-cols-2 gap-3 mb-4" },
                        React.createElement("div", null,
                            React.createElement("label", { className: "flex items-center gap-1 text-xs uppercase tracking-wide mb-1.5", style: { color: MUTED } },
                                React.createElement(Calendar, { size: 12 }),
                                " Date"),
                            React.createElement("input", { type: "date", value: matchDate, onChange: (e) => setMatchDate(e.target.value), className: "w-full rounded-xl px-3 py-3 text-sm font-medium outline-none", style: { background: PITCH_LIGHT, color: CREAM, border: `1px solid ${LINE}` } })),
                        React.createElement("div", null,
                            React.createElement("label", { className: "flex items-center gap-1 text-xs uppercase tracking-wide mb-1.5", style: { color: MUTED } },
                                React.createElement(MapPin, { size: 12 }),
                                " Venue"),
                            React.createElement("input", { value: venue, onChange: (e) => setVenue(e.target.value), placeholder: "Location", className: "w-full rounded-xl px-3 py-3 text-sm font-medium outline-none", style: { background: PITCH_LIGHT, color: CREAM, border: `1px solid ${LINE}` } }))),
                    React.createElement("label", { className: "block text-xs uppercase tracking-wide mb-1.5", style: { color: MUTED } }, "Code"),
                    React.createElement("div", { className: "grid grid-cols-2 gap-2 mb-8" }, ["football", "hurling"].map((s) => (React.createElement("button", { key: s, onClick: () => setSport(s), className: "rounded-xl py-3 font-bold capitalize transition-colors", style: {
                            background: sport === s ? GOLD : PITCH_LIGHT,
                            color: sport === s ? "#12231C" : CREAM,
                            border: `1px solid ${sport === s ? GOLD : LINE}`,
                        } }, s)))),
                    React.createElement("button", { onClick: startTagging, disabled: !teamA.trim() || !teamB.trim(), className: "w-full rounded-xl py-4 font-bold text-lg tracking-wide disabled:opacity-40", style: { background: WON, color: "#0B2E23" } }, "Start Tagging"))),
                homeTab === "history" && (() => {
                    const isDone = (g) => g.state.phase === "done";
                    const nDone = savedGames.filter(isDone).length;
                    const shown = savedGames.filter((g) => (histFilter === "done" ? isDone(g) : histFilter === "live" ? !isDone(g) : true));
                    const quick = (g, tab, label) => (React.createElement("button", { key: tab, onClick: () => loadGame(g, "stats", tab, "history"), className: "flex-1 rounded-lg py-1.5 text-xs font-bold", style: { background: BLUE, color: "#12231C" } }, label));
                    return (React.createElement("div", null,
                        React.createElement("div", { className: "text-center uppercase", style: { color: GOLD, fontSize: 11, letterSpacing: "0.15em" } }, "Match History"),
                        React.createElement("div", { className: "text-center mb-3 mt-1", style: { fontSize: 10, color: user && syncState === "offline" ? LOST : "#6E9584" } }, !user
                            ? "Saved on this device only."
                            : syncState === "syncing"
                                ? "Syncing with your account…"
                                : syncState === "offline"
                                    ? "Can’t reach your account right now. Showing games saved on this device."
                                    : "Everything on your account, on any device."),
                        syncMsg && (React.createElement("div", { className: "text-center mb-3", style: { fontSize: 11, color: LOST } }, syncMsg)),
                        React.createElement("div", { className: "flex gap-2 mb-4" }, [
                            ["all", `All (${savedGames.length})`],
                            ["done", `Completed (${nDone})`],
                            ["live", `In progress (${savedGames.length - nDone})`],
                        ].map(([k, label]) => (React.createElement("button", { key: k, onClick: () => setHistFilter(k), className: "flex-1 rounded-lg py-1.5 text-xs font-bold", style: {
                                background: histFilter === k ? PITCH_LIGHT : "transparent",
                                color: histFilter === k ? GOLD : MUTED,
                                border: `1px solid ${histFilter === k ? GOLD : LINE}`,
                            } }, label)))),
                        shown.length === 0 && (React.createElement("div", { className: "text-center py-8", style: { color: "#6E9584", fontSize: 13 } }, savedGames.length === 0 ? "No games yet. Tag your first game and it will appear here." : "No games in this view.")),
                        shown.map((g) => (React.createElement("div", { key: g.id, className: "rounded-xl p-3 mb-3", style: { background: PITCH_LIGHT, border: `1px solid ${LINE}` } },
                            React.createElement("div", { className: "flex items-start justify-between gap-2" },
                                React.createElement("div", { className: "font-bold text-sm min-w-0 truncate" },
                                    g.state.teamA,
                                    " vs ",
                                    g.state.teamB),
                                React.createElement("span", { className: "shrink-0 rounded-full px-2 py-0.5 font-bold", style: { fontSize: 10, background: isDone(g) ? `${WON}33` : `${GOLD}33`, color: isDone(g) ? WON : GOLD } }, isDone(g) ? "Completed" : "In progress")),
                            React.createElement("div", { style: { color: MUTED, fontSize: 11 } }, [g.state.competition, g.state.venue, g.state.matchDate, g.state.sport === "hurling" ? "Hurling" : "Football"].filter(Boolean).join(" · ")),
                            React.createElement("div", { style: { color: GOLD, fontSize: 12 } },
                                gameSummary(g),
                                " \u00B7 ",
                                (g.state.events || []).length,
                                " tags"),
                            React.createElement("div", { style: { color: "#6E9584", fontSize: 10 } },
                                isDone(g) && g.state.completedAt ? "Completed " : "Saved ",
                                new Date(isDone(g) && g.state.completedAt ? g.state.completedAt : g.savedAt).toLocaleString([], { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })),
                            confirmDeleteId === g.id ? (React.createElement("div", { className: "flex gap-2 mt-2 items-center" },
                                React.createElement("span", { className: "text-xs flex-1" }, "Delete this game for good?"),
                                React.createElement("button", { onClick: () => deleteGame(g.id), className: "rounded-lg px-3 py-1.5 text-xs font-bold", style: { background: LOST, color: CREAM } }, "Delete"),
                                React.createElement("button", { onClick: () => setConfirmDeleteId(null), className: "rounded-lg px-3 py-1.5 text-xs font-bold", style: { border: `1px solid ${LINE}` } }, "Cancel"))) : (React.createElement(React.Fragment, null,
                                React.createElement("div", { className: "flex gap-2 mt-3" },
                                    quick(g, "full", "Stats"),
                                    quick(g, "dashboard", "Dashboard"),
                                    quick(g, "report", "Report"),
                                    quick(g, "tags", "Tags")),
                                React.createElement("div", { className: "flex gap-2 mt-2" },
                                    React.createElement("button", { onClick: () => loadGame(g, "tag"), className: "flex-1 rounded-lg py-1.5 text-xs font-bold", style: isDone(g) ? { border: `1px solid ${LINE}`, color: CREAM } : { background: WON, color: "#0B2E23" } }, isDone(g) ? "Open Tagging" : "Resume Tagging"),
                                    React.createElement("button", { onClick: () => setConfirmDeleteId(g.id), className: "rounded-lg px-3 py-1.5 text-xs font-bold", style: { border: `1px solid ${LOST}`, color: LOST } }, "Delete")))))))));
                })())));
    }
    // ---------------- TAG SCREEN ----------------
    if (screen === "tag") {
        const recent = events.slice(-6).reverse();
        const handlersA = makeHandlers("A");
        const handlersB = makeHandlers("B");
        return (React.createElement("div", { style: shell, className: "p-3 pb-8" },
            React.createElement("style", null, fontImport),
            React.createElement("div", { className: "rounded-2xl px-4 py-3 mb-1 grid grid-cols-3 items-center", style: { background: INK, border: `1px solid ${LINE}` } },
                React.createElement("div", { className: "text-left" },
                    React.createElement("div", { className: "text-xs uppercase truncate", style: { color: TEAM_A } }, teamA),
                    React.createElement("div", { className: "font-bold", style: { fontFamily: "Bebas Neue", fontSize: sport === "football" ? "22px" : "30px" } }, fmtScore(scoreA.goals, scoreA.twoPt, scoreA.points, sport))),
                React.createElement("div", { className: "text-center" },
                    React.createElement("div", { className: "uppercase tracking-widest mb-1", style: { color: MUTED, fontSize: "10px" } },
                        sport,
                        " \u00B7 ",
                        PHASE_LABELS[phase],
                        running ? "" : phase === "h1" || phase === "h2" ? " · paused" : ""),
                    React.createElement("div", { className: "text-2xl font-bold tabular-nums", style: { fontFamily: "Bebas Neue", letterSpacing: "0.05em", color: GOLD } }, fmtClock(timers[half])),
                    (phase === "h1" || phase === "h2") && !running && (React.createElement("div", { className: "flex gap-1 justify-center mt-1" },
                        React.createElement("button", { onClick: () => setTimers((t) => ({ ...t, [half]: 0 })), title: "Reset this half's clock", className: "rounded-lg p-1.5", style: { background: PITCH_LIGHT } },
                            React.createElement(RotateCcw, { size: 14 }))))),
                React.createElement("div", { className: "text-right" },
                    React.createElement("div", { className: "text-xs uppercase truncate", style: { color: TEAM_B } }, teamB),
                    React.createElement("div", { className: "font-bold", style: { fontFamily: "Bebas Neue", fontSize: sport === "football" ? "22px" : "30px" } }, fmtScore(scoreB.goals, scoreB.twoPt, scoreB.points, sport)))),
            matchMeta && (React.createElement("div", { className: "text-center mb-3", style: { color: MUTED, fontSize: "11px" } }, matchMeta)),
            !matchMeta && React.createElement("div", { className: "mb-3" }),
            React.createElement("div", { className: "text-center mb-2", style: { fontSize: 10, color: saveFailed ? LOST : "#6E9584", marginTop: -8 } },
                saveFailed
                    ? "Autosave isn’t available in this browser"
                    : savedAt
                        ? `Autosaved ${new Date(savedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}`
                        : "Autosave starts with your first tag",
                user && savedAt && !saveFailed
                    ? cloudState === "saving"
                        ? " · Saving to your account…"
                        : cloudState === "saved"
                            ? " · Saved to your account"
                            : cloudState === "offline"
                                ? " · Offline, will save to your account when back online"
                                : cloudState === "error"
                                    ? " · Account save failed, retrying"
                                    : ""
                    : ""),
            phase === "done" ? (React.createElement("div", { className: "rounded-xl p-3 mb-3 text-center", style: { background: `${WON}22`, border: `1px solid ${WON}` } },
                React.createElement("div", { className: "font-bold", style: { color: WON } }, "\u2713 Game completed and saved"),
                React.createElement("div", { style: { fontSize: 11, color: MUTED } }, user
                    ? cloudState === "saving"
                        ? "Saving to your account…"
                        : cloudState === "saved"
                            ? "Saved to your account. Find it under History."
                            : cloudState === "error" || cloudState === "offline"
                                ? "Saved on this device. It will save to your account when you’re back online."
                                : "Saved. Find it under History."
                    : "Saved on this device. Find it under History."),
                React.createElement("div", { className: "flex gap-2 mt-3" },
                    React.createElement("button", { onClick: () => { setStatsFrom("tag"); setScreen("stats"); }, className: "flex-1 rounded-lg py-2 text-sm font-bold", style: { background: BLUE, color: "#12231C" } }, "View Stats"),
                    React.createElement("button", { onClick: leaveToHistory, className: "flex-1 rounded-lg py-2 text-sm font-bold", style: { background: GOLD, color: "#12231C" } }, "History"),
                    React.createElement("button", { onClick: reopenGame, className: "rounded-lg py-2 px-3 text-sm font-bold", style: { border: `1px solid ${LINE}`, color: CREAM } }, "Reopen")))) : (React.createElement("div", { className: "mb-3" },
                React.createElement("div", { className: "flex gap-2 mb-2" },
                    phase === "pre" && (React.createElement("button", { onClick: () => startHalf(1), className: "flex-1 rounded-xl py-3 font-bold text-sm flex items-center justify-center gap-1.5", style: { background: WON, color: "#0B2E23" } },
                        React.createElement(Play, { size: 15 }),
                        " Start 1st half")),
                    (phase === "h1" || phase === "h2") && (React.createElement(React.Fragment, null,
                        React.createElement("button", { onClick: () => setRunning((r) => !r), className: "flex-1 rounded-xl py-3 font-bold text-sm flex items-center justify-center gap-1.5", style: running ? { border: `1px solid ${GOLD}`, color: GOLD } : { background: WON, color: "#0B2E23" } }, running ? (React.createElement(React.Fragment, null,
                            React.createElement(Pause, { size: 15 }),
                            " Pause")) : (React.createElement(React.Fragment, null,
                            React.createElement(Play, { size: 15 }),
                            " Resume"))),
                        React.createElement("button", { onClick: () => endHalf(phase === "h1" ? 1 : 2), className: "flex-1 rounded-xl py-3 font-bold text-sm", style: { border: `1px solid ${LOST}`, color: LOST } },
                            "End ",
                            phase === "h1" ? "1st" : "2nd",
                            " half"))),
                    phase === "h1end" && (React.createElement("button", { onClick: () => startHalf(2), className: "flex-1 rounded-xl py-3 font-bold text-sm flex items-center justify-center gap-1.5", style: { background: WON, color: "#0B2E23" } },
                        React.createElement(Play, { size: 15 }),
                        " Start 2nd half")),
                    phase === "h2end" && (React.createElement("button", { onClick: completeGame, className: "flex-1 rounded-xl py-3 font-bold text-sm", style: { background: GOLD, color: "#12231C" } }, "\u2713 Save game & mark complete"))),
                phase === "pre" && (React.createElement("div", { className: "text-center mb-2", style: { fontSize: 10, color: "#6E9584" } }, "Press Start 1st half to run the match clock. You can tag at any time.")),
                React.createElement("div", { className: "flex gap-2" },
                    React.createElement("button", { onClick: undoLast, disabled: events.length === 0, className: "flex-1 rounded-xl py-2 px-3 text-sm font-bold flex items-center justify-center gap-1 disabled:opacity-30", style: { border: `1px solid ${LOST}`, color: LOST } },
                        React.createElement(Undo2, { size: 15 }),
                        " Undo"),
                    React.createElement("button", { onClick: () => { setStatsFrom("tag"); setScreen("stats"); }, className: "flex-1 rounded-xl py-2 px-3 text-sm font-bold flex items-center justify-center gap-1", style: { background: BLUE, color: "#12231C" } },
                        React.createElement(BarChart3, { size: 15 }),
                        " Stats")))),
            React.createElement("div", { style: phase === "done" ? { opacity: 0.4, pointerEvents: "none" } : undefined },
                React.createElement(TeamPanel, { name: teamA, color: TEAM_A, sport: sport, restartLabel: restartLabel, restartLength: lengthA, setRestartLength: setLengthA, shotType: shotTypeA, setShotType: setShotTypeA, ...handlersA }),
                React.createElement(TeamPanel, { name: teamB, color: TEAM_B, sport: sport, restartLabel: restartLabel, restartLength: lengthB, setRestartLength: setLengthB, shotType: shotTypeB, setShotType: setShotTypeB, ...handlersB })),
            React.createElement("div", { className: "rounded-2xl p-3", style: { background: "rgba(11,46,35,0.55)", border: `1px solid ${LINE}` } },
                React.createElement("div", { className: "uppercase tracking-widest mb-2", style: { color: MUTED, fontSize: "10px" } }, "Recent Tags"),
                recent.length === 0 && (React.createElement("div", { className: "text-sm", style: { color: "#6E9584" } }, "No events tagged yet \u2014 tap a stat above to begin.")),
                React.createElement("div", { className: "space-y-1" }, recent.map((e) => (React.createElement("div", { key: e.id, className: "flex justify-between text-sm gap-2" },
                    React.createElement("span", { className: "truncate", style: { color: e.team === "A" ? TEAM_A : TEAM_B, maxWidth: "5.5rem" } }, e.team === "A" ? teamA : teamB),
                    React.createElement("span", { className: "truncate flex-1 text-center", style: { color: CREAM } }, labelForEvent(e, restartLabel)),
                    React.createElement("span", { style: { color: "#6E9584" } },
                        "H",
                        e.half,
                        " \u00B7 ",
                        fmtClock(e.clock))))))),
            pendingFoul && (React.createElement("div", { className: "fixed inset-0 flex items-center justify-center p-6 z-50", style: { background: "rgba(0,0,0,0.6)" } },
                React.createElement("div", { className: "w-full max-w-sm rounded-2xl p-5", style: { background: PITCH_LIGHT, border: `1px solid ${GOLD}` } },
                    React.createElement("div", { className: "text-center mb-1", style: { color: MUTED, fontSize: "11px" } }, pendingFoul.team === "A" ? teamA : teamB),
                    React.createElement("div", { className: "text-center font-bold mb-4", style: { fontFamily: "Bebas Neue", fontSize: "26px", color: GOLD, letterSpacing: "0.03em" } }, "Free Conceded \u2014 Scoreable?"),
                    React.createElement("div", { className: "grid grid-cols-1 gap-2" },
                        React.createElement("button", { onClick: () => resolveFoul(true), className: "flex items-center justify-center gap-1.5 rounded-lg py-3 px-1 font-bold text-sm active:scale-95 transition-transform", style: { background: LOST, color: "#12231C" } },
                            React.createElement(Ban, { size: 14 }),
                            "Scoreable"),
                        React.createElement("button", { onClick: () => resolveFoul(false), className: "flex items-center justify-center gap-1.5 rounded-lg py-3 px-1 font-bold text-sm active:scale-95 transition-transform", style: { background: "#C9C2AD", color: "#12231C" } },
                            React.createElement(Ban, { size: 14 }),
                            "Not Scoreable"))))),
            pendingTurnover && (React.createElement("div", { className: "fixed inset-0 flex items-center justify-center p-6 z-50", style: { background: "rgba(0,0,0,0.6)" } },
                React.createElement("div", { className: "w-full max-w-sm rounded-2xl p-5", style: { background: PITCH_LIGHT, border: `1px solid ${GOLD}` } },
                    React.createElement("div", { className: "text-center mb-1", style: { color: MUTED, fontSize: "11px" } }, pendingTurnover.team === "A" ? teamA : teamB),
                    React.createElement("div", { className: "text-center font-bold mb-4", style: { fontFamily: "Bebas Neue", fontSize: "26px", color: GOLD, letterSpacing: "0.03em" } }, "Turnover Won \u2014 Where?"),
                    React.createElement("div", { className: "grid grid-cols-1 gap-2" }, [
                        { key: "defensive", label: "Defensive 3rd" },
                        { key: "middle", label: "Middle 3rd" },
                        { key: "attacking", label: "Attacking 3rd" },
                    ].map((o) => (React.createElement("button", { key: o.key, onClick: () => resolveTurnover(o.key), className: "flex items-center justify-center gap-1.5 rounded-lg py-3 px-1 font-bold text-sm active:scale-95 transition-transform", style: { background: BLUE, color: "#12231C" } },
                        React.createElement(Shield, { size: 14 }),
                        o.label))))))),
            pendingScore && (React.createElement("div", { className: "fixed inset-0 flex items-center justify-center p-6 z-50", style: { background: "rgba(0,0,0,0.6)" } },
                React.createElement("div", { className: "w-full max-w-sm rounded-2xl p-5", style: { background: PITCH_LIGHT, border: `1px solid ${GOLD}` } },
                    React.createElement("div", { className: "text-center mb-1", style: { color: MUTED, fontSize: "11px" } }, pendingScore.team === "A" ? teamA : teamB),
                    React.createElement("div", { className: "text-center font-bold mb-4", style: { fontFamily: "Bebas Neue", fontSize: "26px", color: GOLD, letterSpacing: "0.03em" } },
                        (_a = SHOT_OUTCOMES[sport].find((o) => o.key === pendingScore.outcome)) === null || _a === void 0 ? void 0 :
                            _a.label,
                        " \u2014 Score Origin?"),
                    React.createElement("div", { className: "grid grid-cols-2 gap-2 mb-3" }, [
                        { key: "ownRestart", label: `Own ${restartLabel}` },
                        { key: "oppRestart", label: `Opp. ${restartLabel}` },
                        { key: "turnover", label: "Turnover" },
                        { key: "throwIn", label: "Throw-in" },
                    ].map((o) => (React.createElement("button", { key: o.key, onClick: () => resolveOrigin(o.key), className: "flex items-center justify-center gap-1.5 rounded-lg py-3 px-1 font-bold text-sm active:scale-95 transition-transform", style: { background: "#8FD1C6", color: "#12231C" } },
                        React.createElement(Trophy, { size: 14 }),
                        o.label)))),
                    React.createElement("button", { onClick: skipOrigin, className: "w-full rounded-lg py-2 text-sm font-bold", style: { background: "transparent", color: MUTED, border: `1px solid ${LINE}` } }, "Skip"))))));
    }
    // ---------------- STATS SCREEN ----------------
    const tabHalf = statsTab === "first" ? 1 : statsTab === "second" ? 2 : "all";
    const s = summarize(events, tabHalf);
    const outcomes = SHOT_OUTCOMES[sport];
    const totals = (side, type) => shotTotals(side, outcomes, type);
    function exportReport() {
        const html = generateReportHtml({ teamA, teamB, sport, competition, venue, matchDate, restartLabel, events });
        setReportHtml(html);
        try {
            const win = window.open("", "_blank");
            if (win && win.document) {
                win.document.open();
                win.document.write(html);
                win.document.close();
            }
        }
        catch (err) {
            // ignored — the in-app preview below still works regardless
        }
    }
    async function copyReportHtml() {
        if (!reportHtml)
            return;
        try {
            await navigator.clipboard.writeText(reportHtml);
            setCopyStatus("Copied! Paste into a text editor and save as report.html");
        }
        catch (err) {
            setCopyStatus("Couldn't auto-copy — tap the box below, select all, then copy.");
        }
        setTimeout(() => setCopyStatus(null), 5000);
    }
    const restartLens = sport === "hurling" ? ["short", "medium", "long"] : ["short", "long"];
    const capL = (x) => x.charAt(0).toUpperCase() + x.slice(1);
    const restartRows = () => {
        const A = s.A.restart, B = s.B.restart;
        const oa = restartSum(A), ob = restartSum(B);
        return (React.createElement(React.Fragment, null,
            restartLens.map((l) => (React.createElement(StatRow, { key: l, label: `${capL(l)} ${restartLabel}s`, a: wonOverTotal(A[l + "Won"], A[l + "Lost"]), b: wonOverTotal(B[l + "Won"], B[l + "Lost"]) }))),
            React.createElement(StatRow, { label: "Total Won", a: wonOverTotal(oa.won, oa.lost), b: wonOverTotal(ob.won, ob.lost), highlight: true })));
    };
    const shootingRows = () => {
        const rows = outcomes.map((o) => (React.createElement(StatRow, { key: o.key, label: o.label, a: shotCount(s.A, o.key), b: shotCount(s.B, o.key) })));
        const playA = totals(s.A, "play"), placedA = totals(s.A, "placed"), overallA = totals(s.A, null);
        const playB = totals(s.B, "play"), placedB = totals(s.B, "placed"), overallB = totals(s.B, null);
        return (React.createElement(React.Fragment, null,
            rows,
            React.createElement(StatRow, { label: "Total Shots", a: overallA.attempts, b: overallB.attempts, highlight: true }),
            React.createElement(StatRow, { label: "Total Scores/Shots \u2014 From Play", a: `${playA.scores}/${playA.attempts}`, b: `${playB.scores}/${playB.attempts}` }),
            React.createElement(StatRow, { label: "Efficiency \u2014 Play", a: pct(playA.scores, playA.attempts), b: pct(playB.scores, playB.attempts), highlight: true }),
            React.createElement(StatRow, { label: "Total Scores/Shots \u2014 Placed", a: `${placedA.scores}/${placedA.attempts}`, b: `${placedB.scores}/${placedB.attempts}` }),
            React.createElement(StatRow, { label: "Efficiency \u2014 Placed", a: pct(placedA.scores, placedA.attempts), b: pct(placedB.scores, placedB.attempts), highlight: true }),
            React.createElement(StatRow, { label: "Efficiency \u2014 Overall", a: pct(overallA.scores, overallA.attempts), b: pct(overallB.scores, overallB.attempts), highlight: true })));
    };
    const rsA = restartSum(s.A.restart), rsB = restartSum(s.B.restart);
    const tA = totals(s.A, null), tB = totals(s.B, null);
    const turnTotal = s.A.turnoverWon + s.B.turnoverWon;
    const ratioA = pctNum(s.A.turnoverWon, turnTotal), ratioB = pctNum(s.B.turnoverWon, turnTotal);
    const lastFive = (team) => events
        .filter((e) => e.type === "restart" && e.team === team && (tabHalf === "all" || e.half === tabHalf))
        .slice(-5);
    return (React.createElement("div", { style: shell, className: "p-3 pb-8" },
        React.createElement("style", null, fontImport),
        React.createElement("div", { className: "flex items-center justify-between mb-1 gap-2" },
            React.createElement("button", { onClick: () => (statsFrom === "history" ? leaveToHistory() : setScreen("tag")), className: "rounded-xl p-2 flex items-center gap-1 text-sm font-bold shrink-0", style: { background: PITCH_LIGHT } },
                React.createElement(ArrowLeft, { size: 16 }),
                " Back"),
            React.createElement("div", { className: "text-center flex-1 min-w-0" },
                React.createElement("div", { className: "font-bold truncate", style: { fontFamily: "Bebas Neue", fontSize: sport === "football" ? "22px" : "30px" } },
                    teamA,
                    " ",
                    fmtScore(scoreA.goals, scoreA.twoPt, scoreA.points, sport),
                    " \u2014 ",
                    fmtScore(scoreB.goals, scoreB.twoPt, scoreB.points, sport),
                    " ",
                    teamB)),
            React.createElement("div", { className: "flex gap-2 shrink-0" },
                React.createElement("button", { onClick: exportReport, className: "rounded-xl p-2 text-sm font-bold flex items-center gap-1", style: { background: GOLD, color: "#12231C" } },
                    React.createElement(Download, { size: 15 }),
                    " Export"),
                React.createElement("button", { onClick: () => setConfirmReset(true), className: "rounded-xl p-2 text-sm font-bold", style: { border: `1px solid ${LOST}`, color: LOST } }, "New Match"))),
        matchMeta && (React.createElement("div", { className: "text-center mb-3", style: { color: MUTED, fontSize: "11px" } }, matchMeta)),
        !matchMeta && React.createElement("div", { className: "mb-3" }),
        confirmReset && (React.createElement("div", { className: "rounded-xl p-3 mb-3 flex items-center justify-between gap-2", style: { background: `${LOST}22`, border: `1px solid ${LOST}` } },
            React.createElement("span", { className: "text-sm" }, "Clear this match and start a new one?"),
            React.createElement("div", { className: "flex gap-2 shrink-0" },
                React.createElement("button", { onClick: () => newMatch("new"), className: "rounded-lg px-3 py-1.5 text-sm font-bold", style: { background: LOST, color: CREAM } }, "Confirm"),
                React.createElement("button", { onClick: () => setConfirmReset(false), className: "rounded-lg px-3 py-1.5 text-sm font-bold", style: { background: PITCH_LIGHT } }, "Cancel")))),
        React.createElement("div", { className: "flex flex-wrap gap-2 mb-3" }, [
            ["full", "Full Time"],
            ["first", "First Half"],
            ["second", "Second Half"],
            ["dashboard", "Dashboard"],
            ["report", "Report"],
            ["tags", "Tags"],
        ].map(([k, label]) => (React.createElement("button", { key: k, onClick: () => setStatsTab(k), className: "rounded-xl py-2.5 font-bold text-xs", style: {
                flex: "1 1 28%",
                background: statsTab === k ? GOLD : "transparent",
                color: statsTab === k ? "#12231C" : CREAM,
                border: `1px solid ${statsTab === k ? GOLD : LINE}`,
            } }, label)))),
        statsTab === "tags" ? (React.createElement(TagLog, { events: events, teamA: teamA, teamB: teamB, restartLabel: restartLabel })) : statsTab === "dashboard" ? (React.createElement(DashboardView, { events: events, sport: sport, teamA: teamA, teamB: teamB, competition: competition, venue: venue, matchDate: matchDate, restartLabel: restartLabel, crestA: crestA, crestB: crestB, timers: timers })) : statsTab === "report" ? (React.createElement(ReportView, { events: events, sport: sport, teamA: teamA, teamB: teamB, competition: competition, venue: venue, matchDate: matchDate, restartLabel: restartLabel, crestA: crestA, crestB: crestB, timers: timers })) : (React.createElement(React.Fragment, null,
            React.createElement(Block, { title: `${restartLabel}s` },
                React.createElement(TwoTeamDonutCard, { title: `${restartLabel} Retention`, teamA: teamA, teamB: teamB, colorA: TEAM_A, colorB: TEAM_B, scoredA: rsA.won, attemptsA: rsA.won + rsA.lost, scoredB: rsB.won, attemptsB: rsB.won + rsB.lost }),
                React.createElement(RowsCard, { teamA: teamA, teamB: teamB }, restartRows())),
            sport === "hurling" && (React.createElement(Block, { title: "Delivery Retention" },
                React.createElement(TwoTeamDonutCard, { title: "Delivery Retention", teamA: teamA, teamB: teamB, colorA: TEAM_A, colorB: TEAM_B, scoredA: s.A.delivery.retained, attemptsA: s.A.delivery.total, scoredB: s.B.delivery.retained, attemptsB: s.B.delivery.total }),
                React.createElement(RowsCard, { teamA: teamA, teamB: teamB },
                    React.createElement(StatRow, { label: "Deliveries", a: s.A.delivery.total, b: s.B.delivery.total }),
                    React.createElement(StatRow, { label: "Retained", a: s.A.delivery.retained, b: s.B.delivery.retained }),
                    React.createElement(StatRow, { label: "Delivery Retention", a: `${s.A.delivery.retained}/${s.A.delivery.total}`, b: `${s.B.delivery.retained}/${s.B.delivery.total}` }),
                    React.createElement(StatRow, { label: "Delivery Retention %", a: pct(s.A.delivery.retained, s.A.delivery.total), b: pct(s.B.delivery.retained, s.B.delivery.total), highlight: true })))),
            React.createElement(Block, { title: "Head to Head" },
                React.createElement(H2HCard, { teamA: teamA, teamB: teamB },
                    React.createElement(H2HRow, { label: "Shots", a: tA.attempts, b: tB.attempts }),
                    React.createElement(H2HRow, { label: "Scores", a: tA.scores, b: tB.scores }),
                    React.createElement(H2HRow, { label: "Efficiency", a: pctNum(tA.scores, tA.attempts), b: pctNum(tB.scores, tB.attempts), aText: pct(tA.scores, tA.attempts), bText: pct(tB.scores, tB.attempts) }),
                    React.createElement(H2HRow, { label: "Wides", a: shotCount(s.A, "wide"), b: shotCount(s.B, "wide") }),
                    React.createElement(H2HRow, { label: "Turnovers Won", a: s.A.turnoverWon, b: s.B.turnoverWon }),
                    React.createElement(H2HRow, { label: "Turnover Win Ratio", a: ratioA, b: ratioB, aText: turnTotal ? `${ratioA}%` : "—", bText: turnTotal ? `${ratioB}%` : "—" }),
                    React.createElement(H2HRow, { label: "Scoreable Frees Conceded", a: s.A.scoreableFoul, b: s.B.scoreableFoul }),
                    React.createElement(H2HRow, { label: `Own ${restartLabel}s Won`, a: pctNum(rsA.won, rsA.won + rsA.lost), b: pctNum(rsB.won, rsB.won + rsB.lost), aText: `${rsA.won}/${rsA.won + rsA.lost} (${pct(rsA.won, rsA.won + rsA.lost)})`, bText: `${rsB.won}/${rsB.won + rsB.lost} (${pct(rsB.won, rsB.won + rsB.lost)})` }))),
            React.createElement(Block, { title: `Last 5 ${restartLabel}s` },
                React.createElement("div", { className: "flex gap-2 mb-2" },
                    React.createElement(LastFiveColumn, { team: teamA, color: TEAM_A, recent: lastFive("A"), restart: s.A.restart, lengths: restartLens }),
                    React.createElement(LastFiveColumn, { team: teamB, color: TEAM_B, recent: lastFive("B"), restart: s.B.restart, lengths: restartLens })),
                React.createElement("div", { className: "text-center mb-3", style: { color: MUTED, fontSize: "11px" } },
                    React.createElement("span", { style: { color: WON } }, "\u25CF"),
                    " Won \u00A0 ",
                    React.createElement("span", { style: { color: LOST } }, "\u25CF"),
                    " Lost \u00A0\u00B7\u00A0 S / M / L = Short / Medium / Long")),
            React.createElement(Block, { title: "Score Origin" },
                React.createElement(RowsCard, { teamA: teamA, teamB: teamB },
                    [
                        ["ownRestart", `Own ${restartLabel}`],
                        ["oppRestart", `Opp. ${restartLabel}`],
                        ["turnover", "Turnover"],
                        ["throwIn", "Throw-in"],
                    ].map(([key, label]) => {
                        const A = s.A.origin[key], B = s.B.origin[key];
                        return (React.createElement(StatRow, { key: key, label: label, a: originLine(A.goal, A.twoPoint, A.point, sport), b: originLine(B.goal, B.twoPoint, B.point, sport) }));
                    }),
                    React.createElement(StatRow, { label: "Total Tally", a: ["ownRestart", "oppRestart", "turnover", "throwIn"].reduce((acc, k) => acc + originTotal(s.A.origin[k]), 0), b: ["ownRestart", "oppRestart", "turnover", "throwIn"].reduce((acc, k) => acc + originTotal(s.B.origin[k]), 0), highlight: true }))),
            sport === "hurling" && (React.createElement(Block, { title: "Possession" },
                React.createElement(RowsCard, { teamA: teamA, teamB: teamB },
                    React.createElement(StatRow, { label: "Possessions", a: s.A.progression.possessions, b: s.B.progression.possessions }),
                    React.createElement(StatRow, { label: "Total Points", a: scoreFor(s.A, sport).total, b: scoreFor(s.B, sport).total }),
                    React.createElement(StatRow, { label: "Points per 10 Possessions", a: ppr(s.A, sport), b: ppr(s.B, sport), highlight: true })))),
            sport === "football" && (React.createElement(Block, { title: "Attack Progression" },
                React.createElement(RowsCard, { teamA: teamA, teamB: teamB },
                    React.createElement(StatRow, { label: "Possessions", a: s.A.progression.possessions, b: s.B.progression.possessions }),
                    React.createElement(StatRow, { label: "Attacks", a: s.A.progression.attacks, b: s.B.progression.attacks }),
                    React.createElement(StatRow, { label: "Attacks % of Possessions", a: pct(s.A.progression.attacks, s.A.progression.possessions), b: pct(s.B.progression.attacks, s.B.progression.possessions), highlight: true }),
                    React.createElement(StatRow, { label: "Shots", a: tA.attempts, b: tB.attempts }),
                    React.createElement(StatRow, { label: "Shots % of Attacks", a: pct(tA.attempts, s.A.progression.attacks), b: pct(tB.attempts, s.B.progression.attacks), highlight: true }),
                    React.createElement(StatRow, { label: "Total Points", a: scoreFor(s.A, sport).total, b: scoreFor(s.B, sport).total }),
                    React.createElement(StatRow, { label: "Points per 10 Possessions", a: ppr(s.A, sport), b: ppr(s.B, sport), highlight: true })))),
            React.createElement(Block, { title: "Attacking & Shooting" },
                React.createElement(TwoTeamDonutCard, { title: "Shooting Efficiency", teamA: teamA, teamB: teamB, colorA: TEAM_A, colorB: TEAM_B, scoredA: tA.scores, attemptsA: tA.attempts, scoredB: tB.scores, attemptsB: tB.attempts }),
                React.createElement(RowsCard, { teamA: teamA, teamB: teamB }, shootingRows())),
            React.createElement(Block, { title: "Defensive" },
                React.createElement(RowsCard, { teamA: teamA, teamB: teamB },
                    React.createElement(SectionHeader, null, "Frees Conceded"),
                    React.createElement(StatRow, { label: "Frees Conceded", a: s.A.foul, b: s.B.foul }),
                    React.createElement(StatRow, { label: "Scoreable Frees Conceded", a: s.A.scoreableFoul, b: s.B.scoreableFoul, highlight: true }),
                    React.createElement(SectionHeader, null, "Turnovers Won"),
                    React.createElement(StatRow, { label: "Turnovers Won", a: s.A.turnoverWon, b: s.B.turnoverWon }),
                    React.createElement(StatRow, { label: "Won \u2014 Defensive 3rd", a: s.A.turnoverZones.defensive, b: s.B.turnoverZones.defensive }),
                    React.createElement(StatRow, { label: "Won \u2014 Middle 3rd", a: s.A.turnoverZones.middle, b: s.B.turnoverZones.middle }),
                    React.createElement(StatRow, { label: "Won \u2014 Attacking 3rd", a: s.A.turnoverZones.attacking, b: s.B.turnoverZones.attacking })),
                React.createElement(ShareChart, { title: "Turnovers Won", teamA: teamA, teamB: teamB, valueA: turnoverShare(s).a, valueB: turnoverShare(s).b, colorA: TEAM_A, colorB: TEAM_B, donut: true }),
                React.createElement(ZoneCompare, { teamA: teamA, teamB: teamB, zonesA: s.A.turnoverZones, zonesB: s.B.turnoverZones })),
            React.createElement(Block, { title: "Scoring Momentum" },
                React.createElement("div", { className: "rounded-2xl p-3 mb-3", style: { background: "rgba(11,46,35,0.55)", border: `1px solid ${LINE}` } },
                    React.createElement(ScoringMomentum, { events: events.filter((e) => tabHalf === "all" || e.half === tabHalf), teamA: teamA, teamB: teamB, uid: "stats" }))))),
        reportHtml && (React.createElement("div", { className: "fixed inset-0 flex items-center justify-center p-3 z-50", style: { background: "rgba(0,0,0,0.7)" } },
            React.createElement("div", { className: "w-full h-full max-w-2xl rounded-2xl overflow-hidden flex flex-col", style: { background: PITCH_LIGHT, border: `1px solid ${GOLD}` } },
                React.createElement("div", { className: "flex items-center justify-between px-4 py-2", style: { background: INK } },
                    React.createElement("span", { className: "font-bold text-sm", style: { color: GOLD } }, "Match Report"),
                    React.createElement("button", { onClick: () => setReportHtml(null), className: "rounded-lg px-3 py-1.5 text-sm font-bold", style: { background: LOST, color: CREAM } }, "Close")),
                React.createElement("div", { className: "px-3 pt-3 pb-2", style: { background: INK } },
                    React.createElement("button", { onClick: copyReportHtml, className: "w-full rounded-xl py-3 font-bold text-sm mb-2", style: { background: GOLD, color: "#12231C" } }, "Copy Report HTML"),
                    React.createElement("div", { className: "text-center", style: { color: copyStatus ? GOLD : MUTED, fontSize: "11px" } }, copyStatus || "Paste into Notepad / TextEdit / any text editor, save as report.html, then open it in a browser.")),
                React.createElement("div", { className: "flex gap-2 px-3 py-2", style: { background: INK } }, [
                    ["preview", "Preview"],
                    ["code", "Raw Code"],
                ].map(([k, label]) => (React.createElement("button", { key: k, onClick: () => setReportView(k), className: "flex-1 rounded-lg py-2 text-xs font-bold", style: {
                        background: reportView === k ? GOLD : "transparent",
                        color: reportView === k ? "#12231C" : CREAM,
                        border: `1px solid ${reportView === k ? GOLD : LINE}`,
                    } }, label)))),
                reportView === "preview" ? (React.createElement("iframe", { title: "Match Report", srcDoc: reportHtml, style: { flex: 1, width: "100%", border: "none" } })) : (React.createElement("textarea", { readOnly: true, value: reportHtml, onFocus: (e) => e.target.select(), style: {
                        flex: 1,
                        width: "100%",
                        border: "none",
                        outline: "none",
                        resize: "none",
                        padding: "12px",
                        fontFamily: "monospace",
                        fontSize: "11px",
                        background: INK,
                        color: CREAM,
                    } })))))));
}
// ---------------- LOGIN / CREATE ACCOUNT ----------------
const AUTH_INPUT = {
    width: "100%",
    background: PITCH_LIGHT,
    color: CREAM,
    border: `1px solid ${LINE}`,
    borderRadius: 12,
    padding: "13px 14px",
    boxSizing: "border-box",
    fontSize: 16,
    outline: "none",
    marginBottom: 10,
};
function AuthFrame({ children }) {
    return (React.createElement("div", { style: {
            minHeight: "100vh",
            background: `radial-gradient(1200px 600px at 50% -10%, ${PITCH_LIGHT}, ${PITCH} 60%, ${INK})`,
            fontFamily: "Inter, sans-serif",
            color: CREAM,
        }, className: "flex items-center justify-center p-6" },
        React.createElement("style", null, fontImport),
        React.createElement("div", { className: "w-full max-w-md" },
            React.createElement("div", { className: "text-center mb-6" },
                React.createElement("img", { src: "logo.png", alt: "Match Metrics. Tag Live, Dashboard Reports", style: { display: "block", margin: "0 auto", width: 250, maxWidth: "72%", height: "auto" } }),
                React.createElement("div", { className: "mt-4", style: { color: "#6E9584", fontSize: 11 } }, "Designed and published by Colin Murphy. All copyrights reserved.")),
            React.createElement("div", { className: "rounded-3xl p-6", style: { background: "rgba(11,46,35,0.55)", border: `1px solid ${LINE}` } }, children))));
}
function AuthPage({ initialMode }) {
    const [mode, setMode] = useState(initialMode || "login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState(URL_AUTH_ERROR);
    const [info, setInfo] = useState("");
    function switchMode(m) {
        setMode(m);
        setError("");
        setInfo("");
    }
    function friendly(err) {
        const m = (err && err.message) || "Something went wrong. Please try again.";
        if (/invalid login credentials/i.test(m))
            return "That email and password don’t match. Check them and try again.";
        if (/email not confirmed/i.test(m))
            return "Please confirm your email first. Check your inbox for the link we sent.";
        if (/rate limit|too many/i.test(m))
            return "Too many attempts. Please wait a minute and try again.";
        if (/failed to fetch|network/i.test(m))
            return "Can’t reach the server. Check your internet connection.";
        return m;
    }
    async function submit(e) {
        e.preventDefault();
        setError("");
        setInfo("");
        const em = email.trim();
        if (!em)
            return setError("Enter your email address.");
        if (mode !== "forgot" && password.length < 8)
            return setError("Your password needs at least 8 characters.");
        if (mode === "signup" && password !== confirm)
            return setError("The two passwords don’t match.");
        setBusy(true);
        try {
            if (mode === "login") {
                const { error: err } = await sb.auth.signInWithPassword({ email: em, password });
                if (err)
                    setError(friendly(err));
            }
            else if (mode === "signup") {
                const { data, error: err } = await sb.auth.signUp({ email: em, password, options: { emailRedirectTo: window.location.origin } });
                if (err)
                    setError(friendly(err));
                else if (!data.session) {
                    setInfo(`We’ve sent a confirmation link to ${em}. Open it, then come back here and log in.`);
                    setMode("login");
                    setPassword("");
                    setConfirm("");
                }
            }
            else {
                const { error: err } = await sb.auth.resetPasswordForEmail(em, { redirectTo: window.location.origin });
                if (err)
                    setError(friendly(err));
                else
                    setInfo(`If ${em} has an account, a reset link is on its way. Check your inbox.`);
            }
        }
        catch (err) {
            setError(friendly(err));
        }
        setBusy(false);
    }
    const tab = (key, label) => (React.createElement("button", { type: "button", onClick: () => switchMode(key), className: "flex-1 rounded-xl py-2.5 text-sm font-bold", style: {
            background: mode === key ? GOLD : "transparent",
            color: mode === key ? "#12231C" : CREAM,
            border: `1px solid ${mode === key ? GOLD : LINE}`,
        } }, label));
    return (React.createElement(AuthFrame, null,
        mode !== "forgot" ? (React.createElement("div", { className: "flex gap-2 mb-5" },
            tab("login", "Log in"),
            tab("signup", "Create account"))) : (React.createElement("div", { className: "mb-4" },
            React.createElement("div", { className: "font-bold text-lg" }, "Reset your password"),
            React.createElement("div", { style: { color: MUTED, fontSize: 12 } }, "Enter your email and we\u2019ll send you a link."))),
        React.createElement("form", { onSubmit: submit },
            React.createElement("input", { type: "email", autoComplete: "email", inputMode: "email", placeholder: "Email", value: email, onChange: (e) => setEmail(e.target.value), style: AUTH_INPUT }),
            mode !== "forgot" && (React.createElement("input", { type: "password", autoComplete: mode === "login" ? "current-password" : "new-password", placeholder: mode === "signup" ? "Password (8+ characters)" : "Password", value: password, onChange: (e) => setPassword(e.target.value), style: AUTH_INPUT })),
            mode === "signup" && (React.createElement("input", { type: "password", autoComplete: "new-password", placeholder: "Confirm password", value: confirm, onChange: (e) => setConfirm(e.target.value), style: AUTH_INPUT })),
            error && (React.createElement("div", { className: "mb-3 rounded-xl px-3 py-2 text-sm", style: { background: "rgba(217,88,76,0.15)", border: `1px solid ${LOST}`, color: CREAM } }, error)),
            info && (React.createElement("div", { className: "mb-3 rounded-xl px-3 py-2 text-sm", style: { background: "rgba(95,184,120,0.15)", border: `1px solid ${WON}`, color: CREAM } }, info)),
            React.createElement("button", { type: "submit", disabled: busy, className: "w-full rounded-xl py-3.5 font-bold text-base tracking-wide disabled:opacity-50", style: { background: WON, color: "#0B2E23" } }, busy ? "Please wait…" : mode === "login" ? "Log in" : mode === "signup" ? "Create account" : "Send reset link")),
        React.createElement("div", { className: "text-center mt-4", style: { fontSize: 13 } },
            mode === "login" && (React.createElement("button", { type: "button", onClick: () => switchMode("forgot"), style: { color: MUTED, textDecoration: "underline" } }, "Forgot password?")),
            mode === "forgot" && (React.createElement("button", { type: "button", onClick: () => switchMode("login"), style: { color: MUTED, textDecoration: "underline" } }, "Back to log in"))),
        React.createElement("div", { className: "mt-5 pt-4", style: { borderTop: `1px solid ${LINE}`, color: MUTED, fontSize: 12, lineHeight: 1.6 } },
            React.createElement("div", null, "\u2713 Tag hurling and football games live"),
            React.createElement("div", null, "\u2713 Stats, dashboard and PDF reports"),
            React.createElement("div", null, "\u2713 Every game saved to your account, on any device"))));
}
function NewPasswordPage({ onDone }) {
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    async function submit(e) {
        e.preventDefault();
        setError("");
        if (password.length < 8)
            return setError("Your password needs at least 8 characters.");
        if (password !== confirm)
            return setError("The two passwords don’t match.");
        setBusy(true);
        try {
            const { error: err } = await sb.auth.updateUser({ password });
            if (err)
                setError(err.message);
            else
                onDone();
        }
        catch (err) {
            setError("Can’t reach the server. Check your internet connection.");
        }
        setBusy(false);
    }
    return (React.createElement(AuthFrame, null,
        React.createElement("div", { className: "mb-4" },
            React.createElement("div", { className: "font-bold text-lg" }, "Choose a new password"),
            React.createElement("div", { style: { color: MUTED, fontSize: 12 } }, "You\u2019ll be logged in once it\u2019s saved.")),
        React.createElement("form", { onSubmit: submit },
            React.createElement("input", { type: "password", autoComplete: "new-password", placeholder: "New password (8+ characters)", value: password, onChange: (e) => setPassword(e.target.value), style: AUTH_INPUT }),
            React.createElement("input", { type: "password", autoComplete: "new-password", placeholder: "Confirm new password", value: confirm, onChange: (e) => setConfirm(e.target.value), style: AUTH_INPUT }),
            error && (React.createElement("div", { className: "mb-3 rounded-xl px-3 py-2 text-sm", style: { background: "rgba(217,88,76,0.15)", border: `1px solid ${LOST}`, color: CREAM } }, error)),
            React.createElement("button", { type: "submit", disabled: busy, className: "w-full rounded-xl py-3.5 font-bold text-base disabled:opacity-50", style: { background: WON, color: "#0B2E23" } }, busy ? "Please wait…" : "Save new password"))));
}
// ---------------- ACCOUNT GATE ----------------
function GAATagger() {
    // status: loading | out | in | recovery | local (accounts not switched on)
    const [auth, setAuth] = useState({ status: CLOUD_ON ? "loading" : "local", user: null });
    function applyUser(u) {
        if (!u)
            return;
        const slim = { id: u.id, email: u.email || "" };
        lsSet(LAST_USER_KEY, JSON.stringify(slim));
        activateUser(slim.id);
        setAuth({ status: "in", user: slim });
    }
    function useOfflineUser() {
        try {
            const last = JSON.parse(lsGet(LAST_USER_KEY) || "null");
            if (last && last.id) {
                activateUser(last.id);
                setAuth({ status: "in", user: last, offline: true });
                return true;
            }
        }
        catch (err) {
            /* fall through */
        }
        return false;
    }
    useEffect(() => {
        if (!CLOUD_ON)
            return undefined;
        let alive = true;
        function applyUserSafe(u) {
            if (!u || recoveryPending)
                return;
            const slim = { id: u.id, email: u.email || "" };
            lsSet(LAST_USER_KEY, JSON.stringify(slim));
            setAuth((a) => {
                if (a.status === "recovery")
                    return a;
                if (a.status === "in" && a.user && a.user.id === slim.id && !a.offline)
                    return a;
                activateUser(slim.id);
                return { status: "in", user: slim };
            });
        }
        // At a match with no signal, a returning user still gets in with their saved account.
        const timeout = setTimeout(() => {
            if (!alive)
                return;
            setAuth((a) => (a.status === "loading" ? (useOfflineUser() ? a : { status: "out", user: null }) : a));
        }, 6000);
        const { data: sub } = sb.auth.onAuthStateChange((event, session) => {
            if (!alive)
                return;
            if (event === "PASSWORD_RECOVERY") {
                recoveryPending = false;
                setAuth({ status: "recovery", user: null });
            }
            else if (event === "SIGNED_OUT") {
                lsSet(LAST_USER_KEY, null);
                setAuth({ status: "out", user: null });
            }
            else if (session && session.user) {
                applyUserSafe(session.user);
            }
        });
        sb.auth.getSession().then(({ data, error }) => {
            if (!alive)
                return;
            if (data && data.session)
                applyUserSafe(data.session.user);
            else if (error || navigator.onLine === false) {
                if (!useOfflineUser())
                    setAuth((a) => (a.status === "loading" ? { status: "out", user: null } : a));
            }
            else {
                setAuth((a) => (a.status === "loading" && !recoveryPending ? { status: "out", user: null } : a));
            }
        });
        // Back online after working offline: pick the real session up again.
        const onOnline = () => {
            sb.auth.getSession().then(({ data }) => {
                if (alive && data && data.session)
                    applyUserSafe(data.session.user);
            });
        };
        window.addEventListener("online", onOnline);
        return () => {
            alive = false;
            clearTimeout(timeout);
            window.removeEventListener("online", onOnline);
            sub.subscription.unsubscribe();
        };
    }, []);
    async function logout() {
        lsSet(LAST_USER_KEY, null);
        try {
            await sb.auth.signOut();
        }
        catch (err) {
            /* ignore */
        }
        setAuth({ status: "out", user: null });
    }
    if (auth.status === "local")
        return React.createElement(GAATaggerApp, { user: null, onLogout: () => { } });
    if (auth.status === "loading") {
        return (React.createElement("div", { style: { minHeight: "100vh", background: INK, color: MUTED, fontFamily: "Inter, sans-serif", fontSize: 14 }, className: "flex items-center justify-center" }, "Loading\u2026"));
    }
    if (auth.status === "recovery") {
        return (React.createElement(NewPasswordPage, { onDone: async () => {
                const { data } = await sb.auth.getSession();
                if (data && data.session)
                    applyUser(data.session.user);
                else
                    setAuth({ status: "out", user: null });
            } }));
    }
    if (auth.status === "out")
        return React.createElement(AuthPage, null);
    return React.createElement(GAATaggerApp, { key: auth.user.id, user: auth.user, onLogout: logout });
}

ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(GAATagger));
