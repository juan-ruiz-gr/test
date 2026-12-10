(Array.isArray(self["webpackChunkma_soha"]) ? self["webpackChunkma_soha"] : (self["webpackChunkma_soha"] = [])).push([["application"],{

/***/ "./app/javascript/channels/consumer.js":
/*!*********************************************!*\
  !*** ./app/javascript/channels/consumer.js ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _rails_actioncable__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @rails/actioncable */ "../node_modules/@rails/actioncable/app/assets/javascripts/actioncable.esm.js");
// Action Cable provides the framework to deal with WebSockets in Rails.
// You can generate new channels where WebSocket features live using the `rails generate channel` command.


/* harmony default export */ __webpack_exports__["default"] = ((0,_rails_actioncable__WEBPACK_IMPORTED_MODULE_0__.createConsumer)());

/***/ }),

/***/ "./app/javascript/channels/index.js":
/*!******************************************!*\
  !*** ./app/javascript/channels/index.js ***!
  \******************************************/
/***/ (function(__unused_webpack_module, __unused_webpack_exports, __webpack_require__) {

// Load all the channels within this directory and all subdirectories.
// Channel files must be named *_channel.js.

var channels = __webpack_require__("./app/javascript/channels sync recursive _channel\\.js$");
channels.keys().forEach(channels);

/***/ }),

/***/ "./app/javascript/channels/test_channel.js":
/*!*************************************************!*\
  !*** ./app/javascript/channels/test_channel.js ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _consumer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./consumer */ "./app/javascript/channels/consumer.js");

console.log('Subscribing to test channel');
_consumer__WEBPACK_IMPORTED_MODULE_0__["default"].subscriptions.create({
  channel: "TestChannel"
}, {
  received: function received(data) {
    console.log('received');
    this.appendLine(data);
  },
  appendLine: function appendLine(data) {
    var html = this.createLine(data);
    var element = document.querySelector("[data-actioncable='here']");
    element.insertAdjacentHTML("beforeend", html);
  },
  createLine: function createLine(data) {
    return "\n      <article class=\"test-line\">\n        <span class=\"body\">".concat(data["message"], "</span>\n      </article>\n    ");
  }
});

/***/ }),

/***/ "./app/javascript/controllers/cable_refresh_controller.js":
/*!****************************************************************!*\
  !*** ./app/javascript/controllers/cable_refresh_controller.js ***!
  \****************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _default; }
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "../node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/createClass */ "../node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime/helpers/inherits */ "../node_modules/@babel/runtime/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime/helpers/callSuper */ "../node_modules/@babel/runtime/helpers/esm/callSuper.js");
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @hotwired/stimulus */ "../node_modules/@hotwired/stimulus/dist/stimulus.js");
/* harmony import */ var _channels_consumer__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../channels/consumer */ "./app/javascript/channels/consumer.js");







