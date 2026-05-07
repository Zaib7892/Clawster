const pptxgen = require("pptxgenjs");
const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.title = "Surpriver: Anomaly Detection & Direction Prediction";

// ─── Palette ───────────────────────────────────────────────────────────────
const C = {
  navy:    "0D1B2A",
  teal:    "1B6CA8",
  accent:  "00C9A7",
  orange:  "FF6B35",
  white:   "FFFFFF",
  light:   "E8F4FD",
  muted:   "A0B4C8",
  card:    "F0F7FF",
  red:     "E74C3C",
  green:   "2ECC71",
  gray:    "4A5568",
  silver:  "CBD5E0",
};

const makeShadow = () => ({ type:"outer", blur:8, offset:3, angle:135, color:"000000", opacity:0.13 });

// helper: section badge
function badge(slide, x, y, label, color) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w:2.0, h:0.32, fill:{color}, rectRadius:0.06, shadow:makeShadow() });
  slide.addText(label, { x, y, w:2.0, h:0.32, fontSize:9, bold:true, color:C.white, align:"center", valign:"middle", margin:0 });
}

// helper: stat card
function statCard(slide, x, y, num, label, accent) {
  slide.addShape(pres.shapes.RECTANGLE, { x, y, w:1.95, h:1.1, fill:{color:C.white}, shadow:makeShadow() });
  slide.addShape(pres.shapes.RECTANGLE, { x, y, w:1.95, h:0.1, fill:{color:accent} });
  slide.addText(num,   { x, y:y+0.12, w:1.95, h:0.55, fontSize:28, bold:true, color:accent, align:"center", valign:"middle", margin:0 });
  slide.addText(label, { x, y:y+0.65, w:1.95, h:0.4,  fontSize:8.5, color:C.gray, align:"center", valign:"top", margin:0 });
}

// helper: feature pill
function pill(slide, x, y, label, w=2.1) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h:0.3, fill:{color:C.light}, line:{color:C.teal, width:0.5}, rectRadius:0.06 });
  slide.addText(label, { x, y, w, h:0.3, fontSize:8.5, color:C.teal, align:"center", valign:"middle", bold:true, margin:0 });
}

// helper: flow node
function flowNode(slide, x, y, w, h, text, fill, textColor=C.white, fontSize=9) {
  slide.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill:{color:fill}, shadow:makeShadow() });
  slide.addText(text, { x, y, w, h, fontSize, bold:true, color:textColor, align:"center", valign:"middle", margin:0.05 });
}

function arrow(slide, x, y, w) {
  slide.addShape(pres.shapes.LINE, { x, y, w, h:0, line:{color:C.muted, width:1.2} });
}

// ══════════════════════════════════════════════════════════════════════
// SLIDE 1 — Title
// ══════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.navy };

  // top accent bar
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.06, fill:{color:C.accent} });

  // left strip
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0.06, w:0.08, h:5.565, fill:{color:C.teal} });

  // big background text
  s.addText("SURPRIVER", { x:0.5, y:1.2, w:9, h:1.8, fontSize:90, bold:true, color:"0D2A3D", align:"center", transparency:65 });

  s.addText("SURPRIVER", {
    x:0.5, y:0.85, w:9, h:2.0, fontSize:68, bold:true, color:C.white, align:"center", valign:"middle", charSpacing:8
  });
  s.addText("Anomaly Detection  ×  Direction Prediction", {
    x:0.5, y:2.75, w:9, h:0.6, fontSize:18, color:C.accent, align:"center", valign:"middle", italic:true
  });

  // divider
  s.addShape(pres.shapes.RECTANGLE, { x:3.5, y:3.42, w:3.0, h:0.04, fill:{color:C.teal} });

  s.addText("Extended from Surpriver OSS · Machine Learning · Technical Analysis", {
    x:1, y:3.55, w:8, h:0.4, fontSize:10, color:C.muted, align:"center"
  });

  // bottom chips
  const chips = [["Isolation Forest","Anomaly"],["Gradient Boosting","Direction"],["Walk-Forward","Backtester"]];
  chips.forEach(([label, sub], i) => {
    const cx = 1.2 + i * 2.9;
    s.addShape(pres.shapes.RECTANGLE, { x:cx, y:4.3, w:2.4, h:0.75, fill:{color:"132233"}, shadow:makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x:cx, y:4.3, w:0.06, h:0.75, fill:{color:C.accent} });
    s.addText(label, { x:cx+0.1, y:4.32, w:2.2, h:0.38, fontSize:10, bold:true, color:C.white, valign:"middle" });
    s.addText(sub,   { x:cx+0.1, y:4.67, w:2.2, h:0.3,  fontSize:8,  color:C.muted, valign:"middle" });
  });

  s.addShape(pres.shapes.RECTANGLE, { x:0, y:5.525, w:10, h:0.1, fill:{color:C.teal} });
}

