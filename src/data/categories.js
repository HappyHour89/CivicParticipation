export const categories = [
  {
    id: 'immigration',
    name: 'Immigration',
    short: 'Immigration',
    color: 'immigration',
    tagline: 'USCIS forms, translated into plain English.',
    description:
      'Petitions, applications, and notices from USCIS — the kind of paperwork that decides whether you can work, stay, or bring someone here, written in a language that assumes you already have a lawyer.',
    examples: ['Form I-485', 'Form I-130', 'Form I-765', 'Form N-400'],
    uploadCopy:
      'A photo or PDF of one page of your form — I-485, I-130, I-765, N-400, and similar are all supported. Upload one page at a time for the clearest results.',
    confusionNote:
      "Immigration forms confuse people most with cross-references — a field on page 3 asks for an answer that depends on a box you checked on a different form entirely. We flag those cross-references and tell you which form they point back to.",
    glossaryBlurb:
      'The terms of art that show up again and again on USCIS forms — the ones no cover letter ever defines for you.',
  },
  {
    id: 'taxes',
    name: 'Taxes',
    short: 'Taxes',
    color: 'taxes',
    tagline: 'IRS forms and notices, without the accountant.',
    description:
      'Your W-2, your 1040, the notice that showed up in the mail with a balance due — tax documents are procedural and numeric, and one misread line can change what you owe.',
    examples: ['Form 1040', 'W-2', '1099-NEC', 'Schedule C'],
    uploadCopy:
      'A photo or PDF of your form or notice — 1040, W-2, 1099-NEC/K, or an IRS notice you received in the mail.',
    confusionNote:
      'Tax forms confuse people with language that changes meaning depending on filing status — a "dependent" or a "qualifying child" means something specific and different from the everyday sense of the word. We tell you which definition applies to the line in front of you.',
    glossaryBlurb:
      'The recurring terms from 1040s, W-2s, and 1099s — defined the way the IRS instructions define them, in fewer words.',
  },
  {
    id: 'legal',
    name: 'Court & Legal',
    short: 'Legal',
    color: 'legal',
    tagline: 'Eviction notices, summons, and demand letters — deadlines first.',
    description:
      "Eviction notices, small claims summons, court orders, demand letters — documents where missing a date can decide the outcome before you ever get a hearing.",
    examples: ['Notice to Quit', 'Small Claims Summons', 'Demand Letter'],
    uploadCopy:
      'A photo or PDF of the notice or document you received — an eviction notice, a court summons, or a demand letter.',
    confusionNote:
      'Legal notices confuse people about deadlines because the clock starts on different events depending on the notice type — sometimes the date you receive it, sometimes the date it was posted or mailed. We surface the deadline and what it counts from before anything else.',
    glossaryBlurb:
      'The words that show up on notices and summonses that change what happens next — and how long you have to respond.',
  },
]

export function getCategory(id) {
  return categories.find((c) => c.id === id)
}
