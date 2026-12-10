import axios from 'axios';
import { GoogleOAuthProvider, useGoogleLogin } from '@react-oauth/google';

const GOOGLE_CLIENT_ID = "517694794763-1o1f9a0rtgvd8681mm3nu1urvg20rskv.apps.googleusercontent.com";

const CustomGoogleButton = () => {
  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        // Ahora recibes access_token en lugar de credential
        const { data } = await axios.post("https://springboot-docker-i0es.onrender.com/api/auth/google", {
          token: tokenResponse.access_token,
        });

        localStorage.setItem("token", data.token);
        console.log("Login exitoso:", data);
      } catch (error) {
        console.error("Error al autenticar:", error.response?.data || error.message);
      }
    },
    onError: () => console.log("Error en el login con Google"),
  });

  return (
    <button
      onClick={() => login()}
      style={{
        padding: "10px 20px",
        backgroundColor: "#1a73e8",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold",
      }}
    >
      Continuar con Google
    </button>
  );
};

export const App = () => {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div>
        <h1>App</h1>
        <CustomGoogleButton />
      </div>
    </GoogleOAuthProvider>
  );
};