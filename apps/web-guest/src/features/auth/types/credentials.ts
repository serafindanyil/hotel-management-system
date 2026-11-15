export type Credentials = { email: string; password: string };

export type CredentialsFormValues = Credentials & { name?: string };

export type CredentialsFormVariant = 'signIn' | 'signUp';
