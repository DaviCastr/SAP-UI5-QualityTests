sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"

],
    /**
     * @param {typeof sap.ui.core.mvc.Controller} Controller
     */
    function (Controller, MessageBox) {
        "use strict";

        return Controller.extend("apps.dflc.qualitytests.controller.Main", {
            onInit: function () {

            },
            onPress: function (oEvent) {
                MessageBox.show("Button pressed");
            }

        });
    });
