// 진행률 알림용. 알림을 누르면 페이지로 돌아감
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window' }).then(list =>
    list.length ? list[0].focus() : clients.openWindow('./')));
});
