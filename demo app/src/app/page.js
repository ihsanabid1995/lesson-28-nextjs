import Image from "next/image";

import React from "react";
const projectionsData = [
  { id: 1, name: "Purple Party", stats: { current: 35, projected: 42 }, leader: "AJ" },
  { id: 2, name: "Orange Party", stats: { current: 40, projected: 38 }, leader: "MJ" },
  { id: 3, name: "Green Party", stats: null, leader: "DJ" },
];


function PartyCard({ party, status = "Official Candidate" }) {
  const { name, leader, stats } = party;
  const projectedVote = stats?.projected ?? "TBD";
  const currentVote = stats?.current ?? "N/A";
  const partyLeader = leader ?? "Leader Not Announced";

  return (
    <div className="border border-gray-200 dark:border-zinc-800 p-6 rounded-xl shadow-sm mb-4 bg-white dark:bg-zinc-900">
      <h2 className="text-2xl font-bold mb-1">{name}</h2>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
        {status} • Leader: {partyLeader}
      </p>
      
      <div className="flex gap-4">
        <div className="bg-gray-50 dark:bg-zinc-800 p-3 rounded-lg border border-gray-100 dark:border-zinc-700 min-w-[100px]">
          <span className="text-xs uppercase font-semibold text-gray-500">Current</span>
          <p className="text-xl font-bold">{currentVote}{currentVote !== "N/A" ? "%" : ""}</p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-100 dark:border-blue-900 min-w-[100px]">
          <span className="text-xs uppercase font-semibold text-blue-600 dark:text-blue-400">Projected</span>
          <p className="text-xl font-bold text-blue-700 dark:text-blue-300">{projectedVote}{projectedVote !== "TBD" ? "%" : ""}</p>
        </div>
      </div>
    </div>
  );
}
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black min-h-screen">
      <main className="flex flex-1 w-full max-w-3xl flex-col py-16 px-6 sm:px-12 bg-white dark:bg-black">
        
        <header className="mb-10 border-b pb-6 dark:border-zinc-800">
          <h1 className="text-4xl font-extrabold mb-2 tracking-tight">Next.JS Assingment</h1>
          <h2 className="text-2xl font-bold mb-2 tracking-tight">2026 Election Projections</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Data analysis of parliamentary vote share projections.
          </p>
        </header>

        <section className="flex flex-col gap-2">
          {projectionsData.map((partyItem) => (
            <PartyCard key={partyItem.id} party={partyItem} />
          ))}
        </section>

      </main>
    </div>
  );
}