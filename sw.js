// 画面とデータは毎回最新を読み込むので、ここでは何も保存しません（ホーム画面に追加できるようにするための最小限の設定です）。
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
