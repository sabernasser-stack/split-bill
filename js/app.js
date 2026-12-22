/* Split — bill splitter demo logic. Author: Eng Saber. */
(function () {
  "use strict";
  var people = [
    { name: "Saber", weight: 1 },
    { name: "Mariam", weight: 1 },
    { name: "Omar", weight: 1 }
  ];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var list = $("#people"), warn = $("#warn");
  var year = $("#year"); if (year) year.textContent = new Date().getFullYear();

  function money(n) { return n.toFixed(2); }

  function render() {
    list.innerHTML = "";
    people.forEach(function (p, i) {
      var li = document.createElement("li");
      li.className = "person";
      li.innerHTML =
        '<input type="text" data-i="' + i + '" data-k="name" value="' + p.name.replace(/"/g, "&quot;") + '" aria-label="Name" placeholder="Name" />' +
        '<input class="weight" type="number" min="0" step="1" data-i="' + i + '" data-k="weight" value="' + p.weight + '" aria-label="Weight" />' +
        '<span class="share" data-share="' + i + '">0.00</span>' +
        '<button class="del" type="button" data-del="' + i + '" aria-label="Remove person">×</button>';
      list.appendChild(li);
    });
    calculate();
  }

  function calculate() {
    var total = Math.max(0, Number($("#total").value) || 0);
    var tipPct = Math.max(0, Number($("#tip").value) || 0);
    var roundTo = Math.max(0, Number($("#round").value) || 0);
    var tip = total * tipPct / 100;
    var grand = total + tip;
    var weightSum = people.reduce(function (s, p) { return s + Math.max(0, Number(p.weight) || 0); }, 0);

    warn.hidden = people.length > 0 && weightSum > 0;
    if (weightSum <= 0) warn.textContent = "Give at least one person a weight above zero.";

    var shares = people.map(function (p) {
      var raw = weightSum > 0 ? grand * (Math.max(0, Number(p.weight) || 0) / weightSum) : 0;
      var value = roundTo > 0 ? Math.ceil(raw / roundTo) * roundTo : Math.round(raw * 100) / 100;
      return value;
    });

    people.forEach(function (p, i) {
      var el = list.querySelector('[data-share="' + i + '"]');
      if (el) el.textContent = money(shares[i]);
    });

    var collected = shares.reduce(function (a, b) { return a + b; }, 0);
    var each = people.length ? grand / people.length : 0;
    $("#each").textContent = money(roundTo > 0 ? (shares[0] || 0) : each);
    $("#s-bill").textContent = money(total);
    $("#s-tip").textContent = money(tip);
    $("#s-total").textContent = money(grand);
    $("#s-each").textContent = money(each);
    $("#s-left").textContent = money(collected - grand);
  }

  list.addEventListener("input", function (event) {
    var input = event.target.closest("input");
    if (!input) return;
    var p = people[Number(input.dataset.i)];
    if (!p) return;
    if (input.dataset.k === "name") p.name = input.value;
    else p.weight = Number(input.value);
    if (input.dataset.k === "weight") calculate();
  });

  list.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && event.target.matches('input[type="text"]')) {
      event.preventDefault();
      addPerson();
    }
  });

  list.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-del]");
    if (!btn) return;
    people.splice(Number(btn.dataset.del), 1);
    render();
  });

  function addPerson() {
    people.push({ name: "Person " + (people.length + 1), weight: 1 });
    render();
    var inputs = list.querySelectorAll('input[type="text"]');
    var last = inputs[inputs.length - 1];
    if (last) { last.focus(); last.select(); }
  }

  $("#add-person").addEventListener("click", addPerson);
  ["#total", "#tip", "#round"].forEach(function (sel) { $(sel).addEventListener("input", calculate); });

  document.querySelector(".chips").addEventListener("click", function (event) {
    var chip = event.target.closest(".chip");
    if (!chip) return;
    Array.prototype.forEach.call(document.querySelectorAll(".chip"), function (c) { c.classList.toggle("is-on", c === chip); });
    $("#tip").value = chip.dataset.tip;
    calculate();
  });

  $("#copy").addEventListener("click", function () {
    var total = Math.max(0, Number($("#total").value) || 0);
    var tipPct = Math.max(0, Number($("#tip").value) || 0);
    var grand = total + total * tipPct / 100;
    var lines = ["Bill split", "Total: " + money(grand) + " (tip " + tipPct + "%)", ""];
    people.forEach(function (p, i) {
      var el = list.querySelector('[data-share="' + i + '"]');
      lines.push(p.name + ": " + (el ? el.textContent : "0.00"));
    });
    var text = lines.join("\n");
    var toast = document.querySelector(".toast");
    if (!toast) { toast = document.createElement("div"); toast.className = "toast"; document.body.appendChild(toast); }
    function flash(msg) {
      toast.textContent = msg; toast.classList.add("show");
      clearTimeout(toast._t); toast._t = setTimeout(function () { toast.classList.remove("show"); }, 1600);
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(function () { flash("Breakdown copied"); }, function () { flash("Copy failed — select it manually"); });
    } else { flash("Copy not available here"); }
  });

  render();
})();
