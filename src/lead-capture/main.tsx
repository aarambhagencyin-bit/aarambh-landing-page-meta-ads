import { createRoot } from 'react-dom/client';
import LeadCaptureForm from './LeadCaptureForm';
import './styles.css';

document.querySelectorAll<HTMLElement>('[data-lead-capture-root]').forEach((element) => {
  const location = element.dataset.leadCaptureRoot === 'top' ? 'top' : 'main';
  createRoot(element).render(<LeadCaptureForm location={location} />);
});