// controller for receiving DOM updates via ActionCable.
var _default = /*#__PURE__*/function (_Controller) {
  function _default() {
    (0,_babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, _default);
    return (0,_babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__["default"])(this, _default, arguments);
  }
  ;(0,_babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__["default"])(_default, _Controller);
  return (0,_babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(_default, [{
    key: "connect",
    value: function connect() {
      var _this = this;
      this.subscription = _channels_consumer__WEBPACK_IMPORTED_MODULE_5__["default"].subscriptions.create({
        channel: this.element.dataset.cableRefreshChannel,
        id: this.element.dataset.cableRefreshId
      }, {
        received: function received(data) {
          _this.element.innerHTML = data.html;
          // console.log("data", data);
        }
      });
      // console.log("this.subscription", this.subscription);
    }
  }, {
    key: "disconnect",
    value: function disconnect() {
      _channels_consumer__WEBPACK_IMPORTED_MODULE_5__["default"].subscriptions.remove(this.subscription);
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__.Controller);


/***/ }),

/***/ "./app/javascript/controllers/check_boxes_with_input_controller.js":
/*!*************************************************************************!*\
  !*** ./app/javascript/controllers/check_boxes_with_input_controller.js ***!
  \*************************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _default; }
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "../node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/createClass */ "../node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime/helpers/inherits */ "../node_modules/@babel/runtime/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime/helpers/callSuper */ "../node_modules/@babel/runtime/helpers/esm/callSuper.js");
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @hotwired/stimulus */ "../node_modules/@hotwired/stimulus/dist/stimulus.js");





var _default = /*#__PURE__*/function (_Controller) {
  function _default() {
    (0,_babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, _default);
    return (0,_babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__["default"])(this, _default, arguments);
  }
  ;(0,_babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__["default"])(_default, _Controller);
  return (0,_babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(_default, [{
    key: "connect",
    value: function connect() {
      var otherCheckboxIdValue = this.element.dataset.otherCheckboxId;
      var otherInputIdValue = this.element.dataset.otherInputId;
      var showElement = this.showElement;
      var $otherCheckbox = $("#".concat(otherCheckboxIdValue));
      var $otherInput = $("#".concat(otherInputIdValue));
      showElement($otherInput, false);
      $otherCheckbox.removeAttr('name');
      $otherCheckbox.on("change", function (event) {
        showElement($otherInput, event.target.checked);
      });
    }
  }, {
    key: "showElement",
    value: function showElement($element, show) {
      $element.parent().prop('hidden', !show);
      $element.prop('disabled', !show);
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__.Controller);


/***/ }),

/***/ "./app/javascript/controllers/choropleth_controller.js":
/*!*************************************************************!*\
  !*** ./app/javascript/controllers/choropleth_controller.js ***!
  \*************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _default; }
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/toConsumableArray */ "../node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "../node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime/helpers/createClass */ "../node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime/helpers/inherits */ "../node_modules/@babel/runtime/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime/helpers/callSuper */ "../node_modules/@babel/runtime/helpers/esm/callSuper.js");
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @hotwired/stimulus */ "../node_modules/@hotwired/stimulus/dist/stimulus.js");
/* harmony import */ var highcharts_highmaps__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! highcharts/highmaps */ "../node_modules/highcharts/highmaps.js");
/* harmony import */ var highcharts_highmaps__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(highcharts_highmaps__WEBPACK_IMPORTED_MODULE_6__);





function _callSpread(a, e, l) { return a.apply(e, l); }
;


/*
 * %div{data: {'controller' => 'choropleth', 'choropleth-features-value' => raw(@map_data), 'choropleth-title-value' => 'Enrollments'}}
 *   %div{data: {'choropleth-target' => 'map'}}
 */
var _default = /*#__PURE__*/function (_Controller) {
  function _default() {
    (0,_babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_1__["default"])(this, _default);
    return (0,_babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_4__["default"])(this, _default, arguments);
  }
  ;(0,_babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_3__["default"])(_default, _Controller);
  return (0,_babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_2__["default"])(_default, [{
    key: "initialize",
    value: function initialize() {
      this.renderContent();
    }
  }, {
    key: "renderContent",
    value: function renderContent() {
      var params = new URLSearchParams(window.location.search);
      var geoData = {
        "type": "FeatureCollection",
        "name": "geojson",
        "crs": {
          "type": "name",
          "properties": {
            "name": "urn:ogc:def:crs:OGC:1.3:CRS84"
          }
        },
        "features": this.featuresValue
      };
      var maxValue = Math.ceil(_callSpread(Math.max, Math, (0,_babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__["default"])(geoData.features.map(function (t) {
        return t.value;
      }))) / 10) * 10;
      var targetTown = this.townValue || null;
      var labeledTowns = this.labelsValue;
      var map = highcharts_highmaps__WEBPACK_IMPORTED_MODULE_6___default().mapChart(this.mapTarget, {
        title: {
          text: this.titleValue
        },
        caption: {
          text: 'Enrollments per 10,000 residents',
          align: 'center'
        },
        mapView: {
          projection: {
            name: 'WebMercator'
          }
        },
        mapNavigation: {
          enabled: this.navValue,
          buttonOptions: {
            verticalAlign: 'top'
          },
          enableMouseWheelZoom: false
        },
        plotOptions: {
          map: {
            borderColor: '#fff'
          }
        },
        series: [{
          name: 'Municipalities',
          data: this.featuresValue,
          allowPointSelect: true,
          dataLabels: {
            enabled: true,
            formatter: function formatter() {
              if (targetTown == this.point.name) {
                return this.point.name;
              }
              if (labeledTowns.includes(this.point.name)) {
                return this.point.name;
              }
            }
          },
          states: {
            hover: {
              borderColor: '#000',
              brightness: 0
            },
            select: {
              color: '#f00'
            }
          }
        }],
        tooltip: {
          backgroundColor: '#fff',
          formatter: function formatter() {
            var elements = [];
            elements.push("<b>".concat(this.point.name, "</b><br />"));
            elements.push("Enrollments: ".concat(this.point.enrollments.toLocaleString()));
            elements.push("Per ten thousand: ".concat(this.point.value.toLocaleString()));
            elements.push("Population: ".concat(this.point.pop2010.toLocaleString(), "<br />"));
            return elements.join('<br />');
          }
        },
        colorAxis: {
          endOnTick: true,
          min: 0,
          maxColor: '#002266',
          dataClasses: [{
            to: 1
          }, {
            from: 1,
            to: maxValue * .2
          }, {
            from: 1 + maxValue * .2,
            to: maxValue * .4
          }, {
            from: 1 + maxValue * .4,
            to: maxValue * .6
          }, {
            from: 1 + maxValue * .6,
            to: maxValue * .8
          }, {
            from: 1 + maxValue * .8,
            to: maxValue
          }]
        }
      });
      if (targetTown) {
        var selectedTown = map.series[0].points.filter(function (point) {
          return point.name == targetTown;
        });
        if (selectedTown[0]) {
          selectedTown[0].select();
        }
      }
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_5__.Controller);
_default.values = {
  features: Array,
  title: String,
  town: String,
  nav: Boolean,
  labels: Array
};
_default.targets = ["map"];


/***/ }),

/***/ "./app/javascript/controllers/data_health_chart_controller.js":
/*!********************************************************************!*\
  !*** ./app/javascript/controllers/data_health_chart_controller.js ***!
  \********************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _default; }
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "../node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/createClass */ "../node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime/helpers/inherits */ "../node_modules/@babel/runtime/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime/helpers/callSuper */ "../node_modules/@babel/runtime/helpers/esm/callSuper.js");
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @hotwired/stimulus */ "../node_modules/@hotwired/stimulus/dist/stimulus.js");





var _default = /*#__PURE__*/function (_Controller) {
  function _default() {
    (0,_babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, _default);
    return (0,_babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__["default"])(this, _default, arguments);
  }
  ;(0,_babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__["default"])(_default, _Controller);
  return (0,_babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(_default, [{
    key: "initialize",
    value: function initialize() {
      Highcharts.chart(this.containerTarget, {
        title: {
          text: this.titleValue
        },
        chart: {
          type: "line"
        },
        legend: {
          enabled: true
        },
        styledMode: true,
        xAxis: {
          labels: {
            format: "{value:%b %e}"
          },
          type: "datetime"
        },
        yAxis: {
          plotLines: this.thresholdValue ? [{
            color: this.thresholdValue.color,
            value: this.thresholdValue.value,
            width: 2,
            label: {
              text: this.thresholdValue.name + ': ' + this.thresholdValue.value,
              useHTML: true,
              style: {
                backgroundColor: 'white',
                borderRadius: '4px',
                padding: '4px',
                border: '1px solid #ccc'
              },
              y: 15,
              x: 0,
              verticalAlign: 'bottom'
            }
          }] : undefined,
          min: 0,
          max: 100
        },
        series: this.seriesValue,
        plotOptions: {
          series: {
            states: {
              inactive: {
                opacity: 1
              }
            }
          }
        }
      });
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__.Controller);
_default.values = {
  title: String,
  series: Array,
  threshold: Object
};
_default.targets = ["container"];


/***/ }),

/***/ "./app/javascript/controllers/date_picker_controller.js":
/*!**************************************************************!*\
  !*** ./app/javascript/controllers/date_picker_controller.js ***!
  \**************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _default; }
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "../node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/createClass */ "../node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime/helpers/inherits */ "../node_modules/@babel/runtime/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime/helpers/callSuper */ "../node_modules/@babel/runtime/helpers/esm/callSuper.js");
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @hotwired/stimulus */ "../node_modules/@hotwired/stimulus/dist/stimulus.js");
/* harmony import */ var flatpickr__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! flatpickr */ "../node_modules/flatpickr/dist/esm/index.js");






var _default = /*#__PURE__*/function (_Controller) {
  function _default() {
    (0,_babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, _default);
    return (0,_babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__["default"])(this, _default, arguments);
  }
  ;(0,_babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__["default"])(_default, _Controller);
  return (0,_babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(_default, [{
    key: "connect",
    value: function connect() {
      this.flatpickrInstance = (0,flatpickr__WEBPACK_IMPORTED_MODULE_5__["default"])(this.inputTarget, {
        mode: this.modeValue || "range"
      });
    }
  }, {
    key: "disconnect",
    value: function disconnect() {
      this.flatpickrInstance.destroy();
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__.Controller);
_default.targets = ["input"];
_default.values = {
  mode: String
};


/***/ }),

/***/ "./app/javascript/controllers/export_search_form_controller.js":
/*!*********************************************************************!*\
  !*** ./app/javascript/controllers/export_search_form_controller.js ***!
  \*********************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _default; }
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "../node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/createClass */ "../node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime/helpers/inherits */ "../node_modules/@babel/runtime/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime/helpers/callSuper */ "../node_modules/@babel/runtime/helpers/esm/callSuper.js");
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @hotwired/stimulus */ "../node_modules/@hotwired/stimulus/dist/stimulus.js");





var _default = /*#__PURE__*/function (_Controller) {
  function _default() {
    (0,_babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, _default);
    return (0,_babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__["default"])(this, _default, arguments);
  }
  ;(0,_babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__["default"])(_default, _Controller);
  return (0,_babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(_default, [{
    key: "submit",
    value: function submit(event) {
      $(event.target).closest('form').find('[name="authenticity_token"]').prop('disabled', true);
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__.Controller);


/***/ }),

/***/ "./app/javascript/controllers/fmr_110_choropleth_controller.js":
/*!*********************************************************************!*\
  !*** ./app/javascript/controllers/fmr_110_choropleth_controller.js ***!
  \*********************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _default; }
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/toConsumableArray */ "../node_modules/@babel/runtime/helpers/esm/toConsumableArray.js");
/* harmony import */ var _babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/slicedToArray */ "../node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "../node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime/helpers/createClass */ "../node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @babel/runtime/helpers/inherits */ "../node_modules/@babel/runtime/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @babel/runtime/helpers/callSuper */ "../node_modules/@babel/runtime/helpers/esm/callSuper.js");
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @hotwired/stimulus */ "../node_modules/@hotwired/stimulus/dist/stimulus.js");
/* harmony import */ var highcharts_highmaps__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! highcharts/highmaps */ "../node_modules/highcharts/highmaps.js");
/* harmony import */ var highcharts_highmaps__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(highcharts_highmaps__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var history__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! history */ "../node_modules/history/index.js");






function _callSpread(a, e, l) { return a.apply(e, l); }
;


var _default = /*#__PURE__*/function (_Controller) {
  function _default() {
    (0,_babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_2__["default"])(this, _default);
    return (0,_babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_5__["default"])(this, _default, arguments);
  }
  ;(0,_babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_4__["default"])(_default, _Controller);
  return (0,_babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_3__["default"])(_default, [{
    key: "initialize",
    value: function initialize() {
      this.radioSelector = "input:radio[name=\"".concat(this.fmrTypeRadioNameValue, "\"]");
      this.$layerToggle = {
        'TOWN': $("#".concat(this.townLayerToggleIdValue)),
        'MSA': $("#".concat(this.msaLayerToggleIdValue)),
        'COMMUNITIES': $("#".concat(this.communitiesLayerToggleIdValue))
      };
      this.history = (0,history__WEBPACK_IMPORTED_MODULE_8__.createBrowserHistory)();
      this.initializeSeries();
      this.initializeTabs();
      this.initializeEvents();
      this.renderContent();
      this.toggleFmrType();
      this.fmrSortUrlName = "".concat(this.fmrTabIdValue, "_sort").replaceAll('-', '_');
      this.safmrSortUrlName = "".concat(this.safmrTabIdValue, "_sort").replaceAll('-', '_');
      var searchParams = new URLSearchParams(window.location.search);
      if (searchParams.get(this.fmrSortUrlName) || searchParams.get(this.safmrSortUrlName)) {
        this.fmrConf[this.fmrType]['$tab'].click();
      }
      $('#frms110-content').show();
    }
  }, {
    key: "initializeSeries",
    value: function initializeSeries() {
      var selectedZipCodeValue = this.selectedZipCodeValue || null;
      var selectedTownValue = this.selectedTownValue || null;
      this.series = [];
      this.seriesConf = {
        'FMR': {
          'series': this.fmr(),
          'selected': selectedTownValue
        },
        'SAFMR': {
          'series': this.safmr(),
          'selected': selectedZipCodeValue
        },
        'TOWN': {
          'series': this.townOutline()
        },
        'MSA': {
          'series': this.msaOutline()
        },
        'COMMUNITIES': {
          'series': this.communitiesOutline()
        }
      };
      for (var _i = 0, _Object$entries = Object.entries(Object.entries(this.seriesConf)); _i < _Object$entries.length; _i++) {
        var _ref = _Object$entries[_i];
        var _ref2 = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_1__["default"])(_ref, 2);
        var index = _ref2[0];
        var _ref2$ = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_1__["default"])(_ref2[1], 2);
        var key = _ref2$[0];
        var value = _ref2$[1];
        value['index'] = index;
        this.series.push(value['series']);
      }
    }
  }, {
    key: "getSelectedValue",
    value: function getSelectedValue(name) {
      return this.seriesConf[name]['selected'];
    }
  }, {
    key: "getSeriesIndex",
    value: function getSeriesIndex(name) {
      return this.seriesConf[name]['index'];
    }
  }, {
    key: "getSeries",
    value: function getSeries(name) {
      return this.map.series[this.getSeriesIndex(name)];
    }
  }, {
    key: "toggleMapSeries",
    value: function toggleMapSeries(enabledIndexes, disabledIndexes) {
      var _this = this;
      disabledIndexes.forEach(function (index) {
        _this.map.series[index].setVisible(false, false);
      });
      enabledIndexes.forEach(function (index) {
        _this.map.series[index].setVisible(true, false);
      });
      Object.keys(this.$layerToggle).forEach(function (key) {
        _this.getSeries(key).setVisible(_this.$layerToggle[key].prop('checked'), false);
      });
      this.map.redraw(false);
      this.updateUrl();
    }
  }, {
    key: "updateUrl",
    value: function updateUrl() {
      var _this2 = this;
      var searchParams = new URLSearchParams(window.location.search);
      // Update fmr_type
      searchParams["delete"]('search[fmr_type]');
      searchParams.append('search[fmr_type]', this.fmrType);
      // Update selected_layers
      searchParams["delete"]('search[selected_layers][]');
      searchParams.append('search[selected_layers][]', '');
      Object.keys(this.$layerToggle).forEach(function (key) {
        if (_this2.$layerToggle[key].prop('checked')) {
          searchParams.append('search[selected_layers][]', key);
        }
      });
      // Rewrite url
      var url = "?".concat(searchParams.toString());
      this.history.replace(url);
    }
  }, {
    key: "initializeTabs",
    value: function initializeTabs() {
      this.fmrConf = {
        'FMR': {
          '$tab': $("#".concat(this.fmrTabIdValue)),
          'mapSeries': [this.getSeriesIndex('FMR')],
          'locationLabel': 'Town',
          'relatedLocationsLabel': 'Zip Codes'
        },
        'SAFMR': {
          '$tab': $("#".concat(this.safmrTabIdValue)),
          'mapSeries': [this.getSeriesIndex('SAFMR')],
          'locationLabel': 'Zip Code',
          'relatedLocationsLabel': 'Towns'
        }
      };
    }
  }, {
    key: "toggleTableTab",
    value: function toggleTableTab($enableTab, $disableTab) {
      $enableTab.show();
      if ($disableTab.hasClass('active')) {
        $enableTab.click();
      }
      $disableTab.hide();
    }
  }, {
    key: "toggleFmrType",
    value: function toggleFmrType() {
      var fmrType = $("".concat(this.radioSelector, ":checked")).val();
      this.fmrType = fmrType;
      var disabledFmrType = Object.keys(this.fmrConf).filter(function (element) {
        return element != fmrType;
      });
      this.toggleTableTab(this.fmrConf[fmrType]['$tab'], this.fmrConf[disabledFmrType]['$tab']);
      this.toggleMapSeries(this.fmrConf[fmrType]['mapSeries'], this.fmrConf[disabledFmrType]['mapSeries']);
      var title = "".concat(this.selectedSizeNameValue, " ").concat(fmrType, " for ").concat(this.selectedYearValue);
      this.map.setTitle({
        text: title
      });
    }
  }, {
    key: "initializeEvents",
    value: function initializeEvents() {
      var _this3 = this;
      var controller = this;
      Object.keys(this.$layerToggle).forEach(function (key) {
        _this3.$layerToggle[key].change(function (event) {
          return _this3.toggleFmrType();
        });
      });
      $(this.radioSelector).change(function (event) {
        return _this3.toggleFmrType();
      });
      $(".".concat(this.selectedValueUrlClassValue)).click(function (event) {
        event.preventDefault();
        var searchParams = new URLSearchParams(window.location.search);
        var value = $(event.target).data('selected-value');
        var name = $(event.target).data('selected-name');
        searchParams["delete"](controller.fmrSortUrlName);
        searchParams["delete"](controller.safmrSortUrlName);
        searchParams["delete"](name);
        searchParams.append(name, value);
        location.href = "?".concat(searchParams.toString());
      });
      $(".sortable-header").click(function (event) {
        event.preventDefault();
        var searchParams = new URLSearchParams(window.location.search);
        var fmrValue = $(event.target).data(controller.fmrSortUrlName.replaceAll('_', '-'));
        var safmrValue = $(event.target).data(controller.safmrSortUrlName.replaceAll('_', '-'));
        searchParams["delete"](controller.fmrSortUrlName);
        searchParams["delete"](controller.safmrSortUrlName);
        searchParams.append(controller.fmrSortUrlName, fmrValue);
        searchParams.append(controller.safmrSortUrlName, safmrValue);
        location.href = "?".concat(searchParams.toString());
      });
    }
  }, {
    key: "formatterFunction",
    value: function formatterFunction(point) {
      var _this4 = this;
      if (point.series.name == 'MSA') {
        return false;
      }

      // Depending on how many alt_names split it and change formatting
      var relatedLocationsLabel = this.fmrConf[this.fmrType]['relatedLocationsLabel'];
      var relatedLocations = [];
      if (point.alt_names) {
        var alt_names_array = point.alt_names.split(", ");
        var chunkSize = 5;
        if (alt_names_array.length <= 5) {
          relatedLocations.push("".concat(relatedLocationsLabel, ": <b>").concat(point.alt_names, "</b>"));
        } else {
          relatedLocations.push("".concat(relatedLocationsLabel, ":"));
          for (var i = 0; i < alt_names_array.length; i += chunkSize) {
            var chunk = alt_names_array.slice(i, i + chunkSize);
            relatedLocations.push(chunk.join(", "));
          }
        }
      } else {
        relatedLocations.push("".concat(relatedLocationsLabel, ": Data unavailable"));
      }
      var elements = [];
      elements.push("".concat(this.fmrConf[this.fmrType]['locationLabel'], ": <b>").concat(point.name, "</b>"));
      if (this.fmrType == 'SAFMR') {
        elements = elements.concat(relatedLocations);
      }
      if (point.metro_area_name) {
        elements.push("MSA: <b>".concat(point.metro_area_name, "</b>"));
      }
      elements.push("Size: ".concat(this.selectedSizeNameValue));
      elements.push("Year: ".concat(this.selectedYearValue));
      elements.push('<br />');
      this.multipliersValue.forEach(function (multiplier) {
        var label = "".concat(Math.trunc(multiplier * 100), "% ").concat(_this4.fmrType);
        var value = point.value > 0 ? "$".concat(Math.trunc(multiplier * point.value).toLocaleString()) : 'Data unavailable';
        elements.push("<span>".concat(label, ": <b>").concat(value, "</b></span>"));
      });
      elements.push('<br />');
      if (this.fmrType == 'FMR') {
        elements = elements.concat(relatedLocations);
      }
      return elements.join('<br />');
    }
  }, {
    key: "safmr",
    value: function safmr() {
      var controller = this;
      return {
        zIndex: 0,
        data: this.safmrFilledMapDataValue,
        allowPointSelect: true,
        selectedSize: this.selectedSizeValue,
        selectedSizeName: this.selectedSizeNameValue,
        dataLabels: {
          enabled: true,
          formatter: function formatter() {
            if (this.point.name == controller.getSelectedValue('SAFMR')) {
              return this.point.name;
            }
          }
        },
        states: {
          hover: {
            borderColor: '#000',
            brightness: 0
          },
          inactive: {
            opacity: 1
          },
          select: {
            color: '#f00'
          }
        }
      };
    }
  }, {
    key: "fmr",
    value: function fmr() {
      var controller = this;
      return {
        zIndex: 0,
        data: this.fmrFilledMapDataValue,
        allowPointSelect: true,
        selectedSize: this.selectedSizeValue,
        selectedSizeName: this.selectedSizeNameValue,
        dataLabels: {
          enabled: true,
          formatter: function formatter() {
            if (this.point.name == controller.getSelectedValue('FMR')) {
              return this.point.name;
            }
          }
        },
        states: {
          hover: {
            borderColor: '#000',
            brightness: 0
          },
          inactive: {
            opacity: 1
          },
          select: {
            color: '#f00'
          }
        }
      };
    }
  }, {
    key: "msaOutline",
    value: function msaOutline() {
      return {
        showInLegend: false,
        colorAxis: false,
        color: '#000',
        lineWidth: 2,
        zIndex: 2,
        type: 'mapline',
        name: 'MSA',
        data: this.msaMapDataValue,
        dataLabels: {
          enabled: true,
          color: 'rgba(0, 0, 0, 1)',
          borderRadius: 5,
          backgroundColor: 'rgba(255, 255, 255, 0.75)',
          formatter: function formatter() {
            return this.point.name;
          }
        },
        states: {
          hover: {
            borderColor: '#f00',
            color: '#f00'
          },
          inactive: {
            opacity: 1
          },
          select: {
            borderColor: '#f00',
            color: '#f00'
          }
        }
      };
    }
  }, {
    key: "communitiesOutline",
    value: function communitiesOutline() {
      return {
        showInLegend: false,
        colorAxis: false,
        color: '#808080',
        lineWidth: 1,
        zIndex: 1,
        type: 'mapline',
        name: 'COMMUNITIES',
        data: this.communitiesMapDataValue,
        dataLabels: {
          enabled: false
        },
        states: {
          hover: {
            borderColor: '#f00',
            color: '#f00'
          },
          inactive: {
            opacity: 1
          },
          select: {
            borderColor: '#f00',
            color: '#f00'
          }
        }
      };
    }
  }, {
    key: "townOutline",
    value: function townOutline() {
      return {
        showInLegend: false,
        colorAxis: false,
        color: '#808080',
        lineWidth: 1,
        zIndex: 1,
        type: 'mapline',
        name: 'MSA',
        data: this.fmrFilledMapDataValue,
        dataLabels: {
          enabled: false
        },
        states: {
          hover: {
            borderColor: '#f00',
            color: '#f00'
          },
          inactive: {
            opacity: 1
          },
          select: {
            borderColor: '#f00',
            color: '#f00'
          }
        }
      };
    }
  }, {
    key: "highlightSelectedValue",
    value: function highlightSelectedValue(layerName) {
      var selectedValue = this.getSelectedValue(layerName) || null;
      if (selectedValue) {
        var selectedLayer = this.getSeries(layerName).points.filter(function (point) {
          return point.name == selectedValue;
        });
        if (selectedLayer[0]) {
          selectedLayer[0].select();
        }
      }
    }
  }, {
    key: "renderContent",
    value: function renderContent() {
      var controller = this;
      $('#frms110-content').hide();
      this.map = highcharts_highmaps__WEBPACK_IMPORTED_MODULE_7___default().mapChart(this.mapTarget, {
        title: {
          text: 'FMR and SAFMR Map'
        },
        legend: {
          title: {
            text: 'FMR in Dollars'
          }
        },
        caption: {
          text: this.captionTextValue,
          align: 'center'
        },
        mapView: {
          projection: {
            name: 'WebMercator'
          }
        },
        mapNavigation: {
          enabled: this.navValue,
          buttonOptions: {
            verticalAlign: 'top'
          },
          enableMouseWheelZoom: false
        },
        plotOptions: {
          map: {
            borderColor: '#fff'
          }
        },
        series: this.series,
        tooltip: {
          colorAxis: false,
          backgroundColor: '#fff',
          formatter: function formatter() {
            return controller.formatterFunction(this.point);
          }
        },
        colorAxis: {
          labels: {
            format: "${value:0f}"
          },
          enabled: true,
          min: _callSpread(Math.min, Math, (0,_babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__["default"])(this.safmrFilledMapDataValue.map(function (v) {
            return v.value;
          }).filter(function (v) {
            return v > 0;
          })).concat((0,_babel_runtime_helpers_toConsumableArray__WEBPACK_IMPORTED_MODULE_0__["default"])(this.fmrFilledMapDataValue.map(function (v) {
            return v.value;
          }).filter(function (v) {
            return v > 0;
          })))),
          startOnTick: false
        }
      });
      this.highlightSelectedValue('SAFMR');
      this.highlightSelectedValue('FMR');
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_6__.Controller);
_default.values = {
  nav: Boolean,
  captionText: String,
  selectedSize: String,
  selectedSizeName: String,
  selectedYear: String,
  fmrTypeRadioName: String,
  multipliers: Array,
  selectedTown: String,
  fmrTabId: String,
  fmrFilledMapData: Array,
  selectedZipCode: String,
  safmrTabId: String,
  safmrFilledMapData: Array,
  msaMapData: Array,
  communitiesMapData: Array,
  townLayerToggleId: String,
  msaLayerToggleId: String,
  communitiesLayerToggleId: String,
  selectedValueUrlClass: String
};
_default.targets = ["map"];


/***/ }),

/***/ "./app/javascript/controllers/index.js":
/*!*********************************************!*\
  !*** ./app/javascript/controllers/index.js ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @hotwired/stimulus */ "../node_modules/@hotwired/stimulus/dist/stimulus.js");
