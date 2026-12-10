"use strict";
(Array.isArray(self["webpackChunkma_soha"]) ? self["webpackChunkma_soha"] : (self["webpackChunkma_soha"] = [])).push([["income_limit_lookup"],{

/***/ "./app/javascript/packs/income_limit_lookup.js":
/*!*****************************************************!*\
  !*** ./app/javascript/packs/income_limit_lookup.js ***!
  \*****************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "../node_modules/react/index.js");
/* harmony import */ var react_dom_client__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom/client */ "../node_modules/react-dom/client.js");
/* harmony import */ var _src_IncomeLimitLookup__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../src/IncomeLimitLookup */ "./app/javascript/src/IncomeLimitLookup.tsx");
/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-dev-runtime */ "../node_modules/react/jsx-dev-runtime.js");




var root = (0,react_dom_client__WEBPACK_IMPORTED_MODULE_1__.createRoot)(document.getElementById('income_limit_lookup_root'));
if (root) {
  root.render(/*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxDEV)(_src_IncomeLimitLookup__WEBPACK_IMPORTED_MODULE_2__["default"], {}, void 0, false));
}

/***/ }),

/***/ "./app/javascript/src/Components/Button.tsx":
/*!**************************************************!*\
  !*** ./app/javascript/src/Components/Button.tsx ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/objectWithoutProperties */ "../node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "../node_modules/react/index.js");
/* harmony import */ var clsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! clsx */ "../node_modules/clsx/dist/clsx.mjs");
/* harmony import */ var _Button_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Button.scss */ "./app/javascript/src/Components/Button.scss");
/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-dev-runtime */ "../node_modules/react/jsx-dev-runtime.js");

var _excluded = ["color", "variant", "size", "loading", "fullWidth", "iconLeft", "iconRight", "children", "className", "disabled"],
  _excluded2 = ["href", "onClick"],
  _excluded3 = ["type", "onClick"];




var Spinner = function Spinner() {
  return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxDEV)("svg", {
    className: "soha-btn__spinner",
    viewBox: "0 0 16 16",
    "aria-hidden": "true",
    focusable: "false",
    children: [/*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxDEV)("circle", {
      className: "soha-btn__spinner-track",
      cx: "8",
      cy: "8",
      r: "6.5",
      fill: "none",
      strokeWidth: "2"
    }, void 0, false), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxDEV)("path", {
      className: "soha-btn__spinner-head",
      d: "M8 1.5a6.5 6.5 0 0 1 6.5 6.5",
      fill: "none",
      strokeWidth: "2",
      strokeLinecap: "round"
    }, void 0, false)]
  }, void 0, true);
};
var Button = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(function (props, ref) {
  var _ref = props,
    _ref$color = _ref.color,
    color = _ref$color === void 0 ? 'primary' : _ref$color,
    _ref$variant = _ref.variant,
    variant = _ref$variant === void 0 ? 'fill' : _ref$variant,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'md' : _ref$size,
    _ref$loading = _ref.loading,
    loading = _ref$loading === void 0 ? false : _ref$loading,
    _ref$fullWidth = _ref.fullWidth,
    fullWidth = _ref$fullWidth === void 0 ? false : _ref$fullWidth,
    iconLeft = _ref.iconLeft,
    iconRight = _ref.iconRight,
    children = _ref.children,
    className = _ref.className,
    disabled = _ref.disabled,
    rest = (0,_babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_0__["default"])(_ref, _excluded);
  var inactive = Boolean(disabled) || loading;
  var classes = (0,clsx__WEBPACK_IMPORTED_MODULE_2__["default"])('soha-btn', "soha-btn--".concat(variant), "soha-btn--".concat(color), "soha-btn--".concat(size), {
    'soha-btn--full': fullWidth,
    'soha-btn--loading': loading
  }, className);
  var content = /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxDEV)(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
    children: [loading && /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxDEV)(Spinner, {}, void 0, false), !loading && iconLeft && /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxDEV)("span", {
      className: "soha-btn__icon",
      children: iconLeft
    }, void 0, false), children != null && /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxDEV)("span", {
      className: "soha-btn__label",
      children: children
    }, void 0, false), !loading && iconRight && /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxDEV)("span", {
      className: "soha-btn__icon",
      children: iconRight
    }, void 0, false)]
  }, void 0, true);
  if (props.href !== undefined) {
    var _ref2 = rest,
      href = _ref2.href,
      _onClick = _ref2.onClick,
      anchorRest = (0,_babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_0__["default"])(_ref2, _excluded2);
    var _handleClick = function _handleClick(event) {
      if (inactive) {
        event.preventDefault();
        return;
      }
      _onClick === null || _onClick === void 0 || _onClick(event);
    };
    return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxDEV)("a", Object.assign(Object.assign({}, anchorRest), {}, {
      ref: ref,
      className: classes,
      href: inactive ? undefined : href
      // An <a> without href loses its link role.
      ,
      role: inactive ? 'link' : anchorRest.role,
      "aria-disabled": disabled ? true : undefined,
      "aria-busy": loading || undefined,
      tabIndex: inactive ? -1 : anchorRest.tabIndex,
      onClick: _handleClick,
      children: content
    }), void 0, false);
  }
  var _ref3 = rest,
    type = _ref3.type,
    onClick = _ref3.onClick,
    buttonRest = (0,_babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_0__["default"])(_ref3, _excluded3);
  var handleClick = function handleClick(event) {
    if (loading) {
      event.preventDefault();
      return;
    }
    onClick === null || onClick === void 0 || onClick(event);
  };
  return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxDEV)("button", Object.assign(Object.assign({}, buttonRest), {}, {
    ref: ref,
    className: classes,
    type: type !== null && type !== void 0 ? type : 'button',
    disabled: Boolean(disabled),
    "aria-busy": loading || undefined,
    onClick: handleClick,
    children: content
  }), void 0, false);
});
Button.displayName = 'Button';
/* harmony default export */ __webpack_exports__["default"] = (Button);

/***/ }),

/***/ "./app/javascript/src/Components/ErrorIcon.tsx":
/*!*****************************************************!*\
  !*** ./app/javascript/src/Components/ErrorIcon.tsx ***!
  \*****************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "../node_modules/react/index.js");
/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-dev-runtime */ "../node_modules/react/jsx-dev-runtime.js");


