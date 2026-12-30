import { getContent, type Locale } from "@/data/site";

export function SystemTrace({ locale }: { locale: Locale }) {
  const { trace } = getContent(locale).copy;

  return (
    <figure className="system-trace" aria-hidden="true">
      <figcaption className="system-trace__caption">
        <span>{trace.title}</span>
        <span>{trace.state}</span>
      </figcaption>

      <svg
        className="system-trace__svg"
        viewBox="0 0 560 210"
        role="presentation"
      >
        <g className="system-trace__grid">
          <path d="M28 46H532M28 105H532M28 164H532" />
          <path d="M112 22V188M280 22V188M448 22V188" />
        </g>

        <g className="system-trace__route">
          <path d="M28 46H280V105H448V164H532" />
        </g>

        <g className="system-trace__node system-trace__node--one">
          <circle cx="112" cy="46" r="7" />
          <g className="system-trace__ring">
            <circle cx="112" cy="46" r="15" />
          </g>
        </g>
        <g className="system-trace__node system-trace__node--two">
          <circle cx="280" cy="105" r="7" />
          <g className="system-trace__ring">
            <circle cx="280" cy="105" r="15" />
          </g>
        </g>
        <g className="system-trace__node system-trace__node--three">
          <circle cx="448" cy="164" r="7" />
          <g className="system-trace__ring">
            <circle cx="448" cy="164" r="15" />
          </g>
        </g>

        <g className="system-trace__packet system-trace__packet--top">
          <rect x="28" y="42" width="46" height="8" rx="1" />
        </g>
        <g className="system-trace__packet system-trace__packet--middle">
          <rect x="280" y="101" width="42" height="8" rx="1" />
        </g>
        <g className="system-trace__packet system-trace__packet--bottom">
          <rect x="448" y="160" width="38" height="8" rx="1" />
        </g>

        <g className="system-trace__labels">
          <text x="28" y="31">{trace.input}</text>
          <text x="256" y="90">{trace.govern}</text>
          <text x="432" y="149">{trace.prove}</text>
          <text x="488" y="193">{trace.act}</text>
        </g>
      </svg>
    </figure>
  );
}
