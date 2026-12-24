// Text for the Terms & Conditions and Privacy Policy pages.
// This is a starting layout with typical hotel wording: have it checked and adjusted before going live.
export const legalPages = {
  terms: {
    path: '/terms-and-conditions',
    meta: {
      title: 'Terms & Conditions | The Uttrayan, Chakrata',
      description: 'The terms that apply to bookings, stays, dining and events at The Uttrayan, Purodi New, Chakrata.',
    },
    crumb: 'Terms & Conditions',
    title: 'Terms & Conditions',
    intro: 'These terms apply when you book a room, dine with us or hold an event at The Uttrayan. Please read them before you confirm your booking.',
    updated: 'December 2026',
    sections: [
      {
        title: 'Bookings',
        text: ['A booking is confirmed once we have replied to you in writing and received any advance payment we asked for.'],
        list: ['Rates are per room, per night, and change with the season.', 'Taxes (GST) are charged extra unless stated.', 'Please give the full names of all guests when you book.'],
      },
      {
        title: 'Check-in and check-out',
        list: ['Check-in is from 12:00 PM and check-out is by 11:00 AM.', 'Early check-in and late check-out depend on availability and may be charged.', 'A valid government photo ID is required for every adult guest at check-in.'],
      },
      {
        title: 'Payments',
        text: ['We accept cash, UPI and major cards. Any balance is to be paid at or before check-out, along with charges for dining, bar and other services used during your stay.'],
      },
      {
        title: 'Cancellations and changes',
        text: ['How much of an advance can be refunded depends on how early you cancel and on the season. We will tell you the cancellation terms that apply when we confirm your booking.'],
        list: ['No-shows may be charged for the first night.', 'Changes to dates are subject to availability.'],
      },
      {
        title: 'Your stay',
        list: ['Please respect other guests and keep noise low after 10:00 PM.', 'Smoking is not allowed inside rooms.', 'Guests are responsible for any damage to hotel property caused during their stay.', 'Outside food and drink may not be allowed in common areas.'],
      },
      {
        title: 'Restaurant and bar',
        text: ['Menu items and prices may change without notice. Alcohol is served only to guests of legal drinking age, and the bar is closed on dry days.'],
      },
      {
        title: 'Weddings and events',
        text: ['Events are confirmed by a separate written agreement that sets out the dates, guest numbers, services and payment schedule.'],
      },
      {
        title: 'Liability',
        text: ['Please keep valuables with you or hand them to the front desk. The hotel is not responsible for loss of items left unattended, or for delays caused by weather, road conditions or other events outside our control.'],
      },
      {
        title: 'Changes to these terms',
        text: ['We may update these terms from time to time. The version shown on this page is the one that applies.'],
      },
    ],
  },
  privacy: {
    path: '/privacy-policy',
    meta: {
      title: 'Privacy Policy | The Uttrayan, Chakrata',
      description: 'How The Uttrayan collects, uses and protects the personal information of its guests and website visitors.',
    },
    crumb: 'Privacy Policy',
    title: 'Privacy Policy',
    intro: 'This policy explains what information we collect when you visit our website or stay with us, how we use it, and the choices you have.',
    updated: 'December 2026',
    sections: [
      {
        title: 'Information we collect',
        list: ['Details you give us when you enquire or book: name, phone number, email address, dates and number of guests.', 'Identity documents required by law at check-in.', 'Payment details needed to settle your bill.', 'Basic website usage data, such as pages visited and device type.'],
      },
      {
        title: 'How we use it',
        list: ['To answer enquiries and manage your booking.', 'To provide services during your stay.', 'To meet legal and tax requirements.', 'To improve our website and services.'],
      },
      {
        title: 'Sharing your information',
        text: ['We do not sell your personal information. We share it only where needed to provide our services (for example, with payment providers) or when the law requires it.'],
      },
      {
        title: 'Cookies',
        text: ['Our website may use cookies to remember your preferences and to understand how visitors use the site. You can turn cookies off in your browser settings.'],
      },
      {
        title: 'Keeping your data safe',
        text: ['We take reasonable steps to protect your information and keep it only for as long as we need it, or as long as the law requires.'],
      },
      {
        title: 'Your rights',
        text: ['You can ask us to see, correct or delete the personal information we hold about you, subject to our legal obligations. Contact us using the details below.'],
      },
      {
        title: 'Changes to this policy',
        text: ['We may update this policy from time to time. The version shown on this page is the one that applies.'],
      },
    ],
  },
};
