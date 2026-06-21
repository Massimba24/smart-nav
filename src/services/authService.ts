import { auth } from "./firebase";

/**
 * Sign in admin with email and password
 */
export const adminLogin = async (
  email: string,
  password: string
): Promise<any> => {
  try {
    const userCredential = await auth.signInWithEmailAndPassword(email, password);
    return userCredential.user;
  } catch (error) {
    console.error("Error signing in:", error);
    throw error;
  }
};

/**
 * Create new admin account (only for super admin setup)
 */
export const createAdminAccount = async (
  email: string,
  password: string
): Promise<any> => {
  try {
    const userCredential = await auth.createUserWithEmailAndPassword(email, password);
    return userCredential.user;
  } catch (error) {
    console.error("Error creating admin account:", error);
    throw error;
  }
};

/**
 * Sign out admin
 */
export const adminLogout = async (): Promise<void> => {
  try {
    await auth.signOut();
  } catch (error) {
    console.error("Error signing out:", error);
    throw error;
  }
};

/**
 * Get current user
 */
export const getCurrentUser = (): any => {
  return auth.currentUser;
};

/**
 * Subscribe to auth state changes
 */
export const subscribeToAuthChanges = (
  callback: (user: User | null) => void
): (() => void) => {
  return onAuthStateChanged(auth, callback);
};
