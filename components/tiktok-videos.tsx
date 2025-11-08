"use client"

export function TikTokVideos() {
  const videos = [
    {
      id: 1,
      type: "local",
      videoUrl: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Download%20%282%29-AUm38a6J4efp45GwnPCfVDQH42V51W.mp4",
      title: "Arreglo Floral Artesanal",
      poster: "/flores-navidenas-thumbnail.jpg",
    },
    {
      id: 2,
      type: "local",
      videoUrl:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Download%283%29-POBHLFMXOPNTtoWRQuLP8y8uaaDwxO.mp4",
      title: "Arreglo Romántico de Rosas",
      poster: "/buque-novia-thumbnail.jpg",
    },
    {
      id: 3,
      type: "local",
      videoUrl:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Download%285%29-9aNCgym62aL0GsWSYFzHCsxHr3J0bJ.mp4",
      title: "Arreglo Elegante Blanco y Verde",
      poster: "/flores-amarillas-thumbnail.jpg",
    },
    {
      id: 4,
      type: "local",
      videoUrl:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Download%284%29-xfZbII4e1mUTNRL381HKguBHdnY8K0.mp4",
      title: "Flores Tropicales Vibrantes",
      poster: "/flores-secas-thumbnail.jpg",
    },
    {
      id: 5,
      type: "local",
      videoUrl:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Download%288%29-j9052rReLEQbvVUbMlY5ipgEqvj0Sp.mp4",
      title: "Arreglo Especial",
      poster: "/arreglo-dia-de-las-madres-thumbnail.jpg",
    },
    {
      id: 6,
      type: "local",
      videoUrl:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Download%2810%29-HKPBUWJkE9DTrfk9m7nidJ0H8NEaEC.mp4",
      title: "Flores para San Valentín",
      poster: "/flores-para-san-valentin-rosas-rojas-romanticas.jpg",
    },
  ]

  return (
    <section id="tiktok" className="py-16 bg-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Nuestros Videos</h2>
          <p className="text-lg text-muted-foreground">Mira nuestros hermosos arreglos florales en acción</p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {videos.map((video) => (
            <div key={video.id} className="flex flex-col items-center">
              <div className="w-72 bg-card rounded-lg overflow-hidden shadow-lg">
                <div className="aspect-[9/16] bg-muted flex items-center justify-center">
                  {video.type === "local" ? (
                    <video src={video.videoUrl} controls className="w-full h-full object-cover" poster={video.poster} />
                  ) : (
                    <div className="text-center p-4">
                      <p className="text-muted-foreground mb-2">Video de TikTok</p>
                      <p className="text-sm font-semibold text-foreground">{video.title}</p>
                      <p className="text-xs text-muted-foreground mt-2">Visita nuestro TikTok para ver más videos</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://www.tiktok.com/@artesaniaruth?is_from_webapp=1&sender_device=pc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Ver más videos en TikTok
          </a>
        </div>
      </div>
    </section>
  )
}
