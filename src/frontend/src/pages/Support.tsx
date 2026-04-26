import { Layout } from "@/components/Layout";
import { NeonButton } from "@/components/ui/NeonButton";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { cn } from "@/lib/utils";
import {
  ChevronRight,
  FileText,
  HelpCircle,
  MessageCircle,
  Send,
  X,
} from "lucide-react";
import { useRef, useState } from "react";

type SupportView =
  | "HOME"
  | "CHAT"
  | "TICKET_LIST"
  | "CREATE_TICKET"
  | "TICKET_DETAIL";
type TicketStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED";

interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  time: string;
}

interface Ticket {
  id: string;
  subject: string;
  description: string;
  status: TicketStatus;
  createdAt: string;
  messages: ChatMessage[];
}

const MOCK_TICKETS: Ticket[] = [
  {
    id: "TKT-001",
    subject: "Room password not visible",
    description:
      "I joined Steel Cage Duos but room password is not showing even after match time.",
    status: "RESOLVED",
    createdAt: "2 days ago",
    messages: [
      {
        id: "m1",
        text: "Room password not visible even after match time.",
        isUser: true,
        time: "2d ago",
      },
      {
        id: "m2",
        text: "Hi! We've investigated and the room details had a delay. Your match has been marked resolved with full prize credited.",
        isUser: false,
        time: "2d ago",
      },
      {
        id: "m3",
        text: "Thank you! Received the prize.",
        isUser: true,
        time: "2d ago",
      },
    ],
  },
  {
    id: "TKT-002",
    subject: "Withdrawal not processed",
    description: "Withdrawal of ₹500 is pending for over 48 hours.",
    status: "IN_PROGRESS",
    createdAt: "1 day ago",
    messages: [
      {
        id: "m1",
        text: "Withdrawal of ₹500 pending for 48+ hours.",
        isUser: true,
        time: "1d ago",
      },
      {
        id: "m2",
        text: "We're looking into this with our payment team. Please allow 2-4 more hours.",
        isUser: false,
        time: "1d ago",
      },
    ],
  },
];

const ADMIN_RESPONSES = [
  "Thanks for reaching out! Our team is reviewing your issue.",
  "Could you please share more details or a screenshot?",
  "We've escalated this to our technical team.",
  "Please allow 15-30 minutes for this to be resolved.",
  "Your issue has been noted. We'll update you shortly.",
];

const INITIAL_CHAT: ChatMessage[] = [
  {
    id: "c0",
    text: "👋 Hey! I'm here to help. What's your issue today?",
    isUser: false,
    time: "Just now",
  },
];

const FAQ_ITEMS = [
  {
    id: "faq1",
    q: "How do I join a tournament?",
    a: "Go to Tournaments, select one, pay the entry fee from your wallet, and join before slots fill up.",
  },
  {
    id: "faq2",
    q: "When are winnings credited?",
    a: "Winnings are credited within 30 minutes of match result verification.",
  },
  {
    id: "faq3",
    q: "How do I withdraw money?",
    a: "Go to Wallet → Withdraw. Enter your UPI ID and amount. Processed within 24 hours.",
  },
  {
    id: "faq4",
    q: "What if I face a technical issue during a match?",
    a: "Take a screenshot and raise a support ticket immediately. Our team reviews within 2 hours.",
  },
  {
    id: "faq5",
    q: "Is there an anti-cheat system?",
    a: "Yes. All results require screenshot proof. Suspicious activity is auto-flagged and reviewed.",
  },
];

function ticketStatusVariant(s: TicketStatus) {
  if (s === "OPEN") return "upcoming" as const;
  if (s === "IN_PROGRESS") return "pending" as const;
  return "success" as const;
}

