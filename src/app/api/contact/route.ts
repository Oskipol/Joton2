import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { name, email, message } = await request.json();

        if (!name || !email || !message) {
            return NextResponse.json({ error: 'Wszystkie pola są wymagane.' }, { status: 400 });
        }

        const response = await fetch('https://api.brevo.com/v3/smtp/email', {
            method: 'POST',
            headers: {
                'accept': 'application/json',
                'api-key': process.env.BREVO_API_KEY!,
                'content-type': 'application/json',
            },
            body: JSON.stringify({
                sender: {
                    name: process.env.CONTACT_EMAIL_FROM_NAME || 'Formularz kontaktowy',
                    email: process.env.CONTACT_EMAIL_FROM,
                },
                to: [{ email: process.env.CONTACT_EMAIL_TO }],
                replyTo: { email, name },
                subject: `Nowa wiadomość z formularza kontaktowego od: ${name}`,
                textContent: `Imię i Nazwisko: ${name}\nEmail: ${email}\n\nWiadomość:\n${message}`,
            }),
        });

        if (!response.ok) {
            const err = await response.json();
            console.error('Brevo API error:', err);
            return NextResponse.json({ error: 'Nie udało się wysłać wiadomości. Spróbuj ponownie później.' }, { status: 500 });
        }

        return NextResponse.json({ success: true }, { status: 200 });
    } catch (error) {
        console.error('Błąd podczas wysyłania wiadomości:', error);
        return NextResponse.json({ error: 'Nie udało się wysłać wiadomości. Spróbuj ponownie później.' }, { status: 500 });
    }
}
