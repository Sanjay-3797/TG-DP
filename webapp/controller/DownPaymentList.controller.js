sap.ui.define([
    "sap/ui/core/mvc/Controller"
],
    function (Controller) {
        "use strict";

        return Controller.extend("agptgdownpayment.controller.DownPaymentList", {
            onInit: function () {
                // const customizeConfig = {
                //     autoColumnWidth: {
                //         "*": {
                //             min: 13,
                //             max: 20,
                //             gap: 1,
                //             truncateLabel: false,
                //         },
                //     },
                // };
                // const oSmartTable = this.getView().byId(
                //     "idDownpaymentList"
                // );
                // oSmartTable.setCustomizeConfig(customizeConfig);
            },

            onDateChange: function (oEvent) {
                const oDateRangeSelection = oEvent.getSource();
                const oFromDate = oDateRangeSelection.getDateValue();
                const oToDate = oDateRangeSelection.getSecondDateValue();
                if (!oFromDate) {
                    this.sFromDate = null;
                    this.sToDate = null;
                    return;
                }

                const oFromDateUTC = new Date(Date.UTC(oFromDate.getFullYear(), oFromDate.getMonth(), oFromDate.getDate()));
                const oToDateUTC = new Date(Date.UTC(oToDate.getFullYear(), oToDate.getMonth(), oToDate.getDate()));

                const oDateFormat = sap.ui.core.format.DateFormat.getInstance({
                    pattern: "yyyy-MM-ddTHH:mm:ss"
                });

                this.sFromDate = oFromDate ? oDateFormat.format(oFromDateUTC) : null;
                this.sToDate = oToDate ? oDateFormat.format(oToDateUTC) : null;

            },

            onRowPress: function (oEvent) {
                const oCtx = oEvent.getSource().getBindingContext();
                if (!oCtx) return;

                const sEbeln = oCtx.getProperty("ebeln");
                // const sWerks = oCtx.getProperty("werks");
                if (!sEbeln) {
                    const sMissingField = !sEbeln ? "Purchase Order" : "Plant";
                    sap.m.MessageBox.error(`${sMissingField} is missing for this PO.`);
                    return;
                }
                this.getOwnerComponent().getRouter().navTo("RouteDownPaymentObj", {
                    ebeln: sEbeln,
                    // werks: sWerks
                });
            }
        });
    });