import React from 'react';
import { crits } from '../content';

/* ============================================================
   The letters.

   This was eight quotes on an eleven-second carousel. Two problems
   with that. A reader sees one at a time and has no idea whether
   the next is better, so they wait or they leave; and eight short
   endorsements read as a wall of praise, where a page earns more
   from three specific ones than from eight warm ones.

   So: four, on the page at once, no timer and nothing to operate.
   The lead is set large, because it is from the person who managed
   her and it is about readiness for the next job. The other three
   sit under it, each naming something only a colleague could know:
   the component she owned, the logic she unpicked with someone
   else, what she does in a room with contradictory stakeholders.

   Four were cut. "A valuable member of our team" is kind and says
   nothing, and on a page like this the generous quote dilutes the
   specific one standing next to it.
   ============================================================ */

/* The source quotes carry their own straight quote marks. The lead
   sets an opening quote in the margin, so the literal pair would
   print twice; the rest are identified by their attribution and do
   not need them either. */
const unquote = (t: string) => t.replace(/^["\u201C]+/, '').replace(/["\u201D]+$/, '');

const Crits: React.FC = () => {
  const lead = crits.find((c) => c.lead) ?? crits[0];
  const rest = crits.filter((c) => c !== lead);

  return (
    <div className="letters">
      <blockquote className="letter letter--lead">
        <p>{unquote(lead.hook)}</p>
        <footer>
          <span className="who">{lead.who}</span>
          <span className="role">{lead.role}</span>
        </footer>
      </blockquote>

      <div className="letter-set">
        {rest.map((c) => (
          <blockquote className="letter" key={c.who}>
            <p>{unquote(c.hook)}</p>
            <footer>
              <span className="who">{c.who}</span>
              <span className="role">{c.role}</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </div>
  );
};

export default Crits;
