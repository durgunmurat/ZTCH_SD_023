sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/m/BusyDialog",
  ],
  function (e, t, o, n, i) {
    "use strict";
    return e.extend("app.ZTCH_FATURA_ODEME.controller.BaseController", {
      getRouter: function () {
        return sap.ui.core.UIComponent.getRouterFor(this);
      },
      getModel: function (e) {
        return this.getView().getModel(e);
      },
      setModel: function (e, t) {
        return this.getView().setModel(e, t);
      },
      getResourceBundle: function () {
        return this.getOwnerComponent().getModel("i18n").getResourceBundle();
      },
      onShareEmailPress: function () {
        var e = this.getModel("objectView") || this.getModel("worklistView");
        sap.m.URLHelper.triggerEmail(
          null,
          e.getProperty("/shareSendEmailSubject"),
          e.getProperty("/shareSendEmailMessage")
        );
      },
      onNavBack: function () {
        var e = t.getInstance().getPreviousHash();
        if (e !== undefined) {
          history.go(-1);
        } else {
          var o = true;
          this.getRouter().navTo("MusteriSec", {}, o);
        }
      },
      getBusyDialog: function () {
        this.oBusyDialog = new i({
          title: "Siliniyor",
          text: "Lütfen Bekleyiniz...",
          showCancelButton: false,
        });
        this.oBusyDialog.open();
      },
    });
  }
);
