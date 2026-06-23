"use strict";function asyncGeneratorStep(e,t,r,a,o,n,m){try{var i=e[n](m),s=i.value}catch(e){return void r(e)}i.done?t(s):Promise.resolve(s).then(a,o)}function _asyncToGenerator(e){return function(){var t=this,r=arguments;return new Promise(function(a,o){function n(e){asyncGeneratorStep(i,a,o,n,m,"next",e)}function m(e){asyncGeneratorStep(i,a,o,n,m,"throw",e)}var i=e.apply(t,r);n(void 0)})}}function _wrapNativeSuper(e){var t="function"==typeof Map?new Map:void 0;return _wrapNativeSuper=function(e){function r(){return _construct(e,arguments,_getPrototypeOf(this).constructor)}if(null===e||!_isNativeFunction(e))return e;if("function"!=typeof e)throw new TypeError("Super expression must either be null or a function");if("undefined"!=typeof t){if(t.has(e))return t.get(e);t.set(e,r)}return r.prototype=Object.create(e.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),_setPrototypeOf(r,e)},_wrapNativeSuper(e)}function isNativeReflectConstruct(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Date.prototype.toString.call(Reflect.construct(Date,[],function(){})),!0}catch(t){return!1}}function _construct(){return _construct=isNativeReflectConstruct()?Reflect.construct:function(e,t,r){var o=[null];o.push.apply(o,t);var a=Function.bind.apply(e,o),n=new a;return r&&_setPrototypeOf(n,r.prototype),n},_construct.apply(null,arguments)}function _isNativeFunction(e){return-1!==Function.toString.call(e).indexOf("[native code]")}function _possibleConstructorReturn(e,t){return t&&("object"===_typeof(t)||"function"==typeof t)?t:_assertThisInitialized(e)}function _assertThisInitialized(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function _get(e,t,r){return _get="undefined"!=typeof Reflect&&Reflect.get?Reflect.get:function(e,t,r){var a=_superPropBase(e,t);if(a){var o=Object.getOwnPropertyDescriptor(a,t);return o.get?o.get.call(r):o.value}},_get(e,t,r||e)}function _superPropBase(e,t){for(;!Object.prototype.hasOwnProperty.call(e,t)&&(e=_getPrototypeOf(e),null!==e););return e}function _getPrototypeOf(e){return _getPrototypeOf=Object.setPrototypeOf?Object.getPrototypeOf:function(e){return e.__proto__||Object.getPrototypeOf(e)},_getPrototypeOf(e)}function _inherits(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),t&&_setPrototypeOf(e,t)}function _setPrototypeOf(e,t){return _setPrototypeOf=Object.setPrototypeOf||function(e,t){return e.__proto__=t,e},_setPrototypeOf(e,t)}function _toConsumableArray(e){return _arrayWithoutHoles(e)||_iterableToArray(e)||_nonIterableSpread()}function _nonIterableSpread(){throw new TypeError("Invalid attempt to spread non-iterable instance")}function _iterableToArray(e){if(Symbol.iterator in Object(e)||"[object Arguments]"===Object.prototype.toString.call(e))return Array.from(e)}function _arrayWithoutHoles(e){if(Array.isArray(e)){for(var t=0,r=Array(e.length);t<e.length;t++)r[t]=e[t];return r}}function _defineProperties(e,t){for(var r,a=0;a<t.length;a++)r=t[a],r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}function _createClass(e,t,r){return t&&_defineProperties(e.prototype,t),r&&_defineProperties(e,r),e}function _classCallCheck(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function _typeof(e){return _typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},_typeof(e)}(function(){'use strict';function e(e,t){function r(){this.constructor=e}g(e,t),e.prototype=null===t?Object.create(t):(r.prototype=t.prototype,new r)}function t(e,t,a,o){var n,m=arguments.length,s=3>m?t:null===o?o=Object.getOwnPropertyDescriptor(t,a):o;if("object"===("undefined"==typeof Reflect?"undefined":_typeof(Reflect))&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,a,o);else for(var l=e.length-1;0<=l;l--)(n=e[l])&&(s=(3>m?n(s):3<m?n(t,a,s):n(t,a))||s);return 3<m&&s&&Object.defineProperty(t,a,s),s}function r(e,t){return Object.defineProperty?Object.defineProperty(e,"raw",{value:t}):e.raw=t,e}/**
	 * @license
	 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
	 * This code may only be used under the BSD style license found at
	 * http://polymer.github.io/LICENSE.txt
	 * The complete set of authors may be found at
	 * http://polymer.github.io/AUTHORS.txt
	 * The complete set of contributors may be found at
	 * http://polymer.github.io/CONTRIBUTORS.txt
	 * Code distributed by Google as part of the polymer project is also
	 * subject to an additional IP rights grant found at
	 * http://polymer.github.io/PATENTS.txt
	 */ /**
	 * @license
	 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
	 * This code may only be used under the BSD style license found at
	 * http://polymer.github.io/LICENSE.txt
	 * The complete set of authors may be found at
	 * http://polymer.github.io/AUTHORS.txt
	 * The complete set of contributors may be found at
	 * http://polymer.github.io/CONTRIBUTORS.txt
	 * Code distributed by Google as part of the polymer project is also
	 * subject to an additional IP rights grant found at
	 * http://polymer.github.io/PATENTS.txt
	 */ /**
	 * The default TemplateFactory which caches Templates keyed on
	 * result.type and result.strings.
	 */function a(e){var t=M.get(e.type);void 0===t&&(t={stringsArray:new WeakMap,keyString:new Map},M.set(e.type,t));var r=t.stringsArray.get(e.strings);if(void 0!==r)return r;// If the TemplateStringsArray is new, generate a key from the strings
// This key is shared between all templates with identical content
var a=e.strings.join(f);// Check if we already have a Template for this key
return r=t.keyString.get(a),void 0===r&&(r=new P(e,e.getTemplateElement()),t.keyString.set(a,r)),t.stringsArray.set(e.strings,r),r}/**
	 * Removes the list of nodes from a Template safely. In addition to removing
	 * nodes from the Template, the Template part indices are updated to match
	 * the mutated Template DOM.
	 *
	 * As the template is walked the removal state is tracked and
	 * part indices are adjusted as needed.
	 *
	 * div
	 *   div#1 (remove) <-- start removing (removing node is div#1)
	 *     div
	 *       div#2 (remove)  <-- continue removing (removing node is still div#1)
	 *         div
	 * div <-- stop removing since previous sibling is the removing node (div#1,
	 * removed 4 nodes)
	 */function o(e,t){for(var r=e.element.content,a=e.parts,o=document.createTreeWalker(r,133,null,!1),n=Z(a),m=a[n],i=-1,s=0,l=[],d=null;o.nextNode();){i++;var p=o.currentNode;// End removal if stepped past the removing node
for(p.previousSibling===d&&(d=null),t.has(p)&&(l.push(p),null===d&&(d=p)),null!==d&&s++;m!==void 0&&m.index===i;)// If part is in a removed node deactivate it by setting index to -1 or
// adjust the index as needed.
// go to the next active part.
m.index=null===d?m.index-s:-1,n=Z(a,n),m=a[n]}l.forEach(function(e){return e.parentNode.removeChild(e)})}/**
	 * Inserts the given node into the Template, optionally before the given
	 * refNode. In addition to inserting the node into the Template, the Template
	 * part indices are updated to match the mutated Template DOM.
	 */function n(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null,a=e.element.content,o=e.parts;// If there's no refNode, then put node at end of template.
// No part indices need to be shifted in this case.
if(null===r||void 0===r)return void a.appendChild(t);for(var n=document.createTreeWalker(a,133,null,!1),m=Z(o),i=0,s=-1;n.nextNode();){s++;var l=n.currentNode;for(l===r&&(i=B(t),r.parentNode.insertBefore(t,r));-1!==m&&o[m].index===s;){// If we've inserted the node, simply adjust all subsequent parts
if(0<i){for(;-1!==m;)o[m].index+=i,m=Z(o,m);return}m=Z(o,m)}}}/**
	 * @license
	 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
	 * This code may only be used under the BSD style license found at
	 * http://polymer.github.io/LICENSE.txt
	 * The complete set of authors may be found at
	 * http://polymer.github.io/AUTHORS.txt
	 * The complete set of contributors may be found at
	 * http://polymer.github.io/CONTRIBUTORS.txt
	 * Code distributed by Google as part of the polymer project is also
	 * subject to an additional IP rights grant found at
	 * http://polymer.github.io/PATENTS.txt
	 */ // Get a key to lookup in `templateCaches`.
/**
	 * A property decorator which creates a LitElement property which reflects a
	 * corresponding attribute value. A `PropertyDeclaration` may optionally be
	 * supplied to configure property features.
	 *
	 * @ExportDecoratedItems
	 */function m(e){// tslint:disable-next-line:no-any decorator
return function(t,r){return r===void 0?ce(e,t):ge(e,t,r)}}/**
	@license
	Copyright (c) 2019 The Polymer Project Authors. All rights reserved.
	This code may only be used under the BSD style license found at
	http://polymer.github.io/LICENSE.txt The complete set of authors may be found at
	http://polymer.github.io/AUTHORS.txt The complete set of contributors may be
	found at http://polymer.github.io/CONTRIBUTORS.txt Code distributed by Google as
	part of the polymer project is also subject to an additional IP rights grant
	found at http://polymer.github.io/PATENTS.txt
	*/ /**
	 * Minimal implementation of Array.prototype.flat
	 * @param arr the array to flatten
	 * @param result the accumlated result
	 */function s(e){for(var t,r=1<arguments.length&&arguments[1]!==void 0?arguments[1]:[],a=0,o=e.length;a<o;a++)t=e[a],Array.isArray(t)?s(t,r):r.push(t);return r}/** Deeply flattens styles array. Uses native flat if available. */function l(e){var t={category_:e.category_};return Object.keys(e).forEach(function(r){if("category_"!==r){var a=e[r],o=r;a instanceof Array&&"options_"!==r?t[o]=a:a instanceof Array&&"options_"===r?a.forEach(function(e){e.data&&e.label&&(t[e.label]=e.data)}):a.data?a.label?t[a.label]=a.data:t[o]=a.data:a.label?t[a.label]=a:t[o]=a}}),t}function d(e){var t=[];return Object.keys(e).forEach(function(r){var a=e[r];"category_"!==r&&(a instanceof Array&&"options_"===r&&a.forEach(function(e){e.type&&e.col&&t.push({type:e.type,col:e.col})}),a instanceof Object&&a.type&&a.col&&t.push({type:a.type,col:a.col}))}),t}/// <reference path="index.d.ts" />
var p=function(e,t){return t={exports:{}},e(t,t.exports),t.exports}(function(e){/**
	 * Copyright (c) 2014-present, Facebook, Inc.
	 *
	 * This source code is licensed under the MIT license found in the
	 * LICENSE file in the root directory of this source tree.
	 */var t=function(e){function t(e,t,r,o){// If outerFn provided and outerFn.prototype is a Generator, then outerFn.prototype instanceof Generator.
var n=t&&t.prototype instanceof a?t:a,m=Object.create(n.prototype),i=new c(o||[]);return m._invoke=s(e,r,i),m}// Try/catch helper to minimize deoptimizations. Returns a completion
// record like context.tryEntries[i].completion. This interface could
// have been (and was previously) designed to take a closure to be
// invoked without arguments, but in all the cases we care about we
// already have an existing method we want to call, so there's no need
// to create a new function object. We can even get away with assuming
// the method takes exactly one argument, since that happens to be true
// in every case, so we don't have to touch the arguments object. The
// only additional allocation required is the completion record, which
// has a stable shape and so hopefully should be cheap to allocate.
function r(e,t,r){try{return{type:"normal",arg:e.call(t,r)}}catch(e){return{type:"throw",arg:e}}}// Dummy constructor functions that we use as the .constructor and
// .constructor.prototype properties for functions that return Generator
// objects. For full spec compliance, you may wish to configure your
// minifier not to mangle the names of these two functions.
function a(){}function o(){}function n(){}// This is a polyfill for %IteratorPrototype% for environments that
// don't natively support it.
// Helper for defining the .next, .throw, and .return methods of the
// Iterator interface in terms of a single ._invoke method.
function m(e){["next","throw","return"].forEach(function(t){e[t]=function(e){return this._invoke(t,e)}})}function i(e){function t(a,o,n,m){var i=r(e[a],e,o);if("throw"===i.type)m(i.arg);else{var s=i.arg,l=s.value;return l&&"object"===_typeof(l)&&h.call(l,"__await")?Promise.resolve(l.__await).then(function(e){t("next",e,n,m)},function(e){t("throw",e,n,m)}):Promise.resolve(l).then(function(e){s.value=e,n(s)},function(e){// If a rejected Promise was yielded, throw the rejection back
// into the async generator function so it can be handled there.
return t("throw",e,n,m)})}}function a(e,r){function a(){return new Promise(function(a,o){t(e,r,a,o)})}return o=// If enqueue has been called before, then we want to wait until
// all previous Promises have been resolved before calling invoke,
// so that results are always delivered in the correct order. If
// enqueue has not been called before, then it is important to
// call invoke immediately, without waiting on a callback to fire,
// so that the async generator function has the opportunity to do
// any necessary setup in a predictable way. This predictability
// is why the Promise constructor synchronously invokes its
// executor callback, and why async functions synchronously
// execute code before the first await. Since we implement simple
// async functions in terms of async generators, it is especially
// important to get this right, even though it requires care.
o?o.then(a,// Avoid propagating failures to Promises returned by later
// invocations of the iterator.
a):a()}// Define the unified helper method that is used to implement .next,
// .throw, and .return (see defineIteratorMethods).
var o;this._invoke=a}function s(e,t,a){var o="suspendedStart";return function(n,m){if("executing"===o)throw new Error("Generator is already running");if("completed"===o){if("throw"===n)throw m;// Be forgiving, per 25.3.3.3.3 of the spec:
// https://people.mozilla.org/~jorendorff/es6-draft.html#sec-generatorresume
return u()}for(a.method=n,a.arg=m;;){var i=a.delegate;if(i){var s=l(i,a);if(s){if(s===k)continue;return s}}if("next"===a.method)a.sent=a._sent=a.arg;else if("throw"===a.method){if("suspendedStart"===o)throw o="completed",a.arg;a.dispatchException(a.arg)}else"return"===a.method&&a.abrupt("return",a.arg);o="executing";var d=r(e,t,a);if("normal"===d.type){if(o=a.done?"completed":"suspendedYield",d.arg===k)continue;return{value:d.arg,done:a.done}}"throw"===d.type&&(// Dispatch the exception by looping back around to the
// context.dispatchException(context.arg) call above.
o="completed",a.method="throw",a.arg=d.arg)}}}// Call delegate.iterator[context.method](context.arg) and handle the
// result, either by returning a { value, done } result from the
// delegate iterator, or by modifying context.method and context.arg,
// setting context.delegate to null, and returning the ContinueSentinel.
function l(e,t){var a=e.iterator[t.method];if(a===y){if(t.delegate=null,"throw"===t.method){// Note: ["return"] must be used for ES3 parsing compatibility.
if(e.iterator["return"]&&(t.method="return",t.arg=y,l(e,t),"throw"===t.method))// If maybeInvokeDelegate(context) changed context.method from
// "return" to "throw", let that override the TypeError below.
return k;t.method="throw",t.arg=new TypeError("The iterator does not provide a 'throw' method")}return k}var o=r(a,e.iterator,t.arg);if("throw"===o.type)return t.method="throw",t.arg=o.arg,t.delegate=null,k;var n=o.arg;if(!n)return t.method="throw",t.arg=new TypeError("iterator result is not an object"),t.delegate=null,k;if(n.done)t[e.resultName]=n.value,t.next=e.nextLoc,"return"!==t.method&&(t.method="next",t.arg=y);else// Re-yield the result returned by the delegate method.
return n;// The delegate iterator is finished, so forget it and continue with
// the outer generator.
return t.delegate=null,k}// Define Generator.prototype.{next,throw,return} in terms of the
// unified ._invoke helper method.
function d(e){var t={tryLoc:e[0]};1 in e&&(t.catchLoc=e[1]),2 in e&&(t.finallyLoc=e[2],t.afterLoc=e[3]),this.tryEntries.push(t)}function p(e){var t=e.completion||{};t.type="normal",delete t.arg,e.completion=t}function c(e){this.tryEntries=[{tryLoc:"root"}],e.forEach(d,this),this.reset(!0)}function g(e){if(e){var t=e[_];if(t)return t.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var r=-1,a=function t(){for(;++r<e.length;)if(h.call(e,r))return t.value=e[r],t.done=!1,t;return t.value=y,t.done=!0,t};return a.next=a}}// Return an iterator with no values.
return{next:u}}function u(){return{value:y,done:!0}}var y,b=Object.prototype,h=b.hasOwnProperty,v="function"==typeof Symbol?Symbol:{},_=v.iterator||"@@iterator",f=v.asyncIterator||"@@asyncIterator",x=v.toStringTag||"@@toStringTag";e.wrap=t;var k={},S={};S[_]=function(){return this};var P=Object.getPrototypeOf,w=P&&P(P(g([])));w&&w!==b&&h.call(w,_)&&(S=w);var C=n.prototype=a.prototype=Object.create(S);// Regardless of whether this script is executing as a CommonJS module
// or not, return the runtime object so that we can declare the variable
// regeneratorRuntime in the outer scope, which allows this module to be
// injected easily by `bin/regenerator --include-runtime script.js`.
return o.prototype=C.constructor=n,n.constructor=o,n[x]=o.displayName="GeneratorFunction",e.isGeneratorFunction=function(e){var t="function"==typeof e&&e.constructor;return!!t&&(t===o||// For the native GeneratorFunction constructor, the best we can
// do is to check its .name property.
"GeneratorFunction"===(t.displayName||t.name))},e.mark=function(e){return Object.setPrototypeOf?Object.setPrototypeOf(e,n):(e.__proto__=n,!(x in e)&&(e[x]="GeneratorFunction")),e.prototype=Object.create(C),e},e.awrap=function(e){return{__await:e}},m(i.prototype),i.prototype[f]=function(){return this},e.AsyncIterator=i,e.async=function(r,a,o,n){var m=new i(t(r,a,o,n));return e.isGeneratorFunction(a)?m// If outerFn is a generator, return the full iterator.
:m.next().then(function(e){return e.done?e.value:m.next()})},m(C),C[x]="Generator",C[_]=function(){return this},C.toString=function(){return"[object Generator]"},e.keys=function(e){var t=[];for(var r in e)t.push(r);// Rather than returning an object with a next method, we keep
// things simple and return the next function itself.
return t.reverse(),function r(){for(;t.length;){var a=t.pop();if(a in e)return r.value=a,r.done=!1,r}// To avoid creating an additional object, we just hang the .value
// and .done properties off the next function object itself. This
// also ensures that the minifier will not anonymize the function.
return r.done=!0,r}},e.values=g,c.prototype={constructor:c,reset:function r(e){if(this.prev=0,this.next=0,this.sent=this._sent=y,this.done=!1,this.delegate=null,this.method="next",this.arg=y,this.tryEntries.forEach(p),!e)for(var t in this)// Not sure about the optimal order of these conditions:
"t"===t.charAt(0)&&h.call(this,t)&&!isNaN(+t.slice(1))&&(this[t]=y)},stop:function r(){this.done=!0;var e=this.tryEntries[0],t=e.completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function l(e){function t(t,a){return n.type="throw",n.arg=e,r.next=t,a&&(r.method="next",r.arg=y),!!a}if(this.done)throw e;for(var r=this,a=this.tryEntries.length-1;0<=a;--a){var o=this.tryEntries[a],n=o.completion;if("root"===o.tryLoc)// Exception thrown outside of any try block that could handle
// it, so set the completion value of the entire function to
// throw the exception.
return t("end");if(o.tryLoc<=this.prev){var m=h.call(o,"catchLoc"),s=h.call(o,"finallyLoc");if(m&&s){if(this.prev<o.catchLoc)return t(o.catchLoc,!0);if(this.prev<o.finallyLoc)return t(o.finallyLoc)}else if(m){if(this.prev<o.catchLoc)return t(o.catchLoc,!0);}else if(!s)throw new Error("try statement without catch or finally");else if(this.prev<o.finallyLoc)return t(o.finallyLoc)}}},abrupt:function m(e,t){for(var r,a=this.tryEntries.length-1;0<=a;--a)if(r=this.tryEntries[a],r.tryLoc<=this.prev&&h.call(r,"finallyLoc")&&this.prev<r.finallyLoc){var o=r;break}o&&("break"===e||"continue"===e)&&o.tryLoc<=t&&t<=o.finallyLoc&&(o=null);var n=o?o.completion:{};return n.type=e,n.arg=t,o?(this.method="next",this.next=o.finallyLoc,k):this.complete(n)},complete:function r(e,t){if("throw"===e.type)throw e.arg;return"break"===e.type||"continue"===e.type?this.next=e.arg:"return"===e.type?(this.rval=this.arg=e.arg,this.method="return",this.next="end"):"normal"===e.type&&t&&(this.next=t),k},finish:function a(e){for(var t,r=this.tryEntries.length-1;0<=r;--r)if(t=this.tryEntries[r],t.finallyLoc===e)return this.complete(t.completion,t.afterLoc),p(t),k},catch:function n(e){for(var t,r=this.tryEntries.length-1;0<=r;--r)if(t=this.tryEntries[r],t.tryLoc===e){var a=t.completion;if("throw"===a.type){var o=a.arg;p(t)}return o}// The context.catch method must only be called with a location
// argument that corresponds to a known catch block.
throw new Error("illegal catch attempt")},delegateYield:function a(e,t,r){return this.delegate={iterator:g(e),resultName:t,nextLoc:r},"next"===this.method&&(this.arg=y),k}},e}(// If this script is executing as a CommonJS module, use module.exports
// as the regeneratorRuntime namespace. Otherwise create a new empty
// object. Either way, the resulting object will be used to initialize
// the regeneratorRuntime variable at the top of this file.
e.exports);try{regeneratorRuntime=t}catch(e){// This module should not be running in strict mode, so the above
// assignment should always work unless something is misconfigured. Just
// in case runtime.js accidentally runs in strict mode, we can escape
// strict mode using a global Function call. This could conceivably fail
// if a Content Security Policy forbids using Function, but in that case
// the proper solution is to fix the accidental strict mode problem. If
// you've misconfigured your bundler to force strict mode and applied a
// CSP to forbid Function, and you're not willing to fix either of those
// problems, please detail your unique predicament in a GitHub issue.
Function("r","regeneratorRuntime = r")(t)}}),c={providers:{},define:function r(e,t){return console.debug("[[define]]:",e,t),Object.defineProperty(this.providers,e,{get:function e(){return t}}),!0},get:function t(e){return this.providers[e]},size:function e(){return Object.getOwnPropertyNames(this.providers).length}};(function(e){Object.defineProperty(e,"ChartCtx",{get:function e(){return c}})})(window);/*! *****************************************************************************
	Copyright (c) Microsoft Corporation. All rights reserved.
	Licensed under the Apache License, Version 2.0 (the "License"); you may not use
	this file except in compliance with the License. You may obtain a copy of the
	License at http://www.apache.org/licenses/LICENSE-2.0

	THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
	KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
	WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
	MERCHANTABLITY OR NON-INFRINGEMENT.

	See the Apache Version 2.0 License for specific language governing permissions
	and limitations under the License.
	***************************************************************************** */ /* global Reflect, Promise */var g=function r(e,t){return g=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,t){e.__proto__=t}||function(e,t){for(var r in t)t.hasOwnProperty(r)&&(e[r]=t[r])},g(e,t)},u=new WeakMap,y=function(e){return"function"==typeof e&&u.has(e)},b=window.customElements!==void 0&&window.customElements.polyfillWrapFlushCallback!==void 0,h=function(e,t){for(var r=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null,a=t;a!==r;){var o=a.nextSibling;e.removeChild(a),a=o}},v={},_={},f="{{lit-".concat((Math.random()+"").slice(2),"}}"),x="<!--".concat(f,"-->"),k=new RegExp("".concat(f,"|").concat(x)),S="$lit$",P=function e(t,r){var a=this;_classCallCheck(this,e),this.parts=[],this.element=r;var o=-1,m=0,i=[],s=function(e){for(var r=e.content,n=document.createTreeWalker(r,133/* NodeFilter.SHOW_{ELEMENT|COMMENT|TEXT} */,null,!1),l=0// Edge needs all 4 parameters present; IE11 needs 3rd parameter to be
// null
;n.nextNode();){o++;var w=n.currentNode;if(1===w.nodeType/* Node.ELEMENT_NODE */){if(w.hasAttributes()){for(var d=w.attributes,p=0,c=0;c<d.length;c++)0<=d[c].value.indexOf(f)&&p++;for(;0<p--;){// Get the template literal section leading up to the first
// expression in this attribute
var g=t.strings[m],u=N.exec(g)[2],y=u.toLowerCase()+S,b=w.getAttribute(y),h=b.split(k);// Find the attribute name
a.parts.push({type:"attribute",index:o,name:u,strings:h}),w.removeAttribute(y),m+=h.length-1}}"TEMPLATE"===w.tagName&&s(w)}else if(3===w.nodeType/* Node.TEXT_NODE */){var A=w.data;if(0<=A.indexOf(f)){// Generate a new text node for each literal section
// These nodes are also used as the markers for node parts
for(var v=w.parentNode,_=A.split(k),x=_.length-1,P=0;P<x;P++)v.insertBefore(""===_[P]?C():document.createTextNode(_[P]),w),a.parts.push({type:"node",index:++o});// If there's no text, we must insert a comment to mark our place.
// Else, we can trust it will stick around after cloning.
// We have a part for each match found
""===_[x]?(v.insertBefore(C(),w),i.push(w)):w.data=_[x],m+=x}}else if(8===w.nodeType/* Node.COMMENT_NODE */)if(w.data===f){var E=w.parentNode;// Add a new marker node to be the startNode of the Part if any of
// the following are true:
//  * We don't have a previousSibling
//  * The previousSibling is already the start of a previous part
(null===w.previousSibling||o===l)&&(o++,E.insertBefore(C(),w)),l=o,a.parts.push({type:"node",index:o}),null===w.nextSibling?w.data="":(i.push(w),o--),m++}else for(var T=-1;-1!==(T=w.data.indexOf(f,T+1));)// Comment node has a binding marker inside, make an inactive part
// The binding won't work, but subsequent bindings will
// TODO (justinfagnani): consider whether it's even worth it to
// make bindings in comments work
a.parts.push({type:"node",index:-1})}};s(r);// Remove text binding nodes after the walk to not disturb the TreeWalker
for(var l,d=0,p=i;d<p.length;d++)l=p[d],l.parentNode.removeChild(l)},w=function(e){return-1!==e.index},C=function(){return document.createComment("")},N=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F \x09\x0a\x0c\x0d"'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/,A=/*#__PURE__*/function(){function e(t,r,a){_classCallCheck(this,e),this._parts=[],this.template=t,this.processor=r,this.options=a}return _createClass(e,[{key:"update",value:function y(e){var t=0,r=!0,a=!1,o=void 0;try{for(var n,m,s=this._parts[Symbol.iterator]();!(r=(n=s.next()).done);r=!0)m=n.value,void 0!==m&&m.setValue(e[t]),t++}catch(e){a=!0,o=e}finally{try{r||null==s.return||s.return()}finally{if(a)throw o}}var l=!0,d=!1,p=void 0;try{for(var c,g,u=this._parts[Symbol.iterator]();!(l=(c=u.next()).done);l=!0)g=c.value,void 0!==g&&g.commit()}catch(e){d=!0,p=e}finally{try{l||null==u.return||u.return()}finally{if(d)throw p}}}},{key:"_clone",value:function m(){var e=this,t=b?this.template.element.content.cloneNode(!0):document.importNode(this.template.element.content,!0),r=this.template.parts,a=0,o=0,n=function(t){// Edge needs all 4 parameters present; IE11 needs 3rd parameter to be
// null
// Loop through all the nodes and parts of a template
for(var m,i=document.createTreeWalker(t,133/* NodeFilter.SHOW_{ELEMENT|COMMENT|TEXT} */,null,!1),s=i.nextNode();a<r.length&&null!==s;)// Consecutive Parts may have the same node index, in the case of
// multiple bound attributes on an element. So each iteration we either
// increment the nodeIndex, if we aren't on a node with a part, or the
// partIndex if we are. By not incrementing the nodeIndex when we find a
// part, we allow for the next part to be associated with the current
// node if neccessasry.
if(m=r[a],!w(m))e._parts.push(void 0),a++;else if(o===m.index){if("node"===m.type){var d=e.processor.handleTextExpression(e.options);d.insertAfterNode(s.previousSibling),e._parts.push(d)}else{var l;(l=e._parts).push.apply(l,_toConsumableArray(e.processor.handleAttributeExpressions(s,m.name,m.strings,e.options)))}a++}else o++,"TEMPLATE"===s.nodeName&&n(s.content),s=i.nextNode()};return n(t),b&&(document.adoptNode(t),customElements.upgrade(t)),t}}]),e}(),E=/*#__PURE__*/function(){function e(t,r,a,o){_classCallCheck(this,e),this.strings=t,this.values=r,this.type=a,this.processor=o}/**
	     * Returns a string of HTML used to create a `<template>` element.
	     */return _createClass(e,[{key:"getHTML",value:function n(){for(var e=this.strings.length-1,t="",r=0;r<e;r++){var a=this.strings[r],o=N.exec(a);// This exec() call does two things:
// 1) Appends a suffix to the bound attribute name to opt out of special
// attribute value parsing that IE11 and Edge do, like for style and
// many SVG attributes. The Template class also appends the same suffix
// when looking up attributes to create Parts.
// 2) Adds an unquoted-attribute-safe marker for the first expression in
// an attribute. Subsequent attribute expressions will use node markers,
// and this is safe since attributes with multiple expressions are
// guaranteed to be quoted.
t+=o?a.substr(0,o.index)+o[1]+o[2]+S+o[3]+f:a+x}return t+this.strings[e]}},{key:"getTemplateElement",value:function t(){var e=document.createElement("template");return e.innerHTML=this.getHTML(),e}}]),e}(),T=function(e){return null===e||"object"!==_typeof(e)&&"function"!=typeof e},L=/*#__PURE__*/function(){function e(t,r,a){_classCallCheck(this,e),this.dirty=!0,this.element=t,this.name=r,this.strings=a,this.parts=[];for(var o=0;o<a.length-1;o++)this.parts[o]=this._createPart()}/**
	     * Creates a single part. Override this to create a differnt type of part.
	     */return _createClass(e,[{key:"_createPart",value:function e(){return new V(this)}},{key:"_getValue",value:function c(){for(var e=this.strings,r=e.length-1,a="",o=0;o<r;o++){a+=e[o];var g=this.parts[o];if(void 0!==g){var u=g.value;if(null!=u&&(Array.isArray(u)||// tslint:disable-next-line:no-any
"string"!=typeof u&&u[Symbol.iterator])){var n=!0,m=!1,s=void 0;try{for(var l,d,p=u[Symbol.iterator]();!(n=(l=p.next()).done);n=!0)d=l.value,a+="string"==typeof d?d:d+""}catch(e){m=!0,s=e}finally{try{n||null==p.return||p.return()}finally{if(m)throw s}}}else a+="string"==typeof u?u:u+""}}return a+=e[r],a}},{key:"commit",value:function e(){this.dirty&&(this.dirty=!1,this.element.setAttribute(this.name,this._getValue()))}}]),e}(),V=/*#__PURE__*/function(){function e(t){_classCallCheck(this,e),this.value=void 0,this.committer=t}return _createClass(e,[{key:"setValue",value:function t(e){e===v||T(e)&&e===this.value||(this.value=e,!y(e)&&(this.committer.dirty=!0))}},{key:"commit",value:function e(){for(;y(this.value);){var t=this.value;this.value=v,t(this)}this.value===v||this.committer.commit()}}]),e}(),O=/*#__PURE__*/function(){function e(t){_classCallCheck(this,e),this.value=void 0,this._pendingValue=void 0,this.options=t}/**
	     * Inserts this part into a container.
	     *
	     * This part must be empty, as its contents are not automatically moved.
	     */return _createClass(e,[{key:"appendInto",value:function t(e){this.startNode=e.appendChild(C()),this.endNode=e.appendChild(C())}/**
	     * Inserts this part between `ref` and `ref`'s next sibling. Both `ref` and
	     * its next sibling must be static, unchanging nodes such as those that appear
	     * in a literal section of a template.
	     *
	     * This part must be empty, as its contents are not automatically moved.
	     */},{key:"insertAfterNode",value:function t(e){this.startNode=e,this.endNode=e.nextSibling}/**
	     * Appends this part into a parent part.
	     *
	     * This part must be empty, as its contents are not automatically moved.
	     */},{key:"appendIntoPart",value:function t(e){e._insert(this.startNode=C()),e._insert(this.endNode=C())}/**
	     * Appends this part after `ref`
	     *
	     * This part must be empty, as its contents are not automatically moved.
	     */},{key:"insertAfterPart",value:function t(e){e._insert(this.startNode=C()),this.endNode=e.endNode,e.endNode=this.startNode}},{key:"setValue",value:function t(e){this._pendingValue=e}},{key:"commit",value:function t(){for(;y(this._pendingValue);){var r=this._pendingValue;this._pendingValue=v,r(this)}var e=this._pendingValue;e===v||(T(e)?e!==this.value&&this._commitText(e):e instanceof E?this._commitTemplateResult(e):e instanceof Node?this._commitNode(e):Array.isArray(e)||// tslint:disable-next-line:no-any
e[Symbol.iterator]?this._commitIterable(e):e===_?(this.value=_,this.clear()):this._commitText(e))}},{key:"_insert",value:function t(e){this.endNode.parentNode.insertBefore(e,this.endNode)}},{key:"_commitNode",value:function t(e){this.value===e||(this.clear(),this._insert(e),this.value=e)}},{key:"_commitText",value:function r(e){var t=this.startNode.nextSibling;e=null==e?"":e,t===this.endNode.previousSibling&&3===t.nodeType/* Node.TEXT_NODE */?t.data=e:this._commitNode(document.createTextNode("string"==typeof e?e:e+"")),this.value=e}},{key:"_commitTemplateResult",value:function o(e){var t=this.options.templateFactory(e);if(this.value instanceof A&&this.value.template===t)this.value.update(e.values);else{// Make sure we propagate the template processor from the TemplateResult
// so that we use its syntax extension, etc. The template factory comes
// from the render function options so that it can control template
// caching and preprocessing.
var r=new A(t,e.processor,this.options),a=r._clone();r.update(e.values),this._commitNode(a),this.value=r}}},{key:"_commitIterable",value:function p(t){Array.isArray(this.value)||(this.value=[],this.clear());// Lets us keep track of how many items we stamped so we can clear leftover
// items from a previous render
var r,a=this.value,o=0,n=!0,m=!1,i=void 0;try{for(var s,l,d=t[Symbol.iterator]();!(n=(s=d.next()).done);n=!0)// Try to reuse an existing part
l=s.value,r=a[o],void 0===r&&(r=new e(this.options),a.push(r),0===o?r.appendIntoPart(this):r.insertAfterPart(a[o-1])),r.setValue(l),r.commit(),o++}catch(e){m=!0,i=e}finally{try{n||null==d.return||d.return()}finally{if(m)throw i}}o<a.length&&(a.length=o,this.clear(r&&r.endNode))}},{key:"clear",value:function t(){var e=0<arguments.length&&void 0!==arguments[0]?arguments[0]:this.startNode;h(this.startNode.parentNode,e.nextSibling,this.endNode)}}]),e}(),U=/*#__PURE__*/function(){function e(t,r,a){if(_classCallCheck(this,e),this.value=void 0,this._pendingValue=void 0,2!==a.length||""!==a[0]||""!==a[1])throw new Error("Boolean attributes can only contain a single expression");this.element=t,this.name=r,this.strings=a}return _createClass(e,[{key:"setValue",value:function t(e){this._pendingValue=e}},{key:"commit",value:function t(){for(;y(this._pendingValue);){var r=this._pendingValue;this._pendingValue=v,r(this)}if(this._pendingValue!==v){var e=!!this._pendingValue;this.value!==e&&(e?this.element.setAttribute(this.name,""):this.element.removeAttribute(this.name)),this.value=e,this._pendingValue=v}}}]),e}(),R=/*#__PURE__*/function(e){function t(e,r,a){var o;return _classCallCheck(this,t),o=_possibleConstructorReturn(this,_getPrototypeOf(t).call(this,e,r,a)),o.single=2===a.length&&""===a[0]&&""===a[1],o}return _inherits(t,e),_createClass(t,[{key:"_createPart",value:function e(){return new z(this)}},{key:"_getValue",value:function e(){return this.single?this.parts[0].value:_get(_getPrototypeOf(t.prototype),"_getValue",this).call(this)}},{key:"commit",value:function e(){this.dirty&&(this.dirty=!1,this.element[this.name]=this._getValue())}}]),t}(L),z=/*#__PURE__*/function(e){function t(){return _classCallCheck(this,t),_possibleConstructorReturn(this,_getPrototypeOf(t).apply(this,arguments))}return _inherits(t,e),t}(V),I=!1;try{var Ce={get capture(){return I=!0,!1}};// tslint:disable-next-line:no-any
// tslint:disable-next-line:no-any
window.addEventListener("test",Ce,Ce),window.removeEventListener("test",Ce,Ce)}catch(e){}var F=/*#__PURE__*/function(){function e(t,r,a){var o=this;_classCallCheck(this,e),this.value=void 0,this._pendingValue=void 0,this.element=t,this.eventName=r,this.eventContext=a,this._boundHandleEvent=function(t){return o.handleEvent(t)}}return _createClass(e,[{key:"setValue",value:function t(e){this._pendingValue=e}},{key:"commit",value:function a(){for(;y(this._pendingValue);){var o=this._pendingValue;this._pendingValue=v,o(this)}if(this._pendingValue!==v){var e=this._pendingValue,t=this.value,r=null==e||null!=t&&(e.capture!==t.capture||e.once!==t.once||e.passive!==t.passive);r&&this.element.removeEventListener(this.eventName,this._boundHandleEvent,this._options),null!=e&&(null==t||r)&&(this._options=q(e),this.element.addEventListener(this.eventName,this._boundHandleEvent,this._options)),this.value=e,this._pendingValue=v}}},{key:"handleEvent",value:function t(e){"function"==typeof this.value?this.value.call(this.eventContext||this.element,e):this.value.handleEvent(e)}}]),e}(),q=function(e){return e&&(I?{capture:e.capture,passive:e.passive,once:e.once}:e.capture)},D=/*#__PURE__*/function(){function e(){_classCallCheck(this,e)}return _createClass(e,[{key:"handleAttributeExpressions",/**
	     * Create parts for an attribute-position binding, given the event, attribute
	     * name, and string literals.
	     *
	     * @param element The element containing the binding
	     * @param name  The attribute name
	     * @param strings The string literals. There are always at least two strings,
	     *   event for fully-controlled bindings with a single expression.
	     */value:function m(e,t,r,a){var o=t[0];if("."===o){var i=new R(e,t.slice(1),r);return i.parts}if("@"===o)return[new F(e,t.slice(1),a.eventContext)];if("?"===o)return[new U(e,t.slice(1),r)];var n=new L(e,t,r);return n.parts}/**
	     * Create parts for a text-position binding.
	     * @param templateFactory
	     */},{key:"handleTextExpression",value:function t(e){return new O(e)}}]),e}(),j=new D,M=new Map,W=new WeakMap,G=function(e,t,r){var o=W.get(t);o===void 0&&(h(t,t.firstChild),W.set(t,o=new O(Object.assign({templateFactory:a},r))),o.appendInto(t)),o.setValue(e),o.commit()};// We copy options because of the inconsistent behavior of browsers when reading