// ══════════════════════════════════════════════════════════════════════
// SLIDE 2 — Problem Statement
// ══════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:1.0, fill:{color:C.navy} });
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:0.08, h:5.625, fill:{color:C.accent} });

  badge(s, 0.25, 0.3, "PROBLEM STATEMENT", C.teal);
  s.addText("Why is finding the right stock so hard?", {
    x:0.2, y:0.62, w:9.5, h:0.45, fontSize:22, bold:true, color:C.white, valign:"middle"
  });

  // problem boxes
  const problems = [
    { icon:"📊", title:"Data Overload", body:"Thousands of stocks update every minute. Manual screening is impossible at scale." },
    { icon:"🔎", title:"Signal vs. Noise", body:"Random price moves mask real anomalies — most indicators produce false alerts." },
    { icon:"↕", title:"No Direction", body:"Knowing a stock is unusual isn't enough — traders need to know UP or DOWN." },
    { icon:"⏱", title:"Validation Gap", body:"Without backtesting, strategies remain theoretical with unknown real-world value." },
  ];

  problems.forEach((p, i) => {
    const row = Math.floor(i / 2);
    const col = i % 2;
    const x = 0.25 + col * 4.85;
    const y = 1.15 + row * 2.1;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w:4.6, h:1.9, fill:{color:C.card}, shadow:makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w:0.06, h:1.9, fill:{color:C.orange} });
    s.addText(p.icon, { x:x+0.1, y:y+0.08, w:0.6, h:0.5, fontSize:20, align:"center" });
    s.addText(p.title, { x:x+0.7, y:y+0.1, w:3.8, h:0.38, fontSize:13, bold:true, color:C.navy, valign:"middle" });
    s.addText(p.body,  { x:x+0.12, y:y+0.52, w:4.35, h:1.25, fontSize:10, color:C.gray, valign:"top" });
  });
}

