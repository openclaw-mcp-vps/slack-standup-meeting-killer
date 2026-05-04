import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Standup Killer — Replace Daily Standups with Async Slack Updates",
  description: "Collect async standup updates in Slack and generate AI-powered daily team summary reports. No more boring daily meetings."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="27bdd726-722f-4ad4-afdd-c7e7611ed0a3"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
