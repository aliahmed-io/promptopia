"use client";

import { SessionProvider } from 'next-auth/react'; // we need to wrap our app with SessionProvider to provide session context to the app
// without it we cannot use useSession hook in our app
// session is another name for user
// children are the components that we want to wrap with SessionProvider
// in summary this component say: “Make the session (logged in user info) available to all child components.”

const Provider = ({ children, session }) => { // children are the components that we put inside the Provider component in layout.jsx
  return (
    //This ensures any component inside can call useSession() to know if the user is logged in, their name, email, etc.
    <SessionProvider session={session}>
      {children} 
    </SessionProvider> // “Render whatever was passed inside <Provider> ... </Provider> here, inside the session context.”
  )
}

export default Provider