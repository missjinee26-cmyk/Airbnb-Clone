import { AuthContext, useProvideAuth } from '@/hooks';

export const UserProvider = ({ children }) => {
  const auth = useProvideAuth();

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};
