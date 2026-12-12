// arrow-click.js: ALL PAGES. Clicking an EMPTY part of the screen shoots an arrow that lands with a target mark.
// Clicking on any text, image, link, button or form field does nothing.
// The look and the movement are in css/style.css (section 10).

// An invisible layer that covers the screen and holds the arrows
const layer = document.createElement("div");
layer.className = "arrow-layer";
document.body.appendChild(layer);

// The arrow drawing (shaft, orange head, blue feathers)
const arrowDrawing =
  '<svg viewBox="0 0 64 14" width="64" height="14">' +
  '<line x1="2" y1="7" x2="54" y2="7" stroke="#0E2A5C" stroke-width="2.5"/>' +
  '<polygon points="64,7 52,1 55,7 52,13" fill="#E8731A" stroke="#0E2A5C" stroke-width="1.2"/>' +
  '<path d="M2 7 L8 2 M2 7 L8 12 M10 7 L16 2 M10 7 L16 12" stroke="#1C5FA3" stroke-width="2" fill="none"/>' +
  '</svg>';

// Returns true if the click landed exactly on written text (not just near it)
function clickedOnText(x, y) {
  let node = null;
  if (document.caretPositionFromPoint) {             // Firefox
    const position = document.caretPositionFromPoint(x, y);
    if (position) { node = position.offsetNode; }
  } else if (document.caretRangeFromPoint) {         // Chrome, Edge, Safari
    const range = document.caretRangeFromPoint(x, y);
    if (range) { node = range.startContainer; }
  }
  if (!node || node.nodeType !== 3 || node.textContent.trim() === "") { return false; }   // 3 = a piece of text

  // Measure the boxes the text takes up and see if the click is inside one
  const textRange = document.createRange();
  textRange.selectNodeContents(node);
  const boxes = textRange.getClientRects();
  for (let i = 0; i < boxes.length; i++) {
    const box = boxes[i];
    if (x >= box.left && x <= box.right && y >= box.top && y <= box.bottom) { return true; }
  }
  return false;
}

document.addEventListener("click", function (event) {
  // Do nothing for links, buttons, form fields, images and the pop-up
  if (event.target.closest("a, button, input, select, textarea, label, img, .finder")) { return; }

  // Do nothing when the click is on written text
  if (clickedOnText(event.clientX, event.clientY)) { return; }

  const shot = document.createElement("div");
  shot.className = "shot";
  shot.style.left = event.clientX + "px";            // place it exactly where the click happened
  shot.style.top = event.clientY + "px";
  shot.innerHTML = '<div class="shot-target"></div><div class="shot-arrow">' + arrowDrawing + '</div>';
  layer.appendChild(shot);

  if (layer.children.length > 6) { layer.removeChild(layer.firstChild); }   // keep at most 6
  setTimeout(function () { shot.remove(); }, 4000);                         // remove after 4 seconds
});
