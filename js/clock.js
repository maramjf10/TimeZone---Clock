
export function startLocalClock() {
    const timeElement = document.getElementById('local-time');
    const dateElement = document.getElementById('local-date');
    const zoneElement = document.getElementById('local-zone');

    if (!timeElement || !dateElement || !zoneElement) {
        console.error('Local clock elements not found.');
        return;
    }

    function updateClock() {
        const now = new Date();

        // Current local time
        timeElement.textContent = now.toLocaleTimeString('en-GB', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });

        // Current local date
        dateElement.textContent = now.toLocaleDateString('en-GB', {
            weekday: 'long',
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        }).toUpperCase();

        // Detect local timezone
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

        zoneElement.textContent = timezone.replace(/_/g, ' ').toUpperCase();
    }

    updateClock();

    // Update every second
    setInterval(updateClock, 1000);
}
