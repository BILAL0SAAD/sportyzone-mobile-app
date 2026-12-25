// src/hooks/useSignup.ts - FIXED VERSION
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { registerUser } from "../../firebase/authService";
import { clearError, setAuthUser } from "../../store/slices/authSlice";

export const useSignup = () => {
  const dispatch = useDispatch();

  return useMutation({
    mutationFn: ({
      username, // Added username
      email,
      password,
      phone,
    }: {
      username: string; // Added username type
      email: string;
      password: string;
      phone: string;
    }) => registerUser(username, email, password, phone), // Fixed order: username first
    onMutate: () => {
      dispatch(clearError());
    },
    onSuccess: (data) => {
      dispatch(
        setAuthUser({
          email: data.user.email,
          uid: data.user.uid,
          emailVerified: data.user.emailVerified,
          username: data.user.username, // Added username to state
        })
      );
    },
    onError: (error: Error) => {
      console.error("Signup failed:", error.message);
    },
  });
};
