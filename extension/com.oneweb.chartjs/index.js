"use strict";function _typeof(e){return _typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},_typeof(e)}(function(){'use strict';var o=Math.PI,n=Math.round,d=Math.pow,c=Math.max,u=Math.abs,p=Math.min,m=Math.floor,f=Math.ceil;function e(){throw new Error("Dynamic requires are not currently supported by rollup-plugin-commonjs")}function t(e,t){return t={exports:{}},e(t,t.exports),t.exports}var y=t(function(t){(function(e,a){t.exports=a()})(this,function(){function a(){return qt.apply(null,arguments)}// This is done to register the method called with moment()
// without creating circular dependencies.
function o(e){return e instanceof Array||"[object Array]"===Object.prototype.toString.call(e)}function s(e){// IE8 will treat undefined and null as object if it wasn't for
// input != null
return null!=e&&"[object Object]"===Object.prototype.toString.call(e)}function l(e){if(Object.getOwnPropertyNames)return 0===Object.getOwnPropertyNames(e).length;for(var t in e)if(e.hasOwnProperty(t))return!1;return!0}function h(e){return void 0===e}function y(e){return"number"==typeof e||"[object Number]"===Object.prototype.toString.call(e)}function x(e){return e instanceof Date||"[object Date]"===Object.prototype.toString.call(e)}function _(e,t){var a=[],o;for(o=0;o<e.length;++o)a.push(t(e[o],o));return a}function k(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function v(e,t){for(var a in t)k(t,a)&&(e[a]=t[a]);return k(t,"toString")&&(e.toString=t.toString),k(t,"valueOf")&&(e.valueOf=t.valueOf),e}function w(e,t,a,i){return ot(e,t,a,i,!0).utc()}function S(){// We need to deep clone this object.
return{empty:!1,unusedTokens:[],unusedInput:[],overflow:-2,charsLeftOver:0,nullInput:!1,invalidMonth:null,invalidFormat:!1,userInvalidated:!1,iso:!1,parsedDateParts:[],meridiem:null,rfc2822:!1,weekdayMismatch:!1}}function D(e){return null==e._pf&&(e._pf=S()),e._pf}function C(e){if(null==e._isValid){var t=D(e),a=Zt.call(t.parsedDateParts,function(e){return null!=e}),i=!isNaN(e._d.getTime())&&0>t.overflow&&!t.empty&&!t.invalidMonth&&!t.invalidWeekday&&!t.weekdayMismatch&&!t.nullInput&&!t.invalidFormat&&!t.userInvalidated&&(!t.meridiem||t.meridiem&&a);if(e._strict&&(i=i&&0===t.charsLeftOver&&0===t.unusedTokens.length&&void 0===t.bigHour),null==Object.isFrozen||!Object.isFrozen(e))e._isValid=i;else return i}return e._isValid}function T(e){var t=w(NaN);return null==e?D(t).userInvalidated=!0:v(D(t),e),t}// Plugins that add properties should also add the key here (null value),
// so we can properly clone ourselves.
function P(e,t){var a,o,n;if(h(t._isAMomentObject)||(e._isAMomentObject=t._isAMomentObject),h(t._i)||(e._i=t._i),h(t._f)||(e._f=t._f),h(t._l)||(e._l=t._l),h(t._strict)||(e._strict=t._strict),h(t._tzm)||(e._tzm=t._tzm),h(t._isUTC)||(e._isUTC=t._isUTC),h(t._offset)||(e._offset=t._offset),h(t._pf)||(e._pf=D(t)),h(t._locale)||(e._locale=t._locale),0<Xt.length)for(a=0;a<Xt.length;a++)o=Xt[a],n=t[o],h(n)||(e[o]=n);return e}// Moment prototype object
function A(e){P(this,e),this._d=new Date(null==e._d?NaN:e._d.getTime()),this.isValid()||(this._d=new Date(NaN)),!1===Kt&&(Kt=!0,a.updateOffset(this),Kt=!1)}function O(e){return e instanceof A||null!=e&&null!=e._isAMomentObject}function L(e){return 0>e?f(e)||0:m(e)}function R(e){var t=+e,a=0;return 0!=t&&isFinite(t)&&(a=L(t)),a}// compare two arrays, return the number of differences
function F(e,t,a){var o=p(e.length,t.length),n=u(e.length-t.length),s=0,l;for(l=0;l<o;l++)(a&&e[l]!==t[l]||!a&&R(e[l])!==R(t[l]))&&s++;return s+n}function I(e){!1===a.suppressDeprecationWarnings&&"undefined"!=typeof console&&console.warn&&console.warn("Deprecation warning: "+e)}function W(e,t){var o=!0;return v(function(){if(null!=a.deprecationHandler&&a.deprecationHandler(null,e),o){for(var n=[],s=0,l;s<arguments.length;s++){if(l="","object"===_typeof(arguments[s])){for(var d in l+="\n["+s+"] ",arguments[0])l+=d+": "+arguments[0][d]+", ";l=l.slice(0,-2)}else l=arguments[s];n.push(l)}I(e+"\nArguments: "+Array.prototype.slice.call(n).join("")+"\n"+new Error().stack),o=!1}return t.apply(this,arguments)},t)}function Y(e,t){null!=a.deprecationHandler&&a.deprecationHandler(e,t),$t[e]||(I(t),$t[e]=!0)}function z(e){return e instanceof Function||"[object Function]"===Object.prototype.toString.call(e)}function V(e,t){var a=v({},e),i;for(i in t)k(t,i)&&(s(e[i])&&s(t[i])?(a[i]={},v(a[i],e[i]),v(a[i],t[i])):null==t[i]?delete a[i]:a[i]=t[i]);for(i in e)k(e,i)&&!k(t,i)&&s(e[i])&&(// make sure changes to properties don't modify parent config
a[i]=v({},a[i]));return a}function H(e){null!=e&&this.set(e)}function B(e,t){var a=e.toLowerCase();ea[a]=ea[a+"s"]=ea[t]=e}function E(e){return"string"==typeof e?ea[e]||ea[e.toLowerCase()]:void 0}function j(e){var t={},a,i;for(i in e)k(e,i)&&(a=E(i),a&&(t[a]=e[i]));return t}function U(e,t){ta[e]=t}function N(e){var t=[];for(var a in e)t.push({unit:a,priority:ta[a]});return t.sort(function(e,t){return e.priority-t.priority}),t}function G(e,t,a){var i=""+u(e),o=t-i.length;return(0<=e?a?"+":"":"-")+d(10,c(0,o)).toString().substr(1)+i}// token:    'M'
// padded:   ['MM', 2]
// ordinal:  'Mo'
// callback: function () { this.month() + 1 }
function q(e,t,a,i){var o=i;"string"==typeof i&&(o=function(){return this[i]()}),e&&(na[e]=o),t&&(na[t[0]]=function(){return G(o.apply(this,arguments),t[1],t[2])}),a&&(na[a]=function(){return this.localeData().ordinal(o.apply(this,arguments),e)})}function Z(e){return e.match(/\[[\s\S]/)?e.replace(/^\[|\]$/g,""):e.replace(/\\/g,"")}function X(e){var t=e.match(aa),a,o;for(a=0,o=t.length;a<o;a++)t[a]=na[t[a]]?na[t[a]]:Z(t[a]);return function(a){var n="",s;for(s=0;s<o;s++)n+=z(t[s])?t[s].call(a,e):t[s];return n}}// format date using native date object
function K(e,t){return e.isValid()?(t=$(t,e.localeData()),oa[t]=oa[t]||X(t),oa[t](e)):e.localeData().invalidDate()}function $(e,t){function a(e){return t.longDateFormat(e)||e}var o=5;for(ia.lastIndex=0;0<=o&&ia.test(e);)e=e.replace(ia,a),ia.lastIndex=0,o-=1;return e}function J(e,t,a){wa[e]=z(t)?t:function(e){return e&&a?a:t}}function Q(e,t){return k(wa,e)?wa[e](t._strict,t._locale):new RegExp(ee(e))}// Code from http://stackoverflow.com/questions/3561493/is-there-a-regexp-escape-function-in-javascript
function ee(e){return te(e.replace("\\","").replace(/\\(\[)|\\(\])|\[([^\]\[]*)\]|\\(.)/g,function(e,t,a,i,o){return t||a||i||o}))}function te(e){return e.replace(/[-\/\\^$*+?.()|[\]{}]/g,"\\$&")}function ae(e,t){var a=t,o;for("string"==typeof e&&(e=[e]),y(t)&&(a=function(e,a){a[t]=R(e)}),o=0;o<e.length;o++)Sa[e[o]]=a}function ie(e,t){ae(e,function(e,a,i,o){i._w=i._w||{},t(e,i._w,i,o)})}function oe(e,t,a){null!=t&&k(Sa,e)&&Sa[e](t,a._a,a,e)}// HELPERS
function ne(e){return se(e)?366:365}function se(e){return 0==e%4&&0!=e%100||0==e%400}// HOOKS
function re(e,t){return function(i){return null==i?le(this,e):(de(this,e,i),a.updateOffset(this,t),this)}}function le(e,t){return e.isValid()?e._d["get"+(e._isUTC?"UTC":"")+t]():NaN}function de(e,t,a){e.isValid()&&!isNaN(a)&&("FullYear"===t&&se(e.year())&&1===e.month()&&29===e.date()?e._d["set"+(e._isUTC?"UTC":"")+t](a,e.month(),ge(a,e.month())):e._d["set"+(e._isUTC?"UTC":"")+t](a))}// MOMENTS
function ce(e,t){if("object"===_typeof(e)){e=j(e);for(var a=N(e),o=0;o<a.length;o++)this[a[o].unit](e[a[o].unit])}else if(e=E(e),z(this[e]))return this[e](t);return this}function he(e,t){return(e%t+t)%t}function ge(e,t){if(isNaN(e)||isNaN(t))return NaN;var a=he(t,12);return e+=(t-a)/12,1===a?se(e)?29:28:31-a%7%2}// FORMATTING
function ue(e,t,a){var o=e.toLocaleLowerCase(),n,s,l;if(!this._monthsParse)for(this._monthsParse=[],this._longMonthsParse=[],this._shortMonthsParse=[],n=0;12>n;++n)l=w([2e3,n]),this._shortMonthsParse[n]=this.monthsShort(l,"").toLocaleLowerCase(),this._longMonthsParse[n]=this.months(l,"").toLocaleLowerCase();return a?"MMM"===t?(s=La.call(this._shortMonthsParse,o),-1===s?null:s):(s=La.call(this._longMonthsParse,o),-1===s?null:s):"MMM"===t?(s=La.call(this._shortMonthsParse,o),-1!==s)?s:(s=La.call(this._longMonthsParse,o),-1===s?null:s):(s=La.call(this._longMonthsParse,o),-1!==s)?s:(s=La.call(this._shortMonthsParse,o),-1===s?null:s)}// MOMENTS
function pe(e,t){var a;if(!e.isValid())// No op
return e;if("string"==typeof t)if(/^\d+$/.test(t))t=R(t);else// TODO: Another silent failure?
if(t=e.localeData().monthsParse(t),!y(t))return e;return a=p(e.date(),ge(e.year(),t)),e._d["set"+(e._isUTC?"UTC":"")+"Month"](t,a),e}function me(e){return null==e?le(this,"Month"):(pe(this,e),a.updateOffset(this,!0),this)}function fe(){function e(e,t){return t.length-e.length}var t=[],a=[],o=[],n,s;for(n=0;12>n;n++)// make the regex if we don't have it already
s=w([2e3,n]),t.push(this.monthsShort(s,"")),a.push(this.months(s,"")),o.push(this.months(s,"")),o.push(this.monthsShort(s,""));// Sorting makes sure if one month (or abbr) is a prefix of another it
// will match the longer piece.
for(t.sort(e),a.sort(e),o.sort(e),n=0;12>n;n++)t[n]=te(t[n]),a[n]=te(a[n]);for(n=0;24>n;n++)o[n]=te(o[n]);this._monthsRegex=new RegExp("^("+o.join("|")+")","i"),this._monthsShortRegex=this._monthsRegex,this._monthsStrictRegex=new RegExp("^("+a.join("|")+")","i"),this._monthsShortStrictRegex=new RegExp("^("+t.join("|")+")","i")}function ye(e,t,a,i,o,n,s){// can't just apply() to create a date:
// https://stackoverflow.com/q/181348
var l;// the date constructor remaps years 0-99 to 1900-1999
return 100>e&&0<=e?(l=new Date(e+400,t,a,i,o,n,s),isFinite(l.getFullYear())&&l.setFullYear(e)):l=new Date(e,t,a,i,o,n,s),l}function be(e){var t;// the Date.UTC function remaps years 0-99 to 1900-1999
if(100>e&&0<=e){var a=Array.prototype.slice.call(arguments);// preserve leap years using a full 400 year cycle, then reset
a[0]=e+400,t=new Date(Date.UTC.apply(null,a)),isFinite(t.getUTCFullYear())&&t.setUTCFullYear(e)}else t=new Date(Date.UTC.apply(null,arguments));return t}// start-of-first-week - start-of-year
function xe(e,t,a){var// first-week day -- which january is always in the first week (4 for iso, 1 for other)
i=7+t-a,// first-week day local weekday -- which local weekday is fwd
o=(7+be(e,0,i).getUTCDay()-t)%7;return-o+i-1}// https://en.wikipedia.org/wiki/ISO_week_date#Calculating_a_date_given_the_year.2C_week_number_and_weekday
function _e(e,t,a,i,o){var n=xe(e,i,o),s=1+7*(t-1)+(7+a-i)%7+n,l,d;return 0>=s?(l=e-1,d=ne(l)+s):s>ne(e)?(l=e+1,d=s-ne(e)):(l=e,d=s),{year:l,dayOfYear:d}}function ke(e,t,a){var i=xe(e.year(),t,a),o=m((e.dayOfYear()-i-1)/7)+1,n,s;return 1>o?(s=e.year()-1,n=o+ve(s,t,a)):o>ve(e.year(),t,a)?(n=o-ve(e.year(),t,a),s=e.year()+1):(s=e.year(),n=o),{week:n,year:s}}function ve(e,t,a){var i=xe(e,t,a),o=xe(e+1,t,a);return(ne(e)-i+o)/7}// FORMATTING
// HELPERS
function we(e,t){return"string"==typeof e?isNaN(e)?(e=t.weekdaysParse(e),"number"==typeof e?e:null):parseInt(e,10):e}function Se(e,t){return"string"==typeof e?t.weekdaysParse(e)%7||7:isNaN(e)?null:e}// LOCALES
function De(e,t){return e.slice(t,7).concat(e.slice(0,t))}function Ce(e,t,a){var o=e.toLocaleLowerCase(),n,s,l;if(!this._weekdaysParse)for(this._weekdaysParse=[],this._shortWeekdaysParse=[],this._minWeekdaysParse=[],n=0;7>n;++n)l=w([2e3,1]).day(n),this._minWeekdaysParse[n]=this.weekdaysMin(l,"").toLocaleLowerCase(),this._shortWeekdaysParse[n]=this.weekdaysShort(l,"").toLocaleLowerCase(),this._weekdaysParse[n]=this.weekdays(l,"").toLocaleLowerCase();return a?"dddd"===t?(s=La.call(this._weekdaysParse,o),-1===s?null:s):"ddd"===t?(s=La.call(this._shortWeekdaysParse,o),-1===s?null:s):(s=La.call(this._minWeekdaysParse,o),-1===s?null:s):"dddd"===t?(s=La.call(this._weekdaysParse,o),-1!==s)?s:(s=La.call(this._shortWeekdaysParse,o),-1!==s)?s:(s=La.call(this._minWeekdaysParse,o),-1===s?null:s):"ddd"===t?(s=La.call(this._shortWeekdaysParse,o),-1!==s)?s:(s=La.call(this._weekdaysParse,o),-1!==s)?s:(s=La.call(this._minWeekdaysParse,o),-1===s?null:s):(s=La.call(this._minWeekdaysParse,o),-1!==s)?s:(s=La.call(this._weekdaysParse,o),-1!==s)?s:(s=La.call(this._shortWeekdaysParse,o),-1===s?null:s)}function Te(){function e(e,t){return t.length-e.length}var t=[],a=[],o=[],n=[],s,l,d,c,h;for(s=0;7>s;s++)// make the regex if we don't have it already
l=w([2e3,1]).day(s),d=this.weekdaysMin(l,""),c=this.weekdaysShort(l,""),h=this.weekdays(l,""),t.push(d),a.push(c),o.push(h),n.push(d),n.push(c),n.push(h);// Sorting makes sure if one weekday (or abbr) is a prefix of another it
// will match the longer piece.
for(t.sort(e),a.sort(e),o.sort(e),n.sort(e),s=0;7>s;s++)a[s]=te(a[s]),o[s]=te(o[s]),n[s]=te(n[s]);this._weekdaysRegex=new RegExp("^("+n.join("|")+")","i"),this._weekdaysShortRegex=this._weekdaysRegex,this._weekdaysMinRegex=this._weekdaysRegex,this._weekdaysStrictRegex=new RegExp("^("+o.join("|")+")","i"),this._weekdaysShortStrictRegex=new RegExp("^("+a.join("|")+")","i"),this._weekdaysMinStrictRegex=new RegExp("^("+t.join("|")+")","i")}// FORMATTING
function Pe(){return this.hours()%12||12}function Ae(e,t){q(e,0,0,function(){return this.localeData().meridiem(this.hours(),this.minutes(),t)})}// PARSING
function Oe(e,t){return t._meridiemParse}function Me(e){return e?e.toLowerCase().replace("_","-"):e}// pick the locale from the array
// try ['en-au', 'en-gb'] as 'en-au', 'en-gb', 'en', as in move through the list trying each
// substring from most specific to least, but move to the next array item if it's a more specific variant than the current root
function Le(e){for(var t=0,a,o,n,s;t<e.length;){for(s=Me(e[t]).split("-"),a=s.length,o=Me(e[t+1]),o=o?o.split("-"):null;0<a;){if(n=Re(s.slice(0,a).join("-")),n)return n;if(o&&o.length>=a&&F(s,o,!0)>=a-1)//the next array item is better than a shallower substring of this one
break;a--}t++}return Xa}function Re(a){var i=null;// TODO: Find a better way to register and load all the locales in Node
if(!Va[a]&&!0&&t&&t.exports)try{i=Xa._abbr;e("./locale/"+a),Fe(i)}catch(t){}return Va[a]}// This function will load locale and then set the global locale.  If
// no arguments are passed in, it will simply return the current global
// locale key.
function Fe(e,t){var a;return e&&(a=h(t)?We(e):Ie(e,t),a?Xa=a:"undefined"!=typeof console&&console.warn&&console.warn("Locale "+e+" not found. Did you forget to load it?")),Xa._abbr}function Ie(e,t){if(null!==t){var a=za,i;if(t.abbr=e,null!=Va[e])Y("defineLocaleOverride","use moment.updateLocale(localeName, config) to change an existing locale. moment.defineLocale(localeName, config) should only be used for creating a new locale See http://momentjs.com/guides/#/warnings/define-locale/ for more info."),a=Va[e]._config;else if(null!=t.parentLocale)if(null!=Va[t.parentLocale])a=Va[t.parentLocale]._config;else if(i=Re(t.parentLocale),null!=i)a=i._config;else return Ha[t.parentLocale]||(Ha[t.parentLocale]=[]),Ha[t.parentLocale].push({name:e,config:t}),null;return Va[e]=new H(V(a,t)),Ha[e]&&Ha[e].forEach(function(e){Ie(e.name,e.config)}),Fe(e),Va[e]}return delete Va[e],null}// returns locale data
function We(e){var t;if(e&&e._locale&&e._locale._abbr&&(e=e._locale._abbr),!e)return Xa;if(!o(e)){if(t=Re(e),t)return t;e=[e]}return Le(e)}function Ye(){return Jt(Va)}function ze(e){var t=e._a,a;return t&&-2===D(e).overflow&&(a=0>t[1]||11<t[1]?1:1>t[2]||t[2]>ge(t[0],t[1])?2:0>t[3]||24<t[3]||24===t[3]&&(0!==t[4]||0!==t[5]||0!==t[6])?3:0>t[4]||59<t[4]?4:0>t[5]||59<t[5]?5:0>t[6]||999<t[6]?6:-1,D(e)._overflowDayOfYear&&(0>a||2<a)&&(a=2),D(e)._overflowWeeks&&-1===a&&(a=7),D(e)._overflowWeekday&&-1===a&&(a=8),D(e).overflow=a),e}// Pick the first defined of two or three arguments.
function Ve(e,t,a){return null==e?null==t?a:t:e}function He(e){// hooks is actually the exported moment object
var t=new Date(a.now());return e._useUTC?[t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()]:[t.getFullYear(),t.getMonth(),t.getDate()]}// convert an array to a date.
// the array should mirror the parameters below
// note: all values past the year are optional and will default to the lowest possible value.
// [year, month, day , hour, minute, second, millisecond]
function Be(e){var t=[],a,o,n,s,l;if(!e._d){// Default to current date.
// * if no year, month, day of month are given, default to today
// * if day of month is given, default month and year
// * if month is given, default only year
// * if year is given, don't default anything
for(n=He(e),e._w&&null==e._a[2]&&null==e._a[1]&&Ee(e),null!=e._dayOfYear&&(l=Ve(e._a[0],n[0]),(e._dayOfYear>ne(l)||0===e._dayOfYear)&&(D(e)._overflowDayOfYear=!0),o=be(l,0,e._dayOfYear),e._a[1]=o.getUTCMonth(),e._a[2]=o.getUTCDate()),a=0;3>a&&null==e._a[a];++a)e._a[a]=t[a]=n[a];// Zero out whatever was not defaulted, including time
for(;7>a;a++)e._a[a]=t[a]=null==e._a[a]?2===a?1:0:e._a[a];// Check for 24:00:00.000
24===e._a[3]&&0===e._a[4]&&0===e._a[5]&&0===e._a[6]&&(e._nextDay=!0,e._a[3]=0),e._d=(e._useUTC?be:ye).apply(null,t),s=e._useUTC?e._d.getUTCDay():e._d.getDay(),null!=e._tzm&&e._d.setUTCMinutes(e._d.getUTCMinutes()-e._tzm),e._nextDay&&(e._a[3]=24),e._w&&"undefined"!=typeof e._w.d&&e._w.d!==s&&(D(e).weekdayMismatch=!0)}}function Ee(e){var t,a,i,o,n,s,l,d;if(t=e._w,null!=t.GG||null!=t.W||null!=t.E)n=1,s=4,a=Ve(t.GG,e._a[0],ke(nt(),1,4).year),i=Ve(t.W,1),o=Ve(t.E,1),(1>o||7<o)&&(d=!0);else{n=e._locale._week.dow,s=e._locale._week.doy;var c=ke(nt(),n,s);a=Ve(t.gg,e._a[0],c.year),i=Ve(t.w,c.week),null==t.d?null==t.e?o=n:(o=t.e+n,(0>t.e||6<t.e)&&(d=!0)):(o=t.d,(0>o||6<o)&&(d=!0))}1>i||i>ve(a,n,s)?D(e)._overflowWeeks=!0:null==d?(l=_e(a,i,o,n,s),e._a[0]=l.year,e._dayOfYear=l.dayOfYear):D(e)._overflowWeekday=!0}// iso 8601 regex
// 0000-00-00 0000-W00 or 0000-W00-0 + T + 00 or 00:00 or 00:00:00 or 00:00:00.000 + +00:00 or +0000 or +00)
// date from iso format
function je(e){var t=e._i,a=Ba.exec(t)||Ea.exec(t),o,n,s,d,c,h;if(a){for(D(e).iso=!0,o=0,n=Ua.length;o<n;o++)if(Ua[o][1].exec(a[1])){d=Ua[o][0],s=!1!==Ua[o][2];break}if(null==d)return void(e._isValid=!1);if(a[3]){for(o=0,n=Na.length;o<n;o++)if(Na[o][1].exec(a[3])){c=(a[2]||" ")+Na[o][0];break}if(null==c)return void(e._isValid=!1)}if(!s&&null!=c)return void(e._isValid=!1);if(a[4])if(ja.exec(a[4]))h="Z";else return void(e._isValid=!1);e._f=d+(c||"")+(h||""),$e(e)}else e._isValid=!1}// RFC 2822 regex: For details see https://tools.ietf.org/html/rfc2822#section-3.3
function Ue(e,t,a,i,o,n){var s=[Ne(e),Fa.indexOf(t),parseInt(a,10),parseInt(i,10),parseInt(o,10)];return n&&s.push(parseInt(n,10)),s}function Ne(e){var t=parseInt(e,10);return 49>=t?2e3+t:999>=t?1900+t:t}function Ge(e){// Remove comments and folding whitespace and replace multiple-spaces with a single space
return e.replace(/\([^)]*\)|[\n\t]/g," ").replace(/(\s\s+)/g," ").replace(/^\s\s*/,"").replace(/\s\s*$/,"")}function qe(e,t,a){if(e){// TODO: Replace the vanilla JS Date object with an indepentent day-of-week check.
var i=Ia.indexOf(e),o=new Date(t[0],t[1],t[2]).getDay();if(i!==o)return D(a).weekdayMismatch=!0,a._isValid=!1,!1}return!0}function Ze(e,t,a){if(e)return Za[e];if(t)// the only allowed military tz is Z
return 0;var i=parseInt(a,10),o=i%100;return 60*((i-o)/100)+o}// date and time from ref 2822 format
function Xe(e){var t=qa.exec(Ge(e._i));if(t){var a=Ue(t[4],t[3],t[2],t[5],t[6],t[7]);if(!qe(t[1],a,e))return;e._a=a,e._tzm=Ze(t[8],t[9],t[10]),e._d=be.apply(null,e._a),e._d.setUTCMinutes(e._d.getUTCMinutes()-e._tzm),D(e).rfc2822=!0}else e._isValid=!1}// date from iso format or fallback
function Ke(e){var t=Ga.exec(e._i);if(null!==t)return void(e._d=new Date(+t[1]));if(je(e),!1===e._isValid)delete e._isValid;else return;if(Xe(e),!1===e._isValid)delete e._isValid;else return;// Final attempt, use Input Fallback
a.createFromInputFallback(e)}// date from string and format string
function $e(e){// TODO: Move this to another part of the creation flow to prevent circular deps
if(e._f===a.ISO_8601)return void je(e);if(e._f===a.RFC_2822)return void Xe(e);e._a=[],D(e).empty=!0;// This array is used to make a Date, either with `new Date` or `Date.UTC`
var t=""+e._i,o=t.length,n=0,s,l,d,c,h;for(d=$(e._f,e._locale).match(aa)||[],s=0;s<d.length;s++)c=d[s],l=(t.match(Q(c,e))||[])[0],l&&(h=t.substr(0,t.indexOf(l)),0<h.length&&D(e).unusedInput.push(h),t=t.slice(t.indexOf(l)+l.length),n+=l.length),na[c]?(l?D(e).empty=!1:D(e).unusedTokens.push(c),oe(c,l,e)):e._strict&&!l&&D(e).unusedTokens.push(c);// add remaining unparsed input length to the string
D(e).charsLeftOver=o-n,0<t.length&&D(e).unusedInput.push(t),12>=e._a[3]&&!0===D(e).bigHour&&0<e._a[3]&&(D(e).bigHour=void 0),D(e).parsedDateParts=e._a.slice(0),D(e).meridiem=e._meridiem,e._a[3]=Je(e._locale,e._a[3],e._meridiem),Be(e),ze(e)}function Je(e,t,a){var i;return null==a?t:null==e.meridiemHour?null==e.isPM?t:(i=e.isPM(a),i&&12>t&&(t+=12),i||12!==t||(t=0),t):e.meridiemHour(t,a)}// date from string and array of format strings
function Qe(e){var t,a,o,n,s;if(0===e._f.length)return D(e).invalidFormat=!0,void(e._d=new Date(NaN));for(n=0;n<e._f.length;n++)(s=0,t=P({},e),null!=e._useUTC&&(t._useUTC=e._useUTC),t._f=e._f[n],$e(t),!!C(t))&&(s+=D(t).charsLeftOver,s+=10*D(t).unusedTokens.length,D(t).score=s,(null==o||s<o)&&(o=s,a=t));// if there is any input that was not parsed add a penalty for that format
v(e,a||t)}function et(e){if(!e._d){var t=j(e._i);e._a=_([t.year,t.month,t.day||t.date,t.hour,t.minute,t.second,t.millisecond],function(e){return e&&parseInt(e,10)}),Be(e)}}function tt(e){var t=new A(ze(at(e)));return t._nextDay&&(t.add(1,"d"),t._nextDay=void 0),t}function at(e){var t=e._i,a=e._f;return(e._locale=e._locale||We(e._l),null===t||void 0===a&&""===t)?T({nullInput:!0}):("string"==typeof t&&(e._i=t=e._locale.preparse(t)),O(t))?new A(ze(t)):(x(t)?e._d=t:o(a)?Qe(e):a?$e(e):it(e),C(e)||(e._d=null),e)}function it(e){var t=e._i;h(t)?e._d=new Date(a.now()):x(t)?e._d=new Date(t.valueOf()):"string"==typeof t?Ke(e):o(t)?(e._a=_(t.slice(0),function(e){return parseInt(e,10)}),Be(e)):s(t)?et(e):y(t)?e._d=new Date(t):a.createFromInputFallback(e)}function ot(e,t,a,i,n){var d={};return(!0===a||!1===a)&&(i=a,a=void 0),(s(e)&&l(e)||o(e)&&0===e.length)&&(e=void 0),d._isAMomentObject=!0,d._useUTC=d._isUTC=n,d._l=a,d._i=e,d._f=t,d._strict=i,tt(d)}function nt(e,t,a,i){return ot(e,t,a,i,!1)}// Pick a moment m from moments so that m[fn](other) is true for all
// other. This relies on the function fn to be transitive.
//
// moments should either be an array of moment objects or an array, whose
// first element is an array of moment objects.
function st(e,t){var a,n;if(1===t.length&&o(t[0])&&(t=t[0]),!t.length)return nt();for(a=t[0],n=1;n<t.length;++n)(!t[n].isValid()||t[n][e](a))&&(a=t[n]);return a}// TODO: Use [].sort instead?
function rt(e){for(var t in e)if(-1===La.call(Ja,t)||null!=e[t]&&isNaN(e[t]))return!1;for(var a=!1,o=0;o<Ja.length;++o)if(e[Ja[o]]){if(a)return!1;// only allow non-integers for smallest unit
parseFloat(e[Ja[o]])!==R(e[Ja[o]])&&(a=!0)}return!0}function lt(e){var t=j(e),a=t.year||0,i=t.quarter||0,o=t.month||0,n=t.week||t.isoWeek||0,s=t.day||0,l=t.hour||0,d=t.minute||0,c=t.second||0,h=t.millisecond||0;this._isValid=rt(t),this._milliseconds=+h+1e3*c+// 1000
6e4*d+// 1000 * 60
60*(60*(1e3*l)),this._days=+s+7*n,this._months=+o+3*i+12*a,this._data={},this._locale=We(),this._bubble()}function dt(e){return e instanceof lt}function ct(e){return 0>e?-1*n(-1*e):n(e)}// FORMATTING
function ht(e,t){q(e,0,0,function(){var e=this.utcOffset(),a="+";return 0>e&&(e=-e,a="-"),a+G(~~(e/60),2)+t+G(~~e%60,2)})}function gt(e,t){var a=(t||"").match(e);if(null===a)return null;var i=a[a.length-1]||[],o=(i+"").match(Qa)||["-",0,0],n=+(60*o[1])+R(o[2]);return 0===n?0:"+"===o[0]?n:-n}// Return a moment from input, that is local/utc/zone equivalent to model.
function ut(e,t){var i,o;return t._isUTC?(i=t.clone(),o=(O(e)||x(e)?e.valueOf():nt(e).valueOf())-i.valueOf(),i._d.setTime(i._d.valueOf()+o),a.updateOffset(i,!1),i):nt(e).local()}function pt(e){// On Firefox.24 Date#getTimezoneOffset returns a floating point.
// https://github.com/moment/moment/pull/1871
return 15*-n(e._d.getTimezoneOffset()/15)}// HOOKS
// This function will be called whenever a moment is mutated.
// It is intended to keep the offset in sync with the timezone.
function mt(){return!!this.isValid()&&this._isUTC&&0===this._offset}// ASP.NET json date format regex
function ft(e,t){var a=e,// matching against regexp is expensive, do it on demand
i=null,o,n,s;return dt(e)?a={ms:e._milliseconds,d:e._days,M:e._months}:y(e)?(a={},t?a[t]=e:a.milliseconds=e):(i=ei.exec(e))?(o="-"===i[1]?-1:1,a={y:0,d:R(i[2])*o,h:R(i[3])*o,m:R(i[4])*o,s:R(i[5])*o,ms:R(ct(1e3*i[6]))*o// the millisecond decimal point is included in the match
}):(i=ti.exec(e))?(o="-"===i[1]?-1:1,a={y:yt(i[2],o),M:yt(i[3],o),w:yt(i[4],o),d:yt(i[5],o),h:yt(i[6],o),m:yt(i[7],o),s:yt(i[8],o)}):null==a?a={}:"object"===_typeof(a)&&("from"in a||"to"in a)&&(s=xt(nt(a.from),nt(a.to)),a={},a.ms=s.milliseconds,a.M=s.months),n=new lt(a),dt(e)&&k(e,"_locale")&&(n._locale=e._locale),n}function yt(e,t){// We'd normally use ~~inp for this, but unfortunately it also
// converts floats to ints.
// inp may be undefined, so careful calling replace on it.
var a=e&&parseFloat(e.replace(",","."));// apply sign while we're at it
return(isNaN(a)?0:a)*t}function bt(e,t){var a={};return a.months=t.month()-e.month()+12*(t.year()-e.year()),e.clone().add(a.months,"M").isAfter(t)&&--a.months,a.milliseconds=+t-+e.clone().add(a.months,"M"),a}function xt(e,t){var a;return e.isValid()&&t.isValid()?(t=ut(t,e),e.isBefore(t)?a=bt(e,t):(a=bt(t,e),a.milliseconds=-a.milliseconds,a.months=-a.months),a):{milliseconds:0,months:0}}// TODO: remove 'name' arg after deprecation is removed
function _t(e,t){return function(a,i){var o,n;//invert the arguments, but complain about it
return null===i||isNaN(+i)||(Y(t,"moment()."+t+"(period, number) is deprecated. Please use moment()."+t+"(number, period). See http://momentjs.com/guides/#/warnings/add-inverted-param/ for more info."),n=a,a=i,i=n),a="string"==typeof a?+a:a,o=ft(a,i),kt(this,o,e),this}}function kt(e,t,i,o){var n=t._milliseconds,s=ct(t._days),l=ct(t._months);e.isValid()&&(o=null==o||o,l&&pe(e,le(e,"Month")+l*i),s&&de(e,"Date",le(e,"Date")+s*i),n&&e._d.setTime(e._d.valueOf()+n*i),o&&a.updateOffset(e,s||l))}function vt(e,t){// difference in months
var a=12*(t.year()-e.year())+(t.month()-e.month()),// b is in (anchor - 1 month, anchor + 1 month)
i=e.clone().add(a,"months"),o,n;//check for negative zero, return zero if negative zero
return 0>t-i?(o=e.clone().add(a-1,"months"),n=(t-i)/(i-o)):(o=e.clone().add(a+1,"months"),n=(t-i)/(o-i)),-(a+n)||0}// If passed a locale key, it will set the locale for this
// instance.  Otherwise, it will return the locale configuration
// variables for this instance.
function wt(e){var t;return void 0===e?this._locale._abbr:(t=We(e),null!=t&&(this._locale=t),this)}function St(){return this._locale}// actual modulo - handles negative numbers (for dates before 1970):
function Dt(e,t){return(e%t+t)%t}function Ct(e,t,a){// the date constructor remaps years 0-99 to 1900-1999
return 100>e&&0<=e?new Date(e+400,t,a)-12622780800000:new Date(e,t,a).valueOf()}function Tt(e,t,a){// Date.UTC remaps years 0-99 to 1900-1999
return 100>e&&0<=e?Date.UTC(e+400,t,a)-12622780800000:Date.UTC(e,t,a)}function Pt(e,t){q(0,[e,e.length],0,t)}function At(e,t,a,i,o){var n;return null==e?ke(this,i,o).year:(n=ve(e,i,o),t>n&&(t=n),Ot.call(this,e,t,a,i,o))}function Ot(e,t,a,i,o){var n=_e(e,t,a,i,o),s=be(n.year,0,n.dayOfYear);return this.year(s.getUTCFullYear()),this.month(s.getUTCMonth()),this.date(s.getUTCDate()),this}// FORMATTING
function Mt(e,t){t[6]=R(1e3*("0."+e))}function Lt(e){return e}function Rt(e,t,a,i){var o=We(),n=w().set(i,t);return o[a](n,e)}function Ft(e,t,a){if(y(e)&&(t=e,e=void 0),e=e||"",null!=t)return Rt(e,t,a,"month");var o=[],n;for(n=0;12>n;n++)o[n]=Rt(e,n,a,"month");return o}// ()
// (5)
// (fmt, 5)
// (fmt)
// (true)
// (true, 5)
// (true, fmt, 5)
// (true, fmt)
function It(e,t,a,o){"boolean"==typeof e?(y(t)&&(a=t,t=void 0),t=t||""):(t=e,a=t,e=!1,y(t)&&(a=t,t=void 0),t=t||"");var n=We(),s=e?n._week.dow:0;if(null!=a)return Rt(t,(a+s)%7,o,"day");var l=[],d;for(d=0;7>d;d++)l[d]=Rt(t,(d+s)%7,o,"day");return l}function Wt(e,t,a,i){var o=ft(t,a);return e._milliseconds+=i*o._milliseconds,e._days+=i*o._days,e._months+=i*o._months,e._bubble()}// supports only 2.0-style add(1, 's') or add(duration)
function Yt(e){return 0>e?m(e):f(e)}function zt(e){// 400 years have 146097 days (taking into account leap year rules)
// 400 years have 12 months === 4800
return 4800*e/146097}function Vt(e){// the reverse of daysToMonths
return 146097*e/4800}function Ht(e){return function(){return this.as(e)}}function Bt(e){return function(){return this.isValid()?this._data[e]:NaN}}// helper function for moment.fn.from, moment.fn.fromNow, and moment.duration.fn.humanize
function Et(e,t,a,i,o){return o.relativeTime(t||1,!!a,e,i)}function jt(e,t,i){var o=ft(e).abs(),n=Ai(o.as("s")),s=Ai(o.as("m")),l=Ai(o.as("h")),d=Ai(o.as("d")),c=Ai(o.as("M")),h=Ai(o.as("y")),u=n<=Oi.ss&&["s",n]||n<Oi.s&&["ss",n]||1>=s&&["m"]||s<Oi.m&&["mm",s]||1>=l&&["h"]||l<Oi.h&&["hh",l]||1>=d&&["d"]||d<Oi.d&&["dd",d]||1>=c&&["M"]||c<Oi.M&&["MM",c]||1>=h&&["y"]||["yy",h];return u[2]=t,u[3]=0<+e,u[4]=i,Et.apply(null,u)}// This function allows you to set the rounding function for relative time strings
function Ut(e){return void 0===e?Ai:"function"==typeof e&&(Ai=e,!0)}// This function allows you to set a threshold for relative time strings
function Nt(e){return(0<e)-(0>e)||+e}function Gt(){// for ISO strings we do not use the normal bubbling rules:
//  * milliseconds bubble up until they become hours
//  * days do not bubble at all
//  * months bubble up until they become years
// This is because there is no context-free conversion between hours and days
// (think of clock changes)
// and also not between days and months (28-31 days per month)
if(!this.isValid())return this.localeData().invalidDate();var e=Mi(this._milliseconds)/1e3,t=Mi(this._days),a=Mi(this._months),i,o,n;i=L(e/60),o=L(i/60),e%=60,i%=60,n=L(a/12),a%=12;// inspired by https://github.com/dordille/moment-isoduration/blob/master/moment.isoduration.js
var l=n,d=a,c=t,u=o,h=i,p=e?e.toFixed(3).replace(/\.?0+$/,""):"",s=this.asSeconds();if(!s)// this is the same as C#'s (Noda) and python (isodate)...
// but not other JS (goog.date)
return"P0D";var m=0>s?"-":"",f=Nt(this._months)===Nt(s)?"":"-",y=Nt(this._days)===Nt(s)?"":"-",x=Nt(this._milliseconds)===Nt(s)?"":"-";return m+"P"+(l?f+l+"Y":"")+(d?f+d+"M":"")+(c?y+c+"D":"")+(u||h||p?"T":"")+(u?x+u+"H":"")+(h?x+h+"M":"")+(p?x+p+"S":"")}var qt,Zt;Zt=Array.prototype.some?Array.prototype.some:function(e){for(var a=Object(this),t=a.length>>>0,o=0;o<t;o++)if(o in a&&e.call(this,a[o],o,a))return!0;return!1};var Xt=a.momentProperties=[],Kt=!1,$t={};a.suppressDeprecationWarnings=!1,a.deprecationHandler=null;var Jt=Object.keys?Object.keys:function(e){var t=[],a;for(a in e)k(e,a)&&t.push(a);return t};var Qt=/\d{1,2}/,ea={},ta={},aa=/(\[[^\[]*\])|(\\)?([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|YYYYYY|YYYYY|YYYY|YY|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|.)/g,ia=/(\[[^\[]*\])|(\\)?(LTS|LT|LL?L?L?|l{1,4})/g,oa={},na={},sa=/\d/,ra=/\d\d/,la=/\d{3}/,da=/\d{4}/,ca=/[+-]?\d{6}/,ha=/\d\d?/,ga=/\d\d\d\d?/,ua=/\d\d\d\d\d\d?/,pa=/\d{1,3}/,ma=/\d{1,4}/,fa=/[+-]?\d{1,6}/,ya=/\d+/,ba=/[+-]?\d+/,xa=/Z|[+-]\d\d:?\d\d/gi,_a=/Z|[+-]\d\d(?::?\d\d)?/gi,ka=/[+-]?\d+(\.\d{1,3})?/,va=/[0-9]{0,256}['a-z\u00A0-\u05FF\u0700-\uD7FF\uF900-\uFDCF\uFDF0-\uFF07\uFF10-\uFFEF]{1,256}|[\u0600-\u06FF\/]{1,256}(\s*?[\u0600-\u06FF]{1,256}){1,2}/i,wa={},Sa={},Da=0,Ca=1,Ta=2,Pa=3,Aa=4,Oa=5;q("Y",0,0,function(){var e=this.year();return 9999>=e?""+e:"+"+e}),q(0,["YY",2],0,function(){return this.year()%100}),q(0,["YYYY",4],0,"year"),q(0,["YYYYY",5],0,"year"),q(0,["YYYYYY",6,!0],0,"year"),B("year","y"),U("year",1),J("Y",ba),J("YY",ha,ra),J("YYYY",ma,da),J("YYYYY",fa,ca),J("YYYYYY",fa,ca),ae(["YYYYY","YYYYYY"],Da),ae("YYYY",function(e,t){t[Da]=2===e.length?a.parseTwoDigitYear(e):R(e)}),ae("YY",function(e,t){t[Da]=a.parseTwoDigitYear(e)}),ae("Y",function(e,t){t[Da]=parseInt(e,10)}),a.parseTwoDigitYear=function(e){return R(e)+(68<R(e)?1900:2e3)};// MOMENTS
var Ma=re("FullYear",!0),La;La=Array.prototype.indexOf?Array.prototype.indexOf:function(e){// I know
var t;for(t=0;t<this.length;++t)if(this[t]===e)return t;return-1},q("M",["MM",2],"Mo",function(){return this.month()+1}),q("MMM",0,0,function(e){return this.localeData().monthsShort(this,e)}),q("MMMM",0,0,function(e){return this.localeData().months(this,e)}),B("month","M"),U("month",8),J("M",ha),J("MM",ha,ra),J("MMM",function(e,t){return t.monthsShortRegex(e)}),J("MMMM",function(e,t){return t.monthsRegex(e)}),ae(["M","MM"],function(e,t){t[Ca]=R(e)-1}),ae(["MMM","MMMM"],function(e,t,a,i){var o=a._locale.monthsParse(e,i,a._strict);// if we didn't find a month name, mark the date as invalid.
null==o?D(a).invalidMonth=e:t[Ca]=o});// LOCALES
var Ra=/D[oD]?(\[[^\[\]]*\]|\s)+MMMM?/,Fa=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];q("w",["ww",2],"wo","week"),q("W",["WW",2],"Wo","isoWeek"),B("week","w"),B("isoWeek","W"),U("week",5),U("isoWeek",5),J("w",ha),J("ww",ha,ra),J("W",ha),J("WW",ha,ra),ie(["w","ww","W","WW"],function(e,t,a,i){t[i.substr(0,1)]=R(e)});q("d",0,"do","day"),q("dd",0,0,function(e){return this.localeData().weekdaysMin(this,e)}),q("ddd",0,0,function(e){return this.localeData().weekdaysShort(this,e)}),q("dddd",0,0,function(e){return this.localeData().weekdays(this,e)}),q("e",0,0,"weekday"),q("E",0,0,"isoWeekday"),B("day","d"),B("weekday","e"),B("isoWeekday","E"),U("day",11),U("weekday",11),U("isoWeekday",11),J("d",ha),J("e",ha),J("E",ha),J("dd",function(e,t){return t.weekdaysMinRegex(e)}),J("ddd",function(e,t){return t.weekdaysShortRegex(e)}),J("dddd",function(e,t){return t.weekdaysRegex(e)}),ie(["dd","ddd","dddd"],function(e,t,a,i){var o=a._locale.weekdaysParse(e,i,a._strict);// if we didn't get a weekday name, mark the date as invalid
null==o?D(a).invalidWeekday=e:t.d=o}),ie(["d","e","E"],function(e,t,a,i){t[i]=R(e)});var Ia=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];q("H",["HH",2],0,"hour"),q("h",["hh",2],0,Pe),q("k",["kk",2],0,function(){return this.hours()||24}),q("hmm",0,0,function(){return""+Pe.apply(this)+G(this.minutes(),2)}),q("hmmss",0,0,function(){return""+Pe.apply(this)+G(this.minutes(),2)+G(this.seconds(),2)}),q("Hmm",0,0,function(){return""+this.hours()+G(this.minutes(),2)}),q("Hmmss",0,0,function(){return""+this.hours()+G(this.minutes(),2)+G(this.seconds(),2)}),Ae("a",!0),Ae("A",!1),B("hour","h"),U("hour",13),J("a",Oe),J("A",Oe),J("H",ha),J("h",ha),J("k",ha),J("HH",ha,ra),J("hh",ha,ra),J("kk",ha,ra),J("hmm",ga),J("hmmss",ua),J("Hmm",ga),J("Hmmss",ua),ae(["H","HH"],Pa),ae(["k","kk"],function(e,t){var a=R(e);t[Pa]=24===a?0:a}),ae(["a","A"],function(e,t,a){a._isPm=a._locale.isPM(e),a._meridiem=e}),ae(["h","hh"],function(e,t,a){t[Pa]=R(e),D(a).bigHour=!0}),ae("hmm",function(e,t,a){var i=e.length-2;t[Pa]=R(e.substr(0,i)),t[Aa]=R(e.substr(i)),D(a).bigHour=!0}),ae("hmmss",function(e,t,a){var i=e.length-4,o=e.length-2;t[Pa]=R(e.substr(0,i)),t[Aa]=R(e.substr(i,2)),t[Oa]=R(e.substr(o)),D(a).bigHour=!0}),ae("Hmm",function(e,t){var a=e.length-2;t[Pa]=R(e.substr(0,a)),t[Aa]=R(e.substr(a))}),ae("Hmmss",function(e,t){var a=e.length-4,i=e.length-2;t[Pa]=R(e.substr(0,a)),t[Aa]=R(e.substr(a,2)),t[Oa]=R(e.substr(i))});var Wa=/[ap]\.?m?\.?/i,Ya=re("Hours",!0),za={calendar:{sameDay:"[Today at] LT",nextDay:"[Tomorrow at] LT",nextWeek:"dddd [at] LT",lastDay:"[Yesterday at] LT",lastWeek:"[Last] dddd [at] LT",sameElse:"L"},longDateFormat:{LTS:"h:mm:ss A",LT:"h:mm A",L:"MM/DD/YYYY",LL:"MMMM D, YYYY",LLL:"MMMM D, YYYY h:mm A",LLLL:"dddd, MMMM D, YYYY h:mm A"},invalidDate:"Invalid date",ordinal:"%d",dayOfMonthOrdinalParse:Qt,relativeTime:{future:"in %s",past:"%s ago",s:"a few seconds",ss:"%d seconds",m:"a minute",mm:"%d minutes",h:"an hour",hh:"%d hours",d:"a day",dd:"%d days",M:"a month",MM:"%d months",y:"a year",yy:"%d years"},months:["January","February","March","April","May","June","July","August","September","October","November","December"],monthsShort:Fa,week:{dow:0,// Sunday is the first day of the week.
doy:6// The week that contains Jan 6th is the first week of the year.
},weekdays:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],weekdaysMin:["Su","Mo","Tu","We","Th","Fr","Sa"],weekdaysShort:Ia,meridiemParse:Wa},Va={},Ha={},Ba=/^\s*((?:[+-]\d{6}|\d{4})-(?:\d\d-\d\d|W\d\d-\d|W\d\d|\d\d\d|\d\d))(?:(T| )(\d\d(?::\d\d(?::\d\d(?:[.,]\d+)?)?)?)([\+\-]\d\d(?::?\d\d)?|\s*Z)?)?$/,Ea=/^\s*((?:[+-]\d{6}|\d{4})(?:\d\d\d\d|W\d\d\d|W\d\d|\d\d\d|\d\d))(?:(T| )(\d\d(?:\d\d(?:\d\d(?:[.,]\d+)?)?)?)([\+\-]\d\d(?::?\d\d)?|\s*Z)?)?$/,ja=/Z|[+-]\d\d(?::?\d\d)?/,Ua=[["YYYYYY-MM-DD",/[+-]\d{6}-\d\d-\d\d/],["YYYY-MM-DD",/\d{4}-\d\d-\d\d/],["GGGG-[W]WW-E",/\d{4}-W\d\d-\d/],["GGGG-[W]WW",/\d{4}-W\d\d/,!1],["YYYY-DDD",/\d{4}-\d{3}/],["YYYY-MM",/\d{4}-\d\d/,!1],["YYYYYYMMDD",/[+-]\d{10}/],["YYYYMMDD",/\d{8}/],// YYYYMM is NOT allowed by the standard
["GGGG[W]WWE",/\d{4}W\d{3}/],["GGGG[W]WW",/\d{4}W\d{2}/,!1],["YYYYDDD",/\d{7}/]],Na=[["HH:mm:ss.SSSS",/\d\d:\d\d:\d\d\.\d+/],["HH:mm:ss,SSSS",/\d\d:\d\d:\d\d,\d+/],["HH:mm:ss",/\d\d:\d\d:\d\d/],["HH:mm",/\d\d:\d\d/],["HHmmss.SSSS",/\d\d\d\d\d\d\.\d+/],["HHmmss,SSSS",/\d\d\d\d\d\d,\d+/],["HHmmss",/\d\d\d\d\d\d/],["HHmm",/\d\d\d\d/],["HH",/\d\d/]],Ga=/^\/?Date\((\-?\d+)/i,qa=/^(?:(Mon|Tue|Wed|Thu|Fri|Sat|Sun),?\s)?(\d{1,2})\s(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s(\d{2,4})\s(\d\d):(\d\d)(?::(\d\d))?\s(?:(UT|GMT|[ECMP][SD]T)|([Zz])|([+-]\d{4}))$/,Za={UT:0,GMT:0,EDT:-240,EST:-300,CDT:-300,CST:-360,MDT:-360,MST:-420,PDT:-420,PST:-480},Xa;a.createFromInputFallback=W("value provided is not in a recognized RFC2822 or ISO format. moment construction falls back to js Date(), which is not reliable across all browsers and versions. Non RFC2822/ISO date formats are discouraged and will be removed in an upcoming major release. Please refer to http://momentjs.com/guides/#/warnings/js-date/ for more info.",function(e){e._d=new Date(e._i+(e._useUTC?" UTC":""))}),a.ISO_8601=function(){},a.RFC_2822=function(){};var Ka=W("moment().min is deprecated, use moment.max instead. http://momentjs.com/guides/#/warnings/min-max/",function(){var e=nt.apply(null,arguments);return this.isValid()&&e.isValid()?e<this?this:e:T()}),$a=W("moment().max is deprecated, use moment.min instead. http://momentjs.com/guides/#/warnings/min-max/",function(){var e=nt.apply(null,arguments);return this.isValid()&&e.isValid()?e>this?this:e:T()}),Ja=["year","quarter","month","week","day","hour","minute","second","millisecond"];ht("Z",":"),ht("ZZ",""),J("Z",_a),J("ZZ",_a),ae(["Z","ZZ"],function(e,t,a){a._useUTC=!0,a._tzm=gt(_a,e)});// HELPERS
// timezone chunker
// '+10:00' > ['10',  '00']
// '-1530'  > ['-15', '30']
var Qa=/([\+\-]|\d\d)/gi;a.updateOffset=function(){};var ei=/^(\-|\+)?(?:(\d*)[. ])?(\d+)\:(\d+)(?:\:(\d+)(\.\d*)?)?$/,ti=/^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/;// from http://docs.closure-library.googlecode.com/git/closure_goog_date_date.js.source.html
// somewhat more in line with 4.4.3.2 2004 spec, but allows decimal anywhere
// and further modified to allow for strings containing both week and day
ft.fn=lt.prototype,ft.invalid=function(){return ft(NaN)};var ai=_t(1,"add"),ii=_t(-1,"subtract");a.defaultFormat="YYYY-MM-DDTHH:mm:ssZ",a.defaultFormatUtc="YYYY-MM-DDTHH:mm:ss[Z]";var oi=W("moment().lang() is deprecated. Instead, use moment().localeData() to get the language configuration. Use moment().locale() to change languages.",function(e){return void 0===e?this.localeData():this.locale(e)});q(0,["gg",2],0,function(){return this.weekYear()%100}),q(0,["GG",2],0,function(){return this.isoWeekYear()%100}),Pt("gggg","weekYear"),Pt("ggggg","weekYear"),Pt("GGGG","isoWeekYear"),Pt("GGGGG","isoWeekYear"),B("weekYear","gg"),B("isoWeekYear","GG"),U("weekYear",1),U("isoWeekYear",1),J("G",ba),J("g",ba),J("GG",ha,ra),J("gg",ha,ra),J("GGGG",ma,da),J("gggg",ma,da),J("GGGGG",fa,ca),J("ggggg",fa,ca),ie(["gggg","ggggg","GGGG","GGGGG"],function(e,t,a,i){t[i.substr(0,2)]=R(e)}),ie(["gg","GG"],function(e,t,i,o){t[o]=a.parseTwoDigitYear(e)}),q("Q",0,"Qo","quarter"),B("quarter","Q"),U("quarter",7),J("Q",sa),ae("Q",function(e,t){t[Ca]=3*(R(e)-1)}),q("D",["DD",2],"Do","date"),B("date","D"),U("date",9),J("D",ha),J("DD",ha,ra),J("Do",function(e,t){// TODO: Remove "ordinalParse" fallback in next major release.
return e?t._dayOfMonthOrdinalParse||t._ordinalParse:t._dayOfMonthOrdinalParseLenient}),ae(["D","DD"],Ta),ae("Do",function(e,t){t[Ta]=R(e.match(ha)[0])});// MOMENTS
var ni=re("Date",!0);// FORMATTING
q("DDD",["DDDD",3],"DDDo","dayOfYear"),B("dayOfYear","DDD"),U("dayOfYear",4),J("DDD",pa),J("DDDD",la),ae(["DDD","DDDD"],function(e,t,a){a._dayOfYear=R(e)}),q("m",["mm",2],0,"minute"),B("minute","m"),U("minute",14),J("m",ha),J("mm",ha,ra),ae(["m","mm"],Aa);// MOMENTS
var si=re("Minutes",!1);// FORMATTING
q("s",["ss",2],0,"second"),B("second","s"),U("second",15),J("s",ha),J("ss",ha,ra),ae(["s","ss"],Oa);// MOMENTS
var ri=re("Seconds",!1);// FORMATTING
q("S",0,0,function(){return~~(this.millisecond()/100)}),q(0,["SS",2],0,function(){return~~(this.millisecond()/10)}),q(0,["SSS",3],0,"millisecond"),q(0,["SSSS",4],0,function(){return 10*this.millisecond()}),q(0,["SSSSS",5],0,function(){return 100*this.millisecond()}),q(0,["SSSSSS",6],0,function(){return 1e3*this.millisecond()}),q(0,["SSSSSSS",7],0,function(){return 1e4*this.millisecond()}),q(0,["SSSSSSSS",8],0,function(){return 1e5*this.millisecond()}),q(0,["SSSSSSSSS",9],0,function(){return 1e6*this.millisecond()}),B("millisecond","ms"),U("millisecond",16),J("S",pa,sa),J("SS",pa,ra),J("SSS",pa,la);var li;for(li="SSSS";9>=li.length;li+="S")J(li,ya);for(li="S";9>=li.length;li+="S")ae(li,Mt);// MOMENTS
var di=re("Milliseconds",!1);// FORMATTING
q("z",0,0,"zoneAbbr"),q("zz",0,0,"zoneName");var ci=A.prototype;ci.add=ai,ci.calendar=function(e,t){// We want to compare the start of today, vs this.
// Getting start-of-today depends on whether we're local/utc/offset or not.
var i=e||nt(),o=ut(i,this).startOf("day"),n=a.calendarFormat(this,o)||"sameElse",s=t&&(z(t[n])?t[n].call(this,i):t[n]);return this.format(s||this.localeData().calendar(n,this,nt(i)))},ci.clone=function(){return new A(this)},ci.diff=function(e,t,a){var i,o,n;return this.isValid()?(i=ut(e,this),!i.isValid())?NaN:(o=6e4*(i.utcOffset()-this.utcOffset()),t=E(t),(n="year"===t?vt(this,i)/12:"month"===t?vt(this,i):"quarter"===t?vt(this,i)/3:"second"===t?(this-i)/1e3:"minute"===t?(this-i)/6e4:"hour"===t?(this-i)/36e5:"day"===t?(this-i-o)/864e5:"week"===t?(this-i-o)/6048e5:this-i,a?n:L(n))):NaN},ci.endOf=function(e){var t;if(e=E(e),void 0===e||"millisecond"===e||!this.isValid())return this;var i=this._isUTC?Tt:Ct;return"year"===e?t=i(this.year()+1,0,1)-1:"quarter"===e?t=i(this.year(),this.month()-this.month()%3+3,1)-1:"month"===e?t=i(this.year(),this.month()+1,1)-1:"week"===e?t=i(this.year(),this.month(),this.date()-this.weekday()+7)-1:"isoWeek"===e?t=i(this.year(),this.month(),this.date()-(this.isoWeekday()-1)+7)-1:"day"===e||"date"===e?t=i(this.year(),this.month(),this.date()+1)-1:"hour"===e?(t=this._d.valueOf(),t+=3600000-Dt(t+(this._isUTC?0:60000*this.utcOffset()),3600000)-1):"minute"===e?(t=this._d.valueOf(),t+=60000-Dt(t,60000)-1):"second"===e?(t=this._d.valueOf(),t+=1000-Dt(t,1000)-1):void 0,this._d.setTime(t),a.updateOffset(this,!0),this},ci.format=function(e){e||(e=this.isUtc()?a.defaultFormatUtc:a.defaultFormat);var t=K(this,e);return this.localeData().postformat(t)},ci.from=function(e,t){return this.isValid()&&(O(e)&&e.isValid()||nt(e).isValid())?ft({to:this,from:e}).locale(this.locale()).humanize(!t):this.localeData().invalidDate()},ci.fromNow=function(e){return this.from(nt(),e)},ci.to=function(e,t){return this.isValid()&&(O(e)&&e.isValid()||nt(e).isValid())?ft({from:this,to:e}).locale(this.locale()).humanize(!t):this.localeData().invalidDate()},ci.toNow=function(e){return this.to(nt(),e)},ci.get=function(e){return e=E(e),z(this[e])?this[e]():this},ci.invalidAt=function(){return D(this).overflow},ci.isAfter=function(e,t){var a=O(e)?e:nt(e);return!!(this.isValid()&&a.isValid())&&(t=E(t)||"millisecond","millisecond"===t?this.valueOf()>a.valueOf():a.valueOf()<this.clone().startOf(t).valueOf())},ci.isBefore=function(e,t){var a=O(e)?e:nt(e);return!!(this.isValid()&&a.isValid())&&(t=E(t)||"millisecond","millisecond"===t?this.valueOf()<a.valueOf():this.clone().endOf(t).valueOf()<a.valueOf())},ci.isBetween=function(e,t,a,i){var o=O(e)?e:nt(e),n=O(t)?t:nt(t);return!!(this.isValid()&&o.isValid()&&n.isValid())&&(i=i||"()",("("===i[0]?this.isAfter(o,a):!this.isBefore(o,a))&&(")"===i[1]?this.isBefore(n,a):!this.isAfter(n,a)))},ci.isSame=function(e,t){var a=O(e)?e:nt(e),i;return!!(this.isValid()&&a.isValid())&&(t=E(t)||"millisecond","millisecond"===t?this.valueOf()===a.valueOf():(i=a.valueOf(),this.clone().startOf(t).valueOf()<=i&&i<=this.clone().endOf(t).valueOf()))},ci.isSameOrAfter=function(e,t){return this.isSame(e,t)||this.isAfter(e,t)},ci.isSameOrBefore=function(e,t){return this.isSame(e,t)||this.isBefore(e,t)},ci.isValid=function(){return C(this)},ci.lang=oi,ci.locale=wt,ci.localeData=St,ci.max=$a,ci.min=Ka,ci.parsingFlags=function(){return v({},D(this))},ci.set=ce,ci.startOf=function(e){var t;if(e=E(e),void 0===e||"millisecond"===e||!this.isValid())return this;var i=this._isUTC?Tt:Ct;return"year"===e?t=i(this.year(),0,1):"quarter"===e?t=i(this.year(),this.month()-this.month()%3,1):"month"===e?t=i(this.year(),this.month(),1):"week"===e?t=i(this.year(),this.month(),this.date()-this.weekday()):"isoWeek"===e?t=i(this.year(),this.month(),this.date()-(this.isoWeekday()-1)):"day"===e||"date"===e?t=i(this.year(),this.month(),this.date()):"hour"===e?(t=this._d.valueOf(),t-=Dt(t+(this._isUTC?0:60000*this.utcOffset()),3600000)):"minute"===e?(t=this._d.valueOf(),t-=Dt(t,60000)):"second"===e?(t=this._d.valueOf(),t-=Dt(t,1000)):void 0,this._d.setTime(t),a.updateOffset(this,!0),this},ci.subtract=ii,ci.toArray=function(){var e=this;return[e.year(),e.month(),e.date(),e.hour(),e.minute(),e.second(),e.millisecond()]},ci.toObject=function(){var e=this;return{years:e.year(),months:e.month(),date:e.date(),hours:e.hours(),minutes:e.minutes(),seconds:e.seconds(),milliseconds:e.milliseconds()}},ci.toDate=function(){return new Date(this.valueOf())},ci.toISOString=function(e){if(!this.isValid())return null;var t=!0!==e,a=t?this.clone().utc():this;return 0>a.year()||9999<a.year()?K(a,t?"YYYYYY-MM-DD[T]HH:mm:ss.SSS[Z]":"YYYYYY-MM-DD[T]HH:mm:ss.SSSZ"):z(Date.prototype.toISOString)?t?this.toDate().toISOString():new Date(this.valueOf()+1e3*(60*this.utcOffset())).toISOString().replace("Z",K(a,"Z")):K(a,t?"YYYY-MM-DD[T]HH:mm:ss.SSS[Z]":"YYYY-MM-DD[T]HH:mm:ss.SSSZ")}/**
	     * Return a human readable representation of a moment that can
	     * also be evaluated to get a new moment which is the same
	     *
	     * @link https://nodejs.org/dist/latest/docs/api/util.html#util_custom_inspect_function_on_objects
	     */,ci.inspect=function(){if(!this.isValid())return"moment.invalid(/* "+this._i+" */)";var e="moment",t="";this.isLocal()||(e=0===this.utcOffset()?"moment.utc":"moment.parseZone",t="Z");var a="["+e+"(\"]",i=0<=this.year()&&9999>=this.year()?"YYYY":"YYYYYY",o=t+"[\")]";return this.format(a+i+"-MM-DD[T]HH:mm:ss.SSS"+o)},ci.toJSON=function(){// new Date(NaN).toJSON() === null
return this.isValid()?this.toISOString():null},ci.toString=function(){return this.clone().locale("en").format("ddd MMM DD YYYY HH:mm:ss [GMT]ZZ")},ci.unix=function(){return m(this.valueOf()/1e3)},ci.valueOf=function(){return this._d.valueOf()-6e4*(this._offset||0)},ci.creationData=function(){return{input:this._i,format:this._f,locale:this._locale,isUTC:this._isUTC,strict:this._strict}}// FORMATTING
,ci.year=Ma,ci.isLeapYear=function(){return se(this.year())},ci.weekYear=// MOMENTS
function(e){return At.call(this,e,this.week(),this.weekday(),this.localeData()._week.dow,this.localeData()._week.doy)},ci.isoWeekYear=function(e){return At.call(this,e,this.isoWeek(),this.isoWeekday(),1,4)},ci.quarter=ci.quarters=// MOMENTS
function(e){return null==e?f((this.month()+1)/3):this.month(3*(e-1)+this.month()%3)}// FORMATTING
,ci.month=me,ci.daysInMonth=function(){return ge(this.year(),this.month())},ci.week=ci.weeks=// MOMENTS
function(e){var t=this.localeData().week(this);return null==e?t:this.add(7*(e-t),"d")},ci.isoWeek=ci.isoWeeks=function(e){var t=ke(this,1,4).week;return null==e?t:this.add(7*(e-t),"d")}// FORMATTING
,ci.weeksInYear=function(){var e=this.localeData()._week;return ve(this.year(),e.dow,e.doy)},ci.isoWeeksInYear=function(){return ve(this.year(),1,4)},ci.date=ni,ci.day=ci.days=// MOMENTS
function(e){if(!this.isValid())return null==e?NaN:this;var t=this._isUTC?this._d.getUTCDay():this._d.getDay();return null==e?t:(e=we(e,this.localeData()),this.add(e-t,"d"))},ci.weekday=function(e){if(!this.isValid())return null==e?NaN:this;var t=(this.day()+7-this.localeData()._week.dow)%7;return null==e?t:this.add(e-t,"d")},ci.isoWeekday=function(e){if(!this.isValid())return null==e?NaN:this;// behaves the same as moment#day except
// as a getter, returns 7 instead of 0 (1-7 range instead of 0-6)
// as a setter, sunday should belong to the previous week.
if(null!=e){var t=Se(e,this.localeData());return this.day(this.day()%7?t:t-7)}return this.day()||7},ci.dayOfYear=// HELPERS
// MOMENTS
function(e){var t=n((this.clone().startOf("day")-this.clone().startOf("year"))/864e5)+1;return null==e?t:this.add(e-t,"d")}// FORMATTING
,ci.hour=ci.hours=Ya,ci.minute=ci.minutes=si,ci.second=ci.seconds=ri,ci.millisecond=ci.milliseconds=di,ci.utcOffset=// MOMENTS
// keepLocalTime = true means only change the timezone, without
// affecting the local hour. So 5:31:26 +0300 --[utcOffset(2, true)]-->
// 5:31:26 +0200 It is possible that 5:31:26 doesn't exist with offset
// +0200, so we adjust the time as needed, to be valid.
//
// Keeping the time actually adds/subtracts (one hour)
// from the actual represented time. That is why we call updateOffset
// a second time. In case it wants us to change the offset again
// _changeInProgress == true case, then we have to adjust, because
// there is no such time in the given timezone.
function(e,t,i){var o=this._offset||0,n;if(!this.isValid())return null==e?NaN:this;if(null!=e){if("string"!=typeof e)16>u(e)&&!i&&(e*=60);else if(e=gt(_a,e),null===e)return this;return!this._isUTC&&t&&(n=pt(this)),this._offset=e,this._isUTC=!0,null!=n&&this.add(n,"m"),o!==e&&(!t||this._changeInProgress?kt(this,ft(e-o,"m"),1,!1):!this._changeInProgress&&(this._changeInProgress=!0,a.updateOffset(this,!0),this._changeInProgress=null)),this}return this._isUTC?o:pt(this)},ci.utc=function(e){return this.utcOffset(0,e)},ci.local=function(e){return this._isUTC&&(this.utcOffset(0,e),this._isUTC=!1,e&&this.subtract(pt(this),"m")),this},ci.parseZone=function(){if(null!=this._tzm)this.utcOffset(this._tzm,!1,!0);else if("string"==typeof this._i){var e=gt(xa,this._i);null==e?this.utcOffset(0,!0):this.utcOffset(e)}return this},ci.hasAlignedHourOffset=function(e){return!!this.isValid()&&(e=e?nt(e).utcOffset():0,0==(this.utcOffset()-e)%60)},ci.isDST=function(){return this.utcOffset()>this.clone().month(0).utcOffset()||this.utcOffset()>this.clone().month(5).utcOffset()},ci.isLocal=function(){return!!this.isValid()&&!this._isUTC},ci.isUtcOffset=function(){return!!this.isValid()&&this._isUTC},ci.isUtc=mt,ci.isUTC=mt,ci.zoneAbbr=// MOMENTS
function(){return this._isUTC?"UTC":""},ci.zoneName=function(){return this._isUTC?"Coordinated Universal Time":""},ci.dates=W("dates accessor is deprecated. Use date instead.",ni),ci.months=W("months accessor is deprecated. Use month instead",me),ci.years=W("years accessor is deprecated. Use year instead",Ma),ci.zone=W("moment().zone is deprecated, use moment().utcOffset instead. http://momentjs.com/guides/#/warnings/zone/",function(e,t){return null==e?-this.utcOffset():("string"!=typeof e&&(e=-e),this.utcOffset(e,t),this)}),ci.isDSTShifted=W("isDSTShifted is deprecated. See http://momentjs.com/guides/#/warnings/dst-shifted/ for more information",function(){if(!h(this._isDSTShifted))return this._isDSTShifted;var e={};if(P(e,this),e=at(e),e._a){var t=e._isUTC?w(e._a):nt(e._a);this._isDSTShifted=this.isValid()&&0<F(e._a,t.toArray())}else this._isDSTShifted=!1;return this._isDSTShifted});var hi=H.prototype;hi.calendar=function(e,t,a){var i=this._calendar[e]||this._calendar.sameElse;return z(i)?i.call(t,a):i},hi.longDateFormat=function(e){var t=this._longDateFormat[e],a=this._longDateFormat[e.toUpperCase()];return t||!a?t:(this._longDateFormat[e]=a.replace(/MMMM|MM|DD|dddd/g,function(e){return e.slice(1)}),this._longDateFormat[e])},hi.invalidDate=function(){return this._invalidDate},hi.ordinal=function(e){return this._ordinal.replace("%d",e)},hi.preparse=Lt,hi.postformat=Lt,hi.relativeTime=function(e,t,a,i){var o=this._relativeTime[a];return z(o)?o(e,t,a,i):o.replace(/%d/i,e)},hi.pastFuture=function(e,t){var a=this._relativeTime[0<e?"future":"past"];return z(a)?a(t):a.replace(/%s/i,t)},hi.set=function(e){var t,a;for(a in e)t=e[a],z(t)?this[a]=t:this["_"+a]=t;this._config=e,this._dayOfMonthOrdinalParseLenient=new RegExp((this._dayOfMonthOrdinalParse.source||this._ordinalParse.source)+"|"+/\d{1,2}/.source)},hi.months=function(e,t){return e?o(this._months)?this._months[e.month()]:this._months[(this._months.isFormat||Ra).test(t)?"format":"standalone"][e.month()]:o(this._months)?this._months:this._months.standalone},hi.monthsShort=function(e,t){return e?o(this._monthsShort)?this._monthsShort[e.month()]:this._monthsShort[Ra.test(t)?"format":"standalone"][e.month()]:o(this._monthsShort)?this._monthsShort:this._monthsShort.standalone},hi.monthsParse=function(e,t,a){var o,n,s;if(this._monthsParseExact)return ue.call(this,e,t,a);// TODO: add sorting
// Sorting makes sure if one month (or abbr) is a prefix of another
// see sorting in computeMonthsParse
for(this._monthsParse||(this._monthsParse=[],this._longMonthsParse=[],this._shortMonthsParse=[]),o=0;12>o;o++){// test the regex
if(n=w([2e3,o]),a&&!this._longMonthsParse[o]&&(this._longMonthsParse[o]=new RegExp("^"+this.months(n,"").replace(".","")+"$","i"),this._shortMonthsParse[o]=new RegExp("^"+this.monthsShort(n,"").replace(".","")+"$","i")),a||this._monthsParse[o]||(s="^"+this.months(n,"")+"|^"+this.monthsShort(n,""),this._monthsParse[o]=new RegExp(s.replace(".",""),"i")),a&&"MMMM"===t&&this._longMonthsParse[o].test(e))return o;if(a&&"MMM"===t&&this._shortMonthsParse[o].test(e))return o;if(!a&&this._monthsParse[o].test(e))return o}},hi.monthsRegex=function(e){return this._monthsParseExact?(k(this,"_monthsRegex")||fe.call(this),e?this._monthsStrictRegex:this._monthsRegex):(k(this,"_monthsRegex")||(this._monthsRegex=va),this._monthsStrictRegex&&e?this._monthsStrictRegex:this._monthsRegex)},hi.monthsShortRegex=function(e){return this._monthsParseExact?(k(this,"_monthsRegex")||fe.call(this),e?this._monthsShortStrictRegex:this._monthsShortRegex):(k(this,"_monthsShortRegex")||(this._monthsShortRegex=va),this._monthsShortStrictRegex&&e?this._monthsShortStrictRegex:this._monthsShortRegex)},hi.week=// HELPERS
// LOCALES
function(e){return ke(e,this._week.dow,this._week.doy).week},hi.firstDayOfYear=function(){return this._week.doy},hi.firstDayOfWeek=function(){return this._week.dow},hi.weekdays=function(e,t){var a=o(this._weekdays)?this._weekdays:this._weekdays[e&&!0!==e&&this._weekdays.isFormat.test(t)?"format":"standalone"];return!0===e?De(a,this._week.dow):e?a[e.day()]:a},hi.weekdaysMin=function(e){return!0===e?De(this._weekdaysMin,this._week.dow):e?this._weekdaysMin[e.day()]:this._weekdaysMin},hi.weekdaysShort=function(e){return!0===e?De(this._weekdaysShort,this._week.dow):e?this._weekdaysShort[e.day()]:this._weekdaysShort},hi.weekdaysParse=function(e,t,a){var o,n,s;if(this._weekdaysParseExact)return Ce.call(this,e,t,a);for(this._weekdaysParse||(this._weekdaysParse=[],this._minWeekdaysParse=[],this._shortWeekdaysParse=[],this._fullWeekdaysParse=[]),o=0;7>o;o++){// test the regex
if(n=w([2e3,1]).day(o),a&&!this._fullWeekdaysParse[o]&&(this._fullWeekdaysParse[o]=new RegExp("^"+this.weekdays(n,"").replace(".","\\.?")+"$","i"),this._shortWeekdaysParse[o]=new RegExp("^"+this.weekdaysShort(n,"").replace(".","\\.?")+"$","i"),this._minWeekdaysParse[o]=new RegExp("^"+this.weekdaysMin(n,"").replace(".","\\.?")+"$","i")),this._weekdaysParse[o]||(s="^"+this.weekdays(n,"")+"|^"+this.weekdaysShort(n,"")+"|^"+this.weekdaysMin(n,""),this._weekdaysParse[o]=new RegExp(s.replace(".",""),"i")),a&&"dddd"===t&&this._fullWeekdaysParse[o].test(e))return o;if(a&&"ddd"===t&&this._shortWeekdaysParse[o].test(e))return o;if(a&&"dd"===t&&this._minWeekdaysParse[o].test(e))return o;if(!a&&this._weekdaysParse[o].test(e))return o}},hi.weekdaysRegex=function(e){return this._weekdaysParseExact?(k(this,"_weekdaysRegex")||Te.call(this),e?this._weekdaysStrictRegex:this._weekdaysRegex):(k(this,"_weekdaysRegex")||(this._weekdaysRegex=va),this._weekdaysStrictRegex&&e?this._weekdaysStrictRegex:this._weekdaysRegex)},hi.weekdaysShortRegex=function(e){return this._weekdaysParseExact?(k(this,"_weekdaysRegex")||Te.call(this),e?this._weekdaysShortStrictRegex:this._weekdaysShortRegex):(k(this,"_weekdaysShortRegex")||(this._weekdaysShortRegex=va),this._weekdaysShortStrictRegex&&e?this._weekdaysShortStrictRegex:this._weekdaysShortRegex)},hi.weekdaysMinRegex=function(e){return this._weekdaysParseExact?(k(this,"_weekdaysRegex")||Te.call(this),e?this._weekdaysMinStrictRegex:this._weekdaysMinRegex):(k(this,"_weekdaysMinRegex")||(this._weekdaysMinRegex=va),this._weekdaysMinStrictRegex&&e?this._weekdaysMinStrictRegex:this._weekdaysMinRegex)},hi.isPM=// LOCALES
function(e){// IE8 Quirks Mode & IE7 Standards Mode do not allow accessing strings like arrays
// Using charAt should be more compatible.
return"p"===(e+"").toLowerCase().charAt(0)},hi.meridiem=function(e,t,a){return 11<e?a?"pm":"PM":a?"am":"AM"}// MOMENTS
// Setting the hour should keep the time, because the user explicitly
// specified which hour they want. So trying to maintain the same hour (in
// a new timezone) makes sense. Adding/subtracting hours does not follow
// this rule.
,Fe("en",{dayOfMonthOrdinalParse:/\d{1,2}(th|st|nd|rd)/,ordinal:function ordinal(e){var t=e%10,a=1===R(e%100/10)?"th":1==t?"st":2==t?"nd":3==t?"rd":"th";return e+a}}),a.lang=W("moment.lang is deprecated. Use moment.locale instead.",Fe),a.langData=W("moment.langData is deprecated. Use moment.localeData instead.",We);var gi=u,ui=Ht("ms"),pi=Ht("s"),mi=Ht("m"),fi=Ht("h"),yi=Ht("d"),bi=Ht("w"),xi=Ht("M"),_i=Ht("Q"),ki=Ht("y"),vi=Bt("milliseconds"),wi=Bt("seconds"),Si=Bt("minutes"),Di=Bt("hours"),Ci=Bt("days"),Ti=Bt("months"),Pi=Bt("years"),Ai=n,Oi={ss:44,// a few seconds to seconds
s:45,// seconds to minute
m:45,// minutes to hour
h:22,// hours to day
d:26,// days to month
M:11// months to year
},Mi=u,Li=lt.prototype;return Li.isValid=function(){return this._isValid},Li.abs=function(){var e=this._data;return this._milliseconds=gi(this._milliseconds),this._days=gi(this._days),this._months=gi(this._months),e.milliseconds=gi(e.milliseconds),e.seconds=gi(e.seconds),e.minutes=gi(e.minutes),e.hours=gi(e.hours),e.months=gi(e.months),e.years=gi(e.years),this},Li.add=function(e,t){return Wt(this,e,t,1)}// supports only 2.0-style subtract(1, 's') or subtract(duration)
,Li.subtract=function(e,t){return Wt(this,e,t,-1)},Li.as=function(e){if(!this.isValid())return NaN;var t=this._milliseconds,a,i;if(e=E(e),"month"===e||"quarter"===e||"year"===e)switch(a=this._days+t/864e5,i=this._months+zt(a),e){case"month":return i;case"quarter":return i/3;case"year":return i/12;}else switch(a=this._days+n(Vt(this._months)),e){case"week":return a/7+t/6048e5;case"day":return a+t/864e5;case"hour":return 24*a+t/36e5;case"minute":return 1440*a+t/6e4;case"second":return 86400*a+t/1e3;// Math.floor prevents floating point math errors here
case"millisecond":return m(864e5*a)+t;default:throw new Error("Unknown unit "+e);}}// TODO: Use this.as('ms')?
,Li.asMilliseconds=ui,Li.asSeconds=pi,Li.asMinutes=mi,Li.asHours=fi,Li.asDays=yi,Li.asWeeks=bi,Li.asMonths=xi,Li.asQuarters=_i,Li.asYears=ki,Li.valueOf=function(){return this.isValid()?this._milliseconds+864e5*this._days+2592e6*(this._months%12)+31536e6*R(this._months/12):NaN},Li._bubble=function(){var e=this._milliseconds,t=this._days,a=this._months,i=this._data,o,n,s,l,d;return 0<=e&&0<=t&&0<=a||0>=e&&0>=t&&0>=a||(e+=864e5*Yt(Vt(a)+t),t=0,a=0),i.milliseconds=e%1e3,o=L(e/1e3),i.seconds=o%60,n=L(o/60),i.minutes=n%60,s=L(n/60),i.hours=s%24,t+=L(s/24),d=L(zt(t)),a+=d,t-=Yt(Vt(d)),l=L(a/12),a%=12,i.days=t,i.months=a,i.years=l,this},Li.clone=function(){return ft(this)},Li.get=function(e){return e=E(e),this.isValid()?this[e+"s"]():NaN},Li.milliseconds=vi,Li.seconds=wi,Li.minutes=Si,Li.hours=Di,Li.days=Ci,Li.weeks=function(){return L(this.days()/7)},Li.months=Ti,Li.years=Pi,Li.humanize=function(e){if(!this.isValid())return this.localeData().invalidDate();var t=this.localeData(),a=jt(this,!e,t);return e&&(a=t.pastFuture(+this,a)),t.postformat(a)},Li.toISOString=Gt,Li.toString=Gt,Li.toJSON=Gt,Li.locale=wt,Li.localeData=St,Li.toIsoString=W("toIsoString() is deprecated. Please use toISOString() instead (notice the capitals)",Gt),Li.lang=oi,q("X",0,0,"unix"),q("x",0,0,"valueOf"),J("x",ba),J("X",ka),ae("X",function(e,t,a){a._d=new Date(1e3*parseFloat(e,10))}),ae("x",function(e,t,a){a._d=new Date(R(e))}),a.version="2.24.0",function(e){qt=e}(nt),a.fn=ci,a.min=function(){var e=[].slice.call(arguments,0);return st("isBefore",e)},a.max=function(){var e=[].slice.call(arguments,0);return st("isAfter",e)},a.now=function now(){return Date.now?Date.now():+new Date},a.utc=w,a.unix=function(e){return nt(1e3*e)},a.months=function(e,t){return Ft(e,t,"months")},a.isDate=x,a.locale=Fe,a.invalid=T,a.duration=ft,a.isMoment=O,a.weekdays=function(e,t,a){return It(e,t,a,"weekdays")},a.parseZone=function(){return nt.apply(null,arguments).parseZone()},a.localeData=We,a.isDuration=dt,a.monthsShort=function(e,t){return Ft(e,t,"monthsShort")},a.weekdaysMin=function(e,t,a){return It(e,t,a,"weekdaysMin")},a.defineLocale=Ie,a.updateLocale=function(e,t){if(null!=t){var a=za,i,o;// MERGE
o=Re(e),null!=o&&(a=o._config),t=V(a,t),i=new H(t),i.parentLocale=Va[e],Va[e]=i,Fe(e)}else null!=Va[e]&&(null==Va[e].parentLocale?null!=Va[e]&&delete Va[e]:Va[e]=Va[e].parentLocale);return Va[e]},a.locales=Ye,a.weekdaysShort=function(e,t,a){return It(e,t,a,"weekdaysShort")},a.normalizeUnits=E,a.relativeTimeRounding=Ut,a.relativeTimeThreshold=function(e,t){return void 0!==Oi[e]&&(void 0===t?Oi[e]:(Oi[e]=t,"s"===e&&(Oi.ss=t-1),!0))},a.calendarFormat=function(e,t){var a=e.diff(t,"days",!0);return-6>a?"sameElse":-1>a?"lastWeek":0>a?"lastDay":1>a?"sameDay":2>a?"nextDay":7>a?"nextWeek":"sameElse"},a.prototype=ci,a.HTML5_FMT={DATETIME_LOCAL:"YYYY-MM-DDTHH:mm",// <input type="datetime-local" />
DATETIME_LOCAL_SECONDS:"YYYY-MM-DDTHH:mm:ss",// <input type="datetime-local" step="1" />
DATETIME_LOCAL_MS:"YYYY-MM-DDTHH:mm:ss.SSS",// <input type="datetime-local" step="0.001" />
DATE:"YYYY-MM-DD",// <input type="date" />
TIME:"HH:mm",// <input type="time" />
TIME_SECONDS:"HH:mm:ss",// <input type="time" step="1" />
TIME_MS:"HH:mm:ss.SSS",// <input type="time" step="0.001" />
WEEK:"GGGG-[W]WW",// <input type="week" />
MONTH:"YYYY-MM"// <input type="month" />
},a})}),x=t(function(e){/*!
	 * Chart.js v2.8.0
	 * https://www.chartjs.org
	 * (c) 2019 Chart.js Contributors
	 * Released under the MIT License
	 */(function(t,a){e.exports=a(function(){try{return y}catch(t){}}())})(this,function(e){var Pt=Number.MAX_SAFE_INTEGER,At=Number.MIN_SAFE_INTEGER,Ot=Math.asin,Mt=Number.POSITIVE_INFINITY,Lt=Math.sin,Rt=Math.cos,Ft=Math.sqrt,It=Math.atan2;function t(e){var t=e[0]/255,a=e[1]/255,i=e[2]/255,o=p(t,a,i),n=c(t,a,i),d=n-o,u,m,f;return n==o?u=0:t==n?u=(a-i)/d:a==n?u=2+(i-t)/d:i==n&&(u=4+(t-a)/d),u=p(60*u,360),0>u&&(u+=360),f=(o+n)/2,m=n==o?0:.5>=f?d/(n+o):d/(2-n-o),[u,100*m,100*f]}function a(e){var t=e[0],a=e[1],i=e[2],o=p(t,a,i),n=c(t,a,i),l=n-o,d,u,m;return u=0==n?0:1e3*(l/n)/10,n==o?d=0:t==n?d=(a-i)/l:a==n?d=2+(i-t)/l:i==n&&(d=4+(t-a)/l),d=p(60*d,360),0>d&&(d+=360),m=1e3*(n/255)/10,[d,u,m]}function i(e){var a=e[0],i=e[1],o=e[2],n=t(e)[0],s=1/255*p(a,p(i,o)),o=1-1/255*c(a,c(i,o));return[n,100*s,100*o]}function s(e){var t=e[0]/255,a=e[1]/255,i=e[2]/255,o,n,s,l;return l=p(1-t,1-a,1-i),o=(1-t-l)/(1-l)||0,n=(1-a-l)/(1-l)||0,s=(1-i-l)/(1-l)||0,[100*o,100*n,100*s,100*l]}function l(e){return zt[JSON.stringify(e)]}function h(e){var t=e[0]/255,a=e[1]/255,i=e[2]/255;// assume sRGB
t=.04045<t?d((t+.055)/1.055,2.4):t/12.92,a=.04045<a?d((a+.055)/1.055,2.4):a/12.92,i=.04045<i?d((i+.055)/1.055,2.4):i/12.92;var o=.4124*t+.3576*a+.1805*i,n=.2126*t+.7152*a+.0722*i,s=.0193*t+.1192*a+.9505*i;return[100*o,100*n,100*s]}function y(e){var t=h(e),i=t[0],o=t[1],n=t[2],s,c,u;return i/=95.047,o/=100,n/=108.883,i=.008856<i?d(i,1/3):7.787*i+16/116,o=.008856<o?d(o,1/3):7.787*o+16/116,n=.008856<n?d(n,1/3):7.787*n+16/116,s=116*o-16,c=500*(i-o),u=200*(o-n),[s,c,u]}function x(e){var t=e[0]/360,a=e[1]/100,o=e[2]/100,n,s,l,d,c;if(0==a)return c=255*o,[c,c,c];s=.5>o?o*(1+a):o+a-o*a,n=2*o-s,d=[0,0,0];for(var h=0;3>h;h++)l=t+1/3*-(h-1),0>l&&l++,1<l&&l--,c=1>6*l?n+6*(s-n)*l:1>2*l?s:2>3*l?n+6*((s-n)*(2/3-l)):n,d[h]=255*c;return d}function _(e){var a=e[0]/60,i=e[1]/100,o=e[2]/100,n=m(a)%6,s=a-m(a),l=255*o*(1-i),d=255*o*(1-i*s),c=255*o*(1-i*(1-s)),o=255*o;return 0==n?[o,c,l]:1==n?[d,o,l]:2==n?[l,o,c]:3==n?[l,d,o]:4==n?[c,l,o]:5==n?[o,l,d]:void 0}// http://dev.w3.org/csswg/css-color/#hwb-to-rgb
function v(e){var t=e[0]/360,a=e[1]/100,o=e[2]/100,s=a+o,l,d,c,h;// wh + bl cant be > 1
// linear interpolation
switch(1<s&&(a/=s,o/=s),l=m(6*t),d=1-o,c=6*t-l,0!=(1&l)&&(c=1-c),h=a+c*(d-a),l){default:case 6:case 0:r=d,g=h,b=a;break;case 1:r=h,g=d,b=a;break;case 2:r=a,g=d,b=h;break;case 3:r=a,g=h,b=d;break;case 4:r=h,g=a,b=d;break;case 5:r=d,g=a,b=h;}return[255*r,255*g,255*b]}function w(e){var t=e[0]/100,a=e[1]/100,i=e[2]/100,o=e[3]/100,n,s,l;return n=1-p(1,t*(1-o)+o),s=1-p(1,a*(1-o)+o),l=1-p(1,i*(1-o)+o),[255*n,255*s,255*l]}function S(e){var t=e[0]/100,a=e[1]/100,i=e[2]/100,o,n,s;return o=3.2406*t+-1.5372*a+-.4986*i,n=-.9689*t+1.8758*a+.0415*i,s=.0557*t+-.204*a+1.057*i,o=.0031308<o?1.055*d(o,1/2.4)-.055:o*=12.92,n=.0031308<n?1.055*d(n,1/2.4)-.055:n*=12.92,s=.0031308<s?1.055*d(s,1/2.4)-.055:s*=12.92,o=p(c(0,o),1),n=p(c(0,n),1),s=p(c(0,s),1),[255*o,255*n,255*s]}function D(e){var t=e[0],i=e[1],o=e[2],n,s,c;return t/=95.047,i/=100,o/=108.883,t=.008856<t?d(t,1/3):7.787*t+16/116,i=.008856<i?d(i,1/3):7.787*i+16/116,o=.008856<o?d(o,1/3):7.787*o+16/116,n=116*i-16,s=500*(t-i),c=200*(i-o),[n,s,c]}function C(e){var t=e[0],i=e[1],a=e[2],o,n,s,l;return 8>=t?(n=100*t/903.3,l=7.787*(n/100)+16/116):(n=100*d((t+16)/116,3),l=d(n/100,1/3)),o=.008856>=o/95.047?o=95.047*(i/500+l-16/116)/7.787:95.047*d(i/500+l,3),s=.008859>=s/108.883?s=108.883*(l-a/200-16/116)/7.787:108.883*d(l-a/200,3),[o,n,s]}function T(e){var t=e[0],i=e[1],a=e[2],n,s,l;return n=It(a,i),s=360*n/2/o,0>s&&(s+=360),l=Ft(i*i+a*a),[t,l,s]}function P(e){return S(C(e))}function A(e){var t=e[0],i=e[1],n=e[2],s,l,d;return d=2*(n/360)*o,s=i*Rt(d),l=i*Lt(d),[t,s,l]}function O(e){return Yt[e]}function M(e){if(e){var t=/^#([a-fA-F0-9]{3,4})$/i,o=/^#([a-fA-F0-9]{6}([a-fA-F0-9]{2})?)$/i,s=/^rgba?\(\s*([+-]?\d+)\s*,\s*([+-]?\d+)\s*,\s*([+-]?\d+)\s*(?:,\s*([+-]?[\d\.]+)\s*)?\)$/i,l=/^rgba?\(\s*([+-]?[\d\.]+)\%\s*,\s*([+-]?[\d\.]+)\%\s*,\s*([+-]?[\d\.]+)\%\s*(?:,\s*([+-]?[\d\.]+)\s*)?\)$/i,d=/(\w+)/,c=[0,0,0],h=1,u=e.match(t),p="";if(u){u=u[1],p=u[3];for(var m=0;m<c.length;m++)c[m]=parseInt(u[m]+u[m],16);p&&(h=n(100*(parseInt(p+p,16)/255))/100)}else if(u=e.match(o)){p=u[2],u=u[1];for(var m=0;m<c.length;m++)c[m]=parseInt(u.slice(2*m,2*m+2),16);p&&(h=n(100*(parseInt(p,16)/255))/100)}else if(u=e.match(s)){for(var m=0;m<c.length;m++)c[m]=parseInt(u[m+1]);h=parseFloat(u[4])}else if(u=e.match(l)){for(var m=0;m<c.length;m++)c[m]=n(2.55*parseFloat(u[m+1]));h=parseFloat(u[4])}else if(u=e.match(d)){if("transparent"==u[1])return[0,0,0,0];if(c=Gt[u[1]],!c)return}for(var m=0;m<c.length;m++)c[m]=Y(c[m],0,255);return h=h||0==h?Y(h,0,1):1,c[3]=h,c}}function L(e){if(e){var t=/^hsla?\(\s*([+-]?\d+)(?:deg)?\s*,\s*([+-]?[\d\.]+)%\s*,\s*([+-]?[\d\.]+)%\s*(?:,\s*([+-]?[\d\.]+)\s*)?\)/,i=e.match(t);if(i){var o=parseFloat(i[4]),n=Y(parseInt(i[1]),0,360),d=Y(parseFloat(i[2]),0,100),s=Y(parseFloat(i[3]),0,100),l=Y(isNaN(o)?1:o,0,1);return[n,d,s,l]}}}function R(e){if(e){var t=/^hwb\(\s*([+-]?\d+)(?:deg)?\s*,\s*([+-]?[\d\.]+)%\s*,\s*([+-]?[\d\.]+)%\s*(?:,\s*([+-]?[\d\.]+)\s*)?\)/,i=e.match(t);if(i){var o=parseFloat(i[4]),n=Y(parseInt(i[1]),0,360),s=Y(parseFloat(i[2]),0,100),l=Y(parseFloat(i[3]),0,100),d=Y(isNaN(o)?1:o,0,1);return[n,s,l,d]}}}function F(e,t){return void 0===t&&(t=void 0===e[3]?1:e[3]),"rgba("+e[0]+", "+e[1]+", "+e[2]+", "+t+")"}function I(e,t){var a=n(100*(e[0]/255)),i=n(100*(e[1]/255)),o=n(100*(e[2]/255));return"rgba("+a+"%, "+i+"%, "+o+"%, "+(t||e[3]||1)+")"}function W(e,t){return void 0===t&&(t=void 0===e[3]?1:e[3]),"hsla("+e[0]+", "+e[1]+"%, "+e[2]+"%, "+t+")"}// hwb is a bit different than rgb(a) & hsl(a) since there is no alpha specific syntax
// (hwb have alpha optional & 1 is default value)
// helpers
function Y(e,t,a){return p(c(t,e),a)}function z(e){var t=e.toString(16).toUpperCase();return 2>t.length?"0"+t:t}//create a list of reverse color names
/**
	 * Converts the given font object into a CSS font string.
	 * @param {object} font - A font object.
	 * @return {string} The CSS font string. See https://developer.mozilla.org/en-US/docs/Web/CSS/font
	 * @private
	 */function V(e){return!e||Qt.isNullOrUndef(e.size)||Qt.isNullOrUndef(e.family)?null:(e.style?e.style+" ":"")+(e.weight?e.weight+" ":"")+e.size+"px "+e.family}/**
	 * @alias Chart.helpers.options
	 * @namespace
	 */function H(e,t,a,o){var n=Object.keys(a),s,l,d,c,h,u,p,m,f;for(s=0,l=n.length;s<l;++s)if(d=n[s],u=a[d],t.hasOwnProperty(d)||(t[d]=u),c=t[d],c!==u&&"_"!==d[0]){if(e.hasOwnProperty(d)||(e[d]=c),h=e[d],p=_typeof(u),p===_typeof(h))if("string"===p){if(m=$t(h),m.valid&&(f=$t(u),f.valid)){t[d]=f.mix(m,o).rgbString();continue}}else if(da.isFinite(h)&&da.isFinite(u)){t[d]=h+(u-h)*o;continue}t[d]=u}}/**
	 * Hooks the array methods that add or remove values ('push', pop', 'shift', 'splice',
	 * 'unshift') and notify the listener AFTER the array has been altered. Listeners are
	 * called on the 'onData*' callbacks (e.g. onDataPush, etc.) with same arguments.
	 */function B(e,t){return e._chartjs?void e._chartjs.listeners.push(t):void(Object.defineProperty(e,"_chartjs",{configurable:!0,enumerable:!1,value:{listeners:[t]}}),fa.forEach(function(t){var a="onData"+t.charAt(0).toUpperCase()+t.slice(1),i=e[t];Object.defineProperty(e,t,{configurable:!0,enumerable:!1,value:function value(){var t=Array.prototype.slice.call(arguments),o=i.apply(this,t);return da.each(e._chartjs.listeners,function(e){"function"==typeof e[a]&&e[a].apply(e,t)}),o}})}))}/**
	 * Removes the given array event listener and cleanup extra attached properties (such as
	 * the _chartjs stub and overridden methods) if array doesn't have any more listeners.
	 */function E(e,t){var a=e._chartjs;if(a){var i=a.listeners,o=i.indexOf(t);-1!==o&&i.splice(o,1),0<i.length||(fa.forEach(function(t){delete e[t]}),delete e._chartjs)}}// Base class for all dataset controllers (line, bar, etc)
function j(e){var t=this._view;return!!t&&u(e-t.x)<t.radius+t.hitRadius}function U(e){return e&&void 0!==e.width}/**
	 * Helper function to get the bounds of the bar regardless of the orientation
	 * @param bar {Chart.Element.Rectangle} the bar
	 * @return {Bounds} bounds of the bar
	 * @private
	 */function N(e){var t,a,i,o,n;return U(e)?(n=e.width/2,t=e.x-n,a=e.x+n,i=p(e.y,e.base),o=c(e.y,e.base)):(n=e.height/2,t=p(e.x,e.base),a=c(e.x,e.base),i=e.y-n,o=e.y+n),{left:t,top:i,right:a,bottom:o}}function G(e,t,a){return e===t?a:e===a?t:e}function q(e){var t=e.borderSkipped,a={};return t?(e.horizontal?e.base>e.x&&(t=G(t,"left","right")):e.base<e.y&&(t=G(t,"bottom","top")),a[t]=!0,a):a}function Z(e,a,i){var o=e.borderWidth,n=q(e),s,d,c,h;return da.isObject(o)?(s=+o.top||0,d=+o.right||0,c=+o.bottom||0,h=+o.left||0):s=d=c=h=+o||0,{t:n.top||0>s?0:s>i?i:s,r:n.right||0>d?0:d>a?a:d,b:n.bottom||0>c?0:c>i?i:c,l:n.left||0>h?0:h>a?a:h}}function X(e){var t=N(e),a=t.right-t.left,i=t.bottom-t.top,o=Z(e,a/2,i/2);return{outer:{x:t.left,y:t.top,w:a,h:i},inner:{x:t.left+o.l,y:t.top+o.t,w:a-o.l-o.r,h:i-o.t-o.b}}}function K(e,t,a){var i=null===t,o=null===a,n=!(!e||i&&o)&&N(e);return n&&(i||t>=n.left&&t<=n.right)&&(o||a>=n.top&&a<=n.bottom)}/**
	 * Computes the "optimal" sample size to maintain bars equally sized while preventing overlap.
	 * @private
	 */function $(e,t){var a=e.isHorizontal()?e.width:e.height,o=e.getTicks(),n,s,l,d;for(l=1,d=t.length;l<d;++l)a=p(a,u(t[l]-t[l-1]));for(l=0,d=o.length;l<d;++l)s=e.getPixelForTick(l),a=0<l?p(a,s-n):a,n=s;return a}/**
	 * Computes an "ideal" category based on the absolute bar thickness or, if undefined or null,
	 * uses the smallest interval (see computeMinSampleSize) that prevents bar overlapping. This
	 * mode currently always generates bars equally sized (until we introduce scriptable options?).
	 * @private
	 */function J(e,t,a){var i=a.barThickness,o=t.stackCount,n=t.pixels[e],s,l;return da.isNullOrUndef(i)?(s=t.min*a.categoryPercentage,l=a.barPercentage):(s=i*o,l=1),{chunk:s/o,ratio:l,start:n-s/2}}/**
	 * Computes an "optimal" category that globally arranges bars side by side (no gap when
	 * percentage options are 1), based on the previous and following categories. This mode
	 * generates bars with different widths when data are not evenly spaced.
	 * @private
	 */function Q(e,t,a){var i=t.pixels,o=i[e],n=0<e?i[e-1]:null,s=e<i.length-1?i[e+1]:null,l=a.categoryPercentage,d,c;return null===n&&(n=o-(null===s?t.end-t.start:s-o)),null===s&&(s=o+o-n),d=o-(o-p(n,s))/2*l,c=u(s-n)/2*l,{chunk:c/t.stackCount,ratio:a.barPercentage,start:d}}function ee(e,t){return za(e.showLine,t.showLines)}/**
	 * Helper function to get relative position for an event
	 * @param {Event|IEvent} event - The event to get the position for
	 * @param {Chart} chart - The chart
	 * @returns {object} the event position
	 */function te(t,e){return t.native?{x:t.x,y:t.y}:da.getRelativePosition(t,e)}/**
	 * Helper function to traverse all of the visible elements in the chart
	 * @param {Chart} chart - the chart
	 * @param {function} handler - the callback to execute for each visible item
	 */function ae(e,t){var a=e.data.datasets,o,n,s,l,d;for(n=0,l=a.length;n<l;++n)if(e.isDatasetVisible(n))for(o=e.getDatasetMeta(n),s=0,d=o.data.length;s<d;++s){var c=o.data[s];c._view.skip||t(c)}}/**
	 * Helper function to get the items that intersect the event position
	 * @param {ChartElement[]} items - elements to filter
	 * @param {object} position - the point to be nearest to
	 * @return {ChartElement[]} the nearest items
	 */function ie(e,t){var a=[];return ae(e,function(e){e.inRange(t.x,t.y)&&a.push(e)}),a}/**
	 * Helper function to get the items nearest to the event position considering all visible items in teh chart
	 * @param {Chart} chart - the chart to look at elements from
	 * @param {object} position - the point to be nearest to
	 * @param {boolean} intersect - if true, only consider items that intersect the position
	 * @param {function} distanceMetric - function to provide the distance between points
	 * @return {ChartElement[]} the nearest items
	 */function oe(e,t,a,i){var o=Mt,n=[];return ae(e,function(e){if(!a||e.inRange(t.x,t.y)){var s=e.getCenterPoint(),l=i(t,s);l<o?(n=[e],o=l):l===o&&n.push(e)}}),n}/**
	 * Get a distance metric function for two points based on the
	 * axis mode setting
	 * @param {string} axis - the axis mode. x|y|xy
	 */function ne(e){var t=-1!==e.indexOf("x"),a=-1!==e.indexOf("y");return function(e,i){var o=t?u(e.x-i.x):0,n=a?u(e.y-i.y):0;return Ft(d(o,2)+d(n,2))}}function se(t,a,e){var i=te(a,t);// Default axis for index mode is 'x' to match old behaviour
e.axis=e.axis||"x";var o=ne(e.axis),n=e.intersect?ie(t,i):oe(t,i,!1,o),s=[];return n.length?(t.data.datasets.forEach(function(e,a){if(t.isDatasetVisible(a)){var i=t.getDatasetMeta(a),o=i.data[n[0]._index];o&&!o._view.skip&&s.push(o)}}),s):[]}/**
	 * @interface IInteractionOptions
	 */ /**
	 * If true, only consider items that intersect the point
	 * @name IInterfaceOptions#boolean
	 * @type Boolean
	 */ /**
	 * Contains interaction related functions
	 * @namespace Chart.Interaction
	 */function re(e,t){return da.where(e,function(e){return e.position===t})}function le(e,t){e.forEach(function(e,t){return e._tmpIndex_=t,e}),e.sort(function(e,a){var i=t?a:e,o=t?e:a;return i.weight===o.weight?i._tmpIndex_-o._tmpIndex_:i.weight-o.weight}),e.forEach(function(e){delete e._tmpIndex_})}function de(e){var t=0,a=0,i=0,o=0;return da.each(e,function(e){if(e.getPadding){var n=e.getPadding();t=c(t,n.top),a=c(a,n.left),i=c(i,n.bottom),o=c(o,n.right)}}),{top:t,left:a,bottom:i,right:o}}function ce(e,t){da.each(e,function(e){t[e.position]+=e.isHorizontal()?e.height:e.width})}/**
	 * The "used" size is the final value of a dimension property after all calculations have
	 * been performed. This method uses the computed style of `element` but returns undefined
	 * if the computed style is not expressed in pixels. That can happen in some cases where
	 * `element` has a size relative to its parent and this last one is not yet displayed,
	 * for example because of `display: none` on a parent node.
	 * @see https://developer.mozilla.org/en-US/docs/Web/CSS/used_value
	 * @returns {number} Size in pixels or undefined if unknown.
	 */function he(e,t){var a=da.getStyle(e,t),i=a&&a.match(/^(\d+)(\.\d+)?px$/);return i?+i[1]:void 0}/**
	 * Initializes the canvas style and render size without modifying the canvas display size,
	 * since responsiveness is handled by the controller.resize() method. The config is used
	 * to determine the aspect ratio to apply in case no explicit height has been specified.
	 */function ge(e,t){var a=e.style,i=e.getAttribute("height"),o=e.getAttribute("width");// NOTE(SB) canvas.getAttribute('width') !== canvas.width: in the first case it
// returns null or '' if no explicit value has been set to the canvas attribute.
if(e.$chartjs={initial:{height:i,width:o,style:{display:a.display,height:a.height,width:a.width}}},a.display=a.display||"block",null===o||""===o){var n=he(e,"width");void 0!==n&&(e.width=n)}if(null===i||""===i)if(""===e.style.height)e.height=e.width/(t.options.aspectRatio||2);else{var s=he(e,"height");void 0!==n&&(e.height=s)}return e}/**
	 * Detects support for options object argument in addEventListener.
	 * https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener#Safely_detecting_option_support
	 * @private
	 */function ue(e,t,a){e.addEventListener(t,a,ii)}function pe(e,t,a){e.removeEventListener(t,a,ii)}function me(e,t,a,i,o){return{type:e,chart:t,native:o||null,x:void 0===a?null:a,y:void 0===i?null:i}}function fe(e,t){var a=ti[e.type]||e.type,i=da.getRelativePosition(e,t);return me(a,t,i.x,i.y,e)}function ye(e,t){var a=!1,i=[];return function(){i=Array.prototype.slice.call(arguments),t=t||this,a||(a=!0,da.requestAnimFrame.call(window,function(){a=!1,e.apply(t,i)}))}}function be(e){var t=document.createElement("div");return t.className=e||"",t}// Implementation based on https://github.com/marcj/css-element-queries
function xe(e){var t=be("chartjs-size-monitor"),a=be("chartjs-size-monitor-expand"),i=be("chartjs-size-monitor-shrink");// NOTE(SB) Don't use innerHTML because it could be considered unsafe.
// https://github.com/chartjs/Chart.js/issues/5902
a.appendChild(be()),i.appendChild(be()),t.appendChild(a),t.appendChild(i),t._reset=function(){a.scrollLeft=1000000,a.scrollTop=1000000,i.scrollLeft=1000000,i.scrollTop=1000000};var o=function(){t._reset(),e()};return ue(a,"scroll",o.bind(a,"expand")),ue(i,"scroll",o.bind(i,"shrink")),t}// https://davidwalsh.name/detect-node-insertion
function _e(e,t){var a=e.$chartjs||(e.$chartjs={}),i=a.renderProxy=function(a){"chartjs-render-animation"===a.animationName&&t()};da.each(ei,function(t){ue(e,t,i)}),a.reflow=!!e.offsetParent,e.classList.add("chartjs-render-monitor")}function ke(e){var t=e.$chartjs||{},a=t.renderProxy;a&&(da.each(ei,function(t){pe(e,t,a)}),delete t.renderProxy),e.classList.remove("chartjs-render-monitor")}function ve(e,t,a){var i=e.$chartjs||(e.$chartjs={}),o=i.resizer=xe(ye(function(){if(i.resizer){var o=a.options.maintainAspectRatio&&e.parentNode,n=o?o.clientWidth:0;t(me("resize",a)),o&&o.clientWidth<n&&a.canvas&&t(me("resize",a))}}));// Let's keep track of this added resizer and thus avoid DOM query when removing it.
_e(e,function(){if(i.resizer){var t=e.parentNode;t&&t!==o.parentNode&&t.insertBefore(o,t.firstChild),o._reset()}})}function we(e){var t=e.$chartjs||{},a=t.resizer;delete t.resizer,ke(e),a&&a.parentNode&&a.parentNode.removeChild(a)}function Se(e,t){// https://stackoverflow.com/q/3922139
var a=e._style||document.createElement("style");e._style||(e._style=a,t="/* Chart.js */\n"+t,a.setAttribute("type","text/css"),document.getElementsByTagName("head")[0].appendChild(a)),a.appendChild(document.createTextNode(t))}// Helper to push or concat based on if the 2nd parameter is an array or not
function De(e,t){return t&&(da.isArray(t)?Array.prototype.push.apply(e,t):e.push(t)),e}/**
	 * Returns array of strings split by newline
	 * @param {string} value - The value to split by newline.
	 * @returns {string[]} value if newline present - Returned from String split() method
	 * @function
	 */function Ce(e){return("string"==typeof e||e instanceof String)&&-1<e.indexOf("\n")?e.split("\n"):e}/**
	 * Private helper to create a tooltip item model
	 * @param element - the chart element (point, arc, bar) to create the tooltip item for
	 * @return new tooltip item
	 */function Te(e){var t=e._xScale,a=e._yScale||e._scale,i=e._index,o=e._datasetIndex,n=e._chart.getDatasetMeta(o).controller,s=n._getIndexScale(),l=n._getValueScale();return{xLabel:t?t.getLabelForIndex(i,o):"",yLabel:a?a.getLabelForIndex(i,o):"",label:s?""+s.getLabelForIndex(i,o):"",value:l?""+l.getLabelForIndex(i,o):"",index:i,datasetIndex:o,x:e._model.x,y:e._model.y}}/**
	 * Helper to get the reset model for the tooltip
	 * @param tooltipOpts {object} the tooltip options
	 */function Pe(e){var t=ra.global;return{// Positioning
xPadding:e.xPadding,yPadding:e.yPadding,xAlign:e.xAlign,yAlign:e.yAlign,// Body
bodyFontColor:e.bodyFontColor,_bodyFontFamily:di(e.bodyFontFamily,t.defaultFontFamily),_bodyFontStyle:di(e.bodyFontStyle,t.defaultFontStyle),_bodyAlign:e.bodyAlign,bodyFontSize:di(e.bodyFontSize,t.defaultFontSize),bodySpacing:e.bodySpacing,// Title
titleFontColor:e.titleFontColor,_titleFontFamily:di(e.titleFontFamily,t.defaultFontFamily),_titleFontStyle:di(e.titleFontStyle,t.defaultFontStyle),titleFontSize:di(e.titleFontSize,t.defaultFontSize),_titleAlign:e.titleAlign,titleSpacing:e.titleSpacing,titleMarginBottom:e.titleMarginBottom,// Footer
footerFontColor:e.footerFontColor,_footerFontFamily:di(e.footerFontFamily,t.defaultFontFamily),_footerFontStyle:di(e.footerFontStyle,t.defaultFontStyle),footerFontSize:di(e.footerFontSize,t.defaultFontSize),_footerAlign:e.footerAlign,footerSpacing:e.footerSpacing,footerMarginTop:e.footerMarginTop,// Appearance
caretSize:e.caretSize,cornerRadius:e.cornerRadius,backgroundColor:e.backgroundColor,opacity:0,legendColorBackground:e.multiKeyBackground,displayColors:e.displayColors,borderColor:e.borderColor,borderWidth:e.borderWidth}}/**
	 * Get the size of the tooltip
	 */function Ae(e,t){var a=e._chart.ctx,i=2*t.yPadding,o=0,n=t.body,s=n.reduce(function(e,t){return e+t.before.length+t.lines.length+t.after.length},0);s+=t.beforeBody.length+t.afterBody.length;var l=t.title.length,d=t.footer.length,h=t.titleFontSize,u=t.bodyFontSize,p=t.footerFontSize;i+=l*h,i+=l?(l-1)*t.titleSpacing:0,i+=l?t.titleMarginBottom:0,i+=s*u,i+=s?(s-1)*t.bodySpacing:0,i+=d?t.footerMarginTop:0,i+=d*p,i+=d?(d-1)*t.footerSpacing:0;// Footer Line Spacing
// Title width
var m=0,f=function(e){o=c(o,a.measureText(e).width+m)};return a.font=da.fontString(h,t._titleFontStyle,t._titleFontFamily),da.each(t.title,f),a.font=da.fontString(u,t._bodyFontStyle,t._bodyFontFamily),da.each(t.beforeBody.concat(t.afterBody),f),m=t.displayColors?u+2:0,da.each(n,function(e){da.each(e.before,f),da.each(e.lines,f),da.each(e.after,f)}),m=0,a.font=da.fontString(p,t._footerFontStyle,t._footerFontFamily),da.each(t.footer,f),o+=2*t.xPadding,{width:o,height:i}}/**
	 * Helper to get the alignment of a tooltip given the size
	 */function Oe(e,t){var a=e._model,i=e._chart,o=e._chart.chartArea,n="center",s="center";a.y<t.height?s="top":a.y>i.height-t.height&&(s="bottom");var l=(o.left+o.right)/2,d=(o.top+o.bottom)/2,c,h,u,p,m;// functions to determine left, right alignment
"center"===s?(c=function(e){return e<=l},h=function(e){return e>l}):(c=function(e){return e<=t.width/2},h=function(e){return e>=i.width-t.width/2}),u=function(e){return e+t.width+a.caretSize+a.caretPadding>i.width},p=function(e){return 0>e-t.width-a.caretSize-a.caretPadding},m=function(e){return e<=d?"top":"bottom"},c(a.x)?(n="left",u(a.x)&&(n="center",s=m(a.y))):h(a.x)&&(n="right",p(a.x)&&(n="center",s=m(a.y)));var f=e._options;return{xAlign:f.xAlign?f.xAlign:n,yAlign:f.yAlign?f.yAlign:s}}/**
	 * Helper to get the location a tooltip needs to be placed at given the initial position (via the vm) and the size and alignment
	 */function Me(e,t,a,i){// Background Position
var o=e.x,n=e.y,s=e.caretSize,l=e.caretPadding,d=e.cornerRadius,c=a.xAlign,h=a.yAlign,u=s+l,p=d+l;return"right"===c?o-=t.width:"center"===c&&(o-=t.width/2,o+t.width>i.width&&(o=i.width-t.width),0>o&&(o=0)),"top"===h?n+=u:"bottom"===h?n-=t.height+u:n-=t.height/2,"center"===h?"left"===c?o+=u:"right"===c&&(o-=u):"left"===c?o-=p:"right"===c&&(o+=p),{x:o,y:n}}function Le(e,t){return"center"===t?e.x+e.width/2:"right"===t?e.x+e.width-e.xPadding:e.x+e.xPadding}/**
	 * Helper to build before and after body lines
	 */function Re(e){return De([],Ce(e))}/**
	 * Recursively merge the given config objects representing the `scales` option
	 * by incorporating scale defaults in `xAxes` and `yAxes` array items, then
	 * returns a deep copy of the result, thus doesn't alter inputs.
	 */function Fe()/* config objects ... */{return da.merge({},[].slice.call(arguments),{merger:function merger(e,t,a,o){if("xAxes"===e||"yAxes"===e){var n=a[e].length,s,l,d;for(t[e]||(t[e]=[]),s=0;s<n;++s)d=a[e][s],l=ui(d.type,"xAxes"===e?"category":"linear"),s>=t[e].length&&t[e].push({}),!t[e][s].type||d.type&&d.type!==t[e][s].type?da.merge(t[e][s],[li.getScaleDefaults(l),d]):da.merge(t[e][s],d)}else da._merger(e,t,a,o)}})}/**
	 * Recursively merge the given config objects as the root options by handling
	 * default scale options for the `scales` and `scale` properties, then returns
	 * a deep copy of the result, thus doesn't alter inputs.
	 */function Ie()/* config objects ... */{return da.merge({},[].slice.call(arguments),{merger:function merger(e,t,a,i){var o=t[e]||{},n=a[e];"scales"===e?t[e]=Fe(o,n):"scale"===e?t[e]=da.merge(o,[li.getScaleDefaults(n.type),n]):da._merger(e,t,a,i)}})}function We(e){e=e||{};// Do NOT use mergeConfig for the data object because this method merges arrays
// and so would change references to labels and datasets, preventing data updates.
var t=e.data=e.data||{};return t.datasets=t.datasets||[],t.labels=t.labels||[],e.options=Ie(ra.global,ra[e.type],e.options||{}),e}function Ye(e){var t=e.options;da.each(e.scales,function(t){Xa.removeBox(e,t)}),t=Ie(ra.global,ra[e.config.type],t),e.options=e.config.options=t,e.ensureScalesHaveIDs(),e.buildOrUpdateScales(),e.tooltip._options=t.tooltips,e.tooltip.initialize()}function ze(e){return"top"===e||"bottom"===e}function Ve(){throw new Error("This method is not implemented: either no adapter can be found or an incomplete integration was provided.")}/**
	 * Date adapter (current used by the time scale)
	 * @namespace Chart._adapters._date
	 * @memberof Chart._adapters
	 * @private
	 */ /**
	 * Currently supported unit string values.
	 * @typedef {('millisecond'|'second'|'minute'|'hour'|'day'|'week'|'month'|'quarter'|'year')}
	 * @memberof Chart._adapters._date
	 * @name Unit
	 */ /**
	 * @class
	 */function He(e){this.options=e||{}}function Be(e){var t=[],a,o;for(a=0,o=e.length;a<o;++a)t.push(e[a].label);return t}function Ee(e,t,a){var i=e.getPixelForTick(t);return a&&(1===e.getTicks().length?i-=e.isHorizontal()?c(i-e.left,e.right-i):c(i-e.top,e.bottom-i):0===t?i-=(e.getPixelForTick(1)-i)/2:i-=(i-e.getPixelForTick(t-1))/2),i}function je(e,t,a){return da.isArray(t)?da.longestText(e,a,t):e.measureText(t).width}/**
	 * Generate a set of linear ticks
	 * @param generationOptions the options used to generate the ticks
	 * @param dataRange the range of the data
	 * @returns {number[]} array of tick values
	 */function Ue(e,t){var a=[],i=e.stepSize,o=i||1,s=e.maxTicks-1,l=e.min,c=e.max,h=e.precision,u=t.min,p=t.max,y=da.niceNum((p-u)/s/o)*o,x,_,k,v;// To get a "nice" value for the tick spacing, we will use the appropriately named
// "nice number" algorithm. See https://stackoverflow.com/questions/8506881/nice-label-algorithm-for-charts-with-minimum-ticks
// for details.
// Beyond MIN_SPACING floating point numbers being to lose precision
// such that we can't do the math necessary to generate ticks
if(y<1e-14&&Si(l)&&Si(c))return[u,p];v=f(p/y)-m(u/y),v>s&&(y=da.niceNum(v*y/s/o)*o),i||Si(h)?x=d(10,da._decimalPlaces(y)):(x=d(10,h),y=f(y*x)/x),_=m(u/y)*y,k=f(p/y)*y,i&&(!Si(l)&&da.almostWhole(l/y,y/1e3)&&(_=l),!Si(c)&&da.almostWhole(c/y,y/1e3)&&(k=c)),v=(k-_)/y,v=da.almostEquals(v,n(v),y/1e3)?n(v):f(v),_=n(_*x)/x,k=n(k*x)/x,a.push(Si(l)?_:l);for(var w=1;w<v;++w)a.push(n((_+w*y)*x)/x);return a.push(Si(c)?k:c),a}/**
	 * Generate a set of logarithmic ticks
	 * @param generationOptions the options used to generate the ticks
	 * @param dataRange the range of the data
	 * @returns {number[]} array of tick values
	 */function Ne(e,t){var a=[],i=Pi(e.min,d(10,m(da.log10(t.min)))),o=m(da.log10(t.max)),s=f(t.max/d(10,o)),l,c;0===i?(l=m(da.log10(t.minNotZero)),c=m(t.minNotZero/d(10,l)),a.push(i),i=c*d(10,l)):(l=m(da.log10(i)),c=m(i/d(10,l)));var h=0>l?d(10,u(l)):1;do a.push(i),++c,10===c&&(c=1,++l,h=0<=l?1:h),i=n(c*d(10,l)*h)/h;while(l<o||l===o&&c<s);var p=Pi(e.max,i);return a.push(p),a}// TODO(v3): change this to positiveOrDefault
function Ge(e,t){return da.isFinite(e)&&0<=e?e:t}function qe(e){var t=e.options;return t.angleLines.display||t.pointLabels.display?e.chart.data.labels.length:0}function Ze(e){var t=e.ticks;return t.display&&e.display?Mi(t.fontSize,ra.global.defaultFontSize)+2*t.backdropPaddingY:0}function Xe(e,t,a){return da.isArray(a)?{w:da.longestText(e,e.font,a),h:a.length*t}:{w:e.measureText(a).width,h:t}}function Ke(e,t,a,i,o){return e===i||e===o?{start:t-a/2,end:t+a/2}:e<i||e>o?{start:t-a,end:t}:{start:t,end:t+a}}/**
	 * Helper function to fit a radial linear scale with point labels
	 */function $e(e){// Right, this is really confusing and there is a lot of maths going on here
// The gist of the problem is here: https://gist.github.com/nnnick/696cc9c55f4b0beb8fe9
//
// Reaction: https://dl.dropboxusercontent.com/u/34601363/toomuchscience.gif
//
// Solution:
//
// We assume the radius of the polygon is half the size of the canvas at first
// at each index we check if the text overlaps.
//
// Where it does, we store that angle and that index.
//
// After finding the largest index and angle we calculate how much we need to remove
// from the shape radius to move the point inwards by that x.
//
// We average the left and right distances to get the maximum shape radius that can fit in the box
// along with labels.
//
// Once we have that, we can find the centre point for the chart, by taking the x text protrusion
// on each side, removing that from the size, halving it and adding the left x protrusion width.
//
// This will mean we have a shape fitted to the canvas, as large as it can be with the labels
// and position it in the most space efficient manner
//
// https://dl.dropboxusercontent.com/u/34601363/yeahscience.gif
var t=da.options._parseFont(e.options.pointLabels),a={l:0,r:e.width,t:0,b:e.height-e.paddingTop},o={},n,s,l;// Get maximum radius of the polygon. Either half the height (minus the text width) or half the width.
// Use this to calculate the offset + change. - Make sure L/R protrusion is at least 0 to stop issues with centre points
e.ctx.font=t.string,e._pointLabelSizes=[];var d=qe(e);for(n=0;n<d;n++){l=e.getPointPosition(n,e.drawingArea+5),s=Xe(e.ctx,t.lineHeight,e.pointLabels[n]||""),e._pointLabelSizes[n]=s;// Add quarter circle to make degree 0 mean top of circle
var c=e.getIndexAngle(n),h=da.toDegrees(c)%360,u=Ke(h,l.x,s.w,0,180),p=Ke(h,l.y,s.h,90,270);u.start<a.l&&(a.l=u.start,o.l=c),u.end>a.r&&(a.r=u.end,o.r=c),p.start<a.t&&(a.t=p.start,o.t=c),p.end>a.b&&(a.b=p.end,o.b=c)}e.setReductions(e.drawingArea,a,o)}function Je(e){return 0===e||180===e?"center":180>e?"left":"right"}function Qe(e,t,a,o){var n=a.y+o/2,s,l;if(da.isArray(t))for(s=0,l=t.length;s<l;++s)e.fillText(t[s],a.x,n),n+=o;else e.fillText(t,a.x,n)}function et(e,t,a){90===e||270===e?a.y-=t.h/2:(270<e||90>e)&&(a.y-=t.h)}function tt(e){var t=e.ctx,a=e.options,o=a.angleLines,n=a.gridLines,s=a.pointLabels,l=Mi(o.lineWidth,n.lineWidth),d=Mi(o.color,n.color),c=Ze(a);t.save(),t.lineWidth=l,t.strokeStyle=d,t.setLineDash&&(t.setLineDash(Ri([o.borderDash,n.borderDash,[]])),t.lineDashOffset=Ri([o.borderDashOffset,n.borderDashOffset,0]));var h=e.getDistanceFromCenterForValue(a.ticks.reverse?e.min:e.max),u=da.options._parseFont(s);// Point Label Font
t.font=u.string,t.textBaseline="middle";for(var p=qe(e)-1;0<=p;p--){if(o.display&&l&&d){var m=e.getPointPosition(p,h);t.beginPath(),t.moveTo(e.xCenter,e.yCenter),t.lineTo(m.x,m.y),t.stroke()}if(s.display){// Extra pixels out for some label spacing
var f=0==p?c/2:0,y=e.getPointPosition(p,h+f+5),x=Li(s.fontColor,p,ra.global.defaultFontColor);t.fillStyle=x;var _=e.getIndexAngle(p),k=da.toDegrees(_);t.textAlign=Je(k),et(k,e._pointLabelSizes[p],y),Qe(t,e.pointLabels[p]||"",y,u.lineHeight)}}t.restore()}function at(e,t,a,n){var s=e.ctx,l=t.circular,d=qe(e),c=Li(t.color,n-1),h=Li(t.lineWidth,n-1),u;if((l||d)&&c&&h){if(s.save(),s.strokeStyle=c,s.lineWidth=h,s.setLineDash&&(s.setLineDash(t.borderDash||[]),s.lineDashOffset=t.borderDashOffset||0),s.beginPath(),l)s.arc(e.xCenter,e.yCenter,a,0,2*o);else{u=e.getPointPosition(0,a),s.moveTo(u.x,u.y);for(var p=1;p<d;p++)u=e.getPointPosition(p,a),s.lineTo(u.x,u.y)}s.closePath(),s.stroke(),s.restore()}}function it(e){return da.isNumber(e)?e:0}function ot(e,t){return e-t}function nt(e){var t={},a=[],o,n,s;for(o=0,n=e.length;o<n;++o)s=e[o],t[s]||(t[s]=!0,a.push(s));return a}/**
	 * Returns an array of {time, pos} objects used to interpolate a specific `time` or position
	 * (`pos`) on the scale, by searching entries before and after the requested value. `pos` is
	 * a decimal between 0 and 1: 0 being the start of the scale (left or top) and 1 the other
	 * extremity (left + width or top + height). Note that it would be more optimized to directly
	 * store pre-computed pixels, but the scale dimensions are not guaranteed at the time we need
	 * to create the lookup table. The table ALWAYS contains at least two items: min and max.
	 *
	 * @param {number[]} timestamps - timestamps sorted from lowest to highest.
	 * @param {string} distribution - If 'linear', timestamps will be spread linearly along the min
	 * and max range, so basically, the table will contains only two items: {min, 0} and {max, 1}.
	 * If 'series', timestamps will be positioned at the same distance from each other. In this
	 * case, only timestamps that break the time linearity are registered, meaning that in the
	 * best case, all timestamps are linear, the table contains only min and max.
	 */function st(e,t,a,o){if("linear"===o||!e.length)return[{time:t,pos:0},{time:a,pos:1}];var s=[],l=[t],d,c,h,u,p;for(d=0,c=e.length;d<c;++d)u=e[d],u>t&&u<a&&l.push(u);for(l.push(a),d=0,c=l.length;d<c;++d)p=l[d+1],h=l[d-1],u=l[d],(void 0===h||void 0===p||n((p+h)/2)!==u)&&s.push({time:u,pos:d/(c-1)});return s}// @see adapted from https://www.anujgakhar.com/2014/03/01/binary-search-in-javascript/
function rt(e,t,a){for(var i=0,o=e.length-1,n,s,l;0<=i&&i<=o;){if(n=i+o>>1,s=e[n-1]||null,l=e[n],!s)// given value is outside table (before first item)
return{lo:null,hi:l};if(l[t]<a)i=n+1;else if(s[t]>a)o=n-1;else return{lo:s,hi:l}}// given value is outside table (after last item)
return{lo:l,hi:null}}/**
	 * Linearly interpolates the given source `value` using the table items `skey` values and
	 * returns the associated `tkey` value. For example, interpolate(table, 'time', 42, 'pos')
	 * returns the position for a timestamp equal to 42. If value is out of bounds, values at
	 * index [0, 1] or [n - 1, n] are used for the interpolation.
	 */function lt(e,t,a,i){var o=rt(e,t,a),n=o.lo?o.hi?o.lo:e[e.length-2]:e[0],s=o.lo?o.hi?o.hi:e[e.length-1]:e[1],l=s[t]-n[t],d=l?(a-n[t])/l:0,c=(s[i]-n[i])*d;// Note: the lookup table ALWAYS contains at least 2 items (min and max)
return n[i]+c}function dt(e,t){var a=e._adapter,i=e.options.time,o=i.parser,n=o||i.format,s=t;return("function"==typeof o&&(s=o(s)),da.isFinite(s)||(s="string"==typeof n?a.parse(s,n):a.parse(s)),null!==s)?+s:(o||"function"!=typeof n||(s=n(t),!da.isFinite(s)&&(s=a.parse(s))),s);// Labels are in an incompatible format and no `parser` has been provided.
// The user might still use the deprecated `format` option for parsing.
}function ct(e,t){if(da.isNullOrUndef(t))return null;var a=e.options.time,i=dt(e,e.getRightValue(t));return null===i?i:(a.round&&(i=+e._adapter.startOf(i,a.round)),i)}/**
	 * Returns the number of unit to skip to be able to display up to `capacity` number of ticks
	 * in `unit` for the given `min` / `max` range and respecting the interval steps constraints.
	 */function ht(e,t,a,o){var n=t-e,s=Vi[a],l=s.size,d=s.steps,c,h,u;if(!d)return f(n/(o*l));for(c=0,h=d.length;c<h&&(u=d[c],!(f(n/(l*u))<=o));++c);return u}/**
	 * Figures out what unit results in an appropriate number of auto-generated ticks
	 */function gt(e,t,a,o){var n=Hi.length,s,l,d;for(s=Hi.indexOf(e);s<n-1;++s)if(l=Vi[Hi[s]],d=l.steps?l.steps[l.steps.length-1]:zi,l.common&&f((a-t)/(d*l.size))<=o)return Hi[s];return Hi[n-1]}/**
	 * Figures out what unit to format a set of ticks with
	 */function ut(e,t,a,o,n){var s=Hi.length,l,d;for(l=s-1;l>=Hi.indexOf(a);l--)if(d=Hi[l],Vi[d].common&&e._adapter.diff(n,o,d)>=t.length)return d;return Hi[a?Hi.indexOf(a):0]}function pt(e){for(var t=Hi.indexOf(e)+1,a=Hi.length;t<a;++t)if(Vi[Hi[t]].common)return Hi[t]}/**
	 * Generates a maximum of `capacity` timestamps between min and max, rounded to the
	 * `minor` unit, aligned on the `major` unit and using the given scale time `options`.
	 * Important: this method can return ticks outside the min and max range, it's the
	 * responsibility of the calling code to clamp values if needed.
	 */function mt(e,t,a,i){var o=e._adapter,n=e.options,s=n.time,l=s.unit||gt(s.minUnit,t,a,i),d=pt(l),c=Wi(s.stepSize,s.unitStepSize),h="week"===l&&s.isoWeekday,u=n.ticks.major.enabled,p=Vi[l],m=t,f=a,y=[],x;for(c||(c=ht(t,a,l,i)),h&&(m=+o.startOf(m,"isoWeek",h),f=+o.startOf(f,"isoWeek",h)),m=+o.startOf(m,h?"day":l),f=+o.startOf(f,h?"day":l),f<a&&(f=+o.add(f,1,l)),x=m,u&&d&&!h&&!s.round&&(x=+o.startOf(x,d),x=+o.add(x,~~((m-x)/(p.size*c))*c,l));x<f;x=+o.add(x,c,l))y.push(+x);return y.push(+x),y}/**
	 * Returns the start and end offsets from edges in the form of {start, end}
	 * where each value is a relative width to the scale and ranges between 0 and 1.
	 * They add extra margins on the both sides by scaling down the original scale.
	 * Offsets are added when the `offset` option is true.
	 */function ft(e,t,a,i,o){var n=0,s=0,l,d;return o.offset&&t.length&&(!o.time.min&&(l=lt(e,"time",t[0],"pos"),n=1===t.length?1-l:(lt(e,"time",t[1],"pos")-l)/2),!o.time.max&&(d=lt(e,"time",t[t.length-1],"pos"),s=1===t.length?d:(d-lt(e,"time",t[t.length-2],"pos"))/2)),{start:n,end:s}}function yt(e,t,a){var o=[],n,s,l,d;for(n=0,s=t.length;n<s;++n)l=t[n],d=!!a&&l===+e._adapter.startOf(l,a),o.push({value:l,major:d});return o}// @todo if (fill[0] === '#')
function bt(e,t,a){var i=e._model||{},o=i.fill,n;return(void 0===o&&(o=!!i.backgroundColor),!1!==o&&null!==o)&&(!0===o?"origin":(n=parseFloat(o,10),isFinite(n)&&m(n)===n)?(("-"===o[0]||"+"===o[0])&&(n=t+n),!(n===t||0>n||n>=a)&&n):"bottom"===o?"start":"top"===o?"end":"zero"===o?"origin":("origin"===o||"start"===o||"end"===o)&&o)}function xt(e){var t=e.el._model||{},a=e.el._scale||{},i=e.fill,o=null,n;if(isFinite(i))return null;// Backward compatibility: until v3, we still need to support boundary values set on
// the model (scaleTop, scaleBottom and scaleZero) because some external plugins and
// controllers might still use it (e.g. the Smith chart).
if("start"===i?o=void 0===t.scaleBottom?a.bottom:t.scaleBottom:"end"===i?o=void 0===t.scaleTop?a.top:t.scaleTop:void 0===t.scaleZero?a.getBasePosition?o=a.getBasePosition():a.getBasePixel&&(o=a.getBasePixel()):o=t.scaleZero,void 0!==o&&null!==o){if(void 0!==o.x&&void 0!==o.y)return o;if(da.isFinite(o))return n=a.isHorizontal(),{x:n?o:null,y:n?null:o}}return null}function _t(e,t,a){var i=e[t],o=i.fill,n=[t],s;if(!a)return o;for(;!1!==o&&-1===n.indexOf(o);){if(!isFinite(o))return o;if(s=e[o],!s)return!1;if(s.visible)return o;n.push(o),o=s.fill}return!1}function kt(e){var t=e.fill,a="dataset";return!1===t?null:(isFinite(t)||(a="boundary"),Ui[a](e))}function vt(e){return e&&!e.skip}function wt(e,t,a,o,n){var s;if(o&&n){for(e.moveTo(t[0].x,t[0].y),s=1;s<o;++s)da.canvas.lineTo(e,t[s-1],t[s]);// joining the two area curves
// building opposite area curve (reverse)
for(e.lineTo(a[n-1].x,a[n-1].y),s=n-1;0<s;--s)da.canvas.lineTo(e,a[s],a[s-1],!0)}// building first area curve (normal)
}function St(e,t,a,o,n,s){var l=t.length,d=o.spanGaps,c=[],h=[],u=0,p=0,m,f,y,x,_,k,v;for(e.beginPath(),m=0,f=l+!!s;m<f;++m)y=m%l,x=t[y]._view,_=a(x,y,o),k=vt(x),v=vt(_),k&&v?(u=c.push(x),p=h.push(_)):u&&p&&(d?(k&&c.push(x),v&&h.push(_)):(wt(e,c,h,u,p),u=p=0,c=[],h=[]));wt(e,c,h,u,p),e.closePath(),e.fillStyle=n,e.fill()}/**
	 * Helper function to get the box width based on the usePointStyle option
	 * @param {object} labelopts - the label options on the legend
	 * @param {number} fontSize - the label font size
	 * @return {number} width of the color box area
	 */function Dt(e,t){return e.usePointStyle&&e.boxWidth>t?t:e.boxWidth}/**
	 * IMPORTANT: this class is exposed publicly as Chart.Legend, backward compatibility required!
	 */function Ct(e,t){var a=new qi({ctx:e.ctx,options:t,chart:e});Xa.configure(e,a,t),Xa.addBox(e,a),e.legend=a}function Tt(e,t){var a=new Xi({ctx:e.ctx,options:t,chart:e});Xa.configure(e,a,t),Xa.addBox(e,a),e.titleBlock=a}e=e&&e.hasOwnProperty("default")?e["default"]:e;/* MIT license */var Wt={rgb2hsl:t,rgb2hsv:a,rgb2hwb:i,rgb2cmyk:s,rgb2keyword:l,rgb2xyz:h,rgb2lab:y,rgb2lch:function(e){return T(y(e))},hsl2rgb:x,hsl2hsv:function(e){var t=e[0],a=e[1]/100,i=e[2]/100,o,n;return 0==i?[0,0,0]:(i*=2,a*=1>=i?i:2-i,n=(i+a)/2,o=2*a/(i+a),[t,100*o,100*n])},hsl2hwb:function(e){return i(x(e))},hsl2cmyk:function(e){return s(x(e))},hsl2keyword:function(e){return l(x(e))},hsv2rgb:_,hsv2hsl:function(e){var t=e[0],a=e[1]/100,i=e[2]/100,o,n;return n=(2-a)*i,o=a*i,o/=1>=n?n:2-n,o=o||0,n/=2,[t,100*o,100*n]},hsv2hwb:function(e){return i(_(e))},hsv2cmyk:function(e){return s(_(e))},hsv2keyword:function(e){return l(_(e))},hwb2rgb:v,hwb2hsl:function(e){return t(v(e))},hwb2hsv:function(e){return a(v(e))},hwb2cmyk:function(e){return s(v(e))},hwb2keyword:function(e){return l(v(e))},cmyk2rgb:w,cmyk2hsl:function(e){return t(w(e))},cmyk2hsv:function(e){return a(w(e))},cmyk2hwb:function(e){return i(w(e))},cmyk2keyword:function(e){return l(w(e))},keyword2rgb:O,keyword2hsl:function(e){return t(O(e))},keyword2hsv:function(e){return a(O(e))},keyword2hwb:function(e){return i(O(e))},keyword2cmyk:function(e){return s(O(e))},keyword2lab:function(e){return y(O(e))},keyword2xyz:function(e){return h(O(e))},xyz2rgb:S,xyz2lab:D,xyz2lch:function(e){return T(D(e))},lab2xyz:C,lab2rgb:P,lab2lch:T,lch2lab:A,lch2xyz:function(e){return C(A(e))},lch2rgb:function(e){return P(A(e))}},Yt={aliceblue:[240,248,255],antiquewhite:[250,235,215],aqua:[0,255,255],aquamarine:[127,255,212],azure:[240,255,255],beige:[245,245,220],bisque:[255,228,196],black:[0,0,0],blanchedalmond:[255,235,205],blue:[0,0,255],blueviolet:[138,43,226],brown:[165,42,42],burlywood:[222,184,135],cadetblue:[95,158,160],chartreuse:[127,255,0],chocolate:[210,105,30],coral:[255,127,80],cornflowerblue:[100,149,237],cornsilk:[255,248,220],crimson:[220,20,60],cyan:[0,255,255],darkblue:[0,0,139],darkcyan:[0,139,139],darkgoldenrod:[184,134,11],darkgray:[169,169,169],darkgreen:[0,100,0],darkgrey:[169,169,169],darkkhaki:[189,183,107],darkmagenta:[139,0,139],darkolivegreen:[85,107,47],darkorange:[255,140,0],darkorchid:[153,50,204],darkred:[139,0,0],darksalmon:[233,150,122],darkseagreen:[143,188,143],darkslateblue:[72,61,139],darkslategray:[47,79,79],darkslategrey:[47,79,79],darkturquoise:[0,206,209],darkviolet:[148,0,211],deeppink:[255,20,147],deepskyblue:[0,191,255],dimgray:[105,105,105],dimgrey:[105,105,105],dodgerblue:[30,144,255],firebrick:[178,34,34],floralwhite:[255,250,240],forestgreen:[34,139,34],fuchsia:[255,0,255],gainsboro:[220,220,220],ghostwhite:[248,248,255],gold:[255,215,0],goldenrod:[218,165,32],gray:[128,128,128],green:[0,128,0],greenyellow:[173,255,47],grey:[128,128,128],honeydew:[240,255,240],hotpink:[255,105,180],indianred:[205,92,92],indigo:[75,0,130],ivory:[255,255,240],khaki:[240,230,140],lavender:[230,230,250],lavenderblush:[255,240,245],lawngreen:[124,252,0],lemonchiffon:[255,250,205],lightblue:[173,216,230],lightcoral:[240,128,128],lightcyan:[224,255,255],lightgoldenrodyellow:[250,250,210],lightgray:[211,211,211],lightgreen:[144,238,144],lightgrey:[211,211,211],lightpink:[255,182,193],lightsalmon:[255,160,122],lightseagreen:[32,178,170],lightskyblue:[135,206,250],lightslategray:[119,136,153],lightslategrey:[119,136,153],lightsteelblue:[176,196,222],lightyellow:[255,255,224],lime:[0,255,0],limegreen:[50,205,50],linen:[250,240,230],magenta:[255,0,255],maroon:[128,0,0],mediumaquamarine:[102,205,170],mediumblue:[0,0,205],mediumorchid:[186,85,211],mediumpurple:[147,112,219],mediumseagreen:[60,179,113],mediumslateblue:[123,104,238],mediumspringgreen:[0,250,154],mediumturquoise:[72,209,204],mediumvioletred:[199,21,133],midnightblue:[25,25,112],mintcream:[245,255,250],mistyrose:[255,228,225],moccasin:[255,228,181],navajowhite:[255,222,173],navy:[0,0,128],oldlace:[253,245,230],olive:[128,128,0],olivedrab:[107,142,35],orange:[255,165,0],orangered:[255,69,0],orchid:[218,112,214],palegoldenrod:[238,232,170],palegreen:[152,251,152],paleturquoise:[175,238,238],palevioletred:[219,112,147],papayawhip:[255,239,213],peachpuff:[255,218,185],peru:[205,133,63],pink:[255,192,203],plum:[221,160,221],powderblue:[176,224,230],purple:[128,0,128],rebeccapurple:[102,51,153],red:[255,0,0],rosybrown:[188,143,143],royalblue:[65,105,225],saddlebrown:[139,69,19],salmon:[250,128,114],sandybrown:[244,164,96],seagreen:[46,139,87],seashell:[255,245,238],sienna:[160,82,45],silver:[192,192,192],skyblue:[135,206,235],slateblue:[106,90,205],slategray:[112,128,144],slategrey:[112,128,144],snow:[255,250,250],springgreen:[0,255,127],steelblue:[70,130,180],tan:[210,180,140],teal:[0,128,128],thistle:[216,191,216],tomato:[255,99,71],turquoise:[64,224,208],violet:[238,130,238],wheat:[245,222,179],white:[255,255,255],whitesmoke:[245,245,245],yellow:[255,255,0],yellowgreen:[154,205,50]},zt={};for(var Vt in Yt)zt[JSON.stringify(Yt[Vt])]=Vt;var Ht=function(){return new Nt};for(var Bt in Wt){Ht[Bt+"Raw"]=function(e){// accept array or plain args
return function(t){return"number"==typeof t&&(t=Array.prototype.slice.call(arguments)),Wt[e](t)}}(Bt);var Et=/(\w+)2(\w+)/.exec(Bt),jt=Et[1],Ut=Et[2];// export rgb2hsl and ["rgb"]["hsl"]
Ht[jt]=Ht[jt]||{},Ht[jt][Ut]=Ht[Bt]=function(e){return function(t){"number"==typeof t&&(t=Array.prototype.slice.call(arguments));var a=Wt[e](t);if("string"==typeof a||void 0===a)return a;// keyword
for(var o=0;o<a.length;o++)a[o]=n(a[o]);return a}}(Bt)}/* Converter does lazy conversion and caching */var Nt=function(){this.convs={}};/* Either get the values for a space or
	  set the values for a space, depending on args */Nt.prototype.routeSpace=function(e,t){var a=t[0];return void 0===a?this.getValues(e):("number"==typeof a&&(a=Array.prototype.slice.call(t)),this.setValues(e,a));// color.rgb(10, 10, 10)
},Nt.prototype.setValues=function(e,t){return this.space=e,this.convs={},this.convs[e]=t,this},Nt.prototype.getValues=function(e){var t=this.convs[e];if(!t){var a=this.space,i=this.convs[a];t=Ht[a][e](i),this.convs[e]=t}return t},["rgb","hsl","hsv","cmyk","keyword"].forEach(function(e){Nt.prototype[e]=function(){return this.routeSpace(e,arguments)}});var Gt={aliceblue:[240,248,255],antiquewhite:[250,235,215],aqua:[0,255,255],aquamarine:[127,255,212],azure:[240,255,255],beige:[245,245,220],bisque:[255,228,196],black:[0,0,0],blanchedalmond:[255,235,205],blue:[0,0,255],blueviolet:[138,43,226],brown:[165,42,42],burlywood:[222,184,135],cadetblue:[95,158,160],chartreuse:[127,255,0],chocolate:[210,105,30],coral:[255,127,80],cornflowerblue:[100,149,237],cornsilk:[255,248,220],crimson:[220,20,60],cyan:[0,255,255],darkblue:[0,0,139],darkcyan:[0,139,139],darkgoldenrod:[184,134,11],darkgray:[169,169,169],darkgreen:[0,100,0],darkgrey:[169,169,169],darkkhaki:[189,183,107],darkmagenta:[139,0,139],darkolivegreen:[85,107,47],darkorange:[255,140,0],darkorchid:[153,50,204],darkred:[139,0,0],darksalmon:[233,150,122],darkseagreen:[143,188,143],darkslateblue:[72,61,139],darkslategray:[47,79,79],darkslategrey:[47,79,79],darkturquoise:[0,206,209],darkviolet:[148,0,211],deeppink:[255,20,147],deepskyblue:[0,191,255],dimgray:[105,105,105],dimgrey:[105,105,105],dodgerblue:[30,144,255],firebrick:[178,34,34],floralwhite:[255,250,240],forestgreen:[34,139,34],fuchsia:[255,0,255],gainsboro:[220,220,220],ghostwhite:[248,248,255],gold:[255,215,0],goldenrod:[218,165,32],gray:[128,128,128],green:[0,128,0],greenyellow:[173,255,47],grey:[128,128,128],honeydew:[240,255,240],hotpink:[255,105,180],indianred:[205,92,92],indigo:[75,0,130],ivory:[255,255,240],khaki:[240,230,140],lavender:[230,230,250],lavenderblush:[255,240,245],lawngreen:[124,252,0],lemonchiffon:[255,250,205],lightblue:[173,216,230],lightcoral:[240,128,128],lightcyan:[224,255,255],lightgoldenrodyellow:[250,250,210],lightgray:[211,211,211],lightgreen:[144,238,144],lightgrey:[211,211,211],lightpink:[255,182,193],lightsalmon:[255,160,122],lightseagreen:[32,178,170],lightskyblue:[135,206,250],lightslategray:[119,136,153],lightslategrey:[119,136,153],lightsteelblue:[176,196,222],lightyellow:[255,255,224],lime:[0,255,0],limegreen:[50,205,50],linen:[250,240,230],magenta:[255,0,255],maroon:[128,0,0],mediumaquamarine:[102,205,170],mediumblue:[0,0,205],mediumorchid:[186,85,211],mediumpurple:[147,112,219],mediumseagreen:[60,179,113],mediumslateblue:[123,104,238],mediumspringgreen:[0,250,154],mediumturquoise:[72,209,204],mediumvioletred:[199,21,133],midnightblue:[25,25,112],mintcream:[245,255,250],mistyrose:[255,228,225],moccasin:[255,228,181],navajowhite:[255,222,173],navy:[0,0,128],oldlace:[253,245,230],olive:[128,128,0],olivedrab:[107,142,35],orange:[255,165,0],orangered:[255,69,0],orchid:[218,112,214],palegoldenrod:[238,232,170],palegreen:[152,251,152],paleturquoise:[175,238,238],palevioletred:[219,112,147],papayawhip:[255,239,213],peachpuff:[255,218,185],peru:[205,133,63],pink:[255,192,203],plum:[221,160,221],powderblue:[176,224,230],purple:[128,0,128],rebeccapurple:[102,51,153],red:[255,0,0],rosybrown:[188,143,143],royalblue:[65,105,225],saddlebrown:[139,69,19],salmon:[250,128,114],sandybrown:[244,164,96],seagreen:[46,139,87],seashell:[255,245,238],sienna:[160,82,45],silver:[192,192,192],skyblue:[135,206,235],slateblue:[106,90,205],slategray:[112,128,144],slategrey:[112,128,144],snow:[255,250,250],springgreen:[0,255,127],steelblue:[70,130,180],tan:[210,180,140],teal:[0,128,128],thistle:[216,191,216],tomato:[255,99,71],turquoise:[64,224,208],violet:[238,130,238],wheat:[245,222,179],white:[255,255,255],whitesmoke:[245,245,245],yellow:[255,255,0],yellowgreen:[154,205,50]},qt={getRgba:M,getHsla:L,getRgb:function(e){var t=M(e);return t&&t.slice(0,3)},getHsl:function(e){var t=L(e);return t&&t.slice(0,3)},getHwb:R,getAlpha:function(e){var t=M(e);return t?t[3]:(t=L(e))?t[3]:(t=R(e))?t[3]:void 0}// generators
,hexString:function(e,t){var t=void 0!==t&&3===e.length?t:e[3];return"#"+z(e[0])+z(e[1])+z(e[2])+(0<=t&&1>t?z(n(255*t)):"")},rgbString:function(e,t){return 1>t||e[3]&&1>e[3]?F(e,t):"rgb("+e[0]+", "+e[1]+", "+e[2]+")"},rgbaString:F,percentString:function(e,t){if(1>t||e[3]&&1>e[3])return I(e,t);var a=n(100*(e[0]/255)),i=n(100*(e[1]/255)),o=n(100*(e[2]/255));return"rgb("+a+"%, "+i+"%, "+o+"%)"},percentaString:I,hslString:function(e,t){return 1>t||e[3]&&1>e[3]?W(e,t):"hsl("+e[0]+", "+e[1]+"%, "+e[2]+"%)"},hslaString:W,hwbString:function(e,t){return void 0===t&&(t=void 0===e[3]?1:e[3]),"hwb("+e[0]+", "+e[1]+"%, "+e[2]+"%"+(void 0!==t&&1!==t?", "+t:"")+")"},keyword:function(e){return Zt[e.slice(0,3)]}},Zt={};for(var Xt in Gt)Zt[Gt[Xt]]=Xt;/* MIT license */var Kt=function(e){if(e instanceof Kt)return e;if(!(this instanceof Kt))return new Kt(e);this.valid=!1,this.values={rgb:[0,0,0],hsl:[0,0,0],hsv:[0,0,0],hwb:[0,0,0],cmyk:[0,0,0,0],alpha:1};// parse Color() argument
var t;"string"==typeof e?(t=qt.getRgba(e),t?this.setValues("rgb",t):(t=qt.getHsla(e))?this.setValues("hsl",t):(t=qt.getHwb(e))&&this.setValues("hwb",t)):"object"===_typeof(e)&&(t=e,void 0!==t.r||void 0!==t.red?this.setValues("rgb",t):void 0!==t.l||void 0!==t.lightness?this.setValues("hsl",t):void 0!==t.v||void 0!==t.value?this.setValues("hsv",t):void 0!==t.w||void 0!==t.whiteness?this.setValues("hwb",t):(void 0!==t.c||void 0!==t.cyan)&&this.setValues("cmyk",t))};Kt.prototype={isValid:function isValid(){return this.valid},rgb:function rgb(){return this.setSpace("rgb",arguments)},hsl:function hsl(){return this.setSpace("hsl",arguments)},hsv:function hsv(){return this.setSpace("hsv",arguments)},hwb:function hwb(){return this.setSpace("hwb",arguments)},cmyk:function cmyk(){return this.setSpace("cmyk",arguments)},rgbArray:function rgbArray(){return this.values.rgb},hslArray:function hslArray(){return this.values.hsl},hsvArray:function hsvArray(){return this.values.hsv},hwbArray:function hwbArray(){var e=this.values;return 1===e.alpha?e.hwb:e.hwb.concat([e.alpha])},cmykArray:function cmykArray(){return this.values.cmyk},rgbaArray:function rgbaArray(){var e=this.values;return e.rgb.concat([e.alpha])},hslaArray:function hslaArray(){var e=this.values;return e.hsl.concat([e.alpha])},alpha:function alpha(e){return void 0===e?this.values.alpha:(this.setValues("alpha",e),this)},red:function red(e){return this.setChannel("rgb",0,e)},green:function green(e){return this.setChannel("rgb",1,e)},blue:function blue(e){return this.setChannel("rgb",2,e)},hue:function hue(e){return e&&(e%=360,e=0>e?360+e:e),this.setChannel("hsl",0,e)},saturation:function saturation(e){return this.setChannel("hsl",1,e)},lightness:function lightness(e){return this.setChannel("hsl",2,e)},saturationv:function saturationv(e){return this.setChannel("hsv",1,e)},whiteness:function whiteness(e){return this.setChannel("hwb",1,e)},blackness:function blackness(e){return this.setChannel("hwb",2,e)},value:function value(e){return this.setChannel("hsv",2,e)},cyan:function cyan(e){return this.setChannel("cmyk",0,e)},magenta:function magenta(e){return this.setChannel("cmyk",1,e)},yellow:function yellow(e){return this.setChannel("cmyk",2,e)},black:function black(e){return this.setChannel("cmyk",3,e)},hexString:function hexString(){return qt.hexString(this.values.rgb)},rgbString:function rgbString(){return qt.rgbString(this.values.rgb,this.values.alpha)},rgbaString:function(){return qt.rgbaString(this.values.rgb,this.values.alpha)},percentString:function percentString(){return qt.percentString(this.values.rgb,this.values.alpha)},hslString:function hslString(){return qt.hslString(this.values.hsl,this.values.alpha)},hslaString:function(){return qt.hslaString(this.values.hsl,this.values.alpha)},hwbString:function hwbString(){return qt.hwbString(this.values.hwb,this.values.alpha)},keyword:function keyword(){return qt.keyword(this.values.rgb,this.values.alpha)},rgbNumber:function rgbNumber(){var e=this.values.rgb;return e[0]<<16|e[1]<<8|e[2]},luminosity:function luminosity(){// http://www.w3.org/TR/WCAG20/#relativeluminancedef
for(var e=this.values.rgb,t=[],a=0,o;a<e.length;a++)o=e[a]/255,t[a]=.03928>=o?o/12.92:d((o+.055)/1.055,2.4);return .2126*t[0]+.7152*t[1]+.0722*t[2]},contrast:function contrast(e){// http://www.w3.org/TR/WCAG20/#contrast-ratiodef
var t=this.luminosity(),a=e.luminosity();return t>a?(t+.05)/(a+.05):(a+.05)/(t+.05)},level:function level(e){var t=this.contrast(e);return 7.1<=t?"AAA":4.5<=t?"AA":""},dark:function dark(){// YIQ equation from http://24ways.org/2010/calculating-color-contrast
var e=this.values.rgb,t=(299*e[0]+587*e[1]+114*e[2])/1e3;return 128>t},light:function light(){return!this.dark()},negate:function negate(){for(var e=[],t=0;3>t;t++)e[t]=255-this.values.rgb[t];return this.setValues("rgb",e),this},lighten:function lighten(e){var t=this.values.hsl;return t[2]+=t[2]*e,this.setValues("hsl",t),this},darken:function darken(e){var t=this.values.hsl;return t[2]-=t[2]*e,this.setValues("hsl",t),this},saturate:function saturate(e){var t=this.values.hsl;return t[1]+=t[1]*e,this.setValues("hsl",t),this},desaturate:function desaturate(e){var t=this.values.hsl;return t[1]-=t[1]*e,this.setValues("hsl",t),this},whiten:function whiten(e){var t=this.values.hwb;return t[1]+=t[1]*e,this.setValues("hwb",t),this},blacken:function blacken(e){var t=this.values.hwb;return t[2]+=t[2]*e,this.setValues("hwb",t),this},greyscale:function greyscale(){var e=this.values.rgb,t=.3*e[0]+.59*e[1]+.11*e[2];// http://en.wikipedia.org/wiki/Grayscale#Converting_color_to_grayscale
return this.setValues("rgb",[t,t,t]),this},clearer:function clearer(e){var t=this.values.alpha;return this.setValues("alpha",t-t*e),this},opaquer:function opaquer(e){var t=this.values.alpha;return this.setValues("alpha",t+t*e),this},rotate:function rotate(e){var t=this.values.hsl,a=(t[0]+e)%360;return t[0]=0>a?360+a:a,this.setValues("hsl",t),this},/**
		 * Ported from sass implementation in C
		 * https://github.com/sass/libsass/blob/0e6b4a2850092356aa3ece07c6b249f0221caced/functions.cpp#L209
		 */mix:function mix(e,t){var i=this,o=e,n=void 0===t?.5:t,s=2*n-1,l=i.alpha()-o.alpha(),a=((-1==s*l?s:(s+l)/(1+s*l))+1)/2,d=1-a;return this.rgb(a*i.red()+d*o.red(),a*i.green()+d*o.green(),a*i.blue()+d*o.blue()).alpha(i.alpha()*n+o.alpha()*(1-n))},toJSON:function toJSON(){return this.rgb()},clone:function clone(){// NOTE(SB): using node-clone creates a dependency to Buffer when using browserify,
// making the final build way to big to embed in Chart.js. So let's do it manually,
// assuming that values to clone are 1 dimension arrays containing only numbers,
// except 'alpha' which is a number.
var e=new Kt,t=this.values,a=e.values,i,o;for(var n in t)t.hasOwnProperty(n)&&(i=t[n],o={}.toString.call(i),"[object Array]"===o?a[n]=i.slice(0):"[object Number]"===o?a[n]=i:console.error("unexpected color value:",i));return e}},Kt.prototype.spaces={rgb:["red","green","blue"],hsl:["hue","saturation","lightness"],hsv:["hue","saturation","value"],hwb:["hue","whiteness","blackness"],cmyk:["cyan","magenta","yellow","black"]},Kt.prototype.maxes={rgb:[255,255,255],hsl:[360,100,100],hsv:[360,100,100],hwb:[360,100,100],cmyk:[100,100,100,100]},Kt.prototype.getValues=function(e){for(var t=this.values,a={},o=0;o<e.length;o++)a[e.charAt(o)]=t[e][o];// {r: 255, g: 255, b: 255, a: 0.4}
return 1!==t.alpha&&(a.a=t.alpha),a},Kt.prototype.setValues=function(e,t){var a=this.values,o=this.spaces,s=this.maxes,l=1,d;if(this.valid=!0,"alpha"===e)l=t;else if(t.length)a[e]=t.slice(0,e.length),l=t[e.length];else if(void 0!==t[e.charAt(0)]){// {r: 10, g: 10, b: 10}
for(d=0;d<e.length;d++)a[e][d]=t[e.charAt(d)];l=t.a}else if(void 0!==t[o[e][0]]){// {red: 10, green: 10, blue: 10}
var h=o[e];for(d=0;d<e.length;d++)a[e][d]=t[h[d]];l=t.alpha}if(a.alpha=c(0,p(1,void 0===l?a.alpha:l)),"alpha"===e)return!1;var u;// cap values of the space prior converting all values
for(d=0;d<e.length;d++)u=c(0,p(s[e][d],a[e][d])),a[e][d]=n(u);// convert to all the other color spaces
for(var m in o)m!==e&&(a[m]=Ht[e][m](a[e]));return!0},Kt.prototype.setSpace=function(e,t){var a=t[0];return void 0===a?this.getValues(e):("number"==typeof a&&(a=Array.prototype.slice.call(t)),this.setValues(e,a),this);// color.rgb(10, 10, 10)
},Kt.prototype.setChannel=function(e,t,a){var i=this.values[e];return void 0===a?i[t]:a===i[t]?this:(i[t]=a,this.setValues(e,i),this);// color.red(100)
},"undefined"!=typeof window&&(window.Color=Kt);var $t=Kt,Jt={/**
		 * An empty function that can be used, for example, for optional callback.
		 */noop:function(){},/**
		 * Returns a unique id, sequentially generated from a global variable.
		 * @returns {number}
		 * @function
		 */uid:function(){var e=0;return function(){return e++}}(),/**
		 * Returns true if `value` is neither null nor undefined, else returns false.
		 * @param {*} value - The value to test.
		 * @returns {boolean}
		 * @since 2.7.0
		 */isNullOrUndef:function(e){return null===e||"undefined"==typeof e},/**
		 * Returns true if `value` is an array (including typed arrays), else returns false.
		 * @param {*} value - The value to test.
		 * @returns {boolean}
		 * @function
		 */isArray:function isArray(e){if(Array.isArray&&Array.isArray(e))return!0;var t=Object.prototype.toString.call(e);return"[object"===t.substr(0,7)&&"Array]"===t.substr(-6)},/**
		 * Returns true if `value` is an object (excluding null), else returns false.
		 * @param {*} value - The value to test.
		 * @returns {boolean}
		 * @since 2.7.0
		 */isObject:function isObject(e){return null!==e&&"[object Object]"===Object.prototype.toString.call(e)},/**
		 * Returns true if `value` is a finite number, else returns false
		 * @param {*} value  - The value to test.
		 * @returns {boolean}
		 */isFinite:function(e){function t(){return e.apply(this,arguments)}return t.toString=function(){return e.toString()},t}(function(e){return("number"==typeof e||e instanceof Number)&&isFinite(e)}),/**
		 * Returns `value` if defined, else returns `defaultValue`.
		 * @param {*} value - The value to return if defined.
		 * @param {*} defaultValue - The value to return if `value` is undefined.
		 * @returns {*}
		 */valueOrDefault:function(e,t){return"undefined"==typeof e?t:e},/**
		 * Returns value at the given `index` in array if defined, else returns `defaultValue`.
		 * @param {Array} value - The array to lookup for value at `index`.
		 * @param {number} index - The index in `value` to lookup for value.
		 * @param {*} defaultValue - The value to return if `value[index]` is undefined.
		 * @returns {*}
		 */valueAtIndexOrDefault:function(e,t,a){return Jt.valueOrDefault(Jt.isArray(e)?e[t]:e,a)},/**
		 * Calls `fn` with the given `args` in the scope defined by `thisArg` and returns the
		 * value returned by `fn`. If `fn` is not a function, this method returns undefined.
		 * @param {function} fn - The function to call.
		 * @param {Array|undefined|null} args - The arguments with which `fn` should be called.
		 * @param {object} [thisArg] - The value of `this` provided for the call to `fn`.
		 * @returns {*}
		 */callback:function callback(e,t,a){if(e&&"function"==typeof e.call)return e.apply(a,t)},/**
		 * Note(SB) for performance sake, this method should only be used when loopable type
		 * is unknown or in none intensive code (not called often and small loopable). Else
		 * it's preferable to use a regular for() loop and save extra function calls.
		 * @param {object|Array} loopable - The object or array to be iterated.
		 * @param {function} fn - The function to call for each item.
		 * @param {object} [thisArg] - The value of `this` provided for the call to `fn`.
		 * @param {boolean} [reverse] - If true, iterates backward on the loopable.
		 */each:function each(e,t,a,o){var n,s,l;if(Jt.isArray(e)){if(s=e.length,o)for(n=s-1;0<=n;n--)t.call(a,e[n],n);else for(n=0;n<s;n++)t.call(a,e[n],n);}else if(Jt.isObject(e))for(l=Object.keys(e),s=l.length,n=0;n<s;n++)t.call(a,e[l[n]],l[n])},/**
		 * Returns true if the `a0` and `a1` arrays have the same content, else returns false.
		 * @see https://stackoverflow.com/a/14853974
		 * @param {Array} a0 - The array to compare
		 * @param {Array} a1 - The array to compare
		 * @returns {boolean}
		 */arrayEquals:function arrayEquals(e,t){var a,o,n,s;if(!e||!t||e.length!==t.length)return!1;for(a=0,o=e.length;a<o;++a)if(n=e[a],s=t[a],n instanceof Array&&s instanceof Array){if(!Jt.arrayEquals(n,s))return!1;}else if(n!==s)// NOTE: two different object instances will never be equal: {x:20} != {x:20}
return!1;return!0},/**
		 * Returns a deep copy of `source` without keeping references on objects and arrays.
		 * @param {*} source - The value to clone.
		 * @returns {*}
		 */clone:function clone(e){if(Jt.isArray(e))return e.map(Jt.clone);if(Jt.isObject(e)){for(var t={},a=Object.keys(e),i=a.length,o=0;o<i;++o)t[a[o]]=Jt.clone(e[a[o]]);return t}return e},/**
		 * The default merger when Chart.helpers.merge is called without merger option.
		 * Note(SB): also used by mergeConfig and mergeScaleConfig as fallback.
		 * @private
		 */_merger:function _merger(e,t,a,i){var o=t[e],n=a[e];Jt.isObject(o)&&Jt.isObject(n)?Jt.merge(o,n,i):t[e]=Jt.clone(n)},/**
		 * Merges source[key] in target[key] only if target[key] is undefined.
		 * @private
		 */_mergerIf:function _mergerIf(e,t,a){var i=t[e],o=a[e];Jt.isObject(i)&&Jt.isObject(o)?Jt.mergeIf(i,o):!t.hasOwnProperty(e)&&(t[e]=Jt.clone(o))},/**
		 * Recursively deep copies `source` properties into `target` with the given `options`.
		 * IMPORTANT: `target` is not cloned and will be updated with `source` properties.
		 * @param {object} target - The target object in which all sources are merged into.
		 * @param {object|object[]} source - Object(s) to merge into `target`.
		 * @param {object} [options] - Merging options:
		 * @param {function} [options.merger] - The merge method (key, target, source, options)
		 * @returns {object} The `target` object.
		 */merge:function(e,t,a){var o=Jt.isArray(t)?t:[t],n=o.length,s,l,d,c,h;if(!Jt.isObject(e))return e;for(a=a||{},s=a.merger||Jt._merger,l=0;l<n;++l)if(t=o[l],!!Jt.isObject(t))for(d=Object.keys(t),h=0,c=d.length;h<c;++h)s(d[h],e,t,a);return e},/**
		 * Recursively deep copies `source` properties into `target` *only* if not defined in target.
		 * IMPORTANT: `target` is not cloned and will be updated with `source` properties.
		 * @param {object} target - The target object in which all sources are merged into.
		 * @param {object|object[]} source - Object(s) to merge into `target`.
		 * @returns {object} The `target` object.
		 */mergeIf:function mergeIf(e,t){return Jt.merge(e,t,{merger:Jt._mergerIf})},/**
		 * Applies the contents of two or more objects together into the first object.
		 * @param {object} target - The target object in which all objects are merged into.
		 * @param {object} arg1 - Object containing additional properties to merge in target.
		 * @param {object} argN - Additional objects containing properties to merge in target.
		 * @returns {object} The `target` object.
		 */extend:function extend(e){for(var t=function(t,a){e[a]=t},a=1,o=arguments.length;a<o;++a)Jt.each(arguments[a],t);return e},/**
		 * Basic javascript inheritance based on the model created in Backbone.js
		 */inherits:function inherits(e){var t=this,a=e&&e.hasOwnProperty("constructor")?e.constructor:function(){return t.apply(this,arguments)},i=function(){this.constructor=a};return i.prototype=t.prototype,a.prototype=new i,a.extend=Jt.inherits,e&&Jt.extend(a.prototype,e),a.__super__=t.prototype,a}},Qt=Jt;/**
	 * @namespace Chart.helpers
	 */Jt.callCallback=Jt.callback,Jt.indexOf=function(e,t,a){return Array.prototype.indexOf.call(e,t,a)},Jt.getValueOrDefault=Jt.valueOrDefault,Jt.getValueAtIndexOrDefault=Jt.valueAtIndexOrDefault;/**
	 * Easing functions adapted from Robert Penner's easing equations.
	 * @namespace Chart.helpers.easingEffects
	 * @see http://www.robertpenner.com/easing/
	 */var ea={linear:function linear(e){return e},easeInQuad:function easeInQuad(e){return e*e},easeOutQuad:function easeOutQuad(e){return-e*(e-2)},easeInOutQuad:function easeInOutQuad(e){return 1>(e/=.5)?.5*e*e:-.5*(--e*(e-2)-1)},easeInCubic:function easeInCubic(e){return e*e*e},easeOutCubic:function easeOutCubic(e){return--e*e*e+1},easeInOutCubic:function easeInOutCubic(e){return 1>(e/=.5)?.5*e*e*e:.5*((e-=2)*e*e+2)},easeInQuart:function easeInQuart(e){return e*e*e*e},easeOutQuart:function easeOutQuart(e){return-(--e*e*e*e-1)},easeInOutQuart:function easeInOutQuart(e){return 1>(e/=.5)?.5*e*e*e*e:-.5*((e-=2)*e*e*e-2)},easeInQuint:function easeInQuint(e){return e*e*e*e*e},easeOutQuint:function easeOutQuint(e){return--e*e*e*e*e+1},easeInOutQuint:function easeInOutQuint(e){return 1>(e/=.5)?.5*e*e*e*e*e:.5*((e-=2)*e*e*e*e+2)},easeInSine:function easeInSine(e){return-Rt(e*(o/2))+1},easeOutSine:function easeOutSine(e){return Lt(e*(o/2))},easeInOutSine:function easeInOutSine(e){return-.5*(Rt(o*e)-1)},easeInExpo:function easeInExpo(e){return 0===e?0:d(2,10*(e-1))},easeOutExpo:function easeOutExpo(e){return 1===e?1:-d(2,-10*e)+1},easeInOutExpo:function easeInOutExpo(e){return 0===e?0:1===e?1:1>(e/=.5)?.5*d(2,10*(e-1)):.5*(-d(2,-10*--e)+2)},easeInCirc:function easeInCirc(e){return 1<=e?e:-(Ft(1-e*e)-1)},easeOutCirc:function easeOutCirc(e){return Ft(1- --e*e)},easeInOutCirc:function easeInOutCirc(e){return 1>(e/=.5)?-.5*(Ft(1-e*e)-1):.5*(Ft(1-(e-=2)*e)+1)},easeInElastic:function easeInElastic(e){var i=1.70158,n=0,l=1;return 0===e?0:1===e?1:(n||(n=.3),1>l?(l=1,i=n/4):i=n/(2*o)*Ot(1/l),-(l*d(2,10*(e-=1))*Lt((e-i)*(2*o)/n)))},easeOutElastic:function easeOutElastic(e){var t=1.70158,i=0,n=1;return 0===e?0:1===e?1:(i||(i=.3),1>n?(n=1,t=i/4):t=i/(2*o)*Ot(1/n),n*d(2,-10*e)*Lt((e-t)*(2*o)/i)+1)},easeInOutElastic:function easeInOutElastic(e){var i=1.70158,n=0,l=1;return 0===e?0:2==(e/=.5)?1:(n||(n=.45),1>l?(l=1,i=n/4):i=n/(2*o)*Ot(1/l),1>e?-.5*(l*d(2,10*(e-=1))*Lt((e-i)*(2*o)/n)):.5*(l*d(2,-10*(e-=1))*Lt((e-i)*(2*o)/n))+1)},easeInBack:function easeInBack(e){var t=1.70158;return e*e*((t+1)*e-t)},easeOutBack:function easeOutBack(e){var a=1.70158;return--e*e*((a+1)*e+a)+1},easeInOutBack:function easeInOutBack(e){var a=1.70158;return 1>(e/=.5)?.5*(e*e*(((a*=1.525)+1)*e-a)):.5*((e-=2)*e*(((a*=1.525)+1)*e+a)+2)},easeInBounce:function easeInBounce(e){return 1-ea.easeOutBounce(1-e)},easeOutBounce:function easeOutBounce(e){return e<1/2.75?7.5625*e*e:e<2/2.75?7.5625*(e-=1.5/2.75)*e+.75:e<2.5/2.75?7.5625*(e-=2.25/2.75)*e+.9375:7.5625*(e-=2.625/2.75)*e+.984375},easeInOutBounce:function easeInOutBounce(e){return .5>e?.5*ea.easeInBounce(2*e):.5*ea.easeOutBounce(2*e-1)+.5}};Qt.easingEffects=ea;var ta=o,aa=ta/2,ia=ta/4,oa=2*ta/3,na={/**
		 * Clears the entire canvas associated to the given `chart`.
		 * @param {Chart} chart - The chart for which to clear the canvas.
		 */clear:function clear(e){e.ctx.clearRect(0,0,e.width,e.height)},/**
		 * Creates a "path" for a rectangle with rounded corners at position (x, y) with a
		 * given size (width, height) and the same `radius` for all corners.
		 * @param {CanvasRenderingContext2D} ctx - The canvas 2D Context.
		 * @param {number} x - The x axis of the coordinate for the rectangle starting point.
		 * @param {number} y - The y axis of the coordinate for the rectangle starting point.
		 * @param {number} width - The rectangle's width.
		 * @param {number} height - The rectangle's height.
		 * @param {number} radius - The rounded amount (in pixels) for the four corners.
		 * @todo handle `radius` as top-left, top-right, bottom-right, bottom-left array/object?
		 */roundedRect:function roundedRect(e,t,a,i,o,n){if(n){var s=p(n,o/2,i/2),l=t+s,d=a+s,c=t+i-s,h=a+o-s;e.moveTo(t,d),l<c&&d<h?(e.arc(l,d,s,-ta,-aa),e.arc(c,d,s,-aa,0),e.arc(c,h,s,0,aa),e.arc(l,h,s,aa,ta)):l<c?(e.moveTo(l,a),e.arc(c,d,s,-aa,aa),e.arc(l,d,s,aa,ta+aa)):d<h?(e.arc(l,d,s,-ta,0),e.arc(l,h,s,0,ta)):e.arc(l,d,s,-ta,ta),e.closePath(),e.moveTo(t,a)}else e.rect(t,a,i,o)},drawPoint:function drawPoint(e,t,a,i,o,n){var s=Math.SQRT1_2,l=(n||0)*(ta/180),d,c,h,u,p;if(t&&"object"===_typeof(t)&&(d=t.toString(),"[object HTMLImageElement]"===d||"[object HTMLCanvasElement]"===d))return void e.drawImage(t,i-t.width/2,o-t.height/2,t.width,t.height);if(!(isNaN(a)||0>=a)){switch(e.beginPath(),t){// Default includes circle
default:e.arc(i,o,a,0,2*ta),e.closePath();break;case"triangle":e.moveTo(i+Lt(l)*a,o-Rt(l)*a),l+=oa,e.lineTo(i+Lt(l)*a,o-Rt(l)*a),l+=oa,e.lineTo(i+Lt(l)*a,o-Rt(l)*a),e.closePath();break;case"rectRounded":p=.516*a,u=a-p,c=Rt(l+ia)*u,h=Lt(l+ia)*u,e.arc(i-c,o-h,p,l-ta,l-aa),e.arc(i+h,o-c,p,l-aa,l),e.arc(i+c,o+h,p,l,l+aa),e.arc(i-h,o+c,p,l+aa,l+ta),e.closePath();break;case"rect":if(!n){u=s*a,e.rect(i-u,o-u,2*u,2*u);break}l+=ia;/* falls through */case"rectRot":c=Rt(l)*a,h=Lt(l)*a,e.moveTo(i-c,o-h),e.lineTo(i+h,o-c),e.lineTo(i+c,o+h),e.lineTo(i-h,o+c),e.closePath();break;case"crossRot":l+=ia;/* falls through */case"cross":c=Rt(l)*a,h=Lt(l)*a,e.moveTo(i-c,o-h),e.lineTo(i+c,o+h),e.moveTo(i+h,o-c),e.lineTo(i-h,o+c);break;case"star":c=Rt(l)*a,h=Lt(l)*a,e.moveTo(i-c,o-h),e.lineTo(i+c,o+h),e.moveTo(i+h,o-c),e.lineTo(i-h,o+c),l+=ia,c=Rt(l)*a,h=Lt(l)*a,e.moveTo(i-c,o-h),e.lineTo(i+c,o+h),e.moveTo(i+h,o-c),e.lineTo(i-h,o+c);break;case"line":c=Rt(l)*a,h=Lt(l)*a,e.moveTo(i-c,o-h),e.lineTo(i+c,o+h);break;case"dash":e.moveTo(i,o),e.lineTo(i+Rt(l)*a,o+Lt(l)*a);}e.fill(),e.stroke()}},/**
		 * Returns true if the point is inside the rectangle
		 * @param {object} point - The point to test
		 * @param {object} area - The rectangle
		 * @returns {boolean}
		 * @private
		 */_isPointInArea:function _isPointInArea(e,t){var a=1e-6;// 1e-6 is margin in pixels for accumulated error.
return e.x>t.left-a&&e.x<t.right+a&&e.y>t.top-a&&e.y<t.bottom+a},clipArea:function clipArea(e,t){e.save(),e.beginPath(),e.rect(t.left,t.top,t.right-t.left,t.bottom-t.top),e.clip()},unclipArea:function unclipArea(e){e.restore()},lineTo:function lineTo(e,t,a,i){var o=a.steppedLine;if(o){if("middle"===o){var n=(t.x+a.x)/2;e.lineTo(n,i?a.y:t.y),e.lineTo(n,i?t.y:a.y)}else"after"===o&&!i||"after"!==o&&i?e.lineTo(t.x,a.y):e.lineTo(a.x,t.y);return void e.lineTo(a.x,a.y)}return a.tension?void e.bezierCurveTo(i?t.controlPointPreviousX:t.controlPointNextX,i?t.controlPointPreviousY:t.controlPointNextY,i?a.controlPointNextX:a.controlPointPreviousX,i?a.controlPointNextY:a.controlPointPreviousY,a.x,a.y):void e.lineTo(a.x,a.y)}};Qt.clear=na.clear,Qt.drawRoundedRectangle=function(e){e.beginPath(),na.roundedRect.apply(na,arguments)};var sa={/**
		 * @private
		 */_set:function _set(e,t){return Qt.merge(this[e]||(this[e]={}),t)}};sa._set("global",{defaultColor:"rgba(0,0,0,0.1)",defaultFontColor:"#666",defaultFontFamily:"'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",defaultFontSize:12,defaultFontStyle:"normal",defaultLineHeight:1.2,showLines:!0});var ra=sa,la=Qt.valueOrDefault,da=Qt;da.easing={effects:ea},da.canvas=na,da.options={/**
		 * Converts the given line height `value` in pixels for a specific font `size`.
		 * @param {number|string} value - The lineHeight to parse (eg. 1.6, '14px', '75%', '1.6em').
		 * @param {number} size - The font size (in pixels) used to resolve relative `value`.
		 * @returns {number} The effective line height in pixels (size * 1.2 if value is invalid).
		 * @see https://developer.mozilla.org/en-US/docs/Web/CSS/line-height
		 * @since 2.7.0
		 */toLineHeight:function toLineHeight(e,t){var a=(""+e).match(/^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/);if(!a||"normal"===a[1])return 1.2*t;switch(e=+a[2],a[3]){case"px":return e;case"%":e/=100;break;default:}return t*e},/**
		 * Converts the given value into a padding object with pre-computed width/height.
		 * @param {number|object} value - If a number, set the value to all TRBL component,
		 *  else, if and object, use defined properties and sets undefined ones to 0.
		 * @returns {object} The padding values (top, right, bottom, left, width, height)
		 * @since 2.7.0
		 */toPadding:function toPadding(e){var a,i,o,n;return Qt.isObject(e)?(a=+e.top||0,i=+e.right||0,o=+e.bottom||0,n=+e.left||0):a=i=o=n=+e||0,{top:a,right:i,bottom:o,left:n,height:a+o,width:n+i}},/**
		 * Parses font options and returns the font object.
		 * @param {object} options - A object that contains font options to be parsed.
		 * @return {object} The font object.
		 * @todo Support font.* options and renamed to toFont().
		 * @private
		 */_parseFont:function _parseFont(e){var t=ra.global,a=la(e.fontSize,t.defaultFontSize),i={family:la(e.fontFamily,t.defaultFontFamily),lineHeight:Qt.options.toLineHeight(la(e.lineHeight,t.defaultLineHeight),a),size:a,style:la(e.fontStyle,t.defaultFontStyle),weight:null,string:""};return i.string=V(i),i},/**
		 * Evaluates the given `inputs` sequentially and returns the first defined value.
		 * @param {Array} inputs - An array of values, falling back to the last value.
		 * @param {object} [context] - If defined and the current value is a function, the value
		 * is called with `context` as first argument and the result becomes the new input.
		 * @param {number} [index] - If defined and the current value is an array, the value
		 * at `index` become the new input.
		 * @since 2.7.0
		 */resolve:function(e,t,a){var o,n,s;for(o=0,n=e.length;o<n;++o)if((s=e[o],void 0!==s)&&(void 0!==t&&"function"==typeof s&&(s=s(t)),void 0!==a&&Qt.isArray(s)&&(s=s[a]),void 0!==s))return s}};var ca=function(e){da.extend(this,e),this.initialize.apply(this,arguments)};da.extend(ca.prototype,{initialize:function initialize(){this.hidden=!1},pivot:function pivot(){var e=this;return e._view||(e._view=da.clone(e._model)),e._start={},e},transition:function transition(e){var t=this,a=t._model,i=t._start,o=t._view;// No animation -> No Transition
return a&&1!==e?(o||(o=t._view={}),i||(i=t._start={}),H(i,o,a,e),t):(t._view=a,t._start=null,t)},tooltipPosition:function tooltipPosition(){return{x:this._model.x,y:this._model.y}},hasValue:function hasValue(){return da.isNumber(this._model.x)&&da.isNumber(this._model.y)}}),ca.extend=da.inherits;var ha=ca,ga=ha.extend({chart:null,// the animation associated chart instance
currentStep:0,// the current animation step
numSteps:60,// default number of steps
easing:"",// the easing to use for this animation
render:null,// render function used by the animation service
onAnimationProgress:null,// user specified callback to fire on each step of the animation
onAnimationComplete:null// user specified callback to fire when the animation finishes
}),ua=ga;Object.defineProperty(ga.prototype,"animationObject",{get:function get(){return this}}),Object.defineProperty(ga.prototype,"chartInstance",{get:function get(){return this.chart},set:function set(e){this.chart=e}}),ra._set("global",{animation:{duration:1e3,easing:"easeOutQuart",onProgress:da.noop,onComplete:da.noop}});var pa={animations:[],request:null,/**
		 * @param {Chart} chart - The chart to animate.
		 * @param {Chart.Animation} animation - The animation that we will animate.
		 * @param {number} duration - The animation duration in ms.
		 * @param {boolean} lazy - if true, the chart is not marked as animating to enable more responsive interactions
		 */addAnimation:function addAnimation(e,t,a,o){var n=this.animations,s,l;for(t.chart=e,t.startTime=Date.now(),t.duration=a,o||(e.animating=!0),(s=0,l=n.length);s<l;++s)if(n[s].chart===e)return void(n[s]=t);n.push(t),1===n.length&&this.requestAnimationFrame()},cancelAnimation:function cancelAnimation(e){var t=da.findIndex(this.animations,function(t){return t.chart===e});-1!==t&&(this.animations.splice(t,1),e.animating=!1)},requestAnimationFrame:function requestAnimationFrame(){var e=this;null===e.request&&(e.request=da.requestAnimFrame.call(window,function(){e.request=null,e.startDigest()}))},/**
		 * @private
		 */startDigest:function startDigest(){var e=this;e.advance(),0<e.animations.length&&e.requestAnimationFrame()},/**
		 * @private
		 */advance:function advance(){// 1 animation per chart, so we are looping charts here
for(var e=this.animations,t=0,a,o,n,s;t<e.length;)// Make sure that currentStep starts at 1
// https://github.com/chartjs/Chart.js/issues/6104
a=e[t],o=a.chart,n=a.numSteps,s=m((Date.now()-a.startTime)/a.duration*n)+1,a.currentStep=p(s,n),da.callback(a.render,[o,a],o),da.callback(a.onAnimationProgress,[a],o),a.currentStep>=n?(da.callback(a.onAnimationComplete,[a],o),o.animating=!1,e.splice(t,1)):++t}},ma=da.options.resolve,fa=["push","pop","shift","splice","unshift"],ya=function(e,t){this.initialize(e,t)};da.extend(ya.prototype,{/**
		 * Element type used to generate a meta dataset (e.g. Chart.element.Line).
		 * @type {Chart.core.element}
		 */datasetElementType:null,/**
		 * Element type used to generate a meta data (e.g. Chart.element.Point).
		 * @type {Chart.core.element}
		 */dataElementType:null,initialize:function initialize(e,t){var a=this;a.chart=e,a.index=t,a.linkScales(),a.addElements()},updateIndex:function updateIndex(e){this.index=e},linkScales:function linkScales(){var e=this,t=e.getMeta(),a=e.getDataset();null!==t.xAxisID&&t.xAxisID in e.chart.scales||(t.xAxisID=a.xAxisID||e.chart.options.scales.xAxes[0].id),null!==t.yAxisID&&t.yAxisID in e.chart.scales||(t.yAxisID=a.yAxisID||e.chart.options.scales.yAxes[0].id)},getDataset:function getDataset(){return this.chart.data.datasets[this.index]},getMeta:function getMeta(){return this.chart.getDatasetMeta(this.index)},getScaleForId:function getScaleForId(e){return this.chart.scales[e]},/**
		 * @private
		 */_getValueScaleId:function _getValueScaleId(){return this.getMeta().yAxisID},/**
		 * @private
		 */_getIndexScaleId:function _getIndexScaleId(){return this.getMeta().xAxisID},/**
		 * @private
		 */_getValueScale:function _getValueScale(){return this.getScaleForId(this._getValueScaleId())},/**
		 * @private
		 */_getIndexScale:function _getIndexScale(){return this.getScaleForId(this._getIndexScaleId())},reset:function reset(){this.update(!0)},/**
		 * @private
		 */destroy:function destroy(){this._data&&E(this._data,this)},createMetaDataset:function createMetaDataset(){var e=this,t=e.datasetElementType;return t&&new t({_chart:e.chart,_datasetIndex:e.index})},createMetaData:function createMetaData(e){var t=this,a=t.dataElementType;return a&&new a({_chart:t.chart,_datasetIndex:t.index,_index:e})},addElements:function addElements(){var e=this,t=e.getMeta(),a=e.getDataset().data||[],o=t.data,n,s;for(n=0,s=a.length;n<s;++n)o[n]=o[n]||e.createMetaData(n);t.dataset=t.dataset||e.createMetaDataset()},addElementAndReset:function addElementAndReset(e){var t=this.createMetaData(e);this.getMeta().data.splice(e,0,t),this.updateElement(t,e,!0)},buildOrUpdateElements:function buildOrUpdateElements(){var e=this,t=e.getDataset(),a=t.data||(t.data=[]);e._data!==a&&(e._data&&E(e._data,e),a&&Object.isExtensible(a)&&B(a,e),e._data=a),e.resyncElements()},update:da.noop,transition:function transition(e){for(var t=this.getMeta(),a=t.data||[],o=a.length,n=0;n<o;++n)a[n].transition(e);t.dataset&&t.dataset.transition(e)},draw:function draw(){var e=this.getMeta(),t=e.data||[],a=t.length,o=0;for(e.dataset&&e.dataset.draw();o<a;++o)t[o].draw()},removeHoverStyle:function removeHoverStyle(e){da.merge(e._model,e.$previousStyle||{}),delete e.$previousStyle},setHoverStyle:function setHoverStyle(e){var t=this.chart.data.datasets[e._datasetIndex],a=e._index,i=e.custom||{},o=e._model,n=da.getHoverColor;e.$previousStyle={backgroundColor:o.backgroundColor,borderColor:o.borderColor,borderWidth:o.borderWidth},o.backgroundColor=ma([i.hoverBackgroundColor,t.hoverBackgroundColor,n(o.backgroundColor)],void 0,a),o.borderColor=ma([i.hoverBorderColor,t.hoverBorderColor,n(o.borderColor)],void 0,a),o.borderWidth=ma([i.hoverBorderWidth,t.hoverBorderWidth,o.borderWidth],void 0,a)},/**
		 * @private
		 */resyncElements:function resyncElements(){var e=this,t=e.getMeta(),a=e.getDataset().data,i=t.data.length,o=a.length;o<i?t.data.splice(o,i-o):o>i&&e.insertElements(i,o-i)},/**
		 * @private
		 */insertElements:function insertElements(e,t){for(var a=0;a<t;++a)this.addElementAndReset(e+a)},/**
		 * @private
		 */onDataPush:function onDataPush(){var e=arguments.length;this.insertElements(this.getDataset().data.length-e,e)},/**
		 * @private
		 */onDataPop:function onDataPop(){this.getMeta().data.pop()},/**
		 * @private
		 */onDataShift:function onDataShift(){this.getMeta().data.shift()},/**
		 * @private
		 */onDataSplice:function onDataSplice(e,t){this.getMeta().data.splice(e,t),this.insertElements(e,arguments.length-2)},/**
		 * @private
		 */onDataUnshift:function onDataUnshift(){this.insertElements(0,arguments.length)}}),ya.extend=da.inherits;var ba=ya;ra._set("global",{elements:{arc:{backgroundColor:ra.global.defaultColor,borderColor:"#fff",borderWidth:2,borderAlign:"center"}}});var xa=ha.extend({inLabelRange:function inLabelRange(e){var t=this._view;return!!t&&d(e-t.x,2)<d(t.radius+t.hoverRadius,2)},inRange:function inRange(e,t){var a=this._view;if(a){for(var i=da.getAngleFromPoint(a,{x:e,y:t}),n=i.angle,s=i.distance,l=a.startAngle,d=a.endAngle;d<l;)d+=2*o;for(;n>d;)n-=2*o;for(;n<l;)n+=2*o;// Check if within the range of the open/close angle
var c=n>=l&&n<=d,h=s>=a.innerRadius&&s<=a.outerRadius;return c&&h}return!1},getCenterPoint:function getCenterPoint(){var e=this._view,t=(e.startAngle+e.endAngle)/2,a=(e.innerRadius+e.outerRadius)/2;return{x:e.x+Rt(t)*a,y:e.y+Lt(t)*a}},getArea:function getArea(){var e=this._view;return o*((e.endAngle-e.startAngle)/(2*o))*(d(e.outerRadius,2)-d(e.innerRadius,2))},tooltipPosition:function tooltipPosition(){var e=this._view,t=e.startAngle+(e.endAngle-e.startAngle)/2,a=(e.outerRadius-e.innerRadius)/2+e.innerRadius;return{x:e.x+Rt(t)*a,y:e.y+Lt(t)*a}},draw:function draw(){var e=this._chart.ctx,t=this._view,a=t.startAngle,i=t.endAngle,n="inner"===t.borderAlign?.33:0,s;e.save(),e.beginPath(),e.arc(t.x,t.y,c(t.outerRadius-n,0),a,i),e.arc(t.x,t.y,t.innerRadius,i,a,!0),e.closePath(),e.fillStyle=t.backgroundColor,e.fill(),t.borderWidth&&("inner"===t.borderAlign?(e.beginPath(),s=n/t.outerRadius,e.arc(t.x,t.y,t.outerRadius,a-s,i+s),t.innerRadius>n?(s=n/t.innerRadius,e.arc(t.x,t.y,t.innerRadius-n,i+s,a-s,!0)):e.arc(t.x,t.y,n,i+o/2,a-o/2),e.closePath(),e.clip(),e.beginPath(),e.arc(t.x,t.y,t.outerRadius,a,i),e.arc(t.x,t.y,t.innerRadius,i,a,!0),e.closePath(),e.lineWidth=2*t.borderWidth,e.lineJoin="round"):(e.lineWidth=t.borderWidth,e.lineJoin="bevel"),e.strokeStyle=t.borderColor,e.stroke()),e.restore()}}),_a=da.valueOrDefault,ka=ra.global.defaultColor;ra._set("global",{elements:{line:{tension:.4,backgroundColor:ka,borderWidth:3,borderColor:ka,borderCapStyle:"butt",borderDash:[],borderDashOffset:0,borderJoinStyle:"miter",capBezierPoints:!0,fill:!0// do we fill in the area between the line and its base axis
}}});var va=ha.extend({draw:function draw(){var e=this,t=e._view,a=e._chart.ctx,i=t.spanGaps,o=e._children.slice(),n=ra.global,s=n.elements.line,l=-1,d,c,h,u;for(e._loop&&o.length&&o.push(o[0]),a.save(),a.lineCap=t.borderCapStyle||s.borderCapStyle,a.setLineDash&&a.setLineDash(t.borderDash||s.borderDash),a.lineDashOffset=_a(t.borderDashOffset,s.borderDashOffset),a.lineJoin=t.borderJoinStyle||s.borderJoinStyle,a.lineWidth=_a(t.borderWidth,s.borderWidth),a.strokeStyle=t.borderColor||n.defaultColor,a.beginPath(),l=-1,d=0;d<o.length;++d)c=o[d],h=da.previousItem(o,d),u=c._view,0===d?!u.skip&&(a.moveTo(u.x,u.y),l=d):(h=-1===l?h:o[l],!u.skip&&((l===d-1||i)&&-1!==l?da.canvas.lineTo(a,h._view,c._view):a.moveTo(u.x,u.y),l=d));a.stroke(),a.restore()}}),wa=da.valueOrDefault,Sa=ra.global.defaultColor;ra._set("global",{elements:{point:{radius:3,pointStyle:"circle",backgroundColor:Sa,borderColor:Sa,borderWidth:1,// Hover
hitRadius:1,hoverRadius:4,hoverBorderWidth:1}}});var Da=ha.extend({inRange:function inRange(e,t){var a=this._view;return!!a&&d(e-a.x,2)+d(t-a.y,2)<d(a.hitRadius+a.radius,2)},inLabelRange:j,inXRange:j,inYRange:function(e){var t=this._view;return!!t&&u(e-t.y)<t.radius+t.hitRadius},getCenterPoint:function getCenterPoint(){var e=this._view;return{x:e.x,y:e.y}},getArea:function getArea(){return o*d(this._view.radius,2)},tooltipPosition:function tooltipPosition(){var e=this._view;return{x:e.x,y:e.y,padding:e.radius+e.borderWidth}},draw:function draw(e){var t=this._view,a=this._chart.ctx,i=t.pointStyle,o=t.rotation,n=t.radius,s=t.x,l=t.y,d=ra.global,c=d.defaultColor;// eslint-disable-line no-shadow
t.skip||(void 0===e||da.canvas._isPointInArea(t,e))&&(a.strokeStyle=t.borderColor||c,a.lineWidth=wa(t.borderWidth,d.elements.point.borderWidth),a.fillStyle=t.backgroundColor||c,da.canvas.drawPoint(a,i,n,s,l,o))}}),Ca=ra.global.defaultColor;ra._set("global",{elements:{rectangle:{backgroundColor:Ca,borderColor:Ca,borderSkipped:"bottom",borderWidth:0}}});var Ta=ha.extend({draw:function draw(){var e=this._chart.ctx,t=this._view,a=X(t),i=a.outer,o=a.inner;e.fillStyle=t.backgroundColor,e.fillRect(i.x,i.y,i.w,i.h),i.w===o.w&&i.h===o.h||(e.save(),e.beginPath(),e.rect(i.x,i.y,i.w,i.h),e.clip(),e.fillStyle=t.borderColor,e.rect(o.x,o.y,o.w,o.h),e.fill("evenodd"),e.restore())},height:function height(){var e=this._view;return e.base-e.y},inRange:function inRange(e,t){return K(this._view,e,t)},inLabelRange:function inLabelRange(e,t){var a=this._view;return U(a)?K(a,e,null):K(a,null,t)},inXRange:function inXRange(e){return K(this._view,e,null)},inYRange:function inYRange(e){return K(this._view,null,e)},getCenterPoint:function getCenterPoint(){var e=this._view,t,a;return U(e)?(t=e.x,a=(e.y+e.base)/2):(t=(e.x+e.base)/2,a=e.y),{x:t,y:a}},getArea:function getArea(){var e=this._view;return U(e)?e.width*u(e.y-e.base):e.height*u(e.x-e.base)},tooltipPosition:function tooltipPosition(){var e=this._view;return{x:e.x,y:e.y}}}),Pa={};Pa.Arc=xa,Pa.Line=va,Pa.Point=Da,Pa.Rectangle=Ta;var Aa=da.options.resolve;ra._set("bar",{hover:{mode:"label"},scales:{xAxes:[{type:"category",categoryPercentage:.8,barPercentage:.9,offset:!0,gridLines:{offsetGridLines:!0}}],yAxes:[{type:"linear"}]}});var Oa=ba.extend({dataElementType:Pa.Rectangle,initialize:function initialize(){var e=this,t;ba.prototype.initialize.apply(e,arguments),t=e.getMeta(),t.stack=e.getDataset().stack,t.bar=!0},update:function update(e){var t=this,a=t.getMeta().data,o,n;for(t._ruler=t.getRuler(),o=0,n=a.length;o<n;++o)t.updateElement(a[o],o,e)},updateElement:function updateElement(e,t,a){var i=this,o=i.getMeta(),n=i.getDataset(),s=i._resolveElementOptions(e,t);e._xScale=i.getScaleForId(o.xAxisID),e._yScale=i.getScaleForId(o.yAxisID),e._datasetIndex=i.index,e._index=t,e._model={backgroundColor:s.backgroundColor,borderColor:s.borderColor,borderSkipped:s.borderSkipped,borderWidth:s.borderWidth,datasetLabel:n.label,label:i.chart.data.labels[t]},i._updateElementGeometry(e,t,a),e.pivot()},/**
		 * @private
		 */_updateElementGeometry:function _updateElementGeometry(e,t,a){var i=this,o=e._model,n=i._getValueScale(),s=n.getBasePixel(),l=n.isHorizontal(),d=i._ruler||i.getRuler(),c=i.calculateBarValuePixels(i.index,t),h=i.calculateBarIndexPixels(i.index,t,d);o.horizontal=l,o.base=a?s:c.base,o.x=l?a?s:c.head:h.center,o.y=l?h.center:a?s:c.head,o.height=l?h.size:void 0,o.width=l?void 0:h.size},/**
		 * Returns the stacks based on groups and bar visibility.
		 * @param {number} [last] - The dataset index
		 * @returns {string[]} The list of stack IDs
		 * @private
		 */_getStacks:function _getStacks(e){var t=this,a=t.chart,o=t._getIndexScale(),n=o.options.stacked,s=void 0===e?a.data.datasets.length:e+1,l=[],d,c;for(d=0;d<s;++d)c=a.getDatasetMeta(d),c.bar&&a.isDatasetVisible(d)&&(!1===n||!0===n&&-1===l.indexOf(c.stack)||void 0===n&&(void 0===c.stack||-1===l.indexOf(c.stack)))&&l.push(c.stack);return l},/**
		 * Returns the effective number of stacks based on groups and bar visibility.
		 * @private
		 */getStackCount:function getStackCount(){return this._getStacks().length},/**
		 * Returns the stack index for the given dataset based on groups and bar visibility.
		 * @param {number} [datasetIndex] - The dataset index
		 * @param {string} [name] - The stack name to find
		 * @returns {number} The stack index
		 * @private
		 */getStackIndex:function getStackIndex(e,t){var a=this._getStacks(e),i=void 0===t?-1:a.indexOf(t);// indexOf returns -1 if element is not present
return-1===i?a.length-1:i},/**
		 * @private
		 */getRuler:function getRuler(){var e=this,t=e._getIndexScale(),a=e.getStackCount(),o=e.index,n=t.isHorizontal(),s=n?t.left:t.top,l=s+(n?t.width:t.height),d=[],c,h,u;for(c=0,h=e.getMeta().data.length;c<h;++c)d.push(t.getPixelForValue(null,c,o));return u=da.isNullOrUndef(t.options.barThickness)?$(t,d):-1,{min:u,pixels:d,start:s,end:l,stackCount:a,scale:t}},/**
		 * Note: pixel values are not clamped to the scale area.
		 * @private
		 */calculateBarValuePixels:function calculateBarValuePixels(e,t){var a=this,o=a.chart,n=a.getMeta(),s=a._getValueScale(),l=s.isHorizontal(),d=o.data.datasets,c=+s.getRightValue(d[e].data[t]),h=s.options.minBarLength,p=s.options.stacked,m=n.stack,f=0,y,x,_,k,v,w;if(p||void 0===p&&void 0!==m)for(y=0;y<e;++y)x=o.getDatasetMeta(y),x.bar&&x.stack===m&&x.controller._getValueScaleId()===s.id&&o.isDatasetVisible(y)&&(_=+s.getRightValue(d[y].data[t]),(0>c&&0>_||0<=c&&0<_)&&(f+=_));return k=s.getPixelForValue(f),v=s.getPixelForValue(f+c),w=v-k,void 0!==h&&u(w)<h&&(w=h,v=0<=c&&!l||0>c&&l?k-h:k+h),{size:w,base:k,head:v,center:v+w/2}},/**
		 * @private
		 */calculateBarIndexPixels:function calculateBarIndexPixels(e,t,a){var i=this,o=a.scale.options,n="flex"===o.barThickness?Q(t,a,o):J(t,a,o),s=i.getStackIndex(e,i.getMeta().stack),l=n.start+n.chunk*s+n.chunk/2,d=p(da.valueOrDefault(o.maxBarThickness,1/0),n.chunk*n.ratio);return{base:l-d/2,head:l+d/2,center:l,size:d}},draw:function draw(){var e=this,t=e.chart,a=e._getValueScale(),o=e.getMeta().data,n=e.getDataset(),s=o.length,l=0;for(da.canvas.clipArea(t.ctx,t.chartArea);l<s;++l)isNaN(a.getRightValue(n.data[l]))||o[l].draw();da.canvas.unclipArea(t.ctx)},/**
		 * @private
		 */_resolveElementOptions:function _resolveElementOptions(e,t){var a=this,o=a.chart,n=o.data.datasets,s=n[a.index],l=e.custom||{},d=o.options.elements.rectangle,c={},h={chart:o,dataIndex:t,dataset:s,datasetIndex:a.index},u=["backgroundColor","borderColor","borderSkipped","borderWidth"],p,m,f;for(p=0,m=u.length;p<m;++p)f=u[p],c[f]=Aa([l[f],s[f],d[f]],h,t);return c}}),Ma=da.valueOrDefault,La=da.options.resolve;ra._set("bubble",{hover:{mode:"single"},scales:{xAxes:[{type:"linear",// bubble should probably use a linear scale by default
position:"bottom",id:"x-axis-0"// need an ID so datasets can reference the scale
}],yAxes:[{type:"linear",position:"left",id:"y-axis-0"}]},tooltips:{callbacks:{title:function(){// Title doesn't make sense for scatter since we format the data as a point
return""},label:function label(e,t){var a=t.datasets[e.datasetIndex].label||"",i=t.datasets[e.datasetIndex].data[e.index];return a+": ("+e.xLabel+", "+e.yLabel+", "+i.r+")"}}}});var Ra=ba.extend({/**
		 * @protected
		 */dataElementType:Pa.Point,/**
		 * @protected
		 */update:function update(e){var t=this,a=t.getMeta(),i=a.data;da.each(i,function(a,i){t.updateElement(a,i,e)})},/**
		 * @protected
		 */updateElement:function updateElement(e,t,a){var i=this,o=i.getMeta(),n=e.custom||{},s=i.getScaleForId(o.xAxisID),l=i.getScaleForId(o.yAxisID),d=i._resolveElementOptions(e,t),c=i.getDataset().data[t],h=i.index,u=a?s.getPixelForDecimal(.5):s.getPixelForValue("object"===_typeof(c)?c:NaN,t,h),p=a?l.getBasePixel():l.getPixelForValue(c,t,h);e._xScale=s,e._yScale=l,e._options=d,e._datasetIndex=h,e._index=t,e._model={backgroundColor:d.backgroundColor,borderColor:d.borderColor,borderWidth:d.borderWidth,hitRadius:d.hitRadius,pointStyle:d.pointStyle,rotation:d.rotation,radius:a?0:d.radius,skip:n.skip||isNaN(u)||isNaN(p),x:u,y:p},e.pivot()},/**
		 * @protected
		 */setHoverStyle:function setHoverStyle(e){var t=e._model,a=e._options,i=da.getHoverColor;e.$previousStyle={backgroundColor:t.backgroundColor,borderColor:t.borderColor,borderWidth:t.borderWidth,radius:t.radius},t.backgroundColor=Ma(a.hoverBackgroundColor,i(a.backgroundColor)),t.borderColor=Ma(a.hoverBorderColor,i(a.borderColor)),t.borderWidth=Ma(a.hoverBorderWidth,a.borderWidth),t.radius=a.radius+a.hoverRadius},/**
		 * @private
		 */_resolveElementOptions:function _resolveElementOptions(e,t){var a=this,o=a.chart,n=o.data.datasets,s=n[a.index],l=e.custom||{},d=o.options.elements.point,c=s.data[t],h={},u={chart:o,dataIndex:t,dataset:s,datasetIndex:a.index},p=["backgroundColor","borderColor","borderWidth","hoverBackgroundColor","hoverBorderColor","hoverBorderWidth","hoverRadius","hitRadius","pointStyle","rotation"],m,f,y;for(m=0,f=p.length;m<f;++m)y=p[m],h[y]=La([l[y],s[y],d[y]],u,t);// Custom radius resolution
return h.radius=La([l.radius,c?c.r:void 0,s.radius,d.radius],u,t),h}}),Fa=da.options.resolve,Ia=da.valueOrDefault;ra._set("doughnut",{animation:{// Boolean - Whether we animate the rotation of the Doughnut
animateRotate:!0,// Boolean - Whether we animate scaling the Doughnut from the centre
animateScale:!1},hover:{mode:"single"},legendCallback:function legendCallback(e){var t=["<ul class=\""+e.id+"-legend\">"],a=e.data,o=a.datasets,n=a.labels;if(o.length)for(var s=0;s<o[0].data.length;++s)t.push("<li><span style=\"background-color:"+o[0].backgroundColor[s]+"\"></span>"),n[s]&&t.push(n[s]),t.push("</li>");return t.push("</ul>"),t.join("")},legend:{labels:{generateLabels:function generateLabels(e){var t=e.data;return t.labels.length&&t.datasets.length?t.labels.map(function(a,o){var i=e.getDatasetMeta(0),n=t.datasets[0],s=i.data[o],l=s&&s.custom||{},d=e.options.elements.arc,c=Fa([l.backgroundColor,n.backgroundColor,d.backgroundColor],void 0,o),h=Fa([l.borderColor,n.borderColor,d.borderColor],void 0,o),u=Fa([l.borderWidth,n.borderWidth,d.borderWidth],void 0,o);return{text:a,fillStyle:c,strokeStyle:h,lineWidth:u,hidden:isNaN(n.data[o])||i.data[o].hidden,// Extra data used for toggling the correct item
index:o}}):[]}},onClick:function onClick(t,e){var a=e.index,o=this.chart,n,s,l;for(n=0,s=(o.data.datasets||[]).length;n<s;++n)l=o.getDatasetMeta(n),l.data[a]&&(l.data[a].hidden=!l.data[a].hidden);o.update()}},// The percentage of the chart that we cut out of the middle.
cutoutPercentage:50,// The rotation of the chart, where the first data arc begins.
rotation:-.5*o,// The total circumference of the chart.
circumference:2*o,// Need to override these to give a nice default
tooltips:{callbacks:{title:function(){return""},label:function label(e,t){var a=t.labels[e.index],i=": "+t.datasets[e.datasetIndex].data[e.index];return da.isArray(a)?(a=a.slice(),a[0]+=i):a+=i,a}}}});var Wa=ba.extend({dataElementType:Pa.Arc,linkScales:da.noop,// Get index of the dataset in relation to the visible datasets. This allows determining the inner and outer radius correctly
getRingIndex:function getRingIndex(e){for(var t=0,a=0;a<e;++a)this.chart.isDatasetVisible(a)&&++t;return t},update:function update(e){var t=this,a=t.chart,n=a.chartArea,s=a.options,l=n.right-n.left,d=n.bottom-n.top,h=p(l,d),u={x:0,y:0},m=t.getMeta(),f=m.data,y=s.cutoutPercentage,x=s.circumference,_=t._getRingWeight(t.index),k,v;// If the chart's circumference isn't a full circle, calculate minSize as a ratio of the width/height of the arc
if(x<2*o){var w=s.rotation%(2*o);w+=2*o*(w>=o?-1:w<-o?1:0);var S=w+x,D={x:Rt(w),y:Lt(w)},C={x:Rt(S),y:Lt(S)},T=0>=w&&0<=S||w<=2*o&&2*o<=S,P=w<=.5*o&&.5*o<=S||w<=2.5*o&&2.5*o<=S,A=w<=-o&&-o<=S||w<=o&&o<=S,O=w<=.5*-o&&.5*-o<=S||w<=1.5*o&&1.5*o<=S,M=y/100,L={x:A?-1:p(D.x*(0>D.x?1:M),C.x*(0>C.x?1:M)),y:O?-1:p(D.y*(0>D.y?1:M),C.y*(0>C.y?1:M))},R={x:T?1:c(D.x*(0<D.x?1:M),C.x*(0<C.x?1:M)),y:P?1:c(D.y*(0<D.y?1:M),C.y*(0<C.y?1:M))},F={width:.5*(R.x-L.x),height:.5*(R.y-L.y)};h=p(l/F.width,d/F.height),u={x:-.5*(R.x+L.x),y:-.5*(R.y+L.y)}}for(k=0,v=f.length;k<v;++k)f[k]._options=t._resolveElementOptions(f[k],k);for(a.borderWidth=t.getMaxBorderWidth(),a.outerRadius=c((h-a.borderWidth)/2,0),a.innerRadius=c(y?a.outerRadius/100*y:0,0),a.radiusLength=(a.outerRadius-a.innerRadius)/(t._getVisibleDatasetWeightTotal()||1),a.offsetX=u.x*a.outerRadius,a.offsetY=u.y*a.outerRadius,m.total=t.calculateTotal(),t.outerRadius=a.outerRadius-a.radiusLength*t._getRingWeightOffset(t.index),t.innerRadius=c(t.outerRadius-a.radiusLength*_,0),(k=0,v=f.length);k<v;++k)t.updateElement(f[k],k,e)},updateElement:function updateElement(e,t,a){var i=this,n=i.chart,s=n.chartArea,l=n.options,d=l.animation,c=(s.left+s.right)/2,h=(s.top+s.bottom)/2,u=l.rotation,p=l.rotation,m=i.getDataset(),f=a&&d.animateRotate?0:e.hidden?0:i.calculateCircumference(m.data[t])*(l.circumference/(2*o)),y=a&&d.animateScale?0:i.innerRadius,x=a&&d.animateScale?0:i.outerRadius,_=e._options||{};da.extend(e,{// Utility
_datasetIndex:i.index,_index:t,// Desired view properties
_model:{backgroundColor:_.backgroundColor,borderColor:_.borderColor,borderWidth:_.borderWidth,borderAlign:_.borderAlign,x:c+n.offsetX,y:h+n.offsetY,startAngle:u,endAngle:p,circumference:f,outerRadius:x,innerRadius:y,label:da.valueAtIndexOrDefault(m.label,t,n.data.labels[t])}});var k=e._model;// Set correct angles if not resetting
a&&d.animateRotate||(k.startAngle=0===t?l.rotation:i.getMeta().data[t-1]._model.endAngle,k.endAngle=k.startAngle+k.circumference),e.pivot()},calculateTotal:function calculateTotal(){var e=this.getDataset(),t=this.getMeta(),a=0,i;/* if (total === 0) {
				total = NaN;
			}*/return da.each(t.data,function(t,o){i=e.data[o],isNaN(i)||t.hidden||(a+=u(i))}),a},calculateCircumference:function calculateCircumference(e){var t=this.getMeta().total;return 0<t&&!isNaN(e)?2*o*(u(e)/t):0},// gets the max border or hover width to properly scale pie charts
getMaxBorderWidth:function getMaxBorderWidth(e){var t=this,a=0,o=t.chart,n,s,l,d,c,h,u,p;if(!e)// Find the outmost visible dataset
for(n=0,s=o.data.datasets.length;n<s;++n)if(o.isDatasetVisible(n)){l=o.getDatasetMeta(n),e=l.data,n!==t.index&&(c=l.controller);break}if(!e)return 0;for(n=0,s=e.length;n<s;++n)d=e[n],h=c?c._resolveElementOptions(d,n):d._options,"inner"!==h.borderAlign&&(u=h.borderWidth,p=h.hoverBorderWidth,a=u>a?u:a,a=p>a?p:a);return a},/**
		 * @protected
		 */setHoverStyle:function setHoverStyle(e){var t=e._model,a=e._options,i=da.getHoverColor;e.$previousStyle={backgroundColor:t.backgroundColor,borderColor:t.borderColor,borderWidth:t.borderWidth},t.backgroundColor=Ia(a.hoverBackgroundColor,i(a.backgroundColor)),t.borderColor=Ia(a.hoverBorderColor,i(a.borderColor)),t.borderWidth=Ia(a.hoverBorderWidth,a.borderWidth)},/**
		 * @private
		 */_resolveElementOptions:function _resolveElementOptions(e,t){var a=this,o=a.chart,n=a.getDataset(),s=e.custom||{},l=o.options.elements.arc,d={},c={chart:o,dataIndex:t,dataset:n,datasetIndex:a.index},h=["backgroundColor","borderColor","borderWidth","borderAlign","hoverBackgroundColor","hoverBorderColor","hoverBorderWidth"],u,p,m;for(u=0,p=h.length;u<p;++u)m=h[u],d[m]=Fa([s[m],n[m],l[m]],c,t);return d},/**
		 * Get radius length offset of the dataset in relation to the visible datasets weights. This allows determining the inner and outer radius correctly
		 * @private
		 */_getRingWeightOffset:function _getRingWeightOffset(e){for(var t=0,a=0;a<e;++a)this.chart.isDatasetVisible(a)&&(t+=this._getRingWeight(a));return t},/**
		 * @private
		 */_getRingWeight:function _getRingWeight(e){return c(Ia(this.chart.data.datasets[e].weight,1),0)},/**
		 * Returns the sum of all visibile data set weights.  This value can be 0.
		 * @private
		 */_getVisibleDatasetWeightTotal:function _getVisibleDatasetWeightTotal(){return this._getRingWeightOffset(this.chart.data.datasets.length)}});ra._set("horizontalBar",{hover:{mode:"index",axis:"y"},scales:{xAxes:[{type:"linear",position:"bottom"}],yAxes:[{type:"category",position:"left",categoryPercentage:.8,barPercentage:.9,offset:!0,gridLines:{offsetGridLines:!0}}]},elements:{rectangle:{borderSkipped:"left"}},tooltips:{mode:"index",axis:"y"}});var Ya=Oa.extend({/**
		 * @private
		 */_getValueScaleId:function _getValueScaleId(){return this.getMeta().xAxisID},/**
		 * @private
		 */_getIndexScaleId:function _getIndexScaleId(){return this.getMeta().yAxisID}}),za=da.valueOrDefault,Va=da.options.resolve,Ha=da.canvas._isPointInArea;ra._set("line",{showLines:!0,spanGaps:!1,hover:{mode:"label"},scales:{xAxes:[{type:"category",id:"x-axis-0"}],yAxes:[{type:"linear",id:"y-axis-0"}]}});var Ba=ba.extend({datasetElementType:Pa.Line,dataElementType:Pa.Point,update:function update(e){var t=this,a=t.getMeta(),o=a.dataset,n=a.data||[],s=t.getScaleForId(a.yAxisID),l=t.getDataset(),d=ee(l,t.chart.options),c,h;// Update Points
for(d&&(void 0!==l.tension&&void 0===l.lineTension&&(l.lineTension=l.tension),o._scale=s,o._datasetIndex=t.index,o._children=n,o._model=t._resolveLineOptions(o),o.pivot()),c=0,h=n.length;c<h;++c)t.updateElement(n[c],c,e);// Now pivot the point for animation
for(d&&0!==o._model.tension&&t.updateBezierControlPoints(),c=0,h=n.length;c<h;++c)n[c].pivot()},updateElement:function updateElement(e,t,a){var i=this,o=i.getMeta(),n=e.custom||{},s=i.getDataset(),l=i.index,d=s.data[t],c=i.getScaleForId(o.yAxisID),h=i.getScaleForId(o.xAxisID),u=o.dataset._model,p=i._resolvePointOptions(e,t),m,f;m=h.getPixelForValue("object"===_typeof(d)?d:NaN,t,l),f=a?c.getBasePixel():i.calculatePointY(d,t,l),e._xScale=h,e._yScale=c,e._options=p,e._datasetIndex=l,e._index=t,e._model={x:m,y:f,skip:n.skip||isNaN(m)||isNaN(f),// Appearance
radius:p.radius,pointStyle:p.pointStyle,rotation:p.rotation,backgroundColor:p.backgroundColor,borderColor:p.borderColor,borderWidth:p.borderWidth,tension:za(n.tension,u?u.tension:0),steppedLine:!!u&&u.steppedLine,// Tooltip
hitRadius:p.hitRadius}},/**
		 * @private
		 */_resolvePointOptions:function _resolvePointOptions(e,t){var a=this,o=a.chart,n=o.data.datasets[a.index],s=e.custom||{},l=o.options.elements.point,d={},c={chart:o,dataIndex:t,dataset:n,datasetIndex:a.index},h={backgroundColor:"pointBackgroundColor",borderColor:"pointBorderColor",borderWidth:"pointBorderWidth",hitRadius:"pointHitRadius",hoverBackgroundColor:"pointHoverBackgroundColor",hoverBorderColor:"pointHoverBorderColor",hoverBorderWidth:"pointHoverBorderWidth",hoverRadius:"pointHoverRadius",pointStyle:"pointStyle",radius:"pointRadius",rotation:"pointRotation"},u=Object.keys(h),p,m,f;for(p=0,m=u.length;p<m;++p)f=u[p],d[f]=Va([s[f],n[h[f]],n[f],l[f]],c,t);return d},/**
		 * @private
		 */_resolveLineOptions:function _resolveLineOptions(e){var t=this,a=t.chart,o=a.data.datasets[t.index],n=e.custom||{},s=a.options,l=s.elements.line,d={},c=["backgroundColor","borderWidth","borderColor","borderCapStyle","borderDash","borderDashOffset","borderJoinStyle","fill","cubicInterpolationMode"],h,u,p;for(h=0,u=c.length;h<u;++h)p=c[h],d[p]=Va([n[p],o[p],l[p]]);// The default behavior of lines is to break at null values, according
// to https://github.com/chartjs/Chart.js/issues/2435#issuecomment-216718158
// This option gives lines the ability to span gaps
return d.spanGaps=za(o.spanGaps,s.spanGaps),d.tension=za(o.lineTension,l.tension),d.steppedLine=Va([n.steppedLine,o.steppedLine,l.stepped]),d},calculatePointY:function calculatePointY(e,t,a){var o=this,n=o.chart,s=o.getMeta(),l=o.getScaleForId(s.yAxisID),d=0,c=0,h,u,p;if(l.options.stacked){for(h=0;h<a;h++)if(u=n.data.datasets[h],p=n.getDatasetMeta(h),"line"===p.type&&p.yAxisID===l.id&&n.isDatasetVisible(h)){var m=+l.getRightValue(u.data[t]);0>m?c+=m||0:d+=m||0}var f=+l.getRightValue(e);return 0>f?l.getPixelForValue(c+f):l.getPixelForValue(d+f)}return l.getPixelForValue(e)},updateBezierControlPoints:function updateBezierControlPoints(){function e(e,t,a){return c(p(e,a),t)}var t=this,a=t.chart,o=t.getMeta(),n=o.dataset._model,s=a.chartArea,l=o.data||[],d,h,u,m;if(n.spanGaps&&(l=l.filter(function(e){return!e._model.skip})),"monotone"===n.cubicInterpolationMode)da.splineCurveMonotone(l);else for(d=0,h=l.length;d<h;++d)u=l[d]._model,m=da.splineCurve(da.previousItem(l,d)._model,u,da.nextItem(l,d)._model,n.tension),u.controlPointPreviousX=m.previous.x,u.controlPointPreviousY=m.previous.y,u.controlPointNextX=m.next.x,u.controlPointNextY=m.next.y;if(a.options.elements.line.capBezierPoints)for(d=0,h=l.length;d<h;++d)u=l[d]._model,Ha(u,s)&&(0<d&&Ha(l[d-1]._model,s)&&(u.controlPointPreviousX=e(u.controlPointPreviousX,s.left,s.right),u.controlPointPreviousY=e(u.controlPointPreviousY,s.top,s.bottom)),d<l.length-1&&Ha(l[d+1]._model,s)&&(u.controlPointNextX=e(u.controlPointNextX,s.left,s.right),u.controlPointNextY=e(u.controlPointNextY,s.top,s.bottom)))},draw:function draw(){var e=this,t=e.chart,a=e.getMeta(),o=a.data||[],n=t.chartArea,s=o.length,l=0,d;// Draw the points
for(ee(e.getDataset(),t.options)&&(d=(a.dataset._model.borderWidth||0)/2,da.canvas.clipArea(t.ctx,{left:n.left,right:n.right,top:n.top-d,bottom:n.bottom+d}),a.dataset.draw(),da.canvas.unclipArea(t.ctx));l<s;++l)o[l].draw(n)},/**
		 * @protected
		 */setHoverStyle:function setHoverStyle(e){var t=e._model,a=e._options,i=da.getHoverColor;e.$previousStyle={backgroundColor:t.backgroundColor,borderColor:t.borderColor,borderWidth:t.borderWidth,radius:t.radius},t.backgroundColor=za(a.hoverBackgroundColor,i(a.backgroundColor)),t.borderColor=za(a.hoverBorderColor,i(a.borderColor)),t.borderWidth=za(a.hoverBorderWidth,a.borderWidth),t.radius=za(a.hoverRadius,a.radius)}}),Ea=da.options.resolve;ra._set("polarArea",{scale:{type:"radialLinear",angleLines:{display:!1},gridLines:{circular:!0},pointLabels:{display:!1},ticks:{beginAtZero:!0}},// Boolean - Whether to animate the rotation of the chart
animation:{animateRotate:!0,animateScale:!0},startAngle:-.5*o,legendCallback:function legendCallback(e){var t=["<ul class=\""+e.id+"-legend\">"],a=e.data,o=a.datasets,n=a.labels;if(o.length)for(var s=0;s<o[0].data.length;++s)t.push("<li><span style=\"background-color:"+o[0].backgroundColor[s]+"\"></span>"),n[s]&&t.push(n[s]),t.push("</li>");return t.push("</ul>"),t.join("")},legend:{labels:{generateLabels:function generateLabels(e){var t=e.data;return t.labels.length&&t.datasets.length?t.labels.map(function(a,o){var i=e.getDatasetMeta(0),n=t.datasets[0],s=i.data[o],l=s.custom||{},d=e.options.elements.arc,c=Ea([l.backgroundColor,n.backgroundColor,d.backgroundColor],void 0,o),h=Ea([l.borderColor,n.borderColor,d.borderColor],void 0,o),u=Ea([l.borderWidth,n.borderWidth,d.borderWidth],void 0,o);return{text:a,fillStyle:c,strokeStyle:h,lineWidth:u,hidden:isNaN(n.data[o])||i.data[o].hidden,// Extra data used for toggling the correct item
index:o}}):[]}},onClick:function onClick(t,e){var a=e.index,o=this.chart,n,s,l;for(n=0,s=(o.data.datasets||[]).length;n<s;++n)l=o.getDatasetMeta(n),l.data[a].hidden=!l.data[a].hidden;o.update()}},// Need to override these to give a nice default
tooltips:{callbacks:{title:function(){return""},label:function label(e,t){return t.labels[e.index]+": "+e.yLabel}}}});var ja=ba.extend({dataElementType:Pa.Arc,linkScales:da.noop,update:function update(e){var t=this,a=t.getDataset(),o=t.getMeta(),n=t.chart.options.startAngle||0,s=t._starts=[],l=t._angles=[],d=o.data,c,h,u;for(t._updateRadius(),o.count=t.countVisibleElements(),(c=0,h=a.data.length);c<h;c++)s[c]=n,u=t._computeAngle(c),l[c]=u,n+=u;for(c=0,h=d.length;c<h;++c)d[c]._options=t._resolveElementOptions(d[c],c),t.updateElement(d[c],c,e)},/**
		 * @private
		 */_updateRadius:function _updateRadius(){var e=this,t=e.chart,a=t.chartArea,i=t.options,o=p(a.right-a.left,a.bottom-a.top);t.outerRadius=c(o/2,0),t.innerRadius=c(i.cutoutPercentage?t.outerRadius/100*i.cutoutPercentage:1,0),t.radiusLength=(t.outerRadius-t.innerRadius)/t.getVisibleDatasetCount(),e.outerRadius=t.outerRadius-t.radiusLength*e.index,e.innerRadius=e.outerRadius-t.radiusLength},updateElement:function updateElement(e,t,a){var i=this,o=i.chart,n=i.getDataset(),s=o.options,l=s.animation,d=o.scale,c=o.data.labels,h=d.xCenter,u=d.yCenter,p=s.startAngle,m=e.hidden?0:d.getDistanceFromCenterForValue(n.data[t]),f=i._starts[t],y=f+(e.hidden?0:i._angles[t]),x=l.animateScale?0:d.getDistanceFromCenterForValue(n.data[t]),_=e._options||{};da.extend(e,{// Utility
_datasetIndex:i.index,_index:t,_scale:d,// Desired view properties
_model:{backgroundColor:_.backgroundColor,borderColor:_.borderColor,borderWidth:_.borderWidth,borderAlign:_.borderAlign,x:h,y:u,innerRadius:0,outerRadius:a?x:m,startAngle:a&&l.animateRotate?p:f,endAngle:a&&l.animateRotate?p:y,label:da.valueAtIndexOrDefault(c,t,c[t])}}),e.pivot()},countVisibleElements:function countVisibleElements(){var e=this.getDataset(),t=this.getMeta(),a=0;return da.each(t.data,function(t,i){isNaN(e.data[i])||t.hidden||a++}),a},/**
		 * @protected
		 */setHoverStyle:function setHoverStyle(e){var t=e._model,a=e._options,i=da.getHoverColor,o=da.valueOrDefault;e.$previousStyle={backgroundColor:t.backgroundColor,borderColor:t.borderColor,borderWidth:t.borderWidth},t.backgroundColor=o(a.hoverBackgroundColor,i(a.backgroundColor)),t.borderColor=o(a.hoverBorderColor,i(a.borderColor)),t.borderWidth=o(a.hoverBorderWidth,a.borderWidth)},/**
		 * @private
		 */_resolveElementOptions:function _resolveElementOptions(e,t){var a=this,o=a.chart,n=a.getDataset(),s=e.custom||{},l=o.options.elements.arc,d={},c={chart:o,dataIndex:t,dataset:n,datasetIndex:a.index},h=["backgroundColor","borderColor","borderWidth","borderAlign","hoverBackgroundColor","hoverBorderColor","hoverBorderWidth"],u,p,m;for(u=0,p=h.length;u<p;++u)m=h[u],d[m]=Ea([s[m],n[m],l[m]],c,t);return d},/**
		 * @private
		 */_computeAngle:function _computeAngle(e){var t=this,a=this.getMeta().count,i=t.getDataset(),n=t.getMeta();if(isNaN(i.data[e])||n.data[e].hidden)return 0;// Scriptable options
var s={chart:t.chart,dataIndex:e,dataset:i,datasetIndex:t.index};return Ea([t.chart.options.elements.arc.angle,2*o/a],s,e)}});ra._set("pie",da.clone(ra.doughnut)),ra._set("pie",{cutoutPercentage:0});// Pie charts are Doughnut chart with different defaults
var Ua=da.valueOrDefault,Na=da.options.resolve;ra._set("radar",{scale:{type:"radialLinear"},elements:{line:{tension:0// no bezier in radar
}}});var Ga=ba.extend({datasetElementType:Pa.Line,dataElementType:Pa.Point,linkScales:da.noop,update:function update(e){var t=this,a=t.getMeta(),o=a.dataset,n=a.data||[],s=t.chart.scale,l=t.getDataset(),d,c;// Update Points
for(void 0!==l.tension&&void 0===l.lineTension&&(l.lineTension=l.tension),o._scale=s,o._datasetIndex=t.index,o._children=n,o._loop=!0,o._model=t._resolveLineOptions(o),o.pivot(),(d=0,c=n.length);d<c;++d)t.updateElement(n[d],d,e);// Update bezier control points
// Now pivot the point for animation
for(t.updateBezierControlPoints(),d=0,c=n.length;d<c;++d)n[d].pivot()},updateElement:function updateElement(e,t,a){var i=this,o=e.custom||{},n=i.getDataset(),s=i.chart.scale,l=s.getPointPositionForValue(t,n.data[t]),d=i._resolvePointOptions(e,t),c=i.getMeta().dataset._model,h=a?s.xCenter:l.x,u=a?s.yCenter:l.y;e._scale=s,e._options=d,e._datasetIndex=i.index,e._index=t,e._model={x:h,// value not used in dataset scale, but we want a consistent API between scales
y:u,skip:o.skip||isNaN(h)||isNaN(u),// Appearance
radius:d.radius,pointStyle:d.pointStyle,rotation:d.rotation,backgroundColor:d.backgroundColor,borderColor:d.borderColor,borderWidth:d.borderWidth,tension:Ua(o.tension,c?c.tension:0),// Tooltip
hitRadius:d.hitRadius}},/**
		 * @private
		 */_resolvePointOptions:function _resolvePointOptions(e,t){var a=this,o=a.chart,n=o.data.datasets[a.index],s=e.custom||{},l=o.options.elements.point,d={},c={chart:o,dataIndex:t,dataset:n,datasetIndex:a.index},h={backgroundColor:"pointBackgroundColor",borderColor:"pointBorderColor",borderWidth:"pointBorderWidth",hitRadius:"pointHitRadius",hoverBackgroundColor:"pointHoverBackgroundColor",hoverBorderColor:"pointHoverBorderColor",hoverBorderWidth:"pointHoverBorderWidth",hoverRadius:"pointHoverRadius",pointStyle:"pointStyle",radius:"pointRadius",rotation:"pointRotation"},u=Object.keys(h),p,m,f;for(p=0,m=u.length;p<m;++p)f=u[p],d[f]=Na([s[f],n[h[f]],n[f],l[f]],c,t);return d},/**
		 * @private
		 */_resolveLineOptions:function _resolveLineOptions(e){var t=this,a=t.chart,o=a.data.datasets[t.index],n=e.custom||{},s=a.options.elements.line,l={},d=["backgroundColor","borderWidth","borderColor","borderCapStyle","borderDash","borderDashOffset","borderJoinStyle","fill"],c,h,u;for(c=0,h=d.length;c<h;++c)u=d[c],l[u]=Na([n[u],o[u],s[u]]);return l.tension=Ua(o.lineTension,s.tension),l},updateBezierControlPoints:function updateBezierControlPoints(){function e(e,t,a){return c(p(e,a),t)}var t=this,a=t.getMeta(),o=t.chart.chartArea,n=a.data||[],s,l,d,h;for(s=0,l=n.length;s<l;++s)// Prevent the bezier going outside of the bounds of the graph
d=n[s]._model,h=da.splineCurve(da.previousItem(n,s,!0)._model,d,da.nextItem(n,s,!0)._model,d.tension),d.controlPointPreviousX=e(h.previous.x,o.left,o.right),d.controlPointPreviousY=e(h.previous.y,o.top,o.bottom),d.controlPointNextX=e(h.next.x,o.left,o.right),d.controlPointNextY=e(h.next.y,o.top,o.bottom)},setHoverStyle:function setHoverStyle(e){var t=e._model,a=e._options,i=da.getHoverColor;e.$previousStyle={backgroundColor:t.backgroundColor,borderColor:t.borderColor,borderWidth:t.borderWidth,radius:t.radius},t.backgroundColor=Ua(a.hoverBackgroundColor,i(a.backgroundColor)),t.borderColor=Ua(a.hoverBorderColor,i(a.borderColor)),t.borderWidth=Ua(a.hoverBorderWidth,a.borderWidth),t.radius=Ua(a.hoverRadius,a.radius)}});ra._set("scatter",{hover:{mode:"single"},scales:{xAxes:[{id:"x-axis-1",// need an ID so datasets can reference the scale
type:"linear",// scatter should not use a category axis
position:"bottom"}],yAxes:[{id:"y-axis-1",type:"linear",position:"left"}]},showLines:!1,tooltips:{callbacks:{title:function(){return"";// doesn't make sense for scatter since data are formatted as a point
},label:function label(e){return"("+e.xLabel+", "+e.yLabel+")"}}}});// Scatter charts use line controllers
var qa={bar:Oa,bubble:Ra,doughnut:Wa,horizontalBar:Ya,line:Ba,polarArea:ja,pie:Wa,radar:Ga,scatter:Ba},Za={// Helper function for different modes
modes:{single:function single(t,a){var e=te(a,t),i=[];return ae(t,function(t){if(t.inRange(e.x,e.y))return i.push(t),i}),i.slice(0,1)},/**
			 * @function Chart.Interaction.modes.label
			 * @deprecated since version 2.4.0
			 * @todo remove at version 3
			 * @private
			 */label:se,/**
			 * Returns items at the same index. If the options.intersect parameter is true, we only return items if we intersect something
			 * If the options.intersect mode is false, we find the nearest item and return the items at the same index as that item
			 * @function Chart.Interaction.modes.index
			 * @since v2.4.0
			 * @param {Chart} chart - the chart we are returning items from
			 * @param {Event} e - the event we are find things at
			 * @param {IInteractionOptions} options - options to use during interaction
			 * @return {Chart.Element[]} Array of elements that are under the point. If none are found, an empty array is returned
			 */index:se,/**
			 * Returns items in the same dataset. If the options.intersect parameter is true, we only return items if we intersect something
			 * If the options.intersect is false, we find the nearest item and return the items in that dataset
			 * @function Chart.Interaction.modes.dataset
			 * @param {Chart} chart - the chart we are returning items from
			 * @param {Event} e - the event we are find things at
			 * @param {IInteractionOptions} options - options to use during interaction
			 * @return {Chart.Element[]} Array of elements that are under the point. If none are found, an empty array is returned
			 */dataset:function dataset(t,a,e){var i=te(a,t);e.axis=e.axis||"xy";var o=ne(e.axis),n=e.intersect?ie(t,i):oe(t,i,!1,o);return 0<n.length&&(n=t.getDatasetMeta(n[0]._datasetIndex).data),n},/**
			 * @function Chart.Interaction.modes.x-axis
			 * @deprecated since version 2.4.0. Use index mode and intersect == true
			 * @todo remove at version 3
			 * @private
			 */"x-axis":function xAxis(t,a){return se(t,a,{intersect:!1})},/**
			 * Point mode returns all elements that hit test based on the event position
			 * of the event
			 * @function Chart.Interaction.modes.intersect
			 * @param {Chart} chart - the chart we are returning items from
			 * @param {Event} e - the event we are find things at
			 * @return {Chart.Element[]} Array of elements that are under the point. If none are found, an empty array is returned
			 */point:function point(t,a){var e=te(a,t);return ie(t,e)},/**
			 * nearest mode returns the element closest to the point
			 * @function Chart.Interaction.modes.intersect
			 * @param {Chart} chart - the chart we are returning items from
			 * @param {Event} e - the event we are find things at
			 * @param {IInteractionOptions} options - options to use
			 * @return {Chart.Element[]} Array of elements that are under the point. If none are found, an empty array is returned
			 */nearest:function nearest(t,a,e){var i=te(a,t);e.axis=e.axis||"xy";var o=ne(e.axis);return oe(t,i,e.intersect,o)},/**
			 * x mode returns the elements that hit-test at the current x coordinate
			 * @function Chart.Interaction.modes.x
			 * @param {Chart} chart - the chart we are returning items from
			 * @param {Event} e - the event we are find things at
			 * @param {IInteractionOptions} options - options to use
			 * @return {Chart.Element[]} Array of elements that are under the point. If none are found, an empty array is returned
			 */x:function x(t,a,e){var i=te(a,t),o=[],n=!1;return ae(t,function(e){e.inXRange(i.x)&&o.push(e),e.inRange(i.x,i.y)&&(n=!0)}),e.intersect&&!n&&(o=[]),o},/**
			 * y mode returns the elements that hit-test at the current y coordinate
			 * @function Chart.Interaction.modes.y
			 * @param {Chart} chart - the chart we are returning items from
			 * @param {Event} e - the event we are find things at
			 * @param {IInteractionOptions} options - options to use
			 * @return {Chart.Element[]} Array of elements that are under the point. If none are found, an empty array is returned
			 */y:function y(t,a,e){var i=te(a,t),o=[],n=!1;return ae(t,function(e){e.inYRange(i.y)&&o.push(e),e.inRange(i.x,i.y)&&(n=!0)}),e.intersect&&!n&&(o=[]),o}}};// NOTE export a map in which the key represents the controller type, not
// the class, and so must be CamelCase in order to be correctly retrieved
// by the controller in core.controller.js (`controllers[meta.type]`).
ra._set("global",{layout:{padding:{top:0,right:0,bottom:0,left:0}}});/**
	 * @interface ILayoutItem
	 * @prop {string} position - The position of the item in the chart layout. Possible values are
	 * 'left', 'top', 'right', 'bottom', and 'chartArea'
	 * @prop {number} weight - The weight used to sort the item. Higher weights are further away from the chart area
	 * @prop {boolean} fullWidth - if true, and the item is horizontal, then push vertical boxes down
	 * @prop {function} isHorizontal - returns true if the layout item is horizontal (ie. top or bottom)
	 * @prop {function} update - Takes two parameters: width and height. Returns size of item
	 * @prop {function} getPadding -  Returns an object with padding on the edges
	 * @prop {number} width - Width of item. Must be valid after update()
	 * @prop {number} height - Height of item. Must be valid after update()
	 * @prop {number} left - Left edge of the item. Set by layout system and cannot be used in update
	 * @prop {number} top - Top edge of the item. Set by layout system and cannot be used in update
	 * @prop {number} right - Right edge of the item. Set by layout system and cannot be used in update
	 * @prop {number} bottom - Bottom edge of the item. Set by layout system and cannot be used in update
	 */ // The layout service is very self explanatory.  It's responsible for the layout within a chart.
// Scales, Legends and Plugins all rely on the layout service and can easily register to be placed anywhere they need
// It is this service's responsibility of carrying out that layout.
var Xa={defaults:{},/**
		 * Register a box to a chart.
		 * A box is simply a reference to an object that requires layout. eg. Scales, Legend, Title.
		 * @param {Chart} chart - the chart to use
		 * @param {ILayoutItem} item - the item to add to be layed out
		 */addBox:function addBox(e,t){e.boxes||(e.boxes=[]),t.fullWidth=t.fullWidth||!1,t.position=t.position||"top",t.weight=t.weight||0,e.boxes.push(t)},/**
		 * Remove a layoutItem from a chart
		 * @param {Chart} chart - the chart to remove the box from
		 * @param {ILayoutItem} layoutItem - the item to remove from the layout
		 */removeBox:function removeBox(e,t){var a=e.boxes?e.boxes.indexOf(t):-1;-1!==a&&e.boxes.splice(a,1)},/**
		 * Sets (or updates) options on the given `item`.
		 * @param {Chart} chart - the chart in which the item lives (or will be added to)
		 * @param {ILayoutItem} item - the item to configure with the given options
		 * @param {object} options - the new item options.
		 */configure:function configure(e,t,a){for(var o=["fullWidth","position","weight"],n=o.length,s=0,l;s<n;++s)l=o[s],a.hasOwnProperty(l)&&(t[l]=a[l])},/**
		 * Fits boxes of the given chart into the given size by having each box measure itself
		 * then running a fitting algorithm
		 * @param {Chart} chart - the chart
		 * @param {number} width - the width to fit into
		 * @param {number} height - the height to fit into
		 */update:function update(e,t,a){function i(e){var t=e.isHorizontal(),a;t?(a=e.update(e.fullWidth?D:P,C/2),A-=a.height):(a=e.update(T,A),P-=a.width),M.push({horizontal:t,width:a.width,box:e})}// At this point, maxChartAreaHeight and maxChartAreaWidth are the size the chart area could
// be if the axes are drawn at their minimum sizes.
// Steps 5 & 6
// Function to fit a box
function o(e){var t=da.findNextWhere(M,function(t){return t.box===e});if(t)if(t.horizontal){var a={left:c(O.left,L.left),right:c(O.right,L.right),top:0,bottom:0};// Don't use min size here because of label rotation. When the labels are rotated, their rotation highly depends
// on the margin. Sometimes they need to increase in size slightly
e.update(e.fullWidth?D:P,C/2,a)}else e.update(t.width,A)}// Update, and calculate the left and right margins for the horizontal boxes
function n(e){var t=da.findNextWhere(M,function(t){return t.box===e}),a={left:0,right:0,top:O.top,bottom:O.bottom};t&&e.update(t.width,A,a)}// Let the left layout know the final margin
function s(e){e.isHorizontal()?(e.left=e.fullWidth?h:O.left,e.right=e.fullWidth?t-u:O.left+P,e.top=z,e.bottom=z+e.height,z=e.bottom):(e.left=Y,e.right=Y+e.width,e.top=O.top,e.bottom=O.top+A,Y=e.right)}if(e){var l=e.options.layout||{},d=da.options.toPadding(l.padding),h=d.left,u=d.right,p=d.top,m=d.bottom,f=re(e.boxes,"left"),y=re(e.boxes,"right"),x=re(e.boxes,"top"),_=re(e.boxes,"bottom"),k=re(e.boxes,"chartArea");le(f,!0),le(y,!1),le(x,!0),le(_,!1);var v=f.concat(y),w=x.concat(_),S=v.concat(w),D=t-h-u,C=a-p-m,T=(t-D/2)/v.length,P=D,A=C,O={top:p,left:h,bottom:m,right:u},M=[],L;da.each(S,i),L=de(S),da.each(v,o),ce(v,O),da.each(w,o),ce(w,O),da.each(v,n),O={top:p,left:h,bottom:m,right:u},ce(S,O);// We may be adding some padding to account for rotated x axis labels
var R=c(L.left-O.left,0);O.left+=R,O.right+=c(L.right-O.right,0);var F=c(L.top-O.top,0);O.top+=F,O.bottom+=c(L.bottom-O.bottom,0);// Figure out if our chart area changed. This would occur if the dataset layout label rotation
// changed due to the application of the margins in step 6. Since we can only get bigger, this is safe to do
// without calling `fit` again
var I=a-O.top-O.bottom,W=t-O.left-O.right;(W!==P||I!==A)&&(da.each(v,function(e){e.height=I}),da.each(w,function(e){e.fullWidth||(e.width=W)}),A=I,P=W);// Step 7 - Position the boxes
var Y=h+R,z=p+F;da.each(f.concat(x),s),Y+=P,z+=A,da.each(y,s),da.each(_,s),e.chartArea={left:O.left,top:O.top,right:O.left+P,bottom:O.top+A},da.each(k,function(t){t.left=e.chartArea.left,t.top=e.chartArea.top,t.right=e.chartArea.right,t.bottom=e.chartArea.bottom,t.update(P,A)})}}},Ka=/*#__PURE__*/Object.freeze({default:"/*\n * DOM element rendering detection\n * https://davidwalsh.name/detect-node-insertion\n */\n@keyframes chartjs-render-animation {\n\tfrom { opacity: 0.99; }\n\tto { opacity: 1; }\n}\n\n.chartjs-render-monitor {\n\tanimation: chartjs-render-animation 0.001s;\n}\n\n/*\n * DOM element resizing detection\n * https://github.com/marcj/css-element-queries\n */\n.chartjs-size-monitor,\n.chartjs-size-monitor-expand,\n.chartjs-size-monitor-shrink {\n\tposition: absolute;\n\tdirection: ltr;\n\tleft: 0;\n\ttop: 0;\n\tright: 0;\n\tbottom: 0;\n\toverflow: hidden;\n\tpointer-events: none;\n\tvisibility: hidden;\n\tz-index: -1;\n}\n\n.chartjs-size-monitor-expand > div {\n\tposition: absolute;\n\twidth: 1000000px;\n\theight: 1000000px;\n\tleft: 0;\n\ttop: 0;\n}\n\n.chartjs-size-monitor-shrink > div {\n\tposition: absolute;\n\twidth: 200%;\n\theight: 200%;\n\tleft: 0;\n\ttop: 0;\n}\n"}),$a=function(e){return e&&e.default||e}(Ka),Ja="$chartjs",Qa="chartjs-",ei=["animationstart","webkitAnimationStart"],ti={touchstart:"mousedown",touchmove:"mousemove",touchend:"mouseup",pointerenter:"mouseenter",pointerdown:"mousedown",pointermove:"mousemove",pointerup:"mouseup",pointerleave:"mouseout",pointerout:"mouseout"},ai=function(){var e=!1;try{var t=Object.defineProperty({},"passive",{// eslint-disable-next-line getter-return
get:function get(){e=!0}});window.addEventListener("e",null,t)}catch(t){// continue regardless of error
}return e}(),ii=!!ai&&{passive:!0},oi={/**
		 * When `true`, prevents the automatic injection of the stylesheet required to
		 * correctly detect when the chart is added to the DOM and then resized. This
		 * switch has been added to allow external stylesheet (`dist/Chart(.min)?.js`)
		 * to be manually imported to make this library compatible with any CSP.
		 * See https://github.com/chartjs/Chart.js/issues/5208
		 */disableCSSInjection:!1,/**
		 * This property holds whether this platform is enabled for the current environment.
		 * Currently used by platform.js to select the proper implementation.
		 * @private
		 */_enabled:"undefined"!=typeof window&&"undefined"!=typeof document,/**
		 * @private
		 */_ensureLoaded:function _ensureLoaded(){this._loaded||(this._loaded=!0,!this.disableCSSInjection&&Se(this,$a))},acquireContext:function acquireContext(e,t){"string"==typeof e?e=document.getElementById(e):e.length&&(e=e[0]),e&&e.canvas&&(e=e.canvas);// To prevent canvas fingerprinting, some add-ons undefine the getContext
// method, for example: https://github.com/kkapsner/CanvasBlocker
// https://github.com/chartjs/Chart.js/issues/2807
var a=e&&e.getContext&&e.getContext("2d");// Load platform resources on first chart creation, to make possible to change
// platform options after importing the library (e.g. `disableCSSInjection`).
// `instanceof HTMLCanvasElement/CanvasRenderingContext2D` fails when the item is
// inside an iframe or when running in a protected environment. We could guess the
// types from their toString() value but let's keep things flexible and assume it's
// a sufficient condition if the item has a context2D which has item as `canvas`.
// https://github.com/chartjs/Chart.js/issues/3887
// https://github.com/chartjs/Chart.js/issues/4102
// https://github.com/chartjs/Chart.js/issues/4152
return this._ensureLoaded(),a&&a.canvas===e?(ge(e,t),a):null},releaseContext:function releaseContext(e){var t=e.canvas;if(t[Ja]){var a=t[Ja].initial;["height","width"].forEach(function(e){var i=a[e];da.isNullOrUndef(i)?t.removeAttribute(e):t.setAttribute(e,i)}),da.each(a.style||{},function(e,a){t.style[a]=e}),t.width=t.width,delete t[Ja]}},addEventListener:function addEventListener(e,t,a){var i=e.canvas;if("resize"===t)return void ve(i,a,e);var o=a[Ja]||(a[Ja]={}),n=o.proxies||(o.proxies={}),s=n[e.id+"_"+t]=function(t){a(fe(t,e))};ue(i,t,s)},removeEventListener:function removeEventListener(e,t,a){var i=e.canvas;if("resize"===t)return void we(i);var o=a[Ja]||{},n=o.proxies||{},s=n[e.id+"_"+t];s&&pe(i,t,s)}};/**
	 * Platform fallback implementation (minimal).
	 * @see https://github.com/chartjs/Chart.js/pull/4591#issuecomment-319575939
	 */da.addEvent=ue,da.removeEvent=pe;// @TODO Make possible to select another platform at build time.
var ni=oi._enabled?oi:{acquireContext:function acquireContext(e){return e&&e.canvas&&(e=e.canvas),e&&e.getContext("2d")||null}},si=da.extend({/**
		 * @since 2.7.0
		 */initialize:function initialize(){},/**
		 * Called at chart construction time, returns a context2d instance implementing
		 * the [W3C Canvas 2D Context API standard]{@link https://www.w3.org/TR/2dcontext/}.
		 * @param {*} item - The native item from which to acquire context (platform specific)
		 * @param {object} options - The chart options
		 * @returns {CanvasRenderingContext2D} context2d instance
		 */acquireContext:function acquireContext(){},/**
		 * Called at chart destruction time, releases any resources associated to the context
		 * previously returned by the acquireContext() method.
		 * @param {CanvasRenderingContext2D} context - The context2d instance
		 * @returns {boolean} true if the method succeeded, else false
		 */releaseContext:function releaseContext(){},/**
		 * Registers the specified listener on the given chart.
		 * @param {Chart} chart - Chart from which to listen for event
		 * @param {string} type - The ({@link IEvent}) type to listen for
		 * @param {function} listener - Receives a notification (an object that implements
		 * the {@link IEvent} interface) when an event of the specified type occurs.
		 */addEventListener:function addEventListener(){},/**
		 * Removes the specified listener previously registered with addEventListener.
		 * @param {Chart} chart - Chart from which to remove the listener
		 * @param {string} type - The ({@link IEvent}) type to remove
		 * @param {function} listener - The listener function to remove from the event target.
		 */removeEventListener:function removeEventListener(){}},ni);/**
	 * @namespace Chart.platform
	 * @see https://chartjs.gitbooks.io/proposals/content/Platform.html
	 * @since 2.4.0
	 */ra._set("global",{plugins:{}});/**
	 * The plugin service singleton
	 * @namespace Chart.plugins
	 * @since 2.1.0
	 */var ri={/**
		 * Globally registered plugins.
		 * @private
		 */_plugins:[],/**
		 * This identifier is used to invalidate the descriptors cache attached to each chart
		 * when a global plugin is registered or unregistered. In this case, the cache ID is
		 * incremented and descriptors are regenerated during following API calls.
		 * @private
		 */_cacheId:0,/**
		 * Registers the given plugin(s) if not already registered.
		 * @param {IPlugin[]|IPlugin} plugins plugin instance(s).
		 */register:function register(e){var t=this._plugins;[].concat(e).forEach(function(e){-1===t.indexOf(e)&&t.push(e)}),this._cacheId++},/**
		 * Unregisters the given plugin(s) only if registered.
		 * @param {IPlugin[]|IPlugin} plugins plugin instance(s).
		 */unregister:function unregister(e){var t=this._plugins;[].concat(e).forEach(function(e){var a=t.indexOf(e);-1!==a&&t.splice(a,1)}),this._cacheId++},/**
		 * Remove all registered plugins.
		 * @since 2.1.5
		 */clear:function clear(){this._plugins=[],this._cacheId++},/**
		 * Returns the number of registered plugins?
		 * @returns {number}
		 * @since 2.1.5
		 */count:function count(){return this._plugins.length},/**
		 * Returns all registered plugin instances.
		 * @returns {IPlugin[]} array of plugin objects.
		 * @since 2.1.5
		 */getAll:function getAll(){return this._plugins},/**
		 * Calls enabled plugins for `chart` on the specified hook and with the given args.
		 * This method immediately returns as soon as a plugin explicitly returns false. The
		 * returned value can be used, for instance, to interrupt the current action.
		 * @param {Chart} chart - The chart instance for which plugins should be called.
		 * @param {string} hook - The name of the plugin method to call (e.g. 'beforeUpdate').
		 * @param {Array} [args] - Extra arguments to apply to the hook call.
		 * @returns {boolean} false if any of the plugins return false, else returns true.
		 */notify:function notify(e,t,a){var o=this.descriptors(e),n=o.length,s,l,d,c,h;for(s=0;s<n;++s)if(l=o[s],d=l.plugin,h=d[t],"function"==typeof h&&(c=[e].concat(a||[]),c.push(l.options),!1===h.apply(d,c)))return!1;return!0},/**
		 * Returns descriptors of enabled plugins for the given chart.
		 * @returns {object[]} [{ plugin, options }]
		 * @private
		 */descriptors:function(e){var t=e.$plugins||(e.$plugins={});if(t.id===this._cacheId)return t.descriptors;var a=[],i=[],o=e&&e.config||{},n=o.options&&o.options.plugins||{};return this._plugins.concat(o.plugins||[]).forEach(function(e){var t=a.indexOf(e);if(-1===t){var o=e.id,s=n[o];!1===s||(!0===s&&(s=da.clone(ra.global.plugins[o])),a.push(e),i.push({plugin:e,options:s||{}}))}}),t.descriptors=i,t.id=this._cacheId,i},/**
		 * Invalidates cache for the given chart: descriptors hold a reference on plugin option,
		 * but in some cases, this reference can be changed by the user when updating options.
		 * https://github.com/chartjs/Chart.js/issues/5111#issuecomment-355934167
		 * @private
		 */_invalidate:function _invalidate(e){delete e.$plugins}},li={// Scale registration object. Extensions can register new scale types (such as log or DB scales) and then
// use the new chart options to grab the correct scale
constructors:{},// Use a registration function so that we can move to an ES6 map when we no longer need to support
// old browsers
// Scale config defaults
defaults:{},registerScaleType:function registerScaleType(e,t,a){this.constructors[e]=t,this.defaults[e]=da.clone(a)},getScaleConstructor:function getScaleConstructor(e){return this.constructors.hasOwnProperty(e)?this.constructors[e]:void 0},getScaleDefaults:function getScaleDefaults(e){// Return the scale defaults merged with the global settings so that we always use the latest ones
return this.defaults.hasOwnProperty(e)?da.merge({},[ra.scale,this.defaults[e]]):{}},updateScaleDefaults:function updateScaleDefaults(e,t){var a=this;a.defaults.hasOwnProperty(e)&&(a.defaults[e]=da.extend(a.defaults[e],t))},addScalesToLayout:function addScalesToLayout(e){da.each(e.scales,function(t){t.fullWidth=t.options.fullWidth,t.position=t.options.position,t.weight=t.options.weight,Xa.addBox(e,t)})}},di=da.valueOrDefault;ra._set("global",{tooltips:{enabled:!0,custom:null,mode:"nearest",position:"average",intersect:!0,backgroundColor:"rgba(0,0,0,0.8)",titleFontStyle:"bold",titleSpacing:2,titleMarginBottom:6,titleFontColor:"#fff",titleAlign:"left",bodySpacing:2,bodyFontColor:"#fff",bodyAlign:"left",footerFontStyle:"bold",footerSpacing:2,footerMarginTop:6,footerFontColor:"#fff",footerAlign:"left",yPadding:6,xPadding:6,caretPadding:2,caretSize:5,cornerRadius:6,multiKeyBackground:"#fff",displayColors:!0,borderColor:"rgba(0,0,0,0)",borderWidth:0,callbacks:{// Args are: (tooltipItems, data)
beforeTitle:da.noop,title:function(e,t){var a="",i=t.labels,o=i?i.length:0;if(0<e.length){var n=e[0];n.label?a=n.label:n.xLabel?a=n.xLabel:0<o&&n.index<o&&(a=i[n.index])}return a},afterTitle:da.noop,// Args are: (tooltipItems, data)
beforeBody:da.noop,// Args are: (tooltipItem, data)
beforeLabel:da.noop,label:function(e,t){var a=t.datasets[e.datasetIndex].label||"";return a&&(a+=": "),a+=da.isNullOrUndef(e.value)?e.yLabel:e.value,a},labelColor:function labelColor(e,t){var a=t.getDatasetMeta(e.datasetIndex),i=a.data[e.index],o=i._view;return{borderColor:o.borderColor,backgroundColor:o.backgroundColor}},labelTextColor:function labelTextColor(){return this._options.bodyFontColor},afterLabel:da.noop,// Args are: (tooltipItems, data)
afterBody:da.noop,// Args are: (tooltipItems, data)
beforeFooter:da.noop,footer:da.noop,afterFooter:da.noop}}});var ci={/**
		 * Average mode places the tooltip at the average position of the elements shown
		 * @function Chart.Tooltip.positioners.average
		 * @param elements {ChartElement[]} the elements being displayed in the tooltip
		 * @returns {object} tooltip position
		 */average:function average(e){if(!e.length)return!1;var t=0,a=0,o=0,n,s;for(n=0,s=e.length;n<s;++n){var l=e[n];if(l&&l.hasValue()){var d=l.tooltipPosition();t+=d.x,a+=d.y,++o}}return{x:t/o,y:a/o}},/**
		 * Gets the tooltip position nearest of the item nearest to the event position
		 * @function Chart.Tooltip.positioners.nearest
		 * @param elements {Chart.Element[]} the tooltip elements
		 * @param eventPosition {object} the position of the event in canvas coordinates
		 * @returns {object} the tooltip position
		 */nearest:function nearest(e,t){var a=t.x,o=t.y,n=Mt,s,l,c;for(s=0,l=e.length;s<l;++s){var h=e[s];if(h&&h.hasValue()){var u=h.getCenterPoint(),p=da.distanceBetweenPoints(t,u);p<n&&(n=p,c=h)}}if(c){var d=c.tooltipPosition();a=d.x,o=d.y}return{x:a,y:o}}},hi=ha.extend({initialize:function initialize(){this._model=Pe(this._options),this._lastActive=[]},// Get the title
// Args are: (tooltipItem, data)
getTitle:function getTitle(){var e=this,t=e._options,a=t.callbacks,i=a.beforeTitle.apply(e,arguments),o=a.title.apply(e,arguments),n=a.afterTitle.apply(e,arguments),s=[];return s=De(s,Ce(i)),s=De(s,Ce(o)),s=De(s,Ce(n)),s},// Args are: (tooltipItem, data)
getBeforeBody:function getBeforeBody(){return Re(this._options.callbacks.beforeBody.apply(this,arguments))},// Args are: (tooltipItem, data)
getBody:function getBody(e,t){var a=this,i=a._options.callbacks,o=[];return da.each(e,function(e){var n={before:[],lines:[],after:[]};De(n.before,Ce(i.beforeLabel.call(a,e,t))),De(n.lines,i.label.call(a,e,t)),De(n.after,Ce(i.afterLabel.call(a,e,t))),o.push(n)}),o},// Args are: (tooltipItem, data)
getAfterBody:function getAfterBody(){return Re(this._options.callbacks.afterBody.apply(this,arguments))},// Get the footer and beforeFooter and afterFooter lines
// Args are: (tooltipItem, data)
getFooter:function getFooter(){var e=this,t=e._options.callbacks,a=t.beforeFooter.apply(e,arguments),i=t.footer.apply(e,arguments),o=t.afterFooter.apply(e,arguments),n=[];return n=De(n,Ce(a)),n=De(n,Ce(i)),n=De(n,Ce(o)),n},update:function update(e){var t=this,o=t._options,n=t._model,s=t._model=Pe(o),l=t._active,d=t._data,c={xAlign:n.xAlign,yAlign:n.yAlign},h={x:n.x,y:n.y},u={width:n.width,height:n.height},p={x:n.caretX,y:n.caretY},m,a;if(l.length){s.opacity=1;var f=[],y=[];p=ci[o.position].call(t,l,t._eventPosition);var x=[];for(m=0,a=l.length;m<a;++m)x.push(Te(l[m]));// If the user provided a filter function, use it to modify the tooltip items
o.filter&&(x=x.filter(function(e){return o.filter(e,d)})),o.itemSort&&(x=x.sort(function(e,t){return o.itemSort(e,t,d)})),da.each(x,function(e){f.push(o.callbacks.labelColor.call(t,e,t._chart)),y.push(o.callbacks.labelTextColor.call(t,e,t._chart))}),s.title=t.getTitle(x,d),s.beforeBody=t.getBeforeBody(x,d),s.body=t.getBody(x,d),s.afterBody=t.getAfterBody(x,d),s.footer=t.getFooter(x,d),s.x=p.x,s.y=p.y,s.caretPadding=o.caretPadding,s.labelColors=f,s.labelTextColors=y,s.dataPoints=x,u=Ae(this,s),c=Oe(this,u),h=Me(s,u,c,t._chart)}else s.opacity=0;return s.xAlign=c.xAlign,s.yAlign=c.yAlign,s.x=h.x,s.y=h.y,s.width=u.width,s.height=u.height,s.caretX=p.x,s.caretY=p.y,t._model=s,e&&o.custom&&o.custom.call(t,s),t},drawCaret:function drawCaret(e,t){var a=this._chart.ctx,i=this._view,o=this.getCaretPosition(e,t,i);a.lineTo(o.x1,o.y1),a.lineTo(o.x2,o.y2),a.lineTo(o.x3,o.y3)},getCaretPosition:function getCaretPosition(e,t,a){var i=a.caretSize,o=a.cornerRadius,n=a.xAlign,s=a.yAlign,l=e.x,d=e.y,c=t.width,h=t.height,u,p,m,f,y,x;if("center"===s)y=d+h/2,"left"===n?(u=l,p=u-i,m=u,f=y+i,x=y-i):(u=l+c,p=u+i,m=u,f=y-i,x=y+i);else if("left"===n?(p=l+o+i,u=p-i,m=p+i):"right"===n?(p=l+c-o-i,u=p-i,m=p+i):(p=a.caretX,u=p-i,m=p+i),"top"===s)f=d,y=f-i,x=f;else{f=d+h,y=f+i,x=f;// invert drawing order
var _=m;m=u,u=_}return{x1:u,x2:p,x3:m,y1:f,y2:y,y3:x}},drawTitle:function drawTitle(e,t,a){var o=t.title;if(o.length){e.x=Le(t,t._titleAlign),a.textAlign=t._titleAlign,a.textBaseline="top";var n=t.titleFontSize,s=t.titleSpacing;a.fillStyle=t.titleFontColor,a.font=da.fontString(n,t._titleFontStyle,t._titleFontFamily);var l,d;for(l=0,d=o.length;l<d;++l)a.fillText(o[l],e.x,e.y),e.y+=n+s,l+1===o.length&&(e.y+=t.titleMarginBottom-s)}},drawBody:function drawBody(e,t,a){var o=t.bodyFontSize,n=t.bodySpacing,s=t._bodyAlign,l=t.body,d=t.displayColors,c=t.labelColors,h=0,u=d?Le(t,"left"):0,p;a.textAlign=s,a.textBaseline="top",a.font=da.fontString(o,t._bodyFontStyle,t._bodyFontFamily),e.x=Le(t,s);// Before Body
var m=function(t){a.fillText(t,e.x+h,e.y),e.y+=o+n};// Before body lines
a.fillStyle=t.bodyFontColor,da.each(t.beforeBody,m),h=d&&"right"!==s?"center"===s?o/2+1:o+2:0,da.each(l,function(n,s){p=t.labelTextColors[s],a.fillStyle=p,da.each(n.before,m),da.each(n.lines,function(i){d&&(a.fillStyle=t.legendColorBackground,a.fillRect(u,e.y,o,o),a.lineWidth=1,a.strokeStyle=c[s].borderColor,a.strokeRect(u,e.y,o,o),a.fillStyle=c[s].backgroundColor,a.fillRect(u+1,e.y+1,o-2,o-2),a.fillStyle=p),m(i)}),da.each(n.after,m)}),h=0,da.each(t.afterBody,m),e.y-=n},drawFooter:function drawFooter(e,t,a){var i=t.footer;i.length&&(e.x=Le(t,t._footerAlign),e.y+=t.footerMarginTop,a.textAlign=t._footerAlign,a.textBaseline="top",a.fillStyle=t.footerFontColor,a.font=da.fontString(t.footerFontSize,t._footerFontStyle,t._footerFontFamily),da.each(i,function(i){a.fillText(i,e.x,e.y),e.y+=t.footerFontSize+t.footerSpacing}))},drawBackground:function drawBackground(e,t,a,i){a.fillStyle=t.backgroundColor,a.strokeStyle=t.borderColor,a.lineWidth=t.borderWidth;var o=t.xAlign,n=t.yAlign,s=e.x,l=e.y,d=i.width,c=i.height,h=t.cornerRadius;a.beginPath(),a.moveTo(s+h,l),"top"===n&&this.drawCaret(e,i),a.lineTo(s+d-h,l),a.quadraticCurveTo(s+d,l,s+d,l+h),"center"===n&&"right"===o&&this.drawCaret(e,i),a.lineTo(s+d,l+c-h),a.quadraticCurveTo(s+d,l+c,s+d-h,l+c),"bottom"===n&&this.drawCaret(e,i),a.lineTo(s+h,l+c),a.quadraticCurveTo(s,l+c,s,l+c-h),"center"===n&&"left"===o&&this.drawCaret(e,i),a.lineTo(s,l+h),a.quadraticCurveTo(s,l,s+h,l),a.closePath(),a.fill(),0<t.borderWidth&&a.stroke()},draw:function draw(){var e=this._chart.ctx,t=this._view;if(0!==t.opacity){var a={width:t.width,height:t.height},i={x:t.x,y:t.y},o=u(1e-3>t.opacity)?0:t.opacity,n=t.title.length||t.beforeBody.length||t.body.length||t.afterBody.length||t.footer.length;this._options.enabled&&n&&(e.save(),e.globalAlpha=o,this.drawBackground(i,t,e,a),i.y+=t.yPadding,this.drawTitle(i,t,e),this.drawBody(i,t,e),this.drawFooter(i,t,e),e.restore())}},/**
		 * Handle an event
		 * @private
		 * @param {IEvent} event - The event to handle
		 * @returns {boolean} true if the tooltip changed
		 */handleEvent:function handleEvent(t){var e=this,a=e._options,i=!1;return e._lastActive=e._lastActive||[],e._active="mouseout"===t.type?[]:e._chart.getElementsAtEventForMode(t,a.mode,a),i=!da.arrayEquals(e._active,e._lastActive),i&&(e._lastActive=e._active,(a.enabled||a.custom)&&(e._eventPosition={x:t.x,y:t.y},e.update(!0),e.pivot())),i}}),gi=hi;gi.positioners=ci;var ui=da.valueOrDefault;ra._set("global",{elements:{},events:["mousemove","mouseout","click","touchstart","touchmove"],hover:{onHover:null,mode:"nearest",intersect:!0,animationDuration:400},onClick:null,maintainAspectRatio:!0,responsive:!0,responsiveAnimationDuration:0});var pi=function(e,t){return this.construct(e,t),this};da.extend(pi.prototype,/** @lends Chart */{/**
		 * @private
		 */construct:function construct(e,t){var a=this;t=We(t);var i=si.acquireContext(e,t),o=i&&i.canvas,n=o&&o.height,s=o&&o.width;return a.id=da.uid(),a.ctx=i,a.canvas=o,a.config=t,a.width=s,a.height=n,a.aspectRatio=n?s/n:null,a.options=t.options,a._bufferedRender=!1,a.chart=a,a.controller=a,pi.instances[a.id]=a,Object.defineProperty(a,"data",{get:function get(){return a.config.data},set:function set(e){a.config.data=e}}),i&&o?void(a.initialize(),a.update()):void console.error("Failed to create chart: can't acquire context from the given item")},/**
		 * @private
		 */initialize:function initialize(){var e=this;// Before init plugin notification
return ri.notify(e,"beforeInit"),da.retinaScale(e,e.options.devicePixelRatio),e.bindEvents(),e.options.responsive&&e.resize(!0),e.ensureScalesHaveIDs(),e.buildOrUpdateScales(),e.initToolTip(),ri.notify(e,"afterInit"),e},clear:function clear(){return da.canvas.clear(this),this},stop:function stop(){return pa.cancelAnimation(this),this},resize:function resize(e){var t=this,a=t.options,i=t.canvas,o=a.maintainAspectRatio&&t.aspectRatio||null,n=c(0,m(da.getMaximumWidth(i))),s=c(0,m(o?n/o:da.getMaximumHeight(i)));if((t.width!==n||t.height!==s)&&(i.width=t.width=n,i.height=t.height=s,i.style.width=n+"px",i.style.height=s+"px",da.retinaScale(t,a.devicePixelRatio),!e)){// Notify any plugins about the resize
var l={width:n,height:s};ri.notify(t,"resize",[l]),a.onResize&&a.onResize(t,l),t.stop(),t.update({duration:a.responsiveAnimationDuration})}},ensureScalesHaveIDs:function ensureScalesHaveIDs(){var e=this.options,t=e.scales||{},a=e.scale;da.each(t.xAxes,function(e,t){e.id=e.id||"x-axis-"+t}),da.each(t.yAxes,function(e,t){e.id=e.id||"y-axis-"+t}),a&&(a.id=a.id||"scale")},/**
		 * Builds a map of scale ID to scale object for future lookup.
		 */buildOrUpdateScales:function buildOrUpdateScales(){var e=this,t=e.options,a=e.scales||{},i=[],o=Object.keys(a).reduce(function(e,t){return e[t]=!1,e},{});t.scales&&(i=i.concat((t.scales.xAxes||[]).map(function(e){return{options:e,dtype:"category",dposition:"bottom"}}),(t.scales.yAxes||[]).map(function(e){return{options:e,dtype:"linear",dposition:"left"}}))),t.scale&&i.push({options:t.scale,dtype:"radialLinear",isDefault:!0,dposition:"chartArea"}),da.each(i,function(t){var i=t.options,n=i.id,s=ui(i.type,t.dtype);ze(i.position)!==ze(t.dposition)&&(i.position=t.dposition),o[n]=!0;var l=null;if(n in a&&a[n].type===s)l=a[n],l.options=i,l.ctx=e.ctx,l.chart=e;else{var d=li.getScaleConstructor(s);if(!d)return;l=new d({id:n,type:s,options:i,ctx:e.ctx,chart:e}),a[l.id]=l}l.mergeTicksOptions(),t.isDefault&&(e.scale=l)}),da.each(o,function(e,t){e||delete a[t]}),e.scales=a,li.addScalesToLayout(this)},buildOrUpdateControllers:function buildOrUpdateControllers(){var e=this,t=[];return da.each(e.data.datasets,function(a,i){var o=e.getDatasetMeta(i),n=a.type||e.config.type;if(o.type&&o.type!==n&&(e.destroyDatasetMeta(i),o=e.getDatasetMeta(i)),o.type=n,o.controller)o.controller.updateIndex(i),o.controller.linkScales();else{var s=qa[o.type];if(void 0===s)throw new Error("\""+o.type+"\" is not a chart type.");o.controller=new s(e,i),t.push(o.controller)}},e),t},/**
		 * Reset the elements of all datasets
		 * @private
		 */resetElements:function resetElements(){var e=this;da.each(e.data.datasets,function(t,a){e.getDatasetMeta(a).controller.reset()},e)},/**
		* Resets the chart back to it's state before the initial animation
		*/reset:function reset(){this.resetElements(),this.tooltip.initialize()},update:function update(e){var t=this;if(e&&"object"===_typeof(e)||(e={duration:e,lazy:arguments[1]}),Ye(t),ri._invalidate(t),!1!==ri.notify(t,"beforeUpdate")){t.tooltip._data=t.data;// Make sure dataset controllers are updated and new controllers are reset
var a=t.buildOrUpdateControllers();// Make sure all dataset controllers have correct meta data counts
da.each(t.data.datasets,function(e,a){t.getDatasetMeta(a).controller.buildOrUpdateElements()},t),t.updateLayout(),t.options.animation&&t.options.animation.duration&&da.each(a,function(e){e.reset()}),t.updateDatasets(),t.tooltip.initialize(),t.lastActive=[],ri.notify(t,"afterUpdate"),t._bufferedRender?t._bufferedRequest={duration:e.duration,easing:e.easing,lazy:e.lazy}:t.render(e)}// In case the entire data object changed
},/**
		 * Updates the chart layout unless a plugin returns `false` to the `beforeLayout`
		 * hook, in which case, plugins will not be called on `afterLayout`.
		 * @private
		 */updateLayout:function updateLayout(){var e=this;!1===ri.notify(e,"beforeLayout")||(/**
			 * Provided for backward compatibility, use `afterLayout` instead.
			 * @method IPlugin#afterScaleUpdate
			 * @deprecated since version 2.5.0
			 * @todo remove at version 3
			 * @private
			 */Xa.update(this,this.width,this.height),ri.notify(e,"afterScaleUpdate"),ri.notify(e,"afterLayout"))},/**
		 * Updates all datasets unless a plugin returns `false` to the `beforeDatasetsUpdate`
		 * hook, in which case, plugins will not be called on `afterDatasetsUpdate`.
		 * @private
		 */updateDatasets:function updateDatasets(){var e=this;if(!1!==ri.notify(e,"beforeDatasetsUpdate")){for(var t=0,a=e.data.datasets.length;t<a;++t)e.updateDataset(t);ri.notify(e,"afterDatasetsUpdate")}},/**
		 * Updates dataset at index unless a plugin returns `false` to the `beforeDatasetUpdate`
		 * hook, in which case, plugins will not be called on `afterDatasetUpdate`.
		 * @private
		 */updateDataset:function updateDataset(e){var t=this,a=t.getDatasetMeta(e),i={meta:a,index:e};!1===ri.notify(t,"beforeDatasetUpdate",[i])||(a.controller.update(),ri.notify(t,"afterDatasetUpdate",[i]))},render:function render(e){var t=this;e&&"object"===_typeof(e)||(e={duration:e,lazy:arguments[1]});var a=t.options.animation,i=ui(e.duration,a&&a.duration),o=e.lazy;if(!1!==ri.notify(t,"beforeRender")){var n=function(e){ri.notify(t,"afterRender"),da.callback(a&&a.onComplete,[e],t)};if(a&&i){var s=new ua({numSteps:i/16.66,// 60 fps
easing:e.easing||a.easing,render:function render(e,t){var a=da.easing.effects[t.easing],i=t.currentStep,o=i/t.numSteps;e.draw(a(o),o,i)},onAnimationProgress:a.onProgress,onAnimationComplete:n});pa.addAnimation(t,s,i,o)}else// See https://github.com/chartjs/Chart.js/issues/3781
t.draw(),n(new ua({numSteps:0,chart:t}));return t}},draw:function draw(e){var t=this;t.clear(),da.isNullOrUndef(e)&&(e=1),t.transition(e),0>=t.width||0>=t.height||!1===ri.notify(t,"beforeDraw",[e])||(// Draw all the scales
da.each(t.boxes,function(e){e.draw(t.chartArea)},t),t.drawDatasets(e),t._drawTooltip(e),ri.notify(t,"afterDraw",[e]))},/**
		 * @private
		 */transition:function transition(e){for(var t=this,a=0,o=(t.data.datasets||[]).length;a<o;++a)t.isDatasetVisible(a)&&t.getDatasetMeta(a).controller.transition(e);t.tooltip.transition(e)},/**
		 * Draws all datasets unless a plugin returns `false` to the `beforeDatasetsDraw`
		 * hook, in which case, plugins will not be called on `afterDatasetsDraw`.
		 * @private
		 */drawDatasets:function drawDatasets(e){var t=this;if(!1!==ri.notify(t,"beforeDatasetsDraw",[e])){// Draw datasets reversed to support proper line stacking
for(var a=(t.data.datasets||[]).length-1;0<=a;--a)t.isDatasetVisible(a)&&t.drawDataset(a,e);ri.notify(t,"afterDatasetsDraw",[e])}},/**
		 * Draws dataset at index unless a plugin returns `false` to the `beforeDatasetDraw`
		 * hook, in which case, plugins will not be called on `afterDatasetDraw`.
		 * @private
		 */drawDataset:function drawDataset(e,t){var a=this,i=a.getDatasetMeta(e),o={meta:i,index:e,easingValue:t};!1===ri.notify(a,"beforeDatasetDraw",[o])||(i.controller.draw(t),ri.notify(a,"afterDatasetDraw",[o]))},/**
		 * Draws tooltip unless a plugin returns `false` to the `beforeTooltipDraw`
		 * hook, in which case, plugins will not be called on `afterTooltipDraw`.
		 * @private
		 */_drawTooltip:function _drawTooltip(e){var t=this,a=t.tooltip,i={tooltip:a,easingValue:e};!1===ri.notify(t,"beforeTooltipDraw",[i])||(a.draw(),ri.notify(t,"afterTooltipDraw",[i]))},/**
		 * Get the single element that was clicked on
		 * @return An object containing the dataset index and element index of the matching element. Also contains the rectangle that was draw
		 */getElementAtEvent:function getElementAtEvent(t){return Za.modes.single(this,t)},getElementsAtEvent:function getElementsAtEvent(t){return Za.modes.label(this,t,{intersect:!0})},getElementsAtXAxis:function getElementsAtXAxis(t){return Za.modes["x-axis"](this,t,{intersect:!0})},getElementsAtEventForMode:function getElementsAtEventForMode(t,e,a){var i=Za.modes[e];return"function"==typeof i?i(this,t,a):[]},getDatasetAtEvent:function getDatasetAtEvent(t){return Za.modes.dataset(this,t,{intersect:!0})},getDatasetMeta:function getDatasetMeta(e){var t=this,a=t.data.datasets[e];a._meta||(a._meta={});var i=a._meta[t.id];return i||(i=a._meta[t.id]={type:null,data:[],dataset:null,controller:null,hidden:null,// See isDatasetVisible() comment
xAxisID:null,yAxisID:null}),i},getVisibleDatasetCount:function getVisibleDatasetCount(){for(var e=0,t=0,a=this.data.datasets.length;t<a;++t)this.isDatasetVisible(t)&&e++;return e},isDatasetVisible:function isDatasetVisible(e){var t=this.getDatasetMeta(e);// meta.hidden is a per chart dataset hidden flag override with 3 states: if true or false,
// the dataset.hidden value is ignored, else if null, the dataset hidden state is returned.
return"boolean"==typeof t.hidden?!t.hidden:!this.data.datasets[e].hidden},generateLegend:function generateLegend(){return this.options.legendCallback(this)},/**
		 * @private
		 */destroyDatasetMeta:function destroyDatasetMeta(e){var t=this.id,a=this.data.datasets[e],i=a._meta&&a._meta[t];i&&(i.controller.destroy(),delete a._meta[t])},destroy:function destroy(){var e=this,t=e.canvas,a,o;// dataset controllers need to cleanup associated data
for(e.stop(),a=0,o=e.data.datasets.length;a<o;++a)e.destroyDatasetMeta(a);t&&(e.unbindEvents(),da.canvas.clear(e),si.releaseContext(e.ctx),e.canvas=null,e.ctx=null),ri.notify(e,"destroy"),delete pi.instances[e.id]},toBase64Image:function toBase64Image(){return this.canvas.toDataURL.apply(this.canvas,arguments)},initToolTip:function initToolTip(){var e=this;e.tooltip=new gi({_chart:e,_chartInstance:e,// deprecated, backward compatibility
_data:e.data,_options:e.options.tooltips},e)},/**
		 * @private
		 */bindEvents:function bindEvents(){var e=this,t=e._listeners={},a=function(){e.eventHandler.apply(e,arguments)};da.each(e.options.events,function(i){si.addEventListener(e,i,a),t[i]=a}),e.options.responsive&&(a=function(){e.resize()},si.addEventListener(e,"resize",a),t.resize=a)},/**
		 * @private
		 */unbindEvents:function unbindEvents(){var e=this,t=e._listeners;t&&(delete e._listeners,da.each(t,function(t,a){si.removeEventListener(e,a,t)}))},updateHoverStyle:function updateHoverStyle(e,t,a){var o=a?"setHoverStyle":"removeHoverStyle",n,s,l;for(s=0,l=e.length;s<l;++s)n=e[s],n&&this.getDatasetMeta(n._datasetIndex).controller[o](n)},/**
		 * @private
		 */eventHandler:function eventHandler(t){var e=this,a=e.tooltip;if(!1!==ri.notify(e,"beforeEvent",[t])){e._bufferedRender=!0,e._bufferedRequest=null;var i=e.handleEvent(t);// for smooth tooltip animations issue #4989
// the tooltip should be the source of change
// Animation check workaround:
// tooltip._start will be null when tooltip isn't animating
a&&(i=a._start?a.handleEvent(t):i|a.handleEvent(t)),ri.notify(e,"afterEvent",[t]);var o=e._bufferedRequest;return o?e.render(o):i&&!e.animating&&(e.stop(),e.render({duration:e.options.hover.animationDuration,lazy:!0})),e._bufferedRender=!1,e._bufferedRequest=null,e}// Buffer any update calls so that renders do not occur
},/**
		 * Handle an event
		 * @private
		 * @param {IEvent} event the event to handle
		 * @return {boolean} true if the chart needs to re-render
		 */handleEvent:function handleEvent(t){var e=this,a=e.options||{},i=a.hover,o=!1;return e.lastActive=e.lastActive||[],e.active="mouseout"===t.type?[]:e.getElementsAtEventForMode(t,i.mode,i),da.callback(a.onHover||a.hover.onHover,[t.native,e.active],e),("mouseup"===t.type||"click"===t.type)&&a.onClick&&a.onClick.call(e,t.native,e.active),e.lastActive.length&&e.updateHoverStyle(e.lastActive,i.mode,!1),e.active.length&&i.mode&&e.updateHoverStyle(e.active,i.mode,!0),o=!da.arrayEquals(e.active,e.lastActive),e.lastActive=e.active,o}}),pi.instances={};var mi=pi;// DEPRECATIONS
/**
	 * Provided for backward compatibility, use Chart instead.
	 * @class Chart.Controller
	 * @deprecated since version 2.6
	 * @todo remove at version 3
	 * @private
	 */pi.Controller=pi,pi.types={},da.configMerge=Ie,da.scaleMerge=Fe;var fi=function(){var i=Number.EPSILON,s=Math.log10,l=Math.sign;// Private helper function to convert max-width/max-height values that may be percentages into a number
function e(e,t,a){var i;return"string"==typeof e?(i=parseInt(e,10),-1!==e.indexOf("%")&&(i=i/100*t.parentNode[a])):i=e,i}/**
		 * Returns if the given value contains an effective constraint.
		 * @private
		 */function t(e){return void 0!==e&&null!==e&&"none"!==e}/**
		 * Returns the max width or height of the given DOM node in a cross-browser compatible fashion
		 * @param {HTMLElement} domNode - the node to check the constraint on
		 * @param {string} maxStyle - the style that defines the maximum for the direction we are using ('max-width' / 'max-height')
		 * @param {string} percentageProperty - property of parent to use when calculating width as a percentage
		 * @see {@link https://www.nathanaeljones.com/blog/2013/reading-max-width-cross-browser}
		 */function a(a,i,o){var n=document.defaultView,s=da._getParentNode(a),l=n.getComputedStyle(a)[i],d=n.getComputedStyle(s)[i],c=t(l),h=t(d),u=Mt;return c||h?p(c?e(l,a,o):u,h?e(d,s,o):u):"none"}// returns Number or undefined if no constraint
da.where=function(e,t){if(da.isArray(e)&&Array.prototype.filter)return e.filter(t);var a=[];return da.each(e,function(e){t(e)&&a.push(e)}),a},da.findIndex=Array.prototype.findIndex?function(e,t,a){return e.findIndex(t,a)}:function(e,t,a){a=void 0===a?e:a;for(var o=0,n=e.length;o<n;++o)if(t.call(a,e[o],o,e))return o;return-1},da.findNextWhere=function(e,t,a){da.isNullOrUndef(a)&&(a=-1);for(var o=a+1,n;o<e.length;o++)if(n=e[o],t(n))return n},da.findPreviousWhere=function(e,t,a){da.isNullOrUndef(a)&&(a=e.length);for(var o=a-1,n;0<=o;o--)if(n=e[o],t(n))return n},da.isNumber=function(e){return!isNaN(parseFloat(e))&&isFinite(e)},da.almostEquals=function(e,t,a){return u(e-t)<a},da.almostWhole=function(e,t){var a=n(e);return a-t<e&&a+t>e},da.max=function(e){return e.reduce(function(e,t){return isNaN(t)?e:c(e,t)},Number.NEGATIVE_INFINITY)},da.min=function(e){return e.reduce(function(e,t){return isNaN(t)?e:p(e,t)},Number.POSITIVE_INFINITY)},da.sign=l?function(e){return l(e)}:function(e){// convert to a number
return e=+e,0===e||isNaN(e)?e:0<e?1:-1},da.log10=s?function(e){return s(e)}:function(e){var t=Math.LOG10E,a=Math.log,i=a(e)*t,o=n(i),s=e===d(10,o);return s?o:i},da.toRadians=function(e){return e*(o/180)},da.toDegrees=function(e){return e*(180/o)},da._decimalPlaces=function(t){if(da.isFinite(t)){for(var a=1,i=0;n(t*a)/a!==t;)a*=10,i++;return i}},da.getAngleFromPoint=function(e,t){var a=t.x-e.x,i=t.y-e.y,n=Ft(a*a+i*i),s=It(i,a);return s<-.5*o&&(s+=2*o),{angle:s,distance:n}},da.distanceBetweenPoints=function(e,t){return Ft(d(t.x-e.x,2)+d(t.y-e.y,2))},da.aliasPixel=function(e){return 0==e%2?0:.5},da._alignPixel=function(e,t,a){var i=e.currentDevicePixelRatio,o=a/2;return n((t-o)*i)/i+o},da.splineCurve=function(e,a,i,o){// Props to Rob Spencer at scaled innovation for his post on splining between points
// http://scaledinnovation.com/analytics/splines/aboutSplines.html
// This function must also respect "skipped" points
var t=e.skip?a:e,n=a,s=i.skip?a:i,l=Ft(d(n.x-t.x,2)+d(n.y-t.y,2)),c=Ft(d(s.x-n.x,2)+d(s.y-n.y,2)),h=l/(l+c),u=c/(l+c);h=isNaN(h)?0:h,u=isNaN(u)?0:u;var p=o*h,m=o*u;// scaling factor for triangle Ta
return{previous:{x:n.x-p*(s.x-t.x),y:n.y-p*(s.y-t.y)},next:{x:n.x+m*(s.x-t.x),y:n.y+m*(s.y-t.y)}}},da.EPSILON=i||1e-14,da.splineCurveMonotone=function(e){// This function calculates Bézier control points in a similar way than |splineCurve|,
// but preserves monotonicity of the provided data and ensures no local extremums are added
// between the dataset discrete points due to the interpolation.
// See : https://en.wikipedia.org/wiki/Monotone_cubic_interpolation
var t=(e||[]).map(function(e){return{model:e._model,deltaK:0,mK:0}}),a=t.length,o,n,s,l;// Calculate slopes (deltaK) and initialize tangents (mK)
for(o=0;o<a;++o)if(s=t[o],!s.model.skip){if(n=0<o?t[o-1]:null,l=o<a-1?t[o+1]:null,l&&!l.model.skip){var c=l.model.x-s.model.x;// In the case of two points that appear at the same x pixel, slopeDeltaX is 0
s.deltaK=0==c?0:(l.model.y-s.model.y)/c}s.mK=!n||n.model.skip?s.deltaK:!l||l.model.skip?n.deltaK:this.sign(n.deltaK)===this.sign(s.deltaK)?(n.deltaK+s.deltaK)/2:0}// Adjust tangents to ensure monotonic properties
var h,u,p,m;for(o=0;o<a-1;++o)if(s=t[o],l=t[o+1],!(s.model.skip||l.model.skip)){if(da.almostEquals(s.deltaK,0,this.EPSILON)){s.mK=l.mK=0;continue}(h=s.mK/s.deltaK,u=l.mK/s.deltaK,m=d(h,2)+d(u,2),!(9>=m))&&(p=3/Ft(m),s.mK=h*p*s.deltaK,l.mK=u*p*s.deltaK)}// Compute control points
var f;for(o=0;o<a;++o)(s=t[o],!s.model.skip)&&(n=0<o?t[o-1]:null,l=o<a-1?t[o+1]:null,n&&!n.model.skip&&(f=(s.model.x-n.model.x)/3,s.model.controlPointPreviousX=s.model.x-f,s.model.controlPointPreviousY=s.model.y-f*s.mK),l&&!l.model.skip&&(f=(l.model.x-s.model.x)/3,s.model.controlPointNextX=s.model.x+f,s.model.controlPointNextY=s.model.y+f*s.mK))},da.nextItem=function(e,t,a){return a?t>=e.length-1?e[0]:e[t+1]:t>=e.length-1?e[e.length-1]:e[t+1]},da.previousItem=function(e,t,a){return a?0>=t?e[e.length-1]:e[t-1]:0>=t?e[0]:e[t-1]},da.niceNum=function(e,t){var a=m(da.log10(e)),i=e/d(10,a),o;return o=t?1.5>i?1:3>i?2:7>i?5:10:1>=i?1:2>=i?2:5>=i?5:10,o*d(10,a)},da.requestAnimFrame=function(){return"undefined"==typeof window?function(e){e()}:window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||window.oRequestAnimationFrame||window.msRequestAnimationFrame||function(e){return window.setTimeout(e,1e3/60)}}(),da.getRelativePosition=function(t,a){var i=t.originalEvent||t,e=t.target||t.srcElement,o=e.getBoundingClientRect(),s=i.touches,l,d;s&&0<s.length?(l=s[0].clientX,d=s[0].clientY):(l=i.clientX,d=i.clientY);// Scale mouse coordinates into canvas coordinates
// by following the pattern laid out by 'jerryj' in the comments of
// https://www.html5canvastutorials.com/advanced/html5-canvas-mouse-coordinates/
var c=parseFloat(da.getStyle(e,"padding-left")),h=parseFloat(da.getStyle(e,"padding-top")),u=parseFloat(da.getStyle(e,"padding-right")),p=parseFloat(da.getStyle(e,"padding-bottom")),m=o.right-o.left-c-u,f=o.bottom-o.top-h-p;return l=n((l-o.left-c)/m*e.width/a.currentDevicePixelRatio),d=n((d-o.top-h)/f*e.height/a.currentDevicePixelRatio),{x:l,y:d}},da.getConstraintWidth=function(e){return a(e,"max-width","clientWidth")},da.getConstraintHeight=function(e){return a(e,"max-height","clientHeight")},da._calculatePadding=function(e,t,a){return t=da.getStyle(e,t),-1<t.indexOf("%")?a*parseInt(t,10)/100:parseInt(t,10)},da._getParentNode=function(e){var t=e.parentNode;return t&&"[object ShadowRoot]"===t.toString()&&(t=t.host),t},da.getMaximumWidth=function(e){var t=da._getParentNode(e);if(!t)return e.clientWidth;var a=t.clientWidth,i=da._calculatePadding(t,"padding-left",a),o=da._calculatePadding(t,"padding-right",a),n=a-i-o,s=da.getConstraintWidth(e);return isNaN(s)?n:p(n,s)},da.getMaximumHeight=function(e){var t=da._getParentNode(e);if(!t)return e.clientHeight;var a=t.clientHeight,i=da._calculatePadding(t,"padding-top",a),o=da._calculatePadding(t,"padding-bottom",a),n=a-i-o,s=da.getConstraintHeight(e);return isNaN(s)?n:p(n,s)},da.getStyle=function(e,t){return e.currentStyle?e.currentStyle[t]:document.defaultView.getComputedStyle(e,null).getPropertyValue(t)},da.retinaScale=function(e,t){var a=e.currentDevicePixelRatio=t||"undefined"!=typeof window&&window.devicePixelRatio||1;if(1!==a){var i=e.canvas,o=e.height,n=e.width;i.height=o*a,i.width=n*a,e.ctx.scale(a,a),i.style.height||i.style.width||(i.style.height=o+"px",i.style.width=n+"px")}},da.fontString=function(e,t,a){return t+" "+e+"px "+a},da.longestText=function(e,t,a,o){o=o||{};var n=o.data=o.data||{},s=o.garbageCollect=o.garbageCollect||[];o.font!==t&&(n=o.data={},s=o.garbageCollect=[],o.font=t),e.font=t;var l=0;da.each(a,function(t){void 0!==t&&null!==t&&!0!==da.isArray(t)?l=da.measureText(e,n,s,l,t):da.isArray(t)&&da.each(t,function(t){void 0===t||null===t||da.isArray(t)||(l=da.measureText(e,n,s,l,t))})});var d=s.length/2;if(d>a.length){for(var c=0;c<d;c++)delete n[s[c]];s.splice(0,d)}return l},da.measureText=function(e,t,a,i,o){var n=t[o];return n||(n=t[o]=e.measureText(o).width,a.push(o)),n>i&&(i=n),i},da.numberOfLabelLines=function(e){var t=1;return da.each(e,function(e){da.isArray(e)&&e.length>t&&(t=e.length)}),t},da.color=$t?function(e){return e instanceof CanvasGradient&&(e=ra.global.defaultColor),$t(e)}:function(e){return console.error("Color.js not found!"),e},da.getHoverColor=function(e){/* global CanvasPattern */return e instanceof CanvasPattern||e instanceof CanvasGradient?e:da.color(e).saturate(.5).darken(.1).rgbString()}};da.extend(He.prototype,/** @lends DateAdapter */{/**
		 * Returns a map of time formats for the supported formatting units defined
		 * in Unit as well as 'datetime' representing a detailed date/time string.
		 * @returns {{string: string}}
		 */formats:Ve,/**
		 * Parses the given `value` and return the associated timestamp.
		 * @param {any} value - the value to parse (usually comes from the data)
		 * @param {string} [format] - the expected data format
		 * @returns {(number|null)}
		 * @function
		 */parse:Ve,/**
		 * Returns the formatted date in the specified `format` for a given `timestamp`.
		 * @param {number} timestamp - the timestamp to format
		 * @param {string} format - the date/time token
		 * @return {string}
		 * @function
		 */format:Ve,/**
		 * Adds the specified `amount` of `unit` to the given `timestamp`.
		 * @param {number} timestamp - the input timestamp
		 * @param {number} amount - the amount to add
		 * @param {Unit} unit - the unit as string
		 * @return {number}
		 * @function
		 */add:Ve,/**
		 * Returns the number of `unit` between the given timestamps.
		 * @param {number} max - the input timestamp (reference)
		 * @param {number} min - the timestamp to substract
		 * @param {Unit} unit - the unit as string
		 * @return {number}
		 * @function
		 */diff:Ve,/**
		 * Returns start of `unit` for the given `timestamp`.
		 * @param {number} timestamp - the input timestamp
		 * @param {Unit} unit - the unit as string
		 * @param {number} [weekday] - the ISO day of the week with 1 being Monday
		 * and 7 being Sunday (only needed if param *unit* is `isoWeek`).
		 * @function
		 */startOf:Ve,/**
		 * Returns end of `unit` for the given `timestamp`.
		 * @param {number} timestamp - the input timestamp
		 * @param {Unit} unit - the unit as string
		 * @function
		 */endOf:Ve,// DEPRECATIONS
/**
		 * Provided for backward compatibility for scale.getValueForPixel(),
		 * this method should be overridden only by the moment adapter.
		 * @deprecated since version 2.8.0
		 * @todo remove at version 3
		 * @private
		 */_create:function _create(e){return e}}),He.override=function(e){da.extend(He.prototype,e)};var yi={_date:He},bi={/**
		 * Namespace to hold formatters for different types of ticks
		 * @namespace Chart.Ticks.formatters
		 */formatters:{/**
			 * Formatter for value labels
			 * @method Chart.Ticks.formatters.values
			 * @param value the value to display
			 * @return {string|string[]} the label to display
			 */values:function values(e){return da.isArray(e)?e:""+e},/**
			 * Formatter for linear numeric ticks
			 * @method Chart.Ticks.formatters.linear
			 * @param tickValue {number} the value to be formatted
			 * @param index {number} the position of the tickValue parameter in the ticks array
			 * @param ticks {number[]} the list of ticks being converted
			 * @return {string} string representation of the tickValue parameter
			 */linear:function linear(e,t,a){// If we have lots of ticks, don't use the ones
var i=3<a.length?a[2]-a[1]:a[1]-a[0];// If we have a number like 2.5 as the delta, figure out how many decimal places we need
1<u(i)&&e!==m(e)&&(i=e-m(e));var o=da.log10(u(i)),n="";if(0!==e){var s=c(u(a[0]),u(a[a.length-1]));if(1e-4>s){// all ticks are small numbers; use scientific notation
var l=da.log10(u(e));n=e.toExponential(m(l)-m(o))}else{var d=-1*m(o);d=c(p(d,20),0),n=e.toFixed(d)}}else n="0";return n},logarithmic:function logarithmic(e,t,a){var i=e/d(10,m(da.log10(e)));return 0===e?"0":1==i||2==i||5==i||0===t||t===a.length-1?e.toExponential():""}}},xi=da.valueOrDefault,_i=da.valueAtIndexOrDefault;ra._set("scale",{display:!0,position:"left",offset:!1,// grid line settings
gridLines:{display:!0,color:"rgba(0, 0, 0, 0.1)",lineWidth:1,drawBorder:!0,drawOnChartArea:!0,drawTicks:!0,tickMarkLength:10,zeroLineWidth:1,zeroLineColor:"rgba(0,0,0,0.25)",zeroLineBorderDash:[],zeroLineBorderDashOffset:0,offsetGridLines:!1,borderDash:[],borderDashOffset:0},// scale label
scaleLabel:{// display property
display:!1,// actual label
labelString:"",// top/bottom padding
padding:{top:4,bottom:4}},// label settings
ticks:{beginAtZero:!1,minRotation:0,maxRotation:50,mirror:!1,padding:0,reverse:!1,display:!0,autoSkip:!0,autoSkipPadding:0,labelOffset:0,// We pass through arrays to be rendered as multiline labels, we convert Others to strings here.
callback:bi.formatters.values,minor:{},major:{}}});var ki=ha.extend({/**
		 * Get the padding needed for the scale
		 * @method getPadding
		 * @private
		 * @returns {Padding} the necessary padding
		 */getPadding:function getPadding(){var e=this;return{left:e.paddingLeft||0,top:e.paddingTop||0,right:e.paddingRight||0,bottom:e.paddingBottom||0}},/**
		 * Returns the scale tick objects ({label, major})
		 * @since 2.7
		 */getTicks:function getTicks(){return this._ticks},// These methods are ordered by lifecyle. Utilities then follow.
// Any function defined here is inherited by all scale types.
// Any function can be extended by the scale type
mergeTicksOptions:function mergeTicksOptions(){var e=this.options.ticks;for(var t in!1===e.minor&&(e.minor={display:!1}),!1===e.major&&(e.major={display:!1}),e)"major"!=t&&"minor"!=t&&("undefined"==typeof e.minor[t]&&(e.minor[t]=e[t]),"undefined"==typeof e.major[t]&&(e.major[t]=e[t]))},beforeUpdate:function beforeUpdate(){da.callback(this.options.beforeUpdate,[this])},update:function update(e,t,a){var o=this,n,s,l,d,c,h;// BACKWARD COMPATIBILITY
// IMPORTANT: from this point, we consider that `this.ticks` will NEVER change!
// BACKWARD COMPAT: synchronize `_ticks` with labels (so potentially `this.ticks`)
for(o.beforeUpdate(),o.maxWidth=e,o.maxHeight=t,o.margins=da.extend({left:0,right:0,top:0,bottom:0},a),o._maxLabelLines=0,o.longestLabelWidth=0,o.longestTextCache=o.longestTextCache||{},o.beforeSetDimensions(),o.setDimensions(),o.afterSetDimensions(),o.beforeDataLimits(),o.determineDataLimits(),o.afterDataLimits(),o.beforeBuildTicks(),c=o.buildTicks()||[],c=o.afterBuildTicks(c)||c,o.beforeTickToLabelConversion(),l=o.convertTicksToLabels(c)||o.ticks,o.afterTickToLabelConversion(),o.ticks=l,(n=0,s=l.length);n<s;++n)d=l[n],h=c[n],h?h.label=d:c.push(h={label:d,major:!1});return o._ticks=c,o.beforeCalculateTickRotation(),o.calculateTickRotation(),o.afterCalculateTickRotation(),o.beforeFit(),o.fit(),o.afterFit(),o.afterUpdate(),o.minSize},afterUpdate:function afterUpdate(){da.callback(this.options.afterUpdate,[this])},//
beforeSetDimensions:function beforeSetDimensions(){da.callback(this.options.beforeSetDimensions,[this])},setDimensions:function setDimensions(){var e=this;// Set the unconstrained dimension before label rotation
e.isHorizontal()?(e.width=e.maxWidth,e.left=0,e.right=e.width):(e.height=e.maxHeight,e.top=0,e.bottom=e.height),e.paddingLeft=0,e.paddingTop=0,e.paddingRight=0,e.paddingBottom=0},afterSetDimensions:function afterSetDimensions(){da.callback(this.options.afterSetDimensions,[this])},// Data limits
beforeDataLimits:function beforeDataLimits(){da.callback(this.options.beforeDataLimits,[this])},determineDataLimits:da.noop,afterDataLimits:function afterDataLimits(){da.callback(this.options.afterDataLimits,[this])},//
beforeBuildTicks:function beforeBuildTicks(){da.callback(this.options.beforeBuildTicks,[this])},buildTicks:da.noop,afterBuildTicks:function afterBuildTicks(e){var t=this;// ticks is empty for old axis implementations here
return da.isArray(e)&&e.length?da.callback(t.options.afterBuildTicks,[t,e]):(t.ticks=da.callback(t.options.afterBuildTicks,[t,t.ticks])||t.ticks,e);// Support old implementations (that modified `this.ticks` directly in buildTicks)
},beforeTickToLabelConversion:function beforeTickToLabelConversion(){da.callback(this.options.beforeTickToLabelConversion,[this])},convertTicksToLabels:function convertTicksToLabels(){var e=this,t=e.options.ticks;// Convert ticks to strings
e.ticks=e.ticks.map(t.userCallback||t.callback,this)},afterTickToLabelConversion:function afterTickToLabelConversion(){da.callback(this.options.afterTickToLabelConversion,[this])},//
beforeCalculateTickRotation:function beforeCalculateTickRotation(){da.callback(this.options.beforeCalculateTickRotation,[this])},calculateTickRotation:function calculateTickRotation(){var e=this,t=e.ctx,a=e.options.ticks,i=Be(e._ticks),o=da.options._parseFont(a);t.font=o.string;var n=a.minRotation||0;if(i.length&&e.options.display&&e.isHorizontal())// Max label rotation can be set or default to 90 - also act as a loop counter
for(var s=da.longestText(t,o.string,i,e.longestTextCache),l=s,d=e.getPixelForTick(1)-e.getPixelForTick(0)-6,c,h,u;l>d&&n<a.maxRotation;){if(u=da.toRadians(n),c=Rt(u),h=Lt(u),h*s>e.maxHeight){n--;break}n++,l=c*s}e.labelRotation=n},afterCalculateTickRotation:function afterCalculateTickRotation(){da.callback(this.options.afterCalculateTickRotation,[this])},//
beforeFit:function beforeFit(){da.callback(this.options.beforeFit,[this])},fit:function fit(){var e=this,t=e.minSize={width:0,height:0},a=Be(e._ticks),i=e.options,o=i.ticks,n=i.scaleLabel,s=i.gridLines,l=e._isVisible(),d=i.position,h=e.isHorizontal(),u=da.options._parseFont,m=u(o),f=i.gridLines.tickMarkLength;// Reset
// Are we showing a title for the scale?
if(t.width=h?e.isFullWidth()?e.maxWidth-e.margins.left-e.margins.right:e.maxWidth:l&&s.drawTicks?f:0,t.height=h?l&&s.drawTicks?f:0:e.maxHeight,n.display&&l){var y=u(n),x=da.options.toPadding(n.padding),_=y.lineHeight+x.height;h?t.height+=_:t.width+=_}// Don't bother fitting the ticks if we are not showing the labels
if(o.display&&l){var k=da.longestText(e.ctx,m.string,a,e.longestTextCache),v=da.numberOfLabelLines(a),w=.5*m.size,S=e.options.ticks.padding;if(e._maxLabelLines=v,e.longestLabelWidth=k,h){var D=da.toRadians(e.labelRotation),C=Rt(D),T=Lt(D),P=T*k+m.lineHeight*v+w;t.height=p(e.maxHeight,t.height+P+S),e.ctx.font=m.string;var A=je(e.ctx,a[0],m.string),O=je(e.ctx,a[a.length-1],m.string),M=e.getPixelForTick(0)-e.left,L=e.right-e.getPixelForTick(a.length-1),R,F;0===e.labelRotation?(R=A/2,F=O/2):(R="bottom"===d?C*A:C*w,F="bottom"===d?C*w:C*O),e.paddingLeft=c(R-M,0)+3,e.paddingRight=c(F-L,0)+3}else o.mirror?k=0:k+=S+w,t.width=p(e.maxWidth,t.width+k),e.paddingTop=m.size/2,e.paddingBottom=m.size/2}e.handleMargins(),e.width=t.width,e.height=t.height},/**
		 * Handle margins and padding interactions
		 * @private
		 */handleMargins:function handleMargins(){var e=this;e.margins&&(e.paddingLeft=c(e.paddingLeft-e.margins.left,0),e.paddingTop=c(e.paddingTop-e.margins.top,0),e.paddingRight=c(e.paddingRight-e.margins.right,0),e.paddingBottom=c(e.paddingBottom-e.margins.bottom,0))},afterFit:function afterFit(){da.callback(this.options.afterFit,[this])},// Shared Methods
isHorizontal:function isHorizontal(){return"top"===this.options.position||"bottom"===this.options.position},isFullWidth:function isFullWidth(){return this.options.fullWidth},// Get the correct value. NaN bad inputs, If the value type is object get the x or y based on whether we are horizontal or not
getRightValue:function getRightValue(e){// Null and undefined values first
if(da.isNullOrUndef(e))return NaN;// isNaN(object) returns true, so make sure NaN is checking for a number; Discard Infinite values
if(("number"==typeof e||e instanceof Number)&&!isFinite(e))return NaN;// If it is in fact an object, dive in one more level
if(e)if(this.isHorizontal()){if(void 0!==e.x)return this.getRightValue(e.x);}else if(void 0!==e.y)return this.getRightValue(e.y);// Value is good, return it
return e},/**
		 * Used to get the value to display in the tooltip for the data at the given index
		 * @param index
		 * @param datasetIndex
		 */getLabelForIndex:da.noop,/**
		 * Returns the location of the given data point. Value can either be an index or a numerical value
		 * The coordinate (0, 0) is at the upper-left corner of the canvas
		 * @param value
		 * @param index
		 * @param datasetIndex
		 */getPixelForValue:da.noop,/**
		 * Used to get the data value from a given pixel. This is the inverse of getPixelForValue
		 * The coordinate (0, 0) is at the upper-left corner of the canvas
		 * @param pixel
		 */getValueForPixel:da.noop,/**
		 * Returns the location of the tick at the given index
		 * The coordinate (0, 0) is at the upper-left corner of the canvas
		 */getPixelForTick:function getPixelForTick(e){var t=this,a=t.options.offset;if(t.isHorizontal()){var i=t.width-(t.paddingLeft+t.paddingRight),o=i/c(t._ticks.length-(a?0:1),1),n=o*e+t.paddingLeft;a&&(n+=o/2);var s=t.left+n;return s+=t.isFullWidth()?t.margins.left:0,s}var l=t.height-(t.paddingTop+t.paddingBottom);return t.top+e*(l/(t._ticks.length-1))},/**
		 * Utility for getting the pixel location of a percentage of scale
		 * The coordinate (0, 0) is at the upper-left corner of the canvas
		 */getPixelForDecimal:function getPixelForDecimal(e){var t=this;if(t.isHorizontal()){var a=t.width-(t.paddingLeft+t.paddingRight),i=a*e+t.paddingLeft,o=t.left+i;return o+=t.isFullWidth()?t.margins.left:0,o}return t.top+e*t.height},/**
		 * Returns the pixel for the minimum chart value
		 * The coordinate (0, 0) is at the upper-left corner of the canvas
		 */getBasePixel:function getBasePixel(){return this.getPixelForValue(this.getBaseValue())},getBaseValue:function getBaseValue(){var e=this,t=e.min,a=e.max;return e.beginAtZero?0:0>t&&0>a?a:0<t&&0<a?t:0},/**
		 * Returns a subset of ticks to be plotted to avoid overlapping labels.
		 * @private
		 */_autoSkip:function _autoSkip(e){var t=this,a=t.isHorizontal(),o=t.options.ticks.minor,n=e.length,s=!1,l=o.maxTicksLimit,d=t._tickSize()*(n-1),h=a?t.width-(t.paddingLeft+t.paddingRight):t.height-(t.paddingTop+t.PaddingBottom),u=[],p,f;for(d>h&&(s=1+m(d/h)),n>l&&(s=c(s,1+m(n/l))),p=0;p<n;p++)f=e[p],1<s&&0<p%s&&delete f.label,u.push(f);return u},/**
		 * @private
		 */_tickSize:function _tickSize(){var e=this,t=e.isHorizontal(),a=e.options.ticks.minor,i=da.toRadians(e.labelRotation),o=u(Rt(i)),n=u(Lt(i)),s=a.autoSkipPadding||0,l=e.longestLabelWidth+s||0,d=da.options._parseFont(a),c=e._maxLabelLines*d.lineHeight+s||0;// Calculate space needed for 1 tick in axis direction.
return t?c*o>l*n?l/o:c/n:c*n<l*o?c/o:l/n},/**
		 * @private
		 */_isVisible:function _isVisible(){var e=this,t=e.chart,a=e.options.display,o,n,s;if("auto"!==a)return!!a;// When 'auto', the scale is visible if at least one associated dataset is visible.
for(o=0,n=t.data.datasets.length;o<n;++o)if(t.isDatasetVisible(o)&&(s=t.getDatasetMeta(o),s.xAxisID===e.id||s.yAxisID===e.id))return!0;return!1},/**
		 * Actually draw the scale on the canvas
		 * @param {object} chartArea - the area of the chart to draw full grid lines on
		 */draw:function draw(e){var t=this,a=t.options;if(t._isVisible()){var i=t.chart,n=t.ctx,s=ra.global,l=s.defaultFontColor,d=a.ticks.minor,c=a.ticks.major||d,h=a.gridLines,u=a.scaleLabel,p=a.position,m=0!==t.labelRotation,f=d.mirror,y=t.isHorizontal(),x=da.options._parseFont,_=d.display&&d.autoSkip?t._autoSkip(t.getTicks()):t.getTicks(),k=xi(d.fontColor,l),v=x(d),w=v.lineHeight,S=xi(c.fontColor,l),D=x(c),C=d.padding,T=d.labelOffset,P=h.drawTicks?h.tickMarkLength:0,A=xi(u.fontColor,l),O=x(u),M=da.options.toPadding(u.padding),L=da.toRadians(t.labelRotation),R=[],F=h.drawBorder?_i(h.lineWidth,0,0):0,I=da._alignPixel,W,Y,z;"top"===p?(W=I(i,t.bottom,F),Y=t.bottom-P,z=W-F/2):"bottom"===p?(W=I(i,t.top,F),Y=W+F/2,z=t.top+P):"left"===p?(W=I(i,t.right,F),Y=t.right-P,z=W-F/2):(W=I(i,t.left,F),Y=W+F/2,z=t.left+P);var V=1e-7;// 0.0000001 is margin in pixels for Accumulated error.
if(da.each(_,function(o,n){// autoskipper skipped this tick (#4635)
if(!da.isNullOrUndef(o.label)){var s=o.label,l,d,c,u;n===t.zeroLineIndex&&a.offset===h.offsetGridLines?(l=h.zeroLineWidth,d=h.zeroLineColor,c=h.zeroLineBorderDash||[],u=h.zeroLineBorderDashOffset||0):(l=_i(h.lineWidth,n),d=_i(h.color,n),c=h.borderDash||[],u=h.borderDashOffset||0);// Common properties
var x=da.isArray(s)?s.length:1,_=Ee(t,n,h.offsetGridLines),k,v,S,D,A,O,M,W,H,B,E,j;if(y){var U=P+C;_<t.left-V&&(d="rgba(0,0,0,0)"),k=S=A=M=I(i,_,l),v=Y,D=z,H=t.getPixelForTick(n)+T,"top"===p?(O=I(i,e.top,F)+F/2,W=e.bottom,E=((m?1:.5)-x)*w,j=m?"left":"center",B=t.bottom-U):(O=e.top,W=I(i,e.bottom,F)-F/2,E=(m?0:.5)*w,j=m?"right":"center",B=t.top+U)}else{var N=(f?0:P)+C;_<t.top-V&&(d="rgba(0,0,0,0)"),k=Y,S=z,v=D=O=W=I(i,_,l),B=t.getPixelForTick(n)+T,E=(1-x)*w/2,"left"===p?(A=I(i,e.left,F)+F/2,M=e.right,j=f?"left":"right",H=t.right-N):(A=e.left,M=I(i,e.right,F)-F/2,j=f?"right":"left",H=t.left+N)}R.push({tx1:k,ty1:v,tx2:S,ty2:D,x1:A,y1:O,x2:M,y2:W,labelX:H,labelY:B,glWidth:l,glColor:d,glBorderDash:c,glBorderDashOffset:u,rotation:-1*L,label:s,major:o.major,textOffset:E,textAlign:j})}}),da.each(R,function(e){var t=e.glWidth,a=e.glColor;if(h.display&&t&&a&&(n.save(),n.lineWidth=t,n.strokeStyle=a,n.setLineDash&&(n.setLineDash(e.glBorderDash),n.lineDashOffset=e.glBorderDashOffset),n.beginPath(),h.drawTicks&&(n.moveTo(e.tx1,e.ty1),n.lineTo(e.tx2,e.ty2)),h.drawOnChartArea&&(n.moveTo(e.x1,e.y1),n.lineTo(e.x2,e.y2)),n.stroke(),n.restore()),d.display){n.save(),n.translate(e.labelX,e.labelY),n.rotate(e.rotation),n.font=e.major?D.string:v.string,n.fillStyle=e.major?S:k,n.textBaseline="middle",n.textAlign=e.textAlign;var o=e.label,s=e.textOffset;if(da.isArray(o))for(var l=0;l<o.length;++l)// We just make sure the multiline element is a string here..
n.fillText(""+o[l],0,s),s+=w;else n.fillText(o,0,s);n.restore()}}),u.display){// Draw the scale label
var H=0,B=O.lineHeight/2,E,j;if(y)E=t.left+(t.right-t.left)/2,j="bottom"===p?t.bottom-B-M.bottom:t.top+B+M.top;else{var U="left"===p;E=U?t.left+B+M.top:t.right-B-M.top,j=t.top+(t.bottom-t.top)/2,H=U?-.5*o:.5*o}n.save(),n.translate(E,j),n.rotate(H),n.textAlign="center",n.textBaseline="middle",n.fillStyle=A,n.font=O.string,n.fillText(u.labelString,0,0),n.restore()}if(F){// Draw the line at the edge of the axis
var N=F,G=_i(h.lineWidth,_.length-1,0),q,Z,X,K;y?(q=I(i,t.left,N)-N/2,Z=I(i,t.right,G)+G/2,X=K=W):(X=I(i,t.top,N)-N/2,K=I(i,t.bottom,G)+G/2,q=Z=W),n.lineWidth=F,n.strokeStyle=_i(h.color,0),n.beginPath(),n.moveTo(q,X),n.lineTo(Z,K),n.stroke()}}}}),vi=ki.extend({/**
		* Internal function to get the correct labels. If data.xLabels or data.yLabels are defined, use those
		* else fall back to data.labels
		* @private
		*/getLabels:function getLabels(){var e=this.chart.data;return this.options.labels||(this.isHorizontal()?e.xLabels:e.yLabels)||e.labels},determineDataLimits:function determineDataLimits(){var e=this,t=e.getLabels();e.minIndex=0,e.maxIndex=t.length-1;var a;void 0!==e.options.ticks.min&&(a=t.indexOf(e.options.ticks.min),e.minIndex=-1===a?e.minIndex:a),void 0!==e.options.ticks.max&&(a=t.indexOf(e.options.ticks.max),e.maxIndex=-1===a?e.maxIndex:a),e.min=t[e.minIndex],e.max=t[e.maxIndex]},buildTicks:function buildTicks(){var e=this,t=e.getLabels();e.ticks=0===e.minIndex&&e.maxIndex===t.length-1?t:t.slice(e.minIndex,e.maxIndex+1)},getLabelForIndex:function getLabelForIndex(e,t){var a=this,i=a.chart;return i.getDatasetMeta(t).controller._getValueScaleId()===a.id?a.getRightValue(i.data.datasets[t].data[e]):a.ticks[e-a.minIndex]},// Used to get data value locations.  Value can either be an index or a numerical value
getPixelForValue:function getPixelForValue(e,t){var a=this,i=a.options.offset,o=c(a.maxIndex+1-a.minIndex-(i?0:1),1),n;if(void 0!==e&&null!==e&&(n=a.isHorizontal()?e.x:e.y),void 0!==n||void 0!==e&&isNaN(t)){var s=a.getLabels();e=n||e;var l=s.indexOf(e);t=-1===l?t:l}if(a.isHorizontal()){var d=a.width/o,h=d*(t-a.minIndex);return i&&(h+=d/2),a.left+h}var u=a.height/o,p=u*(t-a.minIndex);return i&&(p+=u/2),a.top+p},getPixelForTick:function getPixelForTick(e){return this.getPixelForValue(this.ticks[e],e+this.minIndex,null)},getValueForPixel:function getValueForPixel(e){var t=this,a=t.options.offset,i=c(t._ticks.length-(a?0:1),1),o=t.isHorizontal(),s=(o?t.width:t.height)/i,l;return e-=o?t.left:t.top,a&&(e-=s/2),l=0>=e?0:n(e/s),l+t.minIndex},getBasePixel:function getBasePixel(){return this.bottom}});vi._defaults={position:"bottom"};var wi=da.noop,Si=da.isNullOrUndef,Di=ki.extend({getRightValue:function getRightValue(e){return"string"==typeof e?+e:ki.prototype.getRightValue.call(this,e)},handleTickRangeOptions:function handleTickRangeOptions(){var e=this,t=e.options,a=t.ticks;// If we are forcing it to begin at 0, but 0 will already be rendered on the chart,
// do nothing since that would make the chart weird. If the user really wants a weird chart
// axis, they can manually override it
if(a.beginAtZero){var i=da.sign(e.min),o=da.sign(e.max);0>i&&0>o?e.max=0:0<i&&0<o&&(e.min=0)}var n=void 0!==a.min||void 0!==a.suggestedMin,s=void 0!==a.max||void 0!==a.suggestedMax;void 0===a.min?void 0!==a.suggestedMin&&(null===e.min?e.min=a.suggestedMin:e.min=p(e.min,a.suggestedMin)):e.min=a.min,void 0===a.max?void 0!==a.suggestedMax&&(null===e.max?e.max=a.suggestedMax:e.max=c(e.max,a.suggestedMax)):e.max=a.max,n!==s&&e.min>=e.max&&(n?e.max=e.min+1:e.min=e.max-1),e.min===e.max&&(e.max++,!a.beginAtZero&&e.min--)},getTickLimit:function getTickLimit(){var e=this,t=e.options.ticks,a=t.stepSize,i=t.maxTicksLimit,o;return a?o=f(e.max/a)-m(e.min/a)+1:(o=e._computeTickLimit(),i=i||11),i&&(o=p(i,o)),o},_computeTickLimit:function _computeTickLimit(){return Mt},handleDirectionalChanges:wi,buildTicks:function buildTicks(){var e=this,t=e.options,a=t.ticks,i=e.getTickLimit();i=c(2,i);var o={maxTicks:i,min:a.min,max:a.max,precision:a.precision,stepSize:da.valueOrDefault(a.fixedStepSize,a.stepSize)},n=e.ticks=Ue(o,e);e.handleDirectionalChanges(),e.max=da.max(n),e.min=da.min(n),a.reverse?(n.reverse(),e.start=e.max,e.end=e.min):(e.start=e.min,e.end=e.max)},convertTicksToLabels:function convertTicksToLabels(){var e=this;e.ticksAsNumbers=e.ticks.slice(),e.zeroLineIndex=e.ticks.indexOf(0),ki.prototype.convertTicksToLabels.call(e)}}),Ci={position:"left",ticks:{callback:bi.formatters.linear}},Ti=Di.extend({determineDataLimits:function determineDataLimits(){function e(e){return s?e.xAxisID===t.id:e.yAxisID===t.id}// First Calculate the range
var t=this,a=t.options,i=t.chart,o=i.data,n=o.datasets,s=t.isHorizontal();t.min=null,t.max=null;var l=a.stacked;if(void 0===l&&da.each(n,function(t,a){if(!l){var o=i.getDatasetMeta(a);i.isDatasetVisible(a)&&e(o)&&void 0!==o.stack&&(l=!0)}}),a.stacked||l){var d={};da.each(n,function(o,n){var s=i.getDatasetMeta(n),l=[s.type,// we have a separate stack for stack=undefined datasets when the opts.stacked is undefined
void 0===a.stacked&&void 0===s.stack?n:"",s.stack].join(".");void 0===d[l]&&(d[l]={positiveValues:[],negativeValues:[]});// Store these per type
var c=d[l].positiveValues,h=d[l].negativeValues;i.isDatasetVisible(n)&&e(s)&&da.each(o.data,function(e,i){var o=+t.getRightValue(e);isNaN(o)||s.data[i].hidden||(c[i]=c[i]||0,h[i]=h[i]||0,a.relativePoints?c[i]=100:0>o?h[i]+=o:c[i]+=o)})}),da.each(d,function(e){var a=e.positiveValues.concat(e.negativeValues),i=da.min(a),o=da.max(a);t.min=null===t.min?i:p(t.min,i),t.max=null===t.max?o:c(t.max,o)})}else da.each(n,function(a,o){var n=i.getDatasetMeta(o);i.isDatasetVisible(o)&&e(n)&&da.each(a.data,function(e,a){var i=+t.getRightValue(e);isNaN(i)||n.data[a].hidden||(null===t.min?t.min=i:i<t.min&&(t.min=i),null===t.max?t.max=i:i>t.max&&(t.max=i))})});t.min=isFinite(t.min)&&!isNaN(t.min)?t.min:0,t.max=isFinite(t.max)&&!isNaN(t.max)?t.max:1,this.handleTickRangeOptions()},// Returns the maximum number of ticks based on the scale dimension
_computeTickLimit:function _computeTickLimit(){var e=this,t;return e.isHorizontal()?f(e.width/40):(t=da.options._parseFont(e.options.ticks),f(e.height/t.lineHeight))},// Called after the ticks are built. We need
handleDirectionalChanges:function handleDirectionalChanges(){this.isHorizontal()||this.ticks.reverse()},getLabelForIndex:function getLabelForIndex(e,t){return+this.getRightValue(this.chart.data.datasets[t].data[e])},// Utils
getPixelForValue:function getPixelForValue(e){// This must be called after fit has been run so that
// this.left, this.top, this.right, and this.bottom have been defined
var t=this,a=t.start,i=+t.getRightValue(e),o=t.end-a,n;return n=t.isHorizontal()?t.left+t.width/o*(i-a):t.bottom-t.height/o*(i-a),n},getValueForPixel:function getValueForPixel(e){var t=this,a=t.isHorizontal(),i=a?t.width:t.height,o=(a?e-t.left:t.bottom-e)/i;return t.start+(t.end-t.start)*o},getPixelForTick:function getPixelForTick(e){return this.getPixelForValue(this.ticksAsNumbers[e])}});Ti._defaults=Ci;var Pi=da.valueOrDefault,Ai={position:"left",// label settings
ticks:{callback:bi.formatters.logarithmic}},Oi=ki.extend({determineDataLimits:function determineDataLimits(){function e(e){return s?e.xAxisID===t.id:e.yAxisID===t.id}// Calculate Range
var t=this,a=t.options,i=t.chart,o=i.data,n=o.datasets,s=t.isHorizontal();t.min=null,t.max=null,t.minNotZero=null;var l=a.stacked;if(void 0===l&&da.each(n,function(t,a){if(!l){var o=i.getDatasetMeta(a);i.isDatasetVisible(a)&&e(o)&&void 0!==o.stack&&(l=!0)}}),a.stacked||l){var d={};da.each(n,function(o,n){var s=i.getDatasetMeta(n),l=[s.type,// we have a separate stack for stack=undefined datasets when the opts.stacked is undefined
void 0===a.stacked&&void 0===s.stack?n:"",s.stack].join(".");i.isDatasetVisible(n)&&e(s)&&(void 0===d[l]&&(d[l]=[]),da.each(o.data,function(e,a){var i=d[l],o=+t.getRightValue(e);isNaN(o)||s.data[a].hidden||0>o||(i[a]=i[a]||0,i[a]+=o)}))}),da.each(d,function(e){if(0<e.length){var a=da.min(e),i=da.max(e);t.min=null===t.min?a:p(t.min,a),t.max=null===t.max?i:c(t.max,i)}})}else da.each(n,function(a,o){var n=i.getDatasetMeta(o);i.isDatasetVisible(o)&&e(n)&&da.each(a.data,function(e,a){var i=+t.getRightValue(e);// invalid, hidden and negative values are ignored
isNaN(i)||n.data[a].hidden||0>i||(null===t.min?t.min=i:i<t.min&&(t.min=i),null===t.max?t.max=i:i>t.max&&(t.max=i),0!=i&&(null===t.minNotZero||i<t.minNotZero)&&(t.minNotZero=i))})});// Common base implementation to handle ticks.min, ticks.max
this.handleTickRangeOptions()},handleTickRangeOptions:function handleTickRangeOptions(){var e=this,t=e.options.ticks,a=1,i=10;e.min=Ge(t.min,e.min),e.max=Ge(t.max,e.max),e.min===e.max&&(0!==e.min&&null!==e.min?(e.min=d(10,m(da.log10(e.min))-1),e.max=d(10,m(da.log10(e.max))+1)):(e.min=a,e.max=i)),null===e.min&&(e.min=d(10,m(da.log10(e.max))-1)),null===e.max&&(e.max=0===e.min?i:d(10,m(da.log10(e.min))+1)),null===e.minNotZero&&(0<e.min?e.minNotZero=e.min:1>e.max?e.minNotZero=d(10,m(da.log10(e.max))):e.minNotZero=a)},buildTicks:function buildTicks(){var e=this,t=e.options.ticks,a=!e.isHorizontal(),i={min:Ge(t.min),max:Ge(t.max)},o=e.ticks=Ne(i,e);e.max=da.max(o),e.min=da.min(o),t.reverse?(a=!a,e.start=e.max,e.end=e.min):(e.start=e.min,e.end=e.max),a&&o.reverse()},convertTicksToLabels:function convertTicksToLabels(){this.tickValues=this.ticks.slice(),ki.prototype.convertTicksToLabels.call(this)},// Get the correct tooltip label
getLabelForIndex:function getLabelForIndex(e,t){return+this.getRightValue(this.chart.data.datasets[t].data[e])},getPixelForTick:function getPixelForTick(e){return this.getPixelForValue(this.tickValues[e])},/**
		 * Returns the value of the first tick.
		 * @param {number} value - The minimum not zero value.
		 * @return {number} The first tick value.
		 * @private
		 */_getFirstTickValue:function _getFirstTickValue(e){var t=m(da.log10(e)),a=m(e/d(10,t));return a*d(10,t)},getPixelForValue:function getPixelForValue(e){var t=this,a=t.options.ticks,i=a.reverse,o=da.log10,n=t._getFirstTickValue(t.minNotZero),s=0,l,d,c,h,u;return e=+t.getRightValue(e),i?(c=t.end,h=t.start,u=-1):(c=t.start,h=t.end,u=1),t.isHorizontal()?(l=t.width,d=i?t.right:t.left):(l=t.height,u*=-1,d=i?t.top:t.bottom),e!==c&&(0===c&&(s=Pi(a.fontSize,ra.global.defaultFontSize),l-=s,c=n),0!==e&&(s+=l/(o(h)-o(c))*(o(e)-o(c))),d+=u*s),d},getValueForPixel:function getValueForPixel(e){var t=this,a=t.options.ticks,i=a.reverse,o=da.log10,n=t._getFirstTickValue(t.minNotZero),s,l,c,h;if(i?(l=t.end,c=t.start):(l=t.start,c=t.end),t.isHorizontal()?(s=t.width,h=i?t.right-e:e-t.left):(s=t.height,h=i?e-t.top:t.bottom-e),h!==l){if(0===l){// include zero tick
var u=Pi(a.fontSize,ra.global.defaultFontSize);h-=u,s-=u,l=n}h*=o(c)-o(l),h/=s,h=d(10,o(l)+h)}return h}});Oi._defaults=Ai;var Mi=da.valueOrDefault,Li=da.valueAtIndexOrDefault,Ri=da.options.resolve,Fi={display:!0,// Boolean - Whether to animate scaling the chart from the centre
animate:!0,position:"chartArea",angleLines:{display:!0,color:"rgba(0, 0, 0, 0.1)",lineWidth:1,borderDash:[],borderDashOffset:0},gridLines:{circular:!1},// label settings
ticks:{// Boolean - Show a backdrop to the scale label
showLabelBackdrop:!0,// String - The colour of the label backdrop
backdropColor:"rgba(255,255,255,0.75)",// Number - The backdrop padding above & below the label in pixels
backdropPaddingY:2,// Number - The backdrop padding to the side of the label in pixels
backdropPaddingX:2,callback:bi.formatters.linear},pointLabels:{// Boolean - if true, show point labels
display:!0,// Number - Point label font size in pixels
fontSize:10,// Function - Used to convert point labels
callback:function callback(e){return e}}},Ii=Di.extend({setDimensions:function setDimensions(){var e=this;// Set the unconstrained dimension before label rotation
e.width=e.maxWidth,e.height=e.maxHeight,e.paddingTop=Ze(e.options)/2,e.xCenter=m(e.width/2),e.yCenter=m((e.height-e.paddingTop)/2),e.drawingArea=p(e.height-e.paddingTop,e.width)/2},determineDataLimits:function determineDataLimits(){var e=Number.NEGATIVE_INFINITY,t=this,a=t.chart,i=Mt,o=e;da.each(a.data.datasets,function(e,n){if(a.isDatasetVisible(n)){var s=a.getDatasetMeta(n);da.each(e.data,function(e,a){var n=+t.getRightValue(e);isNaN(n)||s.data[a].hidden||(i=p(n,i),o=c(n,o))})}}),t.min=i===Mt?0:i,t.max=o===e?0:o,t.handleTickRangeOptions()},// Returns the maximum number of ticks based on the scale dimension
_computeTickLimit:function _computeTickLimit(){return f(this.drawingArea/Ze(this.options))},convertTicksToLabels:function convertTicksToLabels(){var e=this;Di.prototype.convertTicksToLabels.call(e),e.pointLabels=e.chart.data.labels.map(e.options.pointLabels.callback,e)},getLabelForIndex:function getLabelForIndex(e,t){return+this.getRightValue(this.chart.data.datasets[t].data[e])},fit:function fit(){var e=this,t=e.options;t.display&&t.pointLabels.display?$e(e):e.setCenterPoint(0,0,0,0)},/**
		 * Set radius reductions and determine new radius and center point
		 * @private
		 */setReductions:function setReductions(e,t,a){var i=this,o=t.l/Lt(a.l),n=c(t.r-i.width,0)/Lt(a.r),s=-t.t/Rt(a.t),l=-c(t.b-(i.height-i.paddingTop),0)/Rt(a.b);o=it(o),n=it(n),s=it(s),l=it(l),i.drawingArea=p(m(e-(o+n)/2),m(e-(s+l)/2)),i.setCenterPoint(o,n,s,l)},setCenterPoint:function setCenterPoint(e,t,a,i){var o=this,n=o.width-t-o.drawingArea,s=e+o.drawingArea,l=a+o.drawingArea,d=o.height-o.paddingTop-i-o.drawingArea;o.xCenter=m((s+n)/2+o.left),o.yCenter=m((l+d)/2+o.top+o.paddingTop)},getIndexAngle:function getIndexAngle(e){var t=2*o/qe(this),a=this.chart.options&&this.chart.options.startAngle?this.chart.options.startAngle:0;// Start from the top instead of right, so remove a quarter of the circle
return e*t+2*(a*o)/360},getDistanceFromCenterForValue:function getDistanceFromCenterForValue(e){var t=this;if(null===e)return 0;// null always in center
// Take into account half font size + the yPadding of the top value
var a=t.drawingArea/(t.max-t.min);return t.options.ticks.reverse?(t.max-e)*a:(e-t.min)*a},getPointPosition:function getPointPosition(e,t){var a=this,i=a.getIndexAngle(e)-o/2;return{x:Rt(i)*t+a.xCenter,y:Lt(i)*t+a.yCenter}},getPointPositionForValue:function getPointPositionForValue(e,t){return this.getPointPosition(e,this.getDistanceFromCenterForValue(t))},getBasePosition:function getBasePosition(){var e=this,t=e.min,a=e.max;return e.getPointPositionForValue(0,e.beginAtZero?0:0>t&&0>a?a:0<t&&0<a?t:0)},draw:function draw(){var e=this,t=e.options,a=t.gridLines,i=t.ticks;if(t.display){var o=e.ctx,n=this.getIndexAngle(0),s=da.options._parseFont(i);(t.angleLines.display||t.pointLabels.display)&&tt(e),da.each(e.ticks,function(t,l){// Don't draw a centre value (if it is minimum)
if(0<l||i.reverse){var d=e.getDistanceFromCenterForValue(e.ticksAsNumbers[l]);// Draw circular lines around the scale
if(a.display&&0!==l&&at(e,a,d,l),i.display){var c=Mi(i.fontColor,ra.global.defaultFontColor);if(o.font=s.string,o.save(),o.translate(e.xCenter,e.yCenter),o.rotate(n),i.showLabelBackdrop){var h=o.measureText(t).width;o.fillStyle=i.backdropColor,o.fillRect(-h/2-i.backdropPaddingX,-d-s.size/2-i.backdropPaddingY,h+2*i.backdropPaddingX,s.size+2*i.backdropPaddingY)}o.textAlign="center",o.textBaseline="middle",o.fillStyle=c,o.fillText(t,0,-d),o.restore()}}})}}});Ii._defaults=Fi;var Wi=da.valueOrDefault,Yi=At||-9007199254740991,zi=Pt||9007199254740991,Vi={millisecond:{common:!0,size:1,steps:[1,2,5,10,20,50,100,250,500]},second:{common:!0,size:1e3,steps:[1,2,5,10,15,30]},minute:{common:!0,size:6e4,steps:[1,2,5,10,15,30]},hour:{common:!0,size:36e5,steps:[1,2,3,6,12]},day:{common:!0,size:864e5,steps:[1,2,5]},week:{common:!1,size:6048e5,steps:[1,2,3,4]},month:{common:!0,size:2628e6,steps:[1,2,3]},quarter:{common:!1,size:7884e6,steps:[1,2,3,4]},year:{common:!0,size:3154e7}},Hi=Object.keys(Vi),Bi=ki.extend({initialize:function initialize(){this.mergeTicksOptions(),ki.prototype.initialize.call(this)},update:function update(){var e=this,t=e.options,a=t.time||(t.time={}),i=e._adapter=new yi._date(t.adapters.date);return a.format&&console.warn("options.time.format is deprecated and replaced by options.time.parser."),da.mergeIf(a.displayFormats,i.formats()),ki.prototype.update.apply(e,arguments)},/**
		 * Allows data to be referenced via 't' attribute
		 */getRightValue:function getRightValue(e){return e&&void 0!==e.t&&(e=e.t),ki.prototype.getRightValue.call(this,e)},determineDataLimits:function determineDataLimits(){var e=this,t=e.chart,a=e._adapter,o=e.options.time,n=o.unit||"day",s=zi,l=Yi,d=[],h=[],u=[],m=t.data.labels||[],f,y,x,_,k,v;// Convert labels to timestamps
for(f=0,x=m.length;f<x;++f)u.push(ct(e,m[f]));// Convert data to timestamps
for(f=0,x=(t.data.datasets||[]).length;f<x;++f)if(!t.isDatasetVisible(f))h[f]=[];else// Let's consider that all data have the same format.
if(k=t.data.datasets[f].data,da.isObject(k[0]))for(h[f]=[],y=0,_=k.length;y<_;++y)v=ct(e,k[y]),d.push(v),h[f][y]=v;else{for(y=0,_=u.length;y<_;++y)d.push(u[y]);h[f]=u.slice(0)}u.length&&(u=nt(u).sort(ot),s=p(s,u[0]),l=c(l,u[u.length-1])),d.length&&(d=nt(d).sort(ot),s=p(s,d[0]),l=c(l,d[d.length-1])),s=ct(e,o.min)||s,l=ct(e,o.max)||l,s=s===zi?+a.startOf(Date.now(),n):s,l=l===Yi?+a.endOf(Date.now(),n)+1:l,e.min=p(s,l),e.max=c(s+1,l),e._horizontal=e.isHorizontal(),e._table=[],e._timestamps={data:d,datasets:h,labels:u}},buildTicks:function buildTicks(){var e=this,t=e.min,a=e.max,o=e.options,n=o.time,s=[],l=[],d,c,h;switch(o.ticks.source){case"data":s=e._timestamps.data;break;case"labels":s=e._timestamps.labels;break;case"auto":default:s=mt(e,t,a,e.getLabelCapacity(t));}// Remove ticks outside the min/max range
for("ticks"===o.bounds&&s.length&&(t=s[0],a=s[s.length-1]),t=ct(e,n.min)||t,a=ct(e,n.max)||a,(d=0,c=s.length);d<c;++d)h=s[d],h>=t&&h<=a&&l.push(h);return e.min=t,e.max=a,e._unit=n.unit||ut(e,l,n.minUnit,e.min,e.max),e._majorUnit=pt(e._unit),e._table=st(e._timestamps.data,t,a,o.distribution),e._offsets=ft(e._table,l,t,a,o),o.ticks.reverse&&l.reverse(),yt(e,l,e._majorUnit)},getLabelForIndex:function getLabelForIndex(e,t){var a=this,i=a._adapter,o=a.chart.data,n=a.options.time,s=o.labels&&e<o.labels.length?o.labels[e]:"",l=o.datasets[t].data[e];return da.isObject(l)&&(s=a.getRightValue(l)),n.tooltipFormat?i.format(dt(a,s),n.tooltipFormat):"string"==typeof s?s:i.format(dt(a,s),n.displayFormats.datetime)},/**
		 * Function to format an individual tick mark
		 * @private
		 */tickFormatFunction:function tickFormatFunction(e,t,a,i){var o=this,n=o._adapter,s=o.options,l=s.time.displayFormats,d=l[o._unit],c=o._majorUnit,h=l[c],u=+n.startOf(e,c),p=s.ticks.major,m=p.enabled&&c&&h&&e===u,f=n.format(e,i?i:m?h:d),y=m?p:s.ticks.minor,x=Wi(y.callback,y.userCallback);return x?x(f,t,a):f},convertTicksToLabels:function convertTicksToLabels(e){var t=[],a,o;for(a=0,o=e.length;a<o;++a)t.push(this.tickFormatFunction(e[a].value,a,e));return t},/**
		 * @private
		 */getPixelForOffset:function getPixelForOffset(e){var t=this,a=t.options.ticks.reverse,i=t._horizontal?t.width:t.height,o=t._horizontal?a?t.right:t.left:a?t.bottom:t.top,n=lt(t._table,"time",e,"pos"),s=i*(t._offsets.start+n)/(t._offsets.start+1+t._offsets.end);return a?o-s:o+s},getPixelForValue:function getPixelForValue(e,t,a){var i=this,o=null;if(void 0!==t&&void 0!==a&&(o=i._timestamps.datasets[a][t]),null===o&&(o=ct(i,e)),null!==o)return i.getPixelForOffset(o)},getPixelForTick:function getPixelForTick(e){var t=this.getTicks();return 0<=e&&e<t.length?this.getPixelForOffset(t[e].value):null},getValueForPixel:function getValueForPixel(e){var t=this,a=t._horizontal?t.width:t.height,i=t._horizontal?t.left:t.top,o=(a?(e-i)/a:0)*(t._offsets.start+1+t._offsets.start)-t._offsets.end,n=lt(t._table,"pos",o,"time");// DEPRECATION, we should return time directly
return t._adapter._create(n)},/**
		 * Crude approximation of what the label width might be
		 * @private
		 */getLabelWidth:function getLabelWidth(e){var t=this,a=t.options.ticks,i=t.ctx.measureText(e).width,o=da.toRadians(a.maxRotation),n=Rt(o),s=Lt(o),l=Wi(a.fontSize,ra.global.defaultFontSize);return i*n+l*s},/**
		 * @private
		 */getLabelCapacity:function getLabelCapacity(e){var t=this,a=t.options.time.displayFormats.millisecond,i=t.tickFormatFunction(e,0,[],a),o=t.getLabelWidth(i),n=t.isHorizontal()?t.width:t.height,s=m(n/o);// pick the longest format (milliseconds) for guestimation
return 0<s?s:1}});// Integer constants are from the ES6 spec.
Bi._defaults={position:"bottom",/**
		 * Data distribution along the scale:
		 * - 'linear': data are spread according to their time (distances can vary),
		 * - 'series': data are spread at the same distance from each other.
		 * @see https://github.com/chartjs/Chart.js/pull/4507
		 * @since 2.7.0
		 */distribution:"linear",/**
		 * Scale boundary strategy (bypassed by min/max time options)
		 * - `data`: make sure data are fully visible, ticks outside are removed
		 * - `ticks`: make sure ticks are fully visible, data outside are truncated
		 * @see https://github.com/chartjs/Chart.js/pull/4556
		 * @since 2.7.0
		 */bounds:"data",adapters:{},time:{parser:!1,// false == a pattern string from https://momentjs.com/docs/#/parsing/string-format/ or a custom callback that converts its argument to a moment
format:!1,// DEPRECATED false == date objects, moment object, callback or a pattern string from https://momentjs.com/docs/#/parsing/string-format/
unit:!1,// false == automatic or override with week, month, year, etc.
round:!1,// none, or override with week, month, year, etc.
displayFormat:!1,// DEPRECATED
isoWeekday:!1,// override week start day - see https://momentjs.com/docs/#/get-set/iso-weekday/
minUnit:"millisecond",displayFormats:{}},ticks:{autoSkip:!1,/**
			 * Ticks generation input values:
			 * - 'auto': generates "optimal" ticks based on scale size and time options.
			 * - 'data': generates ticks from data (including labels from data {t|x|y} objects).
			 * - 'labels': generates ticks from user given `data.labels` values ONLY.
			 * @see https://github.com/chartjs/Chart.js/pull/4507
			 * @since 2.7.0
			 */source:"auto",major:{enabled:!1}}};var Ei={category:vi,linear:Ti,logarithmic:Oi,radialLinear:Ii,time:Bi},ji={datetime:"MMM D, YYYY, h:mm:ss a",millisecond:"h:mm:ss.SSS a",second:"h:mm:ss a",minute:"h:mm a",hour:"hA",day:"MMM D",week:"ll",month:"MMM YYYY",quarter:"[Q]Q - YYYY",year:"YYYY"};yi._date.override("function"==typeof e?{_id:"moment",// DEBUG ONLY
formats:function formats(){return ji},parse:function(t,a){return"string"==typeof t&&"string"==typeof a?t=e(t,a):!(t instanceof e)&&(t=e(t)),t.isValid()?t.valueOf():null},format:function format(t,a){return e(t).format(a)},add:function add(t,a,i){return e(t).add(a,i).valueOf()},diff:function diff(t,a,i){return e.duration(e(t).diff(e(a))).as(i)},startOf:function startOf(t,a,i){return t=e(t),"isoWeek"===a?t.isoWeekday(i).valueOf():t.startOf(a).valueOf()},endOf:function endOf(t,a){return e(t).endOf(a).valueOf()},// DEPRECATIONS
/**
		 * Provided for backward compatibility with scale.getValueForPixel().
		 * @deprecated since version 2.8.0
		 * @todo remove at version 3
		 * @private
		 */_create:function _create(t){return e(t)}}:{}),ra._set("global",{plugins:{filler:{propagate:!0}}});var Ui={dataset:function dataset(e){var t=e.fill,a=e.chart,i=a.getDatasetMeta(t),o=i&&a.isDatasetVisible(t),n=o&&i.dataset._children||[],s=n.length||0;return s?function(e,t){return t<s&&n[t]._view||null}:null},boundary:function(e){var t=e.boundary,a=t?t.x:null,i=t?t.y:null;return function(e){return{x:null===a?e.x:a,y:null===i?e.y:i}}}},Ni=da.noop,Gi=da.valueOrDefault;ra._set("global",{legend:{display:!0,position:"top",fullWidth:!0,reverse:!1,weight:1e3,// a callback that will handle
onClick:function onClick(t,e){var a=e.datasetIndex,i=this.chart,o=i.getDatasetMeta(a);o.hidden=null===o.hidden?!i.data.datasets[a].hidden:null,i.update()},onHover:null,onLeave:null,labels:{boxWidth:40,padding:10,// Generates labels shown in the legend
// Valid properties to return:
// text : text to display
// fillStyle : fill of coloured box
// strokeStyle: stroke of coloured box
// hidden : if this legend item refers to a hidden item
// lineCap : cap style for line
// lineDash
// lineDashOffset :
// lineJoin :
// lineWidth :
generateLabels:function generateLabels(e){var t=e.data;return da.isArray(t.datasets)?t.datasets.map(function(t,a){return{text:t.label,fillStyle:da.isArray(t.backgroundColor)?t.backgroundColor[0]:t.backgroundColor,hidden:!e.isDatasetVisible(a),lineCap:t.borderCapStyle,lineDash:t.borderDash,lineDashOffset:t.borderDashOffset,lineJoin:t.borderJoinStyle,lineWidth:t.borderWidth,strokeStyle:t.borderColor,pointStyle:t.pointStyle,// Below is extra data used for toggling the datasets
datasetIndex:a}},this):[]}}},legendCallback:function legendCallback(e){for(var t=["<ul class=\""+e.id+"-legend\">"],a=0;a<e.data.datasets.length;a++)t.push("<li><span style=\"background-color:"+e.data.datasets[a].backgroundColor+"\"></span>"),e.data.datasets[a].label&&t.push(e.data.datasets[a].label),t.push("</li>");return t.push("</ul>"),t.join("")}});var qi=ha.extend({initialize:function initialize(e){da.extend(this,e),this.legendHitBoxes=[],this._hoveredItem=null,this.doughnutMode=!1},// These methods are ordered by lifecycle. Utilities then follow.
// Any function defined here is inherited by all legend types.
// Any function can be extended by the legend type
beforeUpdate:Ni,update:function update(e,t,a){var i=this;// Update Lifecycle - Probably don't want to ever extend or overwrite this function ;)
return i.beforeUpdate(),i.maxWidth=e,i.maxHeight=t,i.margins=a,i.beforeSetDimensions(),i.setDimensions(),i.afterSetDimensions(),i.beforeBuildLabels(),i.buildLabels(),i.afterBuildLabels(),i.beforeFit(),i.fit(),i.afterFit(),i.afterUpdate(),i.minSize},afterUpdate:Ni,//
beforeSetDimensions:Ni,setDimensions:function setDimensions(){var e=this;// Set the unconstrained dimension before label rotation
e.isHorizontal()?(e.width=e.maxWidth,e.left=0,e.right=e.width):(e.height=e.maxHeight,e.top=0,e.bottom=e.height),e.paddingLeft=0,e.paddingTop=0,e.paddingRight=0,e.paddingBottom=0,e.minSize={width:0,height:0}},afterSetDimensions:Ni,//
beforeBuildLabels:Ni,buildLabels:function buildLabels(){var e=this,t=e.options.labels||{},a=da.callback(t.generateLabels,[e.chart],e)||[];t.filter&&(a=a.filter(function(a){return t.filter(a,e.chart.data)})),e.options.reverse&&a.reverse(),e.legendItems=a},afterBuildLabels:Ni,//
beforeFit:Ni,fit:function fit(){var e=this,t=e.options,a=t.labels,i=t.display,o=e.ctx,n=da.options._parseFont(a),s=n.size,l=e.legendHitBoxes=[],d=e.minSize,h=e.isHorizontal();// Increase sizes here
if(h?(d.width=e.maxWidth,d.height=i?10:0):(d.width=i?10:0,d.height=e.maxHeight),i)if(o.font=n.string,h){// Labels
// Width of each line of legend boxes. Labels wrap onto multiple lines when there are too many to fit on one
var u=e.lineWidths=[0],p=0;o.textAlign="left",o.textBaseline="top",da.each(e.legendItems,function(e,t){var i=Dt(a,s),n=i+s/2+o.measureText(e.text).width;(0===t||u[u.length-1]+n+a.padding>d.width)&&(p+=s+a.padding,u[u.length-(0<t?0:1)]=a.padding),l[t]={left:0,top:0,width:n,height:s},u[u.length-1]+=n+a.padding}),d.height+=p}else{var m=a.padding,f=e.columnWidths=[],y=a.padding,x=0,_=0,k=s+m;da.each(e.legendItems,function(e,t){var i=Dt(a,s),n=i+s/2+o.measureText(e.text).width;0<t&&_+k>d.height-m&&(y+=x+a.padding,f.push(x),x=0,_=0),x=c(x,n),_+=k,l[t]={left:0,top:0,width:n,height:s}}),y+=x,f.push(x),d.width+=y}e.width=d.width,e.height=d.height},afterFit:Ni,// Shared Methods
isHorizontal:function isHorizontal(){return"top"===this.options.position||"bottom"===this.options.position},// Actually draw the legend on the canvas
draw:function draw(){var e=this,t=e.options,a=t.labels,i=ra.global,o=i.defaultColor,n=i.elements.line,s=e.width,l=e.lineWidths;if(t.display){var d=e.ctx,c=Gi(a.fontColor,i.defaultFontColor),h=da.options._parseFont(a),u=h.size,p;d.textAlign="left",d.textBaseline="middle",d.lineWidth=.5,d.strokeStyle=c,d.fillStyle=c,d.font=h.string;var m=Dt(a,u),f=e.legendHitBoxes,_=function(e,a,i){var s=Math.SQRT2;if(!(isNaN(m)||0>=m)){d.save();var l=Gi(i.lineWidth,n.borderWidth);if(d.fillStyle=Gi(i.fillStyle,o),d.lineCap=Gi(i.lineCap,n.borderCapStyle),d.lineDashOffset=Gi(i.lineDashOffset,n.borderDashOffset),d.lineJoin=Gi(i.lineJoin,n.borderJoinStyle),d.lineWidth=l,d.strokeStyle=Gi(i.strokeStyle,o),d.setLineDash&&d.setLineDash(Gi(i.lineDash,n.borderDash)),t.labels&&t.labels.usePointStyle){// Recalculate x and y for drawPoint() because its expecting
// x and y to be center of figure (instead of top left)
da.canvas.drawPoint(d,i.pointStyle,m*s/2,e+m/2,a+u/2)}else 0!==l&&d.strokeRect(e,a,m,u),d.fillRect(e,a,m,u);d.restore()}// Set the ctx for the box
},k=function(e,t,a,i){var o=u/2,n=m+o+e,s=t+o;d.fillText(a.text,n,s),a.hidden&&(d.beginPath(),d.lineWidth=2,d.moveTo(n,s),d.lineTo(n+i,s),d.stroke())},v=e.isHorizontal();p=v?{x:e.left+(s-l[0])/2+a.padding,y:e.top+a.padding,line:0}:{x:e.left+a.padding,y:e.top+a.padding,line:0};var w=u+a.padding;da.each(e.legendItems,function(t,o){var i=d.measureText(t.text).width,n=m+u/2+i,c=p.x,h=p.y;v?0<o&&c+n+a.padding>e.left+e.minSize.width&&(h=p.y+=w,p.line++,c=p.x=e.left+(s-l[p.line])/2+a.padding):0<o&&h+w>e.top+e.minSize.height&&(c=p.x=c+e.columnWidths[p.line]+a.padding,h=p.y=e.top+a.padding,p.line++),_(c,h,t),f[o].left=c,f[o].top=h,k(c,h,t,i),v?p.x+=n+a.padding:p.y+=w})}},/**
		 * @private
		 */_getLegendItemAt:function _getLegendItemAt(e,t){var a=this,o,n,s;if(e>=a.left&&e<=a.right&&t>=a.top&&t<=a.bottom)for(s=a.legendHitBoxes,o=0;o<s.length;++o)if(n=s[o],e>=n.left&&e<=n.left+n.width&&t>=n.top&&t<=n.top+n.height)// Touching an element
return a.legendItems[o];return null},/**
		 * Handle an event
		 * @private
		 * @param {IEvent} event - The event to handle
		 */handleEvent:function handleEvent(t){var e=this,a=e.options,i="mouseup"===t.type?"click":t.type,o;if(!("mousemove"===i)){if("click"!==i)return;if(!a.onClick)return}else if(!a.onHover&&!a.onLeave)return;// Chart event already has relative position in it
o=e._getLegendItemAt(t.x,t.y),"click"===i?o&&a.onClick&&a.onClick.call(e,t.native,o):(a.onLeave&&o!==e._hoveredItem&&(e._hoveredItem&&a.onLeave.call(e,t.native,e._hoveredItem),e._hoveredItem=o),a.onHover&&o&&a.onHover.call(e,t.native,o))}}),Zi=da.noop;ra._set("global",{title:{display:!1,fontStyle:"bold",fullWidth:!0,padding:10,position:"top",text:"",weight:2e3// by default greater than legend (1000) to be above
}});/**
	 * IMPORTANT: this class is exposed publicly as Chart.Legend, backward compatibility required!
	 */var Xi=ha.extend({initialize:function initialize(e){var t=this;da.extend(t,e),t.legendHitBoxes=[]},// These methods are ordered by lifecycle. Utilities then follow.
beforeUpdate:Zi,update:function update(e,t,a){var i=this;// Update Lifecycle - Probably don't want to ever extend or overwrite this function ;)
return i.beforeUpdate(),i.maxWidth=e,i.maxHeight=t,i.margins=a,i.beforeSetDimensions(),i.setDimensions(),i.afterSetDimensions(),i.beforeBuildLabels(),i.buildLabels(),i.afterBuildLabels(),i.beforeFit(),i.fit(),i.afterFit(),i.afterUpdate(),i.minSize},afterUpdate:Zi,//
beforeSetDimensions:Zi,setDimensions:function setDimensions(){var e=this;// Set the unconstrained dimension before label rotation
e.isHorizontal()?(e.width=e.maxWidth,e.left=0,e.right=e.width):(e.height=e.maxHeight,e.top=0,e.bottom=e.height),e.paddingLeft=0,e.paddingTop=0,e.paddingRight=0,e.paddingBottom=0,e.minSize={width:0,height:0}},afterSetDimensions:Zi,//
beforeBuildLabels:Zi,buildLabels:Zi,afterBuildLabels:Zi,//
beforeFit:Zi,fit:function fit(){var e=this,t=e.options,a=t.display,i=e.minSize,o=da.isArray(t.text)?t.text.length:1,n=da.options._parseFont(t),s=a?o*n.lineHeight+2*t.padding:0;e.isHorizontal()?(i.width=e.maxWidth,i.height=s):(i.width=s,i.height=e.maxHeight),e.width=i.width,e.height=i.height},afterFit:Zi,// Shared Methods
isHorizontal:function isHorizontal(){var e=this.options.position;return"top"===e||"bottom"===e},// Actually draw the title block on the canvas
draw:function draw(){var e=this,t=e.ctx,a=e.options;if(a.display){var n=da.options._parseFont(a),s=n.lineHeight,l=s/2+a.padding,d=0,c=e.top,h=e.left,u=e.bottom,p=e.right,m,f,x;t.fillStyle=da.valueOrDefault(a.fontColor,ra.global.defaultFontColor),t.font=n.string,e.isHorizontal()?(f=h+(p-h)/2,x=c+l,m=p-h):(f="left"===a.position?h+l:p-l,x=c+(u-c)/2,m=u-c,d=o*("left"===a.position?-.5:.5)),t.save(),t.translate(f,x),t.rotate(d),t.textAlign="center",t.textBaseline="middle";var _=a.text;if(da.isArray(_))for(var k=0,v=0;v<_.length;++v)t.fillText(_[v],0,k,m),k+=s;else t.fillText(_,0,0,m);t.restore()}}}),Ki={},$i={id:"filler",afterDatasetsUpdate:function afterDatasetsUpdate(e,t){var a=(e.data.datasets||[]).length,o=t.propagate,n=[],s,l,d,c;for(l=0;l<a;++l)s=e.getDatasetMeta(l),d=s.dataset,c=null,d&&d._model&&d instanceof Pa.Line&&(c={visible:e.isDatasetVisible(l),fill:bt(d,l,a),chart:e,el:d}),s.$filler=c,n.push(c);for(l=0;l<a;++l)(c=n[l],!!c)&&(c.fill=_t(n,l,o),c.boundary=xt(c),c.mapper=kt(c))},beforeDatasetDraw:function beforeDatasetDraw(e,t){var a=t.meta.$filler;if(a){var i=e.ctx,o=a.el,n=o._view,s=o._children||[],l=a.mapper,d=n.backgroundColor||ra.global.defaultColor;l&&d&&s.length&&(da.canvas.clipArea(i,e.chartArea),St(i,s,l,n,d,o._loop),da.canvas.unclipArea(i))}}},Ji={id:"legend",/**
		 * Backward compatibility: since 2.1.5, the legend is registered as a plugin, making
		 * Chart.Legend obsolete. To avoid a breaking change, we export the Legend as part of
		 * the plugin, which one will be re-exposed in the chart.js file.
		 * https://github.com/chartjs/Chart.js/pull/2640
		 * @private
		 */_element:qi,beforeInit:function beforeInit(e){var t=e.options.legend;t&&Ct(e,t)},beforeUpdate:function beforeUpdate(e){var t=e.options.legend,a=e.legend;t?(da.mergeIf(t,ra.global.legend),a?(Xa.configure(e,a,t),a.options=t):Ct(e,t)):a&&(Xa.removeBox(e,a),delete e.legend)},afterEvent:function afterEvent(t,a){var e=t.legend;e&&e.handleEvent(a)}},Qi={id:"title",/**
		 * Backward compatibility: since 2.1.5, the title is registered as a plugin, making
		 * Chart.Title obsolete. To avoid a breaking change, we export the Title as part of
		 * the plugin, which one will be re-exposed in the chart.js file.
		 * https://github.com/chartjs/Chart.js/pull/2640
		 * @private
		 */_element:Xi,beforeInit:function beforeInit(e){var t=e.options.title;t&&Tt(e,t)},beforeUpdate:function beforeUpdate(e){var t=e.options.title,a=e.titleBlock;t?(da.mergeIf(t,ra.global.title),a?(Xa.configure(e,a,t),a.options=t):Tt(e,t)):a&&(Xa.removeBox(e,a),delete e.titleBlock)}};// Load to register built-in adapters (as side effects)
// Loading built-in plugins
for(var eo in Ki.filler=$i,Ki.legend=Ji,Ki.title=Qi,mi.helpers=da,fi(),mi._adapters=yi,mi.Animation=ua,mi.animationService=pa,mi.controllers=qa,mi.DatasetController=ba,mi.defaults=ra,mi.Element=ha,mi.elements=Pa,mi.Interaction=Za,mi.layouts=Xa,mi.platform=si,mi.plugins=ri,mi.Scale=ki,mi.scaleService=li,mi.Ticks=bi,mi.Tooltip=gi,mi.helpers.each(Ei,function(e,t){mi.scaleService.registerScaleType(t,e,e._defaults)}),Ki)Ki.hasOwnProperty(eo)&&mi.plugins.register(Ki[eo]);mi.platform.initialize();return"undefined"!=typeof window&&(window.Chart=mi),mi.Chart=mi,mi.Legend=Ki.legend._element,mi.Title=Ki.title._element,mi.pluginService=mi.plugins,mi.PluginBase=mi.Element.extend({}),mi.canvasHelpers=mi.helpers.canvas,mi.layoutService=mi.layouts,mi.LinearScaleBase=Di,mi.helpers.each(["Bar","Bubble","Doughnut","Line","PolarArea","Radar","Scatter"],function(e){mi[e]=function(t,a){return new mi(t,mi.helpers.merge(a||{},{type:e.charAt(0).toLowerCase()+e.slice(1)}))}}),mi})});/// <reference path="index.d.ts" />
(function(e){e.ChartCtx&&e.ChartCtx.define&&(console.log("registered"),e.ChartCtx.define("com.oneweb.chartjs",function(){function e(e){return s[e]||{elements:{line:{tension:0,borderWidth:3}}}}function t(e,t,a){void 0===a&&(a=.8);var i=["hsla(156, 44%, 75%, "+a+")","hsla(359, 59%, 75%, "+a+")","rgba(255, 99, 132, "+a+")","rgba(255, 159, 64, "+a+")","rgba(255, 205, 86, "+a+")","rgba(75, 192, 192, "+a+")","rgba(54, 162, 235, "+a+")","rgba(153, 102, 255, "+a+")","rgba(121, 103, 147, "+a+")","rgba(189, 223, 107, "+a+")","rgba(153, 102, 255, "+a+")","rgba(121, 103, 147, "+a+")","rgba(189, 223, 107, "+a+")","rgba(181, 203, 187, "+a+")"],o=i[t];return["line","bar","radar","area","horizontalBar"].includes(e)?o:[i][t]}/**
	             * Convert PGDChart Axis API to ChartJS Axis API.
	             * example:
	             * ```json
	             * { "display": true,"label":"Hello, World","color": "red","lineWidth": 5,"dashWidth": 3,"dashOffset": 30 }
	             * ```
	             * @param {ChartAPI.Axis} data
	             */function a(e,t,a){if("object"===_typeof(e)){var i={};return"boolean"==typeof e.display&&Object.assign(i,{display:e.display}),"string"==typeof e.label&&Object.assign(i,{scaleLabel:{display:!!e.label,labelString:e.label}}),"string"!=typeof e.color&&isNaN(e.dashWidth)&&isNaN(e.dashOffset)&&isNaN(e.lineWidth)&&["radar","pie","doughnut","polarArea"].includes(t)||Object.assign(i,{gridLines:{borderDash:[e.dashWidth||0,isNaN(e.dashOffset)?e.dashWidth||0:e.dashOffset],lineWidth:"number"==typeof e.lineWidth?e.lineWidth:1,color:"string"==typeof e.color?e.color:"rgba(0, 0, 0, 0.1)",display:!0,drawBorder:!0,drawOnChartArea:!0,drawTicks:!0,offsetGridLines:0<=a.indexOf("x"),tickMarkLength:10}}),i}}function i(e){var a=e.type,i=e.colors,o=e.columnsColor,n=e.maxColor,s=e.index,l=e.border;return o instanceof Array&&o.length>=s?o[s]:o&&"string"==typeof o&&3<o.length?o:i instanceof Array?["pie","doughnut","polarArea"].includes(a)?i:i[s]:"string"==typeof i?i:t(a,s,l?1:.8)}function n(){return{bar:["line","area"],line:["area"],area:["line"],radar:!1,pie:!1,doughnut:!1,halfDoughnut:!1,polarArea:!1,barStacked:!1,horizontalBar:!1,horizontalBarStacked:!1}}var s={bar:{scales:{yAxes:[{ticks:{beginAtZero:!0}}]},elements:{line:{tension:0,borderWidth:1}}},line:{},doughnut:{},radar:{},pie:{},polarArea:{},bubble:{}};return{id:"com.oneweb.chartjs",name:"Chart.Js",supportTypes:n(),getInspector:function getInspector(){return{}},toDataset:function toDataset(e){var t=this;this._dataTable=e;var a=this._dataTable.rows,o=this._dataTable.columns,s=this._dataTable.options,l=this._dataTable.colors;this._labels=a.map(function(e){return e[0]});var d=a.map(function(e){return e.slice(1)});return this._defaultBg="line"===this._type?"transparent":null,this._datasets=o.slice(1).map(function(e,a){var o=i({type:t._type,colors:t._colors,columnsColor:l,maxColor:d.length,index:a,border:!1}),c=i({type:t._type,colors:t._colors,columnsColor:l,maxColor:d.length,index:a,border:!0}),h={label:e,backgroundColor:o,fill:!!t._fillArea,borderColor:c,data:d.map(function(e){return e[a]})};if(s){var u=t._fillArea?"area":t._type,p=n()[u];p&&s.forEach(function(t){if(t.col===e){var a=t.type;if(p.includes(a)){var i="area"===t.type;"area"===t.type&&(a="line"),Object.assign(h,{type:a,fill:i})}}})}return h}),{labels:this._labels,datasets:this._datasets}},update:function update(e){if(this._chartjs){if(e){var t=this.toDataset(e);this._chartjs.data!==t&&(this._chartjs.data=t)}this._chartjs.update()}},updateConfig:function updateConfig(e){e&&e.colors?this._colors=e.colors:this._chartjs&&Object.assign(this._chartjs.config,e)},axis:function axis(e,t){"object"!==_typeof(e)||("object"===_typeof(e.x)&&this._chartjs&&this._chartjs.config&&Object.assign(this._chartjs.config.options.scales.xAxes[0],a(e.x,t,"x")),"object"===_typeof(e.y)&&this._chartjs&&this._chartjs.config&&Object.assign(this._chartjs.config.options.scales.yAxes[0],a(e.y,t,"y")))},changeTitle:function changeTitle(e){"object"===_typeof(e)&&this._chartjs&&(e.display=!!e.text,Object.assign(this._chartjs.config.options.title,e),this._chartjs.update())},resize:function resize(){this._chartjs&&this._chartjs.resize()},destroy:function destroy(){this._chartjs&&this._chartjs.destroy()},render:function render(t,a){if(this._dataTable=a.dataTable,this._options=a.options,this._type=a.type,this._fillArea="area"===a.type,"area"===a.type&&(this._type="line"),"barStacked"===a.type||"horizontalBarStacked"===a.type){this._type="barStacked"===a.type?"bar":"horizontalBar";var i=[{stacked:!0}],n=[{stacked:!0}];a.options.scales?a.options.scales&&(a.options.scales.xAxes?a.options.scales.xAxes&&Object.assign(a.options.scales.xAxes[0],{stacked:!0}):Object.assign(a.options.scales,{xAxes:i}),a.options.scales.yAxes?a.options.scales.yAxes&&Object.assign(a.options.scales.yAxes[0],{stacked:!0}):Object.assign(a.options.scales,{yAxes:n})):Object.assign(a.options,{scales:{xAxes:i,yAxes:n}})}return"halfDoughnut"===a.type&&(this._type="doughnut",Object.assign(a.options,{rotation:1*o,circumference:1*o})),this.toDataset(this._dataTable),this._chartjs=new x(t.Canvas,{type:this._type,data:{labels:this._labels,datasets:this._datasets},options:Object.assign({},e(this._type),a.options)}),this._config=this._chartjs.config,this}}}))})(window)})();
//# sourceMappingURL=index.js.map
