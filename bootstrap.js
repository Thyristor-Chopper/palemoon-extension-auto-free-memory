const Cc = Components.classes, Ci = Components.interfaces, Cu = Components.utils;
const gMgr = Cc['@mozilla.org/memory-reporter-manager;1'].getService(Ci.nsIMemoryReporterManager);
Cu.import("resource://gre/modules/Services.jsm");

const observers = {
	inactive: {
		observe(subject, topic, data) {
			Services.obs.notifyObservers(null, 'child-mmu-request', null);
			gMgr.minimizeMemoryUsage(() => {});
		},
		register() {
			Services.obs.addObserver(this, 'user-interaction-inactive', false);
		},
		unregister() {
			Services.obs.removeObserver(this, 'user-interaction-inactive');
		},
	},
};

function startup(data, reason) {
	observers.inactive.register();
}

function shutdown(data, reason) {
	observers.inactive.unregister();
}

function install() {}

function uninstall() {}
