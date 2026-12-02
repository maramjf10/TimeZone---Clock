
function getTimeZoneParts(date, timeZone) {
    const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hourCycle: 'h23'
    }).formatToParts(date);

    const values = {};

    parts.forEach(part => {
        if (part.type !== 'literal') {
            values[part.type] = Number(part.value);
        }
    });

    return values;
}

function getTimeZoneOffset(date, timeZone) {
    const parts = getTimeZoneParts(date, timeZone);

    const localAsUTC = Date.UTC(
        parts.year,
        parts.month - 1,
        parts.day,
        parts.hour,
        parts.minute,
        parts.second
    );

    return localAsUTC - date.getTime();
}

function convertTime(dateString, timeString, sourceZone, targetZone) {
    const [year, month, day] = dateString.split('-').map(Number);
    const [hour, minute] = timeString.split(':').map(Number);

    const desiredUTC = Date.UTC(
        year,
        month - 1,
        day,
        hour,
        minute
    );

    let timestamp = desiredUTC;

    // Calculate the corresponding UTC timestamp.
    for (let i = 0; i < 6; i++) {
        const offset = getTimeZoneOffset(
            new Date(timestamp),
            sourceZone
        );

        const nextTimestamp = desiredUTC - offset;

        if (nextTimestamp === timestamp) {
            break;
        }

        timestamp = nextTimestamp;
    }

    const convertedDate = new Date(timestamp);

    // Check the actual source timezone date and time.
    const actual = getTimeZoneParts(convertedDate, sourceZone);

    const isValid =
        actual.year === year &&
        actual.month === month &&
        actual.day === day &&
        actual.hour === hour &&
        actual.minute === minute;

    if (!isValid) {
        throw new Error(
            'This local time does not exist because of a daylight saving time change. Please choose another time.'
        );
    }

    return convertedDate;
}

export function startTimeConverter() {
    const dateInput = document.getElementById('source-date');
    const timeInput = document.getElementById('source-time');
    const sourceZone = document.getElementById('source-zone');
    const targetZone = document.getElementById('target-zone');
    const convertButton = document.getElementById('convert-button');
    const result = document.getElementById('conversion-result');

    if (
        !dateInput ||
        !timeInput ||
        !sourceZone ||
        !targetZone ||
        !convertButton ||
        !result
    ) {
        console.error('Time converter elements not found.');
        return;
    }

    // Set today's date and current time.
    const today = new Date();

    dateInput.value = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, '0'),
        String(today.getDate()).padStart(2, '0')
    ].join('-');

    timeInput.value = [
        String(today.getHours()).padStart(2, '0'),
        String(today.getMinutes()).padStart(2, '0')
    ].join(':');

    convertButton.addEventListener('click', () => {
        const date = dateInput.value;
        const time = timeInput.value;
        const fromZone = sourceZone.value;
        const toZone = targetZone.value;

        if (!date || !time) {
            showError('PLEASE ENTER A DATE AND TIME.');
            return;
        }

        try {
            const converted = convertTime(
                date,
                time,
                fromZone,
                toZone
            );

            const formattedTime = new Intl.DateTimeFormat('en-GB', {
                timeZone: toZone,
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            }).format(converted);

            const formattedDate = new Intl.DateTimeFormat('en-GB', {
                timeZone: toZone,
                weekday: 'long',
                day: '2-digit',
                month: 'long',
                year: 'numeric'
            }).format(converted);

            const zoneName = new Intl.DateTimeFormat('en-US', {
                timeZone: toZone,
                timeZoneName: 'short'
            }).formatToParts(converted)
                .find(part => part.type === 'timeZoneName')?.value || toZone;

            result.innerHTML = `
                <span class="result-decoration">✧</span>
                <p>CONVERTED TIME:</p>
                <h3>${formattedTime}</h3>
                <div class="result-date">
                    ${formattedDate.toUpperCase()}
                </div>
                <div class="result-date">
                    ${zoneName}
                </div>
            `;

        } catch (error) {
            showError(error.message);
        }
    });

    function showError(message) {
        result.innerHTML = `
            <span class="result-decoration">✧</span>
            <p>TIME COULD NOT BE CONVERTED</p>
            <div class="result-date">${message}</div>
        `;
    }
}
