const clock = document.getElementById('clock');
const time = zone => new Date().toLocaleTimeString('en-US', { timeZone: zone, hour: 'numeric', minute: '2-digit' });
function tick() {
  clock.textContent = `Right now it’s ${time('America/Los_Angeles')} in San Francisco, ${time('America/New_York')} in New York and ${time('Europe/Brussels')} in Brussels.`;
  setTimeout(tick, 60000 - (Date.now() % 60000));
}
tick();
clock.hidden = false;
