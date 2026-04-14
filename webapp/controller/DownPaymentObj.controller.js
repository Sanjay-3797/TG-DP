sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox"
],
    function (Controller, JSONModel, MessageBox) {
        "use strict";

        return Controller.extend("agptgdownpayment.controller.DownPaymentObj", {
            onInit: function () {
                var oRouter = this.getOwnerComponent().getRouter();
                oRouter.getRoute("RouteDownPaymentObj").attachPatternMatched(this._onObjectMatched, this);

            },

            onPressProformaCreate: function () {
                const oView = this.getView();
                const aInputs = [
                    oView.byId("idFileUploader"),
                    oView.findAggregatedObjects(true, (o) => o.getBindingPath?.("value") === "/InvoiceNumber")[0],
                    oView.findAggregatedObjects(true, (o) => o.getBindingPath?.("value") === "/InvoiceDate")[0],
                    oView.findAggregatedObjects(true, (o) => o.getBindingPath?.("value") === "/currentDPAmount")[0]
                ];

                let bValidationError = false;

                aInputs.forEach(oInput => {
                    const sValue = oInput.getValue ? oInput.getValue() : "";
                    if (!sValue) {
                        bValidationError = true;
                    } 
                });

                if (bValidationError) {
                    return sap.m.MessageBox.error("Please fill all mandatory fields.");
                }

                const headerData = oView.getModel("headerModel").getData();

                const itemData = this.getView().getModel("itemModel").getData();


                // const oPayload = {
                //     "ebeln": "1012000007",
                //     "werks": "RJ10",
                //     "bukrs": "1000",
                //     "name1": "BARMER,JAISALMER&JODHPUR(BJJ)",
                //     "stras": "CIRCUIT HOUSE ROAD,",
                //     "pstlz": "342001",
                //     "ort01": "JODHPUR",
                //     "regio": "08",
                //     "land1": "IN",
                //     "j_1bbranch": "RJ10",
                //     "bezei": "Rajasthan",
                //     "bstyp": "F",
                //     "bedat": "2021-12-29",
                //     "lifnr": "1110044",
                //     "ernam": "SAME.SANG",
                //     "dptyp": "M",
                //     "dpamt": 3000000.000,
                //     "dppct": 60.00,
                //     "dpdat": "2022-08-22",
                //     "downpayment_type": "Company code level",
                //     "persnumber": "23945",
                //     "supname": "Abacus Technocrats Pvt. Ltd",
                //     "adrnr": "25482",
                //     "ktokk": "ZV01",
                //     "txt30": "Domestic",
                //     "blart": "ZP",
                //     "xdtch": false,
                //     "kurst": "M",
                //     "totaldownpaymentamount": 3000000.000,

                //     /* --- New Invoice Tracking Fields --- */
                //     "InvoiceNumber": "INV-DP-2026-001",
                //     "GSTRegNumber": "08AAAAA0000A1Z5",
                //     "InvoiceDate": "2026-04-01",
                //     "InvoiceAmount": 150000.00,
                //     "InvoiceBilltrack": "BT-998877",
                //     "InvoiceType": "Tax Invoice",
                //     "InvoiceUploadedBy": "Zuheb_Supplier",
                //     "InvoiceUploadedOn": "2026-04-01",
                //     "InvoiceRecDate": "2026-04-01",
                //     "InvoiceCategory": "Service",
                //     "InvoiceAdvance": true,
                //     "CompanyCode": "1000",
                //     "PONumber": "1012000009",
                //     "Afnam": "Engineering Dept",
                //     "BillLoc": "Jodhpur Plant",
                //     "SupplierCode": "1110044",

                //     /* --- Logic & Workflow Control --- */
                //     "calcLevel": "Header",
                //     "currentDPAmount": 150000.00,
                //     "status": 80,
                //     "department": "IT",
                //     "reviewerID": "Planner.TPIM@think-gas.com",
                //     /* approverID is determined by backend hierarchy logic */

                //     /* --- Navigation: Items (to_Items) --- */
                //     "to_Items": [
                //         {
                //             "ebeln": "1012000009",
                //             "werks": "RJ10",
                //             "ebelp": "00010",
                //             "matnr": "1200000013",
                //             "txz01": "Compressed Natural Gas",
                //             "meins": "KG",
                //             "menge": 100.000,
                //             "msehl": "Kilogram",
                //             "wemng": 0.000,
                //             "currentLineItemDP": 0.00
                //         },
                //         {
                //             "ebeln": "1012000009",
                //             "werks": "RJ10",
                //             "ebelp": "00020",
                //             "matnr": "1200000014",
                //             "txz01": "Industrial Valves",
                //             "meins": "PC",
                //             "menge": 50.000,
                //             "msehl": "Piece",
                //             "wemng": 10.000,
                //             "currentLineItemDP": 0.00
                //         }
                //     ],

                //     /* --- Navigation: Attachments (dpAttachments) --- */
                //     "dpAttachments": [
                //         {
                //             "fileName": "DP_Invoice_Scan.pdf",
                //             "mimeType": "application/pdf",
                //             "FileContent": "JVBERi0xLjQKJ...[Base64_String_Here]...",
                //             "attachType": true
                //         }
                //     ]
                // }
                // console.log(oPayload);
            },

            onFileChange: function (oEvent) {
                const oUploader = oEvent.getSource();
                if (oUploader.getValue()) {
                    oUploader.setValueState("None");
                }

                var oFile = oEvent.getParameter("files")[0];

                if (!oFile) {
                    return;
                }

                var reader = new FileReader();

                reader.onload = function (e) {
                    var sFullBase64 = e.target.result;
                    var sBase64Content = sFullBase64.split(",")[1];

                    var oFileData = {
                        fileName: oFile.name,
                        mimeType: oFile.type,
                        FileContent: sBase64Content,
                        attachType: true
                    };

                    var oModel = this.getView().getModel("headerModel");
                    oModel.setProperty("/attachmentData", oFileData);

                }.bind(this);

                reader.readAsDataURL(oFile);
            },

            onBeforeRebindItems: function (oEvent) {
                const oBindingParams = oEvent.getParameter("bindingParams");
                if (this.ebeln) {
                    oBindingParams.filters.push(new sap.ui.model.Filter("ebeln", "EQ", this.ebeln))
                }
                oBindingParams.sorter.push(new sap.ui.model.Sorter("werks", false, true));
            },

            onItemSelectionChange: function (oEvent) {
                const oTable = oEvent.getSource();
                const aSelectedContexts = oTable.getSelectedContexts();
                const bSelectAll = oEvent.getParameter("selectAll");

                if (aSelectedContexts.length <= 1) {
                    return;
                }
                const sFirstWerks = aSelectedContexts[0].getProperty("werks");

                const bHasMismatch = aSelectedContexts.some(oCtx => {
                    return oCtx.getProperty("werks") !== sFirstWerks;
                });

                if (bHasMismatch) {
                    if (bSelectAll) {
                        oTable.removeSelections(true);
                        sap.m.MessageToast.show("Items belong to different Plants.", {
                            width: "30%", 
                        });
                    } else {
                        const oListItem = oEvent.getParameter("listItem");
                        if (oListItem) {
                            oListItem.setSelected(false);
                            sap.m.MessageToast.show("Selection restricted to single Plant.", {
                            width: "60%", 
                        });
                        }
                    }
                }
            },

            _onObjectMatched: function (oEvent) {
                const { ebeln } = oEvent.getParameter("arguments");
                this._fetchData(ebeln);
                this.getView().byId("idItemsSmartTable").rebindTable()
            },

            _fetchData: async function (ebeln) {
                this._busy();
                this.ebeln = ebeln;
                const oModel = this.getView().getModel();
                const aFilters = [
                    new sap.ui.model.Filter("ebeln", "EQ", ebeln),
                ];

                const readData = (path) => new Promise((resolve, reject) => {
                    oModel.read(path, {
                        filters: aFilters,
                        success: resolve,
                        error: reject
                    });
                });

                try {
                    const [oHeaderRes, oItemRes] = await Promise.all([
                        readData("/ZI_DP_HEADER"),
                        readData("/zi_dp_item")
                    ]);

                    this.getView().setModel(new JSONModel(oHeaderRes.results[0] || {}), "headerModel");
                    this.getView().setModel(new JSONModel(oItemRes.results || []), "itemModel");
                } catch (oError) {
                    console.error("Data fetch failed", oError);
                    MessageBox.error("An error occurred while fetching data.");
                } finally {
                    this._noBusy();
                }
            },

            onNavBack: function (oEvent) {
                history.go(-1)
            },

            onFieldLiveChange: function (oEvent) {
                const oControl = oEvent.getSource();
                if (oEvent.getParameter("value") || oEvent.getParameter("valid")) {
                    oControl.setValueState("None");
                }
            },

            _busy: function () {
                this.getView().setBusy(true)
            },

            _noBusy: function () {
                this.getView().setBusy(false)
            },

        });
    });
