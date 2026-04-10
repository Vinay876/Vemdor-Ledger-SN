sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], (Controller, MessageBox) => {
    "use strict";
     let svalue = 0;
    return Controller.extend("zvendorledger.controller.View1", {
        onInit() {
        },

        PrintFunction: function () {

            debugger;
            var CustomerFrom = this.getView().byId("_IDGenInput").getValue();
            var CustomerTo = this.getView().byId("customer_to_Label").getValue();
            var CompanyCode = this.getView().byId("CompanyCode").getValue();
            var From_PostingDate = this.getView().byId("From_PostingDate").getValue();
            var To_PostingDate = this.getView().byId("To_PostingDate").getValue();
            var profitfrom = this.getView().byId("Profit_Center_from").getValue();
            var profitto = this.getView().byId("Profit_Center_to").getValue();

            // if (AccountingDocumentFrom === "" || FiscalYear === "" || CompanyCode === "") {
            //     MessageBox.error("All Fields Are Mandatory");
            //     return;
            // }

            sap.ui.core.BusyIndicator.show(0);

            // if (!AccountingDocumentFrom && AccountingDocumentTo) {
            //     MessageBox.error("Please enter Accounting Document From");
            //     sap.ui.core.BusyIndicator.hide();
            //     return;
            // }

            // if (AccountingDocumentFrom && AccountingDocumentTo &&
            //     AccountingDocumentFrom > AccountingDocumentTo) {
            //     MessageBox.error("Lower range cannot be greater than higher range");
            //     sap.ui.core.BusyIndicator.hide();
            //     return;
            // }

            var url = "/sap/bc/http/sap/ZHTTP_VENDOR_LEDGER";

            $.ajax({
                url: url,
                method: "POST",
                data: {
                    CustomerFrom: CustomerFrom,
                    CustomerTo: CustomerTo,
                    ProfitFrom: profitfrom,
                    ProfitTo: profitto,
                    CompanyCode: CompanyCode,
                    From_PostingDate: From_PostingDate,
                    To_PostingDate: To_PostingDate
                },
                xhrFields: {
                    withCredentials: true
                },


                success: function (result) {
                    console.log(url);
                    sap.ui.core.BusyIndicator.hide();
                    var pdfArray = result.split(",");

                    pdfArray.forEach(function (base64Pdf) {

                        var decodedPdfContent = atob(base64Pdf);
                        var byteArray = new Uint8Array(decodedPdfContent.length);

                        for (var i = 0; i < decodedPdfContent.length; i++) {
                            byteArray[i] = decodedPdfContent.charCodeAt(i);
                        }

                        var blob = new Blob([byteArray], { type: "application/pdf" });
                        var pdfUrl = URL.createObjectURL(blob);

                        window.open(pdfUrl);

                    });

                }.bind(this),

                error: function (xhr) {
                    sap.ui.core.BusyIndicator.hide();
                    MessageBox.error("Print Failed\n" + xhr.responseText);
                }
            });
        },
        onCompanyCodeF4: function () {

            var oInput = this.byId("CompanyCode");
            var oView = this.getView();

            if (!this._oCompanyCodeVH) {

                this._oCompanyCodeVH = new sap.m.SelectDialog({
                    title: "Select Company Code",

                    items: {
                        path: "/ZDD_COMPANYCODE",   // Entity
                        template: new sap.m.StandardListItem({
                            title: "{CompanyCode}",
                            description: "{CompanyCodeName}"
                        })
                    },

                    liveChange: function (oEvent) {
                        var sValue = oEvent.getParameter("value");
                        var oFilter = new sap.ui.model.Filter(
                            "CompanyCode",
                            sap.ui.model.FilterOperator.Contains,
                            sValue
                        );
                        oEvent.getSource().getBinding("items").filter([oFilter]);
                    },

                    confirm: function (oEvent) {
                        var oSelectedItem = oEvent.getParameter("selectedItem");
                        if (oSelectedItem) {
                            oInput.setValue(oSelectedItem.getTitle());
                        }
                    }
                });

                oView.addDependent(this._oCompanyCodeVH);
            }

            this._oCompanyCodeVH.open();
        },
        onRadioSelect: function (oEvent) {
            var iIndex = oEvent.getParameter("selectedIndex");
            if (iIndex === 0) {
                svalue = 0;
            } else if (iIndex === 1) {
                svalue = 1;
            }

            console.log("Selected:", svalue);
        },
        Execute:function(){
            if(svalue === 0){
                this.PrintFunction();
            }
        }
    });
});