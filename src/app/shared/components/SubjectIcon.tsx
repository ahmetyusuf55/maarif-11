import { Atom, Dna, FlaskConical, Sigma } from 'lucide-react';
import type { SubjectIconType } from '../../core/models/curriculum.models';

interface SubjectIconProps {
  icon: SubjectIconType;
  className?: string;
}

export function SubjectIcon({ icon, className = 'h-5 w-5' }: SubjectIconProps) {
  switch (icon) {
    case 'function':
      return <Sigma className={className} aria-hidden="true" />;
    case 'atom':
      return <Atom className={className} aria-hidden="true" />;
    case 'flask':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'dna':
      return <Dna className={className} aria-hidden="true" />;
  }
}
