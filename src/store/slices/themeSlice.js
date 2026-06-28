import { createSlice } from '@reduxjs/toolkit';

// Sistemin saatine göre otomatik tema belirler.
// 07:00 - 18:59 => Light Theme
// 19:00 - 06:59 => Dark Theme
const determineAutoTheme = () => {

  // Bilgisayarın mevcut saati alınır.
  const currentHour = new Date().getHours();

  // Saat kontrolü yapılarak uygun tema döndürülür.
  return currentHour >= 7 && currentHour < 19
    ? 'light'
    : 'dark';
};

// Uygulama ilk açıldığında kullanılacak tema belirlenir.
const getInitialThemeState = () => {

  // Kullanıcının daha önce seçtiği tema LocalStorage'dan okunur.
  const storedPreference =
    localStorage.getItem('theme_preference');

  // Eğer kullanıcı daha önce manuel olarak
  // light veya dark seçmişse aynı tema kullanılır.
  if (
    storedPreference === 'light' ||
    storedPreference === 'dark'
  ) {

    return {

      // Kaydedilen tema uygulanır.
      theme: storedPreference,

      // Otomatik tema kapatılır.
      isAuto: false
    };
  }

  // Kullanıcının manuel tercihi yoksa
  // sistem saatine göre tema belirlenir.
  return {

    // Saat kontrolü yapılarak tema seçilir.
    theme: determineAutoTheme(),

    // Otomatik tema aktif edilir.
    isAuto: true
  };
};

// Redux Store'un başlangıç durumu oluşturulur.
const initialState = getInitialThemeState();

// Tema işlemlerini yöneten Redux Slice
const themeSlice = createSlice({
  name: 'theme',
  initialState,

  reducers: {

    // Light ve Dark tema arasında geçiş yapar.
    toggleTheme: (state) => {

      // Mevcut temanın tersi seçilir.
      const nextTheme =
        state.theme === 'light'
          ? 'dark'
          : 'light';

      // Yeni tema Store'a kaydedilir.
      state.theme = nextTheme;

      // Kullanıcı manuel seçim yaptığı için
      // otomatik tema kapatılır.
      state.isAuto = false;

      // Tema LocalStorage'a kaydedilir.
      // Böylece sayfa yenilense bile aynı tema korunur.
      localStorage.setItem(
        'theme_preference',
        nextTheme
      );
    },

    // Kullanıcı doğrudan belirli bir tema seçerse çalışır.
    setThemeManual: (state, action) => {

      // Seçilen tema alınır.
      // ('light' veya 'dark')
      const targetTheme = action.payload;

      // Store güncellenir.
      state.theme = targetTheme;

      // Manuel seçim yapıldığı için otomatik tema kapatılır.
      state.isAuto = false;

      // Tema LocalStorage'a kaydedilir.
      localStorage.setItem(
        'theme_preference',
        targetTheme
      );
    },

    // Otomatik tema modunu aktif eder.
    enableAutoTheme: (state) => {

      // Otomatik tema açılır.
      state.isAuto = true;

      // Sistemin saatine göre uygun tema belirlenir.
      state.theme = determineAutoTheme();

      // Manuel kayıt silinir.
      // Böylece uygulama artık saat bazlı çalışacaktır.
      localStorage.removeItem(
        'theme_preference'
      );
    },

    // Otomatik tema açıksa belirli aralıklarla çalışır.
    // Saat değiştiğinde tema da otomatik değişir.
    checkAutoThemeTick: (state) => {

      // Otomatik tema açıksa kontrol yapılır.
      if (state.isAuto) {

        // Yeni tema hesaplanır.
        const nextTheme = determineAutoTheme();

        // Tema değişmişse Store güncellenir.
        if (state.theme !== nextTheme) {
          state.theme = nextTheme;
        }
      }
    }
  }
});

// Reducer fonksiyonları dışarı aktarılır.
export const {
  toggleTheme,
  setThemeManual,
  enableAutoTheme,
  checkAutoThemeTick
} = themeSlice.actions;

// Reducer Store'a eklenmek üzere dışarı aktarılır.
export default themeSlice.reducer;