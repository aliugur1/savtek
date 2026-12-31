import { useEffect, useMemo, useState } from "react";
import { hasSupabaseEnv, supabase } from "../lib/supabaseClient";
import { AuthContext } from "./AuthContext";

const DEMO_KEY = "savtek-demo-role";
const DEMO_USER = { id: "local", email: "admin@local" };

// Demo girişi yalnızca Supabase bağlı değilken çalışır; o durumda veriler ziyaretçinin kendi tarayıcısındadır.
const readDemoRole = () => (hasSupabaseEnv ? null : localStorage.getItem(DEMO_KEY));

export function AuthProvider({ children }) {
  const [demoRole, setDemoRole] = useState(readDemoRole);
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [starting, setStarting] = useState(hasSupabaseEnv);

  const userId = session?.user?.id;
  const role = profile && profile.userId === userId ? profile.role : null;
  // Rol gelmeden karar verilirse admin, girişten hemen sonra panele geri atılır
  const loading = starting || Boolean(userId && !role);

  useEffect(() => {
    if (!hasSupabaseEnv) return undefined;

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
      setStarting(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!userId) return undefined;
    let current = true;
    supabase.from("profiles").select("role").eq("user_id", userId).maybeSingle().then(({ data }) => {
      if (current) setProfile({ userId, role: data?.role ?? "member" });
    });
    return () => { current = false; };
  }, [userId]);

  const value = useMemo(() => {
    const setDemo = (next) => {
      if (next) localStorage.setItem(DEMO_KEY, next);
      else localStorage.removeItem(DEMO_KEY);
      setDemoRole(next);
    };

    return {
      session,
      user: hasSupabaseEnv ? session?.user ?? null : demoRole === "admin" ? DEMO_USER : null,
      isAdmin: hasSupabaseEnv ? role === "admin" : demoRole === "admin",
      loading,
      hasSupabaseEnv,
      demoRole,
      signInWithPassword: async (email, password) => {
        if (hasSupabaseEnv) return supabase.auth.signInWithPassword({ email, password });
        if (password === (import.meta.env.VITE_ADMIN_PASSWORD || "admin123")) {
          setDemo("admin");
          return { error: null };
        }
        if (email === "kaptan" && password === "kaptan123") {
          setDemo("captain");
          return { error: null };
        }
        return { error: new Error("Hatalı e-posta veya şifre.") };
      },
      signOut: async () => {
        if (hasSupabaseEnv) return supabase.auth.signOut();
        setDemo(null);
        return { error: null };
      },
    };
  }, [demoRole, loading, role, session]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
