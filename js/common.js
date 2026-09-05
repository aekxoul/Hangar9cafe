/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./assets/js/common.js":
/*!*****************************!*\
  !*** ./assets/js/common.js ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _common_cookies__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common/cookies */ \"./assets/js/common/cookies.js\");\n/* harmony import */ var _common_general__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./common/general */ \"./assets/js/common/general.js\");\n/* harmony import */ var _common_header_and_nav__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./common/header-and-nav */ \"./assets/js/common/header-and-nav.js\");\n// Common JS File\n\n\n\n\ndocument.addEventListener('DOMContentLoaded', function () {\n  new _common_header_and_nav__WEBPACK_IMPORTED_MODULE_2__[\"default\"]();\n  (0,_common_cookies__WEBPACK_IMPORTED_MODULE_0__.cookiesPopup)();\n  new _common_general__WEBPACK_IMPORTED_MODULE_1__[\"default\"]();\n});\n\n//# sourceURL=webpack://hangar-9/./assets/js/common.js?");

/***/ }),

/***/ "./assets/js/common/cookies.js":
/*!*************************************!*\
  !*** ./assets/js/common/cookies.js ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   cookiesPopup: () => (/* binding */ cookiesPopup)\n/* harmony export */ });\n// Cookies Popin\nfunction cookiesPopup() {\n  showHideCookiesPopup();\n}\nfunction showHideCookiesPopup() {\n  var popup = document.querySelector('.stickyCookies');\n  var closeBtn = document.querySelector('.stickyCookies__btns__link--link2');\n\n  // Close Popup and track current time\n  function closePopup() {\n    popup.classList.remove('visible');\n    localStorage.setItem('cookiesSticky', Date.now());\n  }\n\n  // Function to check and show the popup\n  function checkAndShowPopup() {\n    var popupClosedTime = localStorage.getItem('cookiesSticky');\n    var currentTime = Date.now();\n\n    // Check if popup has never been closed or more than 24 hours have passed\n    if (currentTime - popupClosedTime >= 24 * 60 * 60 * 1000) {\n      popup.classList.add('visible');\n    }\n\n    // Attach event listener for close button\n    closeBtn.addEventListener('click', closePopup);\n  }\n\n  // Call the checkAndShowPopup function when the page loads\n  window.addEventListener('load', checkAndShowPopup);\n}\n\n//# sourceURL=webpack://hangar-9/./assets/js/common/cookies.js?");

/***/ }),

/***/ "./assets/js/common/general.js":
/*!*************************************!*\
  !*** ./assets/js/common/general.js ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ GeneralJS)\n/* harmony export */ });\nfunction _typeof(o) { \"@babel/helpers - typeof\"; return _typeof = \"function\" == typeof Symbol && \"symbol\" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && \"function\" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? \"symbol\" : typeof o; }, _typeof(o); }\nfunction _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError(\"Cannot call a class as a function\"); }\nfunction _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, \"value\" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }\nfunction _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, \"prototype\", { writable: !1 }), e; }\nfunction _toPropertyKey(t) { var i = _toPrimitive(t, \"string\"); return \"symbol\" == _typeof(i) ? i : i + \"\"; }\nfunction _toPrimitive(t, r) { if (\"object\" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || \"default\"); if (\"object\" != _typeof(i)) return i; throw new TypeError(\"@@toPrimitive must return a primitive value.\"); } return (\"string\" === r ? String : Number)(t); }\nvar GeneralJS = /*#__PURE__*/function () {\n  function GeneralJS() {\n    _classCallCheck(this, GeneralJS);\n    this.showAndPlayVideo = $('.js__play-video');\n    this.imageRotation = $('.menu__pic');\n    this.menuItem = $('.menuPage__category__items');\n    this.menuOnLoad();\n    this.eventListener();\n  }\n  return _createClass(GeneralJS, [{\n    key: \"eventListener\",\n    value: function eventListener() {\n      var _this = this;\n      this.showAndPlayVideo.on('click', function () {\n        _this.playVideo();\n      });\n      $(window).on('scroll', function () {\n        _this.rotateImage();\n      });\n      this.menuItem.on('click', function (e) {\n        _this.changeMenu(e);\n      });\n    }\n  }, {\n    key: \"playVideo\",\n    value: function playVideo() {\n      $('.gallery__videoBlock__play').fadeOut();\n      $('.gallery__videoBlock__pic').addClass('hidden');\n      $('.gallery__videoBlock__video').addClass('visible');\n      $('.gallery__videoBlock__video').get(0).play();\n    }\n  }, {\n    key: \"rotateImage\",\n    value: function rotateImage() {\n      var scrollValue = $(window).scrollTop() / 2;\n      this.imageRotation.css('transform', \"rotate(\".concat(scrollValue, \"deg)\"));\n    }\n  }, {\n    key: \"menuOnLoad\",\n    value: function menuOnLoad() {\n      $('.page-menu .menu__listBlock').first().fadeIn();\n    }\n  }, {\n    key: \"changeMenu\",\n    value: function changeMenu(e) {\n      var $this = $(e.currentTarget);\n      var selectedMenu = $this.data('food');\n      $this.addClass('active');\n      $this.siblings().removeClass('active');\n      $('.menu__listBlock').hide();\n      $('.menu__listBlock--' + selectedMenu).fadeIn();\n    }\n  }]);\n}();\n\n\n//# sourceURL=webpack://hangar-9/./assets/js/common/general.js?");

