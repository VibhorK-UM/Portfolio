// Finished wireframes for the Results section. Add or remove entries as you upload images.
const RESULTS = [
  { src: 'images/results-landing.png', alt: 'Home screen with a Next Haul card, weather, and a GMC Sierra, welcoming the driver back', cap: 'Home: next haul, weather, and vehicle status' },
  { src: 'images/results-tow-1-trailer-detected.png', alt: 'Trailer Detected screen showing the truck hitched to a loaded trailer, switching to Tow Mode', cap: 'Tow mode: trailer detected' },
  { src: 'images/results-tow-2-tow-mode.png', alt: 'Tow Mode screen with a top-down trailer view, tongue weight, and a steady sway monitor', cap: 'Tow mode: all systems okay' },
  { src: 'images/results-tow-3-sway-detected.png', alt: 'Tow Mode screen reporting a disturbance with the trailer swaying out of its lane', cap: 'Tow mode: sway detected' },
  { src: 'images/results-tow-4-parameters-1.png', alt: 'Sway parameters flagged critical, with a Resolve slider at the start', cap: 'Sway parameters: critical, slide to resolve' },
  { src: 'images/results-tow-5-parameters-2.png', alt: 'Sway parameters flagged critical, with the Resolve slider partly moved', cap: 'Sway parameters: slider in progress' },
  { src: 'images/results-tow-6-parameters-3.png', alt: 'Sway parameters flagged critical, with the Resolve button fully selected', cap: 'Sway parameters: resolve confirmed' },
  { src: 'images/results-tow-7-correction-1.png', alt: 'All systems red, critical, with speed at 90 mph and the vehicle decreasing speed to a 60 mph target', cap: 'Sway correction: slowing the truck' },
  { src: 'images/results-tow-8-correction-2.png', alt: 'All systems red, critical, with speed down to 67 mph and a 300 ft stopping distance', cap: 'Sway correction: speed coming down' },
  { src: 'images/results-tow-9-correction-3.png', alt: 'All systems okay, with the trailer back in its lane at 60 mph', cap: 'Sway correction: back to normal' },
  { src: 'images/results-navigation.png', alt: 'Navigation screen with a route to Detroit Lumber Co., ETA, and battery level', cap: 'Navigation: route to the job site' },
  { src: 'images/results-media.png', alt: 'Media screen playing a song, with a note that tow mode is active and audio is optimized', cap: 'Media: audio tuned for tow mode' },
  { src: 'images/results-controls-drive.png', alt: 'Vehicle controls, Drive tab, with Tow drive mode, load leveling suspension, and Trailer Assist', cap: 'Vehicle controls: drive' },
  { src: 'images/results-controls-controls.png', alt: 'Vehicle controls, Controls tab, with wiper and side mirror settings', cap: 'Vehicle controls: wipers and mirrors' },
  { src: 'images/results-controls-lights.png', alt: 'Vehicle controls, Lights tab, with headlights, fog lights, and cargo bed lights', cap: 'Vehicle controls: lights' },
  { src: 'images/results-driver-notifications.png', alt: 'Driver display greeting Rob, with speed and RPM dials and an alerts panel for an open rear door and back seat belt', cap: 'Driver display: alerts' },
  { src: 'images/results-driver-tires.png', alt: 'Driver display with the Tire Pressure tab showing the pressure at each tire', cap: 'Driver display: tire pressure' },
  { src: 'images/results-driver-adas.png', alt: 'Driver display with the ADAS tab showing lane view, set speed, lead distance, and Super Cruise active', cap: 'Driver display: driver assistance (ADAS)' },
  { src: 'images/results-1.png', alt: 'Center display listening to the voice command "Hey GMC, how much does my trailer weigh?"', cap: 'Voice assistant: asking for the trailer weight' },
  { src: 'images/results-2.png', alt: 'Center display calculating total trailer weight from hitch and suspension sensor data', cap: 'Voice assistant: calculating the weight' },
  { src: 'images/results-3.png', alt: 'Center display showing a total combined weight of 11,250 lbs, within towing capacity', cap: 'Result: total combined weight within towing capacity' }
];

const results = document.getElementById('results');
if (results) {
  RESULTS.forEach(r => {
    const f = document.createElement('figure');
    const img = document.createElement('img');
    img.loading = 'lazy'; img.src = r.src; img.alt = r.alt;
    f.appendChild(img);
    if (r.cap) { const c = document.createElement('figcaption'); c.textContent = r.cap; f.appendChild(c); }
    results.appendChild(f);
  });
}

// Until an image file exists, show a labelled placeholder instead of a broken icon.
function placeholder(img) {
  if (img.dataset.done) return;
  img.dataset.done = '1';
  const banner = img.closest('.banner');
  if (banner) { banner.classList.add('no-img'); img.style.display = 'none'; return; }
  if (img.classList.contains('avatar')) { img.removeAttribute('src'); return; }
  const d = document.createElement('div');
  d.className = (img.className ? img.className + ' ' : '') + 'ph';
  d.setAttribute('role', 'img');
  d.setAttribute('aria-label', img.alt);
  d.textContent = 'Add ' + img.getAttribute('src');
  img.replaceWith(d);
}
document.querySelectorAll('img').forEach(img => {
  img.addEventListener('error', () => placeholder(img));
  if (img.complete && img.naturalWidth === 0) placeholder(img);
});

const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();
