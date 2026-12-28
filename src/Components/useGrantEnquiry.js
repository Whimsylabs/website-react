import { useRef, useState } from 'react';
import { submitCampaignEnquiry } from '../utils/submitCampaignEnquiry';

export default function useGrantEnquiry(initial, campaign) {
  const [formData, setFormData] = useState(initial);
  const [formStatus, setFormStatus] = useState('');
  const pending = useRef(false);

  function handleInputChange(event) {
    const { name, value } = event.target;
    setFormData(previous => ({ ...previous, [name]: value }));
    setFormStatus('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending.current) return;
    pending.current = true;
    setFormStatus('sending');
    try {
      const result = await submitCampaignEnquiry({ ...formData, language: campaign.language }, campaign);
      setFormStatus(result === 'success' ? 'success' : 'error');
      if (result === 'success') setFormData(initial);
    } finally {
      pending.current = false;
    }
  }

  return { formData, formStatus, handleInputChange, handleSubmit };
}
