sap.ui.define(["sap/ui/core/format/NumberFormat"], function (t) {
  "use strict";
  return {
    currencyValue: function (r) {
      var i = {
        minIntegerDigits: 1,
        maxIntegerDigits: 7,
        minFractionDigits: 2,
        maxFractionDigits: 2,
      };
      var n = t.getFloatInstance(i);
      if (!r) {
        return "";
      }
      return n.format(r);
    },
  };
});
