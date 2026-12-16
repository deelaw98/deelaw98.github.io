/* ==========================================================================
   Small SVG charts for project pages (no library).

   Each chart is a <div class="viz" data-chart="line|scatter|bar"
   data-source="id-of-a-json-script">. Charts are drawn at the real width of
   their box, so labels stay readable on a phone, and they redraw when the
   box is resized or the theme changes. Every chart also has a data table in
   the page, which works without JavaScript.
   ========================================================================== */

(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"];

  /* ---------- Helpers ---------- */

  function el(name, attrs, parent) {
    var node = document.createElementNS(SVG_NS, name);
    for (var key in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, key)) node.setAttribute(key, attrs[key]);
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function text(parent, x, y, value, attrs) {
    var node = el("text", attrs || {}, parent);
    node.setAttribute("x", x);
    node.setAttribute("y", y);
    node.textContent = value;
    return node;
  }

  var intFormat = new Intl.NumberFormat("en-US");

  var FORMATS = {
    int: function (v) { return intFormat.format(Math.round(v)); },
    pct1: function (v) { return (v * 100).toFixed(1) + "%"; },
    usd2: function (v) { return "$" + v.toFixed(2); }
  };

  var TICK_FORMATS = {
    int: function (v) { return v >= 1000 ? intFormat.format(v / 1000) + "K" : String(v); },
    pct1: function (v) { return (v * 100).toFixed(0) + "%"; },
    usd2: function (v) { return "$" + v; },
    num: function (v) { return String(v); }
  };

  // "Nice" tick values from 0 to at least max.
  function niceTicks(max, count) {
    var raw = max / count;
    var power = Math.pow(10, Math.floor(Math.log10(raw)));
    var steps = [1, 2, 2.5, 5, 10];
    var step = power;
    for (var i = 0; i < steps.length; i++) {
      if (steps[i] * power >= raw) { step = steps[i] * power; break; }
    }
    var ticks = [];
    for (var v = 0; v <= max + step * 0.999; v += step) ticks.push(Math.round(v * 1e6) / 1e6);
    return ticks;
  }

  function colors(root) {
    var s = getComputedStyle(root);
    return {
      text: s.getPropertyValue("--color-text").trim(),
      muted: s.getPropertyValue("--color-muted").trim(),
      grid: s.getPropertyValue("--color-border").trim(),
      surface: s.getPropertyValue("--color-surface").trim(),
      series: [s.getPropertyValue("--series-1").trim(), s.getPropertyValue("--series-2").trim()]
    };
  }

  // Charts are drawn at the width of the plot area inside the box.
  function plotWidth(box) {
    return Math.floor(box.querySelector(".viz-plot").clientWidth);
  }

  /* ---------- Tooltip ---------- */

  function tooltip(box) {
    var tip = box.querySelector(".viz-tooltip");
    if (!tip) {
      tip = document.createElement("div");
      tip.className = "viz-tooltip";
      tip.setAttribute("role", "status");
      box.appendChild(tip);
    }
    return {
      // x and y are in chart coordinates; convert them to the box.
      show: function (html, x, y) {
        var plot = box.querySelector(".viz-plot");
        x += plot.offsetLeft;
        y += plot.offsetTop;
        tip.innerHTML = html;
        tip.classList.add("is-visible");
        var w = tip.offsetWidth, h = tip.offsetHeight, bw = box.clientWidth;
        var left = x + 14;
        if (left + w > bw - 4) left = x - w - 14;
        if (left < 4) left = Math.max(4, Math.min(bw - w - 4, x - w / 2));
        var top = y - h - 12;
        if (top < 4) top = y + 16;
        tip.style.left = left + "px";
        tip.style.top = top + "px";
      },
      hide: function () { tip.classList.remove("is-visible"); }
    };
  }

  function pointer(svg, event) {
    var r = svg.getBoundingClientRect();
    return { x: event.clientX - r.left, y: event.clientY - r.top };
  }

  /* ---------- Line chart (months on x, one line per series) ---------- */

  function drawLine(box, data, c) {
    var width = plotWidth(box);
    var narrow = width < 520;
    var height = Math.round(Math.max(250, Math.min(380, width * 0.58)));
    var fmt = FORMATS[data.format];
    var tickFmt = TICK_FORMATS[data.format];
    var m = { top: 14, right: 46, bottom: 30, left: narrow ? 40 : 52 };
    var pw = width - m.left - m.right;
    var ph = height - m.top - m.bottom;

    var max = 0;
    data.series.forEach(function (s) { s.values.forEach(function (v) { if (v > max) max = v; }); });
    var ticks = niceTicks(max, narrow ? 4 : 5);
    var top = ticks[ticks.length - 1];
    var n = data.series[0].values.length;
    function x(i) { return m.left + (pw * i) / (n - 1); }
    function y(v) { return m.top + ph - (ph * v) / top; }

    var svg = el("svg", { width: width, height: height, viewBox: "0 0 " + width + " " + height,
      "aria-hidden": "true", focusable: "false" });

    ticks.forEach(function (t) {
      el("line", { x1: m.left, x2: m.left + pw, y1: y(t), y2: y(t), stroke: c.grid,
        "stroke-width": 1, "shape-rendering": "crispEdges" }, svg);
      text(svg, m.left - 8, y(t) + 4, tickFmt(t), { "text-anchor": "end", fill: c.muted, class: "viz-tick" });
    });
    for (var i = 0; i < n; i++) {
      if (narrow && i % 2 === 1) continue;
      text(svg, x(i), m.top + ph + 20, MONTHS[i], { "text-anchor": "middle", fill: c.muted, class: "viz-tick" });
    }

    var cross = el("line", { y1: m.top, y2: m.top + ph, stroke: c.muted, "stroke-width": 1,
      "stroke-dasharray": "3 3", visibility: "hidden" }, svg);

    var dots = [];
    data.series.forEach(function (s, k) {
      var d = s.values.map(function (v, j) { return (j ? "L" : "M") + x(j).toFixed(1) + " " + y(v).toFixed(1); }).join(" ");
      el("path", { d: d, fill: "none", stroke: c.series[k], "stroke-width": 2.25,
        "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
      s.values.forEach(function (v, j) {
        el("circle", { cx: x(j), cy: y(v), r: 3.5, fill: c.series[k], stroke: c.surface, "stroke-width": 2 }, svg);
      });
      var last = s.values[n - 1];
      text(svg, x(n - 1) + 9, y(last) + 4, s.name, { fill: c.text, class: "viz-end-label" });
      dots.push(el("circle", { r: 5.5, fill: c.series[k], stroke: c.surface, "stroke-width": 2,
        visibility: "hidden" }, svg));
    });

    // Keep the two end labels apart if the lines end close together.
    var labels = svg.querySelectorAll(".viz-end-label");
    if (labels.length === 2) {
      var a = parseFloat(labels[0].getAttribute("y")), b = parseFloat(labels[1].getAttribute("y"));
      if (Math.abs(a - b) < 14) {
        var mid = (a + b) / 2, up = a < b ? 0 : 1;
        labels[up].setAttribute("y", mid - 7);
        labels[1 - up].setAttribute("y", mid + 7);
      }
    }

    var hit = el("rect", { x: m.left - 10, y: 0, width: pw + 20, height: height, fill: "transparent" }, svg);
    var tip = tooltip(box);
    function move(event) {
      var p = pointer(svg, event);
      var j = Math.max(0, Math.min(n - 1, Math.round(((p.x - m.left) / pw) * (n - 1))));
      cross.setAttribute("x1", x(j));
      cross.setAttribute("x2", x(j));
      cross.setAttribute("visibility", "visible");
      var rows = data.series.map(function (s, k) {
        dots[k].setAttribute("cx", x(j));
        dots[k].setAttribute("cy", y(s.values[j]));
        dots[k].setAttribute("visibility", "visible");
        return '<span class="viz-tooltip-row"><i style="background:' + c.series[k] + '"></i>' +
          s.name + ": <strong>" + fmt(s.values[j]) + "</strong></span>";
      });
      tip.show("<strong>" + MONTHS_LONG[j] + "</strong>" + rows.join(""), x(j), Math.min.apply(null,
        data.series.map(function (s) { return y(s.values[j]); })));
    }
    function leave() {
      cross.setAttribute("visibility", "hidden");
      dots.forEach(function (d) { d.setAttribute("visibility", "hidden"); });
      tip.hide();
    }
    hit.addEventListener("pointermove", move);
    hit.addEventListener("pointerdown", move);
    hit.addEventListener("pointerleave", leave);
    return svg;
  }

  /* ---------- Scatter chart (one panel per year, shared axes) ---------- */

  function drawScatter(box, data, c) {
    var width = plotWidth(box);
    var side = width >= 640;
    var panelW = side ? (width - 24) / 2 : width;
    var panelH = Math.round(Math.max(240, Math.min(340, panelW * 0.75)));
    var titleH = 26;
    var m = { top: 10, right: 12, bottom: 30, left: 40 };
    var pw = panelW - m.left - m.right;
    var ph = panelH - m.top - m.bottom;
    var height = side ? panelH + titleH : (panelH + titleH) * 2 + 18;

    var xTicks = niceTicks(data.xMax, 4);
    var yTicks = niceTicks(data.yMax, 4);
    var xTop = xTicks[xTicks.length - 1], yTop = yTicks[yTicks.length - 1];
    var sizeMax = data.sizeMax;

    var svg = el("svg", { width: width, height: height, viewBox: "0 0 " + width + " " + height,
      "aria-hidden": "true", focusable: "false" });

    var all = [];
    data.panels.forEach(function (panel, p) {
      var ox = side ? p * (panelW + 24) : 0;
      var oy = side ? 0 : p * (panelH + titleH + 18);
      text(svg, ox + m.left, oy + 16, panel.title, { fill: c.text, class: "viz-panel-title" });
      var g = el("g", { transform: "translate(" + ox + "," + (oy + titleH) + ")" }, svg);
      function x(v) { return m.left + (pw * v) / xTop; }
      function y(v) { return m.top + ph - (ph * v) / yTop; }
      yTicks.forEach(function (t) {
        el("line", { x1: m.left, x2: m.left + pw, y1: y(t), y2: y(t), stroke: c.grid,
          "stroke-width": 1, "shape-rendering": "crispEdges" }, g);
        text(g, m.left - 7, y(t) + 4, String(t), { "text-anchor": "end", fill: c.muted, class: "viz-tick" });
      });
      xTicks.forEach(function (t) {
        text(g, x(t), m.top + ph + 20, String(t), { "text-anchor": "middle", fill: c.muted, class: "viz-tick" });
      });
      el("line", { x1: m.left, x2: m.left, y1: m.top, y2: m.top + ph, stroke: c.grid, "stroke-width": 1 }, g);

      // Larger circles first, so small ones stay visible on top.
      var pts = panel.points.slice().sort(function (a, b) { return b[2] - a[2]; });
      pts.forEach(function (pt) {
        var r = 2.5 + 7 * Math.sqrt(pt[2] / sizeMax);
        var cx = x(pt[0] / 60), cy = y(pt[1]);
        el("circle", { cx: cx, cy: cy, r: r.toFixed(2), fill: c.series[pt[3]], "fill-opacity": 0.78,
          stroke: c.surface, "stroke-width": 1.25 }, g);
        all.push({ x: ox + cx, y: oy + titleH + cy, pt: pt, year: panel.year });
      });
    });

    var ring = el("circle", { r: 9, fill: "none", stroke: c.text, "stroke-width": 1.5, visibility: "hidden" }, svg);
    var tip = tooltip(box);
    function move(event) {
      var p = pointer(svg, event), best = null, bestD = 22 * 22;
      all.forEach(function (a) {
        var d = (a.x - p.x) * (a.x - p.x) + (a.y - p.y) * (a.y - p.y);
        if (d < bestD) { bestD = d; best = a; }
      });
      if (!best) { ring.setAttribute("visibility", "hidden"); tip.hide(); return; }
      ring.setAttribute("cx", best.x);
      ring.setAttribute("cy", best.y);
      ring.setAttribute("visibility", "visible");
      var pt = best.pt;
      tip.show("<strong>July 4, " + best.year + "</strong>" +
        '<span class="viz-tooltip-row"><i style="background:' + c.series[pt[3]] + '"></i>' + data.groups[pt[3]] + "</span>" +
        '<span class="viz-tooltip-row">' + (pt[0] / 60).toFixed(1) + " min (" + intFormat.format(pt[0]) + " s), " +
        pt[1] + " miles</span>" +
        '<span class="viz-tooltip-row">Trip total: <strong>' + FORMATS.usd2(pt[2]) + "</strong></span>",
        best.x, best.y);
    }
    function leave() { ring.setAttribute("visibility", "hidden"); tip.hide(); }
    var hit = el("rect", { x: 0, y: 0, width: width, height: height, fill: "transparent" }, svg);
    hit.addEventListener("pointermove", move);
    hit.addEventListener("pointerdown", move);
    hit.addEventListener("pointerleave", leave);
    return svg;
  }

  /* ---------- Horizontal bar chart (sorted, values at bar ends) ---------- */

  function drawBar(box, data, c) {
    var width = plotWidth(box);
    var narrow = width < 480;
    var fmt = FORMATS[data.format];
    var rows = data.labels.map(function (l, i) { return { label: l, value: data.values[i] }; })
      .sort(function (a, b) { return b.value - a.value; });
    var rowH = narrow ? 24 : 26;
    var labelW = narrow ? 112 : 136;
    var valueW = narrow ? 62 : 72;
    var m = { top: 6, bottom: 6 };
    var height = m.top + rows.length * rowH + m.bottom;
    var bw = width - labelW - valueW;
    var max = rows[0].value;

    var svg = el("svg", { width: width, height: height, viewBox: "0 0 " + width + " " + height,
      "aria-hidden": "true", focusable: "false" });
    var tip = tooltip(box);
    el("line", { x1: labelW, x2: labelW, y1: m.top, y2: height - m.bottom, stroke: c.grid, "stroke-width": 1 }, svg);

    rows.forEach(function (r, i) {
      var yTop = m.top + i * rowH;
      var len = Math.max(2, (bw * r.value) / max);
      var barH = rowH - 8;
      var hi = data.highlight && data.highlight.indexOf(r.label) !== -1;
      text(svg, labelW - 8, yTop + rowH / 2 + 4, r.label, { "text-anchor": "end",
        fill: hi ? c.text : c.muted, class: hi ? "viz-tick viz-strong" : "viz-tick" });
      // Bar with a squared start on the axis and a rounded end.
      var y0 = yTop + 4, x0 = labelW + 1, x1 = labelW + 1 + len, rr = Math.min(4, len / 2);
      el("path", { d: "M" + x0 + " " + y0 + " H" + (x1 - rr) + " Q" + x1 + " " + y0 + " " + x1 + " " + (y0 + rr) +
        " V" + (y0 + barH - rr) + " Q" + x1 + " " + (y0 + barH) + " " + (x1 - rr) + " " + (y0 + barH) +
        " H" + x0 + " Z", fill: c.series[0], "fill-opacity": hi || !data.highlight ? 1 : 0.55 }, svg);
      text(svg, x1 + 6, yTop + rowH / 2 + 4, fmt(r.value), { fill: c.text,
        class: hi ? "viz-value viz-strong" : "viz-value" });
      var hit = el("rect", { x: 0, y: yTop, width: width, height: rowH, fill: "transparent" }, svg);
      function show() {
        tip.show("<strong>" + r.label + "</strong>" + '<span class="viz-tooltip-row">' + data.valueName +
          ": <strong>" + fmt(r.value) + "</strong></span>", Math.min(x1, width - 40), yTop + 4);
      }
      hit.addEventListener("pointermove", show);
      hit.addEventListener("pointerdown", show);
      hit.addEventListener("pointerleave", tip.hide);
    });
    return svg;
  }

  /* ---------- Wiring ---------- */

  var DRAW = { line: drawLine, scatter: drawScatter, bar: drawBar };
  var boxes = Array.prototype.slice.call(document.querySelectorAll(".viz[data-chart]"));
  if (!boxes.length) return;

  function render(box) {
    var source = document.getElementById(box.getAttribute("data-source"));
    var draw = DRAW[box.getAttribute("data-chart")];
    if (!source || !draw || !plotWidth(box)) return;
    var data = JSON.parse(source.textContent);
    var plot = box.querySelector(".viz-plot");
    var svg = draw(box, data, colors(document.documentElement));
    plot.innerHTML = "";
    plot.appendChild(svg);
    box.classList.add("is-drawn");
  }

  function renderAll() { boxes.forEach(render); }

  var widths = new WeakMap();
  if ("ResizeObserver" in window) {
    var ro = new ResizeObserver(function (entries) {
      entries.forEach(function (entry) {
        var w = Math.round(entry.contentRect.width);
        if (widths.get(entry.target) !== w) { widths.set(entry.target, w); render(entry.target); }
      });
    });
    boxes.forEach(function (b) { ro.observe(b); });
  } else {
    window.addEventListener("resize", renderAll);
  }
  renderAll();

  // Redraw with the new colors when the theme toggle is used.
  new MutationObserver(renderAll).observe(document.documentElement,
    { attributes: true, attributeFilter: ["data-theme"] });
})();