// ══════════════════════════════════════════════════════════════════════
// SLIDE 3 — System Architecture
// ══════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:1.0, fill:{color:C.navy} });
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:0.08, h:5.625, fill:{color:C.accent} });

  badge(s, 0.25, 0.28, "SYSTEM OVERVIEW", C.teal);
  s.addText("End-to-End Pipeline", {
    x:0.2, y:0.6, w:9.5, h:0.42, fontSize:22, bold:true, color:C.white
  });

  // pipeline nodes
  const nodes = [
    { label:"Data\nLoader", color:C.teal,   x:0.15 },
    { label:"Feature\nGenerator", color:"5B4FCF", x:2.05 },
    { label:"Anomaly\nEngine",  color:C.orange, x:3.95 },
    { label:"Direction\nPredictor", color:"1B8A4E", x:5.85 },
    { label:"Back-\ntester", color:"8B5E3C", x:7.75 },
  ];
  nodes.forEach(n => {
    s.addShape(pres.shapes.RECTANGLE, { x:n.x, y:1.18, w:1.75, h:0.85, fill:{color:n.color}, shadow:makeShadow() });
    s.addText(n.label, { x:n.x, y:1.18, w:1.75, h:0.85, fontSize:9.5, bold:true, color:C.white, align:"center", valign:"middle" });
  });
  // arrows between nodes
  for(let i=0;i<4;i++) {
    s.addShape(pres.shapes.LINE, { x:1.9+i*1.9, y:1.605, w:0.15, h:0, line:{color:C.silver, width:2} });
  }

  // detail cards row
  const cards = [
    { title:"data_loader.py", color:C.teal, items:["Yahoo Finance + Binance","Granularity: 1–60 min bars","Volume & volatility filters","Dictionary caching (*.npy)"] },
    { title:"feature_generator.py", color:"5B4FCF", items:["RSI (5,10,15 windows)","Stochastics, CCI, EOM","Acc/Dist Index","Daily log returns, Volume Δ"] },
    { title:"detection_engine_1.py (Anomaly)", color:C.orange, items:["Isolation Forest (n=100)","Score = decision_function()","Top-N most anomalous stocks","Min volume + volatility filter"] },
    { title:"detection_engine_1.py (Direction)", color:"1B8A4E", items:["Gradient Boosting (n=250)","22-feature signal set","Regime-aware routing","Anomaly context injected"] },
    { title:"backtester.py", color:"8B5E3C", items:["Walk-forward re-training","Ensemble: GB+Logit+RF","Kelly-lite position sizing","Stop-loss & drawdown kill"] },
  ];

  cards.forEach((c, i) => {
    const x = 0.08 + i * 1.97;
    const y = 2.22;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w:1.87, h:3.18, fill:{color:C.card}, shadow:makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w:1.87, h:0.3, fill:{color:c.color} });
    s.addText(c.title, { x, y, w:1.87, h:0.3, fontSize:7, bold:true, color:C.white, align:"center", valign:"middle", margin:0 });
    c.items.forEach((item, j) => {
      s.addShape(pres.shapes.RECTANGLE, { x:x+0.08, y:y+0.38+j*0.68, w:0.08, h:0.08, fill:{color:c.color} });
      s.addText(item, { x:x+0.22, y:y+0.33+j*0.68, w:1.55, h:0.6, fontSize:8, color:C.gray, valign:"top" });
    });
  });
}

// ══════════════════════════════════════════════════════════════════════
// SLIDE 4 — Anomaly Detection Module
// ══════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:1.0, fill:{color:C.navy} });
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:0.08, h:5.625, fill:{color:C.orange} });

  badge(s, 0.25, 0.28, "MODULE 1", C.orange);
  s.addText("Anomaly Detection  —  Isolation Forest", {
    x:0.2, y:0.6, w:9.5, h:0.42, fontSize:22, bold:true, color:C.white
  });

  // left: how it works
  s.addShape(pres.shapes.RECTANGLE, { x:0.15, y:1.1, w:4.6, h:4.35, fill:{color:C.card}, shadow:makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x:0.15, y:1.1, w:4.6, h:0.34, fill:{color:C.orange} });
  s.addText("How It Works", { x:0.15, y:1.1, w:4.6, h:0.34, fontSize:11, bold:true, color:C.white, align:"center", valign:"middle", margin:0 });

  const steps = [
    ["1", "Collect OHLCV data for all stocks in watchlist (Yahoo Finance / Binance)"],
    ["2", "Run feature_generator.py → extract TA indicators per stock"],
    ["3", "Feed feature vectors into Isolation Forest (n_estimators=100)"],
    ["4", "Compute decision_function() → lower score = more anomalous"],
    ["5", "Rank all stocks; return Top-N most anomalous for inspection"],
  ];
  steps.forEach(([n, txt], i) => {
    const y = 1.55 + i * 0.76;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x:0.28, y, w:0.36, h:0.36, fill:{color:C.orange}, rectRadius:0.05 });
    s.addText(n, { x:0.28, y, w:0.36, h:0.36, fontSize:12, bold:true, color:C.white, align:"center", valign:"middle", margin:0 });
    s.addText(txt, { x:0.72, y:y+0.02, w:3.9, h:0.55, fontSize:9.5, color:C.gray, valign:"top" });
  });

  // right: features used for anomaly
  s.addShape(pres.shapes.RECTANGLE, { x:5.0, y:1.1, w:4.82, h:4.35, fill:{color:C.card}, shadow:makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x:5.0, y:1.1, w:4.82, h:0.34, fill:{color:C.navy} });
  s.addText("Features Used for Anomaly Scoring", { x:5.0, y:1.1, w:4.82, h:0.34, fontSize:11, bold:true, color:C.white, align:"center", valign:"middle", margin:0 });

  s.addText("From feature_generator.py — 3 indicator families:", {
    x:5.1, y:1.55, w:4.6, h:0.3, fontSize:9.5, color:C.gray, italic:true
  });

  const groups = [
    { label:"Price Returns", color:C.teal,   pills:["Daily Log Return","EOM-5","EOM-10","EOM-20"] },
    { label:"Volume",        color:C.orange,  pills:["Volume Returns","Volume Slope","Volume R²"] },
    { label:"Backtester Anomaly Inputs", color:"5B4FCF", pills:["ret_1  ret_3  ret_5","vol_ratio_5 / 20","volatility_5 / 20","bb_squeeze  atr_norm"] },
  ];
  groups.forEach((g, gi) => {
    const gy = 1.92 + gi * 1.2;
    s.addText(g.label, { x:5.1, y:gy, w:4.5, h:0.28, fontSize:10, bold:true, color:g.color, valign:"middle" });
    g.pills.forEach((p, pi) => {
      const col = pi % 2;
      const row = Math.floor(pi / 2);
      pill(s, 5.12 + col * 2.35, gy + 0.3 + row * 0.38, p, 2.2);
    });
  });

  // note
  s.addText("⚠  CCI, RSI, Stochastics collected but NOT used in anomaly scoring  (get_features() filters them out)", {
    x:5.1, y:4.9, w:4.6, h:0.4, fontSize:8, color:C.orange, italic:true, valign:"middle"
  });
}

