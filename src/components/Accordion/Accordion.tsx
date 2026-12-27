import { useId, useState, type ReactNode } from 'react';
import './Accordion.css';

export interface AccordionProps {
  /** Title of the section, always visible. Up to 56 characters. */
  title: string;
  /** Description shown when the section is open. Up to 256 characters. */
  children: ReactNode;
  /** Opens the section on first render. */
  defaultExpanded?: boolean;
  /** Heading level of the title in the page outline. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** Called with the new state each time the section opens or closes. */
  onExpandedChange?: (expanded: boolean) => void;
}

/** Contains content organized with expandable and collapsible sections. */
export function Accordion({ title, children, defaultExpanded = false, headingLevel = 3, onExpandedChange }: AccordionProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const id = useId();
  const Heading = `h${headingLevel}` as const;

  const toggle = () => {
    setExpanded(!expanded);
    onExpandedChange?.(!expanded);
  };

  return (
    <div className="sp-accordion">
      <Heading className="sp-accordion__heading">
        <button
          type="button"
          id={`${id}-header`}
          className="sp-accordion__header"
          aria-expanded={expanded}
          aria-controls={`${id}-panel`}
          onClick={toggle}
        >
          <span className="sp-accordion__title">{title}</span>
          <svg className="sp-accordion__icon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </Heading>
      <div id={`${id}-panel`} className="sp-accordion__panel" role="region" aria-labelledby={`${id}-header`} hidden={!expanded}>
        {children}
      </div>
    </div>
  );
}