// the third argument of add/removeEventListener. IE11 doesn't support options
// at all. Chrome 41 only reads `capture` if the argument is an object.
(window.litHtmlVersions||(window.litHtmlVersions=[])).push("1.0.0");/**
	 * Interprets a template literal as an HTML template that can efficiently
	 * render to and update a container.
	 */var H=function(e){for(var t=arguments.length,r=Array(1<t?t-1:0),a=1;a<t;a++)r[a-1]=arguments[a];return new E(e,r,"html",j)},B=function(e){for(var t=11===e.nodeType/* Node.DOCUMENT_FRAGMENT_NODE */?0:1,r=document.createTreeWalker(e,133,null,!1);r.nextNode();)t++;return t},Z=function(e){for(var t,r=1<arguments.length&&void 0!==arguments[1]?arguments[1]:-1,a=r+1;a<e.length;a++)if(t=e[a],w(t))return a;return-1},$=function(e,t){return"".concat(e,"--").concat(t)},Y=!0;/**
	 * @license
	 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
	 * This code may only be used under the BSD style license found at
	 * http://polymer.github.io/LICENSE.txt
	 * The complete set of authors may be found at
	 * http://polymer.github.io/AUTHORS.txt
	 * The complete set of contributors may be found at
	 * http://polymer.github.io/CONTRIBUTORS.txt
	 * Code distributed by Google as part of the polymer project is also
	 * subject to an additional IP rights grant found at
	 * http://polymer.github.io/PATENTS.txt
	 */"undefined"==typeof window.ShadyCSS?Y=!1:"undefined"==typeof window.ShadyCSS.prepareTemplateDom&&(console.warn("Incompatible ShadyCSS version detected.Please update to at least @webcomponents/webcomponentsjs@2.0.2 and@webcomponents/shadycss@1.3.1."),Y=!1);/**
	 * Template factory which scopes template DOM using ShadyCSS.
	 * @param scopeName {string}
	 */var J=function(e){return function(t){var r=$(t.type,e),a=M.get(r);void 0===a&&(a={stringsArray:new WeakMap,keyString:new Map},M.set(r,a));var o=a.stringsArray.get(t.strings);if(void 0!==o)return o;var n=t.strings.join(f);if(o=a.keyString.get(n),void 0===o){var m=t.getTemplateElement();Y&&window.ShadyCSS.prepareTemplateDom(m,e),o=new P(t,m),a.keyString.set(n,o)}return a.stringsArray.set(t.strings,o),o}},K=["html","svg"],Q=function(e){K.forEach(function(t){var r=M.get($(t,e));r!==void 0&&r.keyString.forEach(function(e){var t=e.element.content,r=new Set;// IE 11 doesn't support the iterable param Set constructor
Array.from(t.querySelectorAll("style")).forEach(function(e){r.add(e)}),o(e,r)})})},X=new Set,ee=function(e,t,r){X.add(r);// Move styles out of rendered DOM and store.
var a=e.querySelectorAll("style");// If there are no styles, skip unnecessary work
if(0===a.length)return void window.ShadyCSS.prepareTemplateStyles(t.element,r);// Collect styles into a single style. This helps us make sure ShadyCSS
// manipulations will not prevent us from being able to fix up template
// part indices.
// NOTE: collecting styles is inefficient for browsers but ShadyCSS
// currently does this anyway. When it does not, this should be changed.
for(var m,s=document.createElement("style"),l=0;l<a.length;l++)m=a[l],m.parentNode.removeChild(m),s.textContent+=m.textContent;// Remove styles from nested templates in this scope.
if(Q(r),n(t,s,t.element.content.firstChild),window.ShadyCSS.prepareTemplateStyles(t.element,r),window.ShadyCSS.nativeShadow){// When in native Shadow DOM, re-add styling to rendered content using
// the style ShadyCSS produced.
var d=t.element.content.querySelector("style");e.insertBefore(d.cloneNode(!0),e.firstChild)}else{t.element.content.insertBefore(s,t.element.content.firstChild);var p=new Set;p.add(s),o(t,p)}},te=function(e,t,r){var a=r.scopeName,o=W.has(t),n=t instanceof ShadowRoot&&Y&&e instanceof E,m=n&&!X.has(a),i=m?document.createDocumentFragment():t;// When performing first scope render,
// (1) We've rendered into a fragment so that there's a chance to
// `prepareTemplateStyles` before sub-elements hit the DOM
// (which might cause them to render based on a common pattern of
// rendering in a custom element's `connectedCallback`);
// (2) Scope the template with ShadyCSS one time only for this scope.
// (3) Render the fragment into the container and make sure the
// container knows its `part` is the one we just rendered. This ensures
// DOM will be re-used on subsequent renders.
if(G(e,i,Object.assign({templateFactory:J(a)},r)),m){var s=W.get(i);W.delete(i),s.value instanceof A&&ee(i,s.value.template,a),h(t,t.firstChild),t.appendChild(i),W.set(t,s)}// After elements have hit the DOM, update styling if this is the
// initial render to this container.
// This is needed whenever dynamic changes are made so it would be
// safest to do every render; however, this would regress performance
// so we leave it up to the user to call `ShadyCSSS.styleElement`
// for dynamic changes.
!o&&n&&window.ShadyCSS.styleElement(t.host)};window.JSCompiler_renameProperty=function(e){return e};var re={toAttribute:function r(e,t){return t===Boolean?e?"":null:t===Object||t===Array?null==e?e:JSON.stringify(e):e},fromAttribute:function r(e,t){return t===Boolean?null!==e:t===Number?null===e?null:+e:t===Object||t===Array?JSON.parse(e):e}},ae=function(e,t){// This ensures (old==NaN, value==NaN) always returns false
return t!==e&&(t===t||e===e)},oe={attribute:!0,type:String,converter:re,reflect:!1,hasChanged:ae},ne=Promise.resolve(!0),me=1,ie=4,se=8,le=16,de=32,pe=/*#__PURE__*/function(e){function t(){var e;return _classCallCheck(this,t),e=_possibleConstructorReturn(this,_getPrototypeOf(t).call(this)),e._updateState=0,e._instanceProperties=void 0,e._updatePromise=ne,e._hasConnectedResolver=void 0,e._changedProperties=new Map,e._reflectingProperties=void 0,e.initialize(),e}/**
	     * Returns a list of attributes corresponding to the registered properties.
	     * @nocollapse
	     */return _inherits(t,e),_createClass(t,[{key:"initialize",/**
	     * Performs element initialization. By default captures any pre-set values for
	     * registered properties.
	     */value:function e(){this._saveInstanceProperties()}/**
	     * Fixes any properties set on the instance before upgrade time.
	     * Otherwise these would shadow the accessor and break these properties.
	     * The properties are stored in a Map which is played back after the
	     * constructor runs. Note, on very old versions of Safari (<=9) or Chrome
	     * (<=41), properties created for native platform properties like (`id` or
	     * `name`) may not have default values set in the element constructor. On
	     * these browsers native properties appear on instances and therefore their
	     * default value will overwrite any element default (e.g. if the element sets
	     * this.id = 'id' in the constructor, the 'id' will become '' since this is
	     * the native platform default).
	     */},{key:"_saveInstanceProperties",value:function t(){var e=this;this.constructor._classProperties.forEach(function(t,r){if(e.hasOwnProperty(r)){var a=e[r];delete e[r],e._instanceProperties||(e._instanceProperties=new Map),e._instanceProperties.set(r,a)}})}/**
	     * Applies previously saved instance properties.
	     */},{key:"_applyInstanceProperties",value:function t(){var e=this;this._instanceProperties.forEach(function(t,r){return e[r]=t}),this._instanceProperties=void 0}},{key:"connectedCallback",value:function e(){this._updateState|=de,this._hasConnectedResolver?(this._hasConnectedResolver(),this._hasConnectedResolver=void 0):this.requestUpdate()}/**
	     * Allows for `super.disconnectedCallback()` in extensions while
	     * reserving the possibility of making non-breaking feature additions
	     * when disconnecting at some point in the future.
	     */},{key:"disconnectedCallback",value:function e(){}/**
	     * Synchronizes property values when attributes change.
	     */},{key:"attributeChangedCallback",value:function a(e,t,r){t!==r&&this._attributeToProperty(e,r)}},{key:"_propertyToAttribute",value:function n(e,t){var r=2<arguments.length&&void 0!==arguments[2]?arguments[2]:oe,a=this.constructor,o=a._attributeNameForProperty(e,r);if(void 0!==o){var m=a._propertyValueToAttribute(t,r);// an undefined value does not change the attribute.
if(void 0===m)return;// Track if the property is being reflected to avoid
// setting the property again via `attributeChangedCallback`. Note:
// 1. this takes advantage of the fact that the callback is synchronous.
// 2. will behave incorrectly if multiple attributes are in the reaction
// stack at time of calling. However, since we process attributes
// in `update` this should not be possible (or an extreme corner case
// that we'd like to discover).
// mark state reflecting
this._updateState|=se,null==m?this.removeAttribute(o):this.setAttribute(o,m),this._updateState&=~se}}},{key:"_attributeToProperty",value:function o(e,t){// Use tracking info to avoid deserializing attribute value if it was
// just set from a property setter.
if(!(this._updateState&se)){var r=this.constructor,a=r._attributeToPropertyMap.get(e);if(void 0!==a){var n=r._classProperties.get(a)||oe;// mark state reflecting
this._updateState|=le,this[a]=// tslint:disable-next-line:no-any
r._propertyValueFromAttribute(t,n),this._updateState&=~le}}}/**
	     * Requests an update which is processed asynchronously. This should
	     * be called when an element should update based on some state not triggered
	     * by setting a property. In this case, pass no arguments. It should also be
	     * called when manually implementing a property setter. In this case, pass the
	     * property `name` and `oldValue` to ensure that any configured property
	     * options are honored. Returns the `updateComplete` Promise which is resolved
	     * when the update completes.
	     *
	     * @param name {PropertyKey} (optional) name of requesting property
	     * @param oldValue {any} (optional) old value of requesting property
	     * @returns {Promise} A Promise that is resolved when the update completes.
	     */},{key:"requestUpdate",value:function n(e,t){var r=!0;// if we have a property key, perform property update steps.
if(void 0!==e&&!this._changedProperties.has(e)){var a=this.constructor,o=a._classProperties.get(e)||oe;a._valueHasChanged(this[e],t,o.hasChanged)?(this._changedProperties.set(e,t),!0===o.reflect&&!(this._updateState&le)&&(void 0===this._reflectingProperties&&(this._reflectingProperties=new Map),this._reflectingProperties.set(e,o))):r=!1}return!this._hasRequestedUpdate&&r&&this._enqueueUpdate(),this.updateComplete}/**
	     * Sets up the element to asynchronously update.
	     */},{key:"_enqueueUpdate",value:function(){var e=_asyncToGenerator(/*#__PURE__*/regeneratorRuntime.mark(function e(){var t,r,a,o=this;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return this._updateState|=ie,r=this._updatePromise,this._updatePromise=new Promise(function(e){return t=e}),e.next=5,r;case 5:if(this._hasConnected){e.next=8;break}return e.next=8,new Promise(function(e){return o._hasConnectedResolver=e});case 8:if(a=this.performUpdate(),null==a||"function"!=typeof a.then){e.next=12;break}return e.next=12,a;case 12:t(!this._hasRequestedUpdate);case 13:case"end":return e.stop();}},e,this)}));return function t(){return e.apply(this,arguments)}}()},{key:"performUpdate",/**
	     * Performs an element update.
	     *
	     * You can override this method to change the timing of updates. For instance,
	     * to schedule updates to occur just before the next frame:
	     *
	     * ```
	     * protected async performUpdate(): Promise<unknown> {
	     *   await new Promise((resolve) => requestAnimationFrame(() => resolve()));
	     *   super.performUpdate();
	     * }
	     * ```
	     */value:function e(){if(this._instanceProperties&&this._applyInstanceProperties(),this.shouldUpdate(this._changedProperties)){var t=this._changedProperties;this.update(t),this._markUpdated(),this._updateState&me||(this._updateState|=me,this.firstUpdated(t)),this.updated(t)}else this._markUpdated()}},{key:"_markUpdated",value:function e(){this._changedProperties=new Map,this._updateState&=~ie}/**
	     * Returns a Promise that resolves when the element has completed updating.
	     * The Promise value is a boolean that is `true` if the element completed the
	     * update without triggering another update. The Promise result is `false` if
	     * a property was set inside `updated()`. This getter can be implemented to
	     * await additional state. For example, it is sometimes useful to await a
	     * rendered element before fulfilling this Promise. To do this, first await
	     * `super.updateComplete` then any subsequent state.
	     *
	     * @returns {Promise} The Promise returns a boolean that indicates if the
	     * update resolved without triggering another update.
	     */},{key:"shouldUpdate",/**
	     * Controls whether or not `update` should be called when the element requests
	     * an update. By default, this method always returns `true`, but this can be
	     * customized to control when to update.
	     *
	     * * @param _changedProperties Map of changed properties with old values
	     */value:function e(){return!0}/**
	     * Updates the element. This method reflects property values to attributes.
	     * It can be overridden to render and keep updated element DOM.
	     * Setting properties inside this method will *not* trigger
	     * another update.
	     *
	     * * @param _changedProperties Map of changed properties with old values
	     */},{key:"update",value:function t(){var e=this;void 0!==this._reflectingProperties&&0<this._reflectingProperties.size&&(this._reflectingProperties.forEach(function(t,r){return e._propertyToAttribute(r,e[r],t)}),this._reflectingProperties=void 0)}/**
	     * Invoked whenever the element is updated. Implement to perform
	     * post-updating tasks via DOM APIs, for example, focusing an element.
	     *
	     * Setting properties inside this method will trigger the element to update
	     * again after this update cycle completes.
	     *
	     * * @param _changedProperties Map of changed properties with old values
	     */},{key:"updated",value:function e(){}/**
	     * Invoked when the element is first updated. Implement to perform one time
	     * work on the element after update.
	     *
	     * Setting properties inside this method will trigger the element to update
	     * again after this update cycle completes.
	     *
	     * * @param _changedProperties Map of changed properties with old values
	     */},{key:"firstUpdated",value:function e(){}},{key:"_hasConnected",get:function e(){return this._updateState&de}},{key:"_hasRequestedUpdate",get:function e(){return this._updateState&ie}},{key:"hasUpdated",get:function e(){return this._updateState&me}},{key:"updateComplete",get:function e(){return this._updatePromise}}],[{key:"_ensureClassProperties",/**
	     * Ensures the private `_classProperties` property metadata is created.
	     * In addition to `finalize` this is also called in `createProperty` to
	     * ensure the `@property` decorator can add property metadata.
	     */ /** @nocollapse */value:function t(){var e=this;// ensure private storage for property declarations.
if(!this.hasOwnProperty(JSCompiler_renameProperty("_classProperties",this))){this._classProperties=new Map;// NOTE: Workaround IE11 not supporting Map constructor argument.
var r=Object.getPrototypeOf(this)._classProperties;void 0!==r&&r.forEach(function(t,r){return e._classProperties.set(r,t)})}}/**
	     * Creates a property accessor on the element prototype if one does not exist.
	     * The property setter calls the property's `hasChanged` property option
	     * or uses a strict identity check to determine whether or not to request
	     * an update.
	     * @nocollapse
	     */},{key:"createProperty",value:function a(e){var t=1<arguments.length&&void 0!==arguments[1]?arguments[1]:oe;// Do not generate an accessor if the prototype already has one, since
// it would be lost otherwise and that would never be the user's intention;
// Instead, we expect users to call `requestUpdate` themselves from
// user-defined accessors. Note that if the super has an accessor we will
// still overwrite it
if(this._ensureClassProperties(),this._classProperties.set(e,t),!(t.noAccessor||this.prototype.hasOwnProperty(e))){var r="symbol"===_typeof(e)?Symbol():"__".concat(e);Object.defineProperty(this.prototype,e,{// tslint:disable-next-line:no-any no symbol in index
get:function e(){// tslint:disable-next-line:no-any no symbol in index
return this[r]},set:function o(t){// tslint:disable-next-line:no-any no symbol in index
var a=this[e];// tslint:disable-next-line:no-any no symbol in index
this[r]=t,this.requestUpdate(e,a)},configurable:!0,enumerable:!0})}}/**
	     * Creates property accessors for registered properties and ensures
	     * any superclasses are also finalized.
	     * @nocollapse
	     */},{key:"finalize",value:function l(){if(!(this.hasOwnProperty(JSCompiler_renameProperty("finalized",this))&&this.finalized)){// finalize any superclasses
var e=Object.getPrototypeOf(this);// make any properties
// Note, only process "own" properties since this element will inherit
// any properties defined on the superClass, and finalization ensures
// the entire prototype chain is finalized.
if("function"==typeof e.finalize&&e.finalize(),this.finalized=!0,this._ensureClassProperties(),this._attributeToPropertyMap=new Map,this.hasOwnProperty(JSCompiler_renameProperty("properties",this))){var t=this.properties,r=[].concat(_toConsumableArray(Object.getOwnPropertyNames(t)),_toConsumableArray("function"==typeof Object.getOwnPropertySymbols?Object.getOwnPropertySymbols(t):[])),a=!0,o=!1,n=void 0;// support symbols in properties (IE11 does not support this)
try{// This for/of is ok because propKeys is an array
for(var m,i,s=r[Symbol.iterator]();!(a=(m=s.next()).done);a=!0)// note, use of `any` is due to TypeSript lack of support for symbol in
// index types
// tslint:disable-next-line:no-any no symbol in index
i=m.value,this.createProperty(i,t[i])}catch(e){o=!0,n=e}finally{try{a||null==s.return||s.return()}finally{if(o)throw n}}}}}/**
	     * Returns the property name for the given attribute `name`.
	     * @nocollapse
	     */},{key:"_attributeNameForProperty",value:function a(e,t){var r=t.attribute;return!1===r?void 0:"string"==typeof r?r:"string"==typeof e?e.toLowerCase():void 0}/**
	     * Returns true if a property should request an update.
	     * Called when a property value is set and uses the `hasChanged`
	     * option for the property if present or a strict identity check.
	     * @nocollapse
	     */},{key:"_valueHasChanged",value:function a(e,t){var r=2<arguments.length&&void 0!==arguments[2]?arguments[2]:ae;return r(e,t)}/**
	     * Returns the property value for the given attribute value.
	     * Called via the `attributeChangedCallback` and uses the property's
	     * `converter` or `converter.fromAttribute` property option.
	     * @nocollapse
	     */},{key:"_propertyValueFromAttribute",value:function n(e,t){var r=t.type,a=t.converter||re,o="function"==typeof a?a:a.fromAttribute;return o?o(e,r):e}/**
	     * Returns the attribute value for the given property value. If this
	     * returns undefined, the property will *not* be reflected to an attribute.
	     * If this returns null, the attribute will be removed, otherwise the
	     * attribute will be set to the value.
	     * This uses the property's `reflect` and `type.toAttribute` property options.
	     * @nocollapse
	     */},{key:"_propertyValueToAttribute",value:function n(e,t){if(void 0!==t.reflect){var r=t.type,a=t.converter,o=a&&a.toAttribute||re.toAttribute;return o(e,r)}}},{key:"observedAttributes",get:function r(){var e=this;this.finalize();var t=[];// Use forEach so this works even if for/of loops are compiled to for loops
// expecting arrays
return this._classProperties.forEach(function(r,a){var o=e._attributeNameForProperty(a,r);void 0!==o&&(e._attributeToPropertyMap.set(o,a),t.push(o))}),t}}]),t}(_wrapNativeSuper(HTMLElement));/**
	 * Change function that returns true if `value` is different from `oldValue`.
	 * This method is used as the default for a property's `hasChanged` function.
	 */pe.finalized=!0;/**
	 * @license
	 * Copyright (c) 2017 The Polymer Project Authors. All rights reserved.
	 * This code may only be used under the BSD style license found at
	 * http://polymer.github.io/LICENSE.txt
	 * The complete set of authors may be found at
	 * http://polymer.github.io/AUTHORS.txt
	 * The complete set of contributors may be found at
	 * http://polymer.github.io/CONTRIBUTORS.txt
	 * Code distributed by Google as part of the polymer project is also
	 * subject to an additional IP rights grant found at
	 * http://polymer.github.io/PATENTS.txt
	 */var ce=function(e,t){// When decorating an accessor, pass it through and add property metadata.
// Note, the `hasOwnProperty` check in `createProperty` ensures we don't
// stomp over the user's accessor.
return"method"===t.kind&&t.descriptor&&!("value"in t.descriptor)?Object.assign({},t,{finisher:function a(r){r.createProperty(t.key,e)}}):{kind:"field",key:Symbol(),placement:"own",descriptor:{},// When @babel/plugin-proposal-decorators implements initializers,
// do this instead of the initializer below. See:
// https://github.com/babel/babel/issues/9260 extras: [
//   {
//     kind: 'initializer',
//     placement: 'own',
//     initializer: descriptor.initializer,
//   }
// ],
// tslint:disable-next-line:no-any decorator
initializer:function e(){"function"==typeof t.initializer&&(this[t.key]=t.initializer.call(this))},finisher:function a(r){r.createProperty(t.key,e)}}},ge=function(e,t,r){t.constructor.createProperty(r,e)},ue="adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ye=Symbol(),be=/*#__PURE__*/function(){function e(t,r){if(_classCallCheck(this,e),r!==ye)throw new Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t}// Note, this is a getter so that it's lazy. In practice, this means
// stylesheets are not created until the first element instance is made.
return _createClass(e,[{key:"toString",value:function e(){return this.cssText}},{key:"styleSheet",get:function e(){return void 0===this._styleSheet&&(ue?(this._styleSheet=new CSSStyleSheet,this._styleSheet.replaceSync(this.cssText)):this._styleSheet=null),this._styleSheet}}]),e}(),he=function(e){if(e instanceof be)return e.cssText;throw new Error("Value passed to 'css' function must be a 'css' function result: ".concat(e,". Use 'unsafeCSS' to pass non-literal values, but\n            take care to ensure page security."))},ve=function(e){for(var t=arguments.length,r=Array(1<t?t-1:0),a=1;a<t;a++)r[a-1]=arguments[a];var o=r.reduce(function(t,r,a){return t+he(r)+e[a+1]},e[0]);return new be(o,ye)};(window.litElementVersions||(window.litElementVersions=[])).push("2.0.1");var _e=function(e){return e.flat?e.flat(1/0):s(e)},fe=/*#__PURE__*/function(e){function t(){return _classCallCheck(this,t),_possibleConstructorReturn(this,_getPrototypeOf(t).apply(this,arguments))}return _inherits(t,e),_createClass(t,[{key:"initialize",/**
	     * Performs element initialization. By default this calls `createRenderRoot`
	     * to create the element `renderRoot` node and captures any pre-set values for
	     * registered properties.
	     */value:function e(){_get(_getPrototypeOf(t.prototype),"initialize",this).call(this),this.renderRoot=this.createRenderRoot(),window.ShadowRoot&&this.renderRoot instanceof window.ShadowRoot&&this.adoptStyles()}/**
	     * Returns the node into which the element should render and by default
	     * creates and returns an open shadowRoot. Implement to customize where the
	     * element's DOM is rendered. For example, to render into the element's
	     * childNodes, return `this`.
	     * @returns {Element|DocumentFragment} Returns a node into which to render.
	     */},{key:"createRenderRoot",value:function e(){return this.attachShadow({mode:"open"})}/**
	     * Applies styling to the element shadowRoot using the `static get styles`
	     * property. Styling will apply using `shadowRoot.adoptedStyleSheets` where
	     * available and will fallback otherwise. When Shadow DOM is polyfilled,
	     * ShadyCSS scopes styles and adds them to the document. When Shadow DOM
	     * is available but `adoptedStyleSheets` is not, styles are appended to the
	     * end of the `shadowRoot` to [mimic spec
	     * behavior](https://wicg.github.io/construct-stylesheets/#using-constructed-stylesheets).
	     */},{key:"adoptStyles",value:function t(){var e=this.constructor._styles;0===e.length||(void 0===window.ShadyCSS||window.ShadyCSS.nativeShadow?ue?this.renderRoot.adoptedStyleSheets=e.map(function(e){return e.styleSheet}):this._needsShimAdoptedStyleSheets=!0:window.ShadyCSS.ScopingShim.prepareAdoptedCssText(e.map(function(e){return e.cssText}),this.localName))}},{key:"connectedCallback",value:function e(){_get(_getPrototypeOf(t.prototype),"connectedCallback",this).call(this),this.hasUpdated&&void 0!==window.ShadyCSS&&window.ShadyCSS.styleElement(this)}/**
	     * Updates the element. This method reflects property values to attributes
	     * and calls `render` to render DOM via lit-html. Setting properties inside
	     * this method will *not* trigger another update.
	     * * @param _changedProperties Map of changed properties with old values
	     */},{key:"update",value:function o(e){var r=this;_get(_getPrototypeOf(t.prototype),"update",this).call(this,e);var a=this.render();a instanceof E&&this.constructor.render(a,this.renderRoot,{scopeName:this.localName,eventContext:this}),this._needsShimAdoptedStyleSheets&&(this._needsShimAdoptedStyleSheets=!1,this.constructor._styles.forEach(function(e){var t=document.createElement("style");t.textContent=e.cssText,r.renderRoot.appendChild(t)}))}/**
	     * Invoked on each update to perform rendering tasks. This method must return
	     * a lit-html TemplateResult. Setting properties inside this method will *not*
	     * trigger the element to update.
	     */},{key:"render",value:function(){}}],[{key:"finalize",/** @nocollapse */value:function e(){_get(_getPrototypeOf(t),"finalize",this).call(this),this._styles=this.hasOwnProperty(JSCompiler_renameProperty("styles",this))?this._getUniqueStyles():this._styles||[]}/** @nocollapse */},{key:"_getUniqueStyles",value:function o(){// Take care not to call `this.styles` multiple times since this generates
// new CSSResults each time.
// TODO(sorvell): Since we do not cache CSSResults by input, any
// shared styles will generate new stylesheet objects, which is wasteful.
// This should be addressed when a browser ships constructable
// stylesheets.
var e=this.styles,t=[];if(Array.isArray(e)){var r=_e(e),a=r.reduceRight(function(e,t){// on IE set.add does not return the set.
return e.add(t),e},new Set);// As a performance optimization to avoid duplicated styling that can
// occur especially when composing via subclassing, de-duplicate styles
// preserving the last item in the list. The last item is kept to
// try to preserve cascade order with the assumption that it's most
// important that last added styles override previous styles.
a.forEach(function(e){return t.unshift(e)})}else e&&t.push(e);return t}}]),t}(pe);fe.finalized=!0,fe.render=te;var xe,ke=/** @class */function(t){function a(){return null!==t&&t.apply(this,arguments)||this}return e(a,t),Object.defineProperty(a,"styles",{get:function e(){return[ve(xe||(xe=r(["\n        :host {\n          display: block;\n        }\n        :host[disabled] {\n          pointer-events: none;\n        }\n        :host[readonly] {\n          pointer-events: none;\n          user-select: none;\n        }\n      "],["\n        :host {\n          display: block;\n        }\n        :host[disabled] {\n          pointer-events: none;\n        }\n        :host[readonly] {\n          pointer-events: none;\n          user-select: none;\n        }\n      "])))]},enumerable:!0,configurable:!0}),a.prototype.platform=function(){return["web","mobile"]},a.prototype.isPlatform=function(e){return-1<this.platform().indexOf(e)},a}(fe),Se=/** @class */function(a){function o(){var e=a.call(this)||this;return e._handleResize=function(){setTimeout(function(){e._forceUpdate()},50)},e._forceUpdate=function(){e.chartProvider&&e.chartProvider.update&&(e.chartProvider.update({columns:e._columns,rows:e._rows,options:e.options}),e.chartProvider.resize())},e._getAxes=function(e,t){var r=Object.assign({},{display:!0,drawBorder:!0,drawOnChartArea:!0,drawTicks:!0,offsetGridLines:"x"===t,tickMarkLength:10});if(e){"string"==typeof e.label&&(r.scaleLabel={display:!!e.label,labelString:e.label});var a=Object.assign({},e);delete a.label,r.gridLines={borderDash:[a.dashWidth||0,isNaN(a.dashOffset)?a.dashWidth||0:a.dashOffset],lineWidth:"number"==typeof a.lineWidth?a.lineWidth:1,color:"string"==typeof a.color?a.color:"rgba(0, 0, 0, 0.1)"}}return r.ticks={beginAtZero:!0},r},window.addEventListener("resize",e._handleResize),document.addEventListener("resize",e._handleResize),document.dispatchEvent(new Event("click",{bubbles:!0})),e}return e(o,a),o.prototype.supportTypes=function(){return this.chartProvider?this.chartProvider.supportTypes:{}},o.prototype.getInspector=function(){if(this.chartProvider)return this.chartProvider.getInspector(this.type)},o.prototype._getConfig=function(){var e=Object.keys(this.supportTypes());e.includes(this.type)||(this.type=e[0]);var t={type:this.type,dataTable:{columns:this._columns,rows:this._rows,options:this.options},options:{title:{display:!!this.titleOptions.text,text:this.titleOptions.text,position:this.titleOptions.position}},responsiveAnimationDuration:0,animation:{duration:0}};if(!["radar","pie","doughnut","polarArea","halfDoughnut"].includes(this.type)){var r={},a=Object.assign({},t);if(this.xAxis){var o=[],n=this._getAxes(this.xAxis,"x");o.push(n),r.xAxes=o}var m=[],i=this._getAxes(this.yAxis,"y");return m.push(i),r.yAxes=m,Object.assign(a.options,{scales:r}),a}return t},o.prototype._configUpdate=function(e){e&&this.chartProvider&&this.chartProvider.updateConfig(e)},o.prototype._cleanRender=function(){this.chartProvider.destroy(),this._renderChart()},o.prototype._updateData=function(e){var t="object"===_typeof(e)?e:JSON.parse(e);if(t=l(t),t&&t.category_ instanceof Array){var r=Object.keys(t),a=r.filter(function(e){return"category_"!==e}),o=["category_"].concat(a);this._columns=o,("pie"===this.type||"doughnut"===this.type||"polarArea"===this.type||"halfDoughnut"===this.type)&&(this._columns=o.slice(0,2),o=o.slice(0,2)),this._rows=t.category_.map(function(e,r){return[e].concat(o.filter(function(e){return"category_"!==e}).map(function(e){return t[e][r]}))})}this._forceUpdate()},o.prototype._updateDataFromMfd=function(e){var t="object"===_typeof(e)?e:JSON.parse(e),r=d(t);0<r.length&&(this.options=r),this._updateData(e)},o.prototype.__handle__=function(){var e=this;return{provider:function a(t,r){e.provider=r,e._forceUpdate()},series:function a(t,r){e._updateData(r)},type:function o(t,r){if(e.type=r,e.series){var a=e.__handle__().series;"function"==typeof a&&a(t,e.series)}e.chartProvider&&(e._configUpdate({type:r}),e._cleanRender())},colors:function a(t,r){r&&setTimeout(function(){e._configUpdate({colors:JSON.parse(r)}),e._forceUpdate()},23)},"x-axis":function o(t,r){var a=JSON.parse(r)||{};e.xAxis=a,setTimeout(function(){e.chartProvider.axis({x:a},e.type),e._forceUpdate()},23)},"y-axis":function o(t,r){var a=JSON.parse(r)||{};e.yAxis=a,setTimeout(function(){e.chartProvider.axis({y:a},e.type),e._forceUpdate()},23)},"title-options":function o(t,r){var a=JSON.parse(r);"object"===_typeof(a)&&(e.titleOptions=a,e.chartProvider&&setTimeout(function(){e.chartProvider.changeTitle(a),e._forceUpdate()},23))},options:function o(t,r){var a=JSON.parse(r)||[];e.options=a,e._forceUpdate()},"pg-store":function a(t,r){e.pgStore=r}}},o.prototype.attributeChangedCallback=function(e,t,r){var a=this.__handle__()[e];"series"===e&&(this.series=JSON.parse(r)),"function"==typeof a&&a(t,r)},o.prototype.render=function(){return H(we||(we=r(["\n      <style>\n        :host {\n          display: block;\n          margin: auto;\n        }\n        :host([hidden]) {\n          display: none;\n        }\n        div#Container {\n          position: relative;\n        }\n        canvas#Canvas {\n          width: 100%;\n          height: 100%;\n        }\n        .loading-contain{\n          width: 100%;\n          height: 100%;\n          position: absolute;\n        }\n        .loading {\n          width: 100%;\n          height: 100%;\n          text-align: center;\n          position: absolute;\n          z-index: 2;\n          background-color: #999999;\n          opacity: 0.4;\n        }\n        .loader {\n          margin: auto;\n          margin-top : 25%;\n          font-size: 8px;\n          width: 1em;\n          height: 1em;\n          border-radius: 50%;\n          text-indent: -9999em;\n          -webkit-animation: load5 1.1s infinite ease;\n          animation: load5 1.1s infinite ease;\n          -webkit-transform: translateZ(0);\n          -ms-transform: translateZ(0);\n          transform: translateZ(0);\n        }\n        @-webkit-keyframes load5 {\n          0%,\n          100% {\n            box-shadow: 0em -2.6em 0em 0em #000000, 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.5), -1.8em -1.8em 0 0em rgba(0,0,0, 0.7);\n          }\n          12.5% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.7), 1.8em -1.8em 0 0em #000000, 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.5);\n          }\n          25% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.5), 1.8em -1.8em 0 0em rgba(0,0,0, 0.7), 2.5em 0em 0 0em #000000, 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          37.5% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.5), 2.5em 0em 0 0em rgba(0,0,0, 0.7), 1.75em 1.75em 0 0em #000000, 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          50% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.5), 1.75em 1.75em 0 0em rgba(0,0,0, 0.7), 0em 2.5em 0 0em #000000, -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          62.5% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.5), 0em 2.5em 0 0em rgba(0,0,0, 0.7), -1.8em 1.8em 0 0em #000000, -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          75% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.5), -1.8em 1.8em 0 0em rgba(0,0,0, 0.7), -2.6em 0em 0 0em #000000, -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          87.5% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.5), -2.6em 0em 0 0em rgba(0,0,0, 0.7), -1.8em -1.8em 0 0em #000000;\n          }\n        }\n        @keyframes load5 {\n          0%,\n          100% {\n            box-shadow: 0em -2.6em 0em 0em #000000, 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.5), -1.8em -1.8em 0 0em rgba(0,0,0, 0.7);\n          }\n          12.5% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.7), 1.8em -1.8em 0 0em #000000, 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.5);\n          }\n          25% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.5), 1.8em -1.8em 0 0em rgba(0,0,0, 0.7), 2.5em 0em 0 0em #000000, 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          37.5% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.5), 2.5em 0em 0 0em rgba(0,0,0, 0.7), 1.75em 1.75em 0 0em #000000, 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          50% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.5), 1.75em 1.75em 0 0em rgba(0,0,0, 0.7), 0em 2.5em 0 0em #000000, -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          62.5% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.5), 0em 2.5em 0 0em rgba(0,0,0, 0.7), -1.8em 1.8em 0 0em #000000, -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          75% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.5), -1.8em 1.8em 0 0em rgba(0,0,0, 0.7), -2.6em 0em 0 0em #000000, -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          87.5% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.5), -2.6em 0em 0 0em rgba(0,0,0, 0.7), -1.8em -1.8em 0 0em #000000;\n          }\n        }\n        }\n      </style>\n      <div id=\"Container\">\n        ","\n        <canvas id=\"Canvas\" on-click=\"(_checkSelected)\"></canvas>\n      </div>\n    "],["\n      <style>\n        :host {\n          display: block;\n          margin: auto;\n        }\n        :host([hidden]) {\n          display: none;\n        }\n        div#Container {\n          position: relative;\n        }\n        canvas#Canvas {\n          width: 100%;\n          height: 100%;\n        }\n        .loading-contain{\n          width: 100%;\n          height: 100%;\n          position: absolute;\n        }\n        .loading {\n          width: 100%;\n          height: 100%;\n          text-align: center;\n          position: absolute;\n          z-index: 2;\n          background-color: #999999;\n          opacity: 0.4;\n        }\n        .loader {\n          margin: auto;\n          margin-top : 25%;\n          font-size: 8px;\n          width: 1em;\n          height: 1em;\n          border-radius: 50%;\n          text-indent: -9999em;\n          -webkit-animation: load5 1.1s infinite ease;\n          animation: load5 1.1s infinite ease;\n          -webkit-transform: translateZ(0);\n          -ms-transform: translateZ(0);\n          transform: translateZ(0);\n        }\n        @-webkit-keyframes load5 {\n          0%,\n          100% {\n            box-shadow: 0em -2.6em 0em 0em #000000, 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.5), -1.8em -1.8em 0 0em rgba(0,0,0, 0.7);\n          }\n          12.5% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.7), 1.8em -1.8em 0 0em #000000, 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.5);\n          }\n          25% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.5), 1.8em -1.8em 0 0em rgba(0,0,0, 0.7), 2.5em 0em 0 0em #000000, 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          37.5% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.5), 2.5em 0em 0 0em rgba(0,0,0, 0.7), 1.75em 1.75em 0 0em #000000, 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          50% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.5), 1.75em 1.75em 0 0em rgba(0,0,0, 0.7), 0em 2.5em 0 0em #000000, -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          62.5% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.5), 0em 2.5em 0 0em rgba(0,0,0, 0.7), -1.8em 1.8em 0 0em #000000, -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          75% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.5), -1.8em 1.8em 0 0em rgba(0,0,0, 0.7), -2.6em 0em 0 0em #000000, -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          87.5% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.5), -2.6em 0em 0 0em rgba(0,0,0, 0.7), -1.8em -1.8em 0 0em #000000;\n          }\n        }\n        @keyframes load5 {\n          0%,\n          100% {\n            box-shadow: 0em -2.6em 0em 0em #000000, 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.5), -1.8em -1.8em 0 0em rgba(0,0,0, 0.7);\n          }\n          12.5% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.7), 1.8em -1.8em 0 0em #000000, 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.5);\n          }\n          25% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.5), 1.8em -1.8em 0 0em rgba(0,0,0, 0.7), 2.5em 0em 0 0em #000000, 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          37.5% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.5), 2.5em 0em 0 0em rgba(0,0,0, 0.7), 1.75em 1.75em 0 0em #000000, 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          50% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.5), 1.75em 1.75em 0 0em rgba(0,0,0, 0.7), 0em 2.5em 0 0em #000000, -1.8em 1.8em 0 0em rgba(0,0,0, 0.2), -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          62.5% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.5), 0em 2.5em 0 0em rgba(0,0,0, 0.7), -1.8em 1.8em 0 0em #000000, -2.6em 0em 0 0em rgba(0,0,0, 0.2), -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          75% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.5), -1.8em 1.8em 0 0em rgba(0,0,0, 0.7), -2.6em 0em 0 0em #000000, -1.8em -1.8em 0 0em rgba(0,0,0, 0.2);\n          }\n          87.5% {\n            box-shadow: 0em -2.6em 0em 0em rgba(0,0,0, 0.2), 1.8em -1.8em 0 0em rgba(0,0,0, 0.2), 2.5em 0em 0 0em rgba(0,0,0, 0.2), 1.75em 1.75em 0 0em rgba(0,0,0, 0.2), 0em 2.5em 0 0em rgba(0,0,0, 0.2), -1.8em 1.8em 0 0em rgba(0,0,0, 0.5), -2.6em 0em 0 0em rgba(0,0,0, 0.7), -1.8em -1.8em 0 0em #000000;\n          }\n        }\n        }\n      </style>\n      <div id=\"Container\">\n        ","\n        <canvas id=\"Canvas\" on-click=\"(_checkSelected)\"></canvas>\n      </div>\n    "])),!this.data&&this.pgStore&&"PGD"!==window.__ENV__?H(Pe||(Pe=r(["\n              <div class=\"loading-contain\">\n                <div class=\"loading\"></div>\n                <div class=\"loader\"></div>\n              </div>\n            "],["\n              <div class=\"loading-contain\">\n                <div class=\"loading\"></div>\n                <div class=\"loader\"></div>\n              </div>\n            "]))):"")},o.prototype._renderChart=function(){var e=this._getConfig();this._chart=this.chartProvider.render(this.$,e)},o.prototype.firstUpdated=function(){if(console.log("version:",this.version),this.$={Container:this.renderRoot.querySelector("#Container"),Canvas:this.renderRoot.querySelector("#Canvas")},!this.provider){console.error("Provider can't be empty!");var e=Object.getOwnPropertyNames(c.providers);this.provider=e[0]}var t=c.get(this.provider);return t?"function"==typeof t?void(//@ts-ignore
this.chartProvider=new t,this._renderChart()):void console.error("Chart provider is not a function!"):void console.error("Chart provider not found!")},o.prototype.updated=function(e){var t=this;e.forEach(function(e,r){"data"===r&&t.data!==e&&t._updateDataFromMfd(t.data)})},t([m({type:String,attribute:"pg-store"})],o.prototype,"pgStore",void 0),t([m({type:String})],o.prototype,"version",void 0),t([m({type:String,attribute:"provider"})],o.prototype,"provider",void 0),t([m({type:String,reflect:!0,attribute:"type"})],o.prototype,"type",void 0),t([m({type:Array,reflect:!0,attribute:"colors"})],o.prototype,"colors",void 0),t([m({type:Array,reflect:!0,attribute:"options"})],o.prototype,"options",void 0),t([m({type:Object,reflect:!0,attribute:"title-options"})],o.prototype,"titleOptions",void 0),t([m({type:Object,reflect:!0,attribute:"series"})],o.prototype,"series",void 0),t([m({type:Object,hasChanged:function r(e,t){return e!==t}})],o.prototype,"data",void 0),t([m({type:Object,reflect:!0,attribute:"x-axis"})],o.prototype,"xAxis",void 0),t([m({type:Object,reflect:!0,attribute:"y-axis"})],o.prototype,"yAxis",void 0),o}(ke);customElements.define("pg-chart",Se);var Pe,we})();
//# sourceMappingURL=pgd-custom-element.js.map
