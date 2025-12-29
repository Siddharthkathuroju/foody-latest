import { redirect } from "next/navigation"
import { Header } from "@/components/header"
import { getUserProfile } from "@/lib/database"
import { createClient } from "@/lib/supabase/server"
import ProfileForm from "@/components/profile-form"

export default async function ProfilePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    // If not authenticated, redirect to home (or login)
    redirect("/")
  }

  const profile = await getUserProfile()

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-4">Your Profile</h1>
        <p className="text-muted-foreground mb-6">View and update your profile information.</p>
        <ProfileForm profile={profile} />
      </main>
    </div>
  )
}