/* harmony import */ var _hotwired_stimulus_webpack_helpers__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @hotwired/stimulus-webpack-helpers */ "../node_modules/@hotwired/stimulus-webpack-helpers/dist/stimulus-webpack-helpers.js");
// Load all the controllers within this directory and all subdirectories.
// Controller files must be named *_controller.js.



var application = _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_0__.Application.start();
var context = __webpack_require__("./app/javascript/controllers sync recursive .js$");
var context_components = __webpack_require__("./app/components sync recursive [-_]controller.js$");
application.load((0,_hotwired_stimulus_webpack_helpers__WEBPACK_IMPORTED_MODULE_1__.definitionsFromContext)(context).concat((0,_hotwired_stimulus_webpack_helpers__WEBPACK_IMPORTED_MODULE_1__.definitionsFromContext)(context_components)));

/***/ }),

/***/ "./app/javascript/controllers/nav_confirmation_controller.js":
/*!*******************************************************************!*\
  !*** ./app/javascript/controllers/nav_confirmation_controller.js ***!
  \*******************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _default; }
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "../node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/createClass */ "../node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime/helpers/inherits */ "../node_modules/@babel/runtime/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime/helpers/callSuper */ "../node_modules/@babel/runtime/helpers/esm/callSuper.js");
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @hotwired/stimulus */ "../node_modules/@hotwired/stimulus/dist/stimulus.js");
/* harmony import */ var _rails_ujs_app_assets_javascripts_rails_ujs_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @rails/ujs/app/assets/javascripts/rails-ujs.js */ "../node_modules/@rails/ujs/app/assets/javascripts/rails-ujs.js");
/* harmony import */ var _rails_ujs_app_assets_javascripts_rails_ujs_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_rails_ujs_app_assets_javascripts_rails_ujs_js__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var bootstrap__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! bootstrap */ "../node_modules/bootstrap/dist/js/bootstrap.esm.js");