// ══════════════════════════════════════════════════════════════════════
// SLIDE 5 — Direction Prediction Features
// ══════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:1.0, fill:{color:C.navy} });
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:0.08, h:5.625, fill:{color:"1B8A4E"} });

  badge(s, 0.25, 0.28, "MODULE 2", "1B8A4E");
  s.addText("Direction Prediction  —  Feature Engineering", {
    x:0.2, y:0.6, w:9.5, h:0.42, fontSize:22, bold:true, color:C.white
  });

  // 4 categories
  const cats = [
    {
      title:"Smart Money / Volume", color:C.orange, x:0.12, y:1.08,
      feats:["OBV Slope (3-bar diff)","Vol Ratio 5× MA","Vol Ratio 20× MA","Volume Spike flag (>2×)"]
    },
    {
      title:"Momentum Signals", color:C.teal, x:2.6, y:1.08,
      feats:["RSI-14","MACD histogram","MACD crossover flag","Short returns 1/3/5/10 bar"]
    },
    {
      title:"Market Structure", color:"5B4FCF", x:5.08, y:1.08,
      feats:["Bollinger Band position","BB squeeze width","VWAP ratio (14-bar)","Proximity to 20d high/low"]
    },
    {
      title:"Regime & Volatility", color:"8B5E3C", x:7.56, y:1.08,
      feats:["Volatility 5 & 20 bars","Trend strength (EMA20/60)","ATR norm (14-bar)","Vol regime score"]
    },
  ];

  cats.forEach(c => {
    s.addShape(pres.shapes.RECTANGLE, { x:c.x, y:c.y, w:2.38, h:4.4, fill:{color:C.card}, shadow:makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x:c.x, y:c.y, w:2.38, h:0.38, fill:{color:c.color} });
    s.addText(c.title, { x:c.x, y:c.y, w:2.38, h:0.38, fontSize:9, bold:true, color:C.white, align:"center", valign:"middle", margin:0 });
    c.feats.forEach((f, fi) => {
      const fy = c.y + 0.5 + fi * 0.62;
      s.addShape(pres.shapes.RECTANGLE, { x:c.x+0.1, y:fy+0.08, w:0.09, h:0.09, fill:{color:c.color} });
      s.addText(f, { x:c.x+0.25, y:fy, w:2.0, h:0.55, fontSize:9, color:C.gray, valign:"top" });
    });
  });

  // composite features (backtester extras)
  s.addShape(pres.shapes.RECTANGLE, { x:0.12, y:4.28, w:9.82, h:1.22, fill:{color:"EDF7F0"}, shadow:makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x:0.12, y:4.28, w:9.82, h:0.28, fill:{color:"1B8A4E"} });
  s.addText("Composite Interaction Features  (backtester.py)", { x:0.12, y:4.28, w:9.82, h:0.28, fontSize:9, bold:true, color:C.white, align:"center", valign:"middle", margin:0 });
  const composites = ["mom_vol_composite\n(ret5+ret10)/vol20","bollinger_rsi_interaction\n(bb_pos−0.5)×(rsi−50)/50","vol_adjusted_momentum\nret3/vol5","trend_vol_interaction\ntrend_strength/vol20"];
  composites.forEach((c, i) => {
    s.addShape(pres.shapes.RECTANGLE, { x:0.22+i*2.47, y:4.6, w:2.3, h:0.82, fill:{color:C.white}, shadow:makeShadow() });
    s.addText(c, { x:0.22+i*2.47, y:4.62, w:2.3, h:0.78, fontSize:8, color:"1B8A4E", align:"center", valign:"middle", bold:true });
  });
}

