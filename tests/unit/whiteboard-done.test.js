'use strict';
/* Regression: after Done saves on the whiteboard page, Done is enabled again.
 * It must work twice on the same open page and again when the whiteboard is opened again. */
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const wbServer = require('../../src/main/whiteboard-server');

function openWhiteboardPage(fetchImpl) {
  const script = wbServer.PAGE.match(/<script>([\s\S]*?)<\/script>/)[1];
  const elements = {};
  const canvasListeners = {};
  const windowListeners = {};
  const calls = [];

  function element(id) {
    if (!elements[id]) {
      elements[id] = {
        id: id, disabled: false, textContent: '', innerHTML: '', classList: { add() {}, remove() {} },
        addEventListener(type, fn) { if (id === 'board') canvasListeners[type] = fn; },
        getBoundingClientRect() { return { left: 0, top: 0, width: 400, height: 300 }; },
        getContext() { return new Proxy({}, { get() { return function () {}; }, set() { return true; } }); },
        toDataURL() { return 'data:image/png;base64,AAAA'; },
        setPointerCapture() {}
      };
    }
    return elements[id];
  }

  const sandbox = {
    URLSearchParams: URLSearchParams,
    location: { search: '?token=t&session=s1&prompt=Test' },
    devicePixelRatio: 1,
    document: { getElementById: element },
    window: { addEventListener(type, fn) { windowListeners[type] = fn; } },
    fetch(url, opts) {
      const body = JSON.parse(opts.body);
      calls.push({ url: url, body: body });
      return fetchImpl(body).then(function (json) { return { json: async function () { return json; } }; });
    }
  };
  vm.runInNewContext(script, sandbox, { filename: 'whiteboard-page.js' });

  function draw(points) {
    canvasListeners.pointerdown({ clientX: points[0][0], clientY: points[0][1], pointerId: 1, preventDefault() {} });
    points.slice(1).forEach(function (pt) {
      canvasListeners.pointermove({ clientX: pt[0], clientY: pt[1], pointerId: 1, preventDefault() {} });
    });
    canvasListeners.pointerup({ pointerId: 1, preventDefault() {} });
  }
  async function pressDone() {
    const btn = element('done');
    assert.equal(btn.disabled, false, 'Done is enabled before the press');
    await btn.onclick.call(btn);
  }
  return { element, draw, pressDone, calls, windowListeners };
}

test('whiteboard Done works twice on the same page and again after the whiteboard is opened again', async () => {
  let fetchImpl = async function (body) { return { ok: true, strokes: body.strokeData.length }; };

  // Open whiteboard, draw, press Done.
  const first = openWhiteboardPage(fetchImpl);
  first.draw([[10, 10], [30, 40], [50, 10]]);
  await first.pressDone();
  assert.equal(first.calls.length, 1, 'first Done sent the ink');
  assert.equal(first.calls[0].body.strokeData.length, 1, 'first Done sent one real pen stroke');
  assert.equal(first.element('done').disabled, false, 'Done is enabled again after the first save');
  assert.equal(first.element('done').textContent, 'Done', 'button label returns to Done after saving');
  assert.match(first.element('status').innerHTML, /Ink and pen strokes saved/);

  // Same open whiteboard: draw more and press Done a second time.
  first.draw([[60, 20], [90, 20]]);
  await first.pressDone();
  assert.equal(first.calls.length, 2, 'second Done on the same page sent the ink');
  assert.equal(first.calls[1].body.strokeData.length, 2, 'second Done included both pen strokes');
  assert.equal(first.element('done').disabled, false, 'Done is enabled again after the second save');
  assert.equal(first.element('done').textContent, 'Done');

  // Open the whiteboard again (for the same question or the next one) and press Done.
  const again = openWhiteboardPage(fetchImpl);
  again.draw([[5, 5], [15, 25]]);
  await again.pressDone();
  assert.equal(again.calls.length, 1, 'Done works when the whiteboard is opened again');
  assert.equal(again.element('done').disabled, false, 'Done is enabled again after reopening and saving');

  // A failed save must also leave Done usable.
  const failing = openWhiteboardPage(async function () { return { ok: false, error: 'Could not save' }; });
  failing.draw([[1, 2], [3, 4]]);
  await failing.pressDone();
  assert.equal(failing.element('done').disabled, false, 'Done is enabled again after a failed save');
  assert.equal(failing.element('done').textContent, 'Done');
  assert.match(failing.element('status').textContent, /Could not save/);
});
