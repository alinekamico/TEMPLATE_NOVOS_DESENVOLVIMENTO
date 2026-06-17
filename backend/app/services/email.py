import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from app.config import get_settings

settings = get_settings()


def _send(to_email: str, subject: str, html_body: str) -> None:
    msg = MIMEMultipart("alternative")
    msg["Subject"] = subject
    msg["From"] = settings.smtp_from
    msg["To"] = to_email
    msg.attach(MIMEText(html_body, "html", "utf-8"))

    with smtplib.SMTP(settings.smtp_host, settings.smtp_port) as server:
        server.ehlo()
        server.starttls()
        server.login(settings.smtp_user, settings.smtp_password)
        server.sendmail(settings.smtp_from, to_email, msg.as_string())


def send_password_reset_email(to_email: str, user_name: str, reset_token: str) -> None:
    reset_url = f"{settings.frontend_url}/reset-password/confirm?token={reset_token}"

    html = f"""
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin:0;padding:0;background-color:#EFEEE8;font-family:'Poppins',Arial,sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#EFEEE8;padding:40px 20px;">
        <tr>
          <td align="center">
            <table width="560" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:12px;border:1px solid #E0DED7;overflow:hidden;">

              <!-- Header -->
              <tr>
                <td style="background-color:#463E3F;padding:28px 40px;">
                  <p style="margin:0;font-size:22px;font-weight:700;color:#ffffff;letter-spacing:1px;">KAMI CO.</p>
                  <p style="margin:4px 0 0;font-size:12px;color:#EFEEE8;">Tecnologia da Informação</p>
                </td>
              </tr>

              <!-- Conteúdo -->
              <tr>
                <td style="padding:40px;">
                  <p style="margin:0 0 8px;font-size:20px;font-weight:600;color:#463E3F;">Redefinição de senha</p>
                  <p style="margin:0 0 24px;font-size:14px;color:#6B6263;line-height:1.6;">
                    Olá, <strong style="color:#463E3F;">{user_name}</strong>!<br>
                    Recebemos uma solicitação para redefinir a senha da sua conta.
                    Clique no botão abaixo para criar uma nova senha.
                  </p>

                  <!-- Botão -->
                  <table cellpadding="0" cellspacing="0" style="margin:0 0 24px;">
                    <tr>
                      <td style="background-color:#E2042A;border-radius:8px;">
                        <a href="{reset_url}"
                           style="display:inline-block;padding:14px 32px;font-size:14px;font-weight:600;
                                  color:#ffffff;text-decoration:none;letter-spacing:0.3px;">
                          Redefinir minha senha
                        </a>
                      </td>
                    </tr>
                  </table>

                  <!-- Aviso de expiração -->
                  <table cellpadding="0" cellspacing="0" width="100%" style="background-color:#FFF0F2;border-radius:8px;border:1px solid #F03554;margin:0 0 24px;">
                    <tr>
                      <td style="padding:12px 16px;">
                        <p style="margin:0;font-size:13px;color:#E2042A;">
                          ⏱ Este link expira em <strong>30 minutos</strong>.
                          Após esse prazo, solicite um novo link.
                        </p>
                      </td>
                    </tr>
                  </table>

                  <p style="margin:0 0 8px;font-size:13px;color:#6B6263;line-height:1.6;">
                    Se o botão não funcionar, copie e cole o link abaixo no navegador:
                  </p>
                  <p style="margin:0 0 24px;font-size:12px;color:#6B6263;word-break:break-all;">
                    {reset_url}
                  </p>

                  <p style="margin:0;font-size:13px;color:#6B6263;line-height:1.6;">
                    Se você não solicitou a redefinição de senha, ignore este e-mail.
                    Sua senha permanece a mesma.
                  </p>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="background-color:#EFEEE8;padding:20px 40px;border-top:1px solid #E0DED7;">
                  <p style="margin:0;font-size:12px;color:#6B6263;text-align:center;">
                    KAMI CO. · Tecnologia da Informação<br>
                    Este é um e-mail automático, não responda.
                  </p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
    """

    _send(
        to_email=to_email,
        subject="KAMI CO. — Redefinição de senha",
        html_body=html,
    )
