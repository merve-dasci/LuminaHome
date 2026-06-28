import { createSlice } from '@reduxjs/toolkit';
import { initialSecurityState } from '../../data/mockData';

// Başlangıç durumu (Initial State)
// Güvenlik sistemi ile ilgili ilk veriler mockData içerisinden yüklenir.
const initialState = {

  // Mevcut güvenlik modu
  // home | away | night
  securityMode: initialSecurityState.securityMode,

  // Acil durum alarmı aktif mi?
  panicAlert: initialSecurityState.panicAlert,

  // Alarm sistemi aktif mi?
  alarmSystemActive: initialSecurityState.alarmSystemActive,

  // Güvenlik günlükleri
  logs: initialSecurityState.logs,

  // Özel güvenlik modları
  modes: {
    childLock: false,
    petMode: false,
    vacationMode: false,
    ecoMode: false,
    guestMode: false
  }
};

// Güvenlik işlemlerini yöneten Redux Slice
const securitySlice = createSlice({
  name: 'security',
  initialState,

  reducers: {

    // Güvenlik modunu değiştirir.
    setSecurityMode: (state, action) => {

      // Yeni güvenlik modu alınır.
      const mode = action.payload;

      // Store içerisindeki güvenlik modu güncellenir.
      state.securityMode = mode;

      // İşlem saati oluşturulur.
      const timeStr = new Date().toLocaleTimeString(
        'tr-TR',
        {
          hour: '2-digit',
          minute: '2-digit'
        }
      );

      let message = "";

      // Seçilen moda göre açıklama hazırlanır.
      if (mode === 'home') {

        message =
          "Güvenlik Modu 'Evdeyim' olarak değiştirildi.";

      } else if (mode === 'away') {

        message =
          "Güvenlik Modu 'Dışarıdayım' olarak değiştirildi. Tüm kapılar otomatik kilitleniyor.";

      } else if (mode === 'night') {

        message =
          "Güvenlik Modu 'Gece Modu' olarak değiştirildi. Çevre taraması aktif.";
      }

      // Yapılan işlem güvenlik günlüklerine eklenir.
      state.logs.unshift({

        id: `sec-log-${Date.now()}`,

        time: timeStr,

        message,

        type: 'info'
      });
    },

    // Acil durum alarmını açar veya kapatır.
    togglePanicAlert: (state) => {

      // true ise false
      // false ise true yapılır.
      state.panicAlert = !state.panicAlert;

      const timeStr = new Date().toLocaleTimeString(
        'tr-TR',
        {
          hour: '2-digit',
          minute: '2-digit'
        }
      );

      // Yapılan işlem loglara eklenir.
      state.logs.unshift({

        id: `sec-log-${Date.now()}`,

        time: timeStr,

        message:
          state.panicAlert
            ? "ACİL DURUM ALARMI TETİKLENDİ!"
            : "Acil durum alarmı susturuldu.",

        type:
          state.panicAlert
            ? 'warning'
            : 'info'
      });
    },

    // Alarm sistemini açar veya kapatır.
    toggleAlarmSystem: (state) => {

      // Alarm sistemi aktif/pasif yapılır.
      state.alarmSystemActive =
        !state.alarmSystemActive;

      const timeStr = new Date().toLocaleTimeString(
        'tr-TR',
        {
          hour: '2-digit',
          minute: '2-digit'
        }
      );

      // İşlem güvenlik günlüğüne eklenir.
      state.logs.unshift({

        id: `sec-log-${Date.now()}`,

        time: timeStr,

        message:
          state.alarmSystemActive
            ? "Alarm sistemi aktif hale getirildi."
            : "Alarm sistemi devre dışı bırakıldı.",

        type: 'info'
      });
    },

    // Güvenlik günlüğüne manuel kayıt ekler.
    addSecurityLog: (state, action) => {

      const timeStr = new Date().toLocaleTimeString(
        'tr-TR',
        {
          hour: '2-digit',
          minute: '2-digit'
        }
      );

      state.logs.unshift({

        id: `sec-log-${Date.now()}`,

        time: timeStr,

        // Payload içerisinden gelen mesaj kullanılır.
        message: action.payload.message,

        // Tip belirtilmezse varsayılan olarak info kullanılır.
        type: action.payload.type || 'info'
      });
    },

    // Tüm güvenlik günlüklerini temizler.
    clearSecurityLogs: (state) => {
      state.logs = [];
    },

    // Özel güvenlik modlarını açıp kapatır.
    toggleSpecialMode: (state, action) => {

      // Açılıp kapatılacak mod alınır.
      const mode = action.payload;

      // Mod gerçekten mevcutsa işlem yapılır.
      if (state.modes[mode] !== undefined) {

        // true -> false
        // false -> true
        state.modes[mode] =
          !state.modes[mode];

        // Kullanıcıya gösterilecek isimler
        const modeLabels = {

          childLock: "Çocuk Kilidi",

          petMode: "Evcil Hayvan Modu",

          vacationMode: "Tatil Modu",

          ecoMode: "Eko Mod",

          guestMode: "Misafir Modu"
        };

        const label = modeLabels[mode];

        // Açıldı mı kapandı mı bilgisi hazırlanır.
        const statusStr =
          state.modes[mode]
            ? "etkinleştirildi"
            : "devre dışı bırakıldı";

        const timeStr =
          new Date().toLocaleTimeString(
            'tr-TR',
            {
              hour: '2-digit',
              minute: '2-digit'
            }
          );

        // Yapılan işlem güvenlik günlüğüne eklenir.
        state.logs.unshift({

          id: `sec-log-${Date.now()}`,

          time: timeStr,

          message: `${label} ${statusStr}.`,

          type: 'info'
        });
      }
    }
  }
});

// Reducer fonksiyonları dışarı aktarılır.
export const {
  setSecurityMode,
  togglePanicAlert,
  toggleAlarmSystem,
  addSecurityLog,
  clearSecurityLogs,
  toggleSpecialMode
} = securitySlice.actions;

// Reducer Store'a eklenmek üzere dışarı aktarılır.
export default securitySlice.reducer;