var ErrorIcon = function ErrorIcon() {
  return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxDEV)("svg", {
    viewBox: "0 0 16 16",
    "aria-hidden": "true",
    focusable: "false",
    children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxDEV)("path", {
      fill: "currentColor",
      d: "M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1m0 3.5a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 4.5m0 7.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8"
    }, void 0, false)
  }, void 0, false);
};
/* harmony default export */ __webpack_exports__["default"] = (ErrorIcon);

/***/ }),

/***/ "./app/javascript/src/Components/Select.tsx":
/*!**************************************************!*\
  !*** ./app/javascript/src/Components/Select.tsx ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/objectWithoutProperties */ "../node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "../node_modules/react/index.js");
/* harmony import */ var clsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! clsx */ "../node_modules/clsx/dist/clsx.mjs");
/* harmony import */ var _ErrorIcon__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./ErrorIcon */ "./app/javascript/src/Components/ErrorIcon.tsx");
/* harmony import */ var _useFieldIds__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./useFieldIds */ "./app/javascript/src/Components/useFieldIds.ts");
/* harmony import */ var _Select_scss__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Select.scss */ "./app/javascript/src/Components/Select.scss");
/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-dev-runtime */ "../node_modules/react/jsx-dev-runtime.js");

var _excluded = ["label", "helpText", "required", "error", "placeholder", "options", "fullWidth", "children", "className", "id", "disabled", "value", "defaultValue", "onChange", "aria-describedby"];






