// CONFIGURAZIONE PUBBLICA: inserire SOLO URL e chiave publishable/anon di Supabase.
// NON inserire service_role, secret key o password.
window.GIMMART_CLOUD = {"url": "https://fsrvmrtheoqsvyxkbwfn.supabase.co", "anonKey": "sb_publishable_Iz7OzZS63K65UqeU1zycUw_Ei5AVpv0"};

window.gimmartCloudSettings = function () {
  const config = window.GIMMART_CLOUD;
  const key = config.anonKey;
  let publicKey = typeof key === 'string' && /^sb_publishable_[a-z0-9_-]+$/i.test(key);
  if (!publicKey && typeof key === 'string') {
    try {
      const payload = key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      publicKey = key.split('.').length === 3 && JSON.parse(atob(payload)).role === 'anon';
    } catch {}
  }
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(config.url) || !publicKey) {
    throw Error('Configura URL e chiave pubblica Supabase in gimmart-config.js.');
  }
  return config;
};
