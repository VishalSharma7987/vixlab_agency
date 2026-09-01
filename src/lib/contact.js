// Single source of truth for public contact details.
// Change these here and every component picks them up.

export const EMAIL = 'info.vixlab@gmail.com'
export const EMAIL_HREF = `mailto:${EMAIL}`

// LinkedIn.
//
// There is no public URL that opens a pre-addressed DM compose window for a
// visitor who is not signed in, and Company Pages cannot receive member DMs at
// all. The closest working behaviour is to send people to a personal profile,
// where a signed-in member sees LinkedIn's own "Message" button.
//
// Swap LINKEDIN_URL for a personal profile (https://www.linkedin.com/in/<handle>/)
// once you decide which account should receive enquiries.
export const LINKEDIN_URL = 'https://www.linkedin.com/company/vixlab/'
export const LINKEDIN_LABEL = 'LinkedIn'
