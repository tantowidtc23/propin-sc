importScripts("https://www.gstatic.com/firebasejs/9.19.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.19.1/firebase-messaging-compat.js");

   /*Update with yours config*/
  const firebaseConfig = {
    apiKey: "AIzaSyB6R31FfMO5mVPjDWQznhM4GaGtJjNHYZw",
    authDomain: "propinspector-67e21.firebaseapp.com",
    databaseURL: "https://propinspector-67e21-default-rtdb.firebaseio.com",
    projectId: "propinspector-67e21",
    storageBucket: "propinspector-67e21.firebasestorage.app",
    messagingSenderId: "610994437357",
    appId: "1:610994437357:web:14869bfb8cdd4d0a6d60e4",
    measurementId: "G-QVRF8RKD31"
  };
  firebase.initializeApp(firebaseConfig);
  const messaging = firebase.messaging();


  /*messaging.onBackgroundMessage(async (payload) => {
    console.log('Received background message:', payload);

    const notificationTitle = "PropIn ME&HK";
    const notificationOptions = {
      body: payload.data.descriptionId,
      icon: '/icons/Icon-192.png',
      badge: '/icons/Icon-192.png',
//      data: payload.data,
//      click_action: payload.notification.click_action,
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
  });*/