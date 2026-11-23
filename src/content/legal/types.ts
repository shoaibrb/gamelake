/** `onlyWhen: "support"`: shown only while the supporter program is switched on (Admin › Supporters), since nothing about
 *  it happens before that. */
export type LegalSection = { heading: string; body: string[]; onlyWhen?: "support" };
export type LegalPage = { title: string; description: string; updated?: string; sections: LegalSection[] };
export type LegalSet = { updatedLabel: string; about: LegalPage; privacy: LegalPage; terms: LegalPage };
