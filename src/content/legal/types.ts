/** `onlyWhen: "support"`: shown only while the supporter program is switched on (Admin › Supporters), since nothing about
 *  it happens before that. */
/** `id`: the section's anchor (the footer's Contact link goes to About#contact). */
export type LegalSection = { heading: string; id?: string; body: string[]; onlyWhen?: "support" };
export type LegalPage = { title: string; description: string; updated?: string; sections: LegalSection[] };
export type LegalSet = { updatedLabel: string; about: LegalPage; privacy: LegalPage; terms: LegalPage };
