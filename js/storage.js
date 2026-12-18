/* Save data. Stored only on the device (localStorage); nothing is sent anywhere. */
(function (g) {
  'use strict';
  const KEY = 'apexrush.v1';
  class Store {
    constructor() {
      this.data = { unlocked: 1, stars: {}, coins: 0, color: 0, muted: false };
      try { Object.assign(this.data, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* private mode: run without saving */ }
    }
    save() { try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* ignore */ } }
    finish(n, stars, coins) {
      const d = this.data; d.stars[n] = Math.max(d.stars[n] || 0, stars); d.coins += coins;
      d.unlocked = Math.min(100, Math.max(d.unlocked, n + 1)); this.save();
    }
    totalStars() { return Object.values(this.data.stars).reduce((a, b) => a + b, 0); }
  }
  g.Store = Store;
})(typeof window !== 'undefined' ? window : globalThis);
