import { createSlice } from '@reduxjs/toolkit';
import { initialNotifications, initialActivities } from '../../data/mockData';

// Başlangıç durumu (Initial State)
// Uygulama ilk açıldığında mockData içerisindeki bildirimler ve aktiviteler yüklenir.
const initialState = {
  notifications: initialNotifications,
  logs: initialActivities,
};

// Bildirim işlemlerini yöneten Redux Slice
const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,

  reducers: {

    // Yeni bildirim ekler.
    addNotification: (state, action) => {

      // Payload içerisinden gerekli bilgiler alınır.
      const {
        title,
        message,
        type,
        category,
        deviceId,
        roomId,
        userId,
        createdAt
      } = action.payload;

      // Bildirim zamanı oluşturulur.
      const timeStr = new Date().toLocaleTimeString('tr-TR', {
        hour: '2-digit',
        minute: '2-digit'
      });

      // Yeni bildirim nesnesi oluşturulur.
      const newNotif = {

        // Benzersiz bildirim ID'si
        id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,

        // Bildirim başlığı
        title,

        // Bildirim açıklaması
        message,

        // Bildirim tipi (info, success, warning vb.)
        type: type || 'info',

        // Bildirim kategorisi
        category: category || 'Sistem',

        // İlgili cihaz bilgisi
        deviceId: deviceId || null,

        // İlgili oda bilgisi
        roomId: roomId || null,

        // Bildirimi oluşturan kullanıcı
        userId: userId || null,

        // Oluşturulma zamanı
        createdAt: createdAt || timeStr,

        // Bildirim okunmuş mu?
        read: false
      };

      // Eski yapılarda "time" alanı kullanıldığı için
      // geriye dönük uyumluluk sağlanıyor.
      newNotif.time = newNotif.createdAt;

      // Yeni bildirim listenin en başına eklenir.
      state.notifications.unshift(newNotif);

      // Aynı bildirim Activity Log olarak da ekleniyor.
      // (Eski yapı ile uyumluluk amacıyla tutuluyor.)
      const newLog = {

        id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,

        userName: 'Sistem',

        action: `${title}: ${message}`,

        targetName: '',

        targetType: '',

        roomName: '',

        category: category || 'Sistem',

        createdAt: createdAt || timeStr,

        status: type === 'warning'
          ? 'warning'
          : 'success'
      };

      // Geriye dönük uyumluluk alanları
      newLog.user = newLog.userName;
      newLog.details = message;
      newLog.time = newLog.createdAt;
      newLog.date = 'Bugün';

      // Activity Log listesine eklenir.
      state.logs.unshift(newLog);

      // En fazla 100 bildirim tutulur.
      if (state.notifications.length > 100)
        state.notifications.pop();

      // En fazla 100 aktivite tutulur.
      if (state.logs.length > 100)
        state.logs.pop();
    },

    // Seçilen bildirimi okundu olarak işaretler.
    markAsRead: (state, action) => {

      const notifId = action.payload;

      const notif =
        state.notifications.find(n => n.id === notifId);

      if (notif) {
        notif.read = true;
      }
    },

    // Tüm bildirimleri okundu olarak işaretler.
    markAllAsRead: (state) => {

      state.notifications.forEach(n => {
        n.read = true;
      });
    },

    // Tüm bildirimleri temizler.
    clearNotifications: (state) => {
      state.notifications = [];
    },

    // ============================================================
    // Activity Log İşlemleri
    // ============================================================

    // Yeni Activity Log ekler.
    addActivityLog: (state, action) => {

      const {
        userName,
        action: actionText,
        targetName,
        targetType,
        roomName,
        category,
        createdAt,
        status
      } = action.payload;

      // Saat bilgisi oluşturulur.
      const timeStr = new Date().toLocaleTimeString(
        'tr-TR',
        {
          hour: '2-digit',
          minute: '2-digit'
        }
      );

      // Yeni Activity Log nesnesi
      const newLog = {

        id: `act-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,

        userName: userName || 'Sistem',

        action: actionText,

        targetName: targetName || '',

        targetType: targetType || '',

        roomName: roomName || '',

        category: category || 'Cihaz',

        createdAt: createdAt || timeStr,

        status: status || 'success'
      };

      // Eski yapılar için ek alanlar
      newLog.user = newLog.userName;
      newLog.details = actionText;
      newLog.time = newLog.createdAt;
      newLog.date = 'Bugün';

      // Aktivite listenin başına eklenir.
      state.logs.unshift(newLog);

      // Aynı işlem bildirim olarak da eklenir.
      const newNotif = {

        id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,

        title: userName
          ? `${userName} İşlemi`
          : 'Sistem İşlemi',

        message: actionText,

        type:
          status === 'warning' || status === 'error'
            ? 'warning'
            : 'info',

        category: category || 'Sistem',

        deviceId: null,

        roomId: null,

        userId: null,

        createdAt: createdAt || timeStr,

        read: false
      };

      newNotif.time = newNotif.createdAt;

      // Bildirim listesine eklenir.
      state.notifications.unshift(newNotif);

      // Maksimum 100 kayıt tutulur.
      if (state.logs.length > 100)
        state.logs.pop();

      if (state.notifications.length > 100)
        state.notifications.pop();
    },

    // Tüm Activity Log kayıtlarını temizler.
    clearActivityLogs: (state) => {
      state.logs = [];
    }
  }
});

// Reducer fonksiyonları dışarı aktarılır.
export const {
  addNotification,
  markAsRead,
  markAllAsRead,
  clearNotifications,
  addActivityLog,
  clearActivityLogs
} = notificationsSlice.actions;

// Reducer Store'a eklenmek üzere dışarı aktarılır.
export default notificationsSlice.reducer;