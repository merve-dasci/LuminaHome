import { createSlice } from '@reduxjs/toolkit';
import { initialDevices } from '../../data/mockData';
import { addActivityLog } from './activityLogsSlice';
import { addNotification } from './notificationsSlice';
import toast from 'react-hot-toast';

// Redux Store'un başlangıç durumu.
// Uygulama ilk açıldığında mockData içerisindeki cihazlar yüklenir.
const initialState = {
  devices: initialDevices,
};

// Cihaz işlemlerini yöneten Redux Slice
const devicesSlice = createSlice({
  name: 'devices',
  initialState,

  reducers: {

    // Yeni cihaz ekleme işlemi
    addDevice: (state, action) => {

      // Formdan gelen bilgiler payload içerisinden alınır.
      const {
        name,
        type,
        room,
        roomId,
        energyConsumption,
        dailyUsageHours,
        image
      } = action.payload;

      // Her cihaz tipi için varsayılan ayarlar oluşturulur.
      // Böylece cihaz ilk oluşturulduğunda gerekli ayarlar hazır olur.
      let settings = {};

      if (type === 'bulb') {
        settings = {
          brightness: 100,
          color: '#ffffff',
          mode: 'warm'
        };

      } else if (type === 'klima') {
        settings = {
          temperature: 22,
          mode: 'auto',
          fanSpeed: 'medium'
        };

      } else if (type === 'firin') {
        settings = {
          temperature: 180,
          timer: 0,
          mode: 'static'
        };

      } else if (type === 'kamera') {
        settings = {
          url: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80',
          motionDetection: true
        };

      } else if (type === 'kilit') {
        settings = {
          locked: true,
          doorOpen: false
        };

      } else if (type === 'yangin_alarmi') {
        settings = {
          alarmTriggered: false,
          batteryLevel: 100
        };

      } else if (type === 'perde') {
        settings = {
          position: 50
        };

      } else if (type === 'priz') {
        settings = {
          autoOff: true
        };

      } else if (type === 'tv') {
        settings = {
          volume: 20,
          channel: 'TRT 1',
          inputSource: 'HDMI1'
        };

      } else if (type === 'robot_supurge') {
        settings = {
          battery: 100,
          cleaningStatus: 'idle',
          mode: 'auto'
        };

      } else if (type === 'termostat') {
        settings = {
          temperature: 22.0,
          mode: 'heat',
          weeklyProgram: {
            Pzt: "22°C",
            Sal: "22°C",
            Çar: "22°C",
            Per: "22°C",
            Cum: "22°C",
            Cmt: "23°C",
            Paz: "23°C"
          }
        };

      } else if (type === 'camasir_makinesi') {
        settings = {
          program: "Pamuklu",
          remainingTime: 45,
          temperature: 40,
          spinSpeed: 1000
        };

      } else if (type === 'bulasik_makinesi') {
        settings = {
          program: "Eko",
          remainingTime: 0,
          ecoMode: true
        };

      } else if (type === 'buzdolabi') {
        settings = {
          fridgeTemp: 4,
          freezerTemp: -18,
          doorOpenAlert: false
        };

      } else if (type === 'kahve_makinesi') {
        settings = {
          coffeeType: "Espresso",
          strength: "Orta",
          timer: "07:30"
        };

      } else if (type === 'hoparlor') {
        settings = {
          volume: 30,
          musicMode: "Pop",
          roomGroup: "Salon"
        };

      } else if (type === 'nem_sensoru') {
        settings = {
          humidity: 65,
          temp: 24.0
        };

      } else if (type === 'hava_kalite_sensoru') {
        settings = {
          airQualityScore: 92,
          co2: 420,
          humidity: 45,
          temp: 22.5
        };

      } else if (type === 'su_kacagi_sensoru') {
        settings = {
          leakDetected: false,
          lastCheckTime: "Şimdi",
          alarmActive: false
        };

      } else if (type === 'hareket_sensoru') {
        settings = {
          motionDetected: false,
          lastMotionTime: "15 dk önce"
        };

      } else if (type === 'duman_sensoru') {
        settings = {
          smokeDetected: false,
          alarmActive: false
        };

      } else if (type === 'gaz_sensoru') {
        settings = {
          gasLevel: "Düşük",
          alarmActive: false
        };

      } else if (type === 'bahce_sulama') {
        settings = {
          duration: 15,
          schedule: "Gün Aşırı",
          moistureLevel: 48
        };

      } else if (type === 'garaj_kapisi') {
        settings = {
          opened: false,
          locked: true
        };

      } else if (type === 'mama_kabi') {
        settings = {
          foodLevel: 85,
          feedingTime: "08:00",
          lastFed: "Bugün 08:00"
        };

      } else if (type === 'akilli_ayna') {
        settings = {
          weather: "Güneşli 24°C",
          calendar: "Toplantı 14:00",
          notes: "Gözlükleri unutma!"
        };

      } else if (type === 'router') {
        settings = {
          ssid: "LuminaHome_WiFi",
          connectedDevices: 12,
          wifiOn: true,
          guestWifiOn: false
        };

      } else if (type === 'pencere_sensoru') {
        settings = {
          opened: false
        };

      } else if (type === 'panjur') {
        settings = {
          position: 80,
          mode: "Auto"
        };
      }

      // Yeni cihaz nesnesi oluşturulur.
      const newDevice = {
        id: `dev-${Date.now()}`,
        name,
        type,
        room,
        roomId,

        // Yeni eklenen cihaz başlangıçta kapalı gelir.
        status: false,

        // Enerji tüketimi sayıya çevrilir.
        energyConsumption: parseFloat(energyConsumption) || 0.1,

        // Günlük kullanım süresi
        dailyUsageHours: parseFloat(dailyUsageHours) || 2,

        // Kullanıcı görsel eklemezse undefined kalır.
        image: image || undefined,

        // Cihaz ayarları
        settings
      };

      // Yeni cihaz listeye eklenir.
      state.devices.push(newDevice);
    },

    // Var olan cihaz bilgilerini günceller.
    editDevice: (state, action) => {

      const {
        id,
        name,
        type,
        room,
        roomId,
        energyConsumption,
        dailyUsageHours,
        image
      } = action.payload;

      // Güncellenecek cihaz bulunur.
      const device = state.devices.find(d => d.id === id);

      if (device) {

        // Sadece gönderilen alanlar güncellenir.
        if (name !== undefined) device.name = name;
        if (type !== undefined) device.type = type;
        if (room !== undefined) device.room = room;
        if (roomId !== undefined) device.roomId = roomId;
        if (energyConsumption !== undefined)
          device.energyConsumption = parseFloat(energyConsumption);

        if (dailyUsageHours !== undefined)
          device.dailyUsageHours = parseFloat(dailyUsageHours);

        if (image !== undefined)
          device.image = image;
      }
    },

    // Cihaz silme işlemi
    deleteDevice: (state, action) => {

      const deviceId = action.payload;

      // Seçilen ID dışındaki cihazlar tutulur.
      state.devices = state.devices.filter(d => d.id !== deviceId);
    },

    // Cihazı açar veya kapatır.
    toggleDeviceStatus: (state, action) => {

      const deviceId = action.payload;

      // İlgili cihaz bulunur.
      const device = state.devices.find(d => d.id === deviceId);

      if (device) {

        // true -> false
        // false -> true
        device.status = !device.status;

        // Robot süpürge açılırsa temizlik başlar,
        // kapanırsa bekleme moduna geçer.
        if (device.type === 'robot_supurge') {
          device.settings.cleaningStatus =
            device.status ? 'cleaning' : 'idle';
        }

        // Akıllı kilit açılırsa locked=false,
        // kapatılırsa locked=true olur.
        if (device.type === 'kilit') {
          device.settings.locked = !device.status;
        }
      }
    },
    // Cihazın ayarlarını günceller.
    // Örneğin sıcaklık, parlaklık, ses seviyesi gibi değerler burada değiştirilir.
    updateDeviceSettings: (state, action) => {

      // Güncellenecek cihazın ID'si ve yeni ayarlar alınır.
      const { id, settings } = action.payload;

      // İlgili cihaz bulunur.
      const device = state.devices.find(d => d.id === id);

      if (device) {

        // Spread operatörü (...) kullanılarak
        // eski ayarlar korunur,
        // sadece değişen ayarlar güncellenir.
        device.settings = {
          ...device.settings,
          ...settings
        };
      }
    },

    // Zamanlayıcısı olan cihazları belirli aralıklarla günceller.
    // Bu fonksiyon her birkaç saniyede bir çalıştırılır.
    tickOvenTimers: (state, action) => {

      // Listedeki bütün cihazlar tek tek kontrol edilir.
      state.devices.forEach(device => {

        // ============================================================
        // 1. FIRIN
        // ============================================================

        // Fırın açıksa ve zamanlayıcısı çalışıyorsa
        if (
          device.type === 'firin' &&
          device.status &&
          device.settings.timer > 0
        ) {

          // Sayaç 1 azaltılır.
          device.settings.timer -= 1;

          // Süre bittiyse
          if (device.settings.timer === 0) {

            // Fırın otomatik kapanır.
            device.status = false;

            // Bildirim gönderilebilmesi için flag oluşturulur.
            device.settings.timerEnded = true;
          }
        }

        // ============================================================
        // 2. KAHVE MAKİNESİ
        // ============================================================

        if (
          device.type === 'kahve_makinesi' &&
          device.status
        ) {

          // İlk kez çalışıyorsa progress oluşturulur.
          if (device.settings.progress === undefined) {
            device.settings.progress = 0;
          }

          // Her çalışmada ilerleme %20 artırılır.
          device.settings.progress += 20;

          // %100 olunca kahve hazırdır.
          if (device.settings.progress >= 100) {

            // Makine otomatik kapanır.
            device.status = false;

            // Progress sıfırlanır.
            device.settings.progress = 0;

            // Bildirim gönderilebilmesi için flag oluşturulur.
            device.settings.coffeeReady = true;
          }
        }

        // ============================================================
        // 3. ÇAMAŞIR MAKİNESİ
        // ============================================================

        if (
          device.type === 'camasir_makinesi' &&
          device.status
        ) {

          // Kalan süre varsa azaltılır.
          if (device.settings.remainingTime > 0) {

            device.settings.remainingTime =
              Math.max(
                0,
                device.settings.remainingTime - 5
              );

            // Süre bittiyse cihaz kapanır.
            if (device.settings.remainingTime === 0) {

              device.status = false;

              // Program bitti bilgisi tutulur.
              device.settings.programEnded = true;
            }
          }
        }

        // ============================================================
        // 4. BULAŞIK MAKİNESİ
        // ============================================================

        if (
          device.type === 'bulasik_makinesi' &&
          device.status
        ) {

          if (device.settings.remainingTime > 0) {

            device.settings.remainingTime =
              Math.max(
                0,
                device.settings.remainingTime - 5
              );

            if (device.settings.remainingTime === 0) {

              device.status = false;

              // Program tamamlandı bilgisi tutulur.
              device.settings.programEnded = true;
            }
          }
        }

        // ============================================================
        // 5. ROBOT SÜPÜRGE
        // ============================================================

        if (
          device.type === 'robot_supurge' &&
          device.status &&
          device.settings.cleaningStatus === 'cleaning'
        ) {

          // Pil yeterliyse temizlik devam eder.
          if (device.settings.battery > 10) {

            // Pil yavaş yavaş azalır.
            device.settings.battery =
              Math.max(
                0,
                device.settings.battery - 2
              );

            // Rastgele temizlik tamamlanabilir.
            if (Math.random() < 0.15) {

              device.status = false;

              device.settings.cleaningStatus = 'idle';

              device.settings.cleaningCompleted = true;
            }

          } else {

            // Pil azaldığında robot otomatik olarak durur.
            device.status = false;

            device.settings.cleaningStatus = 'idle';

            device.settings.cleaningCompleted = true;
          }
        }

      });
    },

    // Fırın bildirimi gösterildikten sonra
    // timerEnded bilgisi temizlenir.
    clearOvenTimerEndFlag: (state, action) => {

      const deviceId = action.payload;

      const device = state.devices.find(d => d.id === deviceId);

      if (device) {

        if (device.type === 'firin') {

          delete device.settings.timerEnded;
        }
      }
    }
  }
});