var ChevronDownIcon = function ChevronDownIcon() {
  return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("svg", {
    viewBox: "0 0 16 16",
    "aria-hidden": "true",
    focusable: "false",
    children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("path", {
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      d: "m4 6 4 4 4-4"
    }, void 0, false)
  }, void 0, false);
};
var Select = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(function (props, ref) {
  var label = props.label,
    helpText = props.helpText,
    _props$required = props.required,
    required = _props$required === void 0 ? false : _props$required,
    error = props.error,
    _props$placeholder = props.placeholder,
    placeholder = _props$placeholder === void 0 ? 'Select an option' : _props$placeholder,
    options = props.options,
    _props$fullWidth = props.fullWidth,
    fullWidth = _props$fullWidth === void 0 ? false : _props$fullWidth,
    children = props.children,
    className = props.className,
    id = props.id,
    disabled = props.disabled,
    value = props.value,
    defaultValue = props.defaultValue,
    onChange = props.onChange,
    ariaDescribedBy = props['aria-describedby'],
    rest = (0,_babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_0__["default"])(props, _excluded);
  var _useFieldIds = (0,_useFieldIds__WEBPACK_IMPORTED_MODULE_4__["default"])({
      prefix: 'soha-select',
      id: id,
      helpText: helpText,
      error: error,
      describedBy: ariaDescribedBy
    }),
    fieldId = _useFieldIds.fieldId,
    helpId = _useFieldIds.helpId,
    errorId = _useFieldIds.errorId,
    hasError = _useFieldIds.hasError,
    hasMessage = _useFieldIds.hasMessage,
    describedBy = _useFieldIds.describedBy;
  return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("div", {
    className: (0,clsx__WEBPACK_IMPORTED_MODULE_2__["default"])('soha-select', {
      'soha-select--error': hasError,
      'soha-select--disabled': disabled,
      'soha-select--full': fullWidth
    }, className),
    children: [/*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("label", {
      className: "soha-select__label",
      htmlFor: fieldId,
      children: [label, required && /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("span", {
        className: "soha-select__required",
        "aria-hidden": "true",
        children: [' ', "*"]
      }, void 0, true)]
    }, void 0, true), helpText && /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("span", {
      className: "soha-select__help",
      id: helpId,
      children: helpText
    }, void 0, false), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("div", {
      className: "soha-select__field",
      children: [/*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("select", Object.assign(Object.assign({}, rest), {}, {
        ref: ref,
        id: fieldId,
        className: "soha-select__input",
        disabled: disabled,
        required: required,
        "aria-invalid": hasError || undefined,
        "aria-describedby": describedBy,
        value: value,
        defaultValue: value === undefined ? defaultValue : undefined,
        onChange: onChange,
        children: [/*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("option", {
          value: "",
          children: placeholder
        }, void 0, false), options === null || options === void 0 ? void 0 : options.map(function (option) {
          return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("option", {
            value: option.value,
            disabled: option.disabled,
            children: option.label
          }, option.value, false);
        }), children]
      }), void 0, true), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("span", {
        className: "soha-select__chevron",
        "aria-hidden": "true",
        children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)(ChevronDownIcon, {}, void 0, false)
      }, void 0, false)]
    }, void 0, true), hasMessage && /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("span", {
      className: "soha-select__error",
      id: errorId,
      children: [/*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)(_ErrorIcon__WEBPACK_IMPORTED_MODULE_3__["default"], {}, void 0, false), error]
    }, void 0, true)]
  }, void 0, true);
});
Select.displayName = 'Select';
/* harmony default export */ __webpack_exports__["default"] = (Select);

/***/ }),

/***/ "./app/javascript/src/Components/TextInput.tsx":
/*!*****************************************************!*\
  !*** ./app/javascript/src/Components/TextInput.tsx ***!
  \*****************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/objectWithoutProperties */ "../node_modules/@babel/runtime/helpers/esm/objectWithoutProperties.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "../node_modules/react/index.js");
/* harmony import */ var clsx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! clsx */ "../node_modules/clsx/dist/clsx.mjs");
/* harmony import */ var _ErrorIcon__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./ErrorIcon */ "./app/javascript/src/Components/ErrorIcon.tsx");
/* harmony import */ var _useFieldIds__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./useFieldIds */ "./app/javascript/src/Components/useFieldIds.ts");
/* harmony import */ var _TextInput_scss__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./TextInput.scss */ "./app/javascript/src/Components/TextInput.scss");
/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-dev-runtime */ "../node_modules/react/jsx-dev-runtime.js");

var _excluded = ["label", "helpText", "required", "error", "fullWidth", "className", "id", "type", "disabled", "aria-describedby"];






