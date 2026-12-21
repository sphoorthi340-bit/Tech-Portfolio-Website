// Native links and static project evidence remain usable without JavaScript.
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const stage = document.getElementById('radio-stage');
const replay = document.getElementById('replay-art');
function playArt() {
  stage.classList.remove('playing');
  if (motion.matches) return;
  void stage.offsetWidth;
  stage.querySelector('animateMotion')?.beginElement();
  stage.classList.add('playing');
}
replay.hidden = false;
replay.addEventListener('click', playArt);
motion.addEventListener('change', () => {
  stage.classList.remove('playing');
  replay.disabled = motion.matches;
  replay.textContent = motion.matches ? 'Reduced motion enabled' : 'Replay route ↻';
});
replay.disabled = motion.matches;
if (motion.matches) replay.textContent = 'Reduced motion enabled';
playArt();

// Read the same exported fixture as the full lab. Do not duplicate route scoring.
const panel = document.querySelector('.route-console');
const status = document.getElementById('route-status');
const fail = document.getElementById('fail-relay');
const recompute = document.getElementById('recompute-route');
const reset = document.getElementById('reset-route');
fetch('demos/mesh/trace.json').then(r => {
  if (!r.ok) throw Error('Unavailable fixture');
  return r.json();
}).then(fixture => {
  if (fixture.failed_node !== 2 || fixture.runs.normal.selected_path.join(',') !== '5,2,1' ||
      fixture.runs.recomputed.selected_path.join(',') !== '5,4,1' ||
      fixture.runs.disrupted.delivered || !fixture.runs.recomputed.delivered) throw Error('Changed fixture');
  for (const button of [fail, recompute, reset]) button.hidden = false;
  fail.addEventListener('click', () => {
    panel.classList.add('failed');
    panel.classList.remove('recomputed');
    status.textContent = 'Relay 2 offline: 5 → 2 → 1 · not delivered. Recompute to exclude relay 2.';
    fail.disabled = true;
    recompute.disabled = false;
  });
  recompute.addEventListener('click', () => {
    panel.classList.add('recomputed');
    status.textContent = 'Explicit recomputation: ' + fixture.runs.recomputed.selected_path.join(' → ') + ' · delivered to base 1.';
    recompute.disabled = true;
  });
  reset.addEventListener('click', () => {
    panel.classList.remove('failed', 'recomputed');
    status.textContent = 'Healthy: ' + fixture.runs.normal.selected_path.join(' → ') + ' · delivered to base 1.';
    fail.disabled = false;
    recompute.disabled = true;
  });
}).catch(() => {
  status.textContent = 'Interactive fixture unavailable. Healthy: 5 → 2 → 1. Relay 2 failure blocks delivery; excluding it selects 5 → 4 → 1. Inspect the full lab and source fixture.';
});
