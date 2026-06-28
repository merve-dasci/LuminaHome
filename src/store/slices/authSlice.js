import { createSlice } from '@reduxjs/toolkit';

// Tarayıcıda daha önce giriş yapılmış bir kullanıcı varsa LocalStorage'dan okunur.
const getInitialUser = () => {
  const storedUser = localStorage.getItem('lumina_user');

  if (storedUser) {
    // String olarak saklanan kullanıcı bilgisi tekrar nesneye dönüştürülür.
    const user = JSON.parse(storedUser);

    // Eski kayıtlar için isim güncellemesi yapılır.
    if (user.name === 'Betül') {
      user.name = 'Merve';
      localStorage.setItem('lumina_user', JSON.stringify(user));
    }

    return user;
  }

  // Kayıtlı kullanıcı yoksa null döndürülür.
  return null;
};

// Sayfa ilk açıldığında kullanıcı bilgisi alınır.
const initialUser = getInitialUser();

// Auth Slice başlangıç durumu
const initialState = {
  // Giriş yapan kullanıcı bilgisi
  user: initialUser,

  // Kullanıcı giriş yaptı mı?
  isAuthenticated: !!initialUser,

  // Asenkron işlemler sırasında loading göstermek için
  loading: false,

  // Hata mesajlarını tutar
  error: null,
};

// Authentication işlemlerini yöneten Redux Slice
const authSlice = createSlice({
  name: 'auth',
  initialState,

  reducers: {

    // Login işlemi başlatıldığında çalışır.
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    // Giriş başarılı olduğunda çalışır.
    loginSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload;
      state.error = null;

      // Kullanıcı bilgisi LocalStorage'a kaydedilir.
      localStorage.setItem('lumina_user', JSON.stringify(action.payload));
    },

    // Giriş başarısız olduğunda hata bilgisi tutulur.
    loginFailure: (state, action) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.user = null;
      state.error = action.payload;
    },

    // Çıkış işlemi
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;

      // LocalStorage'daki kullanıcı bilgisi silinir.
      localStorage.removeItem('lumina_user');
    },

    // Hata mesajını temizler.
    clearError: (state) => {
      state.error = null;
    },
  },
});

// Reducer fonksiyonları dışarı aktarılır.
export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  clearError,
} = authSlice.actions;

// Login işlemini simüle eden Redux Thunk
// Backend olmadığı için kullanıcı doğrulaması burada yapılmaktadır.
export const loginUser = (email, password) => async (dispatch) => {

  // Login işlemi başlatılır.
  dispatch(loginStart());

  // API isteği simülasyonu (600 ms bekleme)
  await new Promise((resolve) => setTimeout(resolve, 600));

  // E-posta format kontrolü
  if (!email.includes('@')) {
    dispatch(loginFailure('Geçersiz e-posta adresi girdiniz.'));
    return false;
  }

  // Şifre uzunluk kontrolü
  if (password.length < 6) {
    dispatch(loginFailure('Şifre en az 6 karakter olmalıdır.'));
    return false;
  }

  // Demo kullanıcı doğrulamaları
  if (password === '123456') {

    // Owner Kullanıcısı
    if (email === 'demo@luminahome.com' || email === 'merve@luminahome.com') {
      dispatch(loginSuccess({
        email,
        name: 'Merve Yılmaz',
        role: 'owner'
      }));
      return true;
    }

    // Admin Kullanıcısı
    if (email === 'admin@luminahome.com') {
      dispatch(loginSuccess({
        email,
        name: 'Zeynep Yılmaz',
        role: 'admin'
      }));
      return true;
    }

    // Family Member Kullanıcısı
    if (email === 'family@luminahome.com') {
      dispatch(loginSuccess({
        email,
        name: 'Kemal Yılmaz',
        role: 'member'
      }));
      return true;
    }

    // Child Kullanıcısı
    if (email === 'child@luminahome.com') {
      dispatch(loginSuccess({
        email,
        name: 'Elif Yılmaz',
        role: 'child'
      }));
      return true;
    }

    // Guest Kullanıcısı
    if (email === 'guest@luminahome.com') {
      dispatch(loginSuccess({
        email,
        name: 'Selim Koç',
        role: 'guest'
      }));
      return true;
    }
  }

  // Hiçbir kullanıcı eşleşmezse hata mesajı gösterilir.
  dispatch(
    loginFailure(
      'E-posta adresi veya şifre hatalı. (İpucu: merve@luminahome.com, admin@luminahome.com, family@luminahome.com, child@luminahome.com, guest@luminahome.com. Şifre: 123456)'
    )
  );

  return false;
};

// Reducer Store'a eklenmek üzere dışarı aktarılır.
export default authSlice.reducer;