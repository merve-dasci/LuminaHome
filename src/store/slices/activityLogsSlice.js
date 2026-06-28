import { createSlice } from '@reduxjs/toolkit';
import { initialActivities } from '../../data/mockData';

// Slice'ın başlangıç durumu (initial state)
// Uygulama ilk açıldığında mockData içerisindeki aktiviteler yüklenir.
const initialState = {
    logs: initialActivities || [],
};

// Activity Logs Slice
// Sistemde gerçekleşen işlemlerin (aktivite kayıtlarının) yönetildiği Redux dilimi.
const activityLogsSlice = createSlice({
    name: 'activityLogs',
    initialState,
    reducers: {

        // Yeni bir aktivite kaydı ekler.
        addActivityLog: (state, action) => {

            // Güncel tarih ve saat bilgisi alınır.
            const now = new Date();

            // Saat bilgisi Türkçe formatta hazırlanır.
            const timeStr = now.toLocaleTimeString('tr-TR', {
                hour: '2-digit',
                minute: '2-digit',
            });

            // Yeni oluşturulacak aktivite nesnesi
            const newLog = {

                // Her kayıt için benzersiz (unique) id oluşturulur.
                id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,

                // İşlemi yapan kullanıcı bilgisi
                userName: action.payload.userName || action.payload.user || 'Sistem',

                // Bazı eski yapılarda "user" alanı kullanıldığı için geriye dönük uyumluluk sağlanıyor.
                user: action.payload.userName || action.payload.user || 'Sistem',

                // Yapılan işlem açıklaması
                action: action.payload.action || '',

                // İşlem yapılan nesnenin adı (örneğin cihaz adı)
                targetName: action.payload.targetName || '',

                // İşlem yapılan nesnenin tipi
                targetType: action.payload.targetType || '',

                // İşlemin gerçekleştiği oda
                roomName: action.payload.roomName || '',

                // İşlem kategorisi
                category: action.payload.category || 'Sistem',

                // Oluşturulma zamanı
                createdAt: action.payload.createdAt || timeStr,

                // İşlemin durumu (success, warning, error vb.)
                status: action.payload.status || 'success',

                // Detay açıklaması
                details: action.payload.details || action.payload.action || '',

                // İşlemin önem seviyesi
                importance: action.payload.importance || 'normal',

                // Görüntüleme amacıyla tarih bilgisi
                date: action.payload.date || 'Bugün',

                // Görüntüleme amacıyla saat bilgisi
                time: action.payload.time || timeStr,
            };

            // Yeni kayıt dizinin en başına eklenir.
            // Böylece en güncel aktiviteler en üstte görüntülenir.
            state.logs.unshift(newLog);

            // Aktivite sayısı 100'ü geçerse en eski kayıt silinir.
            if (state.logs.length > 100) {
                state.logs.pop();
            }
        },

        // Tüm aktivite kayıtlarını temizler.
        clearActivityLogs: (state) => {
            state.logs = [];
        },
    },
});

// Reducer fonksiyonları dışarı aktarılır.
export const { addActivityLog, clearActivityLogs } = activityLogsSlice.actions;

// Slice reducer'ı store'a eklenmek üzere dışarı aktarılır.
export default activityLogsSlice.reducer;