import { motion } from 'motion/react'

const stakes = [
  {
    title: 'A missed deadline',
    body: "An eviction notice's clock starts on the date it's posted, not the date you happen to read it. Three days lost to confusion can be the difference between answering in court and losing by default.",
  },
  {
    title: 'A misunderstood field',
    body: 'A single checkbox on an immigration form can point to a different petition entirely. Answer it based on a guess, and the case that depends on it stalls for months.',
  },
  {
    title: 'A wrong assumption',
    body: 'Tax terms like "dependent" and "head of household" mean something narrower and more specific than they do in conversation. Filing on the everyday meaning can cost a return real money.',
  },
]

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="citation text-xs uppercase tracking-[0.14em] text-[var(--color-ink-faint)]"
      >
        Our mission
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.06 }}
        className="mt-4 text-4xl sm:text-5xl"
      >
        Official language is a gate. We're trying to open it a little.
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.14 }}
        className="mt-8 space-y-5 text-lg leading-relaxed text-[var(--color-ink-soft)]"
      >
        <p>
          If you can afford a lawyer or an accountant, you get a human being who reads the confusing document for
          you and tells you, in a normal sentence, what it means. If you can't, you get the PDF — full of
          citations, defined terms, and cross-references to forms you've never heard of, with no one standing
          next to you to translate it.
        </p>
        <p>
          Plain Terms exists to close that gap. Not by giving legal or tax advice, and not by pretending to
          replace a professional who knows your specific situation — but by translating the <em>language itself</em>,
          the way a knowledgeable friend would if they sat down next to you and read the page over your shoulder.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-12 rounded-lg border border-[var(--color-line)] bg-[var(--color-paper-raised)] p-7"
      >
        <h2 className="text-2xl">Why I built this</h2>
        <p className="mt-3 leading-relaxed text-[var(--color-ink-soft)]">
          I'm a political science student at UC San Diego. Most of what pulled me into that major was watching
          people my age, and people in my own family, opt out of politics and civic life — not because they
          didn't care, but because the language around it was built to keep them out. A ballot measure written
          in statute-speak. A notice from a government agency that reads like it was translated twice. It's easy
          to become the kind of person who tunes it all out, and much harder to stay engaged once you've been
          made to feel like you're not smart enough for the room.
        </p>
        <p className="mt-3 leading-relaxed text-[var(--color-ink-soft)]">
          I don't think that's true. I think the language is just genuinely hard, and that most people can
          understand it fine once someone bothers to explain it plainly. Plain Terms is one small piece of that —
          a tool for the specific moment someone is staring at a form or a notice with no idea what it's asking,
          built so that moment doesn't have to be the thing that pushes them further away from engaging with the
          systems that affect their life.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="mt-16"
      >
        <h2 className="text-2xl">Why plain language matters more than it sounds like it should</h2>
        <p className="mt-3 text-[var(--color-ink-soft)]">
          It's not an abstract accessibility issue. It shows up as a specific, avoidable bad outcome.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {stakes.map((s) => (
            <div key={s.title} className="rounded-lg border border-[var(--color-line)] bg-[var(--color-paper-raised)] p-5">
              <h3 className="text-base font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-soft)]">{s.body}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="mt-16 rounded-lg border border-[var(--color-line-strong)] bg-[var(--color-paper-sunken)] p-7"
      >
        <h2 className="text-xl">What Plain Terms is not</h2>
        <p className="mt-3 leading-relaxed text-[var(--color-ink-soft)]">
          Plain Terms is not legal advice, not tax advice, and not a substitute for an accredited attorney,
          accountant, or immigration representative. It explains what a document says and what it's asking for —
          it doesn't tell you what to do about your specific situation, and it can make mistakes. For anything
          with real stakes attached — a court date, a filing deadline, an immigration case — treat this as a
          starting point for understanding the document, and get advice from a qualified professional or an
          accredited legal aid organization before you act.
        </p>
      </motion.div>
    </div>
  )
}
