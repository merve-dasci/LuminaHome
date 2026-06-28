import { createSlice } from '@reduxjs/toolkit';
import { initialRooms } from '../../data/mockData';

// Başlangıç durumu (Initial State)
// Uygulama ilk açıldığında odalar mockData içerisinden yüklenir.
const initialState = {
  rooms: initialRooms,
};

// Oda işlemlerini yöneten Redux Slice
const roomsSlice = createSlice({
  name: 'rooms',
  initialState,

  reducers: {

    // Yeni oda ekler.
    addRoom: (state, action) => {

      // Yeni oda nesnesi oluşturulur.
      const newRoom = {

        // Benzersiz oda ID'si oluşturulur.
        id: `room-${Date.now()}`,

        // Oda adı
        name: action.payload.name,

        // Kullanıcı ikon seçmezse varsayılan olarak Sofa kullanılır.
        icon: action.payload.icon || 'Sofa',

        // Varsayılan sıcaklık değeri
        temp: action.payload.temp || 22.0,

        // Varsayılan nem oranı
        humidity: action.payload.humidity || 50,

        // Kullanıcı görsel seçmezse varsayılan oda görseli kullanılır.
        image:
          action.payload.image ||
          'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',

        // Odaya ait cihazların ID'leri burada tutulur.
        deviceIds: []
      };

      // Yeni oda listeye eklenir.
      state.rooms.push(newRoom);
    },

    // Mevcut odanın bilgilerini günceller.
    editRoom: (state, action) => {

      // Güncellenecek bilgiler payload içerisinden alınır.
      const {
        id,
        name,
        icon,
        temp,
        humidity,
        image
      } = action.payload;

      // Güncellenecek oda bulunur.
      const existingRoom =
        state.rooms.find(room => room.id === id);

      if (existingRoom) {

        // Sadece gönderilen alanlar güncellenir.
        if (name !== undefined)
          existingRoom.name = name;

        if (icon !== undefined)
          existingRoom.icon = icon;

        if (temp !== undefined)
          existingRoom.temp = temp;

        if (humidity !== undefined)
          existingRoom.humidity = humidity;

        if (image !== undefined)
          existingRoom.image = image;
      }
    },

    // Seçilen odayı siler.
    deleteRoom: (state, action) => {

      // Silinecek odanın ID'si alınır.
      const roomId = action.payload;

      // İlgili oda listeden kaldırılır.
      state.rooms =
        state.rooms.filter(room => room.id !== roomId);
    },

    // Odaya yeni bir cihaz ekler.
    addDeviceToRoom: (state, action) => {

      // Oda ID'si ve cihaz ID'si alınır.
      const {
        roomId,
        deviceId
      } = action.payload;

      // İlgili oda bulunur.
      const room =
        state.rooms.find(r => r.id === roomId);

      // Oda bulunduysa ve cihaz daha önce eklenmemişse
      if (
        room &&
        !room.deviceIds.includes(deviceId)
      ) {

        // Cihaz ID'si odaya eklenir.
        room.deviceIds.push(deviceId);
      }
    },

    // Odadan cihaz kaldırır.
    removeDeviceFromRoom: (state, action) => {

      // Oda ID'si ve cihaz ID'si alınır.
      const {
        roomId,
        deviceId
      } = action.payload;

      // İlgili oda bulunur.
      const room =
        state.rooms.find(r => r.id === roomId);

      if (room) {

        // Silinecek cihaz dışındaki tüm cihazlar korunur.
        room.deviceIds =
          room.deviceIds.filter(id => id !== deviceId);
      }
    }
  }
});

// Reducer fonksiyonları dışarı aktarılır.
export const {
  addRoom,
  editRoom,
  deleteRoom,
  addDeviceToRoom,
  removeDeviceFromRoom
} = roomsSlice.actions;

// Reducer Store'a eklenmek üzere dışarı aktarılır.
export default roomsSlice.reducer;