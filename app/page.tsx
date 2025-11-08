import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Products } from "@/components/products"
import { TikTokVideos } from "@/components/tiktok-videos"
import { CustomArrangement } from "@/components/custom-arrangement"
import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Products />
      <TikTokVideos />
      <CustomArrangement />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}
