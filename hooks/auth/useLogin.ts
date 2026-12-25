// src/hooks/useLogin.ts
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { loginUser } from "../../firebase/authService"; // ✅ Make sure this exists
import { clearError, setAuthUser } from "../../store/slices/authSlice";

export const useLogin = () => {
  const dispatch = useDispatch();

  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      loginUser(email, password),
    onMutate: () => {
      dispatch(clearError());
    },
    onSuccess: (userCredential) => {
      const userData = {
        email: userCredential.user.email || null,
        uid: userCredential.user.uid,
        emailVerified: userCredential.user.emailVerified, // ✅ FIX: Add emailVerified
      };
      dispatch(setAuthUser(userData)); // ✅ FIX: Use userData instead of undefined 'user'
    },
    onError: (error: Error) => {
      console.error("Login failed:", error.message);
    },
  });
};
