
import { useEffect } from "react";
import { toast } from "react-toastify";
import { supabase } from "./supaBaseClient.js";
import { useAuthStore } from "./useAuthStore.js";

export function AuthSessionInitializer() {
  useEffect(() => {
    let active = true;
    let receivedAuthEvent = false;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;

      receivedAuthEvent = true;

      useAuthStore
        .getState()
        .setAuthUser(session?.user ?? null);
    });

    const restoreSession = async () => {
      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        if (!active || receivedAuthEvent) return;

        useAuthStore
          .getState()
          .setAuthUser(data.session?.user ?? null);

      } catch (error) {
        if (!active || receivedAuthEvent) return;

        toast.error(error.message || "Could not restore your session.");

        useAuthStore.getState().setAuthUser(null);
      }
    };

    restoreSession();

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  return null;
}
