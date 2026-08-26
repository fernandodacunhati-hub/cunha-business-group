import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      nome,
      empresa,
      cargo,
      whatsapp,
      email,
      segmento,
      mensagem,
    } = body;

    if (!nome || !email || !mensagem) {
      return NextResponse.json(
        {
          success: false,
          message: "Preencha os campos obrigatórios.",
        },
        { status: 400 }
      );
    }

    /*
     * Por enquanto vamos validar e preparar os dados.
     *
     * O envio real do e-mail será conectado através
     * de um serviço SMTP/e-mail transacional.
     */

    console.log("NOVO CONTATO — CUNHA BUSINESS GROUP");

    console.log({
      nome,
      empresa,
      cargo,
      whatsapp,
      email,
      segmento,
      mensagem,
      destino: "cunhabusinessgroup@gmail.com",
    });

    return NextResponse.json({
      success: true,
      message: "Mensagem recebida com sucesso.",
    });
  } catch (error) {
    console.error("Erro ao processar contato:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Não foi possível enviar a mensagem.",
      },
      { status: 500 }
    );
  }
}