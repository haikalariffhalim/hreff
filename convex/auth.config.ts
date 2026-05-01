// Legacy auth configuration (WorkOS disabled)
// This project uses @robelest/convex-auth for authentication.
// See convex/auth.ts for the main auth configuration.
//
// To switch to WorkOS authentication:
// 1. Create a WorkOS account at https://workos.com
// 2. Set WORKOS_CLIENT_ID in your Convex dashboard environment variables
// 3. Update siteConfig.ts: auth.mode: "workos"
// 4. Replace this file with the WorkOS auth config

const authConfig = {
  providers: [],
};

export default authConfig;