// ══════════════════════════════════════════════════════════════════════
// SLIDE 6 — Direction Prediction — How It Works
// ══════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:1.0, fill:{color:C.navy} });
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:0.08, h:5.625, fill:{color:"1B8A4E"} });

  badge(s, 0.25, 0.28, "MODULE 2", "1B8A4E");
  s.addText("Direction Prediction  —  Model Architecture", {
    x:0.2, y:0.6, w:9.5, h:0.42, fontSize:22, bold:true, color:C.white
  });

  // flow: Data → Features → Anomaly context → Routing → Prediction
  const flow = [
    { label:"90 days\n1h OHLCV", color:C.teal,   x:0.12 },
    { label:"Build 22\nFeatures", color:"5B4FCF",  x:2.1  },
    { label:"Anomaly\nContext", color:C.orange,   x:4.08 },
    { label:"Regime\nRouting", color:"8B5E3C",   x:6.06 },
    { label:"UP / DOWN\n+ Confidence", color:"1B8A4E", x:8.04 },
  ];
  flow.forEach(f => {
    s.addShape(pres.shapes.RECTANGLE, { x:f.x, y:1.1, w:1.82, h:0.82, fill:{color:f.color}, shadow:makeShadow() });
    s.addText(f.label, { x:f.x, y:1.1, w:1.82, h:0.82, fontSize:9, bold:true, color:C.white, align:"center", valign:"middle", margin:0.04 });
  });
  for(let i=0;i<4;i++) {
    s.addShape(pres.shapes.LINE, { x:1.94+i*1.98, y:1.51, w:0.16, h:0, line:{color:C.silver, width:2} });
  }

  // detail boxes
  const boxes = [
    {
      title:"Anomaly Context Injection", color:C.orange, x:0.12, y:2.1, w:3.1,
      items:["IsolationForest (n=150, contamination=12%)","Scores on 8 anomaly-input features","anomaly_score, anomaly_rank, anomaly_flag","External score from Isolation Forest passed in"]
    },
    {
      title:"Regime-Aware Model Routing", color:"8B5E3C", x:3.38, y:2.1, w:3.1,
      items:["Three models trained per prediction cycle","GLOBAL model on full history","ANOM model on anomalous bars only","NORM model on normal bars only → best-fit selected"]
    },
    {
      title:"Gradient Boosting Classifier", color:"1B8A4E", x:6.65, y:2.1, w:3.22,
      items:["n_estimators=250, max_depth=3","learning_rate=0.04, subsample=0.85","StandardScaler + Pipeline","Sample weights: class balance × recency ramp"]
    },
  ];
  boxes.forEach(b => {
    s.addShape(pres.shapes.RECTANGLE, { x:b.x, y:b.y, w:b.w, h:3.35, fill:{color:C.card}, shadow:makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x:b.x, y:b.y, w:b.w, h:0.3, fill:{color:b.color} });
    s.addText(b.title, { x:b.x, y:b.y, w:b.w, h:0.3, fontSize:8.5, bold:true, color:C.white, align:"center", valign:"middle", margin:0 });
    b.items.forEach((item, j) => {
      s.addShape(pres.shapes.OVAL, { x:b.x+0.12, y:b.y+0.48+j*0.72, w:0.1, h:0.1, fill:{color:b.color} });
      s.addText(item, { x:b.x+0.28, y:b.y+0.42+j*0.72, w:b.w-0.38, h:0.65, fontSize:9, color:C.gray, valign:"top" });
    });
  });

  // label: prediction target
  s.addShape(pres.shapes.RECTANGLE, { x:0.12, y:5.15, w:9.76, h:0.38, fill:{color:"E8F4FF"}, shadow:makeShadow() });
  s.addText("🎯  Label: direction = 1 (UP) if close price 3 bars ahead is higher than current; 0 (DOWN) otherwise", {
    x:0.15, y:5.15, w:9.7, h:0.38, fontSize:9.5, color:C.navy, valign:"middle", bold:true
  });
}

