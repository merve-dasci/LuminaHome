import { createSlice } from '@reduxjs/toolkit';
import { initialScenes } from '../../data/mockData';
import { updateDeviceSettings, toggleDeviceStatus } from './devicesSlice';
import { setSecurityMode } from './securitySlice';
import { addActivityLog } from './activityLogsSlice';
import { addNotification } from './notificationsSlice';

// Başlangıç durumu (Initial State)
// Uygulama ilk açıldığında hazır senaryolar mockData içerisinden yüklenir.
const initialState = {
  scenes: initialScenes,
};

// Senaryo işlemlerini yöneten Redux Slice
const scenesSlice = createSlice({
  name: 'scenes',
  initialState,

  reducers: {

    // Seçilen senaryoyu aktif hale getirir.
    activateScene: (state, action) => {

      // Aktif edilecek senaryonun ID'si alınır.
      const sceneId = action.payload;

      // Aynı anda sadece bir senaryo aktif olabilir.
      state.scenes.forEach(scene => {
        scene.active = scene.id === sceneId;
      });
    },

    // Yeni senaryo ekler.
    addScene: (state, action) => {

      // Formdan gelen bilgiler alınır.
      const {
        name,
        icon,
        desc,
        actionsCount
      } = action.payload;

      // Yeni senaryo oluşturulur.
      const newScene = {

        // Benzersiz senaryo ID'si
        id: `sc-${Date.now()}`,

        // Senaryo adı
        name,

        // Kullanıcı ikon seçmezse varsayılan ikon kullanılır.
        icon: icon || 'Sparkles',

        // Yeni senaryo başlangıçta aktif değildir.
        active: false,

        // Açıklama
        desc: desc || '',

        // Kaç işlem yaptığı bilgisi
        actionsCount: actionsCount || 0,

        // Sık kullanılan mı?
        isFrequent: false
      };

      // Yeni senaryo listeye eklenir.
      state.scenes.push(newScene);
    },

    // Mevcut senaryoyu günceller.
    editScene: (state, action) => {

      const {
        id,
        name,
        icon,
        desc,
        actionsCount
      } = action.payload;

      // Güncellenecek senaryo bulunur.
      const existing =
        state.scenes.find(s => s.id === id);

      if (existing) {

        // Sadece gönderilen alanlar güncellenir.
        if (name !== undefined)
          existing.name = name;

        if (icon !== undefined)
          existing.icon = icon;

        if (desc !== undefined)
          existing.desc = desc;

        if (actionsCount !== undefined)
          existing.actionsCount = actionsCount;
      }
    },

    // Seçilen senaryoyu siler.
    deleteScene: (state, action) => {

      const sceneId = action.payload;

      // İlgili senaryo listeden kaldırılır.
      state.scenes =
        state.scenes.filter(s => s.id !== sceneId);
    }
  }
});

// Reducer fonksiyonları dışarı aktarılır.
export const {
  activateScene,
  addScene,
  editScene,
  deleteScene
} = scenesSlice.actions;


// ============================================================
// REDUX THUNK
// ============================================================

// Senaryo çalıştırıldığında oluşacak tüm işlemler burada yönetilir.
// Çünkü aynı anda birden fazla Redux Slice güncellenmektedir.
export const triggerScene = (sceneId) => async (dispatch, getState) => {

  // Önce senaryo aktif hale getirilir.
  dispatch(activateScene(sceneId));

  // Redux Store'un güncel hali alınır.
  const state = getState();

  // Çalıştırılan senaryo bulunur.
  const scene =
    state.scenes.scenes.find(s => s.id === sceneId);

  // Giriş yapan kullanıcı adı alınır.
  const userName =
    state.auth.user?.name || "Merve";

  // Senaryo bulunamazsa işlem sonlandırılır.
  if (!scene) return;

  // ============================================================
  // Activity Log Oluştur
  // ============================================================

  // Kullanıcının yaptığı işlem Activity Log'a kaydedilir.
  dispatch(
    addActivityLog({
      user: userName,
      action: `[${scene.name}] senaryosunu başlattı`,
      category: 'Sistem',
      details: scene.desc,
      importance: 'kritik'
    })
  );

  // ============================================================
  // Bildirim Oluştur
  // ============================================================

  // Kullanıcıya başarılı bildirim gösterilir.
  dispatch(
    addNotification({
      title: `Senaryo Başlatıldı: ${scene.name}`,
      message: `${userName} tarafından ${scene.name} aktif edildi.`,
      type: 'success',
      category: 'Otomasyon'
    })
  );

  // ============================================================
  // Senaryoya göre cihaz ayarları değiştirilir.
  // ============================================================

  switch (sceneId) {

    // ------------------------------------------------------------
    // Sabah Rutini
    // ------------------------------------------------------------
    case 'sc-1':

      // Perdeler açılır.
      dispatch(
        updateDeviceSettings({
          id: 'dev-10',
          settings: { position: 100 }
        })
      );

      // Mutfak ışığı açılır.
      dispatch(
        updateDeviceSettings({
          id: 'dev-3',
          settings: { brightness: 70 }
        })
      );

      // Klima sıcaklığı 24 derece yapılır.
      dispatch(
        updateDeviceSettings({
          id: 'dev-2',
          settings: {
            temperature: 24,
            status: true
          }
        })
      );

      break;

    // ------------------------------------------------------------
    // Gece Modu
    // ------------------------------------------------------------
    case 'sc-2':

      // Salon ışığı kısılır.
      dispatch(
        updateDeviceSettings({
          id: 'dev-1',
          settings: {
            brightness: 10,
            color: '#ff8400'
          }
        })
      );

      // Mutfak ışığı kapatılır.
      dispatch(
        updateDeviceSettings({
          id: 'dev-3',
          settings: {
            brightness: 0
          }
        })
      );

      // Ana kapı kilitlenir.
      dispatch(
        updateDeviceSettings({
          id: 'dev-8',
          settings: {
            locked: true
          }
        })
      );

      // Bahçe kapısı kilitlenir.
      dispatch(
        updateDeviceSettings({
          id: 'dev-7',
          settings: {
            locked: true
          }
        })
      );

      // Güvenlik modu "Gece" yapılır.
      dispatch(setSecurityMode('night'));

      break;

    // ------------------------------------------------------------
    // Evdeyim
    // ------------------------------------------------------------
    case 'sc-3':

      // Kapılar açılır.
      dispatch(
        updateDeviceSettings({
          id: 'dev-8',
          settings: {
            locked: false
          }
        })
      );

      // Güvenlik modu "Home" olur.
      dispatch(setSecurityMode('home'));

      break;

    // ------------------------------------------------------------
    // Dışarıdayım
    // ------------------------------------------------------------
    case 'sc-4':

      // Işıklar kapatılır.
      dispatch(
        updateDeviceSettings({
          id: 'dev-1',
          settings: {
            brightness: 0
          }
        })
      );

      dispatch(
        updateDeviceSettings({
          id: 'dev-3',
          settings: {
            brightness: 0
          }
        })
      );

      // Kapılar kilitlenir.
      dispatch(
        updateDeviceSettings({
          id: 'dev-8',
          settings: {
            locked: true
          }
        })
      );

      dispatch(
        updateDeviceSettings({
          id: 'dev-7',
          settings: {
            locked: true
          }
        })
      );

      // Güvenlik modu "Away" olur.
      dispatch(setSecurityMode('away'));

      break;

    default:
      break;
  }
};

// Reducer Store'a eklenmek üzere dışarı aktarılır.
export default scenesSlice.reducer;