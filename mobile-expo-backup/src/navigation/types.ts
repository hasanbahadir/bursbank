// Navigation types for the app
export type RootStackParamList = {
  NFCLogin: undefined;
  PhoneInput: {
    cardUID: string;
  };
  OTPVerification: {
    studentId: string;
    phoneNumber: string;
  };
  MainTabs: undefined;
};

export type TabParamList = {
  Dashboard: undefined;
  Transactions: undefined;
  Profile: undefined;
  Support: undefined;
};