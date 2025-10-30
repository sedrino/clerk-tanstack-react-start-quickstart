import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { auth, clerkClient } from '@clerk/tanstack-react-start/server'
import {
  UserButton,
  SignInButton,
  SignOutButton,
  SignedIn,
  SignedOut,
} from '@clerk/tanstack-react-start'

const authStateFn = createServerFn({ method: 'GET' }).handler(async () => {
  // Use `auth()` to access `isAuthenticated` and the user's ID
  const { isAuthenticated, userId } = await auth()

  // Protect the server function by checking if the user is signed in

  // Get the user's full `Backend User` object

  return { userId }
})

export const Route = createFileRoute('/')({
  component: Home,
  beforeLoad: () => authStateFn(),
  loader: async ({ context }) => {
    return { userId: context.userId }
  },
})

function Home() {
  const state = Route.useLoaderData()

  return (
    <div>
      <h1>Welcome, {state.userId}!</h1>
      <Link to="/page">Go to "/page"</Link>
      <SignedIn>
        <UserButton />
      </SignedIn>
      <SignedOut>
        <SignInButton mode="modal" oauthFlow="popup">
          <button>Sign in</button>
        </SignInButton>
      </SignedOut>
    </div>
  )
}
