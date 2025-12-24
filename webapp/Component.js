sap.ui.define(
  [
    "sap/ui/core/UIComponent",
    "sap/ui/Device",
    "app/ZTCH_FATURA_ODEME/model/models",
  ],
  function (e, t, i) {
    "use strict";
    return e.extend("app.ZTCH_FATURA_ODEME.Component", {
      metadata: { manifest: "json" },
      init: function () {
        e.prototype.init.apply(this, arguments);
        this.getRouter().initialize();
        this.setModel(i.createDeviceModel(), "device");
      },
    });
  }
);
