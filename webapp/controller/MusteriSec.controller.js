sap.ui.define(
  [
    "app/ZTCH_FATURA_ODEME/controller/BaseController",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/core/mvc/Controller",
  ],
  function (e, t, s, i) {
    "use strict";
    return e.extend("app.ZTCH_FATURA_ODEME.controller.MusteriSec", {
      onInit: function () {
        this.byId("text").setVisible(false);
        this.byId("pasw").setVisible(false);
        this.byId("pasw").setValue("");
        this.byId("loginId").setVisible(false);
      },
      customerPress: function (e) {
        var a = this.getView().byId("customerId").getValue();
        if (a) {
          this.getView().byId("customerId").setValueState("None");
        } else {
          this.getView().byId("customerId").setValueState("Error");
        }
        var r = new s("SearchStr", i.Contains, a);
        var l = this.getView().getModel();
        var o = this;
        if (!o.custSVH) {
          o.custSVH = sap.ui.xmlfragment(
            "app.ZTCH_FATURA_ODEME.view.fragments.CustVH",
            o
          );
        }
        o.custSVH.open();
        l.read("/customerListSet", {
          filters: [r],
          success: function (e) {
            o.custSVH.setModel(new t({ Customers: e.results }), "custModel");
            $.sap.syncStyleClass("sapUiSizeCompact", o.getView(), o.custSVH);
            o.custSVH.setBusy(false);
          },
          error: function () {
            o.custSVH.setBusy(false);
          },
        });
      },
      handleValueCustHelpSearch: function (e) {
        var t = e.getParameter("value");
        var a = [];
        a.push(new s("Name1", i.Contains, t));
        e.getSource().getBinding("items").filter(a);
      },
      handleValueCustHelpClose: function (e) {
        var t = e.getParameter("selectedItem").getDescription();
        var s = e.getParameter("selectedItem").getInfo();
        if (s == "L") {
          this.byId("text").setVisible(true);
          this.byId("pasw").setVisible(true);
          this.byId("loginId").setVisible(true);
        } else {
          this.byId("text").setVisible(false);
          this.byId("pasw").setVisible(false);
          this.byId("loginId").setVisible(false);
          this.getRouter().navTo("View1", { customer: t });
        }
      },
      onLoginTap: function () {
        var e = this.getView().byId("customerId").getValue();
        var t = this.getView().byId("pasw").getValue();
        var s = { Customer: e, Password: t };
        var i = this.getView().getModel();
        var a = this;
        i.create("/loginSet", s, {
          success: function () {
            a.byId("text").setVisible(false);
            a.byId("pasw").setVisible(false);
            a.byId("pasw").setValue("");
            a.byId("loginId").setVisible(false);
            a.getRouter().navTo("View1", { customer: e });
          },
          error: function () {
            sap.m.MessageToast.show("Hatalı parola girişi", {
              duration: 3e3,
              width: "15rem",
            });
          },
        });
      },
    });
  }
);
