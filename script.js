document.addEventListener("DOMContentLoaded", function () {

  // MOBILE MENU
  const menuButton = document.querySelector(".menu-btn");
  const navigation = document.querySelector(".nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      navigation.classList.toggle("show");
      menuButton.textContent =
        navigation.classList.contains("show") ? "✕" : "☰";
    });

    navigation.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navigation.classList.remove("show");
        menuButton.textContent = "☰";
      });
    });
  }

  // SEARCH
  const searchInput = document.getElementById("siteSearch");
  const searchButton = document.getElementById("searchBtn");
  const searchMessage = document.getElementById("searchMessage");

  function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    const items = document.querySelectorAll(".searchable");

    if (!query) {
      items.forEach(item => item.classList.remove("search-hidden"));
      searchMessage.textContent = "Please enter something to search.";
      return;
    }

    let count = 0;

    items.forEach(function (item) {
      const text = (
        item.innerText + " " +
        (item.dataset.keywords || "")
      ).toLowerCase();

      const matched = text.includes(query);
      item.classList.toggle("search-hidden", !matched);

      if (matched) count++;
    });

    searchMessage.textContent = count
      ? count + " matching result(s) found."
      : "No results found. Try another keyword.";

    const firstMatch = document.querySelector(
      ".searchable:not(.search-hidden)"
    );

    if (firstMatch) {
      firstMatch.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  }

  if (searchButton) {
    searchButton.addEventListener("click", performSearch);
  }

  if (searchInput) {
    searchInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") performSearch();
    });

    searchInput.addEventListener("input", function () {
      if (!searchInput.value.trim()) {
        document.querySelectorAll(".searchable").forEach(item => {
          item.classList.remove("search-hidden");
        });

        searchMessage.textContent =
          "Search across MyDigitalHub services";
      }
    });
  }

  // TOOL WINDOW
  const workspace = document.getElementById("toolWorkspace");
  const panels = document.querySelectorAll(".tool-panel");

  document.querySelectorAll("[data-tool]").forEach(function (button) {
    button.addEventListener("click", function () {
      const tool = button.dataset.tool;

      panels.forEach(panel => panel.hidden = true);

      const selectedPanel = document.getElementById(tool + "Tool");

      if (selectedPanel) {
        workspace.hidden = false;
        selectedPanel.hidden = false;

        workspace.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  document.getElementById("closeTool").addEventListener("click", function () {
    workspace.hidden = true;
  });

  // WORD COUNTER
  const wordInput = document.getElementById("wordInput");

  wordInput.addEventListener("input", function () {
    const text = wordInput.value.trim();

    const words = text ? text.split(/\s+/).length : 0;
    const characters = wordInput.value.length;
    const sentences = text
      ? (text.match(/[.!?]+(?=\s|$)/g) || []).length
      : 0;

    document.getElementById("wordCount").textContent = words;
    document.getElementById("charCount").textContent = characters;
    document.getElementById("sentenceCount").textContent = sentences;
  });

  // AGE CALCULATOR
  document.getElementById("calculateAge").addEventListener("click", function () {
    const value = document.getElementById("birthDate").value;
    const result = document.getElementById("ageResult");

    if (!value) {
      result.textContent = "Please select your date of birth.";
      return;
    }

    const birth = new Date(value + "T00:00:00");
    const today = new Date();

    if (Number.isNaN(birth.getTime()) || birth > today) {
      result.textContent = "Please enter a valid birth date.";
      return;
    }

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const previousMonth = new Date(
        today.getFullYear(),
        today.getMonth(),
        0
      );
      days += previousMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    result.textContent =
      years + " Years, " + months + " Months, " + days + " Days";
  });

  // GST CALCULATOR
  document.getElementById("calculateGST").addEventListener("click", function () {
    const amount = Number(document.getElementById("gstAmount").value);
    const rate = Number(document.getElementById("gstRate").value);
    const result = document.getElementById("gstResult");

    if (!Number.isFinite(amount) || amount <= 0) {
      result.textContent = "Please enter a valid amount greater than zero.";
      return;
    }

    const gst = amount * rate / 100;
    const total = amount + gst;

    result.innerHTML =
      "Original Amount: ₹" + amount.toFixed(2) +
      "<br>GST (" + rate + "%): ₹" + gst.toFixed(2) +
      "<br><strong>Total Amount: ₹" + total.toFixed(2) + "</strong>";
  });

  // QR GENERATOR
  document.getElementById("generateQR").addEventListener("click", function () {
    const value = document.getElementById("qrInput").value.trim();
    const result = document.getElementById("qrResult");

    result.replaceChildren();

    if (!value) {
      result.textContent = "Please enter text or a URL.";
      return;
    }

    const image = document.createElement("img");
    image.alt = "Generated QR Code";
    image.src =
      "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=" +
      encodeURIComponent(value);

    image.onerror = function () {
      result.textContent = "QR generation failed. Please check your internet connection.";
    };

    const download = document.createElement("a");
    download.textContent = "Download QR Code";
    download.href = image.src;
    download.download = "mydigitalhub-qr.png";
    download.target = "_blank";
    download.rel = "noopener";

    result.appendChild(image);
    result.appendChild(download);
  });

});
