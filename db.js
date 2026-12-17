// TNSTC IndexedDB Database Layer (TNSTC_Pass_DB)
const DB_NAME = "TNSTC_Pass_DB";
const DB_VERSION = 2;

const tnstcDB = {
    db: null,

    init() {
        return new Promise((resolve) => {
            if (!window.indexedDB) {
                console.warn("IndexedDB not supported, using localStorage fallback.");
                resolve(false);
                return;
            }
            const request = indexedDB.open(DB_NAME, DB_VERSION);

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains("employees")) {
                    db.createObjectStore("employees", { keyPath: "id" });
                }
                if (!db.objectStoreNames.contains("passes")) {
                    db.createObjectStore("passes", { keyPath: "passNo" });
                }
                if (!db.objectStoreNames.contains("bus_bookings")) {
                    db.createObjectStore("bus_bookings", { keyPath: "pnr" });
                }
                if (!db.objectStoreNames.contains("routes")) {
                    db.createObjectStore("routes", { keyPath: "name" });
                }
                if (!db.objectStoreNames.contains("journeys")) {
                    db.createObjectStore("journeys", { keyPath: "id" });
                }
                if (!db.objectStoreNames.contains("notifications")) {
                    db.createObjectStore("notifications", { keyPath: "id" });
                }
                if (!db.objectStoreNames.contains("renewals")) {
                    db.createObjectStore("renewals", { keyPath: "id" });
                }
            };

            request.onsuccess = (event) => {
                this.db = event.target.result;
                this.updateStatusBadge(true);
                resolve(true);
            };

            request.onerror = () => {
                console.warn("IndexedDB error, using localStorage fallback.");
                this.updateStatusBadge(false);
                resolve(false);
            };
        });
    },

    updateStatusBadge(connected) {
        const badge = document.getElementById("dbStatusBadge");
        if (badge) {
            badge.textContent = connected
                ? "🟢 DB Connected: TNSTC_Pass_DB (IndexedDB v2)"
                : "🟡 DB: LocalStorage Fallback";
        }
    },

    put(storeName, data) {
        return new Promise((resolve) => {
            if (!this.db) {
                resolve(false);
                return;
            }
            try {
                const tx = this.db.transaction(storeName, "readwrite");
                const store = tx.objectStore(storeName);
                store.put(data);
                tx.oncomplete = () => resolve(true);
                tx.onerror = () => resolve(false);
            } catch (e) {
                resolve(false);
            }
        });
    },

    getAll(storeName) {
        return new Promise((resolve) => {
            if (!this.db) {
                resolve([]);
                return;
            }
            try {
                const tx = this.db.transaction(storeName, "readonly");
                const store = tx.objectStore(storeName);
                const req = store.getAll();
                req.onsuccess = () => resolve(req.result || []);
                req.onerror = () => resolve([]);
            } catch (e) {
                resolve([]);
            }
        });
    },

    delete(storeName, key) {
        return new Promise((resolve) => {
            if (!this.db) {
                resolve(false);
                return;
            }
            try {
                const tx = this.db.transaction(storeName, "readwrite");
                const store = tx.objectStore(storeName);
                store.delete(key);
                tx.oncomplete = () => resolve(true);
                tx.onerror = () => resolve(false);
            } catch (e) {
                resolve(false);
            }
        });
    }
};
