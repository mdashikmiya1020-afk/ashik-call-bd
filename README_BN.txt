ASHIK CALL BD — Internet Audio Call MVP
========================================
Files:
- index.html: mobile-friendly WebRTC audio calling client
- server.js: WebSocket signaling server
- package.json: Node.js dependency

How it works:
1. Deploy this Node.js server to a host that supports WebSocket.
2. Install dependencies with `npm install`, then run `npm start`.
3. Use the secure WSS address from your deployed host in the app's Server URL field.
4. Open the app on both phones, enter the SAME Room Code, connect, then one person taps the green phone button. Allow microphone permission.

Android APK:
Import index.html as an HTML/Web App in your APK builder. Enable microphone permission and HTTPS/WebSocket support.

Important limitations:
- This is app-to-app internet audio calling, not calls to ordinary SIM/PSTN numbers.
- Both users need internet and the app active. This version does not include phone-number signup/OTP, contacts, push notifications, or reliable ringing while the app is closed.
- A TURN server may be needed on some mobile networks. Production requires authentication, abuse protection, privacy controls and secure hosting.
- The included signaling server is a prototype and should not be exposed publicly without security hardening.
