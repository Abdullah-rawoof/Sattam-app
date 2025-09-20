
export const legalDocuments = [
  {
    id: 'rent-agreement',
    title: 'Residential Rent Agreement',
    description: 'A standard template for a residential tenancy agreement between a landlord and a tenant.',
    category: 'Property',
    content: `
RENT AGREEMENT

This Rent Agreement is made and executed on this __ day of _________, 20__ at [City Name] by and between:

[LANDLORD NAME], Son/Daughter/Wife of [FATHER'S NAME], aged about __ years, residing at [LANDLORD'S ADDRESS], hereinafter called the "LANDLORD" of the ONE PART.

AND

[TENANT NAME], Son/Daughter/Wife of [FATHER'S NAME], aged about __ years, residing at [TENANT'S CURRENT ADDRESS], hereinafter called the "TENANT" of the OTHER PART.

... (full document content) ...
`
  },
  {
    id: 'affidavit-general',
    title: 'General Affidavit',
    description: 'A general-purpose affidavit for making a sworn statement of fact.',
    category: 'General',
    content: `
AFFIDAVIT

I, [DEPONENT'S NAME], son/daughter/wife of [FATHER'S NAME], aged about __ years, resident of [ADDRESS], do hereby solemnly affirm and declare as under:

1. That I am the deponent herein and a citizen of India.
2. That I am well conversant with the facts and circumstances of the case and competent to swear this affidavit.
3. That [State the facts to be affirmed in numbered paragraphs].

... (full document content) ...

DEPONENT

VERIFICATION
Verified at [Place] on this __ day of ________, 20__ that the contents of the above affidavit are true and correct to the best of my knowledge and belief and nothing material has been concealed therefrom.

DEPONENT
`
  },
    {
    id: 'power-of-attorney',
    title: 'Special Power of Attorney (SPA)',
    description: 'A document to grant specific powers to another person (the agent or attorney-in-fact) to act on your behalf.',
    category: 'Legal',
    content: `
SPECIAL POWER OF ATTORNEY

KNOW ALL MEN BY THESE PRESENTS that I, [PRINCIPAL'S NAME], son/daughter/wife of [FATHER'S NAME], aged about __ years, residing at [ADDRESS], do hereby appoint, nominate and constitute [AGENT'S NAME], son/daughter/wife of [FATHER'S NAME], aged about __ years, residing at [AGENT'S ADDRESS], as my true and lawful attorney to do the following specific acts, deeds, and things for me, in my name and on my behalf:

1. To [Specify the power to be granted, e.g., 'to sell, transfer and convey my property located at...'].
2. To sign and execute any documents, sale deeds, or agreements necessary for the same.

... (full document content) ...

IN WITNESS WHEREOF, I have executed this Special Power of Attorney on this __ day of ________, 20__.

EXECUTANT (PRINCIPAL)

WITNESSES:
1.
2.
`
  }
];

export const officialLawLinks = [
  {
    title: 'Constitution of India',
    description: 'The supreme law of India.',
    href: 'https://legislative.gov.in/constitution-of-india/',
  },
  {
    title: 'Bharatiya Nyaya Sanhita (BNS)',
    description: 'The principal law on criminal procedure in India.',
    href: 'https://www.indiacode.nic.in/docData/2023/act-45-of-2023.pdf',
  },
   {
    title: 'Indian Penal Code (IPC)',
    description: 'The official criminal code of India (substantially replaced by BNS).',
    href: 'https://www.indiacode.nic.in/handle/123456789/2260?locale=en',
  },
  {
    title: 'Income Tax Act, 1961',
    description: 'The statute that governs income tax in India.',
    href: 'https://incometaxindia.gov.in/pages/acts/income-tax-act.aspx',
  },
];
