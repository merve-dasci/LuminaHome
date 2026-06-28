import { createSlice } from '@reduxjs/toolkit';
import { initialAutomations } from '../../data/mockData';

// Başlangıç durumu (Initial State)
// Uygulama açıldığında mockData içerisindeki otomasyonlar yüklenir.
const initialState = {
  automations: initialAutomations,
};

// Otomasyon işlemlerini yöneten Redux Slice
const automationsSlice = createSlice({
  name: 'automations',
  initialState,

  reducers: {

    // Yeni bir otomasyon oluşturur.
    addAutomation: (state, action) => {

      // Formdan gelen bilgiler payload içerisinden alınır.
      const {
        name,
        triggerType,
        triggerVal,
        condition,
        actionType,
        actionVal,
        desc
      } = action.payload;

      // Yeni otomasyon nesnesi oluşturulur.
      const newAutomation = {

        // Benzersiz otomasyon ID'si oluşturulur.
        id: `auto-${Date.now()}`,

        // Otomasyon adı
        name,

        // Tetikleyici tipi
        // Örn: Saat, Sensör, Konum vb.
        triggerType,

        // Tetikleyici değeri
        triggerVal,

        // Ek koşul bilgisi
        condition,

        // Yapılacak işlem tipi
        actionType,

        // İşlem değeri
        actionVal,

        // Yeni oluşturulan otomasyon varsayılan olarak aktif gelir.
        status: true,

        // Kullanıcı açıklama yazmazsa varsayılan açıklama oluşturulur.
        desc:
          desc ||
          `${triggerType} tetiklendiğinde ${actionType} eylemini gerçekleştirir.`,
      };

      // Yeni otomasyon listeye eklenir.
      state.automations.push(newAutomation);
    },

    // Var olan otomasyonu günceller.
    editAutomation: (state, action) => {

      // Güncellenecek bilgiler payload içerisinden alınır.
      const {
        id,
        name,
        triggerType,
        triggerVal,
        condition,
        actionType,
        actionVal,
        desc,
        status
      } = action.payload;

      // Güncellenecek otomasyon bulunur.
      const existing = state.automations.find(a => a.id === id);

      if (existing) {

        // Sadece gönderilen alanlar güncellenir.
        if (name !== undefined) existing.name = name;
        if (triggerType !== undefined) existing.triggerType = triggerType;
        if (triggerVal !== undefined) existing.triggerVal = triggerVal;
        if (condition !== undefined) existing.condition = condition;
        if (actionType !== undefined) existing.actionType = actionType;
        if (actionVal !== undefined) existing.actionVal = actionVal;
        if (desc !== undefined) existing.desc = desc;
        if (status !== undefined) existing.status = status;
      }
    },

    // Seçilen otomasyonu siler.
    deleteAutomation: (state, action) => {

      // Silinecek otomasyon ID'si alınır.
      const id = action.payload;

      // İlgili ID dışındaki otomasyonlar filtrelenerek yeni liste oluşturulur.
      state.automations = state.automations.filter(a => a.id !== id);
    },

    // Otomasyonun aktif/pasif durumunu değiştirir.
    toggleAutomationStatus: (state, action) => {

      // Durumu değiştirilecek otomasyon bulunur.
      const id = action.payload;
      const automation = state.automations.find(a => a.id === id);

      if (automation) {

        // true ise false, false ise true yapılır.
        automation.status = !automation.status;
      }
    }
  }
});

// Reducer fonksiyonları dışarı aktarılır.
export const {
  addAutomation,
  editAutomation,
  deleteAutomation,
  toggleAutomationStatus
} = automationsSlice.actions;

// Reducer Store'a eklenmek üzere dışarı aktarılır.
export default automationsSlice.reducer;