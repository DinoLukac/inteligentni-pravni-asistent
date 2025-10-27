// src/features/auth/AuthButton.tsx
import * as React from "react";
import { 
  Button, 
  Card, 
  CardHeader, 
  Body1, 
  Caption1,
  Spinner
} from "@fluentui/react-components";
import { PersonAddRegular, PersonDeleteRegular, PersonRegular } from "@fluentui/react-icons";
import authService from "../../services/auth.service";
import { useAppContext } from "../../context/AppContext";

export const AuthButton: React.FC = () => {
  const { isLoading, setLoading, error, setError } = useAppContext();
  const [user, setUser] = React.useState<any>(null);

  React.useEffect(() => {
    // Proveri da li je korisnik već prijavljen
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);
  }, []);

  const handleLogin = async () => {
    try {
      setError(null);
      setLoading(true);
      const account = await authService.login();
      setUser(account);
    } catch (e: any) {
      setError({ message: e?.message || "Greška pri prijavi." });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      setError(null);
      setLoading(true);
      await authService.logout();
      setUser(null);
    } catch (e: any) {
      setError({ message: e?.message || "Greška pri odjavi." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card appearance="filled" style={{ padding: 12 }}>
      <CardHeader 
        header={<b>Autentifikacija</b>}
      />

      {isLoading && (
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <Spinner size="small" />
          <Caption1>Obrađujem...</Caption1>
        </div>
      )}

      {error && (
        <div style={{ border: "1px solid #d13438", padding: 8, borderRadius: 6, marginBottom: 12 }}>
          <Caption1 style={{ color: "#d13438" }}>Greška: {error.message}</Caption1>
        </div>
      )}

      {user ? (
        <div style={{ display: "grid", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <PersonRegular />
            <div>
              <Body1>{user.name || user.username}</Body1>
              <Caption1 style={{ color: "#666" }}>{user.email || user.localAccountId}</Caption1>
            </div>
          </div>
          <Button 
            appearance="secondary" 
            onClick={handleLogout}
            disabled={isLoading}
            icon={<PersonDeleteRegular />}
          >
            Odjavi se
          </Button>
        </div>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          <Caption1 style={{ color: "#666" }}>
            Prijavite se da koristite napredne funkcije
          </Caption1>
          <Button 
            appearance="primary" 
            onClick={handleLogin}
            disabled={isLoading}
            icon={<PersonAddRegular />}
          >
            Prijavi se sa Microsoft nalogom
          </Button>
        </div>
      )}
    </Card>
  );
};

export default AuthButton;
