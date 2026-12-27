import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { AuditDemo, FlameTest } from './AssessmentDemo';
import Walkthrough from './Walkthrough';
import { reviewChapters } from '../data/walkthroughs';

test('teachers inspect evidence and approve privately before simulating release', () => {
  render(<><FlameTest language="en" /><AuditDemo language="en" /></>);
  fireEvent.click(screen.getByText('Reveal the pupil’s answer'));
  expect(screen.getByText('Potassium ion · K⁺')).toBeVisible();
  fireEvent.change(screen.getByRole('slider'), { target: { value: '75' } });
  const reason = screen.getByLabelText('Reason for your mark');
  fireEvent.change(reason, { target: { value: '  ' } });
  expect(screen.getByText('Approve privately')).toBeDisabled();
  fireEvent.change(reason, { target: { value: 'Identified the ion' } });
  expect(screen.queryByText('Share in demo')).toBeNull();
  fireEvent.click(screen.getByText('Approve privately'));
  expect(screen.getByRole('status')).toHaveTextContent('Approved · private');
  expect(screen.getByRole('status')).toHaveTextContent('62 → Teacher decision 75');
  expect(screen.getByRole('status')).toHaveTextContent('Identified the ion');
  fireEvent.click(screen.getByText('Share in demo'));
  expect(screen.getByRole('status')).toHaveTextContent('Shared in demo');
  fireEvent.click(screen.getByText(/Try again ↺/));
  expect(screen.getByRole('slider')).toHaveValue('62');
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
});

test('review chapters seek the film and follow native playback', () => {
  const { container } = render(<Walkthrough language="en" route="/ai-assessment"
    compact chapters={reviewChapters('en')} />);
  const video = container.querySelector('video');
  video.play = jest.fn().mockResolvedValue();
  fireEvent.click(screen.getByText('Override'));
  expect(video.currentTime).toBe(5.917);
  expect(video.play).toHaveBeenCalled();
  video.currentTime = 20;
  fireEvent.timeUpdate(video);
  expect(screen.getByText('Approval')).toHaveAttribute('aria-current', 'true');
});
