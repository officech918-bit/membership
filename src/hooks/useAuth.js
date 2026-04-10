import { useState, useCallback } from "react";

const initialData = {
  email: "",
  verificationCode: "",
  firstName: "",
  lastName: "",
  password: "",
  confirmPassword: "",
  phone: "",
  company: "",
  address: "",
  agreedToTerms: false,
};

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [registrationData, setRegistrationData] = useState(initialData);
  const [emailVerified, setEmailVerified] = useState(false);

  const updateRegistration = useCallback((updates) => {
    setRegistrationData((prev) => ({ ...prev, ...updates }));
  }, []);

  const sendVerificationCode = useCallback(async (email) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    return true;
  }, []);

  const verifyCode = useCallback(async (code) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsLoading(false);
    if (code.length === 6) {
      setEmailVerified(true);
      return true;
    }
    return false;
  }, []);

  const submitRegistration = useCallback(async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setIsLoading(false);
    return true;
  }, []);

  const login = useCallback(async (_email, _password) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    return true;
  }, []);

  return {
    isLoading,
    registrationData,
    emailVerified,
    updateRegistration,
    sendVerificationCode,
    verifyCode,
    submitRegistration,
    login,
  };
};
