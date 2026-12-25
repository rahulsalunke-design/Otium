// Why: people who are sent Otium have no other way to tell what it is, which version they have
// or who made it. Everything here is built into the app, so it works with no internet.
/** The About screen: what Otium is, its version, when that was released and who made it. */
export function AboutSection() {
  const facts = [
    ['Version', __APP_VERSION__],
    ['Updated', __APP_RELEASED__],
    ['Made by', 'Rahul Salunke']
  ]

  return (
    <div className="about">
      <p className="about-name">Otium</p>
      <p className="about-what">Gentle break reminders for your Mac.</p>
      <dl className="about-facts">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
