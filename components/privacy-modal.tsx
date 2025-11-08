"use client"

import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PrivacyModalProps {
  isOpen: boolean
  onClose: () => void
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-background rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold">🪷 Aviso de Privacidad – Florería Lourdes</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 space-y-6 text-sm leading-relaxed">
          <p className="text-muted-foreground">
            <strong>Última actualización:</strong> 1/11/2025
          </p>

          <p>
            En Florería Lourdes, respetamos su privacidad y estamos comprometidos con la protección de los datos
            personales de nuestros clientes, proveedores y visitantes de nuestro sitio web www.florerialourdes.com
          </p>

          <p>
            Este Aviso de Privacidad describe cómo recopilamos, utilizamos, almacenamos y protegemos la información
            personal que usted nos proporciona al utilizar nuestros servicios o visitar nuestro sitio web.
          </p>

          <div>
            <h3 className="font-semibold text-base mb-2">1. Responsable del Tratamiento de Datos</h3>
            <p>
              Florería Lourdes, es responsable del tratamiento de sus datos personales conforme a los principios de
              licitud, consentimiento, información, calidad, finalidad, lealtad, proporcionalidad y responsabilidad
              establecidos por la ley aplicable.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-2">2. Datos Personales que Recabamos</h3>
            <p className="mb-2">Podemos solicitarle los siguientes datos personales:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Nombre completo</li>
              <li>Teléfono y/o WhatsApp</li>
              <li>Correo electrónico</li>
              <li>Dirección de envío</li>
            </ul>
            <p className="mt-3 mb-2">
              Además, cuando visita nuestro sitio web, podemos recopilar automáticamente información técnica como:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Dirección IP</li>
              <li>Tipo de navegador y dispositivo</li>
              <li>Páginas visitadas y tiempo de permanencia</li>
              <li>Cookies y tecnologías similares</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-2">3. Finalidades del Tratamiento</h3>
            <p className="mb-2">Sus datos personales serán utilizados para las siguientes finalidades:</p>
            <p className="font-medium mt-3 mb-1">Finalidades primarias:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Procesar y entregar pedidos de flores y arreglos.</li>
              <li>Facturación y cobro.</li>
              <li>Atención al cliente y seguimiento de pedidos.</li>
              <li>Comunicación sobre el estado de su compra.</li>
            </ul>
            <p className="font-medium mt-3 mb-1">Finalidades secundarias (opcionales):</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Envío de promociones, descuentos y novedades.</li>
              <li>Encuestas de satisfacción y mejora de servicios.</li>
            </ul>
            <p className="mt-3">
              Usted puede negar su consentimiento para las finalidades secundarias enviando un correo a:{" "}
              <a href="mailto:florería.lourdess@gmail.com" className="text-primary hover:underline">
                florería.lourdess@gmail.com
              </a>
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-2">4. Transferencia de Datos</h3>
            <p className="mb-2">
              Florería Lourdes no venderá ni compartirá sus datos personales con terceros, salvo en los siguientes
              casos:
            </p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>
                Proveedores de servicios que participan en la entrega o cobro de pedidos (mensajería, pasarelas de pago,
                etc.).
              </li>
              <li>Autoridades competentes, en cumplimiento de obligaciones legales.</li>
            </ul>
            <p className="mt-3">
              En todos los casos, nos aseguramos de que dichos terceros mantengan la confidencialidad y seguridad de sus
              datos.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-2">5. Uso de Cookies</h3>
            <p>
              Nuestro sitio web utiliza cookies para mejorar la experiencia del usuario, analizar el tráfico y recordar
              preferencias. Usted puede configurar su navegador para rechazar las cookies; sin embargo, algunas
              funciones del sitio pueden verse afectadas.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-2">
              6. Derechos ARCO (Acceso, Rectificación, Cancelación y Oposición)
            </h3>
            <p className="mb-2">Usted tiene derecho a:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Acceder a sus datos personales.</li>
              <li>Rectificarlos si son inexactos o incompletos.</li>
              <li>Cancelarlos cuando considere que no se requieren para alguna finalidad.</li>
              <li>Oponerse al tratamiento para fines específicos.</li>
            </ul>
            <p className="mt-3">
              Para ejercer estos derechos, envíe una solicitud a:{" "}
              <a href="mailto:florería.lourdess@gmail.com" className="text-primary hover:underline">
                florería.lourdess@gmail.com
              </a>
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-2">7. Seguridad de la Información</h3>
            <p>
              Adoptamos medidas de seguridad técnicas, administrativas y físicas para proteger sus datos personales
              contra pérdida, uso indebido o acceso no autorizado.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-2">8. Modificaciones al Aviso de Privacidad</h3>
            <p>
              Florería Lourdes se reserva el derecho de modificar este Aviso de Privacidad en cualquier momento. Las
              actualizaciones estarán disponibles en nuestro sitio web www.florerialourdes.com
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-2">9. Contacto</h3>
            <p className="mb-2">Si tiene dudas o comentarios sobre este Aviso de Privacidad, puede contactarnos en:</p>
            <ul className="space-y-1">
              <li>
                📧{" "}
                <a href="mailto:floreria.lourdess@gmail.com" className="text-primary hover:underline">
                  floreria.lourdess@gmail.com
                </a>
              </li>
              <li>📞 +51 992094756</li>
              <li>🏠 Jr. Montevideo 883 Psto 2018 2do Nivel - Lima</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t p-6 flex justify-end">
          <Button onClick={onClose}>Cerrar</Button>
        </div>
      </div>
    </div>
  )
}