var TextInput = /*#__PURE__*/(0,react__WEBPACK_IMPORTED_MODULE_1__.forwardRef)(function (props, ref) {
  var label = props.label,
    helpText = props.helpText,
    _props$required = props.required,
    required = _props$required === void 0 ? false : _props$required,
    error = props.error,
    _props$fullWidth = props.fullWidth,
    fullWidth = _props$fullWidth === void 0 ? false : _props$fullWidth,
    className = props.className,
    id = props.id,
    type = props.type,
    disabled = props.disabled,
    ariaDescribedBy = props['aria-describedby'],
    rest = (0,_babel_runtime_helpers_objectWithoutProperties__WEBPACK_IMPORTED_MODULE_0__["default"])(props, _excluded);
  var _useFieldIds = (0,_useFieldIds__WEBPACK_IMPORTED_MODULE_4__["default"])({
      prefix: 'soha-text-input',
      id: id,
      helpText: helpText,
      error: error,
      describedBy: ariaDescribedBy
    }),
    fieldId = _useFieldIds.fieldId,
    helpId = _useFieldIds.helpId,
    errorId = _useFieldIds.errorId,
    hasError = _useFieldIds.hasError,
    hasMessage = _useFieldIds.hasMessage,
    describedBy = _useFieldIds.describedBy;
  return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("div", {
    className: (0,clsx__WEBPACK_IMPORTED_MODULE_2__["default"])('soha-text-input', {
      'soha-text-input--error': hasError,
      'soha-text-input--disabled': disabled,
      'soha-text-input--full': fullWidth
    }, className),
    children: [/*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("label", {
      className: "soha-text-input__label",
      htmlFor: fieldId,
      children: [label, required && /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("span", {
        className: "soha-text-input__required",
        "aria-hidden": "true",
        children: [' ', "*"]
      }, void 0, true)]
    }, void 0, true), helpText && /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("span", {
      className: "soha-text-input__help",
      id: helpId,
      children: helpText
    }, void 0, false), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("input", Object.assign(Object.assign({}, rest), {}, {
      ref: ref,
      id: fieldId,
      type: type !== null && type !== void 0 ? type : 'text',
      className: "soha-text-input__input",
      disabled: disabled,
      required: required,
      "aria-invalid": hasError || undefined,
      "aria-describedby": describedBy
    }), void 0, false), hasMessage && /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)("span", {
      className: "soha-text-input__error",
      id: errorId,
      children: [/*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxDEV)(_ErrorIcon__WEBPACK_IMPORTED_MODULE_3__["default"], {}, void 0, false), error]
    }, void 0, true)]
  }, void 0, true);
});
TextInput.displayName = 'TextInput';
/* harmony default export */ __webpack_exports__["default"] = (TextInput);

/***/ }),

/***/ "./app/javascript/src/Components/useFieldIds.ts":
/*!******************************************************!*\
  !*** ./app/javascript/src/Components/useFieldIds.ts ***!
  \******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ useFieldIds; }
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "../node_modules/react/index.js");

function useFieldIds(_ref) {
  var prefix = _ref.prefix,
    id = _ref.id,
    helpText = _ref.helpText,
    error = _ref.error,
    describedBy = _ref.describedBy;
  var reactId = (0,react__WEBPACK_IMPORTED_MODULE_0__.useId)();
  var fieldId = id !== null && id !== void 0 ? id : "".concat(prefix, "-").concat(reactId);
  var helpId = helpText ? "".concat(fieldId, "-help") : undefined;
  // `error={true}` flags the field without rendering a message.
  var hasMessage = Boolean(error) && typeof error !== 'boolean';
  var errorId = hasMessage ? "".concat(fieldId, "-error") : undefined;
  return {
    fieldId: fieldId,
    helpId: helpId,
    errorId: errorId,
    hasError: Boolean(error),
    hasMessage: hasMessage,
    describedBy: [describedBy, helpId, errorId].filter(Boolean).join(' ') || undefined
  };
}

/***/ }),

/***/ "./app/javascript/src/Hooks/IncomeLimitLookup/consts.ts":
/*!**************************************************************!*\
  !*** ./app/javascript/src/Hooks/IncomeLimitLookup/consts.ts ***!
  \**************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FORM_DEFAULT: function() { return /* binding */ FORM_DEFAULT; },
/* harmony export */   HOUSEHOLD_SIZE_OPTIONS: function() { return /* binding */ HOUSEHOLD_SIZE_OPTIONS; },
/* harmony export */   INCOME_LIMIT_URL: function() { return /* binding */ INCOME_LIMIT_URL; },
/* harmony export */   PROGRAM_OPTIONS: function() { return /* binding */ PROGRAM_OPTIONS; },
/* harmony export */   RESULT: function() { return /* binding */ RESULT; },
/* harmony export */   TOWN_BY_LOCATION_URL: function() { return /* binding */ TOWN_BY_LOCATION_URL; }
/* harmony export */ });
var FORM_DEFAULT = {
  program: '',
  community: '',
  householdSize: ''
};
var RESULT = {
  found: false,
  program: '',
  town: '',
  householdSize: 0,
  value: 0
};
var PROGRAM_OPTIONS = [{
  value: 'section_8',
  label: 'Section 8'
}, {
  value: 'mrvp',
  label: 'MRVP'
}, {
  value: 'ahvp',
  label: 'AHVP'
}];
var INCOME_LIMIT_URL = 'income_limit_data.json';
var TOWN_BY_LOCATION_URL = 'town_by_location_data.json';
var HOUSEHOLD_SIZE_OPTIONS = Array.from({
  length: 8
}, function (_, i) {
  return {
    value: String(i + 1),
    label: "".concat(i + 1, " ").concat(i === 0 ? 'person' : 'people')
  };
});

