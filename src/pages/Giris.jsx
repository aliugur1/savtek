import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import SEOMeta from "../components/SEOMeta";
import "../styles/giris.css";

function Giris() {
  const navigate = useNavigate();
  const {
    user,
    loading,
    signInWithPassword,
    signOut,
    hasSupabaseEnv,
    demoRole,
  } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const identifier = username.trim();
      const email = !hasSupabaseEnv || identifier.includes("@") ? identifier : `${identifier}@savtek.local`;
      const { error: authError } = await signInWithPassword(email, password);
      if (authError) {
        setError("Giriş başarısız. Kullanıcı adı/şifre kontrol edin.");
        setSubmitting(false);
        return;
      }

      setSubmitting(false);
      navigate("/panel");
    } catch {
      setError("Giriş sırasında bir hata oluştu.");
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    setError("");
    setSubmitting(true);

    try {
      await signOut();
      setSubmitting(false);
      navigate("/");
    } catch {
      setError("Çıkış sırasında bir hata oluştu.");
      setSubmitting(false);
    }
  };

  const isLoggedIn = !!user || demoRole === "captain";

  return (
    <main className="giris-page">
      <SEOMeta title="Giriş | SAVTEK" description="SAVTEK takım paneli girişi." />
      <div className="giris-backdrop" aria-hidden="true" />

      <div className="giris-card" role="region" aria-label="Panel girişi">
        <div className="giris-card-header">
          <div className="giris-logo-row">
            <img src="/logo.png" alt="SAVTEK" className="giris-logo" />
            <div className="giris-title">
              <h1>Panel Girişi</h1>
              <p>Kaptan / Üye erişimi</p>
            </div>
          </div>
        </div>

        {!hasSupabaseEnv && (
          <div className="giris-warning" role="status">
            Demo modu: veriler yalnızca bu tarayıcıda saklanır. Takım paneli için
            <strong> kaptan / kaptan123</strong> kullanabilirsin.
          </div>
        )}

        {isLoggedIn ? (
          <div className="giris-loggedin">
            <div className="giris-userline">
              <div className="giris-userlabel">Giriş yapan</div>
              <div className="giris-uservalue">
                {user?.email || user?.id || (demoRole === "captain" ? "kaptan" : "")}
              </div>
            </div>

            <div className="giris-actions">
              <button
                type="button"
                className="giris-primary"
                onClick={() => navigate("/panel")}
                disabled={loading}
              >
                Takım Panelim
              </button>
              <button
                type="button"
                className="giris-secondary"
                onClick={handleLogout}
                disabled={submitting}
              >
                {submitting ? "Çıkış..." : "Çıkış Yap"}
              </button>
            </div>

            {error && (
              <div className="giris-error" role="alert">
                {error}
              </div>
            )}
          </div>
        ) : (
          <form className="giris-form" onSubmit={handleLogin}>
            <label className="giris-label">
              Kullanıcı adı
              <input
                className="giris-input"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
                disabled={submitting}
              />
            </label>

            <label className="giris-label">
              Şifre
              <input
                className="giris-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                disabled={submitting}
              />
            </label>

            {error && (
              <div className="giris-error" role="alert">
                {error}
              </div>
            )}

            <button
              className="giris-primary"
              type="submit"
              disabled={submitting || loading}
            >
              {submitting ? "Giriş..." : "Giriş Yap"}
            </button>

            <p className="giris-footnote">
              Hesabın yoksa admin tarafından oluşturulacak.
            </p>
          </form>
        )}

        <div className="giris-footer">
          <button
            type="button"
            className="giris-link"
            onClick={() => navigate("/")}
          >
            ← Ana sayfaya dön
          </button>
        </div>
      </div>
    </main>
  );
}

export default Giris;
