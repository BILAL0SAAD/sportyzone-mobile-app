// src/hooks/useAuth.ts
import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { auth } from "../../firebase/config";
import { clearAuthUser, setAuthUser } from "../../store/slices/authSlice";

export const useAuth = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(
          setAuthUser({
            email: user.email || null,
            uid: user.uid,
            emailVerified: user.emailVerified, // ✅ Use actual emailVerified status
          })
        );
      } else {
        dispatch(clearAuthUser());
      }
    });

    return () => unsubscribe();
  }, [dispatch]);
};
