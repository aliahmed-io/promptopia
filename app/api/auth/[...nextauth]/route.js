import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import { connectToDB } from '@utils/database';
import User from '@models/User';

const handler = NextAuth({
  providers: [ // here we allow users to sign in using one of the providers we specify
    GoogleProvider({ // we use Google as our provider
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  ],

  secret: process.env.NEXTAUTH_SECRET, // ✅ required for JWT/session encryption

  callbacks: {
    async session({ session }) { // The session callback runs every time a session is checked or created
      await connectToDB(); // ✅ ensure DB is connected before querying
      const sessionUser = await User.findOne({ email: session.user.email }); // find the user in the database using their email
      session.user.id = sessionUser._id.toString(); // add the user's id from the database to the session object
      return session; // session: information about logged-in user activity in each session
    },

    async signIn({ user }) { // this callback is called when a user signs in
      try {
        await connectToDB(); // connect to the database

        // check if a user already exists
        const userExists = await User.findOne({
          email: user.email
        });

        // if not, create a new user
        if (!userExists) {
          await User.create({ // create a new user in the database
            email: user.email,
            username: user.name.replace(/\s+/g, "").toLowerCase(), // remove spaces and convert to lowercase
            image: user.image
          });
        }

        return true; // sign in successful
      } catch (error) {
        console.error('Error signing in:', error);
        return false; // sign in failed
      }
    }
  }
});

// You export your NextAuth handler as both GET and POST because NextAuth uses both
export { handler as GET, handler as POST };
