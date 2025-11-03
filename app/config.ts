import Constants from 'expo-constants';

interface Extra {
  BASE_URL: string;
  MAPS_KEY: string;
}

const extra = Constants.expoConfig?.extra as Extra;

export const BASE_URL = extra.BASE_URL;
export const MAPS_KEY = extra.MAPS_KEY;