// Deep import, same workaround as packs/application.js; revert both together.


var _default = /*#__PURE__*/function (_Controller) {
  function _default() {
    (0,_babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, _default);
    return (0,_babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__["default"])(this, _default, arguments);
  }
  ;(0,_babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__["default"])(_default, _Controller);
  return (0,_babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(_default, [{
    key: "connect",
    value: function connect() {}
  }, {
    key: "confirm",
    value: function confirm(event) {
      var _this = this;
      var eventTarget = event.currentTarget;
      event.preventDefault();
      event.stopPropagation();
      var promise = new Promise(function (resolve, reject) {
        _this.confirmationResolve = resolve;
        _this.confirmationReject = reject;
        var myModal = new bootstrap__WEBPACK_IMPORTED_MODULE_6__.Modal(_this.confirmationModalTarget);
        myModal.show();
      });
      promise.then(function () {
        _this._navigate(eventTarget);
      }, function () {});
    }
  }, {
    key: "accept",
    value: function accept(event) {
      event.preventDefault();
      bootstrap__WEBPACK_IMPORTED_MODULE_6__.Modal.getOrCreateInstance(this.confirmationModalTarget).hide();
      this.confirmationResolve();
    }
  }, {
    key: "reject",
    value: function reject(event) {
      event.preventDefault();
      bootstrap__WEBPACK_IMPORTED_MODULE_6__.Modal.getOrCreateInstance(this.confirmationModalTarget).hide();
      this.confirmationReject();
    }
  }, {
    key: "_navigate",
    value: function _navigate(link) {
      var method = link.dataset.method || "GET";
      var href = link.href || link.dataset.href;
      var csrfToken = _rails_ujs_app_assets_javascripts_rails_ujs_js__WEBPACK_IMPORTED_MODULE_5___default().csrfToken();
      var csrfParam = _rails_ujs_app_assets_javascripts_rails_ujs_js__WEBPACK_IMPORTED_MODULE_5___default().csrfParam();
      var form = document.createElement("form");
      var formContent = "<input name='_method' value='".concat(method, "' type='hidden' />");
      if (csrfParam != null && csrfToken != null && !_rails_ujs_app_assets_javascripts_rails_ujs_js__WEBPACK_IMPORTED_MODULE_5___default().isCrossDomain(href)) {
        formContent += "<input name='".concat(csrfParam, "' value='").concat(csrfToken, "' type='hidden' />");
      }

      // Must trigger submit by click on a button, else "submit" event handler won't work!
      // https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit
      formContent += '<input type="submit" />';
      form.method = "post";
      form.action = href;
      if (link.target) {
        form.target = link.target;
      }
      form.innerHTML = formContent;
      form.style.display = "none";
      document.body.appendChild(form);
      form.querySelector('[type="submit"]').click();
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__.Controller);
_default.targets = ["confirmationModal"];


/***/ }),

/***/ "./app/javascript/controllers/pagy_controller.js":
/*!*******************************************************!*\
  !*** ./app/javascript/controllers/pagy_controller.js ***!
  \*******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _default; }
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "../node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/createClass */ "../node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime/helpers/inherits */ "../node_modules/@babel/runtime/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime/helpers/callSuper */ "../node_modules/@babel/runtime/helpers/esm/callSuper.js");
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @hotwired/stimulus */ "../node_modules/@hotwired/stimulus/dist/stimulus.js");





var _default = /*#__PURE__*/function (_Controller) {
  function _default() {
    (0,_babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, _default);
    return (0,_babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__["default"])(this, _default, arguments);
  }
  ;(0,_babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__["default"])(_default, _Controller);
  return (0,_babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(_default, [{
    key: "connect",
    value: function connect() {}
  }, {
    key: "submitForm",
    value: function submitForm(event) {
      event.preventDefault();
      var url = new URL(event.target.getAttribute('href'), window.location);
      var pageInput = this.pageInputTarget;
      pageInput.value = url.searchParams.get('page');
      this.formTarget.requestSubmit();
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__.Controller);
_default.targets = ['form', 'pageInput'];


/***/ }),

/***/ "./app/javascript/controllers/select_with_input_controller.js":
/*!********************************************************************!*\
  !*** ./app/javascript/controllers/select_with_input_controller.js ***!
  \********************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _default; }
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "../node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/createClass */ "../node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime/helpers/inherits */ "../node_modules/@babel/runtime/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime/helpers/callSuper */ "../node_modules/@babel/runtime/helpers/esm/callSuper.js");
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @hotwired/stimulus */ "../node_modules/@hotwired/stimulus/dist/stimulus.js");





var _default = /*#__PURE__*/function (_Controller) {
  function _default() {
    (0,_babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, _default);
    return (0,_babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__["default"])(this, _default, arguments);
  }
  ;(0,_babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__["default"])(_default, _Controller);
  return (0,_babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(_default, [{
    key: "connect",
    value: function connect() {
      var id = this.element.dataset.id;
      var otherValue = this.element.dataset.otherValue;
      var setInputs = this.setInputs;
      var $select = $("#".concat(id));
      var $input = $("#".concat(id, "_other"));
      setInputs($select, $input);
      var options = $("#".concat(id, " option")).toArray().filter(function (element) {
        return $(element).val().length > 0 && $(element).val() != otherValue;
      });
      if (options.length == 0) {
        setInputs($input, $select);
      }
      $select.on("change", function () {
        if ($select.val() == otherValue) {
          setInputs($input, $select);
          $input.val('');
          $input.focus();
          $select.val([]);
        }
      });
      $input.on("blur", function () {
        if ($input.val().trim().length == 0 && options.length > 0) {
          setInputs($select, $input);
        }
      });
    }
  }, {
    key: "setInputs",
    value: function setInputs($enable, $disable) {
      $enable.parent().prop('hidden', false);
      $enable.prop('disabled', false);
      $disable.parent().prop('hidden', true);
      $disable.prop('disabled', true);
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__.Controller);


/***/ }),

/***/ "./app/javascript/controllers/upload_btn_controller.js":
/*!*************************************************************!*\
  !*** ./app/javascript/controllers/upload_btn_controller.js ***!
  \*************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _default; }
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "../node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/createClass */ "../node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime/helpers/inherits */ "../node_modules/@babel/runtime/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime/helpers/callSuper */ "../node_modules/@babel/runtime/helpers/esm/callSuper.js");
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @hotwired/stimulus */ "../node_modules/@hotwired/stimulus/dist/stimulus.js");





var _default = /*#__PURE__*/function (_Controller) {
  function _default() {
    (0,_babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, _default);
    return (0,_babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__["default"])(this, _default, arguments);
  }
  ;(0,_babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__["default"])(_default, _Controller);
  return (0,_babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(_default, [{
    key: "connect",
    value: function connect() {}
  }, {
    key: "selectFile",
    value: function selectFile(event) {
      event.preventDefault();
      $(this.fileInputTarget).click();
      event.currentTarget.blur();
    }
  }, {
    key: "submit",
    value: function submit(_event) {
      this.element.submit();
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__.Controller);
_default.targets = ["fileInput"];


/***/ }),

/***/ "./app/javascript/controllers/zip_code_choropleth_controller.js":
/*!**********************************************************************!*\
  !*** ./app/javascript/controllers/zip_code_choropleth_controller.js ***!
  \**********************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ _default; }
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "../node_modules/@babel/runtime/helpers/esm/classCallCheck.js");
/* harmony import */ var _babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/createClass */ "../node_modules/@babel/runtime/helpers/esm/createClass.js");
/* harmony import */ var _babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @babel/runtime/helpers/inherits */ "../node_modules/@babel/runtime/helpers/esm/inherits.js");
/* harmony import */ var _babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @babel/runtime/helpers/callSuper */ "../node_modules/@babel/runtime/helpers/esm/callSuper.js");
/* harmony import */ var _hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @hotwired/stimulus */ "../node_modules/@hotwired/stimulus/dist/stimulus.js");
/* harmony import */ var highcharts_highmaps__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! highcharts/highmaps */ "../node_modules/highcharts/highmaps.js");
/* harmony import */ var highcharts_highmaps__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(highcharts_highmaps__WEBPACK_IMPORTED_MODULE_5__);






var _default = /*#__PURE__*/function (_Controller) {
  function _default() {
    (0,_babel_runtime_helpers_classCallCheck__WEBPACK_IMPORTED_MODULE_0__["default"])(this, _default);
    return (0,_babel_runtime_helpers_callSuper__WEBPACK_IMPORTED_MODULE_3__["default"])(this, _default, arguments);
  }
  ;(0,_babel_runtime_helpers_inherits__WEBPACK_IMPORTED_MODULE_2__["default"])(_default, _Controller);
  return (0,_babel_runtime_helpers_createClass__WEBPACK_IMPORTED_MODULE_1__["default"])(_default, [{
    key: "initialize",
    value: function initialize() {
      this.renderContent();
    }
  }, {
    key: "formatterFunction",
    value: function formatterFunction() {
      var msg = "<b>".concat(this.point.category, ": ").concat(this.point.name, "</b>");
      if (this.point.category !== 'County') {
        msg += "\n        <br />\n      ";
        if (this.point.average_fmr) {
          msg += "\n        <br />\n          Average FMR: ".concat(this.point.average_fmr, "<br />\n          Average Rent: ").concat(this.point.average_rent, "<br />\n          Average Rent / Average FMR: ").concat(this.point.value, "<br />\n          ");
        }
        msg += "\n        <br />\n        sro_fmr: ".concat(this.point.sro_fmr, "<br />\n        esro_fmr: ").concat(this.point.esro_fmr, "<br />\n        efficiency_or_studio_fmr: ").concat(this.point.efficiency_or_studio_fmr, "<br />\n        one_bedroom_fmr: ").concat(this.point.bdrm_1_fmr, "<br />\n        two_bedroom_fmr: ").concat(this.point.bdrm_2_fmr, "<br />\n        three_bedroom_fmr: ").concat(this.point.bdrm_3_fmr, "<br />\n        four_bedroom_fmr: ").concat(this.point.bdrm_4_fmr, "<br />\n        five_bedroom_fmr: ").concat(this.point.bdrm_5_fmr, "<br />\n        six_bedroom_fmr: ").concat(this.point.bdrm_6_fmr, "<br />\n      ");
      }
      return msg;
    }
  }, {
    key: "colorAxis",
    value: function colorAxis() {
      return {
        dataClasses: [{
          color: '#D3D3D3',
          to: 0
        }, {
          color: '#0091D5',
          from: 0.00,
          to: 0.85
        }, {
          color: '#A5D8DD',
          from: 0.85,
          to: 0.95
        }, {
          color: '#6AB187',
          from: 0.95,
          to: 1.05
        }, {
          color: '#DBAE58',
          from: 1.05,
          to: 1.15
        }, {
          color: '#D32D41',
          from: 1.15
        }]
      };
    }
  }, {
    key: "renderContent",
    value: function renderContent() {
      var selectedZipCodeValue = this.selectedZipCodeValue || null;
      var map = highcharts_highmaps__WEBPACK_IMPORTED_MODULE_5___default().mapChart(this.mapTarget, {
        title: {
          text: this.titleValue
        },
        caption: {
          text: this.captionTextValue,
          align: 'center'
        },
        mapView: {
          projection: {
            name: 'WebMercator'
          }
        },
        mapNavigation: {
          enabled: this.navValue,
          buttonOptions: {
            verticalAlign: 'top'
          },
          enableMouseWheelZoom: false
        },
        plotOptions: {
          map: {
            borderColor: '#fff'
          }
        },
        series: [{
          zIndex: 0,
          name: this.filledMapDataLabelValue,
          data: this.filledMapDataValue,
          allowPointSelect: true,
          dataLabels: {
            enabled: true,
            formatter: function formatter() {
              if (this.point.name == selectedZipCodeValue) {
                return this.point.name;
              }
            }
          },
          states: {
            hover: {
              borderColor: '#000',
              brightness: 0
            },
            inactive: {
              opacity: 1
            },
            select: {
              color: '#f00'
            }
          }
        }, {
          colorAxis: false,
          zIndex: 1,
          type: 'mapline',
          name: this.outlinesMapDataLabelValue,
          data: this.outlinesMapDataValue,
          allowPointSelect: false,
          dataLabels: {
            enabled: true,
            formatter: function formatter() {
              return this.point.name;
            }
          },
          states: {
            hover: {
              borderColor: '#000',
              brightness: 0
            },
            inactive: {
              opacity: 1
            }
          }
        }],
        tooltip: {
          colorAxis: false,
          backgroundColor: '#fff',
          formatter: this.formatterFunction
        },
        colorAxis: this.colorAxis()
      });
      if (selectedZipCodeValue) {
        var selectedZipCode = map.series[0].points.filter(function (point) {
          return point.name == selectedZipCodeValue;
        });
        if (selectedZipCode[0]) {
          selectedZipCode[0].select();
        }
      }
    }
  }]);
}(_hotwired_stimulus__WEBPACK_IMPORTED_MODULE_4__.Controller);
_default.values = {
  outlinesMapData: Array,
  outlinesMapDataLabel: String,
  filledMapData: Array,
  filledMapDataLabel: String,
  title: String,
  nav: Boolean,
  captionText: String,
  selectedZipCode: String
};
_default.targets = ["map"];


/***/ }),

