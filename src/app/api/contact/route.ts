import { Resend } from "resend";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const mode = body.mode === "demo" ? "Demo" : "Prenotazione studio";
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { error: "Inserisci nome ed email validi." },
        { status: 400 },
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "Il servizio email non è ancora configurato." },
        { status: 503 },
      );
    }

    const resend = new Resend(apiKey);
    const from = process.env.RESEND_FROM ?? "LAKEA Records <onboarding@resend.dev>";
    const recipient = process.env.CONTACT_EMAIL ?? "info.lakearecords@gmail.com";

    const details = [
      ["Tipo", mode],
      ["Nome", name],
      ["Email", email],
      ["Servizio", String(body.service ?? "")],
      ["Periodo", String(body.period ?? "")],
      ["Link demo", String(body.demo ?? "")],
      ["Genere / riferimenti", String(body.genre ?? "")],
      ["Messaggio", message],
    ]
      .filter(([, value]) => value)
      .map(([label, value]) => `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</p>`)
      .join("");

    const { error } = await resend.emails.send({
      from,
      to: [recipient],
      replyTo: [email],
      subject: `LAKEA Records — ${mode} — ${name}`,
      html: `<div style="font-family:sans-serif;color:#161412">${details}</div>`,
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json(
        { error: "Invio non riuscito. Riprova tra poco." },
        { status: 502 },
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return Response.json(
      { error: "Impossibile inviare il messaggio." },
      { status: 500 },
    );
  }
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
