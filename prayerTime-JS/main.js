// ==========================================
// prayerTime-JS - Controller
// ==========================================

function getTimes(city = "Jenin") {
  // Select DOM element
  const citySelect = document.getElementById("citySelect");
  if (citySelect) {
    citySelect.value = city;
  }

  // Get current date dynamically (Format: DD-MM-YYYY)
  const today = new Date();
  const day = String(today.getDate()).padStart(2, "0");
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const year = today.getFullYear();
  const formattedDate = `${day}-${month}-${year}`;

  // Display date in UI
  const dateDisplay = document.getElementById("currentDateDisplay");
  if (dateDisplay) {
    dateDisplay.textContent = today.toLocaleDateString("ar-EG", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  // Fetch timings from Aladhan API
  fetch(
    `https://api.aladhan.com/v1/timingsByCity/${formattedDate}?city=${city}&country=Palestine&method=3`
  )
    .then((res) => {
      if (!res.ok) throw new Error("Failed to fetch timings");
      return res.json();
    })
    .then((data) => {
      if (data && data.data && data.data.timings) {
        fillTimes(data.data.timings);
      }
    })
    .catch((error) => {
      console.error("Error fetching prayer times:", error);
      alert("حدث خطأ أثناء تحميل مواقيت الصلاة. يرجى التحقق من اتصالك بالإنترنت.");
    });
}

function fillTimes(times) {
  const prayers = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];
  prayers.forEach((prayer) => {
    const el = document.getElementById(prayer);
    if (el && times[prayer]) {
      // Convert 24h format to 12h readable Arabic format if preferred
      el.textContent = formatTime(times[prayer]);
    }
  });
}

// Convert 24-hour time to friendly 12-hour AM/PM format
function formatTime(time24) {
  if (!time24) return "";
  const [hourStr, minuteStr] = time24.split(":");
  let hour = parseInt(hourStr, 10);
  const period = hour >= 12 ? "م" : "ص";
  hour = hour % 12;
  hour = hour ? hour : 12; // The hour '0' should be '12'
  return `${hour}:${minuteStr} ${period}`;
}

// Setup Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  const citySelect = document.getElementById("citySelect");
  if (citySelect) {
    citySelect.addEventListener("change", function () {
      getTimes(this.value);
    });
  }
  getTimes();
});
