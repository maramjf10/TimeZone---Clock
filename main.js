
import './style.css'
import { startLocalClock } from './js/clock.js'
import { startWorldClocks } from './js/worldclock.js'
import { startTimeConverter } from './js/timeConverter.js'

document.querySelector('#app').innerHTML = `
  <main class="wonderland">

    <!-- HEADER -->
    <header class="topbar">
      <a href="#" class="logo">W.</a>

      <nav>
        <a href="#world-clock">WORLD CLOCK</a>
        <a href="#converter">TIME CONVERTER</a>
      </nav>

    </header>

    <!-- HERO -->
    <section class="hero">

      <div class="hero-layout">

        <!-- LEFT: MAIN CLOCK -->
        <div class="hero-left">

          <h1>
            Current Time<br>And Date.</br>
          </h1>

          <div class="hero-clock">

            <div class="hero-time" id="local-time">
              --:--:--
            </div>

            <div class="hero-date" id="local-date">
              LOADING DATE...
            </div>

            <div class="clock-location" id="local-zone">
              YOUR LOCAL TIMEZONE
            </div>
          </div>

          <a href="#world-clock" class="explore-link">
            EXPLORE THE HOURS ↓
          </a>

        </div>

        <!-- RIGHT: TIME CONVERTER -->
        <div class="hero-right" id="converter">

          <div class="section-heading">
            <h2>Turn Back
            <span>the<i>Clock.</i></span>
            </h2>
          </div>

          <div class="converter-card">

            <div class="converter-input">

              <label for="source-time">THE TIME</label>
              <input type="time" id="source-time">

              <label for="source-date">THE DATE</label>
              <input type="date" id="source-date">

              <label for="source-zone">FROM THIS TIMEZONE</label>

              <select id="source-zone">
                <option value="Asia/Dubai">Dubai — GST</option>
                <option value="Europe/London">London — GMT/BST</option>
                <option value="Europe/Paris">Paris — CET/CEST</option>
                <option value="America/New_York">New York — ET</option>
                <option value="America/Los_Angeles">Los Angeles — PT</option>
                <option value="America/Chicago">Chicago — CT</option>
                <option value="Asia/Tokyo">Tokyo — JST</option>
                <option value="Asia/Kolkata">India — IST</option>
                <option value="Asia/Singapore">Singapore — SGT</option>
                <option value="Australia/Sydney">Sydney — AET</option>
                <option value="UTC">UTC</option>
              </select>


              <label for="target-zone">CONVERT TO</label>

              <select id="target-zone">
                <option value="America/New_York">New York — ET</option>
                <option value="America/Los_Angeles">Los Angeles — PT</option>
                <option value="Europe/London">London — GMT/BST</option>
                <option value="Europe/Paris">Paris — CET/CEST</option>
                <option value="Asia/Dubai">Dubai — GST</option>
                <option value="Asia/Tokyo">Tokyo — JST</option>
                <option value="Asia/Kolkata">India — IST</option>
                <option value="Asia/Singapore">Singapore — SGT</option>
                <option value="Australia/Sydney">Sydney — AET</option>
                <option value="UTC">UTC</option>
              </select>

              <button id="convert-button">
                CONVERT THIS MOMENT ✧
              </button>

            </div>

            <div class="conversion-result" id="conversion-result">
              <span class="result-decoration">✧</span>
              <p>CONVERTED TIME:</p>
              <h3>--:--</h3>
              <div class="result-date">ENTER A TIME TO BEGIN</div>
            </div>

          </div>
        </div>

      </div>
    </section>

    <!-- WORLD CLOCK -->
    <section class="world-section" id="world-clock">

      <div class="section-heading">
        <span>-WORLD CLOCK-</span>
        <h2>It's Always Tea Time <i>Somewhere.</i></h2>
      </div>

      <div class="clock-grid" id="clock-grid">
        <!-- Timezone clocks will be generated here -->
      </div>

    </section>

    <!-- FOOTER -->
    <footer>
      <div class="footer-symbol">✧</div>
      <span>Made for academic purposes. Maram</span>
    </footer>

  </main>
`
startLocalClock();
startWorldClocks();
startTimeConverter();