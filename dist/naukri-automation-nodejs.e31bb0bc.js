// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles
parcelRequire = (function (modules, cache, entry, globalName) {
  // Save the require from previous bundle to this closure if any
  var previousRequire = typeof parcelRequire === 'function' && parcelRequire;
  var nodeRequire = typeof require === 'function' && require;

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire = typeof parcelRequire === 'function' && parcelRequire;
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error('Cannot find module \'' + name + '\'');
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = cache[name] = new newRequire.Module(name);

      modules[name][0].call(module.exports, localRequire, module, module.exports, this);
    }

    return cache[name].exports;

    function localRequire(x){
      return newRequire(localRequire.resolve(x));
    }

    function resolve(x){
      return modules[name][1][x] || x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.register = function (id, exports) {
    modules[id] = [function (require, module) {
      module.exports = exports;
    }, {}];
  };

  var error;
  for (var i = 0; i < entry.length; i++) {
    try {
      newRequire(entry[i]);
    } catch (e) {
      // Save first error but execute all entries
      if (!error) {
        error = e;
      }
    }
  }

  if (entry.length) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(entry[entry.length - 1]);

    // CommonJS
    if (typeof exports === "object" && typeof module !== "undefined") {
      module.exports = mainExports;

    // RequireJS
    } else if (typeof define === "function" && define.amd) {
     define(function () {
       return mainExports;
     });

    // <script>
    } else if (globalName) {
      this[globalName] = mainExports;
    }
  }

  // Override the current require with this new one
  parcelRequire = newRequire;

  if (error) {
    // throw error from earlier, _after updating parcelRequire_
    throw error;
  }

  return newRequire;
})({"dummy-route.json":[function(require,module,exports) {
module.exports = [{
  "latitude": 19.9975,
  "longitude": 73.7898,
  "timestamp": "2024-07-20T10:00:00Z"
}, {
  "latitude": 19.9978,
  "longitude": 73.7905,
  "timestamp": "2024-07-20T10:00:05Z"
}, {
  "latitude": 19.9982,
  "longitude": 73.7913,
  "timestamp": "2024-07-20T10:00:10Z"
}, {
  "latitude": 19.9987,
  "longitude": 73.7922,
  "timestamp": "2024-07-20T10:00:15Z"
}, {
  "latitude": 19.9993,
  "longitude": 73.7931,
  "timestamp": "2024-07-20T10:00:20Z"
}, {
  "latitude": 19.9999,
  "longitude": 73.794,
  "timestamp": "2024-07-20T10:00:25Z"
}, {
  "latitude": 20.0005,
  "longitude": 73.7949,
  "timestamp": "2024-07-20T10:00:30Z"
}, {
  "latitude": 20.0011,
  "longitude": 73.7958,
  "timestamp": "2024-07-20T10:00:35Z"
}, {
  "latitude": 20.0017,
  "longitude": 73.7967,
  "timestamp": "2024-07-20T10:00:40Z"
}, {
  "latitude": 20.0023,
  "longitude": 73.7976,
  "timestamp": "2024-07-20T10:00:45Z"
}, {
  "latitude": 20.0029,
  "longitude": 73.7985,
  "timestamp": "2024-07-20T10:00:50Z"
}, {
  "latitude": 20.0035,
  "longitude": 73.7994,
  "timestamp": "2024-07-20T10:00:55Z"
}, {
  "latitude": 20.0041,
  "longitude": 73.8003,
  "timestamp": "2024-07-20T10:01:00Z"
}];
},{}],"index.js":[function(require,module,exports) {
"use strict";

var _dummyRoute = _interopRequireDefault(require("./dummy-route.json"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
document.addEventListener('DOMContentLoaded', function () {
  var playBtn = document.getElementById('playBtn');
  var pauseBtn = document.getElementById('pauseBtn');
  var coordsSpan = document.getElementById('coords');
  var speedSpan = document.getElementById('speed');
  var timestampSpan = document.getElementById('timestamp');
  var map;
  var vehicleMarker;
  var routeData = [];
  var currentIndex = 0;
  var simulationInterval = null;
  var SIMULATION_SPEED = 50;
  var MAPBOX_ACCESS_TOKEN = 'pk.eyJ1IjoicHJlZXRhbXJhbmdhZGFsIiwiYSI6ImNtZnhvc2libzA2ZmIya3IwZDN6b2I3dzgifQ.StsMr-2hupSLaWVpHRK1ww'; // NEW: PASTE YOUR TOKEN HERE
  function initialize() {
    return _initialize.apply(this, arguments);
  }
  function _initialize() {
    _initialize = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (!(!_dummyRoute.default || _dummyRoute.default.length < 2)) {
              _context.n = 1;
              break;
            }
            console.error("Not enough waypoints in dummy-route.json. Need at least 2.");
            return _context.a(2);
          case 1:
            _context.n = 2;
            return fetchRouteGeometry();
          case 2:
            if (!(routeData.length === 0)) {
              _context.n = 3;
              break;
            }
            console.error("Failed to get route geometry from the API.");
            return _context.a(2);
          case 3:
            initializeMap();
            setupEventListeners();
            updateMetadata(0);
          case 4:
            return _context.a(2);
        }
      }, _callee);
    }));
    return _initialize.apply(this, arguments);
  }
  function fetchRouteGeometry() {
    return _fetchRouteGeometry.apply(this, arguments);
  } // --- MAP SETUP ---
  function _fetchRouteGeometry() {
    _fetchRouteGeometry = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var coordsString, apiUrl, response, data, coordinates, _t;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            console.log("[API] Fetching route geometry from Mapbox...");

            // Format coordinates for the API URL: longitude,latitude;longitude,latitude
            coordsString = _dummyRoute.default.map(function (p) {
              return "".concat(p.longitude, ",").concat(p.latitude);
            }).join(';');
            apiUrl = "https://api.mapbox.com/directions/v5/mapbox/driving/".concat(coordsString, "?geometries=geojson&access_token=").concat(MAPBOX_ACCESS_TOKEN);
            _context2.p = 1;
            _context2.n = 2;
            return fetch(apiUrl);
          case 2:
            response = _context2.v;
            _context2.n = 3;
            return response.json();
          case 3:
            data = _context2.v;
            if (data.routes && data.routes.length > 0) {
              // The API returns a GeoJSON LineString. The coordinates are what we need.
              coordinates = data.routes[0].geometry.coordinates;
              console.log("[API] Success! Received a route with ".concat(coordinates.length, " detailed points."));

              // Convert [longitude, latitude] back to {latitude, longitude} format
              routeData = coordinates.map(function (coord) {
                return {
                  latitude: coord[1],
                  longitude: coord[0]
                };
              });
            } else {
              console.error("[API] No routes found.", data);
            }
            _context2.n = 5;
            break;
          case 4:
            _context2.p = 4;
            _t = _context2.v;
            console.error("[API] Error fetching route:", _t);
          case 5:
            return _context2.a(2);
        }
      }, _callee2, null, [[1, 4]]);
    }));
    return _fetchRouteGeometry.apply(this, arguments);
  }
  function initializeMap() {
    var startPoint = routeData[0];
    map = L.map('map').setView([startPoint.latitude, startPoint.longitude], 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    var routeCoordinates = routeData.map(function (p) {
      return [p.latitude, p.longitude];
    });
    L.polyline(routeCoordinates, {
      color: 'blue',
      weight: 5,
      opacity: 0.8
    }).addTo(map);
    var vehicleIcon = L.icon({
      iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
      iconSize: [32, 32],
      iconAnchor: [16, 32]
    });
    vehicleMarker = L.marker([startPoint.latitude, startPoint.longitude], {
      icon: vehicleIcon
    }).addTo(map);
    map.fitBounds(routeCoordinates);
  }

  // --- SIMULATION LOGIC ---
  function moveVehicle() {
    if (currentIndex >= routeData.length - 1) {
      pauseSimulation();
      console.log("End of route reached.");
      return;
    }
    currentIndex++;
    var nextPoint = routeData[currentIndex];
    vehicleMarker.setLatLng([nextPoint.latitude, nextPoint.longitude]);

    // To Keep the marker in the center of the map as it moves
    // map.panTo([nextPoint.latitude, nextPoint.longitude]); 

    updateMetadata(currentIndex);
  }

  // --- UI & METADATA ---
  function updateMetadata(index) {
    var point = routeData[index];
    coordsSpan.textContent = "".concat(point.latitude.toFixed(5), ", ").concat(point.longitude.toFixed(5));
    timestampSpan.textContent = 'N/A';
    speedSpan.textContent = 'N/A';
  }

  // --- CONTROLS & HELPERS
  function setupEventListeners() {
    playBtn.addEventListener('click', startSimulation);
    pauseBtn.addEventListener('click', pauseSimulation);
  }
  function startSimulation() {
    if (simulationInterval) return;
    simulationInterval = setInterval(moveVehicle, SIMULATION_SPEED);
    playBtn.disabled = true;
    pauseBtn.disabled = false;
  }
  function pauseSimulation() {
    clearInterval(simulationInterval);
    simulationInterval = null;
    playBtn.disabled = false;
    pauseBtn.disabled = true;
  }

  // --- START THE APP ---
  initialize();
});
},{"./dummy-route.json":"dummy-route.json"}],"node_modules/parcel-bundler/src/builtins/hmr-runtime.js":[function(require,module,exports) {
var global = arguments[3];
var OVERLAY_ID = '__parcel__error__overlay__';
var OldModule = module.bundle.Module;
function Module(moduleName) {
  OldModule.call(this, moduleName);
  this.hot = {
    data: module.bundle.hotData,
    _acceptCallbacks: [],
    _disposeCallbacks: [],
    accept: function (fn) {
      this._acceptCallbacks.push(fn || function () {});
    },
    dispose: function (fn) {
      this._disposeCallbacks.push(fn);
    }
  };
  module.bundle.hotData = null;
}
module.bundle.Module = Module;
var checkedAssets, assetsToAccept;
var parent = module.bundle.parent;
if ((!parent || !parent.isParcelRequire) && typeof WebSocket !== 'undefined') {
  var hostname = "" || location.hostname;
  var protocol = location.protocol === 'https:' ? 'wss' : 'ws';
  var ws = new WebSocket(protocol + '://' + hostname + ':' + "57276" + '/');
  ws.onmessage = function (event) {
    checkedAssets = {};
    assetsToAccept = [];
    var data = JSON.parse(event.data);
    if (data.type === 'update') {
      var handled = false;
      data.assets.forEach(function (asset) {
        if (!asset.isNew) {
          var didAccept = hmrAcceptCheck(global.parcelRequire, asset.id);
          if (didAccept) {
            handled = true;
          }
        }
      });

      // Enable HMR for CSS by default.
      handled = handled || data.assets.every(function (asset) {
        return asset.type === 'css' && asset.generated.js;
      });
      if (handled) {
        console.clear();
        data.assets.forEach(function (asset) {
          hmrApply(global.parcelRequire, asset);
        });
        assetsToAccept.forEach(function (v) {
          hmrAcceptRun(v[0], v[1]);
        });
      } else if (location.reload) {
        // `location` global exists in a web worker context but lacks `.reload()` function.
        location.reload();
      }
    }
    if (data.type === 'reload') {
      ws.close();
      ws.onclose = function () {
        location.reload();
      };
    }
    if (data.type === 'error-resolved') {
      console.log('[parcel] ✨ Error resolved');
      removeErrorOverlay();
    }
    if (data.type === 'error') {
      console.error('[parcel] 🚨  ' + data.error.message + '\n' + data.error.stack);
      removeErrorOverlay();
      var overlay = createErrorOverlay(data);
      document.body.appendChild(overlay);
    }
  };
}
function removeErrorOverlay() {
  var overlay = document.getElementById(OVERLAY_ID);
  if (overlay) {
    overlay.remove();
  }
}
function createErrorOverlay(data) {
  var overlay = document.createElement('div');
  overlay.id = OVERLAY_ID;

  // html encode message and stack trace
  var message = document.createElement('div');
  var stackTrace = document.createElement('pre');
  message.innerText = data.error.message;
  stackTrace.innerText = data.error.stack;
  overlay.innerHTML = '<div style="background: black; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; opacity: 0.85; font-family: Menlo, Consolas, monospace; z-index: 9999;">' + '<span style="background: red; padding: 2px 4px; border-radius: 2px;">ERROR</span>' + '<span style="top: 2px; margin-left: 5px; position: relative;">🚨</span>' + '<div style="font-size: 18px; font-weight: bold; margin-top: 20px;">' + message.innerHTML + '</div>' + '<pre>' + stackTrace.innerHTML + '</pre>' + '</div>';
  return overlay;
}
function getParents(bundle, id) {
  var modules = bundle.modules;
  if (!modules) {
    return [];
  }
  var parents = [];
  var k, d, dep;
  for (k in modules) {
    for (d in modules[k][1]) {
      dep = modules[k][1][d];
      if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) {
        parents.push(k);
      }
    }
  }
  if (bundle.parent) {
    parents = parents.concat(getParents(bundle.parent, id));
  }
  return parents;
}
function hmrApply(bundle, asset) {
  var modules = bundle.modules;
  if (!modules) {
    return;
  }
  if (modules[asset.id] || !bundle.parent) {
    var fn = new Function('require', 'module', 'exports', asset.generated.js);
    asset.isNew = !modules[asset.id];
    modules[asset.id] = [fn, asset.deps];
  } else if (bundle.parent) {
    hmrApply(bundle.parent, asset);
  }
}
function hmrAcceptCheck(bundle, id) {
  var modules = bundle.modules;
  if (!modules) {
    return;
  }
  if (!modules[id] && bundle.parent) {
    return hmrAcceptCheck(bundle.parent, id);
  }
  if (checkedAssets[id]) {
    return;
  }
  checkedAssets[id] = true;
  var cached = bundle.cache[id];
  assetsToAccept.push([bundle, id]);
  if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
    return true;
  }
  return getParents(global.parcelRequire, id).some(function (id) {
    return hmrAcceptCheck(global.parcelRequire, id);
  });
}
function hmrAcceptRun(bundle, id) {
  var cached = bundle.cache[id];
  bundle.hotData = {};
  if (cached) {
    cached.hot.data = bundle.hotData;
  }
  if (cached && cached.hot && cached.hot._disposeCallbacks.length) {
    cached.hot._disposeCallbacks.forEach(function (cb) {
      cb(bundle.hotData);
    });
  }
  delete bundle.cache[id];
  bundle(id);
  cached = bundle.cache[id];
  if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
    cached.hot._acceptCallbacks.forEach(function (cb) {
      cb();
    });
    return true;
  }
}
},{}]},{},["node_modules/parcel-bundler/src/builtins/hmr-runtime.js","index.js"], null)
//# sourceMappingURL=/naukri-automation-nodejs.e31bb0bc.js.map