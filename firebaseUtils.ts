import { getAuth } from 'firebase/auth';

export async function getIdToken() {
  const auth = getAuth();
  const user = auth.currentUser;
  if (user) {
    return user.getIdToken();
  } else {
    throw new Error('User not authenticated');
  }
}