// Reducer fonksiyonları dışarı aktarılır.
export const {
  addDevice,
  editDevice,
  deleteDevice,
  toggleDeviceStatus,
  updateDeviceSettings,
  tickOvenTimers,
  clearOvenTimerEndFlag
} = devicesSlice.actions;

// Redux Thunk
// Cihaz açma/kapama işlemini yönetir.
// Reducer içerisine yazamayacağımız kontroller burada yapılır.
export const toggleDevice = (deviceId) => (dispatch, getState) => {

  // Redux Store'un güncel hali alınır.
  const state = getState();

  // Giriş yapan kullanıcı bilgisi alınır.
  const user = state.auth.user;

  // Sistemdeki bütün cihazlar alınır.
  const devices = state.devices.devices;

  // Açılıp/kapatılacak cihaz bulunur.
  const device = devices.find(d => d.id === deviceId);

  // Cihaz bulunamazsa fonksiyon sonlandırılır.
  if (!device) return;

  // Cihazın mevcut durumu alınır.
  const currentStatus = device.status;

  // Yeni durum hesaplanır.
  // true ise false
  // false ise true olacaktır.
  const nextStatus = !currentStatus;

  // ============================================================
  // AKILLI KAHVE MAKİNESİ KONTROLÜ
  // ============================================================
  // Kahve makinesi çalışmadan önce bağlı olduğu
  // akıllı fiş açık mı kontrol edilir.
  if (device.id === 'dev-17' && nextStatus === true) {

    // Akıllı fiş bulunur.
    const plug = devices.find(d => d.id === 'dev-11');

    // Fiş kapalıysa kahve makinesi çalıştırılmaz.
    if (plug && !plug.status) {

      // Kullanıcıya hata bildirimi gösterilir.
      toast.error(
        'Kahve makinesini çalıştırmak için önce akıllı fişi açmalısınız.'
      );

      // Başarısız işlem Activity Log'a kaydedilir.
      const logMessage =
        'Akıllı Kahve Makinesi çalıştırılamadı: Bağlı olan akıllı fiş kapalı.';

      dispatch(
        addActivityLog({
          userName: user ? user.name : 'Sistem',
          action: logMessage,
          targetName: device.name,
          targetType: device.type,
          roomName: device.room,
          category: 'Cihaz',
          status: 'error'
        })
      );

      // İşlem burada sonlandırılır.
      return;
    }
  }

  // ============================================================
  // CİHAZ DURUMUNU DEĞİŞTİR
  // ============================================================

  // Reducer çağrılarak cihaz açılır veya kapatılır.
  dispatch(toggleDeviceStatus(deviceId));

  // ============================================================
  // İŞLEMİ AKTİVİTE GÜNLÜĞÜNE KAYDET
  // ============================================================

  // Kullanıcıya gösterilecek işlem açıklaması hazırlanır.
  const actionText =
    `${device.name} ${nextStatus ? 'açıldı' : 'kapatıldı'}.`;

  // İşlem Activity Logs sayfasına kaydedilir.
  dispatch(
    addActivityLog({
      userName: user ? user.name : 'Merve Yılmaz',
      action: actionText,
      targetName: device.name,
      targetType: device.type,
      roomName: device.room,
      category: 'Cihaz',
      status: 'success'
    })
  );

  // ============================================================
  // AKILLI FİŞ KAPATILDIĞINDA
  // KAHVE MAKİNESİNİ DE OTOMATİK KAPAT
  // ============================================================

  // Eğer kapatılan cihaz akıllı fiş ise
  if (device.id === 'dev-11' && nextStatus === false) {

    // Bağlı kahve makinesi bulunur.
    const coffeeMachine =
      devices.find(d => d.id === 'dev-17');

    // Kahve makinesi çalışıyorsa
    if (coffeeMachine && coffeeMachine.status) {

      // Otomatik olarak kapatılır.
      dispatch(toggleDeviceStatus('dev-17'));

      // Bu işlem de Activity Log'a kaydedilir.
      const cascadeText =
        `${coffeeMachine.name} otomatik olarak kapatıldı (Bağlı olduğu akıllı fiş kapatıldığı için).`;

      dispatch(
        addActivityLog({
          userName: 'Sistem',
          action: cascadeText,
          targetName: coffeeMachine.name,
          targetType: coffeeMachine.type,
          roomName: coffeeMachine.room,
          category: 'Cihaz',
          status: 'info'
        })
      );
    }
  }
};

// Reducer Store'a eklenmek üzere dışarı aktarılır.
export default devicesSlice.reducer;