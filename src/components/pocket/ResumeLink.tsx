import { ArrowDown } from 'lucide-react';
import resume from '../../../AnasParekh.pdf';

export default function ResumeLink() {
  return <a className="identity-resume" href={resume} download="AnasParekh.pdf">Download résumé <ArrowDown size={16} aria-hidden="true" /></a>;
}
