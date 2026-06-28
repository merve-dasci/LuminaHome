import { configureStore } from '@reduxjs/toolkit';

// Uygulamada kullanılan tüm Redux Slice'ları içe aktarılır.
import authReducer from './slices/authSlice';
import themeReducer from './slices/themeSlice';
import roomsReducer from './slices/roomsSlice';
import devicesReducer from './slices/devicesSlice';
import energyReducer from './slices/energySlice';
import securityReducer from './slices/securitySlice';
import notificationsReducer from './slices/notificationsSlice';
import familyReducer from './slices/familySlice';
import scenesReducer from './slices/scenesSlice';
import automationsReducer from './slices/automationsSlice';
import activityLogsReducer from './slices/activityLogsSlice';

// Redux Store oluşturulur.
// Store, uygulamadaki tüm state'lerin merkezi olarak tutulduğu yapıdır.
// Bütün sayfalar ve bileşenler verilerini bu Store üzerinden okur ve günceller.
export const store = configureStore({

  // Uygulamadaki tüm reducer'lar burada birleştirilir.
  reducer: {

    // Kullanıcı giriş işlemleri
    auth: authReducer,

    // Light / Dark tema yönetimi
    theme: themeReducer,

    // Odalar ile ilgili işlemler
    rooms: roomsReducer,

    // Akıllı cihazlar ile ilgili işlemler
    devices: devicesReducer,

    // Enerji tüketimi ve maliyet hesaplamaları
    energy: energyReducer,

    // Güvenlik sistemi ve alarm işlemleri
    security: securityReducer,

    // Bildirim sistemi
    notifications: notificationsReducer,

    // Aile üyeleri ve yetkilendirme işlemleri
    family: familyReducer,

    // Hazır senaryolar (Gece Modu, Evdeyim vb.)
    scenes: scenesReducer,

    // Otomasyon kuralları
    automations: automationsReducer,

    // Sistem aktivitelerinin geçmişi
    activityLogs: activityLogsReducer,
  },
});

// Store uygulamanın her yerinde kullanılabilmesi için dışarı aktarılır.
export default store;

//configureStore, Redux Toolkit'in Store oluşturmak için sunduğu hazır fonksiyondur. Uygulamadaki bütün Slice'ları tek bir merkezde toplar. Böylece React uygulamasındaki tüm bileşenler aynı merkezi state'e erişebilir ve güncelleyebilir.