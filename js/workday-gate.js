(function () {
  var PAGE_PASS = "1234";
  var STORAGE_KEY = "workdayAccess";

  function isUnlocked() {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  }

  function setUnlocked() {
    sessionStorage.setItem(STORAGE_KEY, "1");
  }

  function unlockPage() {
    document.documentElement.classList.remove("page-locked");
  }

  var gate = document.getElementById("workday-gate");
  if (!gate) {
    return;
  }

  if (isUnlocked()) {
    return;
  }

  document.documentElement.classList.add("page-locked");

  var form = document.getElementById("workday-gate-form");
  var input = document.getElementById("workday-gate-password");
  var errorEl = document.getElementById("workday-gate-error");

  if (!form || !input) {
    return;
  }

  input.focus();

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (input.value === PAGE_PASS) {
      setUnlocked();
      errorEl.hidden = true;
      unlockPage();
      return;
    }
    errorEl.hidden = false;
    input.focus();
    input.select();
  });
})();
