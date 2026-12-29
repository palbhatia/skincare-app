// Takes or picks a photo, shrinks it, and asks the server part of the app to look at it.
import { Platform } from 'react-native';
import Constants from 'expo-constants';
import * as ImagePicker from 'expo-image-picker';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';

export async function getPhoto(fromCamera) {
  if (fromCamera) {
    const ok = await ImagePicker.requestCameraPermissionsAsync();
    if (!ok.granted) throw new Error('The camera is turned off for this app. You can turn it on in your phone settings, or choose a photo instead.');
  }
  const options = { mediaTypes: 'images', quality: 0.8, exif: false };
  let result;
  try {
    result = fromCamera ? await ImagePicker.launchCameraAsync({ ...options, cameraType: ImagePicker.CameraType.front }) : await ImagePicker.launchImageLibraryAsync(options);
  } catch {
    throw new Error(fromCamera ? 'No camera found. The Simulator does not have one, so choose a photo instead.' : 'That photo could not be opened. Try another one.');
  }
  if (result.canceled) return null;
  const a = result.assets[0];
  // 1200 px is enough to see skin clearly. Saving it again also drops location data from the file.
  const context = ImageManipulator.manipulate(a.uri);
  if (Math.max(a.width, a.height) > 1200) context.resize(a.width >= a.height ? { width: 1200 } : { height: 1200 });
  const image = await context.renderAsync();
  const saved = await image.saveAsync({ format: SaveFormat.JPEG, compress: 0.8, base64: true });
  return { uri: saved.uri, base64: saved.base64.replace(/^data:[^,]+,/, '') };
}

function serverBase() {
  if (process.env.EXPO_PUBLIC_API_URL) return process.env.EXPO_PUBLIC_API_URL.replace(/\/$/, '');
  if (Platform.OS === 'web') return '';
  const host = Constants.expoConfig?.hostUri;
  return host ? `http://${host}` : 'http://localhost:8081';
}

export async function checkPhoto({ base64, text }) {
  let res;
  try {
    res = await fetch(`${serverBase()}/api/analyze`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ image: base64, text }) });
  } catch {
    throw new Error('Could not reach the photo checker. You can carry on without it.');
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error || 'The photo check did not work. You can carry on without it.');
  return data;
}
