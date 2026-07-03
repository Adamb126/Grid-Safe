// Swap-in point for a real email marketing provider (Resend, Mailchimp, etc).
//
// At MVP, subscribing only calls saveLead() (see lib/leads.ts) and does not
// forward anywhere else. When you're ready to connect a provider:
//
//   1. Implement the EmailProvider interface below (ResendProvider / MailchimpProvider).
//   2. Set the relevant API key env var (e.g. RESEND_API_KEY).
//   3. Change `getEmailProvider()` to return your implementation.
//   4. Nothing in app/api/subscribe/route.ts needs to change.

export interface EmailProvider {
  subscribe(email: string, source: string): Promise<void>;
}

class NoopEmailProvider implements EmailProvider {
  async subscribe(): Promise<void> {
    // Intentionally does nothing at MVP — signups are recorded by saveLead().
  }
}

// Example shape for later:
//
// class ResendProvider implements EmailProvider {
//   private apiKey = process.env.RESEND_API_KEY!;
//   private audienceId = process.env.RESEND_AUDIENCE_ID!;
//   async subscribe(email: string) {
//     await fetch(`https://api.resend.com/audiences/${this.audienceId}/contacts`, {
//       method: "POST",
//       headers: {
//         Authorization: `Bearer ${this.apiKey}`,
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ email }),
//     });
//   }
// }

export function getEmailProvider(): EmailProvider {
  return new NoopEmailProvider();
}
