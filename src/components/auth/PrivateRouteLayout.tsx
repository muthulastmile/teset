import { handleFethUserInfo } from "@/lib/constants/handler";
import { updateUserState } from "@/store/userSlice";
import { ReactNode, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const PrivateRouteLayout = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      navigate("/signin"); // Redirect to the dashboard or other route
    } else {
      const fetchUser = async () => {
        // Example check for token

        if (token) {
          const { success, data } = await handleFethUserInfo(token);

          if (success && data) {
            dispatch(updateUserState(data));
          } else {
            console.error("Error fetching user info:");
          }
        }
      };
      fetchUser();
    }
  }, [navigate, dispatch]);
  return <>{children}</>;
};

export default PrivateRouteLayout;
