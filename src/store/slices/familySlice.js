import { createSlice } from '@reduxjs/toolkit';
import { initialFamily } from '../../data/mockData';

// Başlangıç durumu (Initial State)
// Uygulama ilk açıldığında aile üyeleri mockData içerisinden yüklenir.
const initialState = {
  members: initialFamily,
};

// Aile üyeleri ile ilgili işlemleri yöneten Redux Slice
const familySlice = createSlice({
  name: 'family',
  initialState,

  reducers: {

    // Yeni aile üyesi ekler.
    addMember: (state, action) => {

      // Formdan gelen bilgiler payload içerisinden alınır.
      const {
        name,
        email,
        role,
        rooms,
        devices
      } = action.payload;

      // Kullanıcının ad ve soyadının ilk harfleri alınır.
      // Örneğin:
      // Merve Yılmaz -> MY
      const initials = name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

      // Avatar için rastgele arka plan renkleri
      const colors = [
        'bg-rose-500',
        'bg-pink-500',
        'bg-indigo-500',
        'bg-amber-500',
        'bg-teal-500',
        'bg-purple-500'
      ];

      // Diziden rastgele bir renk seçilir.
      const randomColor =
        colors[Math.floor(Math.random() * colors.length)];

      // Yeni aile üyesi oluşturulur.
      const newMember = {

        // Benzersiz kullanıcı ID'si
        id: `fam-${Date.now()}`,

        // Kullanıcının adı
        name,

        // Kullanıcının e-posta adresi
        email,

        // Avatar içerisinde gösterilecek harfler
        avatar: initials || 'F',

        // Avatar arka plan rengi
        avatarBg: randomColor,

        // Kullanıcı rolü
        // Varsayılan olarak member atanır.
        role: role || 'member',

        // Yeni eklenen kullanıcı başlangıçta aktif olur.
        status: true,

        // Sisteme henüz giriş yapmadığı için varsayılan bilgi
        lastActive: 'Hiç giriş yapmadı',

        // Kullanıcının erişebileceği odalar
        rooms: rooms || [],

        // Kullanıcının erişebileceği cihazlar
        devices: devices || []
      };

      // Yeni kullanıcı listeye eklenir.
      state.members.push(newMember);
    },

    // Mevcut aile üyesini günceller.
    editMember: (state, action) => {

      // Güncellenecek bilgiler payload içerisinden alınır.
      const {
        id,
        name,
        email,
        role,
        rooms,
        devices,
        status
      } = action.payload;

      // Güncellenecek kullanıcı bulunur.
      const existing = state.members.find(m => m.id === id);

      if (existing) {

        // Sadece gönderilen alanlar güncellenir.
        if (name !== undefined)
          existing.name = name;

        if (email !== undefined)
          existing.email = email;

        if (role !== undefined)
          existing.role = role;

        if (rooms !== undefined)
          existing.rooms = rooms;

        if (devices !== undefined)
          existing.devices = devices;

        if (status !== undefined)
          existing.status = status;
      }
    },

    // Seçilen aile üyesini siler.
    deleteMember: (state, action) => {

      // Silinecek kullanıcının ID'si alınır.
      const memberId = action.payload;

      // İlgili kullanıcı listeden çıkarılır.
      state.members =
        state.members.filter(m => m.id !== memberId);
    }
  }
});

// Reducer fonksiyonları dışarı aktarılır.
export const {
  addMember,
  editMember,
  deleteMember
} = familySlice.actions;

// Reducer Store'a eklenmek üzere dışarı aktarılır.
export default familySlice.reducer;