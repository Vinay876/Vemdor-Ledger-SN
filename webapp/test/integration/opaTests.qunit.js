/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["zvendorledger/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
