import * as SecureStore from 'expo-secure-store';

const KEY = 'claude_api_key';

export const apiKeyStorage = {
  save: (key: string) => SecureStore.setItemAsync(KEY, key),
  load: () => SecureStore.getItemAsync(KEY),
  clear: () => SecureStore.deleteItemAsync(KEY),
};
