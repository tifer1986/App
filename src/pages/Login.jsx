import { useRef } from "react";
import { Button } from "@/components/ui/button.jsx";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.jsx";
import { Input } from "@/components/ui/input.jsx";
import { useNavigate } from "react-router-dom";

export default function LoginScreen() {
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const email = emailRef.current.value;
    const password = passwordRef.current.value;

    console.log("Email:", email);
    console.log("Senha:", password);
    if (email && password) {
      console.log("Entrou");
      navigate("/dashboard");
    }
  };

  return (
    <div className="mobile-container flex items-center justify-center p-6">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 w-16 h-16 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xl">
              AP
            </span>
          </div>
          <CardTitle className="text-2xl font-bold text-primary">
            AssetPro
          </CardTitle>
          <p className="text-muted-foreground">Gestão de Ativos Industriais</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Input type="email" placeholder="Email" ref={emailRef} required />
            </div>
            <div>
              <Input
                type="password"
                placeholder="Senha"
                ref={passwordRef}
                required
              />
            </div>
            <Button type="submit" className="w-full">
              Entrar
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Esqueceu a senha?
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