// ══════════════════════════════════════════════════════════════════════
// SLIDE 7 — Backtester
// ══════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:1.0, fill:{color:C.navy} });
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:0.08, h:5.625, fill:{color:"8B5E3C"} });

  badge(s, 0.25, 0.28, "MODULE 3", "8B5E3C");
  s.addText("Walk-Forward Backtester", {
    x:0.2, y:0.6, w:9.5, h:0.42, fontSize:22, bold:true, color:C.white
  });

  // left: walk-forward diagram
  s.addShape(pres.shapes.RECTANGLE, { x:0.12, y:1.1, w:4.6, h:4.42, fill:{color:C.card}, shadow:makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x:0.12, y:1.1, w:4.6, h:0.32, fill:{color:"8B5E3C"} });
  s.addText("Walk-Forward Training Logic", { x:0.12, y:1.1, w:4.6, h:0.32, fontSize:10, bold:true, color:C.white, align:"center", valign:"middle", margin:0 });

  // train/test windows
  const wColors = ["1B6CA8","2879BA","3586CB","4293DC","4FA0ED"];
  for(let i=0;i<5;i++) {
    const wy = 1.55 + i*0.54;
    // train bar
    s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:wy, w:2.8+i*0.08, h:0.35, fill:{color:wColors[i]} });
    s.addText("TRAIN", { x:0.3, y:wy, w:2.8+i*0.08, h:0.35, fontSize:8, bold:true, color:C.white, align:"center", valign:"middle", margin:0 });
    // predict bar
    s.addShape(pres.shapes.RECTANGLE, { x:3.15+i*0.08, y:wy, w:0.55, h:0.35, fill:{color:C.orange} });
    s.addText("PRED", { x:3.15+i*0.08, y:wy, w:0.55, h:0.35, fontSize:7, bold:true, color:C.white, align:"center", valign:"middle", margin:0 });
    s.addText(`Step ${i+1}`, { x:3.8+i*0.08, y:wy+0.06, w:0.6, h:0.28, fontSize:7.5, color:C.gray });
  }
  s.addText("→ Re-trains every 6 steps  |  Step size = 4 bars", { x:0.2, y:4.45, w:4.3, h:0.3, fontSize:8.5, color:C.teal, italic:true });

  // ensemble info
  s.addText("Ensemble: Gradient Boosting + Logistic Regression + Random Forest", { x:0.2, y:4.82, w:4.3, h:0.28, fontSize:8.5, color:C.navy, bold:true });
  s.addText("Weights computed from CV log-loss quality × directional accuracy above chance", { x:0.2, y:5.1, w:4.3, h:0.28, fontSize:8, color:C.gray });

  // right: risk controls
  s.addShape(pres.shapes.RECTANGLE, { x:5.0, y:1.1, w:4.82, h:4.42, fill:{color:C.card}, shadow:makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x:5.0, y:1.1, w:4.82, h:0.32, fill:{color:C.navy} });
  s.addText("Risk Controls & Trade Gates", { x:5.0, y:1.1, w:4.82, h:0.32, fontSize:10, bold:true, color:C.white, align:"center", valign:"middle", margin:0 });

  const risks = [
    { label:"Min Confidence Gate", val:"≥ 64% confidence required to trade", color:C.teal },
    { label:"Expected Edge Gate", val:"≥ 0.10% edge vs cost required", color:"5B4FCF" },
    { label:"Anomaly Weight Floor", val:"Anomaly rank ≥ 0.20 to pass", color:C.orange },
    { label:"Trade Cooldown", val:"Min 3-bar gap between trades", color:"1B8A4E" },
    { label:"Stop-Loss", val:"−3% hard cap per trade", color:C.red },
    { label:"Kelly-Lite Sizing", val:"Fraction = Kelly × vol penalty", color:"8B5E3C" },
    { label:"Drawdown Kill Switch", val:"Stop trading if −30% drawdown hit", color:C.red },
  ];
  risks.forEach((r, i) => {
    const ry = 1.52 + i * 0.54;
    s.addShape(pres.shapes.RECTANGLE, { x:5.12, y:ry, w:0.22, h:0.22, fill:{color:r.color} });
    s.addText(r.label, { x:5.42, y:ry, w:2.4, h:0.22, fontSize:9, bold:true, color:r.color, valign:"middle", margin:0 });
    s.addText(r.val,   { x:5.42, y:ry+0.23, w:4.3, h:0.22, fontSize:8.5, color:C.gray, valign:"top" });
  });
}

