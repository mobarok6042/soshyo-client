import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

// No baseURL: auth requests go to /api/auth/* on this site (see next.config.ts).
export const authClient = createAuthClient({
  plugins: [
    jwtClient(),
    // Keep in step with additionalFields in soshyo-server/src/auth/auth.ts.
    inferAdditionalFields({
      user: {
        role: { type: "string", required: false },
        phone: { type: "string", required: false },
        district: { type: "string", required: false },
        address: { type: "string", required: false },
        farmName: { type: "string", required: false },
        isVerified: { type: "boolean", required: false, input: false },
      },
    }),
  ],
});

export const { signIn, signUp, signOut, useSession } = authClient;
