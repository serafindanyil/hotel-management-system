import { signOutUser } from './session-sync';

export const requestSignOut = (): void => {
  void signOutUser();
};
