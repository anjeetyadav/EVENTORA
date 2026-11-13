export type AuthFormState = {
  tone: "error" | "info" | "success" | null;
  message: string;
};

export const initialAuthFormState: AuthFormState = {
  tone: null,
  message: "",
};
