import { redirect } from 'next/navigation';

// If the user goes to /tunnel without a step number, they are sent back to step 1
export default function TunnelRoot() {
  redirect('/tunnel/1');
}