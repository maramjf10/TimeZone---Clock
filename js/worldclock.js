
const cities = [
    { name: 'DUBAI', country: 'UNITED ARAB EMIRATES', timezone: 'Asia/Dubai', code: 'GST' },
    { name: 'LONDON', country: 'UNITED KINGDOM', timezone: 'Europe/London', code: 'GMT / BST' },
    { name: 'PARIS', country: 'FRANCE', timezone: 'Europe/Paris', code: 'CET / CEST' },
    { name: 'NEW YORK', country: 'UNITED STATES', timezone: 'America/New_York', code: 'ET' },
    { name: 'LOS ANGELES', country: 'UNITED STATES', timezone: 'America/Los_Angeles', code: 'PT' },
    { name: 'CHICAGO', country: 'UNITED STATES', timezone: 'America/Chicago', code: 'CT' },
    { name: 'TOKYO', country: 'JAPAN', timezone: 'Asia/Tokyo', code: 'JST' },
    { name: 'SINGAPORE', country: 'SINGAPORE', timezone: 'Asia/Singapore', code: 'SGT' },
    { name: 'SYDNEY', country: 'AUSTRALIA', timezone: 'Australia/Sydney', code: 'AET' },
    { name: 'MUMBAI', country: 'INDIA', timezone: 'Asia/Kolkata', code: 'IST' },
    { name: 'UTC', country: 'COORDINATED UNIVERSAL TIME', timezone: 'UTC', code: 'UTC' }
];

export function startWorldClocks() {
    const clockGrid = document.getElementById('clock-grid');

    if (!clockGrid) {
        console.error('World clock container not found.');
        return;
    }

    clockGrid.innerHTML = cities.map((city, index) => `
        <div class="world-clock-card">
            <div class="world-clock-number">
                ${String(index + 1).padStart(2, '0')}
            </div>

            <div class="world-clock-location">
                <h3>${city.name}</h3>
                <span>${city.country}</span>
            </div>

            <div class="world-clock-time" id="city-time-${index}">
                --:--:--
            </div>

            <div class="world-clock-date" id="city-date-${index}">
                LOADING...
            </div>

            <div class="world-clock-zone">
                ${city.code}
            </div>
        </div>
    `).join('');

    function updateWorldClocks() {
        const now = new Date();

        cities.forEach((city, index) => {
            const timeElement = document.getElementById(`city-time-${index}`);
            const dateElement = document.getElementById(`city-date-${index}`);

            timeElement.textContent = new Intl.DateTimeFormat('en-GB', {
                timeZone: city.timezone,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
            }).format(now);

            dateElement.textContent = new Intl.DateTimeFormat('en-GB', {
                timeZone: city.timezone,
                weekday: 'short',
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            }).format(now).toUpperCase();
        });
    }

    updateWorldClocks();
    setInterval(updateWorldClocks, 1000);
}