/***/ }),

/***/ "./assets/js/common/header-and-nav.js":
/*!********************************************!*\
  !*** ./assets/js/common/header-and-nav.js ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ HeaderAndNav)\n/* harmony export */ });\nfunction _typeof(o) { \"@babel/helpers - typeof\"; return _typeof = \"function\" == typeof Symbol && \"symbol\" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && \"function\" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? \"symbol\" : typeof o; }, _typeof(o); }\nfunction _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError(\"Cannot call a class as a function\"); }\nfunction _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, \"value\" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }\nfunction _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, \"prototype\", { writable: !1 }), e; }\nfunction _toPropertyKey(t) { var i = _toPrimitive(t, \"string\"); return \"symbol\" == _typeof(i) ? i : i + \"\"; }\nfunction _toPrimitive(t, r) { if (\"object\" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || \"default\"); if (\"object\" != _typeof(i)) return i; throw new TypeError(\"@@toPrimitive must return a primitive value.\"); } return (\"string\" === r ? String : Number)(t); }\nvar HeaderAndNav = /*#__PURE__*/function () {\n  function HeaderAndNav() {\n    _classCallCheck(this, HeaderAndNav);\n    this.showNav = $('.js__toggle-mobile-nav');\n    this.closeNav = $('.js__close-nav');\n    this.goToTop = $('.go-to-top');\n    this.eventListener();\n  }\n  return _createClass(HeaderAndNav, [{\n    key: \"eventListener\",\n    value: function eventListener() {\n      var _this = this;\n      this.showNav.on('click', function () {\n        _this.toggleNav();\n      });\n      this.closeNav.on('click', function () {\n        _this.hideNav();\n      });\n      $(window).on('scroll', function () {\n        _this.headerOnScroll();\n        _this.showHideGoToTopBtn();\n      });\n      this.goToTop.on('click', function () {\n        _this.scrollTopPage();\n      });\n    }\n  }, {\n    key: \"toggleNav\",\n    value: function toggleNav() {\n      $('.header__navBlock').toggleClass('visible');\n      $('body').toggleClass('no-scroll');\n      $('.header__nav-shadow').fadeToggle();\n    }\n  }, {\n    key: \"hideNav\",\n    value: function hideNav() {\n      $('.header__navBlock').removeClass('visible');\n      $('body').removeClass('no-scroll');\n      $('.header__nav-shadow').fadeOut();\n    }\n  }, {\n    key: \"headerOnScroll\",\n    value: function headerOnScroll() {\n      var scrollTop = $(window).scrollTop();\n      if (scrollTop > 100) {\n        $('header').addClass('sm-Header');\n      } else {\n        $('header').removeClass('sm-Header');\n      }\n    }\n\n    // Go To Top\n  }, {\n    key: \"showHideGoToTopBtn\",\n    value: function showHideGoToTopBtn() {\n      if ($(window).scrollTop() > 200) {\n        this.goToTop.addClass('visible');\n      } else {\n        this.goToTop.removeClass('visible');\n      }\n    }\n  }, {\n    key: \"scrollTopPage\",\n    value: function scrollTopPage() {\n      $('html, body').stop().animate({\n        scrollTop: 0\n      }, 1000);\n    }\n  }]);\n}();\n\n\n//# sourceURL=webpack://hangar-9/./assets/js/common/header-and-nav.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./assets/js/common.js");
/******/ 	
/******/ })()
;