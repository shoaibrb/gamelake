export type LegalSection = { heading: string; body: string[] };
export type LegalPage = { title: string; description: string; updated?: string; sections: LegalSection[] };
export type LegalSet = { updatedLabel: string; about: LegalPage; privacy: LegalPage; terms: LegalPage };
