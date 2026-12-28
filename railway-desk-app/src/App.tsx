import { useEffect, useState } from "react";
import { Activity, Bot, TrainFront } from "lucide-react";
import { TextFlippingBoard } from "@/components/ui/text-flipping-board";

const messages = [
  "INDIAN RAILWAYS • NATIONAL NETWORK",
  "SEARCH TRAINS • PLAN YOUR JOURNEY",
  "LIVE ROUTE • COACH • SEAT INFORMATION",
  "PASSENGER SERVICES • RAILWAY CONTROL",
  "AI JOURNEY PLANNER • COMING ONLINE"
];

export default function App() {
  const [message, setMessage] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setMessage((value) => (value + 1) % messages.length), 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen bg-[#061321] text-[#eaf6ff]">
      <header className="border-b border-sky-200/20 bg-gradient-to-r from-[#061727] via-[#102d45] to-[#174665] px-4 py-4 md:px-8">
        <div className="mx-auto flex max-w-[1800px] items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-full border border-orange-300/70 text-orange-200"><TrainFront size={24}/></div>
            <div>
              <div className="text-[10px] font-bold tracking-[.2em] text-orange-300">भारतीय रेल · INDIAN RAILWAYS</div>
              <h1 className="text-xl font-extrabold tracking-wide md:text-3xl">RAILWAY CONTROL DESK</h1>
              <p className="text-xs text-sky-100/65">National passenger network · Journey operations</p>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-md border border-sky-200/20 bg-black/20 px-3 py-2 text-xs text-sky-100/80 sm:flex">
            <Activity size={14} className="text-emerald-300"/> OPERATIONS WORKSPACE
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-[1800px] px-3 py-4 md:px-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="text-[10px] font-bold uppercase tracking-[.2em] text-sky-200/80">National information system</div>
          <div className="flex items-center gap-1 text-[10px] font-bold tracking-widest text-orange-200"><Bot size={14}/> SMART JOURNEY ASSIST</div>
        </div>
        <TextFlippingBoard text={messages[message]} duration={1.15} className="max-w-none" />
      </section>

      <section className="mx-auto max-w-[1800px] px-3 pb-3 md:px-6">
        <div className="mb-2 flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[.2em] text-orange-300">Railway operations</div>
            <h2 className="text-lg font-bold md:text-xl">Complete passenger & network workspace</h2>
          </div>
          <p className="text-[10px] text-sky-100/55">Train directory · Search · Booking · Reservations · Analytics</p>
        </div>
        <div className="overflow-hidden rounded-xl border border-sky-200/20 bg-[#071522] shadow-[0_18px_55px_rgba(0,0,0,.4)]">
          <iframe title="Complete Railway Desk operations" src="../railway-desk-legacy.html" className="block h-[calc(100vh-150px)] min-h-[1000px] w-full border-0" loading="eager"/>
        </div>
      </section>
      <footer className="border-t border-sky-200/15 px-5 py-4 text-center text-[10px] tracking-wide text-sky-100/50">
        INDEPENDENT RAILWAY DESK SIMULATION · NOT AN OFFICIAL INDIAN RAILWAYS BOOKING SERVICE
      </footer>
    </main>
  );
}