/***/ }),

/***/ "./app/javascript/src/Hooks/IncomeLimitLookup/utils.ts":
/*!*************************************************************!*\
  !*** ./app/javascript/src/Hooks/IncomeLimitLookup/utils.ts ***!
  \*************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getIncomeLimitData: function() { return /* binding */ getIncomeLimitData; },
/* harmony export */   lookupIncomeLimit: function() { return /* binding */ lookupIncomeLimit; },
/* harmony export */   programLabel: function() { return /* binding */ programLabel; },
/* harmony export */   titleize: function() { return /* binding */ titleize; }
/* harmony export */ });
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils */ "./app/javascript/src/Hooks/utils.ts");
/* harmony import */ var _consts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./consts */ "./app/javascript/src/Hooks/IncomeLimitLookup/consts.ts");


var ZIP_CODE_REGEXP = /^\d{5}$/;
var titleize = function titleize(value) {
  return value.toLowerCase().replace(/\b\w/g, function (_char) {
    return _char.toUpperCase();
  });
};
var programLabel = function programLabel(program) {
  var _PROGRAM_OPTIONS$find, _PROGRAM_OPTIONS$find2;
  return (_PROGRAM_OPTIONS$find = (_PROGRAM_OPTIONS$find2 = _consts__WEBPACK_IMPORTED_MODULE_1__.PROGRAM_OPTIONS.find(function (option) {
    return option.value === program;
  })) === null || _PROGRAM_OPTIONS$find2 === void 0 ? void 0 : _PROGRAM_OPTIONS$find2.label) !== null && _PROGRAM_OPTIONS$find !== void 0 ? _PROGRAM_OPTIONS$find : program;
};
var getIncomeLimitData = function getIncomeLimitData(json, program) {
  return (0,_utils__WEBPACK_IMPORTED_MODULE_0__.getEffectiveData)(json === null || json === void 0 ? void 0 : json[program]);
};
var lookupIncomeLimit = function lookupIncomeLimit(data, incomeLimitData, townByLocation) {
  var _incomeLimitData$upco;
  var householdSize = Number(data.householdSize) || 0;
  var notFound = Object.assign(Object.assign({}, _consts__WEBPACK_IMPORTED_MODULE_1__.RESULT), {}, {
    program: data.program,
    householdSize: householdSize
  });
  var location = data.community.trim().toUpperCase();
  var current = incomeLimitData.current;
  if (!current || !location || ZIP_CODE_REGEXP.test(location)) {
    return notFound;
  }
  var town = townByLocation === null || townByLocation === void 0 ? void 0 : townByLocation[location];
  var limits = town ? current[town] : undefined;
  if (!town || !limits) {
    return notFound;
  }
  var key = "p_".concat(householdSize);
  var upcomingValue = (_incomeLimitData$upco = incomeLimitData.upcoming) === null || _incomeLimitData$upco === void 0 || (_incomeLimitData$upco = _incomeLimitData$upco[town]) === null || _incomeLimitData$upco === void 0 ? void 0 : _incomeLimitData$upco[key];
  var townName = titleize(town);
  return {
    found: true,
    program: data.program,
    town: townName,
    searchedCommunity: location === town ? undefined : titleize(location),
    householdSize: householdSize,
    value: limits[key],
    upcomingValue: upcomingValue,
    upcomingStartDate: upcomingValue === undefined ? undefined : incomeLimitData.upcomingStartDate,
    expiredEndDate: incomeLimitData.expiredEndDate
  };
};

/***/ }),

/***/ "./app/javascript/src/Hooks/useJsonData.ts":
/*!*************************************************!*\
  !*** ./app/javascript/src/Hooks/useJsonData.ts ***!
  \*************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/slicedToArray */ "../node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "../node_modules/react/index.js");


