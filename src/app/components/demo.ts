export const DEMO_PATIENT_KEY = 'healthy-page:demo-patient';
export const DEMO_PRO_KEY = 'healthy-page:demo-pro';

const get = (k: string) => { try { return window.localStorage.getItem(k); } catch { return null; } };
const set = (k: string, v: string) => { try { window.localStorage.setItem(k, v); } catch {} };

export const isDemoPatient = () => get(DEMO_PATIENT_KEY) === 'true';
export const isDemoPro = () => get(DEMO_PRO_KEY) === 'true';

export const enableDemoPatient = () => set(DEMO_PATIENT_KEY, 'true');
export const disableDemoPatient = () => set(DEMO_PATIENT_KEY, 'false');
export const enableDemoPro = () => set(DEMO_PRO_KEY, 'true');
export const disableDemoPro = () => set(DEMO_PRO_KEY, 'false');
