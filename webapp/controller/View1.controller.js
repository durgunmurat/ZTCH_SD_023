sap.ui.define(
  [
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "../model/formatter",
    "sap/ui/core/format/NumberFormat",
    "sap/ui/model/json/JSONModel",
    "sap/m/library",
    "../sha256",
  ],
  function (e, t, a, i, r, numberFormat, s, o, l) {
    "use strict";
    return e.extend("app.ZTCH_FATURA_ODEME.controller.View1", {
      formatter: r,
      onInit: function () {
        var e = this.getOwnerComponent().getRouter();
        e.getRoute("View1").attachMatched(this._onRouteMatched, this);
        var t = new s({
          IvSecim: "",
          IvKunnr: "",
          IvEmail: "",
          IvSiparis: "",
          IvNetwr: "",
          IvWaers: "",
        });
        this.getView().setModel(t, "oModel");
      },
      _onRouteMatched: function (e) {
        var t = this;
        var r = e.getParameter("arguments");
        this.customer = r.customer;
        var n = this.getView().getModel();
        var s = [];
        var o = this.customer;
        var l = [new a({ filters: [new a("Kunrg", i.EQ, o)] })];
        var u = this.byId("idTable");
        var d = this.byId("idTable1");
        var m = u.getBinding("items");
        var c = d.getBinding("items");
        m.filter(l);
        c.filter(l);
      },
      onListUpdateFinished: function (e) {
        var t = e.getParameter("total");
        this.byId("Icon1").setCount(t);
        this.byId("ListTitleId").setText("Fatura (" + t + ")");
      },
      onListUpdateFinished1: function (e) {
        var t = e.getParameter("total");
        this.byId("Icon2").setCount(t);
        this.byId("ManuelListTitleId").setText("Manuel Borç Ödeme (" + t + ")");
      },
      _getDialog: function () {
        if (!this.manuel) {
          this.manuel = sap.ui.xmlfragment(
            "app.ZTCH_FATURA_ODEME.view.fragments.manuel",
            this
          );
          this.getView().addDependent(this.manuel);
        }
        return this.manuel;
      },
      onTahsilatBilgi: function (e) {
        var a = this.byId("idIconTabBar").getSelectedKey();
        var i = this;
        var r = i.getOwnerComponent().getModel();
        var n =
          a === "key2"
            ? i.byId("idTable1").getSelectedItem()
            : i.byId("idTable").getSelectedItem();
        var s = n.getBindingContext().getObject();
        r.read(
          "/TahsilatBilgiSet(IvKunnr='" +
            s.Kunrg +
            "',IvKkber='" +
            s.Kkber +
            "')",
          {
            success: function (e, a) {
              var r = e.EvUrl;
              var n = e.EvToken;
              if (r === "" || n === "") {
                t.error("İşlem Başarısız");
              } else {
                var s =
                  '<div data-sap-ui-type="sap.m.Page" data-title="Tahsilat İşlemi İçin Yönlendiriliyorsunuz...">' +
                  '<div data-sap-ui-aggregation="content">' +
                  '<form method="post" id="dpform" action=' +
                  r +
                  ">" +
                  '<input type="hidden" name="jwt" id="login-jwt" value=' +
                  '"' +
                  n +
                  '"' +
                  "/>" +
                  "</form>" +
                  "</div>" +
                  "</div>";
                i.byId("idHTMLContent").setContent(s);
                const e = async () => {
                  await new Promise((e) => setTimeout(e, 500));
                  await document.getElementById("dpform").submit();
                };
                e();
              }
            },
            error: function (e) {},
          }
        );
      },
      onKartBilgileriGir: function (e) {
        var t = this;
 
        var a = Math.random().toString(36).substring(7);
 
        var i = this.byId("idIconTabBar").getSelectedKey();
 
        var r =
          i == "key2"
            ? t.byId("idTable1").getSelectedItem()
            : t.byId("idTable").getSelectedItem();
 
        var n = r.getBindingContext().getObject();
 
        var o = n.Netwr;
       
 
        if (i == "key1") {
          var l = "MRD_SAT_01";
          var manuelEntry = numberFormat
            .getCurrencyInstance()
            .parse(r.getCells()[8].getValue())[0];
 
          var siparisNo = n.Vbeln;
        } else if (i == "key2") {
          l = "MRD_SAT_02";
 
          manuelEntry = numberFormat
            .getCurrencyInstance()
            .parse(r.getCells()[7].getValue())[0];
 
          siparisNo = Math.random().toString(36).substring(2, 11);
 
          // Tabloyu al
          var oTable = this.byId("idTable1");
 
          // Tablonun items binding'inden görünür satırları al
          var aItems = oTable.getItems();
 
          var nSum = 0;
          var taksit = 0;
          aItems.forEach(function (oItem) {
            // Satırdaki veriye bağlanan context'i al
            var oContext = oItem.getBindingContext();
            if (oContext) {
              taksit = oContext.getProperty("Taksit");
              var fValue = parseFloat(oContext.getProperty("Netwr"));
              if (!isNaN(fValue)) {
                nSum += fValue;
              }
            }
          });
 
          // var oTable= this.getView().byId("idTable1");
 
          // var nRows= oTable.getBinding("items").getLength();
 
          // var nSum= 0;
 
          // for(var i=0; i<nRows; i++){
 
          // var oContext= oTable.getAggregation("items")[i];
 
          // nSum+= oContext.getBindingContext().getObject("Netwr").parseFloat();
 
          // }
          // // Tablo nesnesini al
          // var oTable = this.byId("idTable1");
 
          // // Tabloya bağlı modeli al
          // var oModel = oTable.getModel();
 
          // // Tabloya bağlı binding yolu (örneğin "/items")
          // var sPath = oTable.getBinding("items").getPath();
 
          // // Binding ile gelen verileri al
          // var aData = oModel.getProperty(sPath);
 
          // var nSum = 0;
          // aData.forEach(function (oItem) {
          //   var fValue = parseFloat(oItem.Netwr); // Netwr değerini sayıya çevir
          //   if (!isNaN(fValue)) {
          //     nSum += fValue;
          //   }
          // });
        }
 
        if (manuelEntry == 0 || isNaN(manuelEntry)) {
          sap.m.MessageBox.warning("Ödenecek Tutarı girmelisiniz!");
          return e;
        }
 
        if (parseFloat(manuelEntry) > parseFloat(o)) {
          if (i == "key2" && parseFloat(o) > 0) {
            // sap.m.MessageBox.warning("Borç tutarından fazla girilemez!");
            // return e;
          } else if (i == "key1") {
            sap.m.MessageBox.warning("Borç tutarından fazla girilemez!");
            return e;
          }
        }
 
        var taksitVal;
        if (n && n.Taksit !== undefined && n.Taksit !== null && !isNaN(Number(n.Taksit))) {
          taksitVal = parseInt(n.Taksit, 10);
        } else if (typeof taksit !== 'undefined' && !isNaN(Number(taksit))) {
          taksitVal = parseInt(taksit, 10);
        } else {
          taksitVal = 4;
        }
 
        // OData servisinden gelen Aktif alanı kontrol et
        if (n.Aktif && n.Aktif.trim() !== "") {
          var paymentAmt = parseFloat(manuelEntry) || 0;
         
          // Yeni senaryo: Aktif = 'A' ise
          if (n.Aktif.trim() === "A") {
            if (paymentAmt >= 200000) {
              taksitVal = 6;
            } else {
              taksitVal = 4;
            }
          } else {
            // Eski senaryo: x için mevcut mantık
            var tahsilPrice = parseFloat(n.ZtahPrice) || 0;
            var priceThreshold = tahsilPrice * 0.1; // Ztah_price'ın %10'u
           
            if (paymentAmt > priceThreshold) {
              // If Netwr is negative, add +2 to the externally-provided taksitVal;
              // otherwise leave taksitVal unchanged.
              if (!isNaN(parseFloat(n.Netwr)) && parseFloat(n.Netwr) < 0) {
                taksitVal = (taksitVal || 4) + 2;
              }
            }
          }
        }
 
        // persist computed/selected taksit into the row model so frontend state reflects it
        var ctxSel = r.getBindingContext && r.getBindingContext();
        if (ctxSel) {
          try {
            ctxSel.getModel().setProperty(ctxSel.getPath() + "/Taksit", taksitVal);
          } catch (e) {
            // ignore if model is read-only or not supporting write
          }
        }
 
        // update variable used when constructing payment form
        var taksit = taksitVal;
 
        var oFormat = numberFormat.getFloatInstance({
          groupingEnabled: true, // grouping is enabled
          groupingSeparator: ".", // grouping separator is '.'
          groupingSize: 3, // the amount of digits to be grouped (here: thousand)
          decimalSeparator: ",", // the decimal separator must be different from the grouping separator
        });
       
        manuelEntry = oFormat.format(manuelEntry);
 
        var d = n.Kunrg + n.Kkber;
        var m = window.location.href;
        if (
          m.includes("mobildev.zorlutekstil.com.tr") ||
          m.includes("mobilqa.zorlutekstil.com.tr") ||
          m.includes("localhost")
        ) {
          var c = "https://test.merchantsafeunipay.com/zorlu/payment";
          var p = "A030000";
          var v = "7189489278796668";
          var g = "https://test.merchantsafeunipay.com/merchant/index.jsp";
        } else if (m.includes("mobil.zorlutekstil.com.tr")) {
          c = "https://alt.merchantsafeunipay.com/zorlu/payment";
          p = "T030000";
          v = "cJoDmsxQ90zAjlpCwY8b";
          var g = "https://alt.merchantsafeunipay.com/merchant/index.jsp";
        }
 
        var b = p + "|" + d + "|" + a + "|" + v;
        var y = new jsSHA("SHA-256", "TEXT");
        y.update(b);
        var h = y.getHash("HEX");
 
        if (i == "key1") {
          var f =
            '<form class="httpForm" target="_blank" id="paymentForm' +
            a +
            '" action="' +
            c +
            '" method="POST"> ' +
            "<fieldset>" +
            '<input type="text" id="channel" value="' +
            p +
            '" name="channel" required="required"> ' +
            '<input type="text" id="random" name="random" value="' +
            a +
            '"> ' +
            ' <input type="text" id="secretkey" value="' +
            v +
            '" name="secretkey"> ' +
            ' <input type="text" id="hash" name="hash" value="' +
            h +
            '"> ' +
            ' <input type="text" id="customer" name="customer" value="' +
            d +
            '"> ' +
            ' <input type="text" id="bayikodu" name="bayikodu" value="' +
            d +
            '"> ' +
            ' <input type="text" id="customer" name="refno1" value="' +
            n.Kkber +
            '"> ' +
            ' <input type="text" id="customer" name="refno2" value="' +
            n.Kunrg +
            '"> ' +
            ' <input type="text" id="isdirectpayment" name="isdirectpayment" value="No"> ' +
            ' <input type="text" id="siparisno" name="siparisno" value="' +
            siparisNo +
            '"> ' +
            ' <input type="text" id="refundable" name="refundable" value="Yes"> ' +
            ' <input type="text" id="currency" name="currency" value="' +
            n.Waers +
            '"> ' +
            ' <input type="text" id="surid" name="surid" value="' +
            l +
            '"> ' +
            ' <input type="text" id="businessmaxinst" name="businessmaxinst" value="' +
            taksit +
            '"> ' +
            ' <input type="text" id="personalmaxinst" name="personalmaxinst" value="' +
            taksit +
            '"> ' +
            ' <input type="text" id="use3d" name="use3d" value="Yes"> ' +
            ' <input type="text" id="linkredirecturl" name="linkredirecturl" value="https://www.zorlu.com.tr"> ' +
            ' <input type="text" id="returnUrl" name="returnurl" value="' +
            g +
            '"> ' +
            ' <input type="decimal" id="amount" name="amount" value="' +
            manuelEntry +
            '"> ' +
            ' <input type="text" id="expirationtime" name="expirationtime" value="24h"> ' +
            ' <input type="text" id="sdtid" name=sdtid value="' +
            siparisNo +
            '"> ' +
            " </fieldset> " +
            ' <button type="submit" onload="onSubmit()" class="btn btn-primary">Submit</button> ' +
            " </form>";
        } else {
          // if (nSum > 0) {
          //   var taksit = 2;
          // } else {
          //   taksit = 4;
          // }
 
          var f =
            '<form class="httpForm" target="_blank" id="paymentForm' +
            a +
            '" action="' +
            c +
            '" method="POST"> ' +
            "<fieldset>" +
            '<input type="text" id="channel" value="' +
            p +
            '" name="channel" required="required"> ' +
            '<input type="text" id="random" name="random" value="' +
            a +
            '"> ' +
            ' <input type="text" id="secretkey" value="' +
            v +
            '" name="secretkey"> ' +
            ' <input type="text" id="hash" name="hash" value="' +
            h +
            '"> ' +
            ' <input type="text" id="customer" name="customer" value="' +
            d +
            '"> ' +
            ' <input type="text" id="bayikodu" name="bayikodu" value="' +
            d +
            '"> ' +
            ' <input type="text" id="customer" name="refno1" value="' +
            n.Kkber +
            '"> ' +
            ' <input type="text" id="customer" name="refno2" value="' +
            n.Kunrg +
            '"> ' +
            ' <input type="text" id="isdirectpayment" name="isdirectpayment" value="No"> ' +
            ' <input type="text" id="siparisno" name="siparisno" value="' +
            siparisNo +
            '"> ' +
            ' <input type="text" id="refundable" name="refundable" value="Yes"> ' +
            ' <input type="text" id="currency" name="currency" value="' +
            n.Waers +
            '"> ' +
            ' <input type="text" id="surid" name="surid" value="' +
            l +
            '"> ' +
            ' <input type="text" id="businessmaxinst" name="businessmaxinst" value="' +
            taksit +
            '"> ' +
            ' <input type="text" id="personalmaxinst" name="personalmaxinst" value="' +
            taksit +
            '"> ' +
            ' <input type="text" id="use3d" name="use3d" value="Yes"> ' +
            ' <input type="text" id="linkredirecturl" name="linkredirecturl" value="https://www.zorlu.com.tr"> ' +
            ' <input type="text" id="returnUrl" name="returnurl" value="' +
            g +
            '"> ' +
            ' <input type="decimal" id="amount" name="amount" value="' +
            manuelEntry +
            '"> ' +
            ' <input type="text" id="expirationtime" name="expirationtime" value="24h"> ' +
            ' <input type="text" id="sdtid" name=sdtid value="' +
            siparisNo +
            '"> ' +
            " </fieldset> " +
            ' <button type="submit" onload="onSubmit()" class="btn btn-primary">Submit</button> ' +
            " </form>";
        }
        var I = new sap.ui.core.HTML("idForm" + a);
        I.setContent(f);
        var w = t.byId("formPanel");
        w.addContent(I);
        const T = async () => {
          await new Promise((e) => setTimeout(e, 500));
          await document.getElementById("paymentForm" + a).submit();
        };
        T();
      },
      onOdeme: function (e, a) {
        var i = this.byId("idIconTabBar").getSelectedKey();
 
        var r = this;
 
        var n = this.getOwnerComponent().getModel();
 
        var s =
          i == "key2"
            ? this.byId("idTable1").getSelectedItem()
            : this.byId("idTable").getSelectedItem();
 
        var o = s.getBindingContext().getObject();
 
        var manuelEntry =
          i === "key2"
            ? numberFormat
                .getCurrencyInstance()
                .parse(s.getCells()[7].getValue())[0]
            : numberFormat
                .getCurrencyInstance()
                .parse(s.getCells()[8].getValue())[0];
 
        var d = o.Netwr;
 
        if (manuelEntry == 0 || isNaN(manuelEntry)) {
          sap.m.MessageBox.warning("Ödenecek Tutarı girmelisiniz!");
          return e;
        }
 
        if (parseFloat(manuelEntry) > parseFloat(d)) {
          if (i == "key2" && parseFloat(d) > 0) {
            // sap.m.MessageBox.warning("Borç tutarından fazla girilemez!");
            // return e;
          } else if (i == "key1") {
            sap.m.MessageBox.warning("Borç tutarından fazla girilemez!");
            return e;
          }
        }
 
        var oFormat = numberFormat.getFloatInstance({
          groupingEnabled: true, // grouping is enabled
          groupingSeparator: ".", // grouping separator is '.'
          groupingSize: 3, // the amount of digits to be grouped (here: thousand)
          decimalSeparator: ",", // the decimal separator must be different from the grouping separator
        });
 
        manuelEntry = oFormat.format(manuelEntry);
 
        var c = {
          IvSecim: a,
          IvKunnr: o.Kunrg,
          IvKkber: o.Kkber,
          IvEmail: o.Zzcustomeremail,
          IvSiparis: o.Vbeln,
          IvNetwr: manuelEntry,
          IvWaers: o.Waers,
        };
        n.create("/OdemeSet", c, {
          success: function (e, a) {
            t.success("Ödeme Başarılı");
          },
          error: function (e, a) {
            t.error(
              "Teknik bir hata oluştu. Lütfen yazılım ekibiyle iletişime geçiniz."
            );
            r.getModel().refresh();
          },
        });
      },
      onKart: function () {
        var e = this.byId("idIconTabBar").getSelectedKey();
        var t = this.byId("idTable1").getSelectedItem();
        if (e === "key2") {
          if (t !== null) {
            this._getDialog().open();
          } else {
            sap.m.MessageBox.warning("Lütfen Satır Seçiniz");
          }
        }
      },
      onClose: function () {
        this._getDialog().close();
      },
      onFilterKkber: function () {
        var e = this.customer;
        var t = this.getView().byId("kkberInput").getValue();
        var r;
        r = [];
        r.push(new a("Kunrg", i.EQ, e));
        r.push(new a("Kkber", i.EQ, t));
        var n = this.getView().byId("idTable");
        var s = n.getBinding("items");
        s.filter(r);
      },
      onFilterKkber2: function () {
        var e = this.customer;
        var t = this.getView().byId("kkberInput2").getValue();
        var r;
        r = [];
        r.push(new a("Kunrg", i.EQ, e));
        r.push(new a("Kkber", i.EQ, t));
        var n = this.getView().byId("idTable1");
        var s = n.getBinding("items");
        s.filter(r);
      },
    });
  }
);
