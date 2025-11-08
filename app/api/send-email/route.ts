import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { nombre, email, mensaje, destinatario } = await request.json()

    // Validar datos
    if (!nombre || !email || !mensaje) {
      return NextResponse.json({ error: "Faltan campos requeridos" }, { status: 400 })
    }

    // Aquí puedes integrar un servicio de email como:
    // - SendGrid
    // - Resend
    // - Nodemailer
    // - EmailJS
    // Por ahora, simularemos el envío

    console.log("Email enviado:", {
      de: email,
      para: destinatario,
      nombre,
      mensaje,
    })

    // Respuesta exitosa
    return NextResponse.json({ success: true, message: "Email enviado correctamente" }, { status: 200 })
  } catch (error) {
    console.error("Error en send-email:", error)
    return NextResponse.json({ error: "Error al procesar la solicitud" }, { status: 500 })
  }
}
