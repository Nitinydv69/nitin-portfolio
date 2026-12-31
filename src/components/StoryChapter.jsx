
import { motion } from 'motion/react'

export default function StoryChapter({
  number,
  eyebrow,
  title,
  children,
  accent = 'lime',
}) {
  return (
    <motion.section
      className={`story-chapter accent-${accent}`}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
    >
      <div className="chapter-number">{number}</div>

      <div className="chapter-content">
        <span className="chapter-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <div className="chapter-body">{children}</div>
      </div>
    </motion.section>
  )
}
