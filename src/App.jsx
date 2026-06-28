import React, { useEffect } from 'react';

// React Router bileşenleri
// Sayfalar arasında yönlendirme yapmak için kullanılır.
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Redux Store'a erişmek için kullanılan hook'lar
import { useSelector, useDispatch } from 'react-redux';

// Toast (bildirim) sistemi
import { Toaster } from 'react-hot-toast';

// Giriş yaptıktan sonra kullanılan ana sayfa düzeni
import MainLayout from './layout/MainLayout';

// Login, Şifre Sıfırla gibi sayfaların düzeni
import AuthLayout from './layout/AuthLayout';

// Kullanıcı giriş yapmamışsa ilgili sayfaya erişmesini engeller.
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import Rooms from './pages/Rooms';
import Devices from './pages/Devices';
import DeviceDetail from './pages/DeviceDetail';
import Energy from './pages/Energy';
import Security from './pages/Security';
import About from './pages/About';
import Contact from './pages/Contact';

import FamilyManagement from './pages/FamilyManagement';
import Scenes from './pages/Scenes';
import Automations from './pages/Automations';
import Notifications from './pages/Notifications';
import ActivityLogs from './pages/ActivityLogs';
import Analytics from './pages/Analytics';
import DeviceHealth from './pages/DeviceHealth';
import Reports from './pages/Reports';
import SmartSuggestions from './pages/SmartSuggestions';

// Tema otomatik değişimi
import { checkAutoThemeTick } from './store/slices/themeSlice';

// Cihaz sayaçları
import {
  tickOvenTimers,
  updateDeviceSettings,
  clearOvenTimerEndFlag
} from './store/slices/devicesSlice';

// Activity Log
import { addActivityLog } from './store/slices/activityLogsSlice';

// Bildirim sistemi
import { addNotification } from './store/slices/notificationsSlice';

// Toast gösterme fonksiyonu
import toast from 'react-hot-toast';



