(function () {
  // Courtesy gate, not security: keeps the page out of casual view.
  var KEY = "cj-scuba-open";
  function unlock() { document.body.classList.remove("locked"); }
  var form = document.getElementById("gate-form");
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var v = document.getElementById("pw").value.trim().toLowerCase();
    if (v === "hired") {
      try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
      unlock();
      window.scrollTo(0, 0);
      try { window.recordScubaUnlock(); } catch (e) {}
    } else {
      var card = document.querySelector(".gate-card");
      document.getElementById("gate-error").textContent = "That password isn't right. Check the one in my note and try again.";
      card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
    }
  });
  try { if (sessionStorage.getItem(KEY) === "1") { unlock(); } } catch (e) {}
})();
