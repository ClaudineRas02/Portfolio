// lecture/écriture des préférences visiteur ; le stockage peut être bloqué par le navigateur
export function readPreference(key, allowedValues, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return allowedValues.includes(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

export function savePreference(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // sans stockage, la préférence reste valable pour la visite en cours
  }
}
