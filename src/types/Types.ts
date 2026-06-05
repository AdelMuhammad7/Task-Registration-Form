export type RegistrationFormProps = {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  name: string;
  setName: React.Dispatch<React.SetStateAction<string>>;
  email: string;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
  password: string;
  setPassword: React.Dispatch<React.SetStateAction<string>>;
  confirmPassword: string;
  setConfirmPassword: React.Dispatch<React.SetStateAction<string>>;
  handleCover: () => void;
  handleUncover: () => void;
};

export type MessageAlertProps = {
  openMsg: boolean;
  msgType: string;
  message: string;
  setOpenMsg: React.Dispatch<React.SetStateAction<boolean>>;
};

export type CoveringEyesProps = {
  isCoveringEyes: boolean;
};