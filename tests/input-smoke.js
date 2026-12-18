const assert = require('assert');

global.window = global;
const globalEvents = {};
global.addEventListener = (name, handler) => { globalEvents[name] = handler; };

class Button {
  constructor(name) {
    this.dataset = { hold: name };
    this.handlers = {};
    this.classes = new Set();
    this.classList = {
      add: name => this.classes.add(name),
      remove: name => this.classes.delete(name)
    };
  }
  addEventListener(name, handler) { this.handlers[name] = handler; }
  setPointerCapture(id) { this.captured = id; }
}

const buttons = ['left', 'right', 'brake', 'nitro'].map(name => new Button(name));
global.document = { querySelectorAll: () => buttons };
require('../js/input.js');
const input = new Input();
const left = buttons[0];
const event = (pointerId, pointerType = 'touch', button = 0) => ({
  pointerId, pointerType, button, preventDefault() { this.prevented = true; }
});

left.handlers.pointerdown(event(11));
assert.strictEqual(input.read().steer, -1, 'touch starts steering');
assert.strictEqual(left.captured, 11, 'touch pointer is captured');
assert(!left.handlers.pointerleave, 'leaving the button does not cancel a captured press');
left.handlers.pointerup(event(11));
assert.strictEqual(input.read().steer, 0, 'pointerup releases steering');

left.handlers.pointerdown(event(12));
globalEvents.blur();
assert.strictEqual(input.read().steer, 0, 'window blur clears held touch controls');

left.handlers.pointerdown(event(13, 'mouse', 2));
assert.strictEqual(input.read().steer, 0, 'secondary mouse button is ignored');
console.log('ok  touch input captures presses and clears safely');
