import { createSlice } from '@reduxjs/toolkit';
import { initialEnergyStats } from '../../data/mockData';

// Başlangıç durumu (Initial State)
// Uygulama ilk açıldığında enerji ile ilgili veriler mockData'dan yüklenir.
const initialState = {

  // 1 kWh elektrik fiyatı
  costPerKwh: initialEnergyStats.costPerKwh,

  // Saatlik enerji tüketim verileri
  hourly: initialEnergyStats.hourly,

  // Haftalık enerji tüketim verileri
  weekly: initialEnergyStats.weekly,

  // Aylık enerji tüketim verileri
  monthly: initialEnergyStats.monthly
};

// Enerji ile ilgili işlemleri yöneten Redux Slice
const energySlice = createSlice({
  name: 'energy',
  initialState,

  reducers: {

    // Elektrik birim fiyatını (kWh) günceller.
    setCostPerKwh: (state, action) => {

      // Girilen değer sayıya çevrilir.
      // Geçersiz bir değer girilirse varsayılan olarak 2.75 kullanılır.
      state.costPerKwh = parseFloat(action.payload) || 2.75;
    },

    // Saatlik enerji tüketim bilgisini ekler veya günceller.
    addHourlyConsumption: (state, action) => {

      // Saat bilgisi ve tüketim değeri payload içerisinden alınır.
      const { hour, value } = action.payload;

      // Aynı saate ait daha önce kayıt var mı kontrol edilir.
      const existing = state.hourly.find(h => h.hour === hour);

      if (existing) {

        // Varsa sadece tüketim değeri güncellenir.
        existing.value = parseFloat(value);

      } else {

        // Yoksa yeni saatlik kayıt oluşturulur.
        state.hourly.push({
          hour,
          value: parseFloat(value)
        });
      }
    }
  }
});

// Reducer fonksiyonları dışarı aktarılır.
export const {
  setCostPerKwh,
  addHourlyConsumption
} = energySlice.actions;

// Reducer Store'a eklenmek üzere dışarı aktarılır.
export default energySlice.reducer;