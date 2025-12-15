import BlurTextLink from "@/components/BlurTextLink"
import MagnetLinesLink from "@/components/MagnetLinesLink"

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-10">
      <BlurTextLink text="Hover to Reveal" />

      <MagnetLinesLink />

      <BlurTextLink
        text="Always Sharp Link"
        forceSharp
      />
    </main>
  )
}
