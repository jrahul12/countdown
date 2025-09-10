    // Set your target date here
    const targetDate = new Date("2026-04-01T00:00:00").getTime();

    function updateCountdown() {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance <= 0) {
        document.getElementById("countdown").innerHTML = "TIME'S UP!";
        clearInterval(timer);
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      document.getElementById("countdown").innerHTML =
        `${days} DAYS ${String(hours).padStart(2, '0')} HR ${String(minutes).padStart(2, '0')} MIN ${String(seconds).padStart(2, '0')} SEC`;
    }

    const timer = setInterval(updateCountdown, 1000);
    updateCountdown(); // initial call