function App() {

  // Redux'a action gönderebilmek için kullanılır.
  const dispatch = useDispatch();

  // Theme bilgisi Redux Store'dan okunur.
  const { theme } = useSelector(
    (state) => state.theme
  );

  // Otomasyon listesi okunur.
  const { automations } = useSelector(
    (state) => state.automations
  );

  // Cihaz listesi okunur.
  const { devices } = useSelector(
    (state) => state.devices
  );



  // ======================================================
  // TEMA YÖNETİMİ
  // ======================================================
  // Theme değiştiğinde HTML elementine
  // dark veya light class'ı eklenir.
  // Böylece TailwindCSS temayı otomatik uygular.
  useEffect(() => {

    // Sayfanın en üst HTML elementi alınır.
    const root = window.document.documentElement;

    // Eğer tema dark ise
    if (theme === 'dark') {

      // dark class'ı eklenir.
      root.classList.add('dark');

      // light class'ı kaldırılır.
      root.classList.remove('light');

    } else {

      // Aynı işlemin tersi yapılır.
      root.classList.add('light');
      root.classList.remove('dark');
    }

  }, [theme]);



  // ======================================================
  // CİHAZ TAMAMLANMA KONTROLLERİ
  // ======================================================
  // Redux'taki cihazlar değiştiğinde çalışır.
  //
  // Amaç:
  // Süresi biten cihazları kontrol etmek,
  // kullanıcıya Toast göstermek,
  // Bildirim oluşturmak
  // ve ilgili flag'i temizlemek.
  useEffect(() => {

    // Listedeki bütün cihazlar tek tek kontrol edilir.
    devices.forEach(device => {

      // ==================================================
      // FIRIN
      // ==================================================
      if (
        device.type === 'firin' &&
        device.settings?.timerEnded
      ) {

        // Toast gösterilir.
        toast.success(
          `${device.name}: Pişirme süresi tamamlandı! Fırın kapatıldı.`,
          {
            icon: '🍳',
            duration: 4000
          }
        );

        // Bildirim oluşturulur.
        dispatch(
          addNotification({
            title: "Fırın Pişirme Tamamlandı",
            message:
              `${device.name} pişirme süresi bitti ve güvenliğiniz için otomatik olarak kapatıldı.`,
            type: "success",
            category: "Sistem"
          })
        );

        // Aynı bildirim tekrar oluşmaması için
        // timerEnded bilgisi temizlenir.
        dispatch(
          clearOvenTimerEndFlag(device.id)
        );
      }



      // ==================================================
      // KAHVE MAKİNESİ
      // ==================================================
      if (
        device.type === 'kahve_makinesi' &&
        device.settings?.coffeeReady
      ) {

        toast.success(
          `${device.name}: Kahveniz hazır.`,
          {
            icon: '☕',
            duration: 4000
          }
        );

        dispatch(
          addNotification({
            title: "Kahve Hazır",
            message:
              `${device.name} kahve demleme işlemini tamamladı.`,
            type: "success",
            category: "Sistem"
          })
        );

        // Flag tekrar false yapılır.
        dispatch(
          updateDeviceSettings({
            id: device.id,
            settings: {
              coffeeReady: false
            }
          })
        );
      }

      // Aynı mantık aşağıdaki cihazlarda da uygulanır.

      // Çamaşır Makinesi

      // Bulaşık Makinesi

      // Robot Süpürge

      // Hepsinde:
      // Flag kontrol edilir
      // Toast gösterilir
      // Notification oluşturulur
      // Flag sıfırlanır.

    });

  }, [devices, dispatch]);

  // Tick timers (Time-based theme sync & Oven simulation countdown)
  // ======================================================
  // ZAMANLAYICI (TIMER) YÖNETİMİ
  // ======================================================
  // Bu useEffect uygulama açıldığında yalnızca bir kez çalışır.
  //
  // Burada iki farklı zamanlayıcı oluşturuluyor:
  // 1) Otomatik tema kontrolü
  // 2) Cihaz sayaçlarının çalıştırılması
  useEffect(() => {

    // ------------------------------------------------------
    // Tema Kontrolü
    // ------------------------------------------------------
    // Her 30 saniyede bir sistem saati kontrol edilir.
    // Eğer otomatik tema açıksa Light/Dark tema değiştirilir.
    const themeInterval = setInterval(() => {

      dispatch(checkAutoThemeTick());

    }, 30000);



    // ------------------------------------------------------
    // Cihaz Sayaçları
    // ------------------------------------------------------
    // Her 5 saniyede bir cihazların zamanlayıcıları güncellenir.
    //
    // Örneğin:
    // Fırın
    // Kahve Makinesi
    // Çamaşır Makinesi
    // Bulaşık Makinesi
    // Robot Süpürge
    //
    // Süreleri azaltılır.
    const ovenInterval = setInterval(() => {

      dispatch(tickOvenTimers());

    }, 5000);



    // Sayfa ilk açıldığında da tema kontrolü yapılır.
    dispatch(checkAutoThemeTick());



    // ======================================================
    // Cleanup
    // ======================================================
    // Component kapandığında interval'lar temizlenir.
    //
    // Böylece
    // Memory Leak oluşmaz.
    // Gereksiz çalışan timer kalmaz.
    return () => {

      clearInterval(themeInterval);

      clearInterval(ovenInterval);

    };

  }, [dispatch]);



  // ======================================================
  // OTOMASYON SİMÜLASYONU
  // ======================================================
  //
  // Gerçek hayatta sensörlerden veri gelir.
  //
  // Bizim projemizde Backend olmadığı için
  // bunu belirli aralıklarla rastgele simüle ediyoruz.
  useEffect(() => {

    const automationInterval = setInterval(() => {

      // Bütün otomasyon kuralları dolaşılır.
      automations.forEach(rule => {

        // Pasif otomasyonlar çalıştırılmaz.
        if (!rule.status) return;



        // ==================================================
        // Hareket Algılandığında Işık Aç
        // ==================================================
        if (rule.id === 'auto-2') {

          // %25 ihtimalle hareket algılanmış gibi davranılır.
          if (Math.random() < 0.25) {

            // Salon lambası bulunur.
            const lamp =
              devices.find(d => d.id === 'dev-1');

            // Lamba kapalıysa
            if (lamp && !lamp.status) {

              // Açılır.
              dispatch(
                updateDeviceSettings({

                  id: 'dev-1',

                  settings: {
                    status: true,
                    brightness: 100
                  }

                })
              );

              // Kullanıcıya bildirim gönderilir.
              dispatch(
                addNotification({

                  title: "Hareket Algılandı!",

                  message:
                    "Bahçe kamerasında hareket algılandı. Salon ışıkları açıldı.",

                  type: "warning",

                  category: "Güvenlik"

                })
              );

              // Activity Log oluşturulur.
              dispatch(
                addActivityLog({

                  user: "Otomasyon",

                  action: "Salon ışığını açtı",

                  category: "Otomasyon",

                  details:
                    "Kural: Hareket Algılandığında Işık Aç",

                  importance: "normal"

                })
              );

              // Toast gösterilir.
              toast(
                "Kural tetiklendi: Salon lambası açıldı!",
                {
                  icon: "🤖"
                }
              );

            }

          }

        }



        // ==================================================
        // Mutfak Isısı Yükselirse Alarm Ver
        // ==================================================
        if (rule.id === 'auto-4') {

          // %15 ihtimalle sıcaklık alarmı oluşur.
          if (Math.random() < 0.15) {

            dispatch(
              addNotification({

                title:
                  "Aşırı Mutfak Sıcaklığı",

                message:
                  "Mutfak sıcaklığı 36.5°C ölçüldü.",

                type: "warning",

                category: "Güvenlik"

              })
            );

            dispatch(
              addActivityLog({

                user: "Dedektör",

                action:
                  "Mutfak sıcaklık alarmı verdi",

                category: "Güvenlik",

                details: "36.5°C",

                importance: "kritik"

              })
            );

            toast.error(
              "Mutfak sıcaklığı kritik seviyeye ulaştı!"
            );

          }

        }

      });

    }, 40000);



    // ======================================================
    // SENSÖR SİMÜLASYONU
    // ======================================================
    //
    // Her 50 saniyede bir
    // rastgele sensör olayları oluşturulur.
    const sensorInterval = setInterval(() => {

      // %10 ihtimalle pencere açık uyarısı oluşturulur.
      if (Math.random() < 0.1) {

        dispatch(
          addNotification({

            title:
              "Pencere Açık",

            message:
              "Yatak odası penceresi uzun süredir açık.",

            type: "warning",

            category: "Güvenlik"

          })
        );

      }

    }, 50000);



    // Component kapanırken
    // bütün interval'lar temizlenir.
    return () => {

      clearInterval(automationInterval);

      clearInterval(sensorInterval);

    };

  }, [automations, devices, dispatch]);

  return (


    // React Router'ın çalışabilmesi için
    // bütün uygulama BrowserRouter içerisine alınır.
    <BrowserRouter>



      {/* 
         Uygulamadaki bütün toast bildirimlerini yöneten bileşen.
         Bir kez burada tanımlanır ve tüm sayfalarda kullanılabilir.
      */}
      <Toaster

        // Bildirim ekranın sağ üst köşesinde gösterilir.
        position="top-right"

        toastOptions={{

          // Toast'ın genel CSS sınıfları
          className:
            'glass-panel text-slate-800 dark:text-slate-100 border border-slate-200/50 dark:border-slate-800/50 text-xs font-semibold rounded-2xl shadow-xl',

          // Bildirimin ekranda kalacağı süre
          duration: 3500,

          // Genel stil ayarları
          style: {

            background: 'rgba(255,255,255,0.85)',

            color: '#3f2a35',

            border: '1px solid #f8d7e7'
          },

          // Başarılı bildirim ikonu
          success: {

            iconTheme: {

              primary: '#ec6fa7',

              secondary: '#fff'
            }
          },

          // Hatalı bildirim ikonu
          error: {

            iconTheme: {

              primary: '#e11d48',

              secondary: '#fff'
            }
          }

        }}

      />

      <Routes>

        {/*

        Login
        Şifre Unuttum
        Şifre Sıfırla

        sayfaları AuthLayout içerisinde çalışır.

        */}

        <Route element={<AuthLayout />}>

          <Route

            path="/login"

            element={<Login />}

          />

          <Route

            path="/forgot-password"

            element={<ForgotPassword />}

          />

          <Route

            path="/reset-password"

            element={<ResetPassword />}

          />

        </Route>

        {/*

        Bu sayfalara giriş yapılmadan erişilemez.

        ProtectedRoute önce kullanıcı giriş yapmış mı kontrol eder.

        Eğer giriş yapılmamışsa

        Login sayfasına yönlendirir.

        */}

        <Route

          element={

            <ProtectedRoute>

              <MainLayout />

            </ProtectedRoute>

          }

        >

          {/* Dashboard */}

          <Route

            path="/"

            element={<Dashboard />}

          />



          {/* Odalar */}

          <Route

            path="/rooms"

            element={<Rooms />}

          />



          {/* Cihazlar */}

          <Route

            path="/devices"

            element={<Devices />}

          />



          {/* Cihaz Detay */}

          <Route

            path="/devices/:id"

            element={<DeviceDetail />}

          />



          {/* Enerji */}

          <Route

            path="/energy"

            element={<Energy />}

          />



          {/* Güvenlik */}

          <Route

            path="/security"

            element={<Security />}

          />



          {/* Hakkımızda */}

          <Route

            path="/about"

            element={<About />}

          />



          {/* İletişim */}

          <Route

            path="/contact"

            element={<Contact />}

          />

          <Route

            path="/family"

            element={<FamilyManagement />}

          />



          <Route

            path="/scenes"

            element={<Scenes />}

          />



          <Route

            path="/automations"

            element={<Automations />}

          />



          <Route

            path="/notifications"

            element={<Notifications />}

          />



          <Route

            path="/activity-logs"

            element={<ActivityLogs />}

          />



          <Route

            path="/analytics"

            element={<Analytics />}

          />



          <Route

            path="/device-health"

            element={<DeviceHealth />}

          />



          <Route

            path="/reports"

            element={<Reports />}

          />



          <Route

            path="/suggestions"

            element={<SmartSuggestions />}

          />

        </Route>

        {/*

        Kullanıcı tanımlanmamış bir URL yazarsa

        otomatik olarak Dashboard sayfasına yönlendirilir.

        */}

        <Route

          path="*"

          element={<Navigate to="/" replace />}

        />

      </Routes>

    </BrowserRouter>

  );
}

// App bileşeni dışarı aktarılır.
export default App;
