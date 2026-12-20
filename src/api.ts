import { Capacitor } from '@capacitor/core';
import { Browser } from '@capacitor/browser';

// In the mobile app the API lives on the live website; on the web it is same-origin.
export const API_BASE = Capacitor.isNativePlatform() ? 'https://zarbadshah.com' : '';

export async function openExternal(url: string) {
  if (Capacitor.isNativePlatform()) {
    await Browser.open({ url });
  } else {
    window.open(url, '_blank');
  }
}
