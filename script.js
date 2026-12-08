document.addEventListener("DOMContentLoaded", () => {
  const daySelect = document.getElementById("daySelect");
  const timingsList = document.getElementById("timingsList");

  // Schedule data (defaults to Monday-Saturday clinic schedule, closed Sunday)
  const schedule = {
    Monday: [
      { shift: "Morning", time: "9:30 am – 11:30 am" },
      { shift: "Evening", time: "5:00 pm – 6:30 pm" }
    ],
    Tuesday: [
      { shift: "Morning", time: "9:30 am – 11:30 am" },
      { shift: "Evening", time: "5:00 pm – 6:30 pm" }
    ],
    Wednesday: [
      { shift: "Morning", time: "9:30 am – 11:30 am" },
      { shift: "Evening", time: "5:00 pm – 6:30 pm" }
    ],
    Thursday: [
      { shift: "Morning", time: "9:30 am – 11:30 am" },
      { shift: "Evening", time: "5:00 pm – 6:30 pm" }
    ],
    Friday: [
      { shift: "Morning", time: "9:30 am – 11:30 am" },
      { shift: "Evening", time: "5:00 pm – 6:30 pm" }
    ],
    Saturday: [
      { shift: "Morning", time: "9:30 am – 11:30 am" },
      { shift: "Evening", time: "5:00 pm – 6:30 pm" }
    ],
    Sunday: [
      { shift: "Status", time: "Closed (By Appointment Only)" }
    ]
  };

  function renderSchedule(day) {
    const slots = schedule[day] || schedule["Monday"];
    timingsList.innerHTML = slots
      .map(
        (slot) => `
        <div class="timing-row">
          <span class="shift">${slot.shift}</span>
          <span class="time">${slot.time}</span>
        </div>
      `
      )
      .join("");
  }

  // Update timings whenever the user selects a different day
  daySelect.addEventListener("change", (e) => {
    renderSchedule(e.target.value);
  });

  // Clinic Google Maps URL (Update this link once and both the QR & map pin update automatically)
  const clinicMapUrl = "https://www.google.com/maps/search/?api=1&query=Kasarani+Building+Vithal+Mandir+Complex+Agashi+Road+Virar+West";

  // Generate QR code for the location URL
  const locationQrImg = document.getElementById("locationQrImg");
  if (locationQrImg) {
    locationQrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&color=1a1d20&data=${encodeURIComponent(clinicMapUrl)}`;
  }
  // Keep the floating map pin synced with the same URL
  const mapPinBadge = document.querySelector(".map-pin-badge");
  if (mapPinBadge) {
    mapPinBadge.href = clinicMapUrl;
  }
});