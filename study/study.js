(function () {
  function flash(button, text, duration) {
    var original = button.textContent;
    button.textContent = text;
    button.disabled = true;
    setTimeout(function () {
      button.textContent = original;
      button.disabled = false;
    }, duration || 1200);
  }

  function copyCode(code) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(code);
    }
    var textarea = document.createElement("textarea");
    textarea.value = code;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    return Promise.resolve();
  }

  document.addEventListener("click", function (event) {
    var copyBtn = event.target.closest(".copy-btn");
    if (copyBtn) {
      copyCode(copyBtn.dataset.code || "").then(function () {
        flash(copyBtn, "복사됨!");
      });
      return;
    }

    var runBtn = event.target.closest(".run-btn");
    if (runBtn) {
      copyCode(runBtn.dataset.code || "").then(function () {
        flash(runBtn, "복사됨, 여는 중…");
        window.open(runBtn.dataset.compiler, "_blank", "noopener");
      });
    }
  });
})();
