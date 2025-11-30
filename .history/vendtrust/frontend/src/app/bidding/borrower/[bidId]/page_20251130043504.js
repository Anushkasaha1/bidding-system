// src/app/bidding/borrower/[bidId]/page.js
// Server component — extracts params synchronously and mounts client UI
import BorrowerBidClient from './BorrowerBidClient'

export default async function Page({ params }) {
  const { bidId } = await params;

  console.log("Bid ID:", bidId);

  return <div>Bid: {bidId}</div>;
}

