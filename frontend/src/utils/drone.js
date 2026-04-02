/**
 * Drone Communication Utility
 * Relayé via le proxy FastAPI pour contourner CORS
 */

const DRONE_API = '/drone';

export const droneApi = {
  // Vol
  async takeoff() {
    const res = await fetch(`${DRONE_API}/takeoff`, { method: 'POST' });
    return res.json();
  },

  async land() {
    const res = await fetch(`${DRONE_API}/land`, { method: 'POST' });
    return res.json();
  },

  async rth() {
    const res = await fetch(`${DRONE_API}/rth`, { method: 'POST' });
    return res.json();
  },

  // Joystick (continu)
  async move(throttle, yaw, pitch, roll) {
    const res = await fetch(`${DRONE_API}/move?throttle=${throttle}&yaw=${yaw}&pitch=${pitch}&roll=${roll}`, { 
      method: 'POST' 
    });
    return res.json();
  },

  // Caméra
  async takePhoto() {
    const res = await fetch(`${DRONE_API}/photo`);
    return res.json();
  },

  async toggleRecording(start) {
    const res = await fetch(`${DRONE_API}/record?start=${start}`, { method: 'POST' });
    return res.json();
  },

  // État
  async getStatus() {
    const res = await fetch(`${DRONE_API}/status`);
    return res.json();
  },
  
  // Stream URL
  getStreamUrl() {
    // Le navigateur chargera cette URL dans une image
    // Le backend FastAPI fera le proxy MJPEG
    return `${window.location.origin}/drone/stream`;
  }
};
