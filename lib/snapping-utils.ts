export interface SnapGuide {
  position: number;
  orientation: 'horizontal' | 'vertical';
  type: 'edge' | 'center';
}

export interface SnapResult {
  x: number;
  y: number;
  guides: SnapGuide[];
}

const SNAP_THRESHOLD = 5;

export function calculateSnapping(
  elementRect: DOMRect,
  allElements: HTMLElement[],
  currentElement: HTMLElement,
  stageRect: DOMRect
): SnapResult {
  const guides: SnapGuide[] = [];
  let snappedX = elementRect.left - stageRect.left;
  let snappedY = elementRect.top - stageRect.top;

  const elementCenterX = elementRect.left + elementRect.width / 2;
  const elementCenterY = elementRect.top + elementRect.height / 2;
  const elementRight = elementRect.right;
  const elementBottom = elementRect.bottom;

  const stageCenterX = stageRect.left + stageRect.width / 2;
  const stageCenterY = stageRect.top + stageRect.height / 2;

  if (Math.abs(elementRect.left - stageRect.left) < SNAP_THRESHOLD) {
    snappedX = 0;
    guides.push({ position: 0, orientation: 'vertical', type: 'edge' });
  }

  if (Math.abs(elementRight - stageRect.right) < SNAP_THRESHOLD) {
    snappedX = stageRect.width - elementRect.width;
    guides.push({ position: stageRect.width, orientation: 'vertical', type: 'edge' });
  }

  if (Math.abs(elementRect.top - stageRect.top) < SNAP_THRESHOLD) {
    snappedY = 0;
    guides.push({ position: 0, orientation: 'horizontal', type: 'edge' });
  }

  if (Math.abs(elementBottom - stageRect.bottom) < SNAP_THRESHOLD) {
    snappedY = stageRect.height - elementRect.height;
    guides.push({ position: stageRect.height, orientation: 'horizontal', type: 'edge' });
  }

  if (Math.abs(elementCenterX - stageCenterX) < SNAP_THRESHOLD) {
    snappedX = (stageRect.width - elementRect.width) / 2;
    guides.push({ position: stageRect.width / 2, orientation: 'vertical', type: 'center' });
  }

  if (Math.abs(elementCenterY - stageCenterY) < SNAP_THRESHOLD) {
    snappedY = (stageRect.height - elementRect.height) / 2;
    guides.push({ position: stageRect.height / 2, orientation: 'horizontal', type: 'center' });
  }

  allElements.forEach(otherElement => {
    if (otherElement === currentElement || !otherElement.id) return;

    const otherRect = otherElement.getBoundingClientRect();
    const otherCenterX = otherRect.left + otherRect.width / 2;
    const otherCenterY = otherRect.top + otherRect.height / 2;

    if (Math.abs(elementRect.left - otherRect.left) < SNAP_THRESHOLD) {
      snappedX = otherRect.left - stageRect.left;
      guides.push({ position: otherRect.left - stageRect.left, orientation: 'vertical', type: 'edge' });
    }

    if (Math.abs(elementRight - otherRect.right) < SNAP_THRESHOLD) {
      snappedX = otherRect.right - elementRect.width - stageRect.left;
      guides.push({ position: otherRect.right - stageRect.left, orientation: 'vertical', type: 'edge' });
    }

    if (Math.abs(elementRect.top - otherRect.top) < SNAP_THRESHOLD) {
      snappedY = otherRect.top - stageRect.top;
      guides.push({ position: otherRect.top - stageRect.top, orientation: 'horizontal', type: 'edge' });
    }

    if (Math.abs(elementBottom - otherRect.bottom) < SNAP_THRESHOLD) {
      snappedY = otherRect.bottom - elementRect.height - stageRect.top;
      guides.push({ position: otherRect.bottom - stageRect.top, orientation: 'horizontal', type: 'edge' });
    }

    if (Math.abs(elementCenterX - otherCenterX) < SNAP_THRESHOLD) {
      snappedX = otherCenterX - elementRect.width / 2 - stageRect.left;
      guides.push({ position: otherCenterX - stageRect.left, orientation: 'vertical', type: 'center' });
    }

    if (Math.abs(elementCenterY - otherCenterY) < SNAP_THRESHOLD) {
      snappedY = otherCenterY - elementRect.height / 2 - stageRect.top;
      guides.push({ position: otherCenterY - stageRect.top, orientation: 'horizontal', type: 'center' });
    }
  });

  return {
    x: Math.round(snappedX),
    y: Math.round(snappedY),
    guides,
  };
}
