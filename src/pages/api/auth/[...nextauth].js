import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text", placeholder: "demo" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials, req) {
        console.log("Authorize called with:", credentials);
        // Add logic here to look up the user from the credentials supplied
        // For now, we'll use a mock user for demonstration
        if (credentials.username === "demo" && credentials.password === "demo") {
            const user = { id: "1", name: "Demo User", email: "demo@graphline.net" }
            console.log("User authenticated:", user);
            return user
        }
        
        if (credentials.username === "user" && credentials.password === "user") {
            return { id: "2", name: "Test User", email: "user@graphline.net" }
        }

        console.log("Authentication failed");
        return null
      }
    })
  ],
  secret: process.env.NEXTAUTH_SECRET || "dev_secret_key_change_in_prod",
  callbacks: {
      async session({ session, token, user }) {
        // Send properties to the client, like an access_token from a provider.
        session.user.id = token.sub;
        return session
      }
  }
}

export default NextAuth(authOptions);

