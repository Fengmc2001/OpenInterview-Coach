'use client';

export default function CoachApp({ search = '' }: { search?: string }) {
  return (
    <iframe
      allow="microphone"
      className="coach-frame"
      src={'coach.html' + search}
      title="OpenInterview Coach"
    />
  );
}