// ══════════════════════════════════════════════════════════════════════
// SLIDE 8 — Full Signal Summary + Output
// ══════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.white };
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:1.0, fill:{color:C.navy} });
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:0.08, h:5.625, fill:{color:C.accent} });

  badge(s, 0.25, 0.28, "OUTPUT & SIGNALS", C.teal);
  s.addText("What the System Outputs Per Stock", {
    x:0.2, y:0.6, w:9.5, h:0.42, fontSize:22, bold:true, color:C.white
  });

  // anomaly output card
  s.addShape(pres.shapes.RECTANGLE, { x:0.12, y:1.1, w:4.6, h:4.42, fill:{color:C.card}, shadow:makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x:0.12, y:1.1, w:4.6, h:0.32, fill:{color:C.orange} });
  s.addText("Anomaly Detection Output", { x:0.12, y:1.1, w:4.6, h:0.32, fontSize:10, bold:true, color:C.white, align:"center", valign:"middle", margin:0 });

  const aOut = [
    ["Anomaly Score", "Isolation Forest decision_function()"],
    ["Last Bar Time", "Timestamp of latest intra-day bar"],
    ["Today Volume", "Parsed as K / M suffix"],
    ["Avg Volume 5d", "5-day rolling average daily volume"],
    ["Avg Volume 20d", "20-day rolling average daily volume"],
    ["Volatility 5 bars", "Std dev of last 5 close prices"],
    ["Volatility 20 bars", "Std dev of last 20 close prices"],
  ];
  aOut.forEach(([k, v], i) => {
    const ay = 1.52 + i * 0.54;
    s.addText(k+":", { x:0.22, y:ay, w:1.8, h:0.28, fontSize:9, bold:true, color:C.orange, valign:"middle" });
    s.addText(v,      { x:2.05, y:ay, w:2.55, h:0.28, fontSize:9, color:C.gray, valign:"middle" });
    if(i<aOut.length-1) s.addShape(pres.shapes.LINE, { x:0.22, y:ay+0.3, w:4.35, h:0, line:{color:C.silver, width:0.5} });
  });

  // direction output card
  s.addShape(pres.shapes.RECTANGLE, { x:5.0, y:1.1, w:4.82, h:4.42, fill:{color:C.card}, shadow:makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x:5.0, y:1.1, w:4.82, h:0.32, fill:{color:"1B8A4E"} });
  s.addText("Direction Prediction Output", { x:5.0, y:1.1, w:4.82, h:0.32, fontSize:10, bold:true, color:C.white, align:"center", valign:"middle", margin:0 });

  const dOut = [
    ["Direction", "UP / DOWN (3-bar lookahead label)"],
    ["Confidence", "Model probability 0.0 – 1.0"],
    ["RSI", "14-period RSI value"],
    ["MACD Hist", "MACD – Signal line delta"],
    ["OBV Slope", "3-bar diff of On-Balance Volume"],
    ["BB Position", "Close within Bollinger Band range"],
    ["Volume Ratio 5×", "Today / 5-day avg volume ratio"],
    ["Regime Model", "GLOBAL / ANOM / NORM routing"],
  ];
  dOut.forEach(([k, v], i) => {
    const dy = 1.52 + i * 0.49;
    s.addText(k+":", { x:5.1, y:dy, w:1.9, h:0.25, fontSize:9, bold:true, color:"1B8A4E", valign:"middle" });
    s.addText(v,      { x:7.02, y:dy, w:2.7, h:0.25, fontSize:9, color:C.gray, valign:"middle" });
    if(i<dOut.length-1) s.addShape(pres.shapes.LINE, { x:5.1, y:dy+0.27, w:4.6, h:0, line:{color:C.silver, width:0.5} });
  });
}