var useJsonData = function useJsonData(jsonFilename) {
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(),
    _useState2 = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_0__["default"])(_useState, 2),
    jsonData = _useState2[0],
    setJsonData = _useState2[1];
  var _useState3 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState4 = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_0__["default"])(_useState3, 2),
    loading = _useState4[0],
    setLoading = _useState4[1];
  var _useState5 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(),
    _useState6 = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_0__["default"])(_useState5, 2),
    error = _useState6[0],
    setError = _useState6[1];
  var _useState7 = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false),
    _useState8 = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_0__["default"])(_useState7, 2),
    failed = _useState8[0],
    setFailed = _useState8[1];
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(function () {
    setLoading(true);
    $.getJSON(jsonFilename).done(function (data) {
      setJsonData(data);
      setLoading(false);
    }).fail(function (data) {
      setError(data.responseText);
      setFailed(true);
      setJsonData(undefined);
      setLoading(false);
    });
  }, []);
  return (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(function () {
    return {
      jsonData: jsonData,
      loading: loading,
      error: error,
      failed: failed
    };
  }, [jsonData, loading, error, failed]);
};
/* harmony default export */ __webpack_exports__["default"] = (useJsonData);

/***/ }),

/***/ "./app/javascript/src/Hooks/utils.ts":
/*!*******************************************!*\
  !*** ./app/javascript/src/Hooks/utils.ts ***!
  \*******************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   currencyFormat: function() { return /* binding */ currencyFormat; },
/* harmony export */   getEffectiveData: function() { return /* binding */ getEffectiveData; }
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/slicedToArray */ "../node_modules/@babel/runtime/helpers/esm/slicedToArray.js");

var MS_IN_DAY = 1000 * 60 * 60 * 24;
var currencyFormat = function currencyFormat(value) {
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });
};
var formatDate = function formatDate(dateStr) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(new Date(dateStr));
};
var isWithinSixtyDays = function isWithinSixtyDays(dateStr, today) {
  var diff = (Date.parse(dateStr) - today) / MS_IN_DAY;
  return diff >= 0 && diff <= 60;
};

// Picks the range in effect on the visitor's local date from date_from -> date_to -> data.
function getEffectiveData(byDateFrom) {
  var data = {};
  if (!byDateFrom) {
    return data;
  }
  var now = new Date();
  var today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  var ranges = Object.entries(byDateFrom).flatMap(function (_ref) {
    var _ref2 = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_0__["default"])(_ref, 2),
      dateFrom = _ref2[0],
      byDateTo = _ref2[1];
    return Object.keys(byDateTo).map(function (dateTo) {
      return [dateFrom, dateTo];
    });
  }).sort(function (a, b) {
    return Date.parse(a[0]) - Date.parse(b[0]);
  });
  var currentIndex = ranges.findIndex(function (_ref3) {
    var _ref4 = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_0__["default"])(_ref3, 2),
      dateFrom = _ref4[0],
      dateTo = _ref4[1];
    return Date.parse(dateFrom) <= today && today <= Date.parse(dateTo);
  });
  if (currentIndex === -1) {
    var expired = ranges.filter(function (_ref5) {
      var _ref6 = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_0__["default"])(_ref5, 2),
        dateTo = _ref6[1];
      return Date.parse(dateTo) < today;
    });
    if (expired.length) {
      var _expired = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_0__["default"])(expired[expired.length - 1], 2),
        _dateFrom = _expired[0],
        _dateTo = _expired[1];
      data.current = byDateFrom[_dateFrom][_dateTo];
      data.expiredEndDate = formatDate(_dateTo);
    }
    return data;
  }
  var _ranges$currentIndex = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_0__["default"])(ranges[currentIndex], 2),
    dateFrom = _ranges$currentIndex[0],
    dateTo = _ranges$currentIndex[1];
  data.current = byDateFrom[dateFrom][dateTo];
  var upcoming = ranges[currentIndex + 1];
  if (upcoming && isWithinSixtyDays(upcoming[0], today)) {
    data.upcoming = byDateFrom[upcoming[0]][upcoming[1]];
    data.upcomingStartDate = formatDate(upcoming[0]);
  }
  return data;
}

/***/ }),

/***/ "./app/javascript/src/IncomeLimitLookup.tsx":
/*!**************************************************!*\
  !*** ./app/javascript/src/IncomeLimitLookup.tsx ***!
  \**************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/slicedToArray */ "../node_modules/@babel/runtime/helpers/esm/slicedToArray.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "../node_modules/react/index.js");
