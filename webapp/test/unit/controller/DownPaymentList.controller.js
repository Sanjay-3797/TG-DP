/*global QUnit*/

sap.ui.define([
	"agptgdownpayment/controller/DownPaymentList.controller"
], function (Controller) {
	"use strict";

	QUnit.module("DownPaymentList Controller");

	QUnit.test("I should test the DownPaymentList controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
