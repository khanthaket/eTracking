/**
HeatMap CoffeeScript

The MIT License (MIT)

Copyright (c) 2015 Muyiwa Olurin (Anthony)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the 'Software'), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED 'AS IS', WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Ref [1]
http://stackoverflow.com/questions/5623838/rgb-to-hex-and-hex-to-rgb
 */
function avaHeatMap(objectName) {
  // (function() {
  "use strict";
  let _average,
    _colorScheme,
    _componentToHex,
    _heatmap,
    _max,
    _min,
    _mode,
    _rgbtoHex,
    _sort;
  let _selectMode = "color";
  let _selectColor = "c0";
  let _data = {};
  let _dataObject = {};
  let _imageBase64 = "";
  let _objectName = objectName;

  _componentToHex = function (color) {
    var hex;
    hex = color.toString(16);
    if (hex.length === 1) {
      return "0" + hex;
    } else {
      return hex;
    }
  };

  _rgbtoHex = function (r, g, b) {
    return "#" + _componentToHex(r) + _componentToHex(g) + _componentToHex(b);
  };

  _max = function (array) {
    return Math.max.apply(Math, array);
  };

  _min = function (array) {
    return Math.min.apply(Math, array);
  };

  _average = function (array) {
    var average, i, summation;
    summation = 0;
    i = 0;
    while (i < array.length) {
      summation += parseFloat(array[i]);
      i++;
    }
    average = summation / array.length;
    return Math.round(average);
  };

  _sort = function (array) {
    return array.sort();
  };

  _mode = function (array) {
    var counter, max, mode;
    counter = {};
    mode = [];
    max = 0;
    array = array.sort();
    return array[Math.round(array.length / 2)];
  };

  _colorScheme = function (scheme) {
    var firstColor, secondColor, thirdColor;
    firstColor = void 0;
    secondColor = void 0;
    thirdColor = void 0;
    firstColor = [];
    secondColor = [];
    thirdColor = [];
    switch (scheme) {
      case "GYR":
        firstColor = [243, 81, 88];
        secondColor = [254, 233, 144];
        thirdColor = [84, 180, 104];
        break;
      case "RYG":
        firstColor = [84, 180, 104];
        secondColor = [254, 233, 144];
        thirdColor = [243, 81, 88];
        break;
      case "GWR":
        firstColor = [243, 81, 88];
        secondColor = [256, 256, 256];
        thirdColor = [84, 180, 104];
        break;
      default:
        firstColor = [243, 81, 88];
        secondColor = [254, 233, 144];
        thirdColor = [84, 180, 104];
    }
    return {
      firstColor: firstColor,
      secondColor: secondColor,
      thirdColor: thirdColor
    };
  };

  this.setSelectedMode = function (mode) {
    _selectMode = mode;
    if (mode == "color") {
      let x1 = document.getElementsByClassName("btn score c4")[1];
      x1.disabled = false;
      let x2 = document.getElementsByClassName("btn score c3")[1];
      x2.disabled = false;
      let x3 = document.getElementsByClassName("btn score c2")[1];
      x3.disabled = false;
      let x4 = document.getElementsByClassName("btn score c1")[1];
      x4.disabled = false;
    }
  };

  this.initialHeatmap = function (divname, title, xaxis, yaxis, refName) {
    _dataObject[refName] = {
      xtitle: xaxis,
      ytitle: yaxis,
      title: title,
      risk: {
        11: { value: 0, label: [], color: "c0", line: "" },
        12: { value: 0, label: [], color: "c0", line: "" },
        13: { value: 0, label: [], color: "c0", line: "" },
        14: { value: 0, label: [], color: "c0", line: "" },
        15: { value: 0, label: [], color: "c0", line: "" },

        21: { value: 0, label: [], color: "c0", line: "" },
        22: { value: 0, label: [], color: "c0", line: "" },
        23: { value: 0, label: [], color: "c0", line: "" },
        24: { value: 0, label: [], color: "c0", line: "" },
        25: { value: 0, label: [], color: "c0", line: "" },

        31: { value: 0, label: [], color: "c0", line: "" },
        32: { value: 0, label: [], color: "c0", line: "" },
        33: { value: 0, label: [], color: "c0", line: "" },
        34: { value: 0, label: [], color: "c0", line: "" },
        35: { value: 0, label: [], color: "c0", line: "" },

        41: { value: 0, label: [], color: "c0", line: "" },
        42: { value: 0, label: [], color: "c0", line: "" },
        43: { value: 0, label: [], color: "c0", line: "" },
        44: { value: 0, label: [], color: "c0", line: "" },
        45: { value: 0, label: [], color: "c0", line: "" },

        51: { value: 0, label: [], color: "c0", line: "" },
        52: { value: 0, label: [], color: "c0", line: "" },
        53: { value: 0, label: [], color: "c0", line: "" },
        54: { value: 0, label: [], color: "c0", line: "" },
        55: { value: 0, label: [], color: "c0", line: "" }
      }
    };

    let initDiv = $("#" + divname);
    initDiv.append(
      "<table class='table table-striped' style='table-layout:fixed;' id='table-" +
        divname +
        "'>" +
        "    <tr>" +
        "      <td id='" +
        divname +
        "-y-title' class='y-axis-hm-chart' colspan='1' rowspan='8'><span style='-webkit-transform: rotate(90deg);-webkit-transform-origin: left top;-moz-transform: rotate(90deg);-moz-transform-origin: left top;-ms-transform: rotate(90deg);-ms-transform-origin: left top;-o-transform: rotate(90deg);-o-transform-origin: left top;transform: rotate(271deg);transform-origin: left top;position: absolute;white-space: nowrap;'>" +
        yaxis +
        "</span></td>" +
        "      <td class='no-score'></td>" +
        "      <td id='" +
        divname +
        "-title' class='title-hm-chart no-score' colspan='5'><span>" +
        title +
        "<span></td>" +
        "      <td class='y-axis-hm-chart-end'></td>" +
        "    </tr>" +
        "    <tr>" +
        "      <td class='no-score'>5</td>" +
        "      <td id='" +
        divname +
        "-51' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-51' class='hide_label'>0</span><span id='" +
        divname +
        "-label-51' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-52' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-52' class='hide_label'>0</span><span id='" +
        divname +
        "-label-52' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-53' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-53' class='hide_label'>0</span><span id='" +
        divname +
        "-label-53' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-54' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-54' class='hide_label'>0</span><span id='" +
        divname +
        "-label-54' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-55' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-55' class='hide_label'>0</span><span id='" +
        divname +
        "-label-55' class='tooltip-text'>0</span></div></td>" +
        "    </tr>" +
        "    <tr>" +
        "      <td class='no-score'>4</td>" +
        "      <td id='" +
        divname +
        "-41' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-41' class='hide_label'>0</span><span id='" +
        divname +
        "-label-41' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-42' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-42' class='hide_label'>0</span><span id='" +
        divname +
        "-label-42' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-43' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-43' class='hide_label'>0</span><span id='" +
        divname +
        "-label-43' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-44' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-44' class='hide_label'>0</span><span id='" +
        divname +
        "-label-44' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-45' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-45' class='hide_label'>0</span><span id='" +
        divname +
        "-label-45' class='tooltip-text'>0</span></div></td>" +
        "    </tr>" +
        "    <tr>" +
        "      <td class='no-score'>3</td>" +
        "      <td id='" +
        divname +
        "-31' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-31' class='hide_label'>0</span><span id='" +
        divname +
        "-label-31' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-32' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-32' class='hide_label'>0</span><span id='" +
        divname +
        "-label-32' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-33' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-33' class='hide_label'>0</span><span id='" +
        divname +
        "-label-33' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-34' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-34' class='hide_label'>0</span><span id='" +
        divname +
        "-label-34' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-35' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-35' class='hide_label'>0</span><span id='" +
        divname +
        "-label-35' class='tooltip-text'>0</span></div></td>" +
        "    </tr>" +
        "    <tr>" +
        "      <td class='no-score'>2</td>" +
        "      <td id='" +
        divname +
        "-21' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-21' class='hide_label'>0</span><span id='" +
        divname +
        "-label-21' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-22' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-22' class='hide_label'>0</span><span id='" +
        divname +
        "-label-22' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-23' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-23' class='hide_label'>0</span><span id='" +
        divname +
        "-label-23' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-24' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-24' class='hide_label'>0</span><span id='" +
        divname +
        "-label-24' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-25' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-25' class='hide_label'>0</span><span id='" +
        divname +
        "-label-25' class='tooltip-text'>0</span></div></td>" +
        "    </tr>" +
        "    <tr>" +
        "      <td class='no-score'>1</td>" +
        "      <td id='" +
        divname +
        "-11' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-11' class='hide_label'>0</span><span id='" +
        divname +
        "-label-11' class='tooltip-text'>0</span></div><span id='acceptable_x2' class='endline-text-x'style='display: none;'>Acceptable Line</span><span id='acceptable_y2' class='endline-text-y'style='display: none;'>Acceptable Line</span></td>" +
        "      <td id='" +
        divname +
        "-12' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-12' class='hide_label'>0</span><span id='" +
        divname +
        "-label-12' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-13' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-13' class='hide_label'>0</span><span id='" +
        divname +
        "-label-13' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-14' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-14' class='hide_label'>0</span><span id='" +
        divname +
        "-label-14' class='tooltip-text'>0</span></div></td>" +
        "      <td id='" +
        divname +
        "-15' class='score c0'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-15' class='hide_label'>0</span><span id='" +
        divname +
        "-label-15' class='tooltip-text'>0</span></div></td>" +
        "    </tr>" +
        "    <tr>" +
        "      <td class='no-score'></td>" +
        "      <td class='no-score'>1</td>" +
        "      <td class='no-score'>2</td>" +
        "      <td class='no-score'>3</td>" +
        "      <td class='no-score'>4</td>" +
        "      <td class='no-score'>5</td>" +
        "    </tr>" +
        "    <tr>" +
        "      <td id='" +
        divname +
        "-x-title' class='x-axis-hm-chart no-score' colspan='6'><span>" +
        xaxis +
        "</span></td>" +
        "    </tr>" +
        "</table>"
    );

    const node3 = document.getElementById("acceptable_y2");
    node3.innerText = "Acceptable\nLine";

    const node4 = document.getElementById("acceptable_x2");
    node4.innerText = "Acceptable\nLine";
    $("#acceptable_y2").hide();
    $("#acceptable_x2").hide();
  };

  this.initialHeatmapEdit = function (divname, title, xaxis, yaxis, refName) {
    _data = {
      xtitle: xaxis,
      ytitle: yaxis,
      title: title,
      risk: {
        11: { value: 0, label: [], color: "c0", line: "" },
        12: { value: 0, label: [], color: "c0", line: "" },
        13: { value: 0, label: [], color: "c0", line: "" },
        14: { value: 0, label: [], color: "c0", line: "" },
        15: { value: 0, label: [], color: "c0", line: "" },

        21: { value: 0, label: [], color: "c0", line: "" },
        22: { value: 0, label: [], color: "c0", line: "" },
        23: { value: 0, label: [], color: "c0", line: "" },
        24: { value: 0, label: [], color: "c0", line: "" },
        25: { value: 0, label: [], color: "c0", line: "" },

        31: { value: 0, label: [], color: "c0", line: "" },
        32: { value: 0, label: [], color: "c0", line: "" },
        33: { value: 0, label: [], color: "c0", line: "" },
        34: { value: 0, label: [], color: "c0", line: "" },
        35: { value: 0, label: [], color: "c0", line: "" },

        41: { value: 0, label: [], color: "c0", line: "" },
        42: { value: 0, label: [], color: "c0", line: "" },
        43: { value: 0, label: [], color: "c0", line: "" },
        44: { value: 0, label: [], color: "c0", line: "" },
        45: { value: 0, label: [], color: "c0", line: "" },

        51: { value: 0, label: [], color: "c0", line: "" },
        52: { value: 0, label: [], color: "c0", line: "" },
        53: { value: 0, label: [], color: "c0", line: "" },
        54: { value: 0, label: [], color: "c0", line: "" },
        55: { value: 0, label: [], color: "c0", line: "" }
      }
    };

    _dataObject[refName] = _data;
    console.log(
      "..................................................................."
    );
    console.log(
      "..................................................................."
    );
    console.log(_data);
    console.log(refName);
    console.log(_dataObject[refName]);
    console.log(
      "..................................................................."
    );
    console.log(
      "..................................................................."
    );

    let initDiv = $("#" + divname);
    initDiv.append(
      "<table>" +
        "<tr>" +
        "<td><table class='table table-striped' style='table-layout:fixed;' id='table-id'>" +
        "<tr>" +
        "<td class='y-axis-hm-chart' colspan='1'  rowspan='8'><span style='-webkit-transform: rotate(90deg);-webkit-transform-origin: left top;-moz-transform: rotate(90deg);-moz-transform-origin: left top;-ms-transform: rotate(90deg);-ms-transform-origin: left top;-o-transform: rotate(90deg);-o-transform-origin: left top;transform: rotate(271deg);transform-origin: left top;position: absolute;white-space: nowrap;'>" +
        yaxis +
        "</span></td>" +
        "<td class='no-score'></td>" +
        "<td class='title-hm-chart no-score' colspan='5'>" +
        title +
        "</td>" +
        "<td class='y-axis-hm-chart-end'></td>" +
        "</tr>" +
        "<tr>" +
        "<td class='no-score'>5</td>" +
        "<td id='" +
        divname +
        "-edit-51' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-51' class='hide_label'>0</span><span id='" +
        divname +
        "-label-51' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-52' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-5' class='hide_label'>0</span><span id='" +
        divname +
        "-label-52' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-53' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-53' class='hide_label'>0</span><span id='" +
        divname +
        "-label-53' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-54' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-54' class='hide_label'>0</span><span id='" +
        divname +
        "-label-54' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-55' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-55' class='hide_label'>0</span><span id='" +
        divname +
        "-label-55' class='tooltip-text'>0</span></div></td>" +
        "</tr>" +
        "<tr>" +
        "<td class='no-score'>4</td>" +
        "<td id='" +
        divname +
        "-edit-41' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-41' class='hide_label'>0</span><span id='" +
        divname +
        "-label-41' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-42' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-42' class='hide_label'>0</span><span id='" +
        divname +
        "-label-42' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-43' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-43' class='hide_label'>0</span><span id='" +
        divname +
        "-label-43' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-44' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-44' class='hide_label'>0</span><span id='" +
        divname +
        "-label-44' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-45' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-45' class='hide_label'>0</span><span id='" +
        divname +
        "-label-45' class='tooltip-text'>0</span></div></td>" +
        "</tr>" +
        "<tr>" +
        "<td class='no-score'>3</td>" +
        "<td id='" +
        divname +
        "-edit-31' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-31' class='hide_label'>0</span><span id='" +
        divname +
        "-label-31' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-32' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-32' class='hide_label'>0</span><span id='" +
        divname +
        "-label-32' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-33' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-33' class='hide_label'>0</span><span id='" +
        divname +
        "-label-33' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-34' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-34' class='hide_label'>0</span><span id='" +
        divname +
        "-label-34' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-35' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-35' class='hide_label'>0</span><span id='" +
        divname +
        "-label-35' class='tooltip-text'>0</span></div></td>" +
        "</tr>" +
        "<tr>" +
        "<td class='no-score'>2</td>" +
        "<td id='" +
        divname +
        "-edit-21' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-21' class='hide_label'>0</span><span id='" +
        divname +
        "-label-21' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-22' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-22' class='hide_label'>0</span><span id='" +
        divname +
        "-label-22' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-23' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-23' class='hide_label'>0</span><span id='" +
        divname +
        "-label-23' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-24' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-24' class='hide_label'>0</span><span id='" +
        divname +
        "-label-24' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-25' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-25' class='hide_label'>0</span><span id='" +
        divname +
        "-label-25' class='tooltip-text'>0</span></div></td>" +
        "</tr>" +
        "<tr>" +
        "<td class='no-score'>1</td>" +
        "<td id='" +
        divname +
        "-edit-11' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-11' class='hide_label'>0</span><span id='" +
        divname +
        "-label-11' class='tooltip-text'>0</span></div><span id='acceptable_x' class='endline-text-x'style='display: none;'>Acceptable Line</span><span id='acceptable_y' class='endline-text-y'style='display: none;'>Acceptable Line</span></td>" +
        "<td id='" +
        divname +
        "-edit-12' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-12' class='hide_label'>0</span><span id='" +
        divname +
        "-label-12' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-13' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-13' class='hide_label'>0</span><span id='" +
        divname +
        "-label-13' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-14' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-14' class='hide_label'>0</span><span id='" +
        divname +
        "-label-14' class='tooltip-text'>0</span></div></td>" +
        "<td id='" +
        divname +
        "-edit-15' class='score c0' onclick='" +
        _objectName +
        ".setColortoBox(this);'><div class='hover-text show_label'><span id='" +
        divname +
        "-value-15' class='hide_label'>0</span><span id='" +
        divname +
        "-label-15' class='tooltip-text'>0</span></div></td>" +
        "</tr>" +
        "<tr><td class='no-score'></td><td class='no-score'>1</td><td class='no-score'>2</td><td class='no-score'>3</td><td class='no-score'>4</td><td class='no-score'>5</td></tr>" +
        " <tr><td class='x-axis-hm-chart no-score' colspan='6'>" +
        xaxis +
        "</td></tr>" +
        "</table>" +
        "</td>" +
        "<td>" +
        /*"<table style='margin-left: 40px;'>"+
      "<tr><td class='score c0 icon_heatmap_fillcolor' onclick=\"setSelectedMode(\'line\')\"><span class='show_label icon_heatmap_fillcolor'><svg preserveAspectRatio='xMidYMid meet' version='1.0' viewBox='0 0 256.000000 256.000000' width='24px' height='24px' xmlns='http://www.w3.org/2000/svg'><g fill='#D1CDCC' stroke='none' transform='translate(0.000000,256.000000) scale(0.100000,-0.100000)'><path d='M2016 2465 c-22 -8 -53 -24 -70 -36 -35 -25 -175 -171 -345 -359 -320 -352 -690 -719 -1088 -1078 l-190 -170 -41 -105 c-66 -169 -203 -587 -200 -610 2 -13 11 -23 24 -25 21 -3 316 96 559 188 162 62 138 42 400 335 319 356 648 680 1090 1071 283 252 325 307 325 428 -1 68 -31 115 -156 237 -91 89 -128 119 -159 128 -53 14 -101 13 -149 -4z m117 -159 c46 -19 173 -154 181 -193 4 -17 2 -50 -4 -72 -12 -47 -56 -90 -420 -422 -390 -355 -503 -467 -1021 -1009 l-187 -195 -78 -29 c-44 -16 -84 -31 -91 -33 -6 -3 -14 6 -18 18 -11 32 -81 105 -116 119 -36 15 -35 23 12 135 28 67 38 79 251 280 351 332 706 689 954 960 331 362 392 423 439 440 51 18 59 18 98 1z'/></g></svg></span></td></tr>"+
      "<tr><td class='score c0 icon_heatmap_fillcolor' onclick=\"setSelectedMode(\'color\')\"><span class='show_label icon_heatmap_fillcolor'><svg class='icon_heatmap_fillcolor' fill='#D1CDCC' width='24px' height='24px' viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'><title>Fill Color</title><path class='icon_heatmap_fillcolor' d='M419.1,337.45a3.94,3.94,0,0,0-6.1,0c-10.5,12.4-45,46.55-45,77.66,0,27,21.5,48.89,48,48.89h0c26.5,0,48-22,48-48.89C464,384,429.7,349.85,419.1,337.45Z' style='fill:none;stroke:#D1CDCC;stroke-miterlimit:10;stroke-width:32px'/><path class='icon_heatmap_fillcolor' d='M387,287.9,155.61,58.36a36,36,0,0,0-51,0l-5.15,5.15a36,36,0,0,0,0,51l52.89,52.89,57-57L56.33,263.2a28,28,0,0,0,.3,40l131.2,126a28.05,28.05,0,0,0,38.9-.1c37.8-36.6,118.3-114.5,126.7-122.9,5.8-5.8,18.2-7.1,28.7-7.1h.3A6.53,6.53,0,0,0,387,287.9Z' style='fill:none;stroke:#D1CDCC;stroke-miterlimit:10;stroke-width:32px'/></svg></span></td></tr>"+
      "<tr><td class='score c4' onclick=\"setSelectedColor(\'c4\');\"><span class='hide_label'>0</span></td></tr>"+
      "<tr><td class='score c3' onclick=\"setSelectedColor(\'c3\');\"><span class='hide_label'>0</span></td></tr>"+
      "<tr><td class='score c2' onclick=\"setSelectedColor(\'c2\');\"><span class='hide_label'>0</span></td></tr>"+
      "<tr><td class='score c1' onclick=\"setSelectedColor(\'c1\');\"><span class='show_label'></span></td></tr>"+
      "<tr><td class='score c0' onclick=\"setSelectedColor(\'c0\');\"><span class='show_label'><svg class='icon_heatmap_delete' fill='#D1CDCC' xmlns='http://www.w3.org/2000/svg'  viewBox='0 0 24 24' width='24px' height='24px'><title>Clear Color</title><path d='M 10 2 L 9 3 L 4 3 L 4 5 L 5 5 L 5 20 C 5 20.522222 5.1913289 21.05461 5.5683594 21.431641 C 5.9453899 21.808671 6.4777778 22 7 22 L 17 22 C 17.522222 22 18.05461 21.808671 18.431641 21.431641 C 18.808671 21.05461 19 20.522222 19 20 L 19 5 L 20 5 L 20 3 L 15 3 L 14 2 L 10 2 z M 7 5 L 17 5 L 17 20 L 7 20 L 7 5 z M 9 7 L 9 18 L 11 18 L 11 7 L 9 7 z M 13 7 L 13 18 L 15 18 L 15 7 L 13 7 z'/></svg></span></td></tr>"+
      "</table>"+*/
        "</td>" +
        "</tr>" +
        "</table>"
    );

    let initDivColor = $("#set-" + divname);
    initDivColor.append(
      "<div class='tool-color'>" +
        "<button class='btn score c0 icon_heatmap_fillcolor' onclick=\"" +
        _objectName +
        ".setSelectedMode('line')\"><span class='show_label icon_heatmap_fillcolor'><svg preserveAspectRatio='xMidYMid meet' version='1.0' viewBox='0 0 256.000000 256.000000' width='24px' height='24px' xmlns='http://www.w3.org/2000/svg'><g fill='#D1CDCC' stroke='none' transform='translate(0.000000,256.000000) scale(0.100000,-0.100000)'><path d='M2016 2465 c-22 -8 -53 -24 -70 -36 -35 -25 -175 -171 -345 -359 -320 -352 -690 -719 -1088 -1078 l-190 -170 -41 -105 c-66 -169 -203 -587 -200 -610 2 -13 11 -23 24 -25 21 -3 316 96 559 188 162 62 138 42 400 335 319 356 648 680 1090 1071 283 252 325 307 325 428 -1 68 -31 115 -156 237 -91 89 -128 119 -159 128 -53 14 -101 13 -149 -4z m117 -159 c46 -19 173 -154 181 -193 4 -17 2 -50 -4 -72 -12 -47 -56 -90 -420 -422 -390 -355 -503 -467 -1021 -1009 l-187 -195 -78 -29 c-44 -16 -84 -31 -91 -33 -6 -3 -14 6 -18 18 -11 32 -81 105 -116 119 -36 15 -35 23 12 135 28 67 38 79 251 280 351 332 706 689 954 960 331 362 392 423 439 440 51 18 59 18 98 1z'/></g></svg></span></button>" +
        "<button class='btn score c0 icon_heatmap_fillcolor' onclick=\"" +
        _objectName +
        ".setSelectedMode('color')\"><span class='show_label icon_heatmap_fillcolor'><svg class='icon_heatmap_fillcolor' fill='#D1CDCC' width='24px' height='24px' viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'><title>Fill Color</title><path class='icon_heatmap_fillcolor' d='M419.1,337.45a3.94,3.94,0,0,0-6.1,0c-10.5,12.4-45,46.55-45,77.66,0,27,21.5,48.89,48,48.89h0c26.5,0,48-22,48-48.89C464,384,429.7,349.85,419.1,337.45Z' style='fill:none;stroke:#D1CDCC;stroke-miterlimit:10;stroke-width:32px'/><path class='icon_heatmap_fillcolor' d='M387,287.9,155.61,58.36a36,36,0,0,0-51,0l-5.15,5.15a36,36,0,0,0,0,51l52.89,52.89,57-57L56.33,263.2a28,28,0,0,0,.3,40l131.2,126a28.05,28.05,0,0,0,38.9-.1c37.8-36.6,118.3-114.5,126.7-122.9,5.8-5.8,18.2-7.1,28.7-7.1h.3A6.53,6.53,0,0,0,387,287.9Z' style='fill:none;stroke:#D1CDCC;stroke-miterlimit:10;stroke-width:32px'/></svg></span></button>" +
        "</div>" +
        "<div class='tool-color-select'>" +
        "<button class='btn score c4' onclick=\"" +
        _objectName +
        ".setSelectedColor('c4');\"></button>" +
        "<button class='btn score c3' onclick=\"" +
        _objectName +
        ".setSelectedColor('c3');\"></button>" +
        "<button class='btn score c2' onclick=\"" +
        _objectName +
        ".setSelectedColor('c2');\"></button>" +
        "<button class='btn score c1' onclick=\"" +
        _objectName +
        ".setSelectedColor('c1');\"></button>" +
        "</div>" +
        "<div class='tool-delete'>" +
        "<button class='btn score c0' onclick=\"" +
        _objectName +
        ".setSelectedColor('c0');\"><span class='show_label'><svg class='icon_heatmap_delete' fill='#D1CDCC' xmlns='http://www.w3.org/2000/svg'  viewBox='0 0 24 24' width='24px' height='24px'><title>Clear Color</title><path d='M 10 2 L 9 3 L 4 3 L 4 5 L 5 5 L 5 20 C 5 20.522222 5.1913289 21.05461 5.5683594 21.431641 C 5.9453899 21.808671 6.4777778 22 7 22 L 17 22 C 17.522222 22 18.05461 21.808671 18.431641 21.431641 C 18.808671 21.05461 19 20.522222 19 20 L 19 5 L 20 5 L 20 3 L 15 3 L 14 2 L 10 2 z M 7 5 L 17 5 L 17 20 L 7 20 L 7 5 z M 9 7 L 9 18 L 11 18 L 11 7 L 9 7 z M 13 7 L 13 18 L 15 18 L 15 7 L 13 7 z'/></svg></span></button>" +
        "</div>"
    );
    const node = document.getElementById("acceptable_y");
    node.innerText = "Acceptable\nLine";

    const node2 = document.getElementById("acceptable_x");
    node2.innerText = "Acceptable\nLine";
    $("#acceptable_y").hide();
    $("#acceptable_x").hide();
  };

  // this.initialHeatmapEdit = function(divname, title, xaxis, yaxis){

  //   _data = {
  //     "xtitle":xaxis,
  //     "ytitle":yaxis,
  //     "title":title,
  //     "risk":
  //     {
  //       "11" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "12" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "13" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "14" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "15" :  {"value":0, "label":[], "color":"c0", "line":"" },

  //       "21" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "22" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "23" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "24" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "25" :  {"value":0, "label":[], "color":"c0", "line":"" },

  //       "31" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "32" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "33" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "34" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "35" :  {"value":0, "label":[], "color":"c0", "line":"" },

  //       "41" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "42" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "43" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "44" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "45" :  {"value":0, "label":[], "color":"c0", "line":"" },

  //       "51" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "52" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "53" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "54" :  {"value":0, "label":[], "color":"c0", "line":"" },
  //       "55" :  {"value":0, "label":[], "color":"c0", "line":"" }
  //     }
  //   };

  //   let initDiv = $('#' + divname);
  //   initDiv.append(
  //     "<table>"+
  //     "<tr>"+
  //     "<td><table class='table table-striped' style='table-layout:fixed;' id='table-id'>"+
  //     "<tr>"+
  //     "<td class='y-axis-hm-chart' colspan='1'  rowspan='8'><span style='-webkit-transform: rotate(90deg);-webkit-transform-origin: left top;-moz-transform: rotate(90deg);-moz-transform-origin: left top;-ms-transform: rotate(90deg);-ms-transform-origin: left top;-o-transform: rotate(90deg);-o-transform-origin: left top;transform: rotate(271deg);transform-origin: left top;position: absolute;white-space: nowrap;'>"+yaxis+"</span></td>"+
  //   "<td class='no-score'></td>"+
  //     "<td class='title-hm-chart no-score' colspan='5'>"+title+"</td>"+
  //   "<td class='y-axis-hm-chart-end'></td>"+
  //     "</tr>"+
  //     "<tr>"+
  //     "<td class='no-score'>5</td>"+
  //     "<td id='"+divname+"-edit-51' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-52' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-53' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-54' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-55' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "</tr>"+
  //     "<tr>"+
  //     "<td class='no-score'>4</td>"+
  //     "<td id='"+divname+"-edit-41' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-42' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-43' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-44' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     " <td id='"+divname+"-edit-45' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "</tr>"+
  //     "<tr>"+
  //     "<td class='no-score'>3</td>"+
  //     "<td id='"+divname+"-edit-31' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-32' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-33' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-34' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-35' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "</tr>"+
  //     "<tr>"+
  //     "<td class='no-score'>2</td>"+
  //     "<td id='"+divname+"-edit-21' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-22' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-23' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-24' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-25' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "</tr>"+
  //     "<tr>"+
  //     "<td class='no-score'>1</td>"+
  //     "<td id='"+divname+"-edit-11' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-12' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-13' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-14' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "<td id='"+divname+"-edit-15' class='score c0' onclick='"+_objectName+".setColortoBox(this);'><span class='hide_label'>0</span></td>"+
  //     "</tr>"+
  //     "<tr><td class='no-score'></td><td class='no-score'>1</td><td class='no-score'>2</td><td class='no-score'>3</td><td class='no-score'>4</td><td class='no-score'>5</td></tr>"+
  //     " <tr><td class='x-axis-hm-chart no-score' colspan='6'>"+xaxis+"</td></tr>"+
  //     "</table>"+
  //     "</td>"+
  //     "<td>"+
  //     /*"<table style='margin-left: 40px;'>"+
  //     "<tr><td class='score c0 icon_heatmap_fillcolor' onclick=\"setSelectedMode(\'line\')\"><span class='show_label icon_heatmap_fillcolor'><svg preserveAspectRatio='xMidYMid meet' version='1.0' viewBox='0 0 256.000000 256.000000' width='24px' height='24px' xmlns='http://www.w3.org/2000/svg'><g fill='#D1CDCC' stroke='none' transform='translate(0.000000,256.000000) scale(0.100000,-0.100000)'><path d='M2016 2465 c-22 -8 -53 -24 -70 -36 -35 -25 -175 -171 -345 -359 -320 -352 -690 -719 -1088 -1078 l-190 -170 -41 -105 c-66 -169 -203 -587 -200 -610 2 -13 11 -23 24 -25 21 -3 316 96 559 188 162 62 138 42 400 335 319 356 648 680 1090 1071 283 252 325 307 325 428 -1 68 -31 115 -156 237 -91 89 -128 119 -159 128 -53 14 -101 13 -149 -4z m117 -159 c46 -19 173 -154 181 -193 4 -17 2 -50 -4 -72 -12 -47 -56 -90 -420 -422 -390 -355 -503 -467 -1021 -1009 l-187 -195 -78 -29 c-44 -16 -84 -31 -91 -33 -6 -3 -14 6 -18 18 -11 32 -81 105 -116 119 -36 15 -35 23 12 135 28 67 38 79 251 280 351 332 706 689 954 960 331 362 392 423 439 440 51 18 59 18 98 1z'/></g></svg></span></td></tr>"+
  //     "<tr><td class='score c0 icon_heatmap_fillcolor' onclick=\"setSelectedMode(\'color\')\"><span class='show_label icon_heatmap_fillcolor'><svg class='icon_heatmap_fillcolor' fill='#D1CDCC' width='24px' height='24px' viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'><title>Fill Color</title><path class='icon_heatmap_fillcolor' d='M419.1,337.45a3.94,3.94,0,0,0-6.1,0c-10.5,12.4-45,46.55-45,77.66,0,27,21.5,48.89,48,48.89h0c26.5,0,48-22,48-48.89C464,384,429.7,349.85,419.1,337.45Z' style='fill:none;stroke:#D1CDCC;stroke-miterlimit:10;stroke-width:32px'/><path class='icon_heatmap_fillcolor' d='M387,287.9,155.61,58.36a36,36,0,0,0-51,0l-5.15,5.15a36,36,0,0,0,0,51l52.89,52.89,57-57L56.33,263.2a28,28,0,0,0,.3,40l131.2,126a28.05,28.05,0,0,0,38.9-.1c37.8-36.6,118.3-114.5,126.7-122.9,5.8-5.8,18.2-7.1,28.7-7.1h.3A6.53,6.53,0,0,0,387,287.9Z' style='fill:none;stroke:#D1CDCC;stroke-miterlimit:10;stroke-width:32px'/></svg></span></td></tr>"+
  //     "<tr><td class='score c4' onclick=\"setSelectedColor(\'c4\');\"><span class='hide_label'>0</span></td></tr>"+
  //     "<tr><td class='score c3' onclick=\"setSelectedColor(\'c3\');\"><span class='hide_label'>0</span></td></tr>"+
  //     "<tr><td class='score c2' onclick=\"setSelectedColor(\'c2\');\"><span class='hide_label'>0</span></td></tr>"+
  //     "<tr><td class='score c1' onclick=\"setSelectedColor(\'c1\');\"><span class='show_label'></span></td></tr>"+
  //     "<tr><td class='score c0' onclick=\"setSelectedColor(\'c0\');\"><span class='show_label'><svg class='icon_heatmap_delete' fill='#D1CDCC' xmlns='http://www.w3.org/2000/svg'  viewBox='0 0 24 24' width='24px' height='24px'><title>Clear Color</title><path d='M 10 2 L 9 3 L 4 3 L 4 5 L 5 5 L 5 20 C 5 20.522222 5.1913289 21.05461 5.5683594 21.431641 C 5.9453899 21.808671 6.4777778 22 7 22 L 17 22 C 17.522222 22 18.05461 21.808671 18.431641 21.431641 C 18.808671 21.05461 19 20.522222 19 20 L 19 5 L 20 5 L 20 3 L 15 3 L 14 2 L 10 2 z M 7 5 L 17 5 L 17 20 L 7 20 L 7 5 z M 9 7 L 9 18 L 11 18 L 11 7 L 9 7 z M 13 7 L 13 18 L 15 18 L 15 7 L 13 7 z'/></svg></span></td></tr>"+
  //     "</table>"+*/
  //     "</td>"+
  //     "</tr>"+
  //     "</table>"
  //   );

  //   let initDivColor = $('#set-' + divname);
  //     initDivColor.append(
  //     "<div class='tool-color'>"+
  //     "<button class='btn score c0 icon_heatmap_fillcolor' onclick=\""+_objectName+".setSelectedMode(\'line\')\"><span class='show_label icon_heatmap_fillcolor'><svg preserveAspectRatio='xMidYMid meet' version='1.0' viewBox='0 0 256.000000 256.000000' width='24px' height='24px' xmlns='http://www.w3.org/2000/svg'><g fill='#D1CDCC' stroke='none' transform='translate(0.000000,256.000000) scale(0.100000,-0.100000)'><path d='M2016 2465 c-22 -8 -53 -24 -70 -36 -35 -25 -175 -171 -345 -359 -320 -352 -690 -719 -1088 -1078 l-190 -170 -41 -105 c-66 -169 -203 -587 -200 -610 2 -13 11 -23 24 -25 21 -3 316 96 559 188 162 62 138 42 400 335 319 356 648 680 1090 1071 283 252 325 307 325 428 -1 68 -31 115 -156 237 -91 89 -128 119 -159 128 -53 14 -101 13 -149 -4z m117 -159 c46 -19 173 -154 181 -193 4 -17 2 -50 -4 -72 -12 -47 -56 -90 -420 -422 -390 -355 -503 -467 -1021 -1009 l-187 -195 -78 -29 c-44 -16 -84 -31 -91 -33 -6 -3 -14 6 -18 18 -11 32 -81 105 -116 119 -36 15 -35 23 12 135 28 67 38 79 251 280 351 332 706 689 954 960 331 362 392 423 439 440 51 18 59 18 98 1z'/></g></svg></span></button>"+
  //     "<button class='btn score c0 icon_heatmap_fillcolor' onclick=\""+_objectName+".setSelectedMode(\'color\')\"><span class='show_label icon_heatmap_fillcolor'><svg class='icon_heatmap_fillcolor' fill='#D1CDCC' width='24px' height='24px' viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'><title>Fill Color</title><path class='icon_heatmap_fillcolor' d='M419.1,337.45a3.94,3.94,0,0,0-6.1,0c-10.5,12.4-45,46.55-45,77.66,0,27,21.5,48.89,48,48.89h0c26.5,0,48-22,48-48.89C464,384,429.7,349.85,419.1,337.45Z' style='fill:none;stroke:#D1CDCC;stroke-miterlimit:10;stroke-width:32px'/><path class='icon_heatmap_fillcolor' d='M387,287.9,155.61,58.36a36,36,0,0,0-51,0l-5.15,5.15a36,36,0,0,0,0,51l52.89,52.89,57-57L56.33,263.2a28,28,0,0,0,.3,40l131.2,126a28.05,28.05,0,0,0,38.9-.1c37.8-36.6,118.3-114.5,126.7-122.9,5.8-5.8,18.2-7.1,28.7-7.1h.3A6.53,6.53,0,0,0,387,287.9Z' style='fill:none;stroke:#D1CDCC;stroke-miterlimit:10;stroke-width:32px'/></svg></span></button>"+
  //     "</div>"+
  //     "<div class='tool-color-select'>"+
  //     "<button class='btn score c4' onclick=\""+_objectName+".setSelectedColor(\'c4\');\"></button>"+
  //     "<button class='btn score c3' onclick=\""+_objectName+".setSelectedColor(\'c3\');\"></button>"+
  //     "<button class='btn score c2' onclick=\""+_objectName+".setSelectedColor(\'c2\');\"></button>"+
  //     "<button class='btn score c1' onclick=\""+_objectName+".setSelectedColor(\'c1\');\"></button>"+
  //     "</div>"+
  //     "<div class='tool-delete'>"+
  //     "<button class='btn score c0' onclick=\""+_objectName+".setSelectedColor(\'c0\');\"><span class='show_label'><svg class='icon_heatmap_delete' fill='#D1CDCC' xmlns='http://www.w3.org/2000/svg'  viewBox='0 0 24 24' width='24px' height='24px'><title>Clear Color</title><path d='M 10 2 L 9 3 L 4 3 L 4 5 L 5 5 L 5 20 C 5 20.522222 5.1913289 21.05461 5.5683594 21.431641 C 5.9453899 21.808671 6.4777778 22 7 22 L 17 22 C 17.522222 22 18.05461 21.808671 18.431641 21.431641 C 18.808671 21.05461 19 20.522222 19 20 L 19 5 L 20 5 L 20 3 L 15 3 L 14 2 L 10 2 z M 7 5 L 17 5 L 17 20 L 7 20 L 7 5 z M 9 7 L 9 18 L 11 18 L 11 7 L 9 7 z M 13 7 L 13 18 L 15 18 L 15 7 L 13 7 z'/></svg></span></button>"+
  //     "</div>"
  //   )
  // }

  this.getData = function () {
    return _data;
  };
  this.getData = function (refName) {
    return _dataObject[refName];
  };

  this.getImageBase64 = async function (divname) {
    await html2canvas(document.querySelector("#" + divname)).then((canvas) => {
      document.body.appendChild(canvas);
      _imageBase64 = canvas.toDataURL("pdf");
      // console.log(divname+'>>_imageBase64: '+_imageBase64);
    });
    return _imageBase64;
  };

  this.setLabelArray = function (index, arrLabel) {
    _data.risk[index].label = arrLabel;
    _data.risk[index].value = arrLabel.length;
  };
  this.setLabelArray = function (index, arrLabel, refName) {
    _dataObject[refName].risk[index].label = arrLabel;
    _dataObject[refName].risk[index].value = arrLabel.length;
  };
  this.setColortoBox = function (ele, refName) {
    let id = ele.id;
    if (_selectMode == "color") {
      $("#" + id)
        .removeClass("c4 c3 c2 c1 c0")
        .addClass(_selectColor);
      _dataObject[refName].risk[id.slice(-2)].color = _selectColor;
      console.log("element id : " + id.slice(-2));
    } else {
      if ($("#" + id).hasClass("line-top")) {
        _dataObject[refName].risk[id.slice(-2)].line = "line-right";
        $("#" + id)
          .removeClass("line-top")
          .addClass("line-right");
      } else if ($("#" + id).hasClass("line-right")) {
        _dataObject[refName].risk[id.slice(-2)].line = "line-button";
        $("#" + id)
          .removeClass("line-right")
          .addClass("line-button");
      } else if ($("#" + id).hasClass("line-button")) {
        _dataObject[refName].risk[id.slice(-2)].line = "line-left";
        $("#" + id)
          .removeClass("line-button")
          .addClass("line-left");
      } else if ($("#" + id).hasClass("line-left")) {
        _dataObject[refName].risk[id.slice(-2)].line = "";
        $("#" + id).removeClass("line-left");
      } else {
        $("#" + id)
          .removeClass("line-top line-right line-bottom line-left ")
          .addClass("line-top");
        _dataObject[refName].risk[id.slice(-2)].line = "line-top";
      }
    }
  };
  this.setColortoBox = function (ele) {
    let id = ele.id;
    if (_selectMode == "color") {
      $("#" + id)
        .removeClass("c4 c3 c2 c1 c0")
        .addClass(_selectColor);
      _data.risk[id.slice(-2)].color = _selectColor;
      console.log("element id : " + id.slice(-2));
    } else {
      if ($("#" + id).hasClass("line-top")) {
        _data.risk[id.slice(-2)].line = "line-right";
        $("#" + id)
          .removeClass("line-top")
          .addClass("line-right");
      } else if ($("#" + id).hasClass("line-right")) {
        _data.risk[id.slice(-2)].line = "line-button";
        $("#" + id)
          .removeClass("line-right")
          .addClass("line-button");
      } else if ($("#" + id).hasClass("line-button")) {
        _data.risk[id.slice(-2)].line = "line-left";
        $("#" + id)
          .removeClass("line-button")
          .addClass("line-left");
      } else if ($("#" + id).hasClass("line-left")) {
        _data.risk[id.slice(-2)].line = "";
        $("#" + id).removeClass("line-left");
      } else {
        $("#" + id)
          .removeClass("line-top line-right line-bottom line-left ")
          .addClass("line-top");
        _data.risk[id.slice(-2)].line = "line-top";
      }
    }
    _dataObject["xxxx"] = _data;

    var height = document.getElementById("heatmap-edit-1-edit-11").clientHeight;
    var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;

    if ($("#heatmap-edit-1-edit-51").hasClass("line-top")) {
      let y = height - (height * 6 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": -width - 20 });
    } else if ($("#heatmap-edit-1-edit-41").hasClass("line-top")) {
      let y = height - (height * 5 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": -width - 20 });
    } else if ($("#heatmap-edit-1-edit-31").hasClass("line-top")) {
      let y = height - (height * 4 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": -width - 20 });
    } else if ($("#heatmap-edit-1-edit-21").hasClass("line-top")) {
      let y = height - (height * 3 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": -width - 20 });
    } else if ($("#heatmap-edit-1-edit-11").hasClass("line-top")) {
      let y = height - (height * 2 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": -width - 20 });
    } else if ($("#heatmap-edit-1-edit-51").hasClass("line-button")) {
      let y = height - (height * 5 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": -width - 20 });
    } else if ($("#heatmap-edit-1-edit-41").hasClass("line-button")) {
      let y = height - (height * 4 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": -width - 20 });
    } else if ($("#heatmap-edit-1-edit-31").hasClass("line-button")) {
      let y = height - (height * 3 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": -width - 20 });
    } else if ($("#heatmap-edit-1-edit-21").hasClass("line-button")) {
      let y = height - (height * 2 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": -width - 20 });
    } else if ($("#heatmap-edit-1-edit-11").hasClass("line-button")) {
      let y = height - (height * 1 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": -width - 20 });
    } else if ($("#heatmap-edit-1-edit-55").hasClass("line-left")) {
      let y = height - (height * 7 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": width * 4 - 100 });
    } else if ($("#heatmap-edit-1-edit-54").hasClass("line-left")) {
      let y = height - (height * 7 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": width * 3 - 100 });
    } else if ($("#heatmap-edit-1-edit-53").hasClass("line-left")) {
      let y = height - (height * 7 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": width * 2 - 100 });
    } else if ($("#heatmap-edit-1-edit-52").hasClass("line-left")) {
      let y = height - (height * 7 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": width * 1 - 100 });
    } else if ($("#heatmap-edit-1-edit-51").hasClass("line-left")) {
      let y = height - (height * 7 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": width * 0 - 100 });
    } else if ($("#heatmap-edit-1-edit-55").hasClass("line-right")) {
      let y = height - (height * 7 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": width * 5 - 100 });
    } else if ($("#heatmap-edit-1-edit-54").hasClass("line-right")) {
      let y = height - (height * 7 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": width * 4 - 100 });
    } else if ($("#heatmap-edit-1-edit-53").hasClass("line-right")) {
      let y = height - (height * 7 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": width * 3 - 100 });
    } else if ($("#heatmap-edit-1-edit-52").hasClass("line-right")) {
      let y = height - (height * 7 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": width * 2 - 100 });
    } else if ($("#heatmap-edit-1-edit-51").hasClass("line-right")) {
      let y = height - (height * 7 - 5);
      y += "px";
      $(".endline-text-y").css({ "margin-top": y });
      $("#acceptable_y").show();
      $("#acceptable_y2").hide();
      var width = document.getElementById("heatmap-edit-1-edit-11").clientWidth;
      $(".endline-text-y").css({ "margin-left": width * 1 - 100 });
    } else {
      $("#acceptable_y").hide();
    }

    if ($("#heatmap-edit-1-edit-15").hasClass("line-left")) {
      let y = -width + width * 4;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": height / 2 });
    } else if ($("#heatmap-edit-1-edit-14").hasClass("line-left")) {
      let y = -width + width * 3;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": height / 2 });
    } else if ($("#heatmap-edit-1-edit-13").hasClass("line-left")) {
      let y = -width + width * 2;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": height / 2 });
    } else if ($("#heatmap-edit-1-edit-12").hasClass("line-left")) {
      let y = -width + width * 1;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": height / 2 });
    } else if ($("#heatmap-edit-1-edit-11").hasClass("line-left")) {
      let y = -width + width * 0;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": height / 2 });
    } else if ($("#heatmap-edit-1-edit-15").hasClass("line-right")) {
      let y = -width + width * 5;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": height / 2 });
    } else if ($("#heatmap-edit-1-edit-14").hasClass("line-right")) {
      let y = -width + width * 4;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": height / 2 });
    } else if ($("#heatmap-edit-1-edit-13").hasClass("line-right")) {
      let y = -width + width * 3;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": height / 2 });
    } else if ($("#heatmap-edit-1-edit-12").hasClass("line-right")) {
      let y = -width + width * 2;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": height / 2 });
    } else if ($("#heatmap-edit-1-edit-11").hasClass("line-right")) {
      let y = -width + width * 1;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": height / 2 });
    } else if ($("#heatmap-edit-1-edit-55").hasClass("line-top")) {
      let y = width * 4 + 20;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": -height * 5 + 20 });
    } else if ($("#heatmap-edit-1-edit-45").hasClass("line-top")) {
      let y = width * 4 + 20;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": -height * 4 + 20 });
    } else if ($("#heatmap-edit-1-edit-35").hasClass("line-top")) {
      let y = width * 4 + 20;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": -height * 3 + 20 });
    } else if ($("#heatmap-edit-1-edit-25").hasClass("line-top")) {
      let y = width * 4 + 20;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": -height * 2 + 20 });
    } else if ($("#heatmap-edit-1-edit-15").hasClass("line-top")) {
      let y = width * 4 + 20;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": -height * 1 + 20 });
    } else if ($("#heatmap-edit-1-edit-55").hasClass("line-button")) {
      let y = width * 4 + 20;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": -height * 5 + 20 });
    } else if ($("#heatmap-edit-1-edit-45").hasClass("line-button")) {
      let y = width * 4 + 20;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": -height * 4 + 20 });
    } else if ($("#heatmap-edit-1-edit-35").hasClass("line-button")) {
      let y = width * 4 + 20;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": -height * 3 + 20 });
    } else if ($("#heatmap-edit-1-edit-25").hasClass("line-button")) {
      let y = width * 4 + 20;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": -height * 2 + 20 });
    } else if ($("#heatmap-edit-1-edit-15").hasClass("line-button")) {
      let y = width * 4 + 20;
      y += "px";
      $(".endline-text-x").css({ "margin-left": y });
      $("#acceptable_x").show();
      $("#acceptable_x2").hide();
      $(".endline-text-x").css({ "margin-top": -height * 1 + 20 });
    } else {
      $("#acceptable_x").hide();
    }
  };

  this.setSelectedColor = function (sColor) {
    _selectMode = "color";
    _selectColor = sColor;
  };

  this.editColorHeatmap = function (divname, data, refName) {
    _data = data;
    _dataObject[refName] = data;
    let tblHeatmap = $("#table-" + divname);
    for (let i = 1; i <= 5; i++) {
      for (let ii = 1; ii <= 5; ii++) {
        //console.log('>>>>>'+data.risk[''+i+ii].color);
        $("#" + divname + "-edit-" + i + ii)
          .removeClass("c4 c3 c2 c1 c0")
          .addClass(data.risk["" + i + ii].color);
        $("#" + divname + "-edit-" + i + ii)
          .removeClass("line-top line-right line-bottom line-left")
          .addClass(data.risk["" + i + ii].line);
        //Assign value
        //if(data.risk[''+i+ii].value>0){
        //  $( '#'+divname+'-value-'+i+ii ).removeClass( "show_label" ).addClass( 'hide_label' );
        //}

        if (data.risk["" + i + ii].value > 0) {
          $("#" + divname + "-value-" + i + ii)
            .removeClass("hide_label")
            .addClass("show_label");
          $("#" + divname + "-value-" + i + ii).text(
            data.risk["" + i + ii].value
          );

          $("#" + divname + "-label-" + i + ii).removeClass("show_label");
          $("#" + divname + "-label-" + i + ii).text(
            data.risk["" + i + ii].label
          );
        } else {
          $("#" + divname + "-value-" + i + ii)
            .removeClass("show_label")
            .addClass("hide_label");
          $("#" + divname + "-value-" + i + ii).text(
            data.risk["" + i + ii].value
          );

          $("#" + divname + "-label-" + i + ii).removeClass("show_label");
          $("#" + divname + "-label-" + i + ii).text(
            data.risk["" + i + ii].label
          );
        }
        //Assign
        //Assign
        // $( '#'+divname+'-'+i+ii ).find('span').text(data.risk[''+i+ii].labal);
      }
    }
    $("#" + divname + "-y-title")
      .find("span")
      .text(data.ytitle);
    $("#" + divname + "-x-title")
      .find("span")
      .text(data.xtitle);
    $("#" + divname + "-title")
      .find("span")
      .text(data.title);
  };
  /*this.editColorHeatmap = function(divname, data){
    let tblHeatmap = $('#table-' + divname);
    console.log('>>>>>'+data.risk['11'].color);
    for(let i=1;i<=5;i++){
      for(let ii=1;ii<=5;ii++){
        console.log('>>>>>'+data.risk[''+i+ii].color);
        $( '#'+divname+'-'+i+ii ).removeClass( "c4 c3 c2 c1 c0" ).addClass( data.risk[''+i+ii].color );
        $( '#'+divname+'-'+i+ii ).removeClass( "line-top line-right line-bottom line-left" ).addClass( data.risk[''+i+ii].line );
        //Assign value
        if(data.risk[''+i+ii].value>0){
          $( '#'+divname+'-value-'+i+ii ).removeClass( "show_label" ).addClass( 'hide_label' );
        }
        //Assign 
        // $( '#'+divname+'-'+i+ii ).find('span').text(data.risk[''+i+ii].labal);
      }
    }
    $( '#'+divname+'-y-title' ).find('span').text(data.ytitle);
    $( '#'+divname+'-x-title' ).find('span').text(data.xtitle);
    $( '#'+divname+'-title' ).find('span').text(data.title);
    
    
  }*/

  this.ColorHeatmap = function (divname, data, refName) {
    _dataObject[refName] = data;
    let tblHeatmap = $("#table-" + divname);
    //console.log('>>>>>'+data.risk['11'].color);
    for (let i = 1; i <= 5; i++) {
      for (let ii = 1; ii <= 5; ii++) {
        //console.log('>>>>>'+data.risk[''+i+ii].color);
        $("#" + divname + "-" + i + ii)
          .removeClass("c4 c3 c2 c1 c0")
          .addClass(data.risk["" + i + ii].color);
        $("#" + divname + "-" + i + ii)
          .removeClass("line-button line-left")
          .addClass(data.risk["" + i + ii].line);
        //Assign value
        if (data.risk["" + i + ii].value > 0) {
          $("#" + divname + "-value-" + i + ii)
            .removeClass("hide_label")
            .addClass("show_label");
          $("#" + divname + "-value-" + i + ii).text(
            data.risk["" + i + ii].value
          );

          $("#" + divname + "-label-" + i + ii).removeClass("show_label");
          $("#" + divname + "-label-" + i + ii).text(
            data.risk["" + i + ii].label
          );
        } else {
          $("#" + divname + "-value-" + i + ii)
            .removeClass("show_label")
            .addClass("hide_label");
          $("#" + divname + "-value-" + i + ii).text(
            data.risk["" + i + ii].value
          );

          $("#" + divname + "-label-" + i + ii).removeClass("show_label");
          $("#" + divname + "-label-" + i + ii).text(
            data.risk["" + i + ii].label
          );
        }
        //Assign
        // $( '#'+divname+'-'+i+ii ).find('span').text(data.risk[''+i+ii].labal);
      }
    }
    $("#" + divname + "-y-title")
      .find("span")
      .text(data.ytitle);
    $("#" + divname + "-x-title")
      .find("span")
      .text(data.xtitle);
    $("#" + divname + "-title")
      .find("span")
      .text(data.title);
  };

  this.ColorScale = function (tablename, classname) {
    var changeSelect, scheme;
    scheme = "";
    changeSelect = $("select#color-scale-select");
    changeSelect.change(function () {
      scheme = $("#color-scale-select option:selected").val();
      _heatmap(tablename, classname, scheme);
      return true;
    });
    return _heatmap(tablename, classname, scheme);
  };

  _heatmap = function (tablename, classname, scheme) {
    var ab,
      ag,
      ar,
      ave,
      getColorScheme,
      max,
      min,
      mod,
      n,
      piaArray,
      xb,
      xg,
      xr,
      yb,
      yg,
      yr;
    console.log("HeatMap Started ... ");
    piaArray = $("table#" + tablename + " tbody td." + classname)
      .map(function () {
        return parseFloat($(this).text());
      })
      .get();
    max = _max(piaArray);
    ave = _average(piaArray);
    min = _min(piaArray);
    mod = _mode(piaArray);
    getColorScheme = _colorScheme(scheme);
    xr = getColorScheme.firstColor[0];
    xg = getColorScheme.firstColor[1];
    xb = getColorScheme.firstColor[2];
    ar = getColorScheme.secondColor[0];
    ag = getColorScheme.secondColor[1];
    ab = getColorScheme.secondColor[2];
    yr = getColorScheme.thirdColor[0];
    yg = getColorScheme.thirdColor[1];
    yb = getColorScheme.thirdColor[2];
    n = 100;
    return $("table#" + tablename + " tbody td." + classname).each(function () {
      var blue, clr, green, pos, red, value;
      value = parseFloat($(this).find("span").text());
      console.log("values:" + value);
      // value = parseFloat($(this).text());
      if (value >= 75) {
        clr = _rgbtoHex(102, 204, 0);
        $(this).css({
          backgroundColor: clr
        });
        return;
      }

      if (value >= 50) {
        clr = _rgbtoHex(255, 255, 51);
        $(this).css({
          backgroundColor: clr
        });
        return;
      }

      if (value >= 25) {
        clr = _rgbtoHex(255, 153, 51);
        $(this).css({
          backgroundColor: clr
        });
        return;
      }

      if (value < 25) {
        clr = _rgbtoHex(255, 0, 0);
        $(this).css({
          backgroundColor: clr
        });
        return;
      }

      // if (value < mod) {
      //   pos = parseInt((Math.round(((value - min) / (mod - min)) * 100)).toFixed(0));
      //   red = parseInt((xr + ((pos * (ar - xr)) / (n - 1))).toFixed(0));
      //   green = parseInt((xg + ((pos * (ag - xg)) / (n - 1))).toFixed(0));
      //   blue = parseInt((xb + ((pos * (ab - xb)) / (n - 1))).toFixed(0));
      //   clr = _rgbtoHex(red, green, blue);
      //   $(this).css({
      //     backgroundColor: clr
      //   });
      // }
      // if (value === mod) {
      //   red = ar;
      //   green = ag;
      //   blue = ab;
      //   clr = _rgbtoHex(red, green, blue);
      //   $(this).css({
      //     backgroundColor: clr
      //   });
      // }
      // if (value > mod) {
      //   pos = parseInt((Math.round(((value - mod) / (max - mod)) * 100)).toFixed(0));
      //   red = parseInt((ar + ((pos * (yr - ar)) / (n - 1))).toFixed(0));
      //   green = parseInt((ag + ((pos * (yg - ag)) / (n - 1))).toFixed(0));
      //   blue = parseInt((ab + ((pos * (yb - ab)) / (n - 1))).toFixed(0));
      //   clr = _rgbtoHex(red, green, blue);
      //   return $(this).css({
      //     backgroundColor: clr
      //   });
      // }
    });
  };

  return this;
}
// }).call(this);
