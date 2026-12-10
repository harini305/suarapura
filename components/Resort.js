import Pic from './Pic';
import Shoji from './Shoji';
import { Icon } from './Icons';
import { RESORT } from '@/data/site';
import { PetalOutline } from './PetalOutline';

const POLICY_ICONS = ['lotus', 'pin', 'check'];

export default function Resort() {
  return (
    <section id="resort" className="screen resort" aria-labelledby="resort-h">
      <div className="wrap resort__grid">
        <div className="resort__text">
          <div className="resort__group">
          <h2 id="resort-h" data-reveal>{RESORT.title}</h2>
          {RESORT.body.map((p) => (
            <p key={p.slice(0, 12)} className="resort__p" data-reveal>{p}</p>
          ))}
          </div>

          <div className="route" aria-label="Distances from Suarapura">
            <div className="route__line" aria-hidden="true"><span className="route__line-fill" /></div>
            <ol className="route__stops">
              {RESORT.route.map((r) => (
                <li key={r.place} className="route__stop" tabIndex={0}>
                  <span className="route__dot" aria-hidden="true" />
                  <strong>{r.time}</strong>
                  <span>{r.place}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="resort__group">
          <ul className="resort__policies" data-reveal-group>
            {RESORT.policies.map((p, i) => (
              <li key={p} data-reveal>
                <Icon name={POLICY_ICONS[i]} size={18} />
                {p}
              </li>
            ))}
          </ul>
          <div data-reveal>
            <a href="#rooms" className="btn btn-ghost">See the rooms <span className="arrow" aria-hidden="true">→</span></a>
          </div>
          </div>
        </div>

        <div className="resort__collage">
          <div className="petal petal--lg" data-drift="14">
            <PetalOutline />
            <Shoji className="petal__clip">
              <Pic k="resort-cliff" alt="Suarapura's cliff-side buildings with vermilion railings above the rice terraces" sizes="(min-width:1024px) 30vw, 70vw" />
            </Shoji>
          </div>
          <div className="collage-rect frame" data-drift="-10">
            <Pic k="resort-balcony" alt="Veranda table looking over the jungle" sizes="(min-width:1024px) 24vw, 50vw" />
          </div>
          <div className="petal petal--sm" data-drift="22">
            <PetalOutline />
            <div className="petal__clip">
              <Pic k="resort-sunset" alt="Sunset over the rice terraces from a veranda" sizes="(min-width:1024px) 18vw, 40vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