/* harmony import */ var react_hook_form__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-hook-form */ "../node_modules/react-hook-form/dist/index.esm.mjs");
/* harmony import */ var _Components_TextInput__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Components/TextInput */ "./app/javascript/src/Components/TextInput.tsx");
/* harmony import */ var _Components_Select__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Components/Select */ "./app/javascript/src/Components/Select.tsx");
/* harmony import */ var _Components_Button__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Components/Button */ "./app/javascript/src/Components/Button.tsx");
/* harmony import */ var _Hooks_useJsonData__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Hooks/useJsonData */ "./app/javascript/src/Hooks/useJsonData.ts");
/* harmony import */ var _Hooks_IncomeLimitLookup_consts__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./Hooks/IncomeLimitLookup/consts */ "./app/javascript/src/Hooks/IncomeLimitLookup/consts.ts");
/* harmony import */ var _Hooks_IncomeLimitLookup_utils__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./Hooks/IncomeLimitLookup/utils */ "./app/javascript/src/Hooks/IncomeLimitLookup/utils.ts");
/* harmony import */ var _Hooks_utils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./Hooks/utils */ "./app/javascript/src/Hooks/utils.ts");
/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! react/jsx-dev-runtime */ "../node_modules/react/jsx-dev-runtime.js");











var IncomeLimitLookupComponent = function IncomeLimitLookupComponent() {
  var _errors$program, _errors$community, _errors$householdSize;
  var incomeLimits = (0,_Hooks_useJsonData__WEBPACK_IMPORTED_MODULE_6__["default"])(_Hooks_IncomeLimitLookup_consts__WEBPACK_IMPORTED_MODULE_7__.INCOME_LIMIT_URL);
  var townByLocation = (0,_Hooks_useJsonData__WEBPACK_IMPORTED_MODULE_6__["default"])(_Hooks_IncomeLimitLookup_consts__WEBPACK_IMPORTED_MODULE_7__.TOWN_BY_LOCATION_URL);
  var _useForm = (0,react_hook_form__WEBPACK_IMPORTED_MODULE_2__.useForm)({
      defaultValues: _Hooks_IncomeLimitLookup_consts__WEBPACK_IMPORTED_MODULE_7__.FORM_DEFAULT
    }),
    register = _useForm.register,
    handleSubmit = _useForm.handleSubmit,
    errors = _useForm.formState.errors;
  var _useState = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(),
    _useState2 = (0,_babel_runtime_helpers_slicedToArray__WEBPACK_IMPORTED_MODULE_0__["default"])(_useState, 2),
    result = _useState2[0],
    setResult = _useState2[1];
  var loadError = incomeLimits.failed || townByLocation.failed;
  var ready = incomeLimits.jsonData !== undefined && townByLocation.jsonData !== undefined;
  var onSubmit = function onSubmit(data) {
    var incomeLimitData = (0,_Hooks_IncomeLimitLookup_utils__WEBPACK_IMPORTED_MODULE_8__.getIncomeLimitData)(incomeLimits.jsonData, data.program);
    setResult((0,_Hooks_IncomeLimitLookup_utils__WEBPACK_IMPORTED_MODULE_8__.lookupIncomeLimit)(data, incomeLimitData, townByLocation.jsonData));
  };
  var resultHtml = function resultHtml() {
    if (result === undefined) {
      return;
    }
    if (!result.found) {
      return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("h2", {
        className: "h5 fw-bold mt-4",
        children: "No results found."
      }, void 0, false);
    }
    var people = result.householdSize === 1 ? 'person' : 'people';
    var place = result.searchedCommunity ? "".concat(result.searchedCommunity, ", ").concat(result.town) : result.town;
    return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("div", {
      className: "container g-0 mt-4",
      children: [result.expiredEndDate && /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("div", {
        className: "alert alert-info",
        children: ["Income limits expired on ", result.expiredEndDate, ". Until updated limits are published, this lookup shows the most recently available income limits."]
      }, void 0, true), result.upcomingStartDate && /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("div", {
        className: "alert alert-info",
        children: ["New income limits come into effect on ", result.upcomingStartDate, "."]
      }, void 0, true), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("h2", {
        className: "h5 fw-normal",
        children: ["The ", result.expiredEndDate ? 'most recent' : 'current', " ", (0,_Hooks_IncomeLimitLookup_utils__WEBPACK_IMPORTED_MODULE_8__.programLabel)(result.program), " income limit for ", result.householdSize, " ", people, " in ", place, " is ", /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("strong", {
          children: (0,_Hooks_utils__WEBPACK_IMPORTED_MODULE_9__.currencyFormat)(result.value)
        }, void 0, false), "."]
      }, void 0, true), result.upcomingValue !== undefined && /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("p", {
        children: ["Starting ", result.upcomingStartDate, ", the income limit will be", ' ', /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("strong", {
          children: (0,_Hooks_utils__WEBPACK_IMPORTED_MODULE_9__.currencyFormat)(result.upcomingValue)
        }, void 0, false), "."]
      }, void 0, true)]
    }, void 0, true);
  };
  return /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("div", {
    children: [/*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("h1", {
      "aria-label": "Income Limit Lookup"
    }, void 0, false), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("div", {
      className: "container g-0",
      children: [loadError && /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("div", {
        className: "alert alert-danger",
        children: "Error loading data. Please try re-loading the page."
      }, void 0, false), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("form", {
        onSubmit: handleSubmit(onSubmit, function () {
          return setResult(undefined);
        }),
        noValidate: true,
        children: [/*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("div", {
          className: "row",
          children: [/*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("div", {
            className: "col-lg-4 col-12",
            children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)(_Components_Select__WEBPACK_IMPORTED_MODULE_4__["default"], Object.assign(Object.assign({
              label: "Program"
            }, register('program', {
              required: 'Must be provided'
            })), {}, {
              required: true,
              error: (_errors$program = errors.program) === null || _errors$program === void 0 ? void 0 : _errors$program.message,
              options: _Hooks_IncomeLimitLookup_consts__WEBPACK_IMPORTED_MODULE_7__.PROGRAM_OPTIONS
            }), void 0, false)
          }, void 0, false), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("div", {
            className: "col-lg-4 col-12",
            children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)(_Components_TextInput__WEBPACK_IMPORTED_MODULE_3__["default"], Object.assign(Object.assign({
              label: "Community/Town"
            }, register('community', {
              required: 'Must be provided',
              validate: function validate(value) {
                return value.trim() !== '' || 'Must be provided';
              }
            })), {}, {
              required: true,
              type: "text",
              error: (_errors$community = errors.community) === null || _errors$community === void 0 ? void 0 : _errors$community.message
            }), void 0, false)
          }, void 0, false), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("div", {
            className: "col-lg-4 col-12",
            children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)(_Components_Select__WEBPACK_IMPORTED_MODULE_4__["default"], Object.assign(Object.assign({
              label: "Household size"
            }, register('householdSize', {
              required: 'Must be provided'
            })), {}, {
              required: true,
              error: (_errors$householdSize = errors.householdSize) === null || _errors$householdSize === void 0 ? void 0 : _errors$householdSize.message,
              options: _Hooks_IncomeLimitLookup_consts__WEBPACK_IMPORTED_MODULE_7__.HOUSEHOLD_SIZE_OPTIONS
            }), void 0, false)
          }, void 0, false)]
        }, void 0, true), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("div", {
          className: "row mt-3",
          children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("div", {
            className: "col-lg-4 col-12",
            children: /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)(_Components_Button__WEBPACK_IMPORTED_MODULE_5__["default"], {
              type: "submit",
              color: "secondary",
              fullWidth: true,
              className: "mb-3",
              loading: !ready && !loadError,
              disabled: !ready,
              children: "Look up"
            }, void 0, false)
          }, void 0, false)
        }, void 0, false)]
      }, void 0, true)]
    }, void 0, true), /*#__PURE__*/(0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxDEV)("div", {
      "aria-live": "polite",
      children: resultHtml()
    }, void 0, false)]
  }, void 0, true);
};
/* harmony default export */ __webpack_exports__["default"] = (IncomeLimitLookupComponent);

/***/ }),

/***/ "./app/javascript/src/Components/Button.scss":
/*!***************************************************!*\
  !*** ./app/javascript/src/Components/Button.scss ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./app/javascript/src/Components/Select.scss":
/*!***************************************************!*\
  !*** ./app/javascript/src/Components/Select.scss ***!
  \***************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./app/javascript/src/Components/TextInput.scss":
/*!******************************************************!*\
  !*** ./app/javascript/src/Components/TextInput.scss ***!
  \******************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(moduleId); }
/******/ __webpack_require__.O(0, ["vendors-node_modules_react-dom_client_js-node_modules_react_jsx-dev-runtime_js-node_modules_b-b3814f"], function() { return __webpack_exec__("./app/javascript/packs/income_limit_lookup.js"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=income_limit_lookup-c893508ecc04a7857541.js.map