/***/ "./app/javascript/packs/application.js":
/*!*********************************************!*\
  !*** ./app/javascript/packs/application.js ***!
  \*********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _rails_ujs_app_assets_javascripts_rails_ujs_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @rails/ujs/app/assets/javascripts/rails-ujs.js */ "../node_modules/@rails/ujs/app/assets/javascripts/rails-ujs.js");
/* harmony import */ var _rails_ujs_app_assets_javascripts_rails_ujs_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_rails_ujs_app_assets_javascripts_rails_ujs_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jquery */ "../node_modules/jquery/dist-module/jquery.module.js");
/* harmony import */ var bootstrap__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! bootstrap */ "../node_modules/bootstrap/dist/js/bootstrap.esm.js");
/* harmony import */ var highcharts_highmaps__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! highcharts/highmaps */ "../node_modules/highcharts/highmaps.js");
/* harmony import */ var highcharts_highmaps__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(highcharts_highmaps__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var highcharts_modules_accessibility__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! highcharts/modules/accessibility */ "../node_modules/highcharts/modules/accessibility.js");
/* harmony import */ var controllers__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! controllers */ "./app/javascript/controllers/index.js");
// This file is automatically compiled by Webpack, along with any other files
// present in this directory. You're encouraged to place your actual application logic in
// a relevant structure within app/javascript and only use these pack files to reference
// that code so it'll be compiled.

