/* /js/scripts.js in github Silus-Counter-PewDiePie making silus-counter-pewdiepie.bauska.org */
/* July 13, 2026 = ## (## hours approx) */

let counter = 0;

/* xx,xxx from Dec xx (x hours - 1 day), 
     all times are approximate. */

function count() {
  counter++;
  givenNumber = counter;
  output = givenNumber.toLocaleString('en-US'); 
  document.getElementById('number').innerHTML = output;
}
document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('clicker').onclick = count;
})
