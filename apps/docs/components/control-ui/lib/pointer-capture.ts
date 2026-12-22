export function releaseCapture(element: Element, pointerId: number) {
  if (!element.hasPointerCapture(pointerId)) return;
  try {
    element.releasePointerCapture(pointerId);
  } catch {
    // Firefox reports the capture of a pointer lifted outside the window, then throws when it is released.
  }
}