export default function SupportPage() {
  const [view, setView] = useState<SupportView>("HOME");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT);
  const [chatInput, setChatInput] = useState("");
  const [tickets, setTickets] = useState<Ticket[]>(MOCK_TICKETS);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketDesc, setTicketDesc] = useState("");
  const [ticketReply, setTicketReply] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  const sendChat = () => {
    if (!chatInput.trim()) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const userMsg: ChatMessage = {
      id: `c${Date.now()}`,
      text: chatInput.trim(),
      isUser: true,
      time: now,
    };
    const adminMsg: ChatMessage = {
      id: `ca${Date.now()}`,
      text: ADMIN_RESPONSES[Math.floor(Math.random() * ADMIN_RESPONSES.length)],
      isUser: false,
      time: now,
    };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setTimeout(() => {
      setChatMessages((prev) => [...prev, adminMsg]);
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 1200);
  };

  const createTicket = () => {
    if (!ticketSubject.trim() || !ticketDesc.trim()) return;
    const newTicket: Ticket = {
      id: `TKT-${String(tickets.length + 1).padStart(3, "0")}`,
      subject: ticketSubject.trim(),
      description: ticketDesc.trim(),
      status: "OPEN",
      createdAt: "Just now",
      messages: [
        { id: "m1", text: ticketDesc.trim(), isUser: true, time: "Just now" },
      ],
    };
    setTickets((prev) => [newTicket, ...prev]);
    setTicketSubject("");
    setTicketDesc("");
    setView("TICKET_LIST");
  };

  const sendTicketReply = () => {
    if (!ticketReply.trim() || !selectedTicket) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const msg: ChatMessage = {
      id: `tr${Date.now()}`,
      text: ticketReply.trim(),
      isUser: true,
      time: now,
    };
    const updated = {
      ...selectedTicket,
      messages: [...selectedTicket.messages, msg],
    };
    setSelectedTicket(updated);
    setTickets((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    setTicketReply("");
    setTimeout(() => {
      const adminMsg: ChatMessage = {
        id: `tra${Date.now()}`,
        text: "Thank you for the update! Our team will review and get back to you.",
        isUser: false,
        time: now,
      };
      const withAdmin = {
        ...updated,
        messages: [...updated.messages, adminMsg],
      };
      setSelectedTicket(withAdmin);
      setTickets((prev) =>
        prev.map((t) => (t.id === withAdmin.id ? withAdmin : t)),
      );
    }, 1500);
  };

  // ── Views ──────────────────────────────────────────────────────────────────

  if (view === "CHAT") {
    return (
      <Layout>
        <div className="flex flex-col h-[calc(100vh-140px)]">
          <div className="flex items-center gap-3 py-4 border-b border-border/40">
            <button
              type="button"
              onClick={() => setView("HOME")}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Back"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center">
              <MessageCircle className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="font-display font-bold text-sm text-foreground">
                Live Chat
              </p>
              <p className="text-[11px] text-accent">
                ● Online — avg 5 min response
              </p>
            </div>
          </div>

          <div
            className="flex-1 overflow-y-auto py-4 space-y-3 scrollbar-none"
            data-ocid="support.chat.list"
          >
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={cn(
                    "max-w-[78%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed",
                    msg.isUser
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-card border border-border/40 text-foreground rounded-bl-sm",
                  )}
                >
                  {msg.text}
                  <p className="text-[10px] opacity-60 mt-1 text-right">
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <div className="flex items-center gap-2 py-3 border-t border-border/40">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendChat()}
              placeholder="Type your message..."
              className="flex-1 bg-card border border-border/40 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 transition-colors"
              data-ocid="support.chat.input"
            />
            <button
              type="button"
              onClick={sendChat}
              disabled={!chatInput.trim()}
              className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center disabled:opacity-40 transition-all hover:brightness-110"
              style={{ boxShadow: "0 0 12px oklch(0.58 0.32 300 / 0.4)" }}
              data-ocid="support.chat.send_button"
            >
              <Send className="w-4 h-4 text-primary-foreground" />
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  if (view === "TICKET_LIST") {
    return (
      <Layout>
        <div className="py-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setView("HOME")}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Back"
              >
                <X className="w-5 h-5" />
              </button>
              <h1 className="font-display font-black text-lg uppercase tracking-wider text-foreground">
                My Tickets
              </h1>
            </div>
            <NeonButton
              variant="primary"
              size="sm"
              onClick={() => setView("CREATE_TICKET")}
              data-ocid="support.create_ticket_button"
            >
              New Ticket
            </NeonButton>
          </div>

          {tickets.length === 0 ? (
            <div
              className="text-center py-12 bg-card border border-border/40 rounded-2xl"
              data-ocid="support.tickets.empty_state"
            >
              <FileText className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-foreground font-semibold">No tickets yet</p>
            </div>
          ) : (
            <div className="space-y-3" data-ocid="support.tickets.list">
              {tickets.map((ticket, i) => (
                <button
                  key={ticket.id}
                  type="button"
                  onClick={() => {
                    setSelectedTicket(ticket);
                    setView("TICKET_DETAIL");
                  }}
                  className="w-full bg-card border border-border/40 rounded-2xl p-4 flex items-start gap-3 text-left hover:border-primary/40 transition-colors"
                  data-ocid={`support.tickets.item.${i + 1}`}
                >
                  <div className="w-9 h-9 rounded-xl bg-muted/60 flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <p className="font-display font-bold text-sm text-foreground truncate">
                        {ticket.subject}
                      </p>
                      <StatusBadge
                        variant={ticketStatusVariant(ticket.status)}
                        label={ticket.status.replace("_", " ")}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {ticket.description}
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-1">
                      {ticket.id} · {ticket.createdAt}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 mt-1" />
                </button>
              ))}
            </div>
          )}
        </div>
      </Layout>
    );
  }

  if (view === "CREATE_TICKET") {
    return (
      <Layout>
        <div className="py-4 space-y-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setView("TICKET_LIST")}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Back"
            >
              <X className="w-5 h-5" />
            </button>
            <h1 className="font-display font-black text-lg uppercase tracking-wider text-foreground">
              New Ticket
            </h1>
          </div>

          <div className="space-y-4" data-ocid="support.create_ticket.form">
            <div>
              <label
                htmlFor="ticket-subject"
                className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2"
              >
                Subject
              </label>
              <input
                id="ticket-subject"
                type="text"
                value={ticketSubject}
                onChange={(e) => setTicketSubject(e.target.value)}
                placeholder="e.g. Room password not visible"
                className="w-full bg-card border border-border/40 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 transition-colors"
                data-ocid="support.create_ticket.subject_input"
              />
            </div>
            <div>
              <label
                htmlFor="ticket-desc"
                className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2"
              >
                Description
              </label>
              <textarea
                id="ticket-desc"
                value={ticketDesc}
                onChange={(e) => setTicketDesc(e.target.value)}
                placeholder="Describe your issue in detail..."
                rows={5}
                className="w-full bg-card border border-border/40 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 transition-colors resize-none"
                data-ocid="support.create_ticket.description_textarea"
              />
            </div>
            <NeonButton
              variant="primary"
              size="lg"
              fullWidth
              disabled={!ticketSubject.trim() || !ticketDesc.trim()}
              onClick={createTicket}
              data-ocid="support.create_ticket.submit_button"
            >
              Submit Ticket
            </NeonButton>
          </div>
        </div>
      </Layout>
    );
  }

  if (view === "TICKET_DETAIL" && selectedTicket) {
    return (
      <Layout>
        <div className="flex flex-col h-[calc(100vh-140px)]">
          <div className="flex items-center gap-3 py-4 border-b border-border/40">
            <button
              type="button"
              onClick={() => setView("TICKET_LIST")}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Back"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex-1 min-w-0">
              <p className="font-display font-bold text-sm text-foreground truncate">
                {selectedTicket.subject}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {selectedTicket.id}
              </p>
            </div>
            <StatusBadge
              variant={ticketStatusVariant(selectedTicket.status)}
              label={selectedTicket.status.replace("_", " ")}
            />
          </div>

          <div className="flex-1 overflow-y-auto py-4 space-y-3 scrollbar-none">
            {selectedTicket.messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={cn(
                    "max-w-[78%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed",
                    msg.isUser
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-card border border-border/40 text-foreground rounded-bl-sm",
                  )}
                >
                  {msg.text}
                  <p className="text-[10px] opacity-60 mt-1 text-right">
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {selectedTicket.status !== "RESOLVED" && (
            <div className="flex items-center gap-2 py-3 border-t border-border/40">
              <input
                type="text"
                value={ticketReply}
                onChange={(e) => setTicketReply(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendTicketReply()}
                placeholder="Reply to ticket..."
                className="flex-1 bg-card border border-border/40 rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 transition-colors"
                data-ocid="support.ticket_detail.reply_input"
              />
              <button
                type="button"
                onClick={sendTicketReply}
                disabled={!ticketReply.trim()}
                className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center disabled:opacity-40 transition-all hover:brightness-110"
                style={{ boxShadow: "0 0 12px oklch(0.58 0.32 300 / 0.4)" }}
                data-ocid="support.ticket_detail.send_button"
              >
                <Send className="w-4 h-4 text-primary-foreground" />
              </button>
            </div>
          )}
        </div>
      </Layout>
    );
  }

  // HOME view
  return (
    <Layout>
      <div className="py-4 space-y-5">
        <h1 className="font-display font-black text-xl uppercase tracking-wider text-foreground flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-primary" />
          Support
        </h1>

        {/* Contact cards */}
        <div className="grid grid-cols-2 gap-3">
          <div
            className="bg-card border border-primary/25 rounded-2xl p-4 flex flex-col gap-3"
            style={{ boxShadow: "0 0 20px oklch(0.58 0.32 300 / 0.08)" }}
          >
            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-display font-bold text-foreground text-sm">
                Live Chat
              </p>
              <p className="text-muted-foreground text-xs">
                Avg 5 min response
              </p>
            </div>
            <NeonButton
              variant="primary"
              size="sm"
              fullWidth
              onClick={() => setView("CHAT")}
              data-ocid="support.live_chat_button"
            >
              Start Chat
            </NeonButton>
          </div>

          <div
            className="bg-card border border-secondary/25 rounded-2xl p-4 flex flex-col gap-3"
            style={{ boxShadow: "0 0 20px oklch(0.58 0.28 200 / 0.08)" }}
          >
            <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
              <FileText className="w-5 h-5 text-secondary" />
            </div>
            <div>
              <p className="font-display font-bold text-foreground text-sm">
                Tickets
              </p>
              <p className="text-muted-foreground text-xs">Track your issues</p>
            </div>
            <NeonButton
              variant="outline"
              size="sm"
              fullWidth
              onClick={() => setView("TICKET_LIST")}
              data-ocid="support.tickets_button"
            >
              View Tickets
            </NeonButton>
          </div>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="font-display font-bold text-base uppercase tracking-wider text-foreground mb-3">
            FAQ
          </h2>
          <div
            className="bg-card border border-border/40 rounded-2xl overflow-hidden"
            data-ocid="support.faq.list"
          >
            {FAQ_ITEMS.map(({ id, q, a }, i) => (
              <details
                key={id}
                className="border-b border-border/30 last:border-0 group"
                data-ocid={`support.faq.item.${i + 1}`}
              >
                <summary className="flex items-center justify-between px-4 py-3.5 cursor-pointer list-none hover:bg-muted/20 transition-colors">
                  <span className="text-sm font-semibold text-foreground pr-3">
                    {q}
                  </span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 transition-transform group-open:rotate-90" />
                </summary>
                <div className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed">
                  {a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
