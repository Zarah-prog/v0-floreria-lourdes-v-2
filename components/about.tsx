export function About() {
  return (
    <section id="nosotros" className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-96">
            <img
              src="/florist-arranging-flowers-in-shop.jpg"
              alt="Floristería Lourdes"
              className="w-full h-full object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">Sobre Floristería Lourdes</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Con más de 15 años de experiencia, Floristería Lourdes se ha convertido en el destino preferido para
              flores preciosas y arreglos hermosos en la ciudad.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nuestro equipo de floristas expertos trabaja cada día para crear arreglos únicos que expresen tus
              sentimientos y hagan especial cada ocasión.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">15+</div>
                <p className="text-muted-foreground">Años de experiencia</p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">5000+</div>
                <p className="text-muted-foreground">Clientes satisfechos</p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">100%</div>
                <p className="text-muted-foreground">Flores preciosas</p>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">24h</div>
                <p className="text-muted-foreground">Entrega disponible</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
