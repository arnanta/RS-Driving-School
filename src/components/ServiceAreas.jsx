import { areas, business } from '../data.js'

export default function ServiceAreas() {
  return (
    <section className="section section-alt" id="areas">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Areas we serve</span>
          <h2>Driving school in Behala &amp; Joyshree Park, Kolkata</h2>
          <p className="lede">
            Based near Jayshree Post Office, Joyshree Park, we train learners from across Behala
            and South Kolkata.
          </p>
        </div>

        <ul className="areas-list">
          {areas.map((area) => (
            <li key={area}>{area}</li>
          ))}
        </ul>

        <p className="areas-copy">
          Looking for a driving school near you in Kolkata? {business.name} offers car driving
          lessons, bike training and scooty classes for learners in {areas.slice(0, -1).join(', ')}
          {' '}and {areas[areas.length - 1]}. Every class is one-to-one with {business.owner}, and
          our Complete Licence packages include learner’s and permanent driving licence assistance.
        </p>
      </div>
    </section>
  )
}