// Deep import: @rails/ujs 7.1.600's ESM entry builds an incomplete webpack runtime. Revert to "@rails/ujs"
// once a release fixes that; test by switching back, compiling, and checking data-confirm/data-remote work.

_rails_ujs_app_assets_javascripts_rails_ujs_js__WEBPACK_IMPORTED_MODULE_0___default().start();
window.Turbolinks = __webpack_require__(/*! turbolinks */ "../node_modules/turbolinks/dist/turbolinks.js");
window.Turbolinks.start();
(__webpack_require__(/*! @rails/activestorage */ "../node_modules/@rails/activestorage/app/assets/javascripts/activestorage.esm.js").start)();
__webpack_require__(/*! channels */ "./app/javascript/channels/index.js");

window.$ = jquery__WEBPACK_IMPORTED_MODULE_1__["default"];

// Highmaps build covers every chart type we use. One core instance means the accessibility
// module, setOptions, and the render hook below apply to maps and charts alike.


window.bootstrap = bootstrap__WEBPACK_IMPORTED_MODULE_2__;
window.Highcharts = (highcharts_highmaps__WEBPACK_IMPORTED_MODULE_3___default());
highcharts_highmaps__WEBPACK_IMPORTED_MODULE_3___default().setOptions({
  credits: {
    enabled: false
  },
  // v13 defaults to 'light dark' (follows OS setting); SOHA has no dark mode.
  palette: {
    colorScheme: 'light'
  },
  chart: {
    shadow: false
  },
  tooltip: {
    shadow: false
  },
  plotOptions: {
    series: {
      shadow: false,
      dataLabels: {
        shadow: false
      }
    }
  },
  // Space legend items so the accessibility module's proxy buttons meet WCAG 2.5.8 target size.
  legend: {
    itemMarginTop: 5,
    itemMarginBottom: 5
  },
  accessibility: {
    // Keyboard nav makes the chart container focusable without a widget role (axe focus-order-semantics).
    keyboardNavigation: {
      enabled: false
    },
    // Default emits a heading that breaks page heading order (axe heading-order).
    screenReaderSection: {
      beforeChartFormat: '<div>{chartTitle}</div>'
    }
  }
});

