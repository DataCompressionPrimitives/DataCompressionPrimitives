(function () {
  "use strict";
  var prose = document.querySelector(".prose");
  if (!prose) return;
  var tables = Array.prototype.slice.call(prose.querySelectorAll("table"));
  if (tables.length === 0) return;

  var toolbar = document.createElement("div");
  toolbar.className = "table-toolbar";
  var input = document.createElement("input");
  input.type = "search";
  input.placeholder = "Filter primitives, statuses, notes or links...";
  input.setAttribute("aria-label", "Filter catalogue tables");
  var count = document.createElement("span");
  count.className = "count";
  toolbar.appendChild(input);
  toolbar.appendChild(count);
  prose.insertBefore(toolbar, tables[0]);

  var rows = [];
  tables.forEach(function (table) {
    table.querySelectorAll("tbody tr").forEach(function (row) {
      rows.push(row);
    });
  });

  function apply() {
    var query = input.value.trim().toLowerCase();
    var visible = 0;
    rows.forEach(function (row) {
      var match = !query || row.textContent.toLowerCase().indexOf(query) !== -1;
      row.style.display = match ? "" : "none";
      if (match) visible++;
    });
    count.textContent = visible + " of " + rows.length + " rows";
  }

  input.addEventListener("input", apply);
  apply();
})();