// ══════════════════════════════════════════════════════════════════════
// SLIDE 9 — Summary
// ══════════════════════════════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: C.navy };
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0, w:10, h:0.06, fill:{color:C.accent} });
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:0.06, w:0.08, h:5.565, fill:{color:C.teal} });

  s.addText("Key Takeaways", {
    x:0.3, y:0.2, w:9, h:0.6, fontSize:28, bold:true, color:C.white, charSpacing:2
  });
  s.addShape(pres.shapes.RECTANGLE, { x:0.3, y:0.82, w:2.5, h:0.04, fill:{color:C.accent} });

  const takeaways = [
    { icon:"🔍", title:"Two-Stage Intelligence", body:"Isolation Forest finds unusual stocks first; Gradient Boosting then predicts direction — each stage informs the other.", color:C.teal },
    { icon:"⚡", title:"22 Engineered Signals", body:"Price returns, volume ratios, OBV, RSI, MACD, Bollinger, VWAP, volatility, regime strength — all fused into one prediction.", color:C.accent },
    { icon:"🧠", title:"Regime-Aware Routing", body:"Three specialized models (GLOBAL / ANOM / NORM) are trained per stock — the right model is picked based on current market regime.", color:C.orange },
    { icon:"🛡", title:"Robust Risk Controls", body:"Walk-forward training + Kelly sizing + stop-loss + drawdown kill switch + confidence/edge gates keep risk in check.", color:"5B4FCF" },
  ];

  takeaways.forEach((t, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.25 + col * 4.88;
    const y = 1.0 + row * 2.2;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w:4.65, h:2.0, fill:{color:"0D2A3D"}, shadow:makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w:0.07, h:2.0, fill:{color:t.color} });
    s.addText(t.icon,  { x:x+0.15, y:y+0.15, w:0.55, h:0.55, fontSize:22, align:"center" });
    s.addText(t.title, { x:x+0.7, y:y+0.15, w:3.8, h:0.4, fontSize:13, bold:true, color:t.color, valign:"middle" });
    s.addText(t.body,  { x:x+0.15, y:y+0.62, w:4.35, h:1.25, fontSize:10, color:C.muted, valign:"top" });
  });

  s.addText("Built on Surpriver OSS · Extended with DirectionPredictor & Walk-Forward Backtester", {
    x:0.3, y:5.25, w:9.4, h:0.28, fontSize:8.5, color:C.muted, align:"center", italic:true
  });
  s.addShape(pres.shapes.RECTANGLE, { x:0, y:5.525, w:10, h:0.1, fill:{color:C.teal} });
}

pres.writeFile({ fileName: "Surpriver_Presentation.pptx" })
  .then(() => console.log("DONE"))
  .catch(e => console.error(e));