// Rename each chart's shadow filter with a unique ID (WCAG 4.1.1: no duplicate IDs).
highcharts_highmaps__WEBPACK_IMPORTED_MODULE_3___default().addEvent((highcharts_highmaps__WEBPACK_IMPORTED_MODULE_3___default().Chart), 'render', function () {
  var _this = this;
  var svg = this.container && this.container.querySelector('svg');
  if (!svg) return;
  svg.querySelectorAll('filter[id^="highcharts-drop-shadow"]').forEach(function (filter) {
    if (filter.id.includes('-chart')) return;
    var newId = filter.id + '-chart' + _this.index;
    var oldRef = 'url(#' + filter.id + ')';
    filter.id = newId;
    svg.querySelectorAll('[filter="' + oldRef + '"]').forEach(function (el) {
      el.setAttribute('filter', 'url(#' + newId + ')');
    });
  });
});
var initializeBootstrapTooltips = function initializeBootstrapTooltips() {
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function (element) {
    bootstrap__WEBPACK_IMPORTED_MODULE_2__.Tooltip.getOrCreateInstance(element);
  });
};
document.addEventListener("DOMContentLoaded", initializeBootstrapTooltips);
document.addEventListener("turbolinks:load", initializeBootstrapTooltips);

// Uncomment to copy all static images under ../images to the output folder and reference
// them with the image_pack_tag helper in views (e.g <%= image_pack_tag 'rails.png' %>)
// or the `imagePath` JavaScript helper below.

var images = __webpack_require__("./app/javascript/images sync recursive ^\\.\\/.*$");
var imagePathIgnored = function imagePathIgnored(name) {
  return images(name, true);
};

// Stylesheets
__webpack_require__(/*! ../styles */ "./app/javascript/styles/index.js");


/***/ }),

/***/ "./app/javascript/styles/index.js":
/*!****************************************!*\
  !*** ./app/javascript/styles/index.js ***!
  \****************************************/
/***/ (function(__unused_webpack_module, __unused_webpack_exports, __webpack_require__) {

function requireAll(r) {
  r.keys().forEach(r);
}

// Vendored Styles
__webpack_require__(/*! ./vendor/bootstrap.scss */ "./app/javascript/styles/vendor/bootstrap.scss");
__webpack_require__(/*! ./vendor/flatpickr.scss */ "./app/javascript/styles/vendor/flatpickr.scss");
__webpack_require__(/*! ./vendor/ma_brand_banner.scss */ "./app/javascript/styles/vendor/ma_brand_banner.scss");
__webpack_require__(/*! ./vendor/ma_footer_slim.scss */ "./app/javascript/styles/vendor/ma_footer_slim.scss");

// Application Styles
requireAll(__webpack_require__("./app/javascript/styles/layouts sync recursive \\.scss%7C\\.sass%7C\\.css"));
requireAll(__webpack_require__("./app/javascript/styles/components sync recursive \\.scss%7C\\.sass%7C\\.css"));
requireAll(__webpack_require__("./app/javascript/styles/utilities sync recursive \\.scss%7C\\.sass%7C\\.css"));

/***/ }),

/***/ "./app/javascript/styles/components/sidebar.scss":
/*!*******************************************************!*\
  !*** ./app/javascript/styles/components/sidebar.scss ***!
  \*******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./app/javascript/styles/layouts/devise.scss":
/*!***************************************************!*\
  !*** ./app/javascript/styles/layouts/devise.scss ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./app/javascript/styles/utilities/_reduced_motion.scss":
/*!**************************************************************!*\
  !*** ./app/javascript/styles/utilities/_reduced_motion.scss ***!
  \**************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./app/javascript/styles/utilities/util.scss":
/*!***************************************************!*\
  !*** ./app/javascript/styles/utilities/util.scss ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./app/javascript/styles/vendor/bootstrap.scss":
/*!*****************************************************!*\
  !*** ./app/javascript/styles/vendor/bootstrap.scss ***!
  \*****************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./app/javascript/styles/vendor/flatpickr.scss":
/*!*****************************************************!*\
  !*** ./app/javascript/styles/vendor/flatpickr.scss ***!
  \*****************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./app/javascript/styles/vendor/ma_brand_banner.scss":
/*!***********************************************************!*\
  !*** ./app/javascript/styles/vendor/ma_brand_banner.scss ***!
  \***********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./app/javascript/styles/vendor/ma_footer_slim.scss":
/*!**********************************************************!*\
  !*** ./app/javascript/styles/vendor/ma_footer_slim.scss ***!
  \**********************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./app/components sync recursive [-_]controller.js$":
/*!*************************************************!*\
  !*** ./app/components/ sync [-_]controller.js$ ***!
  \*************************************************/
/***/ (function(module) {

function webpackEmptyContext(req) {
	var e = new Error("Cannot find module '" + req + "'");
	e.code = 'MODULE_NOT_FOUND';
	throw e;
}
webpackEmptyContext.keys = function() { return []; };
webpackEmptyContext.resolve = webpackEmptyContext;
webpackEmptyContext.id = "./app/components sync recursive [-_]controller.js$";
module.exports = webpackEmptyContext;

/***/ }),

/***/ "./app/javascript/channels sync recursive _channel\\.js$":
/*!*****************************************************!*\
  !*** ./app/javascript/channels/ sync _channel\.js$ ***!
  \*****************************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

var map = {
	"./test_channel.js": "./app/javascript/channels/test_channel.js",
	"channels/test_channel.js": "./app/javascript/channels/test_channel.js"
};


function webpackContext(req) {
	var id = webpackContextResolve(req);
	return __webpack_require__(id);
}
function webpackContextResolve(req) {
	if(!__webpack_require__.o(map, req)) {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	}
	return map[req];
}
webpackContext.keys = function webpackContextKeys() {
	return Object.keys(map);
};
webpackContext.resolve = webpackContextResolve;
module.exports = webpackContext;
webpackContext.id = "./app/javascript/channels sync recursive _channel\\.js$";

/***/ }),

/***/ "./app/javascript/controllers sync recursive .js$":
/*!***********************************************!*\
  !*** ./app/javascript/controllers/ sync .js$ ***!
  \***********************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

var map = {
	"./cable_refresh_controller.js": "./app/javascript/controllers/cable_refresh_controller.js",
	"./check_boxes_with_input_controller.js": "./app/javascript/controllers/check_boxes_with_input_controller.js",
	"./choropleth_controller.js": "./app/javascript/controllers/choropleth_controller.js",
	"./data_health_chart_controller.js": "./app/javascript/controllers/data_health_chart_controller.js",
	"./date_picker_controller.js": "./app/javascript/controllers/date_picker_controller.js",
	"./export_search_form_controller.js": "./app/javascript/controllers/export_search_form_controller.js",
	"./fmr_110_choropleth_controller.js": "./app/javascript/controllers/fmr_110_choropleth_controller.js",
	"./index.js": "./app/javascript/controllers/index.js",
	"./nav_confirmation_controller.js": "./app/javascript/controllers/nav_confirmation_controller.js",
	"./pagy_controller.js": "./app/javascript/controllers/pagy_controller.js",
	"./select_with_input_controller.js": "./app/javascript/controllers/select_with_input_controller.js",
	"./upload_btn_controller.js": "./app/javascript/controllers/upload_btn_controller.js",
	"./zip_code_choropleth_controller.js": "./app/javascript/controllers/zip_code_choropleth_controller.js",
	"controllers/cable_refresh_controller.js": "./app/javascript/controllers/cable_refresh_controller.js",
	"controllers/check_boxes_with_input_controller.js": "./app/javascript/controllers/check_boxes_with_input_controller.js",
	"controllers/choropleth_controller.js": "./app/javascript/controllers/choropleth_controller.js",
	"controllers/data_health_chart_controller.js": "./app/javascript/controllers/data_health_chart_controller.js",
	"controllers/date_picker_controller.js": "./app/javascript/controllers/date_picker_controller.js",
	"controllers/export_search_form_controller.js": "./app/javascript/controllers/export_search_form_controller.js",
	"controllers/fmr_110_choropleth_controller.js": "./app/javascript/controllers/fmr_110_choropleth_controller.js",
	"controllers/index.js": "./app/javascript/controllers/index.js",
	"controllers/nav_confirmation_controller.js": "./app/javascript/controllers/nav_confirmation_controller.js",
	"controllers/pagy_controller.js": "./app/javascript/controllers/pagy_controller.js",
	"controllers/select_with_input_controller.js": "./app/javascript/controllers/select_with_input_controller.js",
	"controllers/upload_btn_controller.js": "./app/javascript/controllers/upload_btn_controller.js",
	"controllers/zip_code_choropleth_controller.js": "./app/javascript/controllers/zip_code_choropleth_controller.js"
};


function webpackContext(req) {
	var id = webpackContextResolve(req);
	return __webpack_require__(id);
}
function webpackContextResolve(req) {
	if(!__webpack_require__.o(map, req)) {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	}
	return map[req];
}
webpackContext.keys = function webpackContextKeys() {
	return Object.keys(map);
};
webpackContext.resolve = webpackContextResolve;
module.exports = webpackContext;
webpackContext.id = "./app/javascript/controllers sync recursive .js$";

/***/ }),

