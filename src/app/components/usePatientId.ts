import { safeStorage } from './safeStorage';

export function getPatientId(): string | null {
  return safeStorage.get('healthy-page:patientId');
}
