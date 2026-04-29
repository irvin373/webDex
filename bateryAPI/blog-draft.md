# The Web API Nobody Uses (And a Pokédex That Does)

## 1. Hook

Your browser knows your battery level. Most devs don't.

We spend so much time pulling data from external APIs — REST endpoints, GraphQL, third-party SDKs — that we overlook what's already sitting inside the browser. Web APIs surface real device hardware with zero dependencies, zero auth tokens, zero network requests. The Battery Status API is one of the least-used examples. It's also one of the most immediately useful.

This is about what it does, why most browsers killed it, and how to build something real with it.

---

## 2. What Is the Web Battery Status API?

One call. That's all it takes:

```js
const battery = await navigator.getBattery();
```

`navigator.getBattery()` returns a Promise that resolves to a `BatteryManager` object. That object exposes four properties:

| Property | Type | Description |
|---|---|---|
| `level` | `float` (0–1) | Current charge level. `1.0` = 100% |
| `charging` | `boolean` | Whether device is plugged in |
| `chargingTime` | `seconds` | Time until fully charged (`Infinity` if not charging) |
| `dischargingTime` | `seconds` | Time until dead (`Infinity` if charging) |

And four events that fire when any of those values change:

```js
battery.addEventListener('levelchange',          () => update(battery));
battery.addEventListener('chargingchange',        () => update(battery));
battery.addEventListener('chargingtimechange',    () => update(battery));
battery.addEventListener('dischargingtimechange', () => update(battery));
```

No libraries. No frameworks. No polling. The browser pushes updates — your function runs when something actually changes.

That's the whole API surface. Four properties, four events, one async call to get started.

---

## 3. Browser Support Reality Check

| Browser | Support |
|---|---|
| Google Chrome | ✅ Supported |
| Microsoft Edge | ✅ Supported |
| Opera | ✅ Supported |
| Firefox | ❌ Removed |
| Safari | ❌ Not supported |

Chromium-based browsers support it. Firefox and Safari don't — and the reason is worth understanding.

**Firefox removed the Battery Status API deliberately**, citing fingerprinting risk. Battery level combined with charge/discharge time creates a surprisingly unique device signature. Researchers demonstrated that websites could track users across sessions and even across different browsers on the same device — without cookies, without localStorage, just from battery readings.

It's a real tradeoff: useful device data vs. a passive fingerprinting vector. Mozilla chose privacy. Chromium chose capability.

If you build with this API, build in a fallback. When `navigator.getBattery` is undefined, degrade gracefully:

```js
if (!('getBattery' in navigator)) {
  // show fallback UI — API not available
  return;
}
```

Users on Firefox and Safari won't get the feature, but they won't get a broken page either.
