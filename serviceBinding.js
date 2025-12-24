function initModel() {
  var a = "/sap/opu/odata/sap/ZTCH_SD_023_S1_SRV/";
  var e = new sap.ui.model.odata.ODataModel(a, true);
  sap.ui.getCore().setModel(e);
}