/***/ "./app/javascript/images sync recursive ^\\.\\/.*$":
/*!**********************************************!*\
  !*** ./app/javascript/images/ sync ^\.\/.*$ ***!
  \**********************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

var map = {
	"./icon-16x16.png": "./app/javascript/images/icon-16x16.png",
	"./icon-192x192.png": "./app/javascript/images/icon-192x192.png",
	"./icon-32x32.png": "./app/javascript/images/icon-32x32.png",
	"./icon-96x96.png": "./app/javascript/images/icon-96x96.png",
	"./mass-gov-logo.png": "./app/javascript/images/mass-gov-logo.png",
	"./soha-blue.svg": "./app/javascript/images/soha-blue.svg",
	"./soha-light.svg": "./app/javascript/images/soha-light.svg"
};


function webpackContext(req) {
	var id = webpackContextResolve(req);
	return __webpack_require__(id);
}
function webpackContextResolve(req) {
	if(!__webpack_require__.o(map, req)) {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	}
	return map[req];
}
webpackContext.keys = function webpackContextKeys() {
	return Object.keys(map);
};
webpackContext.resolve = webpackContextResolve;
module.exports = webpackContext;
webpackContext.id = "./app/javascript/images sync recursive ^\\.\\/.*$";

/***/ }),

/***/ "./app/javascript/styles/components sync recursive \\.scss%7C\\.sass%7C\\.css":
/*!************************************************************************!*\
  !*** ./app/javascript/styles/components/ sync \.scss%7C\.sass%7C\.css ***!
  \************************************************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

var map = {
	"./sidebar.scss": "./app/javascript/styles/components/sidebar.scss",
	"styles/components/sidebar.scss": "./app/javascript/styles/components/sidebar.scss"
};


function webpackContext(req) {
	var id = webpackContextResolve(req);
	return __webpack_require__(id);
}
function webpackContextResolve(req) {
	if(!__webpack_require__.o(map, req)) {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	}
	return map[req];
}
webpackContext.keys = function webpackContextKeys() {
	return Object.keys(map);
};
webpackContext.resolve = webpackContextResolve;
module.exports = webpackContext;
webpackContext.id = "./app/javascript/styles/components sync recursive \\.scss%7C\\.sass%7C\\.css";

/***/ }),

/***/ "./app/javascript/styles/layouts sync recursive \\.scss%7C\\.sass%7C\\.css":
/*!*********************************************************************!*\
  !*** ./app/javascript/styles/layouts/ sync \.scss%7C\.sass%7C\.css ***!
  \*********************************************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

var map = {
	"./devise.scss": "./app/javascript/styles/layouts/devise.scss",
	"styles/layouts/devise.scss": "./app/javascript/styles/layouts/devise.scss"
};


function webpackContext(req) {
	var id = webpackContextResolve(req);
	return __webpack_require__(id);
}
function webpackContextResolve(req) {
	if(!__webpack_require__.o(map, req)) {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	}
	return map[req];
}
webpackContext.keys = function webpackContextKeys() {
	return Object.keys(map);
};
webpackContext.resolve = webpackContextResolve;
module.exports = webpackContext;
webpackContext.id = "./app/javascript/styles/layouts sync recursive \\.scss%7C\\.sass%7C\\.css";

/***/ }),

/***/ "./app/javascript/styles/utilities sync recursive \\.scss%7C\\.sass%7C\\.css":
/*!***********************************************************************!*\
  !*** ./app/javascript/styles/utilities/ sync \.scss%7C\.sass%7C\.css ***!
  \***********************************************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

var map = {
	"./_reduced_motion.scss": "./app/javascript/styles/utilities/_reduced_motion.scss",
	"./util.scss": "./app/javascript/styles/utilities/util.scss",
	"styles/utilities/_reduced_motion.scss": "./app/javascript/styles/utilities/_reduced_motion.scss",
	"styles/utilities/util.scss": "./app/javascript/styles/utilities/util.scss"
};


function webpackContext(req) {
	var id = webpackContextResolve(req);
	return __webpack_require__(id);
}
function webpackContextResolve(req) {
	if(!__webpack_require__.o(map, req)) {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	}
	return map[req];
}
webpackContext.keys = function webpackContextKeys() {
	return Object.keys(map);
};
webpackContext.resolve = webpackContextResolve;
module.exports = webpackContext;
webpackContext.id = "./app/javascript/styles/utilities sync recursive \\.scss%7C\\.sass%7C\\.css";

/***/ }),

/***/ "./app/javascript/images/icon-16x16.png":
/*!**********************************************!*\
  !*** ./app/javascript/images/icon-16x16.png ***!
  \**********************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
module.exports = __webpack_require__.p + "static/images/icon-16x16-77b9862028232cebcb4c.png";

/***/ }),

/***/ "./app/javascript/images/icon-192x192.png":
/*!************************************************!*\
  !*** ./app/javascript/images/icon-192x192.png ***!
  \************************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
module.exports = __webpack_require__.p + "static/images/icon-192x192-8158a5c4808b94d44e6a.png";

/***/ }),

/***/ "./app/javascript/images/icon-32x32.png":
/*!**********************************************!*\
  !*** ./app/javascript/images/icon-32x32.png ***!
  \**********************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
module.exports = __webpack_require__.p + "static/images/icon-32x32-0ad63a3f33606caf4ce9.png";

/***/ }),

/***/ "./app/javascript/images/icon-96x96.png":
/*!**********************************************!*\
  !*** ./app/javascript/images/icon-96x96.png ***!
  \**********************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
module.exports = __webpack_require__.p + "static/images/icon-96x96-3fd595f79cb42fffb5a5.png";

/***/ }),

/***/ "./app/javascript/images/mass-gov-logo.png":
/*!*************************************************!*\
  !*** ./app/javascript/images/mass-gov-logo.png ***!
  \*************************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
module.exports = __webpack_require__.p + "static/images/mass-gov-logo-d522fbfebdddd5795ea5.png";

/***/ }),

/***/ "./app/javascript/images/soha-blue.svg":
/*!*********************************************!*\
  !*** ./app/javascript/images/soha-blue.svg ***!
  \*********************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
module.exports = __webpack_require__.p + "static/images/soha-blue-58f5718e7055569f457d.svg";

/***/ }),

/***/ "./app/javascript/images/soha-light.svg":
/*!**********************************************!*\
  !*** ./app/javascript/images/soha-light.svg ***!
  \**********************************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {

"use strict";
module.exports = __webpack_require__.p + "static/images/soha-light-5cb4500dba4ca4324c2e.svg";

/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(moduleId); }
/******/ __webpack_require__.O(0, ["vendors-node_modules_hotwired_stimulus-webpack-helpers_dist_stimulus-webpack-helpers_js-node_-bcdf46"], function() { return __webpack_exec__("./app/javascript/packs/application.js"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=application-3b4278e1d2d04580db02.js.map