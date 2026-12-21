import { useQuery } from "@tanstack/react-query";
import { authClient } from "./auth-client";

/** The ways this user can log in: "google", "credential" (a password) or both. */
export const useLoginAccounts = (userId: string) =>
  useQuery({
    queryKey: ["login-accounts", userId],
    queryFn: async () => {
      const { data, error } = await authClient.listAccounts();
      if (error) throw new Error(error.message ?? "Could not check your login methods.");
      return data;
    },
  });
