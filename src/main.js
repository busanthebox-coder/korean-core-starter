import './styles/tokens.css';
import './styles/icons.css';
import { installHomeData } from './lib/data.js';
import { loadBoot, prefetchAll } from './lib/dataLoader.js';
import { registerPwa } from './lib/pwa.js';

const target = document.getElementById('app');

function renderBootError(error) {
  target.innerHTML = `
    <section class="boot-error" role="alert">
      <div class="boot-mark">한</div>
      <h1>Study data could not load.</h1>
      <p>Check the connection and try again. The app needs its lesson data before it can start.</p>
      <button type="button" class="boot-retry">Try again</button>
      <small>${error?.message || 'Unknown data loading error'}</small>
    </section>
  `;
  target.querySelector('.boot-retry')?.addEventListener('click', () => window.location.reload());
}

async function start() {
  try {
    const home = document.getElementById('home-data');
    if (home) installHomeData(JSON.parse(home.textContent));
    else await loadBoot();
    const { default: App } = await import('./App.svelte');
    const app = new App({ target });
    target.classList.add('ready');
    // The rest of the data follows once the home is on screen. The service worker
    // copies the whole app for offline use, so it waits until the lessons are in.
    loadBoot().then(prefetchAll).catch(() => {}).then(() => registerPwa()).catch(() => {});
    return app;
  } catch (error) {
    target.classList.add('ready');
    renderBootError(error);
    return null;
  }
}

export default start();
