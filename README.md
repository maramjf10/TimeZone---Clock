# TimeZone---Clock

Live Demo | [World of Time](https://timezone-clock-ydxw.onrender.com)

An interactive world clock and timezone converter.

This allows users to explore the current time in different cities around the world and convert a specific date and time between timezones.

## Features

- **Live Local Clock:** Displays the user's current local time, date, and timezone.
- **World Clock:** Displays live times across multiple cities around the world.
- **Timezone Converter:** Converts a selected date and time from one timezone to another.

<img width="1892" height="962" alt="w-1" src="https://github.com/user-attachments/assets/4fb7ac01-1b9d-46cb-8d0a-0e0a181c30e0" />


## Cities and Timezones

The world clock includes:

- Dubai — GST
- London — GMT / BST
- Paris — CET / CEST
- New York — ET
- Los Angeles — PT
- Chicago — CT
- Tokyo — JST
- Singapore — SGT
- Sydney — AET
- Mumbai — IST

<img width="1891" height="967" alt="w-3" src="https://github.com/user-attachments/assets/6c34a04d-5a65-4c5d-bb03-ef97f2192619" />


## How It Works

The project is built using JavaScript's native Date and Internationalization APIs.

**1. Local Clock**

The browser retrieves the current system date and time using JavaScript's `Date` object. The `Intl.DateTimeFormat` API formats the time and date for display.

**2. World Clock**

Each city is assigned an IANA timezone identifier, such as `Asia/Dubai` or `Europe/London`.

The application uses `Intl.DateTimeFormat` with the appropriate timezone to calculate and display each city's current local time. The clocks refresh automatically every second.

**3. Timezone Converter**

Users select:
- A date and time.
- A source timezone.
- A destination timezone.

<img width="742" height="460" alt="w-2" src="https://github.com/user-attachments/assets/79f98106-b5fd-48e4-bf82-b086b798d154" />


JavaScript calculates the corresponding moment in the source timezone and converts it into the destination timezone.

The application uses timezone offsets and `Intl.DateTimeFormat` to handle differences between locations, including daylight saving time changes.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Styling and layout |
| JavaScript | Application functionality |
| Vite | Development server and build tool |
| Intl.DateTimeFormat | Timezone-aware date and time formatting |
| JavaScript Date API | Date and time calculations |

## Requirements

Before running the project, make sure you have:

- npm (included with Node.js).
- VScode

## How to Run

**1. Install dependencies**

```bash
npm install
```

**2. Run Server**

```bash
npm run dev
```

made for academic purposes
